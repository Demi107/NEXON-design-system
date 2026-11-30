import type { Meta, StoryObj } from '@storybook/react';
import { useMemo, useState } from 'react';
import { UIRenderer } from '../ai/UIRenderer';
import { validateTree } from '../ai/validate';
import { goldenExamples as examples } from '../ai/examples';
import type { UITree } from '../ai/schema';

/** Paste the JSON an AI returns. It is validated against ai/templates.json + components.json, then rendered. */
function Playground({ initial }: { initial: UITree }) {
  const [src, setSrc] = useState(JSON.stringify(initial, null, 2));
  const [log, setLog] = useState<string[]>([]);
  const parsed = useMemo(() => { try { return { tree: JSON.parse(src) as UITree }; } catch (e) { return { error: (e as Error).message }; } }, [src]);
  const result = parsed.tree ? validateTree(parsed.tree) : null;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(320px, 1fr) 395px', gap: 24, alignItems: 'start', font: '14px Manrope' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{Object.entries(examples).map(([k, v]) => <button key={k} onClick={() => setSrc(JSON.stringify(v, null, 2))}>{k.replace('Example', '')}</button>)}</div>
        <textarea value={src} onChange={(e) => setSrc(e.target.value)} spellCheck={false} style={{ height: 460, font: '12px ui-monospace, monospace', padding: 12, borderRadius: 12, border: '1px solid var(--color-border-strong)' }} />
        <div>
          <b>{parsed.error ? 'Invalid JSON' : result?.valid ? '✓ Valid' : '✗ Lint errors'}</b>
          <ul style={{ margin: '8px 0', paddingLeft: 18 }}>
            {parsed.error && <li>{parsed.error}</li>}
            {result?.issues.map((i, k) => <li key={k} style={{ color: i.level === 'error' ? 'var(--color-feedback-error-fg)' : 'var(--color-feedback-warning-fg)' }}><code>{i.path}</code> [{i.rule}] {i.message}</li>)}
          </ul>
        </div>
        <div><b>onAction log</b><pre style={{ margin: 0, maxHeight: 120, overflow: 'auto' }}>{log.slice(-6).join('\n')}</pre></div>
      </div>
      <div style={{ border: '1px solid var(--color-border-default)', borderRadius: 32, overflow: 'hidden', ['--dd-safe-top' as string]: '54px' }}>
        {parsed.tree && <UIRenderer tree={parsed.tree} unsafe onAction={(a) => setLog((l) => [...l, JSON.stringify(a)])} />}
      </div>
    </div>
  );
}

const meta: Meta<typeof Playground> = { title: 'AI/Playground', component: Playground, parameters: { layout: 'padded' } };
export default meta;
export const Home: StoryObj<typeof Playground> = { args: { initial: examples['Tab Root'] } };
export const Quiz: StoryObj<typeof Playground> = { args: { initial: examples.Quiz } };
export const Lesson: StoryObj<typeof Playground> = { args: { initial: examples.Lesson } };
export const InvalidTree: StoryObj<typeof Playground> = {
  name: 'Invalid tree (lint demo)',
  args: { initial: { template: 'Chat', slots: { Messages: [{ component: 'Button', props: { Label: 'Send me a really long label now please', Variant: 'Huge' } }] } } as UITree },
};
