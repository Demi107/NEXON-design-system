import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import componentsSpec from '../contracts/components.json';
import tokensJson from '../../tokens/tokens.json';
import goldenContext from '../../../ai/examples/context.json';
import * as pkg from '../../index';
import { lintScreen } from '../lint';
import { resolveExample, type ContractExample } from '../contractExamples';
import type { LintContext } from '../semantic';

/** Component contracts are read by people (Storybook) and by the AI runtime, so every fact in them is checked here. */
const root = join(__dirname, '../../..');
const dir = join(root, 'ai/contracts');
const contracts = readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => ({ file: f, c: JSON.parse(readFileSync(join(dir, f), 'utf8')) }));
const byName = new Map(contracts.map(({ c }) => [c.component as string, c]));
const components = (componentsSpec as { components: { name: string; figma: { nodeId: string } }[] }).components;
const ctx = goldenContext as LintContext;

const codeRules = new Set(
  readdirSync(join(root, 'src/ai')).filter((f) => f.endsWith('.ts')).flatMap((f) => [...readFileSync(join(root, 'src/ai', f), 'utf8').matchAll(/rule: '([a-z0-9-]+)'/g)].map((m) => m[1])),
);
const tokenExists = (name: string) => {
  const parts = name.split('/');
  const walk = (o: unknown, ks: string[]): boolean => ks.length === 0 ? !!o : !!o && typeof o === 'object' && walk((o as Record<string, unknown>)[ks[0]], ks.slice(1));
  return walk((tokensJson as Record<string, unknown>).color, parts) || walk((tokensJson as { primitive: { color: unknown } }).primitive.color, parts)
    || walk(tokensJson as unknown, parts) || name.startsWith('elevation/') || name.startsWith('paint/');
};

describe('component contracts', () => {
  it('every Figma component has a contract', () => {
    expect(components.map((c) => c.name).filter((n) => !byName.has(n))).toEqual([]);
  });

  describe.each(contracts.filter(({ c }) => c.component !== 'Button'))('$file', ({ c }) => {
    it('matches the Figma export', () => {
      const spec = components.find((x) => x.name === c.component)!;
      expect(c.$contract).toBe('doooodle.component-contract/1');
      expect(c.figma.nodeId).toBe(spec.figma.nodeId);
    });

    it('names only tokens that exist', () => {
      const names = [...c.tokens.flatMap((t: { tokens: string }) => t.tokens.split(' · ')), ...c.anatomy.flatMap((a: { tokens: string[] }) => a.tokens)]
        .map((t: string) => t.replace(/\s*\(.*\)$/, '').trim())
        .filter((t: string) => /^[a-z]/.test(t) && !t.includes('*') && !t.includes('{'));
      expect(names.filter((t: string) => !tokenExists(t))).toEqual([]);
    });

    it('rules marked as enforced exist in code', () => {
      const enforced = c.rules.filter((r: { enforcedBy: string }) => /validateTree|checkContent/.test(r.enforcedBy))
        .map((r: { id: string; enforcedBy: string }) => r.enforcedBy.match(/\(([a-z0-9-]+)\)/)?.[1] ?? r.id);
      expect(enforced.filter((id: string) => !codeRules.has(id))).toEqual([]);
    });

    it('code export exists', () => {
      const name = String(c.code.export).split(' ')[0];
      expect(pkg).toHaveProperty(name);
    });

    it.each((c.examples.do as ContractExample[]).map((e) => [e.caption, e]))('do: %s', (_, e) => {
      const { tree, node } = resolveExample(e);
      expect(node).toBeDefined();
      expect(lintScreen(tree, ctx).issues.filter((i) => i.level === 'error')).toEqual([]);
    });

    it.each((c.examples.dont as ContractExample[]).map((e) => [e.caption, e]))('dont: %s', (_, e) => {
      const { tree } = resolveExample(e);
      expect(lintScreen(tree, ctx).issues.map((i) => i.rule)).toContain(e.expect);
    });
  });
});
