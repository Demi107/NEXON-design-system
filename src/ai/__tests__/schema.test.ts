import Ajv2020 from 'ajv/dist/2020';
import schema from '../../../ai/ui-tree.schema.json';
import { examples } from '../examples';
import { buildGenerationRequest, buildRouterRequest, buildRepairRequest, parseGenerationResponse, parseRouterResponse, estimateTokens, RENDER_TOOL, ROUTER_TOOL } from '../prompt';
import { validateTree } from '../validate';
import type { TemplateName, UITree } from '../schema';

const ajv = new Ajv2020({ allErrors: true, strict: false });
const validate = ajv.compile(schema);
const wrap = (tree: unknown, safety = 'ok') => ({ tree, meta: { safety } });

describe('ui-tree.schema.json', () => {
  it.each(Object.entries(examples))('%s passes the schema', (_, tree) => {
    expect(validate(wrap(tree)), JSON.stringify(validate.errors?.slice(0, 3))).toBe(true);
  });
  it('rejects unknown templates, slots and components', () => {
    expect(validate(wrap({ template: 'Dashboard' }))).toBe(false);
    expect(validate(wrap({ template: 'Chat', slots: { Footer: [] } }))).toBe(false);
    expect(validate(wrap({ template: 'Chat', slots: { Messages: [{ component: 'Carousel' }] } }))).toBe(false);
  });
  it('enforces required slots, enums, tokens and icons', () => {
    expect(validate(wrap({ template: 'Chat' }))).toBe(false);
    expect(validate(wrap({ template: 'Chat', slots: { Messages: [{ component: 'Chat Bubble', props: { Sender: 'Robot' } }] } }))).toBe(false);
    expect(validate(wrap({ template: 'Chat', slots: { Messages: [{ text: 'Hi', style: '18px' }] } }))).toBe(false);
    expect(validate(wrap({ template: 'Settings', slots: { Groups: [{ component: 'List Row', props: { Label: 'X', 'Leading glyph': 'Icon/rocket' } }] } }))).toBe(false);
  });
  it('requires safety metadata', () => {
    expect(validate({ tree: examples.chatExample })).toBe(false);
    expect(validate(wrap(examples.chatExample, 'maybe'))).toBe(false);
  });
});

describe('runtime prompt (compiled bundle)', () => {
  const ctx = { screenIntent: 'quiz.magic-eye', kid: { displayName: 'Orion', ageBand: '6-7', locale: 'en' } };
  const byTemplate: [TemplateName, UITree][] = [['Tab Root', examples.homeExample], ['Quiz', examples.quizExample], ['Lesson', examples.lessonExample], ['Chat', examples.chatExample], ['Settings', examples.settingsExample]];

  it('resolves the template from screenIntent and forces the render tool', () => {
    const req = buildGenerationRequest(ctx);
    expect(req.tool_choice).toEqual({ type: 'tool', name: RENDER_TOOL });
    expect(req.messages[0].content).toContain('template="Quiz"');
    expect(req.system[1].text).toContain('## Template: Quiz');
    expect(req.system.every((b) => b.cache_control)).toBe(true);
    expect(() => buildGenerationRequest({ screenIntent: 'something.new' })).toThrow(/router/i);
  });

  it('sends only the components the template allows', () => {
    const quiz = buildGenerationRequest(ctx).system[1].text;
    expect(quiz).toContain('### Answer Option');
    expect(quiz).toContain('### Button');
    expect(quiz).not.toContain('### Lesson Card');
    expect(quiz).not.toContain('### Practice Canvas');
  });

  it.each(byTemplate)('%s: per-template schema accepts the example and rejects other templates', (name, tree) => {
    const v = ajv.compile(buildGenerationRequest(ctx, { template: name }).tools[0].input_schema);
    expect(v(wrap(tree)), JSON.stringify(v.errors?.slice(0, 2))).toBe(true);
    const other = byTemplate.find(([n]) => n !== name)![1];
    expect(v(wrap(other))).toBe(false);
  });

  it('per-template schema blocks components outside the template', () => {
    const v = ajv.compile(buildGenerationRequest(ctx, { template: 'Chat' }).tools[0].input_schema);
    expect(v(wrap({ template: 'Chat', slots: { Messages: [{ component: 'Lesson Card', props: { Title: 'x' } }] } }))).toBe(false);
  });

  it('stays inside the token budget for every template', () => {
    const legacy = 23000;
    for (const name of ['Tab Root', 'Stage Overview', 'Lesson', 'Lesson Result', 'Quiz', 'Onboarding Step - Brand', 'Onboarding Step - Light', 'Fullscreen Drawing', 'Chat', 'Settings', 'Status - Empty', 'Status - Error'] as TemplateName[]) {
      const est = estimateTokens(buildGenerationRequest(ctx, { template: name }));
      expect(est, name).toBeLessThan(9000);
      expect(est, name).toBeLessThan(legacy / 2.5);
    }
    expect(estimateTokens(buildRouterRequest('make me a quiz about cats'))).toBeLessThan(800);
  });

  it('routes free prompts and parses responses', () => {
    expect(parseRouterResponse({ content: [{ type: 'tool_use', name: ROUTER_TOOL, input: { template: 'Quiz' } }] })).toBe('Quiz');
    expect(parseRouterResponse({ content: [{ type: 'tool_use', name: ROUTER_TOOL, input: { template: 'Dashboard' } }] })).toBe('Status - Empty');
    const ok = parseGenerationResponse({ content: [{ type: 'tool_use', name: RENDER_TOOL, input: wrap(examples.quizExample) }] });
    expect(ok.validation.valid).toBe(true);
    expect(parseGenerationResponse({ content: [{ type: 'text' }] }).tree).toBeNull();
  });

  it('builds a repair round with the lint issues', () => {
    const req = buildGenerationRequest(ctx);
    const res = { content: [{ type: 'tool_use', id: 'tu_1', name: RENDER_TOOL, input: wrap({ template: 'Quiz' }) }] };
    const issues = validateTree({ template: 'Chat', slots: {} }).issues;
    const repair = buildRepairRequest(req, res, issues);
    expect(repair.messages).toHaveLength(3);
    expect(JSON.stringify(repair.messages[2])).toContain('slot-required');
  });

  it('core rules include the child-safety hard limits', () => {
    const core = buildGenerationRequest(ctx).system[0].text;
    expect(core).toContain('Personal information');
    expect(core).toContain('safety');
    expect(core).not.toContain('Legacy');
  });
});
