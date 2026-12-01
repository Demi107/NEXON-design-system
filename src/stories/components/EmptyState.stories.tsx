import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { EmptyState } from '../../components/EmptyState/EmptyState';

/** Playground for Empty State: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof EmptyState> = {
  title: 'Components/Empty State',
  component: EmptyState,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { tone: 'Light', title: 'Oh no!', body: "We can't find that. Try another word!", actionLabel: 'Clear search', onAction: fn() },
  render: (args) => (
    <div style={{ background: (args.tone === 'On Brand') ? 'var(--color-bg-brand)' : 'var(--color-bg-canvas)', width: 353, padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <EmptyState {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof EmptyState> = {};
