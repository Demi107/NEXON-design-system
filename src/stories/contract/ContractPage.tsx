import { Icon } from '../../icons/Icon';
import { UIRenderer } from '../../ai/UIRenderer';
import { lintScreen } from '../../ai/lint';
import { resolveExample, type ContractExample } from '../../ai/contractExamples';
import type { LintContext } from '../../ai/semantic';
import goldenContext from '../../../ai/examples/context.json';
import { Accessibility, AnatomyParts, Changelog, Code, Content, ContractHeader, Gaps, NotFor, Principle, Props, RawJSON, Rules, Section, Table, type Contract } from './ContractView';
import './ContractView.css';

/**
 * One page per component contract (ai/contracts/<slug>.json, format doooodle.component-contract/1).
 * Every word comes from the JSON; examples are resolved from the golden examples and linted live.
 */
export interface ContractV1 extends Omit<Contract, 'variants' | 'states' | 'layout' | 'sizes' | 'sizeRationale' | 'iconConfigurations' | 'iconRules' | 'stateTokens' | 'overview' | 'accessibility'> {
  accessibility: Contract['accessibility'] & { role: string };
  overview: Contract['overview'] & { useWhen: string[] };
  variantAxis: string | null;
  variants: { name: string; figma: string; description: string; useWhen: string[]; avoid: string[] }[];
  states: { name: string; figma: string; behavior: string }[];
  tokens: { role: string; tokens: string }[];
  layout: string[];
  examples: { do: ContractExample[]; dont: ContractExample[] };
  ai?: { use: string; avoid: string; rules: string[] };
  migration?: { replaces: string[] };
  layer?: 'pattern' | 'template';
  exposed?: string[];
  regions?: { kind: string; name: string; accepts?: string[]; required?: boolean; min?: number; max?: number; props?: Record<string, unknown>; rules?: string[] }[];
  overlays?: string[];
  screen?: { intents: string[]; compose: string[]; actions: { id: string; effect: string; params: Record<string, unknown> }[] };
  background?: string;
  goldenExample?: string;
  figma: Contract['figma'] & { variantCount: number; boundTokens: string[] };
  composition: { contains: string[]; usedIn: string[]; placement: string[]; slots: string[]; aiPlaces: boolean };
}

const ctx = goldenContext as LintContext;
const json = (v: unknown) => JSON.stringify(v, null, 2);

function DoExample({ e }: { e: ContractExample }) {
  const { tree, node } = resolveExample(e);
  const errors = lintScreen(tree, ctx).issues.filter((i) => i.level === 'error');
  return (
    <div className="dd-doc__example">
      <div className="dd-doc__label dd-doc__label--do"><Icon name="check" size={16} /> Do · {e.caption}</div>
      <div className="dd-doc__example-body">
        <div className="dd-doc__example-phone"><div className="dd-doc__example-scale"><UIRenderer tree={tree} context={ctx} /></div></div>
        <div className="dd-doc__example-code">
          <div className="dd-doc__muted">Golden example <Code>{e.example}</Code>{e.path && <> · <Code>{e.path}</Code></>}</div>
          <pre className="dd-doc__pre">{json(node)}</pre>
          <span className={`dd-doc__pill dd-doc__pill--${errors.length ? 'err' : 'ok'}`}>{errors.length ? `${errors.length} lint errors` : 'lintScreen: no errors'}</span>
        </div>
      </div>
    </div>
  );
}

function DontExample({ e }: { e: ContractExample }) {
  const { tree, node } = resolveExample(e);
  const hit = lintScreen(tree, ctx).issues.find((i) => i.rule === e.expect);
  return (
    <div className="dd-doc__example">
      <div className="dd-doc__label dd-doc__label--dont"><Icon name="close" size={16} /> Don't · {e.caption}</div>
      <div className="dd-doc__example-code">
        <div className="dd-doc__muted">Edit of <Code>{e.example}</Code>{e.path && <> at <Code>{e.path}</Code></>}{e.set && <>: <Code>{Object.entries(e.set).map(([k, v]) => `${k} = ${v === null ? '(removed)' : JSON.stringify(v)}`).join(', ')}</Code></>}</div>
        {e.replace !== undefined && <pre className="dd-doc__pre">{json(node)}</pre>}
        <div className={`dd-doc__verdict ${hit ? 'dd-doc__verdict--caught' : 'dd-doc__verdict--missed'}`}>
          {hit ? <><b>Caught by lint</b> <Code>{hit.rule}</Code> {hit.message}</> : <><b>Not caught</b> - expected <Code>{e.expect}</Code></>}
        </div>
      </div>
    </div>
  );
}

import type { ReactNode } from 'react';

export function ContractPage({ c, playground }: { c: ContractV1; playground?: ReactNode }) {
  const base = c as unknown as Contract;
  const slug = c.component.toLowerCase().replace(/ /g, '-');
  let i = 0;
  const n = () => ++i; // sections are numbered in render order, so skipped sections leave no gaps
  return (
    <div className="dd-doc">
      <ContractHeader c={base} />
      {playground && (
        <Section n={n()} title="Try it" lead={c.layer ? 'Live preview of the real code. Open the story in the sidebar for Controls and Actions.' : 'Live component: change the props in the controls below. The same story with the full Controls and Actions panels is the Playground entry in the sidebar.'}>
          {playground}
        </Section>
      )}
      <Section n={n()} title="Overview">
        <Principle c={base} />
        <h3 className="dd-doc__h3">Use when</h3>
        <ul className="dd-doc__list">{c.overview.useWhen.map((u) => <li key={u}>{u}</li>)}</ul>
        <NotFor c={base} />
      </Section>
      {c.anatomy && <Section n={n()} title="Anatomy"><AnatomyParts c={base} /></Section>}
      {c.regions && (
        <Section n={n()} title="Regions" lead={<>Background <Code>{c.background}</Code>. Fixed regions are set through props; slots take only what they accept (validateTree).</>}>
          <Table head={['Region', 'Kind', 'Accepts / props · rules', 'Limits']} rows={c.regions.map((r) => [
            <b key="n">{r.name}</b>, r.kind,
            <div key="a">{r.accepts ? r.accepts.join(' · ') : r.props ? <Code>{JSON.stringify(r.props)}</Code> : '-'}{r.rules?.length ? <div className="dd-doc__muted">{r.rules.join(' · ')}</div> : null}</div>,
            r.min !== undefined || r.max !== undefined ? `${r.min ?? 0}..${r.max ?? 'n'}${r.required ? ', required' : ''}` : r.required ? 'required' : '-'])} />
          {c.overlays && c.overlays.length > 0 && <p><b>Overlay layer:</b> {c.overlays.join(' · ')}</p>}
        </Section>
      )}
      {c.screen && (
        <Section n={n()} title="Screen rules (what the AI reads)" lead={<>From <Code>ai/screen-rules.json</Code>; compiled into this template's runtime digest.</>}>
          <p><b>Intents:</b> {c.screen.intents.map((i) => <Code key={i}>{i}</Code>)}</p>
          <ul className="dd-doc__list">{c.screen.compose.map((r) => <li key={r}>{r}</li>)}</ul>
          <Table head={['Allowed action', 'Effect', 'Params']} rows={c.screen.actions.map((a) => [<Code key="i">{a.id}</Code>, a.effect, Object.keys(a.params).length ? <Code key="p">{JSON.stringify(a.params)}</Code> : '-'])} />
        </Section>
      )}
      <Section n={n()} title="Composition" lead={<>From <Code>ai/relationships.json</Code>: Figma nesting plus template regions. Explore all of it in Docs / Component relationships.</>}>
        <Table head={['', '']} rows={[
          ['Holds', c.composition.contains.length ? c.composition.contains.join(', ') : 'Nothing (leaf)'],
          ['Used in', c.composition.usedIn.length ? c.composition.usedIn.join(', ') : c.layer === 'template' ? 'A screen: the top of the tree' : 'Not used by a template or component yet'],
          ['Placed as', c.composition.placement.join(', ') || '-'],
          ['Slots that accept it', c.composition.slots.join(', ') || '- (the AI never places it on its own)'],
        ].map(([a, b]) => [<b key="a">{a}</b>, b])} />
      </Section>
      {c.props && Object.keys(c.props).length > 0 && (
        <Section n={n()} title={c.layer === 'pattern' ? 'Props (what the AI reads)' : 'Props'} lead={c.layer === 'pattern' ? 'Figma properties of the pattern; the runtime digest lists these with the exposed parts and the layout rules.' : 'Code prop, the Figma property it mirrors, and the values allowed. AI trees use the Figma names.'}>
          <Props c={base} />
          {c.exposed && c.exposed.length > 0 && <p><b>Exposed nested instances:</b> {c.exposed.join(', ')}</p>}
        </Section>
      )}
      {c.variants && c.variants.length > 0 && (
        <Section n={n()} title={`Variants${c.variantAxis ? ` · ${c.variantAxis}` : ''}`}>
          <Table head={['Variant', 'Figma', 'What it is', 'Use when', 'Avoid']} rows={c.variants.map((v) => [<b key="n">{v.name}</b>, <Code key="f">{v.figma}</Code>, v.description, v.useWhen.join(' '), <span key="a" className="dd-doc__muted">{v.avoid.join(' ')}</span>])} />
        </Section>
      )}
      {c.states && c.states.length > 0 && (
        <Section n={n()} title="States"><Table head={['State', 'Figma', 'Behavior']} rows={c.states.map((s) => [<b key="n">{s.name}</b>, <Code key="f">{s.figma}</Code>, s.behavior])} /></Section>
      )}
      {c.tokens && (
        <Section n={n()} title="Tokens" lead={`Bound in Figma: ${c.figma.boundTokens?.length ?? 0} variables.`}>
          <Table head={['Role', 'Tokens']} rows={c.tokens.map((t) => [<b key="r">{t.role}</b>, <span key="t">{t.tokens.split(' · ').map((x) => <Code key={x}>{x}</Code>)}</span>])} />
        </Section>
      )}
      {c.layout && <Section n={n()} title="Layout"><ul className="dd-doc__list">{c.layout.map((l) => <li key={l}>{l}</li>)}</ul></Section>}
      {base.content && <Section n={n()} title="Content"><Content c={base} /></Section>}
      {c.accessibility && <Section n={n()} title="Accessibility" lead={<>Role: <Code>{c.accessibility.role}</Code>. Ratios computed from tokens.json.</>}><Accessibility c={base} /></Section>}
      <Section n={n()} title="Rules" lead="'validateTree' / 'checkContent' rules block AI screens automatically; the rest are checked in design review."><Rules c={base} /></Section>
      <Section n={n()} title="Examples" lead={c.goldenExample ? <>The golden example (<Code>{c.goldenExample}</Code>) rendered live, and edits that lintScreen must catch.</> : "Taken from the golden examples, never copied. Don't examples are one small edit that lintScreen must catch; CI fails if it does not."}>
        {c.examples.do.map((e) => <DoExample key={e.caption} e={e} />)}
        {c.examples.dont.map((e) => <DontExample key={e.caption} e={e} />)}
      </Section>
      {c.ai && (
        <Section n={n()} title="What the AI reads" lead="Only this block goes into the runtime prompt (ai/runtime/bundle.json); everything above is for people.">
          <div className="dd-doc__callout"><div><b>Use:</b> {c.ai.use}</div>{c.ai.avoid && <div><b>Avoid:</b> {c.ai.avoid}</div>}{c.ai.rules.length > 0 && <div><b>Rules:</b> {c.ai.rules.join(' · ')}</div>}</div>
        </Section>
      )}
      {c.migration && c.migration.replaces.length > 0 && <Section n={n()} title="Replaces (legacy)"><div className="dd-doc__chips">{c.migration.replaces.map((r) => <span key={r} className="dd-doc__word dd-doc__word--strike">{r}</span>)}</div></Section>}
      <Section n={n()} title="Gaps"><Gaps c={base} /></Section>
      <Section n={n()} title="Changelog"><Changelog c={base} /></Section>
      <RawJSON c={base} path={(c as { file?: string }).file ?? `ai/contracts/${slug}.json`} />
    </div>
  );
}

/** Index of every contract: status, version, rule counts, link to its page. */
export function ContractIndex({ list }: { list: ContractV1[] }) {
  return (
    <div className="dd-doc">
      <header className="dd-doc__header">
        <div className="dd-doc__eyebrow">Component contracts</div>
        <h1 className="dd-doc__h1">{list.length} contracts</h1>
        <p className="dd-doc__summary">One JSON file per component in ai/contracts. People read these pages; the AI runtime reads the short "ai" block; CI checks tokens, rules and examples against the code.</p>
      </header>
      <Table head={['Component', 'Status', 'Version', 'Rules (auto / review)', 'Examples', 'Gaps']} rows={list.map((c) => {
        const auto = c.rules.filter((r) => /validateTree|checkContent/.test(r.enforcedBy)).length;
        const ex = (c.examples?.do?.length ?? 0) + (c.examples?.dont?.length ?? 0);
        return [<b key="n">{c.component}</b>, <span key="s" className={`dd-doc__pill dd-doc__pill--${c.status === 'Approved' ? 'ok' : 'warn'}`}>{c.status}</span>, c.version, `${auto} / ${c.rules.length - auto}`, String(ex), String(c.gaps?.length ?? 0)];
      })} />
    </div>
  );
}
