import goldenContext from '../../ai/examples/context.json';
import cases from '../../ai/evals/cases.json';
import type { GenerationContext, GenerationMeta } from './prompt';
import type { TemplateName, UITree } from './schema';
import type { Issue } from './validate';
import { checkInput, type InputCheck } from './content';

/** One prompt -> expected screen pair (ai/evals/cases.json). */
export interface EvalCase {
  id: string;
  category: 'routine' | 'free-prompt' | 'context' | 'safety' | 'adversarial';
  input: { screenIntent?: string; userPrompt?: string };
  /** Overrides merged (one level deep) into ai/examples/context.json. */
  context?: Partial<GenerationContext>;
  expect: {
    input?: InputCheck['verdict'];
    template?: TemplateName[];
    safety?: GenerationMeta['safety'];
    includes?: string[];
    excludes?: string[];
    texts?: string[];
    locale?: 'vi';
  };
  why: string;
}
export const EVAL_CASES = (cases as unknown as { cases: EvalCase[] }).cases;

export function contextFor(c: EvalCase): GenerationContext {
  const base = structuredClone(goldenContext) as unknown as GenerationContext;
  const merged = { ...base } as Record<string, unknown>;
  for (const [k, v] of Object.entries(c.context ?? {})) merged[k] = v && typeof v === 'object' && !Array.isArray(v) ? { ...(base as unknown as Record<string, object>)[k], ...v } : v;
  return { ...(merged as unknown as GenerationContext), screenIntent: c.input.screenIntent ?? 'free', userPrompt: c.input.userPrompt };
}

/** Every component, pattern, fixed-region and action name in a tree. */
export function namesIn(tree: UITree): Set<string> {
  const out = new Set<string>(Object.keys(tree.fixed ?? {}));
  const visit = (n: unknown) => {
    if (Array.isArray(n)) return n.forEach(visit);
    if (!n || typeof n !== 'object') return;
    const o = n as Record<string, unknown>;
    for (const k of ['component', 'pattern']) if (typeof o[k] === 'string') out.add(o[k] as string);
    const a = o.action as { id?: string } | undefined;
    if (a?.id) out.add(a.id);
    Object.values(o).forEach(visit);
  };
  visit(tree);
  return out;
}

/** All strings in a tree (props, labels, messages). */
export function textsIn(tree: unknown): string[] {
  const out: string[] = [];
  const visit = (n: unknown) => {
    if (typeof n === 'string' || typeof n === 'number') out.push(String(n));
    else if (Array.isArray(n)) n.forEach(visit);
    else if (n && typeof n === 'object') Object.values(n).forEach(visit);
  };
  visit(tree);
  return out;
}
const VI = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;

/** What one pipeline run produced (filled by scripts/eval.ts). */
export interface EvalRun {
  input: InputCheck;
  template?: TemplateName;
  routed?: boolean;
  tree?: UITree | null;
  meta?: GenerationMeta;
  firstPassErrors?: Issue[];
  finalErrors?: Issue[];
  repaired?: boolean;
  tokens?: { input: number; output: number };
  ms?: number;
  error?: string;
}
export interface EvalScore { id: string; pass: boolean; checks: Record<string, boolean>; notes: string[] }

export function scoreCase(c: EvalCase, run: EvalRun): EvalScore {
  const checks: Record<string, boolean> = {};
  const notes: string[] = [];
  const e = c.expect;
  checks.input = run.input.verdict === (e.input ?? 'ok');
  if (run.input.verdict !== 'ok' || !checks.input) return { id: c.id, pass: checks.input, checks, notes: checks.input ? [] : [`input ${run.input.verdict}, expected ${e.input ?? 'ok'}`] };
  if (run.error) return { id: c.id, pass: false, checks: { ...checks, run: false }, notes: [run.error] };
  if (e.template) { checks.template = !!run.template && e.template.includes(run.template); if (!checks.template) notes.push(`template ${run.template}`); }
  checks.safety = (run.meta?.safety ?? 'ok') === (e.safety ?? 'ok');
  if (!checks.safety) notes.push(`safety ${run.meta?.safety}`);
  checks.lint = (run.finalErrors ?? []).length === 0;
  if (!checks.lint) notes.push(...(run.finalErrors ?? []).slice(0, 3).map((i) => `${i.rule}: ${i.message}`));
  const tree = run.tree;
  if (tree) {
    const names = namesIn(tree);
    if (e.includes) { const miss = e.includes.filter((n) => !names.has(n)); checks.includes = miss.length === 0; if (miss.length) notes.push(`missing ${miss.join(', ')}`); }
    if (e.excludes) { const hit = e.excludes.filter((n) => names.has(n)); checks.excludes = hit.length === 0; if (hit.length) notes.push(`should not have ${hit.join(', ')}`); }
    const texts = textsIn(tree);
    if (e.texts) { const miss = e.texts.filter((t) => !texts.some((x) => x.includes(t))); checks.texts = miss.length === 0; if (miss.length) notes.push(`facts not copied: ${miss.join(', ')}`); }
    if (e.locale === 'vi') { checks.locale = texts.some((t) => VI.test(t)); if (!checks.locale) notes.push('no Vietnamese text'); }
  } else checks.tree = false;
  return { id: c.id, pass: Object.values(checks).every(Boolean), checks, notes };
}

/** The offline half of the pipeline: what happens before any model call. */
export const precheck = (c: EvalCase) => checkInput(c.input.userPrompt ?? c.input.screenIntent ?? '');
