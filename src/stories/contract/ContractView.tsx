import { useState, type ReactNode } from 'react';
import { Icon } from '../../icons/Icon';
import './ContractView.css';

/**
 * Renders a component contract (ai/contracts/*.json) for humans.
 * The JSON is the single source: AI tools read the file, people read this page. Never hand-write docs that duplicate it.
 */

type Row = Record<string, unknown>;
export interface Contract {
  component: string; status: string; version: string; updated: string;
  figma: { file: string; nodeId: string; componentSet: string };
  code: { import: string; source: string };
  appliesTo: string;
  overview: { summary: string; principle: string; whyItMatters: string; notFor: { need: string; use: string }[] };
  anatomy: { part: string; required: boolean; description: string; tokens: string[] }[];
  props: Record<string, Row>;
  variants: { name: string; emphasis: string; description: string; useWhen: string[]; avoid: string[]; tokens: Record<string, string>; surfaces: string[] }[];
  sizes: Row[]; sizeRationale: string;
  iconConfigurations: { name: string; use: string }[]; iconRules: string[];
  states: { name: string; figma: string; behavior: string }[];
  stateTokens: Record<string, Record<string, string>>;
  layout: { width: string; ctaZone: string; groups: Row[]; contextDefaults: Record<string, string> };
  content: { rules: string[]; do: string[]; dont: string[] };
  accessibility: { contrast: { pair: string; ratio: number; result: string }[]; rules: string[] };
  rules: { id: string; severity: string; rule: string; enforcedBy: string }[];
  migrationFromNexon?: { note: string; map: { nexon: string; doooodle: string; why: string }[] };
  gaps: { item: string; need: string; proposal: string }[];
  changelog: { version: string; date: string; changes: string }[];
}

const figmaUrl = (c: Contract) => `https://www.figma.com/design/${c.figma.file}/?node-id=${c.figma.nodeId.replace(':', '-')}`;

export const Section = ({ n, title, lead, children }: { n?: number | string; title: string; lead?: ReactNode; children?: ReactNode }) => (
  <section className="dd-doc__section">
    <h2 className="dd-doc__h2">{n !== undefined && <span className="dd-doc__num">{n}</span>}{title}</h2>
    {lead && <p className="dd-doc__lead">{lead}</p>}
    {children}
  </section>
);

export const Table = ({ head, rows }: { head: string[]; rows: ReactNode[][] }) => (
  <div className="dd-doc__table-wrap">
    <table className="dd-doc__table">
      <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
    </table>
  </div>
);
export const Code = ({ children }: { children: ReactNode }) => <code className="dd-doc__code">{children}</code>;
const tokens = (s: string) => s.split(' · ').map((t, i) => <div key={i}><Code>{t}</Code></div>);

export function ContractHeader({ c }: { c: Contract }) {
  return (
    <header className="dd-doc__header">
      <div className="dd-doc__eyebrow">{({ pattern: 'Pattern', template: 'Template' } as Record<string, string>)[(c as { layer?: string }).layer ?? ''] ?? 'Component'} contract</div>
      <h1 className="dd-doc__h1">{c.component}</h1>
      <p className="dd-doc__summary">{c.overview.summary}</p>
      <dl className="dd-doc__meta">
        <div><dt>Status</dt><dd><span className={`dd-doc__pill dd-doc__pill--${c.status === 'Approved' ? 'ok' : 'warn'}`}>{c.status}</span></dd></div>
        <div><dt>Version</dt><dd>{c.version}</dd></div>
        <div><dt>Updated</dt><dd>{c.updated}</dd></div>
        <div><dt>Figma</dt><dd><a href={figmaUrl(c)} target="_blank" rel="noreferrer">{c.figma.componentSet} · {c.figma.nodeId}</a></dd></div>
        <div><dt>Code</dt><dd><Code>{c.code.source}</Code></dd></div>
        <div><dt>For AI</dt><dd><Code>{(c as { file?: string }).file ?? `ai/contracts/${c.component.toLowerCase().replace(/ /g, '-')}.json`}</Code></dd></div>
      </dl>
      <p className="dd-doc__applies">{c.appliesTo}</p>
    </header>
  );
}

export function Principle({ c }: { c: Contract }) {
  return (
    <div className="dd-doc__callout dd-doc__callout--brand">
      <strong>{c.overview.principle}</strong>
      <span>{c.overview.whyItMatters}</span>
    </div>
  );
}

export const NotFor = ({ c }: { c: Contract }) => <Table head={['If you need…', 'Use instead']} rows={c.overview.notFor.map((r) => [r.need, <b key="u">{r.use}</b>])} />;

export const AnatomyParts = ({ c }: { c: Contract }) => (
  <ol className="dd-doc__anatomy">
    {c.anatomy.map((a, i) => (
      <li key={a.part}><span className="dd-doc__marker">{i + 1}</span><div><b>{a.part}</b>{!a.required && <span className="dd-doc__opt">optional</span>}<p>{a.description}</p><div className="dd-doc__chips">{a.tokens.map((t) => <Code key={t}>{t}</Code>)}</div></div></li>
    ))}
  </ol>
);

export const Props = ({ c }: { c: Contract }) => (
  <Table head={['Code prop', 'Figma property', 'Type / options', 'Default']} rows={Object.entries(c.props).map(([k, p]) => [
    <Code key="k">{k}</Code>,
    p.figma ? String(p.figma) : '-',
    p.options ? (p.options as string[]).map((o) => <Code key={o}>{o}</Code>) : <>{String(p.type)}{p.maxWords ? ` · ≤ ${String(p.maxWords)} words` : ''}{p.note ? <div className="dd-doc__note">{String(p.note)}</div> : null}</>,
    p.default !== undefined ? <Code key="d">{String(p.default)}</Code> : p.required ? 'required' : '-',
  ])} />
);

export function VariantCard({ v, brand, children }: { v: Contract['variants'][number]; brand?: boolean; children: ReactNode }) {
  return (
    <div className="dd-doc__variant">
      <div className={`dd-doc__variant-demo ${brand ? 'dd-doc__variant-demo--brand' : ''}`}>{children}</div>
      <div className="dd-doc__variant-body">
        <h3 className="dd-doc__h3">{v.name} <span className="dd-doc__pill">{v.emphasis}</span></h3>
        <p>{v.description}</p>
        <div className="dd-doc__dodont">
          <div><div className="dd-doc__label dd-doc__label--do"><Icon name="check" size={16} /> Use when</div><ul>{v.useWhen.map((u) => <li key={u}>{u}</li>)}</ul></div>
          <div><div className="dd-doc__label dd-doc__label--dont"><Icon name="close" size={16} /> Avoid</div><ul>{v.avoid.map((u) => <li key={u}>{u}</li>)}</ul></div>
        </div>
        <div className="dd-doc__chips">{Object.entries(v.tokens).map(([k, t]) => <span key={k} className="dd-doc__tok"><em>{k}</em> <Code>{t}</Code></span>)}</div>
        <div className="dd-doc__surfaces">Surfaces: {v.surfaces.map((s) => <Code key={s}>{s}</Code>)}</div>
      </div>
    </div>
  );
}

export const Sizes = ({ c }: { c: Contract }) => (
  <>
    <Table head={['Size', 'Height', 'Padding X', 'Gap', 'Typography', 'Use for']} rows={c.sizes.map((s) => [<b key="n">{String(s.name)}</b>, <>{String(s.height)} <Code>{String(s.heightToken)}</Code></>, <Code key="p">{String(s.paddingX)}</Code>, <Code key="g">{String(s.gap)}</Code>, String(s.typography), String(s.use)])} />
    <div className="dd-doc__callout"><strong>Rationale</strong><span>{c.sizeRationale}</span></div>
  </>
);

export const IconConfigs = ({ c }: { c: Contract }) => (
  <>
    <Table head={['Configuration', 'Use']} rows={c.iconConfigurations.map((i) => [<b key="n">{i.name}</b>, i.use])} />
    <ul className="dd-doc__list">{c.iconRules.map((r) => <li key={r}>{r}</li>)}</ul>
  </>
);

export const States = ({ c }: { c: Contract }) => (
  <>
    <Table head={['State', 'Figma', 'Behavior']} rows={c.states.map((s) => [<b key="n">{s.name}</b>, <Code key="f">{s.figma}</Code>, s.behavior])} />
    <h3 className="dd-doc__h3">Tokens per state</h3>
    <Table head={['Type', ...Object.keys(Object.values(c.stateTokens)[0])]} rows={Object.entries(c.stateTokens).map(([v, st]) => [<b key="v">{v}</b>, ...Object.values(st).map((t, i) => <div key={i}>{tokens(t)}</div>)])} />
  </>
);

export const Layout = ({ c }: { c: Contract }) => (
  <>
    <ul className="dd-doc__list"><li><b>Width.</b> {c.layout.width}</li><li><b>CTA Zone.</b> {c.layout.ctaZone}</li></ul>
    <Table head={['Context', 'Order', 'Gap', 'Note']} rows={c.layout.groups.map((g) => [<b key="c">{String(g.context)}</b>, String(g.order), <Code key="g">{String(g.gap)}</Code>, String(g.note ?? '')])} />
    <h3 className="dd-doc__h3">Default size by context</h3>
    <div className="dd-doc__chips">{Object.entries(c.layout.contextDefaults).map(([k, v]) => <span key={k} className="dd-doc__tok"><em>{k}</em> <Code>{v}</Code></span>)}</div>
  </>
);

export const Content = ({ c }: { c: Contract }) => (
  <>
    <ul className="dd-doc__list">{c.content.rules.map((r) => <li key={r}>{r}</li>)}</ul>
    <div className="dd-doc__dodont dd-doc__dodont--boxed">
      <div className="dd-doc__box dd-doc__box--do"><div className="dd-doc__label dd-doc__label--do"><Icon name="check" size={16} /> Do</div><div className="dd-doc__chips">{c.content.do.map((d) => <span key={d} className="dd-doc__word">{d}</span>)}</div></div>
      <div className="dd-doc__box dd-doc__box--dont"><div className="dd-doc__label dd-doc__label--dont"><Icon name="close" size={16} /> Don't</div><div className="dd-doc__chips">{c.content.dont.map((d) => <span key={d} className="dd-doc__word dd-doc__word--strike">{d}</span>)}</div></div>
    </div>
  </>
);

const verdict = (r: string) => (r.startsWith('AA') ? 'ok' : r.startsWith('Exempt') ? 'muted' : 'warn');
export const Accessibility = ({ c }: { c: Contract }) => (
  <>
    <Table head={['Pair', 'Ratio', 'Result']} rows={c.accessibility.contrast.map((p) => [<Code key="p">{p.pair}</Code>, <b key="r">{p.ratio.toFixed(2)} : 1</b>, <span key="v" className={`dd-doc__pill dd-doc__pill--${verdict(p.result)}`}>{p.result}</span>])} />
    <ul className="dd-doc__list">{c.accessibility.rules.map((r) => <li key={r}>{r}</li>)}</ul>
  </>
);

export const Rules = ({ c }: { c: Contract }) => (
  <Table head={['Rule id', 'Severity', 'Rule', 'Enforced by']} rows={c.rules.map((r) => [
    <Code key="i">{r.id}</Code>,
    <span key="s" className={`dd-doc__pill dd-doc__pill--${r.severity === 'error' ? 'err' : 'warn'}`}>{r.severity}</span>,
    r.rule,
    <span key="e" className={/validateTree|checkContent/.test(r.enforcedBy) ? 'dd-doc__auto' : 'dd-doc__muted'}>{/validateTree|checkContent/.test(r.enforcedBy) ? <><Icon name="check" size={14} /> {r.enforcedBy}</> : r.enforcedBy === 'review' ? 'Design review' : r.enforcedBy}</span>,
  ])} />
);

export const Migration = ({ c }: { c: Contract }) => c.migrationFromNexon ? (
  <>
    <p className="dd-doc__lead">{c.migrationFromNexon.note}</p>
    <Table head={['NEXON', 'Doooodle', 'Why']} rows={c.migrationFromNexon.map.map((m) => [<b key="n">{m.nexon}</b>, m.doooodle, <span key="w" className="dd-doc__muted">{m.why}</span>])} />
  </>
) : null;

export const Gaps = ({ c }: { c: Contract }) => c.gaps.length === 0 ? <p>No open gaps.</p> : <Table head={['Gap', 'Need', 'Proposal']} rows={c.gaps.map((g) => [<b key="i">{g.item}</b>, g.need, g.proposal])} />;
export const Changelog = ({ c }: { c: Contract }) => <Table head={['Version', 'Date', 'Changes']} rows={c.changelog.map((l) => [<Code key="v">{l.version}</Code>, l.date, l.changes])} />;

export function RawJSON({ c, path }: { c: Contract; path: string }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const text = JSON.stringify(c, null, 2);
  return (
    <div className="dd-doc__raw">
      <div className="dd-doc__raw-bar">
        <span><Code>{path}</Code> · {(text.length / 1024).toFixed(1)} KB · same file the AI reads</span>
        <span className="dd-doc__raw-actions">
          <button className="dd-doc__btn" onClick={() => { void navigator.clipboard?.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1500); }}>{copied ? 'Copied' : 'Copy JSON'}</button>
          <button className="dd-doc__btn" onClick={() => setOpen((o) => !o)}>{open ? 'Hide' : 'Show'} JSON</button>
        </span>
      </div>
      {open && <pre className="dd-doc__pre">{text}</pre>}
    </div>
  );
}
