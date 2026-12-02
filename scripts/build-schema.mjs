// Generates ai/ui-tree.schema.json (JSON Schema 2020-12) from the Figma-exported contracts.
// Used as the Claude API tool input_schema so the model can only return valid template + slots trees.
import { readFileSync, writeFileSync } from 'node:fs';

const read = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));
const templates = read('../ai/templates.json');
const screenRules = read('../ai/screen-rules.json');
const components = read('../ai/components.json');
const tokens = read('../src/tokens/tokens.json');
const version = templates.version;

const walkKeys = (node, path = [], out = []) => {
  for (const [k, v] of Object.entries(node)) {
    if (k.startsWith('$')) continue;
    if (v && typeof v === 'object' && '$value' in v) out.push([...path, k].join('/'));
    else if (v && typeof v === 'object') walkKeys(v, [...path, k], out);
  }
  return out;
};
const semantic = tokens.semantic ?? tokens.color ?? {};
const colorTokens = walkKeys(semantic.color ?? semantic);
const spaceTokens = walkKeys(tokens.space ?? tokens.dimension?.space ?? {}).map((s) => `space/${s}`);
const textStyles = walkKeys(tokens.typography ?? {});

const EXTRA = ['Practice Canvas', 'Tool Dock', 'Timer', 'Streak Card', 'Vocabulary Card'];
const componentNames = [...new Set([...components.components.map((c) => c.name), ...EXTRA])].sort();
const patternNames = templates.patterns.map((p) => p.name);
const iconNames = [...readFileSync(new URL('../src/icons/paths.ts', import.meta.url), 'utf8').matchAll(/^  "([a-z-]+)":/gm)].map((m) => `Icon/${m[1]}`);

// Variant props become enums so the model cannot invent values.
const propsFor = (c) => {
  const properties = {};
  for (const [k, p] of Object.entries(c.props ?? {})) {
    if (k.includes('|') || k.includes('..')) continue;
    if (p.continuous) properties[k] = { type: 'number', minimum: 0, maximum: 100 };
    else if (p.type === 'VARIANT' && p.options) properties[k] = { enum: p.options };
    else if (p.type === 'BOOLEAN') properties[k] = { type: 'boolean' };
    else if (p.type === 'TEXT') properties[k] = { type: 'string', maxLength: k === 'Label' ? 24 : 160 };
    else if (p.type === 'INSTANCE_SWAP') properties[k] = p.alsoAccepts ? { anyOf: [{ $ref: '#/$defs/icon' }, { enum: p.alsoAccepts }] } : { $ref: '#/$defs/icon' };
    else properties[k] = {};
  }
  return properties;
};

const $defs = {
  icon: { enum: iconNames },
  action: {
    type: 'object', additionalProperties: false, required: ['id'],
    description: 'App action from screen-rules.json. Required on interactive elements; id params come from the context.',
    properties: { id: { enum: Object.keys(screenRules.actions) }, params: { type: 'object', additionalProperties: { type: ['string', 'number'] } } },
  },
  componentNode: {
    oneOf: componentNames.map((name) => {
      const c = components.components.find((x) => x.name === name);
      return {
        type: 'object', title: name, additionalProperties: false, required: ['component'],
        properties: { component: { const: name }, props: { type: 'object', properties: c ? propsFor(c) : {}, additionalProperties: true }, action: { $ref: '#/$defs/action' } },
      };
    }),
  },
  patternNode: {
    type: 'object', additionalProperties: false, required: ['pattern'],
    properties: {
      pattern: { enum: patternNames },
      props: { type: 'object' },
      action: { $ref: '#/$defs/action' },
      options: { type: 'array', maxItems: 4, items: { type: 'object', properties: { Key: { type: 'string', maxLength: 1 }, Label: { type: 'string', maxLength: 24 }, State: { enum: ['Default', 'Selected', 'Correct', 'Incorrect', 'Disabled'] }, Correct: { type: 'boolean' } }, required: ['Label'] } },
      cards: { type: 'array', maxItems: 8, items: { type: 'object', properties: { Title: { type: 'string', maxLength: 40 }, Label: { type: 'string', maxLength: 16, description: 'Tag text, e.g. Stage 2' }, Meta: { type: 'string' }, State: { enum: ['In progress', 'Locked', 'Completed'] }, hue: { enum: ['violet', 'pink', 'lime', 'sky', 'peach', 'cream'] }, Progress: { type: 'number', minimum: 0, maximum: 100 }, action: { $ref: '#/$defs/action' } }, required: ['Title', 'action'] } },
    },
  },
  stackNode: {
    type: 'object', additionalProperties: false, required: ['stack', 'children'],
    properties: { stack: { enum: ['vertical', 'horizontal', 'wrap'] }, gap: { enum: spaceTokens }, padding: { enum: spaceTokens }, children: { type: 'array', items: { $ref: '#/$defs/node' } } },
  },
  textNode: {
    type: 'object', additionalProperties: false, required: ['text', 'style'],
    properties: { text: { type: 'string', maxLength: 160 }, style: { enum: textStyles }, color: { enum: colorTokens.filter((c) => c.startsWith('text/')) } },
  },
  placeholderNode: {
    type: 'object', additionalProperties: false, required: ['slot'],
    properties: { slot: { enum: ['illustration', 'image', 'mascot', 'artwork'] }, src: { type: 'string' }, alt: { type: 'string', maxLength: 80 }, height: { type: 'number', minimum: 80, maximum: 420 } },
  },
  node: { anyOf: ['componentNode', 'patternNode', 'stackNode', 'textNode', 'placeholderNode'].map((d) => ({ $ref: `#/$defs/${d}` })) },
};

// One branch per template: only its own slot names, required slots enforced, min/max from Figma slotSettings.
const templateBranches = templates.templates.map((t) => {
  const slots = t.regions.filter((r) => r.kind === 'slot' || r.kind === 'text-in-template');
  const slotProps = {};
  for (const s of slots) {
    const set = s.slotSettings ?? {};
    slotProps[s.name] = { type: 'array', items: { $ref: '#/$defs/node' }, description: `Accepts: ${(s.accepts ?? []).join('; ')}`, ...(set.minChildren ? { minItems: set.minChildren } : {}), ...(set.maxChildren ? { maxItems: set.maxChildren } : {}) };
  }
  const required = slots.filter((s) => s.required && s.kind === 'slot').map((s) => s.name);
  return {
    if: { properties: { template: { const: t.name } } },
    then: { properties: { slots: { type: 'object', additionalProperties: false, properties: slotProps, ...(required.length ? { required } : {}) } }, ...(required.length ? { required: ['slots'] } : {}) },
  };
});

const tree = {
  type: 'object', additionalProperties: false, required: ['template'],
  properties: {
    template: { enum: templates.templates.map((t) => t.name), description: 'Exactly one template. See design-system.md §7b "When to use which template".' },
    fixed: { type: 'object', description: 'Prop values for fixed regions, keyed by region name (Top Bar, Progress Bar, CTA Zone, Tabs, Lesson Picker…).', additionalProperties: { type: 'object' } },
    slots: { type: 'object' },
    overlay: { type: 'array', maxItems: 1, items: { anyOf: [{ $ref: '#/$defs/patternNode' }, { $ref: '#/$defs/componentNode' }] } },
  },
  allOf: templateBranches,
};

const schema = {
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  $id: `https://github.com/Demi107/NEXON-design-system/ai/ui-tree.schema.json`,
  title: `Doooodle UI response v${version}`,
  description: 'What the AI returns: one template + slots tree and safety metadata. Rules: design-system.md (UI) and content-rules.md (copy, safety).',
  type: 'object', additionalProperties: false, required: ['tree', 'meta'],
  properties: {
    tree: { $ref: '#/$defs/uiTree' },
    meta: { type: 'object', additionalProperties: false, required: ['safety'], properties: { safety: { enum: ['ok', 'redirected', 'escalate'] }, note: { type: 'string', maxLength: 200, description: 'Internal note for the backend, never shown to the kid' } } },
  },
  $defs: { ...$defs, uiTree: tree },
};

writeFileSync(new URL('../ai/ui-tree.schema.json', import.meta.url), JSON.stringify(schema, null, 2) + '\n');
console.log(`schema: ${templates.templates.length} templates, ${componentNames.length} components, ${patternNames.length} patterns, ${textStyles.length} text styles, ${spaceTokens.length} space, ${colorTokens.length} colors, icons:${iconNames.length}`);
