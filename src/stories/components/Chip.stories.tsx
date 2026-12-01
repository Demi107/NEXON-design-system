import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Chip } from '../../components/Chip/Chip';

/** Playground for Chip: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof Chip> = {
  title: 'Components/Chip',
  component: Chip,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { label: 'Happy', selected: false, size: 'L', onClick: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <Chip {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof Chip> = {};
