import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { IconButton } from '../../components/IconButton/IconButton';

/** Playground for Icon Button: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof IconButton> = {
  title: 'Components/Icon Button',
  component: IconButton,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { icon: 'arrow-left', label: 'Go back', variant: 'Primary', appearance: 'Inverse', size: 'M', loading: false, disabled: false, onClick: fn() },
  argTypes: {
    variant: { name: 'Type (variant)', control: 'inline-radio', options: ['Primary', 'Secondary', 'Tertiary', 'Overlay'], description: 'Overlay = on photos/artwork (the stage shows a peach artwork tone)' },
    appearance: { control: 'inline-radio', options: ['Default', 'Inverse'], description: 'Inverse: black Primary (also the brand back button on light screens), white Secondary/Tertiary on bg/brand' },
    size: { control: 'inline-radio', options: ['L', 'M'] },
  },
  render: (args) => (
    <div style={{ background: args.variant === 'Overlay' ? 'var(--color-accent-peach-strong)' : args.appearance === 'Inverse' && args.variant !== 'Primary' ? 'var(--color-bg-brand)' : 'var(--color-bg-canvas)', padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <IconButton {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof IconButton> = {};

const types = ['Primary', 'Secondary', 'Tertiary', 'Overlay'] as const;
/** Every Type × Appearance, each on the surface it belongs to. */
export const AllTypes: StoryObj<typeof IconButton> = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      {(['Default', 'Inverse'] as const).map((a) => (
        <div key={a} style={{ display: 'flex', gap: 16, padding: 16, borderRadius: 16, background: a === 'Inverse' ? 'var(--color-bg-brand)' : 'var(--color-bg-canvas)' }}>
          {types.filter((t) => !(t === 'Overlay' && a === 'Inverse')).map((t) => <IconButton key={t} icon={t === 'Overlay' ? 'arrow-right' : 'arrow-left'} label={`${t} ${a}`} variant={t} appearance={a} />)}
          <IconButton icon="arrow-left" label="Loading" appearance={a} loading />
        </div>
      ))}
      <div style={{ display: 'flex', gap: 16, padding: 16, borderRadius: 16, background: 'var(--color-accent-peach-strong)' }}>
        <IconButton icon="arrow-right" label="Overlay M" variant="Overlay" size="M" />
        <IconButton icon="arrow-right" label="Overlay L" variant="Overlay" size="L" />
      </div>
    </div>
  ),
};
