import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Toggle } from '../../components/Toggle/Toggle';

/** Playground for Toggle: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof Toggle> = {
  title: 'Components/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { checked: true, label: 'Background music', disabled: false, onChange: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <Toggle {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof Toggle> = {};
