// Compiles the full docs/contracts into a small runtime bundle for AI generation.
//   Source of truth (humans, review, Storybook): ai/design-system.md, ai/content-rules.md, ai/contracts/*.json, ai/*.json
//   Output (sent to the model, never hand-edited):  ai/runtime/bundle.json + readable *.md copies
// Only what a generator needs survives: names, enums, when to use / not, rules. Rationale, audits, contrast tables,
// migration notes and changelogs stay in the docs.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync } from 'node:fs';

const url = (p) => new URL(p, import.meta.url);
const read = (p) => readFileSync(url(p), 'utf8');
const json = (p) => JSON.parse(read(p));
const templates = json('../ai/templates.json');
const components = json('../ai/components.json');
const fullSchema = json('../ai/ui-tree.schema.json');
const screenRules = json('../ai/screen-rules.json');
const contracts = Object.fromEntries(readdirSync(url('../ai/contracts/')).filter((f) => f.endsWith('.json')).map((f) => { const c = json(`../ai/contracts/${f}`); return [c.component, c]; }));
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const tokens = (s) => Math.round(s.length / 3.6); // rough estimate; Claude tokenizer is close to this for English/markdown/JSON

/* ---------- 1. Core rules: the marked <!-- ai:runtime --> blocks of the rule docs ---------- */
const extract = (md) => [...md.matchAll(/<!-- ai:runtime -->\n([\s\S]*?)\n<!-- \/ai:runtime -->/g)].map((m) => m[1].trim()).join('\n\n');
const shrink = (md) => md.replace(/\*\*(.+?)\*\*/g, '$1').replace(/^## \d+[a-z]?\. /gm, '## ').replace(/^### \d+\.\d+ /gm, '### ').replace(/\n{3,}/g, '\n\n');
const core = shrink([
  '# Product', extract(read('../ai/product-context.md')),
  '# UI principles', extract(read('../ai/design-system.md')),
  '# Content & safety rules (MUST = hard limit)', extract(read('../ai/content-rules.md')),
].join('\n\n'));

/* ---------- 2. Component + pattern digests ---------- */
const EXTRA = new Set(['Practice Canvas', 'Tool Dock', 'Timer', 'Streak Card', 'Vocabulary Card']);
const propLine = (props = {}) => Object.entries(props).filter(([k]) => !k.includes('|') && !k.includes('..')).map(([k, p]) => {
  if (p.type === 'VARIANT') return `${k}: ${p.options.join('|')}${p.default ? ` (=${p.default})` : ''}`;
  if (p.type === 'BOOLEAN') return `${k}: bool`;
  if (p.type === 'INSTANCE_SWAP') return `${k}: Icon/<name>`;
  return `${k}: text`;
}).join(' · ');

function componentDigest(c) {
  const k = contracts[c.name];
  const lines = [`### ${c.name}`, c.purpose ?? ''];
  if (c.props) lines.push(`Props: ${propLine(c.props)}`);
  if (k?.ai) {
    // Contract v1 components: the short `ai` block is the runtime part; the rest is for people.
    if (k.ai.use) lines.push(`Use: ${k.ai.use}`);
    if (k.ai.avoid) lines.push(`Avoid: ${k.ai.avoid}`);
    if (k.ai.rules?.length) lines.push(`Rules: ${k.ai.rules.join(' · ')}`);
  } else if (k) {
    lines.push(`Not for: ${k.overview.notFor.map((n) => `${n.need} → ${n.use}`).join('; ')}`);
    lines.push(...k.variants.map((v) => `- ${v.name}: ${v.useWhen.join(' ')} Avoid: ${v.avoid.join(' ')}`));
    lines.push(`Sizes: ${k.sizes.map((s) => `${s.name} = ${s.use}`).join(' | ')}`);
    lines.push(`Rules: ${k.rules.map((r) => r.rule).join(' · ')}`);
    lines.push(`Labels: ${k.content.rules[0]} Good: ${k.content.do.join(', ')}.`);
  } else {
    if (c.use?.length) lines.push(`Use: ${[].concat(c.use).join(' · ')}`);
    if (c.dont?.length) lines.push(`Don't: ${[].concat(c.dont).join(' · ')}`);
  }
  return lines.filter(Boolean).join('\n');
}
function patternDigest(p) {
  const props = Object.entries(p.props ?? {}).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join('|') : JSON.stringify(v)}`).join(' · ');
  return [`### ${p.name} (pattern)`, props && `Props: ${props}`, p.exposed?.length && `Exposed: ${p.exposed.join(', ')}`, p.rules?.length && `Rules: ${p.rules.join(' · ')}`].filter(Boolean).join('\n');
}
const componentDigests = Object.fromEntries(components.components.map((c) => [c.name, componentDigest(c)]));
const patternDigests = Object.fromEntries(templates.patterns.map((p) => [p.name, patternDigest(p)]));

/* ---------- 3. Which components each template can use ---------- */
// Components a pattern renders internally (the model sets their props through the pattern).
// From ai/relationships.json (Figma nesting), never written by hand.
const relationships = JSON.parse(read('../ai/relationships.json'));
const PATTERN_USES = Object.fromEntries(templates.patterns.map((p) => [p.name, relationships.edges.filter((e) => e.from === p.name && e.kind === 'contains').map((e) => e.to)]));
const KNOWN = [...components.components.map((c) => c.name), ...EXTRA, ...templates.patterns.map((p) => p.name)];
const namesIn = (text) => {
  const out = new Set();
  for (const part of text.replace(/\(.*?\)/g, '').split(/\+| - |,/)) {
    const p = part.trim().toLowerCase();
    const hit = KNOWN.filter((k) => p === k.toLowerCase() || p.startsWith(`${k.toLowerCase()} `)).sort((a, b) => b.length - a.length)[0];
    if (hit) out.add(hit);
  }
  return out;
};
function allowedFor(t) {
  const set = new Set();
  for (const r of t.regions) {
    if (r.kind === 'fixed' && r.component) set.add(r.component);
    for (const a of r.accepts ?? []) namesIn(a).forEach((n) => set.add(n));
  }
  for (const o of t.overlays ?? []) namesIn(o).forEach((n) => set.add(n));
  for (const n of [...set]) (PATTERN_USES[n] ?? []).forEach((d) => set.add(d));
  const isPattern = (n) => n in patternDigests;
  return { components: [...set].filter((n) => !isPattern(n)).sort(), patterns: [...set].filter(isPattern).sort() };
}

function templateDigest(t) {
  const fixed = t.regions.filter((r) => r.kind === 'fixed').map((r) => `${r.component}${r.props ? ` ${JSON.stringify(r.props)}` : ''}`);
  const slots = t.regions.filter((r) => r.kind !== 'fixed').map((r) => {
    const s = r.slotSettings ?? {};
    const lim = s.minChildren !== undefined || s.maxChildren !== undefined ? `, ${s.minChildren ?? 0}..${s.maxChildren ?? 'n'} items` : '';
    return `- ${r.name} (${r.required ? 'required' : 'optional'}${lim}): accepts ${(r.accepts ?? []).join(' | ')}${r.rules?.length ? `. Rules: ${r.rules.join('; ')}` : ''}`;
  });
  const r = screenRules.templates[t.name] ?? { compose: [], actions: [] };
  const actions = r.actions.map((id) => {
    const a = screenRules.actions[id];
    const params = Object.entries(a.params).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join('|') : v}`).join(', ');
    return `- ${id}${params ? `(${params})` : ''}: ${a.effect}`;
  });
  let example = '';
  try { example = JSON.stringify(json(`../ai/examples/${slug(t.name)}.json`)); } catch { /* no example yet */ }
  return [`## Template: ${t.name}`, `Use: ${t.use}. Background: ${t.background}${t.scrolls ? ', scrolls' : ''}.`,
    'How to fill it:', ...r.compose.map((c) => `- ${c}`),
    'Actions (the only things buttons and cards may do here; put {"id","params"} in "action"):', ...actions,
    example && `Example (valid; adapt to the context, never copy its data):\n${example}`, `Fixed regions (set props via "fixed"): ${fixed.join(' · ') || 'none'}`, 'Slots:', ...(slots.length ? slots : ['- none']), t.overlays?.length ? `Overlay layer (optional, "overlay"): ${t.overlays.join(' | ')}` : ''].filter(Boolean).join('\n');
}

/* ---------- 4. Per-template JSON Schema (only this template's slots and components) ---------- */
function templateSchema(t, allowed) {
  const s = structuredClone(fullSchema);
  const allow = new Set([...allowed.components, ...allowed.patterns]);
  s.$defs.componentNode.oneOf = s.$defs.componentNode.oneOf.filter((b) => allow.has(b.properties.component.const));
  if (!s.$defs.componentNode.oneOf.length) s.$defs.componentNode = { not: {} };
  s.$defs.action.properties.id.enum = (screenRules.templates[t.name]?.actions ?? []);
  s.$defs.patternNode.properties.pattern.enum = s.$defs.patternNode.properties.pattern.enum.filter((p) => allow.has(p));
  if (!s.$defs.patternNode.properties.pattern.enum.length) s.$defs.patternNode = { not: {} };
  const tree = s.$defs.uiTree;
  const branch = tree.allOf.find((b) => b.if.properties.template.const === t.name).then;
  tree.properties.template = { const: t.name };
  tree.properties.slots = branch.properties?.slots ?? { type: 'object', maxProperties: 0 };
  if (branch.required) tree.required = [...new Set([...tree.required, ...branch.required])];
  delete tree.allOf;
  if (!t.overlays?.length) delete tree.properties.overlay;
  s.title = `Doooodle UI response · ${t.name}`;
  delete s.$id;
  return s;
}

/* ---------- 5. Assemble ---------- */
const index = templates.templates.map((t) => `- ${t.name}: ${t.use}`).join('\n');
const out = { version: templates.version, generatedFrom: ['ai/product-context.md', 'ai/screen-rules.json', 'ai/examples/*.json', 'ai/design-system.md', 'ai/content-rules.md', 'ai/templates.json', 'ai/components.json', 'ai/contracts/*.json', 'ai/ui-tree.schema.json'], core, index, templates: {}, components: componentDigests, patterns: patternDigests };
const report = [];
for (const t of templates.templates) {
  const allowed = allowedFor(t);
  const digest = [templateDigest(t), '# Components you may use on this screen', ...allowed.patterns.map((n) => patternDigests[n]), ...allowed.components.map((n) => componentDigests[n] ?? `### ${n}`)].join('\n\n');
  const schema = templateSchema(t, allowed);
  out.templates[t.name] = { digest, components: allowed.components, patterns: allowed.patterns, schema };
  report.push({ template: t.name, digest: tokens(digest), schema: tokens(JSON.stringify(schema)), components: allowed.components.length + allowed.patterns.length });
}

rmSync(url('../ai/runtime/'), { recursive: true, force: true });
mkdirSync(url('../ai/runtime/templates/'), { recursive: true });
writeFileSync(url('../ai/runtime/bundle.json'), JSON.stringify(out) + '\n');
writeFileSync(url('../ai/runtime/core.md'), `<!-- GENERATED by scripts/build-runtime.mjs. Do not edit: change the source docs. -->\n${core}\n`);
writeFileSync(url('../ai/runtime/index.md'), `<!-- GENERATED -->\n# Templates\n${index}\n`);
for (const [name, t] of Object.entries(out.templates)) writeFileSync(url(`../ai/runtime/templates/${slug(name)}.md`), `<!-- GENERATED -->\n${t.digest}\n`);

const coreT = tokens(core);
const rows = report.map((r) => ({ ...r, total: coreT + r.digest + r.schema }));
writeFileSync(url('../ai/runtime/budget.json'), JSON.stringify({ estimate: 'chars / 3.6', core: coreT, index: tokens(index), perTemplate: rows }, null, 2) + '\n');
console.log(`runtime: core ${coreT} tok · per template ${Math.min(...rows.map((r) => r.total))}-${Math.max(...rows.map((r) => r.total))} tok (core + digest + schema)`);
