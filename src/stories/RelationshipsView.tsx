import { useState } from 'react';
import rel from '../../ai/relationships.json';
import { Code } from './contract/ContractView';
import './contract/ContractView.css';
import './RelationshipsView.css';

interface Edge { from: string; to: string; kind: 'contains' | 'fixed' | 'accepts' | 'overlay'; where?: string }
const nodes = rel.nodes as { name: string; layer: 'template' | 'pattern' | 'component' }[];
const edges = rel.edges as Edge[];
const KIND: Record<Edge['kind'], string> = { contains: 'nests (Figma)', fixed: 'fixed region', accepts: 'slot accepts', overlay: 'overlay layer' };
const LAYERS = [['template', 'Templates'], ['pattern', 'Patterns'], ['component', 'Components']] as const;

/** Explorer for ai/relationships.json: pick a node to see what it holds and where it is used. */
export function RelationshipsView() {
  const [sel, setSel] = useState('Lesson');
  const down = edges.filter((e) => e.from === sel);
  const up = edges.filter((e) => e.to === sel);
  const role = (n: string) => (n === sel ? 'sel' : down.some((e) => e.to === n) ? 'down' : up.some((e) => e.from === n) ? 'up' : 'dim');
  return (
    <div className="dd-doc">
      <header className="dd-doc__header">
        <div className="dd-doc__eyebrow">Component relationship</div>
        <h1 className="dd-doc__h1">Who contains whom</h1>
        <p className="dd-doc__summary">
          {nodes.length} nodes, {edges.length} links. Nesting is read from the Figma file ({rel.figmaRead}); template regions come from templates.json.
          The same data is in each contract's <Code>composition</Code> block, feeds the AI runtime (which components a pattern brings along), and CI checks that the code nests the same components as Figma.
        </p>
      </header>
      <div className="dd-rel__legend">
        <span className="dd-rel__node dd-rel__node--sel">selected</span>
        <span className="dd-rel__node dd-rel__node--up">used in</span>
        <span className="dd-rel__node dd-rel__node--down">holds</span>
      </div>
      <div className="dd-rel__detail">
        <h2 className="dd-doc__h2">{sel}</h2>
        <div className="dd-rel__lists">
          <div>
            <h3 className="dd-doc__h3">Holds</h3>
            {down.length ? <ul className="dd-doc__list">{down.map((e) => <li key={e.to + e.kind + e.where}><b>{e.to}</b> <span className="dd-doc__muted">{KIND[e.kind]}{e.where ? ` · ${e.where}` : ''}</span></li>)}</ul> : <p className="dd-doc__muted">Nothing: a leaf.</p>}
          </div>
          <div>
            <h3 className="dd-doc__h3">Used in</h3>
            {up.length ? <ul className="dd-doc__list">{up.map((e) => <li key={e.from + e.kind + e.where}><b>{e.from}</b> <span className="dd-doc__muted">{KIND[e.kind]}{e.where ? ` · ${e.where}` : ''}</span></li>)}</ul> : <p className="dd-doc__muted">{nodes.find((x) => x.name === sel)?.layer === 'template' ? 'A screen: the top of the tree.' : 'Not used by a template or component yet.'}</p>}
          </div>
        </div>
      </div>
      <div className="dd-rel__cols">
        {LAYERS.map(([layer, title]) => (
          <div key={layer} className="dd-rel__col">
            <div className="dd-doc__eyebrow">{title}</div>
            <div className="dd-rel__chips">
            {nodes.filter((n) => n.layer === layer).map((n) => (
              <button key={n.name} type="button" className={`dd-rel__node dd-rel__node--${role(n.name)}`} onClick={() => setSel(n.name)}>{n.name}</button>
            ))}
            </div>
          </div>
        ))}
      </div>
      {rel.missing.length > 0 && (
        <div className="dd-doc__callout"><b>Missing components:</b> {rel.missing.map((m) => `${m.template} · ${m.slot}: ${m.need}`).join('; ')}</div>
      )}
    </div>
  );
}
