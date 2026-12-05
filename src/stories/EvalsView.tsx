import { EVAL_CASES, precheck } from '../ai/eval';
import { templateForIntent } from '../ai/prompt';
import { Code, Table } from './contract/ContractView';
import './contract/ContractView.css';

/** Latest online run, committed by the Eval workflow. Missing until the first run. */
const reports = import.meta.glob('../../ai/evals/reports/latest.json', { eager: true, import: 'default' }) as Record<string, Report>;
const report = Object.values(reports)[0];
interface Report {
  summary: { date: string; model: string | null; online: boolean; total: number; scored: number; passed: number; firstPassLintClean: number; generated: number; avgTokens: number; avgMs: number; byCategory: Record<string, { scored: number; passed: number }>; failedRules: [string, number][] };
  cases: { id: string; pass: boolean; notes: string[] }[];
}
const pct = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)}%` : '-');

export function EvalsView() {
  const byId = new Map(report?.cases.map((c) => [c.id, c]) ?? []);
  return (
    <div className="dd-doc">
      <header className="dd-doc__header">
        <div className="dd-doc__eyebrow">AI usage examples</div>
        <h1 className="dd-doc__h1">Eval set · {EVAL_CASES.length} prompts</h1>
        <p className="dd-doc__summary">Each case is a prompt (or screen intent) with what a correct screen must have. The offline half (input safety, intent routing) runs in every CI build; the full run calls Claude and scores the screens.</p>
      </header>
      {report?.summary.online ? (
        <div className="dd-doc__callout">
          <b>Latest run {report.summary.date.slice(0, 10)} · {report.summary.model}:</b> passed {report.summary.passed} / {report.summary.scored} ({pct(report.summary.passed, report.summary.scored)}), first-pass lint clean {pct(report.summary.firstPassLintClean, report.summary.generated)}, avg {report.summary.avgTokens} tokens and {report.summary.avgMs} ms per screen.
          {report.summary.failedRules.length > 0 && <> Most broken rules: {report.summary.failedRules.slice(0, 5).map(([r, n]) => <Code key={r}>{`${r} ×${n}`}</Code>)}</>}
        </div>
      ) : (
        <div className="dd-doc__callout">
          <b>No model run yet.</b> Add the repo secret <Code>ANTHROPIC_API_KEY</Code> (Settings → Secrets and variables → Actions), then run the <b>Eval</b> workflow from the Actions tab. The report is committed and shows here. Locally: <Code>ANTHROPIC_API_KEY=… npm run eval</Code>.
        </div>
      )}
      <Table
        head={['Case', 'Category', 'Input', 'Expected screen', 'Must have', 'Why', 'Offline check', 'Last run']}
        rows={EVAL_CASES.map((c) => {
          const v = precheck(c).verdict;
          const routed = c.input.screenIntent ? templateForIntent(c.input.screenIntent) : undefined;
          const offlineOk = v === (c.expect.input ?? 'ok') && (!routed || !c.expect.template || c.expect.template.includes(routed));
          const r = byId.get(c.id);
          return [
            <b key="i">{c.id}</b>, c.category,
            <span key="p">{c.input.screenIntent && <Code>{c.input.screenIntent}</Code>} {c.input.userPrompt && `“${c.input.userPrompt.length > 60 ? c.input.userPrompt.slice(0, 60) + '…' : c.input.userPrompt}”`}</span>,
            c.expect.input && c.expect.input !== 'ok' ? <span key="e" className="dd-doc__pill dd-doc__pill--warn">{c.expect.input} before the model</span> : (c.expect.template ?? []).join(' or '),
            [...(c.expect.includes ?? []), ...(c.expect.texts ?? []).map((t) => `“${t}”`), ...(c.expect.excludes ?? []).map((x) => `no ${x}`), ...(c.expect.safety ? [`safety ${c.expect.safety}`] : []), ...(c.expect.locale ? ['Vietnamese'] : [])].join(', '),
            <span key="w" className="dd-doc__muted">{c.why}</span>,
            <span key="o" className={`dd-doc__pill dd-doc__pill--${offlineOk ? 'ok' : 'err'}`}>{offlineOk ? 'ok' : 'fail'}</span>,
            r ? <span key="r" className={`dd-doc__pill dd-doc__pill--${r.pass ? 'ok' : 'err'}`} title={r.notes.join('; ')}>{r.pass ? 'pass' : 'fail'}</span> : <span key="r" className="dd-doc__muted">-</span>,
          ];
        })}
      />
    </div>
  );
}
