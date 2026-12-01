import type { Meta, StoryObj } from '@storybook/react';
import { tokens } from '../tokens/tokens';
import { Icon } from '../icons/Icon';
import { iconPaths, type IconName } from '../icons/paths';

const meta: Meta = { title: 'Foundations', parameters: { layout: 'padded', controls: { disable: true }, actions: { disable: true } } };
export default meta;

const grid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 12 } as const;
const cap = { font: '500 12px Manrope', color: 'var(--color-text-secondary)', wordBreak: 'break-all' } as const;

export const Colors: StoryObj = {
  render: () => (
    <div style={grid}>
      {Object.keys(tokens.color).map((k) => (
        <div key={k}>
          <div style={{ height: 56, borderRadius: 12, border: '1px solid var(--color-border-default)', background: `var(--color-${k.replace(/\//g, '-')})` }} />
          <div style={cap}>{k}</div>
        </div>
      ))}
    </div>
  ),
};

export const Paint: StoryObj = {
  name: 'Paint (artwork only)',
  render: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      {Object.keys(tokens.paint).map((k) => (
        <div key={k} style={{ textAlign: 'center' }}>
          <div style={{ width: 56, height: 56, borderRadius: 999, border: '1px solid var(--color-border-default)', background: `var(--paint-${k})` }} />
          <div style={cap}>paint/{k}</div>
        </div>
      ))}
    </div>
  ),
};

export const Typography: StoryObj = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {Object.keys(tokens.typography).map((k) => (
        <div key={k}><div style={cap}>{k}</div><div className={`dd-text-${k.replace('/', '-')}`}>Draw a big yellow moon</div></div>
      ))}
    </div>
  ),
};

export const Spacing: StoryObj = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {Object.keys(tokens.space).map((k) => (
        <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ ...cap, width: 80 }}>space/{k}</span>
          <span style={{ height: 16, width: `var(--space-${k})`, background: 'var(--color-action-primary-bg)', borderRadius: 4 }} />
        </div>
      ))}
    </div>
  ),
};

export const Icons: StoryObj = {
  render: () => (
    <div style={grid}>
      {(Object.keys(iconPaths) as IconName[]).map((k) => (
        <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Icon name={k} /><span style={cap}>{k}</span></div>
      ))}
    </div>
  ),
};
