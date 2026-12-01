import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { ToolDock } from '../../components/Drawing/Drawing';

/** Playground for Tool Dock: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof ToolDock> = {
  title: 'Components/Tool Dock',
  component: ToolDock,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { mode: 'Expanded', paint: 'red', tool: 'brush', onPaint: fn(), onTool: fn(), onOpenPalette: fn(), onExpand: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', width: 393, padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <ToolDock {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof ToolDock> = {};
