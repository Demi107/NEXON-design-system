import { useState } from 'react';
import rules from '../../ai/screen-rules.json';
import { UIRenderer } from '../ai/UIRenderer';
import { validateTree } from '../ai/validate';
import { goldenExamples } from '../ai/examples';
import type { TemplateName } from '../ai/schema';
import { Icon } from '../icons/Icon';
import { Section } from './contract/ContractView';
import './contract/ContractView.css';

type Rules = { status: string; actions: Record<string, { kind: string; effect: string; params: Record<string, string | string[]> }>; templates: Record<string, { intents: string[]; compose: string[]; actions: string[] }> };
const R = rules as unknown as Rules;
const params = (p: Record<string, string | string[]>) => Object.entries(p).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(' | ') : v}`).join(', ');

function TemplateRules({ name, n }: { name: TemplateName; n: number }) {
  const t = R.templates[name];
  const tree = goldenExamples[name];
  const issues = validateTree(tree).issues;
  const [log, setLog] = useState<string[]>([]);
  const [json, setJson] = useState(false);
  return (
    <Section n={n} title={name} lead={<>Intents: {t.intents.map((i) => <code key={i} className="dd-doc__code">{i}</code>)}</>}>
      <div className="dd-doc__variant" style={{ gridTemplateColumns: '1fr 395px' }}>
        <div className="dd-doc__variant-body">
          <h3 className="dd-doc__h3">How to fill it</h3>
          <ul className="dd-doc__list" style={{ marginTop: 0 }}>{t.compose.map((c) => <li key={c}>{c}</li>)}</ul>
          <h3 className="dd-doc__h3">Allowed actions</h3>
          <div className="dd-doc__table-wrap"><table className="dd-doc__table"><tbody>
            {t.actions.map((id) => <tr key={id}><td><code className="dd-doc__code">{id}</code></td><td>{R.actions[id].effect}{Object.keys(R.actions[id].params).length > 0 && <div className="dd-doc__note">params: {params(R.actions[id].params)}</div>}</td></tr>)}
          </tbody></table></div>
          <div className={`dd-doc__verdict dd-doc__verdict--${issues.length ? 'dont' : 'do'}`} style={{ borderRadius: 12, border: '1px solid var(--color-border-default)' }}>
            <Icon name={issues.length ? 'close' : 'check'} size={16} />
            <span>Golden example: {issues.length ? `${issues.length} lint issue(s)` : 'passes validateTree with zero issues'}</span>
          </div>
          <div className="dd-doc__raw" style={{ marginTop: 12 }}>
            <div className="dd-doc__raw-bar"><span>Tap things in the preview to see the action the app receives.</span><span className="dd-doc__raw-actions"><button className="dd-doc__btn" onClick={() => setJson((o) => !o)}>{json ? 'Hide' : 'Show'} JSON</button></span></div>
            {log.length > 0 && <pre className="dd-doc__pre" style={{ maxHeight: 120 }}>{log.slice(-4).join('\n')}</pre>}
            {json && <pre className="dd-doc__pre">{JSON.stringify(tree, null, 2)}</pre>}
          </div>
        </div>
        <div style={{ borderLeft: '1px solid var(--color-border-default)', maxHeight: 860, overflow: 'auto', ['--dd-safe-top' as string]: '20px' }}>
          <UIRenderer tree={tree} onAction={(a) => setLog((l) => [...l, `onAction ${JSON.stringify(a)}`])} />
        </div>
      </div>
    </Section>
  );
}

export function ScreenRulesPage() {
  const names = Object.keys(goldenExamples) as TemplateName[];
  const byKind = Object.entries(R.actions).reduce<Record<string, string[]>>((m, [id, a]) => ((m[a.kind] ??= []).push(id), m), {});
  return (
    <>
      <header className="dd-doc__header">
        <div className="dd-doc__eyebrow">AI · Screen rules</div>
        <h1 className="dd-doc__h1">Templates, actions & golden examples</h1>
        <p className="dd-doc__summary">How each template is filled, which app actions its buttons and cards may trigger, and one valid example per template. The model sees the same rules and example; the app implements every action, so generated screens never contain buttons that do nothing.</p>
        <p className="dd-doc__applies"><span className="dd-doc__pill dd-doc__pill--warn">{R.status}</span> · Source: <code className="dd-doc__code">ai/screen-rules.json</code>, <code className="dd-doc__code">{'ai/examples/*.json'}</code></p>
      </header>
      <Section n={0} title="Action catalog" lead="Every interactive element must carry one of these. validateTree blocks unknown actions, actions from other screens and missing params.">
        <div className="dd-doc__table-wrap"><table className="dd-doc__table"><thead><tr><th>Kind</th><th>Actions</th></tr></thead><tbody>
          {Object.entries(byKind).map(([k, ids]) => <tr key={k}><td><b>{k}</b></td><td>{ids.map((id) => <code key={id} className="dd-doc__code">{id}</code>)}</td></tr>)}
        </tbody></table></div>
      </Section>
      {names.map((n, i) => <TemplateRules key={n} name={n} n={i + 1} />)}
    </>
  );
}
