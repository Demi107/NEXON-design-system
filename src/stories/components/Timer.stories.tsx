import type { Meta, StoryObj } from '@storybook/react';

import { Timer } from '../../components/Drawing/Drawing';

/** Playground for Timer: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof Timer> = {
  title: 'Components/Timer',
  component: Timer,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { time: '60:00', state: 'Running' },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <Timer {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof Timer> = {};
