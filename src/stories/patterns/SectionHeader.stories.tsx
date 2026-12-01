import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { SectionHeader } from '../../patterns/Patterns';

/** Playground for the Section Header pattern: every Control maps to a prop. */
const meta: Meta<typeof SectionHeader> = {
  title: 'Patterns/Section Header',
  component: SectionHeader,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { title: 'Keep drawing', actionLabel: 'See all', onAction: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', width: 353, borderRadius: 24, padding: 20 }}>
      <SectionHeader {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof SectionHeader> = {};
