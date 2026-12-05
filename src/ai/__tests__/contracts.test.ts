import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import componentsSpec from '../contracts/components.json';
import templatesSpec from '../contracts/templates.json';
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

describe('component relationships (ai/relationships.json)', () => {
  const rel = JSON.parse(readFileSync(join(root, 'ai/relationships.json'), 'utf8')) as { nodes: { name: string; layer: string }[]; edges: { from: string; to: string; kind: string }[] };
  const codeName: Record<string, string> = Object.fromEntries(contracts.filter(({ c }) => c.code).map(({ c }) => [c.component, String(c.code.export ?? c.code.import?.match(/\{ (\w+) \}/)?.[1] ?? '').split(' ')[0]]));
  /** Components that no template or component nests yet: listed on purpose, with the reason. */
  const STANDALONE: Record<string, string> = { 'Day Pill': 'Used by the My Streak screen, which is not a template yet.' };

  it('has a node for every component', () => {
    expect(components.map((c) => c.name).filter((n) => !rel.nodes.some((x) => x.name === n))).toEqual([]);
  });

  it('every component is used somewhere (or listed as standalone)', () => {
    const used = new Set(rel.edges.map((e) => e.to));
    expect(components.map((c) => c.name).filter((n) => !used.has(n) && !(n in STANDALONE))).toEqual([]);
  });

  it('contract composition blocks match the graph', () => {
    for (const { c } of contracts) {
      expect(c.composition.contains).toEqual([...new Set(rel.edges.filter((e) => e.from === c.component && e.kind === 'contains').map((e) => e.to))].sort());
      expect(c.composition.usedIn).toEqual([...new Set(rel.edges.filter((e) => e.to === c.component).map((e) => e.from))].sort());
    }
  });

  /** Figma nests these for looks only; code draws them inside the parent's own control. */
  const VISUAL_ONLY: Record<string, string> = { 'Lesson Picker -> Icon Button': 'The whole trigger row is one <button>; a nested Icon Button would be a button inside a button.' };
  const internal = (n: string) => /internal/.test(String(byName.get(n)?.code?.export ?? ''));
  it.each(rel.edges.filter((e) => e.kind === 'contains' && byName.get(e.from)?.code?.source && codeName[e.to] && !internal(e.to) && !VISUAL_ONLY[`${e.from} -> ${e.to}`]).map((e) => [`${e.from} -> ${e.to}`, e]))('code mirrors Figma nesting: %s', (_, e) => {
    const src = readFileSync(join(root, byName.get(e.from).code.source), 'utf8');
    expect(src).toMatch(new RegExp(`<${codeName[e.to]}\\b`));
  });
});

describe('pattern and template contracts', () => {
  const tplSpec = templatesSpec as unknown as { patterns: { name: string; figma: { nodeId: string } }[]; templates: { name: string; figma: { nodeId: string }; regions: unknown[] }[] };
  const layer = (sub: string) => readdirSync(join(dir, sub)).filter((f) => f.endsWith('.json')).map((f) => ({ file: `${sub}/${f}`, c: JSON.parse(readFileSync(join(dir, sub, f), 'utf8')) }));
  const all = [...layer('patterns'), ...layer('templates')];

  it('every pattern and template has a contract', () => {
    const have = new Set(all.map(({ c }) => c.component));
    expect([...tplSpec.patterns, ...tplSpec.templates].map((x) => x.name).filter((n) => !have.has(n))).toEqual([]);
  });

  describe.each(all)('$file', ({ c }) => {
    it('matches templates.json and the code', () => {
      const spec = [...tplSpec.patterns, ...tplSpec.templates].find((x) => x.name === c.component)!;
      expect(c.figma.nodeId).toBe(spec.figma.nodeId);
      expect(pkg).toHaveProperty(c.code.export);
      if (c.layer === 'template') {
        expect(c.regions.length).toBe((spec as unknown as { regions: unknown[] }).regions.length);
        expect(() => readFileSync(join(root, c.goldenExample))).not.toThrow();
      }
    });
    it('rules marked as enforced exist in code', () => {
      const ids = c.rules.filter((r: { enforcedBy: string }) => /validateTree|checkContent/.test(r.enforcedBy)).map((r: { id: string }) => r.id);
      expect(ids.filter((id: string) => !codeRules.has(id))).toEqual([]);
    });
    it.each((c.examples.do as ContractExample[]).map((e) => [e.caption, e]))('do: %s', (_, e) => {
      expect(lintScreen(resolveExample(e).tree, ctx).issues.filter((i) => i.level === 'error')).toEqual([]);
    });
    it.each((c.examples.dont as ContractExample[]).map((e) => [e.caption, e]))('dont: %s', (_, e) => {
      expect(lintScreen(resolveExample(e).tree, ctx).issues.map((i) => i.rule)).toContain(e.expect);
    });
  });
});
