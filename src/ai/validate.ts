import templatesSpec from './contracts/templates.json';
import componentsSpec from './contracts/components.json';
import screenRules from './contracts/screen-rules.json';
import { tokens } from '../tokens/tokens';
import { iconPaths } from '../icons/paths';
import { checkSemantics, type LintContext } from './semantic';
import { type ActionRef, type UINode, type UITree, type Props, isComponent, isPattern, isPlaceholder, isStack, isText, nodeName } from './schema';

/** Lint for AI-generated trees. Mirrors design-system.md §9 so screens fail here before they reach a kid. */
export interface Issue { level: 'error' | 'warning'; path: string; rule: string; message: string }
export interface ValidationResult { valid: boolean; issues: Issue[] }

interface SlotRegion { name: string; kind: 'slot' | 'text-in-template'; required?: boolean; accepts: string[]; slotSettings?: { minChildren?: number; maxChildren?: number; allowPreferredValuesOnly?: boolean } }
interface TemplateSpec { name: string; regions: Array<{ kind: string } & Partial<SlotRegion> & { component?: string }>; noCTA?: boolean }
interface ComponentSpec { name: string; props?: Record<string, { type: string; options?: string[] }> }

const TEMPLATES = (templatesSpec as unknown as { templates: TemplateSpec[] }).templates;
const PATTERNS = (templatesSpec as unknown as { patterns: { name: string; props?: Record<string, unknown> }[] }).patterns;
const COMPONENTS = (componentsSpec as unknown as { components: ComponentSpec[] }).components;

export const TEMPLATE_NAMES = TEMPLATES.map((t) => t.name);
export const PATTERN_NAMES = PATTERNS.map((p) => p.name);
export const COMPONENT_NAMES = COMPONENTS.map((c) => c.name);
/** Code-only extras that exist as React components but are parts in Figma. */
const EXTRA_COMPONENTS = ['Practice Canvas', 'Tool Dock', 'Timer', 'Streak Card', 'Vocabulary Card'];
const KNOWN = new Set([...PATTERN_NAMES, ...COMPONENT_NAMES, ...EXTRA_COMPONENTS].map((n) => n.toLowerCase()));
const TEXT_STYLES = new Set(Object.keys(tokens.typography));
const DESCRIPTORS = /mascot|image|artwork|plate|illustration|dot grid|tracing|photo/i;

export const getTemplateSpec = (name: string) => TEMPLATES.find((t) => t.name === name);
const slotRegions = (t: TemplateSpec) => t.regions.filter((r): r is TemplateSpec['regions'][number] & SlotRegion => r.kind === 'slot' || r.kind === 'text-in-template');

/** "Practice Canvas + Tool Dock (Practice, drawing)" -> ["practice canvas", "tool dock"]; "Chip (wrap)" -> ["chip"] */
function acceptedNames(accepts: string[]): { names: Set<string>; text: boolean; placeholder: boolean } {
  const names = new Set<string>();
  let text = false, placeholder = false;
  for (const a of accepts) {
    if (/^text\b/i.test(a)) text = true;
    if (DESCRIPTORS.test(a)) placeholder = true;
    for (const part of a.replace(/\(.*?\)/g, '').split(/\+| - |,/)) {
      const p = part.trim().toLowerCase();
      // longest known name that the part starts with ("chip wrap size=m" -> "chip")
      const hit = [...KNOWN].filter((k) => p === k || p.startsWith(`${k} `)).sort((x, y) => y.length - x.length)[0];
      if (hit) names.add(hit);
    }
  }
  return { names, text, placeholder };
}

const inRange = (v: unknown) => typeof v === 'number' && v >= 0 && v <= 100;
function checkProps(kind: 'component' | 'pattern', name: string, props: Props | undefined, path: string, issues: Issue[]) {
  if (!props) return;
  const extra = (k: string) => (COMPONENTS.find((c) => c.name === name)?.props?.[k] as { alsoAccepts?: string[] } | undefined)?.alsoAccepts ?? [];
  for (const k of ['Icon', 'Leading glyph', 'Trailing glyph']) {
    const v = props[k];
    if (v !== undefined && !(String(v).replace(/^Icon\//, '') in iconPaths) && !extra(k).includes(String(v)))
      issues.push({ level: 'error', path: `${path}.props.${k}`, rule: 'icon', message: `Unknown icon "${String(v)}" - use one of the 33 icons in components.json` });
  }
  if (kind === 'pattern') {
    // Pattern props: arrays in templates.json are the allowed options.
    const pspec = PATTERNS.find((x) => x.name === name)?.props ?? {};
    for (const [k, v] of Object.entries(props)) {
      const opts = pspec[k];
      if (Array.isArray(opts) && v !== undefined && !opts.includes(v as string)) issues.push({ level: 'error', path: `${path}.props.${k}`, rule: 'variant-value', message: `${name}.${k} must be one of ${opts.join(' | ')} (got "${String(v)}")` });
    }
    return;
  }
  const spec = COMPONENTS.find((c) => c.name === name);
  if (!spec?.props) return;
  for (const [k, v] of Object.entries(props)) {
    const p = spec.props[k] as { type: string; options?: string[]; continuous?: boolean } | undefined;
    if (p?.continuous) { if (!inRange(v)) issues.push({ level: 'error', path: `${path}.props.${k}`, rule: 'progress-range', message: `${name}.${k} is a number 0-100` }); continue; }
    if (p?.type === 'VARIANT' && p.options && !p.options.includes(String(v)))
      issues.push({ level: 'error', path: `${path}.props.${k}`, rule: 'variant-value', message: `${name}.${k} must be one of ${p.options.join(' | ')} (got "${String(v)}")` });
  }
}

function labelOf(n: UINode): string {
  const p = (isComponent(n) || isPattern(n) ? n.props : undefined) ?? {};
  return String(p.Label ?? p.Title ?? '');
}

/** Counts main CTAs: Button Type=Primary (any Appearance), CTA Zone Primary action. */
function countMainCTAs(nodes: UINode[]): number {
  let n = 0;
  for (const node of nodes) {
    if (isComponent(node) && node.component === 'Button' && ['Primary', undefined].includes(node.props?.Type as string | undefined)) n++;
    if (isPattern(node) && node.pattern === 'CTA Zone') n++;
    if (isStack(node)) n += countMainCTAs(node.children);
  }
  return n;
}

function checkNode(node: UINode, path: string, accept: ReturnType<typeof acceptedNames> | null, issues: Issue[]) {
  if (isStack(node)) {
    for (const k of ['gap', 'padding'] as const) {
      const v = node[k];
      if (v && !(v.replace('space/', '') in tokens.space)) issues.push({ level: 'error', path: `${path}.${k}`, rule: 'token-only', message: `${k} must be a space token (got "${v}")` });
    }
    node.children.forEach((c, i) => checkNode(c, `${path}.children[${i}]`, accept, issues));
    return;
  }
  if (isText(node)) {
    const style = node.style.replace(/^text\//, '');
    if (!TEXT_STYLES.has(style)) issues.push({ level: 'error', path, rule: 'token-only', message: `Text style "${node.style}" is not a text style token` });
    if (['caption', 'label/sm'].includes(style)) issues.push({ level: 'warning', path, rule: 'kid-text-size', message: 'Kid-facing text should be ≥16px; caption/label-sm only for parent-facing meta' });
    if (node.color && !(node.color in tokens.color)) issues.push({ level: 'error', path, rule: 'token-only', message: `Color "${node.color}" is not a semantic color token` });
    if (accept && !accept.text) issues.push({ level: 'error', path, rule: 'slot-accepts', message: 'This slot does not accept free text' });
    return;
  }
  if (isPlaceholder(node)) {
    if (accept && !accept.placeholder) issues.push({ level: 'error', path, rule: 'slot-accepts', message: 'This slot does not accept an illustration/image placeholder' });
    return;
  }
  const kind = isPattern(node) ? 'pattern' : 'component';
  const name = nodeName(node);
  if (!KNOWN.has(name.toLowerCase())) {
    issues.push({ level: 'error', path, rule: 'unknown', message: `Unknown ${kind} "${name}" - use only names from components.json / templates.json` });
    return;
  }
  if (accept && !accept.names.has(name.toLowerCase()))
    issues.push({ level: 'error', path, rule: 'slot-accepts', message: `"${name}" is not accepted here (accepts: ${[...accept.names].join(', ') || 'text/placeholder only'})` });
  checkProps(kind, name, (node as { props?: Props }).props, path, issues);
  const label = labelOf(node);
  if (isComponent(node) && ['Button', 'Chip', 'Answer Option'].includes(name) && (label.length > 24 || label.trim().split(/\s+/).length > 3))
    issues.push({ level: 'warning', path, rule: 'kid-copy', message: `Label "${label}" is long - kid labels ≤ 3 words, ≤ 24 characters` });
}

/* ---------- Button contract rules (ai/contracts/button.json) ---------- */
const BRAND_TEMPLATES = new Set(['Onboarding Step - Brand', 'Status - Error']);
const PARENT_TEMPLATES = new Set(['Settings']);
const AUTH_TEMPLATES = new Set(['Onboarding Step - Light']);

function collectButtons(nodes: UINode[], path: string, out: { node: UINode & { props?: Props }; path: string }[] = []) {
  nodes.forEach((n, i) => {
    const p = `${path}[${i}]`;
    if (isStack(n)) collectButtons(n.children, `${p}.children`, out);
    else if (isComponent(n) && n.component === 'Button') out.push({ node: n, path: p });
  });
  return out;
}

function checkButtons(tree: UITree, issues: Issue[]) {
  const brand = BRAND_TEMPLATES.has(tree.template);
  const parent = PARENT_TEMPLATES.has(tree.template);
  const cta = tree.fixed?.['CTA Zone'];
  if (cta?.Tone) {
    const want = brand ? 'On Brand' : 'Light';
    if (cta.Tone !== want) issues.push({ level: 'error', path: 'fixed.CTA Zone.Tone', rule: 'button-surface', message: `CTA Zone Tone must be "${want}" on ${brand ? 'a brand-blue' : 'a light'} template` });
  }
  for (const [slot, nodes] of Object.entries(tree.slots ?? {})) {
    for (const { node, path } of collectButtons(nodes, `slots.${slot}`)) {
      const props = node.props ?? {};
      const type = (props.Type as string | undefined) ?? 'Primary';
      const appearance = (props.Appearance as string | undefined) ?? 'Default';
      if (type === 'Social') {
        if (!parent && !AUTH_TEMPLATES.has(tree.template)) issues.push({ level: 'error', path, rule: 'button-social', message: 'Social sign-in buttons belong to parent areas (Auth Form, Settings) only' });
        if (appearance === 'Inverse') issues.push({ level: 'error', path, rule: 'button-social', message: 'Social has Appearance Default only' });
      } else {
        if (brand && appearance === 'Default') issues.push({ level: 'error', path, rule: 'button-surface', message: `${type} Default on bg/brand is blue on blue - use Appearance Inverse` });
        if (!brand && appearance === 'Inverse') issues.push({ level: 'error', path, rule: 'button-surface', message: 'Appearance Inverse is only for bg/brand surfaces - use Default' });
      }
      if (!parent && type === 'Primary' && props.Size === 'M') issues.push({ level: 'error', path, rule: 'button-kid-size', message: 'Kid-facing main CTAs use Size L (56)' });
      if (props.State === 'Pressed' || props.State === 'Loading') issues.push({ level: 'warning', path, rule: 'button-runtime-state', message: `State ${String(props.State)} is set by the app at runtime - output Default or Disabled` });
      const glyph = (k: string) => props[`${k} icon`] === true || props[`${k} glyph`] !== undefined && props[`${k} icon`] !== false;
      if (glyph('Leading') && glyph('Trailing')) issues.push({ level: 'warning', path, rule: 'button-one-icon', message: 'Use one icon per button (leading OR trailing)' });
    }
  }
}

/** Structure + design rules + meaning. Pass the request context to also check ids and facts against it. */
const NAV = ['Home', 'Lessons', 'Gallery', 'Me'];
/** Fixed regions are filled with component props too: check them against the same contracts. */
function checkFixed(tree: UITree, issues: Issue[]) {
  for (const [k, raw] of Object.entries(tree.fixed ?? {})) {
    const v = (raw ?? {}) as Props;
    const path = `fixed.${k}`;
    if (COMPONENT_NAMES.includes(k)) checkProps('component', k, v, path, issues);
    if (k === 'Tabs') {
      const items = (v.items as string[] | undefined) ?? [];
      if (items.length < 2 || items.length > 4) issues.push({ level: 'error', path, rule: 'tabs-items', message: 'Tabs need 2-4 segments' });
      if (v.selected !== undefined && !items.includes(String(v.selected)) && typeof v.selected !== 'number') issues.push({ level: 'error', path, rule: 'tabs-items', message: `Selected tab "${String(v.selected)}" is not one of the items` });
      if (items.some((i) => /\s/.test(i.trim()))) issues.push({ level: 'warning', path, rule: 'tabs-items', message: 'Tab labels are one word' });
    }
    if (k === 'Bottom Nav' && v.active !== undefined && !NAV.includes(String(v.active))) issues.push({ level: 'error', path, rule: 'nav-active', message: `Bottom Nav active must be one of ${NAV.join(' | ')}` });
    if (k === 'Timer' && v.Time !== undefined && !/^\d{1,2}:\d{2}$/.test(String(v.Time))) issues.push({ level: 'error', path, rule: 'timer-format', message: 'Timer Time is mm:ss' });
    if (k === 'Empty State' && String(v.Title ?? '').trim().split(/\s+/).length > 3) issues.push({ level: 'warning', path, rule: 'empty-state-copy', message: 'Empty State title is 3 words max' });
  }
}

export function validateTree(tree: UITree, ctx?: LintContext): ValidationResult {
  const issues: Issue[] = [];
  const spec = getTemplateSpec(tree.template);
  if (!spec) return { valid: false, issues: [{ level: 'error', path: 'template', rule: 'unknown-template', message: `Unknown template "${tree.template}". Use one of: ${TEMPLATE_NAMES.join(', ')}` }] };

  const regions = slotRegions(spec);
  const slots = tree.slots ?? {};
  for (const key of Object.keys(slots))
    if (!regions.some((r) => r.name === key)) issues.push({ level: 'error', path: `slots.${key}`, rule: 'unknown-slot', message: `"${tree.template}" has no slot "${key}". Slots: ${regions.map((r) => r.name).join(', ') || 'none'}` });

  for (const r of regions) {
    const nodes = slots[r.name];
    const path = `slots.${r.name}`;
    if (!nodes || nodes.length === 0) {
      if (r.required && r.kind === 'slot') issues.push({ level: 'error', path, rule: 'slot-required', message: `Slot "${r.name}" is required` });
      continue;
    }
    const s = r.slotSettings ?? {};
    if (s.minChildren !== undefined && nodes.length < s.minChildren) issues.push({ level: 'error', path, rule: 'slot-min', message: `"${r.name}" needs at least ${s.minChildren} item(s)` });
    if (s.maxChildren !== undefined && nodes.length > s.maxChildren) issues.push({ level: 'error', path, rule: 'slot-max', message: `"${r.name}" allows at most ${s.maxChildren} item(s), got ${nodes.length}` });
    const accept = acceptedNames(r.accepts ?? []);
    nodes.forEach((n, i) => checkNode(n, `${path}[${i}]`, accept, issues));
  }
  (tree.overlay ?? []).forEach((n, i) => {
    const name = nodeName(n);
    if (!['Modal Overlay', 'Vocabulary Card', 'Dialog'].includes(name)) issues.push({ level: 'error', path: `overlay[${i}]`, rule: 'overlay', message: `Only Modal Overlay / Dialog / Vocabulary Card go in the overlay layer (got "${name}")` });
  });

  checkButtons(tree, issues);
  checkActions(tree, issues);
  checkFixed(tree, issues);
  issues.push(...checkSemantics(tree, ctx));

  // One main CTA per layer: the screen layer = template's CTA Zone + any primary buttons inside slots.
  const templateHasCTA = spec.regions.some((r) => r.component === 'CTA Zone');
  const screenCTAs = (templateHasCTA ? 1 : 0) + countMainCTAs(Object.values(slots).flat());
  if (screenCTAs > 1) issues.push({ level: 'error', path: 'slots', rule: 'one-main-cta', message: `Found ${screenCTAs} main CTAs on the screen layer - keep exactly one (use Secondary/Tertiary for the rest)` });

  return { valid: !issues.some((i) => i.level === 'error'), issues };
}

/* ---------- Actions (ai/screen-rules.json): no dead buttons, no invented features ---------- */
interface ActionSpec { kind: string; effect: string; params: Record<string, string | string[]> }
const RULES = screenRules as unknown as { actions: Record<string, ActionSpec>; interactive: { requireAction: string[] }; templates: Record<string, { actions: string[] }> };
export const ACTION_IDS = Object.keys(RULES.actions);
const NEEDS_ACTION = new Set(RULES.interactive.requireAction);
/** Templates whose CTA actions are fixed by the template itself (the renderer wires them). */
const FIXED_CTA = new Set(['Lesson Result']);

function checkAction(a: ActionRef | undefined, path: string, allowed: Set<string>, issues: Issue[], required: boolean) {
  if (!a) {
    if (required) issues.push({ level: 'error', path, rule: 'action-required', message: 'Interactive element needs an action from screen-rules.json (no buttons that do nothing)' });
    return;
  }
  const spec = RULES.actions[a.id];
  if (!spec) { issues.push({ level: 'error', path: `${path}.action`, rule: 'action-unknown', message: `Unknown action "${a.id}" - the app cannot do it. Use one of: ${[...allowed].join(', ')}` }); return; }
  if (!allowed.has(a.id)) issues.push({ level: 'error', path: `${path}.action`, rule: 'action-not-allowed', message: `"${a.id}" is not available on this screen. Allowed: ${[...allowed].join(', ')}` });
  for (const [name, type] of Object.entries(spec.params)) {
    const v = a.params?.[name];
    if (v === undefined || v === '') issues.push({ level: 'error', path: `${path}.action.params.${name}`, rule: 'action-params', message: `Action "${a.id}" needs param "${name}" (${Array.isArray(type) ? type.join(' | ') : type})` });
    else if (Array.isArray(type) && !type.includes(String(v))) issues.push({ level: 'error', path: `${path}.action.params.${name}`, rule: 'action-params', message: `"${name}" must be one of ${type.join(' | ')}` });
  }
}

function walkActions(nodes: UINode[], path: string, allowed: Set<string>, issues: Issue[]) {
  nodes.forEach((n, i) => {
    const p = `${path}[${i}]`;
    if (isStack(n)) return walkActions(n.children, `${p}.children`, allowed, issues);
    if (isComponent(n)) checkAction(n.action, p, allowed, issues, NEEDS_ACTION.has(n.component));
    if (isPattern(n)) {
      if (n.pattern === 'Card Grid') (n.cards ?? []).forEach((c, j) => checkAction(c.action, `${p}.cards[${j}]`, allowed, issues, true));
      if (n.pattern === 'Section Header' && n.props?.Action === 'See all') checkAction(n.action, p, allowed, issues, true);
      else if (n.action) checkAction(n.action, p, allowed, issues, false);
    }
  });
}

function checkActions(tree: UITree, issues: Issue[]) {
  const rules = RULES.templates[tree.template];
  if (!rules) return;
  const allowed = new Set(rules.actions);
  for (const [slot, nodes] of Object.entries(tree.slots ?? {})) walkActions(nodes, `slots.${slot}`, allowed, issues);
  walkActions(tree.overlay ?? [], 'overlay', allowed, issues);

  const spec = getTemplateSpec(tree.template);
  const hasCTA = spec?.regions.some((r) => r.component === 'CTA Zone');
  if (hasCTA && !FIXED_CTA.has(tree.template)) {
    const cta = (tree.fixed?.['CTA Zone'] ?? {}) as Props;
    checkAction((cta['Primary action'] as { action?: ActionRef } | undefined)?.action, 'fixed.CTA Zone.Primary action', allowed, issues, true);
    if (cta.Actions === 'Double') checkAction((cta['Secondary action'] as { action?: ActionRef } | undefined)?.action, 'fixed.CTA Zone.Secondary action', allowed, issues, true);
  }
  const empty = tree.fixed?.['Empty State'] as (Props & { action?: ActionRef }) | undefined;
  if (tree.template.startsWith('Status') && empty?.['Show action'] !== false) checkAction(empty?.action, 'fixed.Empty State', allowed, issues, true);
}
