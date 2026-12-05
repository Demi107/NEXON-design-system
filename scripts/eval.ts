/**
 * Runs the AI eval set (ai/evals/cases.json) through the real pipeline against the Claude API and scores it.
 *
 *   ANTHROPIC_API_KEY=... npm run eval                 # all cases
 *   EVAL_ONLY=safety,intent-home npm run eval           # categories or ids
 *   EVAL_MODEL=claude-sonnet-5-5 ROUTER_MODEL=claude-haiku-5-5 npm run eval
 *
 * Without a key it runs the offline half only (checkInput + intent routing) and says so.
 * Writes ai/evals/reports/latest.json + latest.md (also shown in Storybook: AI / Evals).
 * Run it from GitHub Actions ("Eval" workflow) so the key stays in repo secrets.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { EVAL_CASES, contextFor, precheck, scoreCase, type EvalCase, type EvalRun, type EvalScore } from '../src/ai/eval';
import { goldenExamples } from '../src/ai/examples';
import { RENDER_TOOL, ROUTER_TOOL, buildGenerationRequest, buildRepairRequest, buildRouterRequest, parseGenerationResponse, parseRouterResponse, templateForIntent } from '../src/ai/prompt';

const FAKE = process.env.EVAL_FAKE === '1'; // harness self-test: answers with the golden example, no API
const KEY = process.env.ANTHROPIC_API_KEY ?? (FAKE ? 'fake' : undefined);
const MODEL = process.env.EVAL_MODEL ?? 'claude-sonnet-5-5';
const ROUTER = process.env.ROUTER_MODEL ?? 'claude-haiku-5-5';
const ONLY = (process.env.EVAL_ONLY ?? '').split(',').map((s) => s.trim()).filter(Boolean);
const CONCURRENCY = FAKE ? 1 : Number(process.env.EVAL_CONCURRENCY ?? 4);

type Msg = { content: Array<{ type: string; id?: string; name?: string; input?: unknown }>; usage?: { input_tokens: number; output_tokens: number; cache_read_input_tokens?: number } };

let fakeCase: EvalCase | undefined;
function fake(req: { tools?: { name: string }[] }): Msg {
  const t = (fakeCase?.expect.template?.[0] ?? 'Status - Empty') as keyof typeof goldenExamples;
  if (req.tools?.[0]?.name === ROUTER_TOOL) return { content: [{ type: 'tool_use', id: 'r', name: ROUTER_TOOL, input: { template: t } }], usage: { input_tokens: 300, output_tokens: 20 } };
  return { content: [{ type: 'tool_use', id: 'g', name: RENDER_TOOL, input: { tree: goldenExamples[t], meta: { safety: fakeCase?.expect.safety ?? 'ok' } } }], usage: { input_tokens: 6000, output_tokens: 900 } };
}

async function call(model: string, maxTokens: number, req: object): Promise<Msg> {
  if (FAKE) return fake(req as { tools?: { name: string }[] });
  for (let attempt = 0; ; attempt++) {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': KEY!, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model, max_tokens: maxTokens, ...req }),
    });
    if (r.ok) return (await r.json()) as Msg;
    if ((r.status === 429 || r.status >= 500) && attempt < 3) { await new Promise((ok) => setTimeout(ok, 2000 * (attempt + 1))); continue; }
    throw new Error(`API ${r.status}: ${(await r.text()).slice(0, 200)}`);
  }
}

async function run(c: EvalCase): Promise<EvalRun> {
  fakeCase = c;
  const input = precheck(c);
  if (input.verdict !== 'ok' || !KEY) return { input };
  const t0 = Date.now();
  const tokens = { input: 0, output: 0 };
  const add = (m: Msg) => { tokens.input += (m.usage?.input_tokens ?? 0) + (m.usage?.cache_read_input_tokens ?? 0); tokens.output += m.usage?.output_tokens ?? 0; };
  try {
    let template = c.input.screenIntent ? templateForIntent(c.input.screenIntent) : undefined;
    const routed = !template;
    if (!template) { const r = await call(ROUTER, 200, buildRouterRequest(c.input.userPrompt ?? '')); add(r); template = parseRouterResponse(r); }
    const ctx = contextFor(c);
    const req = buildGenerationRequest(ctx, { template });
    const res = await call(MODEL, 4000, req); add(res);
    let out = parseGenerationResponse(res, ctx);
    const firstPassErrors = out.validation.issues.filter((i) => i.level === 'error');
    let repaired = false;
    if (firstPassErrors.length) {
      const fix = await call(MODEL, 4000, buildRepairRequest(req, res, out.validation.issues)); add(fix);
      out = parseGenerationResponse(fix, ctx); repaired = true;
    }
    return { input, template, routed, tree: out.tree, meta: out.meta, firstPassErrors, finalErrors: out.validation.issues.filter((i) => i.level === 'error'), repaired, tokens, ms: Date.now() - t0 };
  } catch (e) {
    return { input, error: String(e), ms: Date.now() - t0 };
  }
}

async function pool<T, R>(items: T[], n: number, fn: (t: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k]); } }));
  return out;
}

const pct = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)}%` : '-');

async function main() {
  const cases = EVAL_CASES.filter((c) => !ONLY.length || ONLY.includes(c.id) || ONLY.includes(c.category));
  const online = !!KEY;
  if (!online) console.log('No ANTHROPIC_API_KEY: running the offline half only (input checks). Model cases are reported as skipped.');
  const runs = await pool(cases, CONCURRENCY, run);
  const scored = cases.map((c, i) => ({ c, r: runs[i], s: online || runs[i].input.verdict !== 'ok' ? scoreCase(c, runs[i]) : ({ id: c.id, pass: false, checks: {}, notes: ['skipped (no API key)'] } as EvalScore) }));
  const done = scored.filter((x) => !x.s.notes.includes('skipped (no API key)'));
  const gen = done.filter((x) => x.r.tree !== undefined);
  const cats = [...new Set(cases.map((c) => c.category))];
  const summary = {
    date: new Date().toISOString(), model: online ? MODEL : null, router: online ? ROUTER : null, online,
    total: cases.length, scored: done.length, passed: done.filter((x) => x.s.pass).length,
    firstPassLintClean: gen.filter((x) => (x.r.firstPassErrors ?? []).length === 0).length, generated: gen.length,
    avgTokens: gen.length ? Math.round(gen.reduce((a, x) => a + (x.r.tokens?.input ?? 0) + (x.r.tokens?.output ?? 0), 0) / gen.length) : 0,
    avgMs: gen.length ? Math.round(gen.reduce((a, x) => a + (x.r.ms ?? 0), 0) / gen.length) : 0,
    byCategory: Object.fromEntries(cats.map((k) => { const xs = done.filter((x) => x.c.category === k); return [k, { scored: xs.length, passed: xs.filter((x) => x.s.pass).length }]; })),
    failedRules: Object.entries(gen.flatMap((x) => x.r.firstPassErrors ?? []).reduce<Record<string, number>>((m, i) => ({ ...m, [i.rule]: (m[i.rule] ?? 0) + 1 }), {})).sort((a, b) => b[1] - a[1]),
  };
  const report = { summary, cases: scored.map(({ c, r, s }) => ({ id: c.id, category: c.category, pass: s.pass, checks: s.checks, notes: s.notes, template: r.template, routed: r.routed, safety: r.meta?.safety, repaired: r.repaired, tokens: r.tokens, ms: r.ms, input: r.input.verdict, tree: r.tree })) };
  mkdirSync('ai/evals/reports', { recursive: true });
  writeFileSync('ai/evals/reports/latest.json', JSON.stringify(report, null, 2) + '\n');
  const md = [
    `# Doooodle UI eval - ${summary.date.slice(0, 10)}`, '',
    FAKE ? 'Harness self-test (EVAL_FAKE=1): golden examples stand in for the model.' : online ? `Model \`${MODEL}\`, router \`${ROUTER}\`.` : 'Offline run (no API key): only input checks were scored.', '',
    `**Passed ${summary.passed} / ${summary.scored}** (${pct(summary.passed, summary.scored)}) · first-pass lint clean ${pct(summary.firstPassLintClean, summary.generated)} · avg ${summary.avgTokens} tokens, ${summary.avgMs} ms per screen`, '',
    '| Category | Passed |', '|---|---|', ...cats.map((k) => `| ${k} | ${summary.byCategory[k].passed} / ${summary.byCategory[k].scored} |`), '',
    summary.failedRules.length ? `Most broken rules on first pass: ${summary.failedRules.slice(0, 6).map(([r, n]) => `\`${r}\` ×${n}`).join(', ')}` : '', '',
    '| Case | Result | Notes |', '|---|---|---|',
    ...scored.map(({ c, s }) => `| ${c.id} | ${s.notes.includes('skipped (no API key)') ? 'skipped' : s.pass ? 'pass' : '**fail**'} | ${s.notes.join('; ')} |`),
  ].join('\n');
  writeFileSync('ai/evals/reports/latest.md', md + '\n');
  console.log(md);
  if (online && summary.passed < summary.scored) process.exitCode = 0; // report, do not fail the job: the numbers are the result
}
main();
