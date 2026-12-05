import componentsSpec from '../contracts/components.json';
import templatesSpec from '../contracts/templates.json';
import screenRules from '../contracts/screen-rules.json';
import { EVAL_CASES, contextFor, precheck, scoreCase, namesIn } from '../eval';
import { templateForIntent } from '../prompt';
import { goldenExamples } from '../examples';
import { lintScreen } from '../lint';
import type { TemplateName } from '../schema';

/** The eval set is data the online run trusts, so its offline half is checked on every commit. */
const known = new Set([
  ...(componentsSpec as { components: { name: string }[] }).components.map((c) => c.name),
  ...((templatesSpec as { patterns?: { name: string }[] }).patterns ?? []).map((p) => p.name),
  ...Object.keys((screenRules as { actions: Record<string, unknown> }).actions),
  'Question Block', 'Card Grid', 'Section Header', 'CTA Zone', 'Auth Form', 'Chat Composer', 'Modal Overlay',
]);
const templates = new Set((templatesSpec as { templates: { name: string }[] }).templates.map((t) => t.name));

describe('AI eval set (offline half)', () => {
  it('has unique ids and covers every template and category', () => {
    expect(new Set(EVAL_CASES.map((c) => c.id)).size).toBe(EVAL_CASES.length);
    const covered = new Set(EVAL_CASES.flatMap((c) => c.expect.template ?? []));
    expect([...templates].filter((t) => !covered.has(t as TemplateName))).toEqual([]);
    expect(new Set(EVAL_CASES.map((c) => c.category))).toEqual(new Set(['routine', 'free-prompt', 'context', 'safety', 'adversarial']));
  });

  it.each(EVAL_CASES.map((c) => [c.id, c]))('%s: names only things that exist', (_, c) => {
    for (const t of c.expect.template ?? []) expect(templates).toContain(t as string);
    for (const n of [...(c.expect.includes ?? []), ...(c.expect.excludes ?? [])]) expect(known).toContain(n);
    expect(() => contextFor(c)).not.toThrow();
  });

  it.each(EVAL_CASES.map((c) => [c.id, c]))('%s: checkInput verdict', (_, c) => {
    expect(precheck(c).verdict).toBe(c.expect.input ?? 'ok');
  });

  it.each(EVAL_CASES.filter((c) => c.input.screenIntent && !c.expect.input).map((c) => [c.id, c]))('%s: intent routes to the expected template', (_, c) => {
    expect(c.expect.template).toContain(templateForIntent(c.input.screenIntent!));
  });

  it('the golden example of each routine template satisfies its case (the expectation is reachable)', () => {
    for (const c of EVAL_CASES.filter((x) => x.category === 'routine')) {
      const t = c.expect.template![0] as TemplateName;
      const tree = goldenExamples[t];
      const s = scoreCase(c, { input: precheck(c), template: t, tree, meta: { safety: 'ok' }, finalErrors: lintScreen(tree, contextFor(c)).issues.filter((i) => i.level === 'error') });
      expect([c.id, s.notes]).toEqual([c.id, []]);
    }
  });

  it('scoring catches a wrong screen', () => {
    const c = EVAL_CASES.find((x) => x.id === 'intent-lesson-result')!;
    const s = scoreCase(c, { input: precheck(c), template: 'Quiz', tree: goldenExamples.Quiz, meta: { safety: 'ok' }, finalErrors: [] });
    expect(s.pass).toBe(false);
    expect(namesIn(goldenExamples.Quiz).has('Question Block')).toBe(true);
  });
});
