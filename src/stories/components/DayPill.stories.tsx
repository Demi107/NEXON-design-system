import type { Meta, StoryObj } from '@storybook/react';

import { DayPill } from '../../components/Streak/Streak';

/** Playground for Day Pill: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof DayPill> = {
  title: 'Components/Day Pill',
  component: DayPill,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { weekday: 'Tue', date: '9', state: 'Today' },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <DayPill {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof DayPill> = {};
