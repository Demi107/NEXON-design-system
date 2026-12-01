import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { StreakCard } from '../../components/Streak/Streak';

/** Playground for Streak Card: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof StreakCard> = {
  title: 'Components/Streak Card',
  component: StreakCard,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { title: 'Today', value: '60%', progress: 60, body: 'Two lessons left. You can do it!', timeLeft: '3h left', points: 20, hue: 'sky', onGo: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', width: 353, padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <StreakCard {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof StreakCard> = {};
