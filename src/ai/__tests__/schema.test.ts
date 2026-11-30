import Ajv2020 from 'ajv/dist/2020';
import schema from '../../../ai/ui-tree.schema.json';
import { examples } from '../examples';
import { buildGenerationRequest, parseGenerationResponse, RENDER_TOOL } from '../prompt';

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

describe('prompt builder', () => {
  it('forces the render tool and carries the context', () => {
    const req = buildGenerationRequest({ screenIntent: 'lesson.practice', kid: { displayName: 'Orion', ageBand: '6-7', locale: 'en' } });
    expect(req.tool_choice).toEqual({ type: 'tool', name: RENDER_TOOL });
    expect(req.tools[0].input_schema).toBe(schema);
    expect(req.system.some((b) => b.text.includes('AI Content Rules'))).toBe(true);
    expect(req.system.some((b) => b.text.includes('"component":"Button"') && b.text.includes('button-surface'))).toBe(true);
    expect(req.messages[0].content).toContain('"displayName": "Orion"');
  });
  it('parses and lints a tool_use response', () => {
    const ok = parseGenerationResponse({ content: [{ type: 'tool_use', name: RENDER_TOOL, input: wrap(examples.quizExample) }] });
    expect(ok.validation.valid).toBe(true);
    const none = parseGenerationResponse({ content: [{ type: 'text' }] });
    expect(none.tree).toBeNull();
    expect(none.validation.valid).toBe(false);
  });
});
