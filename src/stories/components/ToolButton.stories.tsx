import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { ToolButton } from '../../components/Drawing/Drawing';

/** Playground for Tool Button: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof ToolButton> = {
  title: 'Components/Tool Button',
  component: ToolButton,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { icon: 'brush', label: 'Brush', layout: 'Labeled', selected: false, disabled: false, onClick: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <ToolButton {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof ToolButton> = {};
