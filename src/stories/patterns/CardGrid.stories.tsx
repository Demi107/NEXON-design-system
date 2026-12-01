import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { CardGrid } from '../../patterns/Patterns';

/** Playground for the Card Grid pattern: every Control maps to a prop. */
const meta: Meta<typeof CardGrid> = {
  title: 'Patterns/Card Grid',
  component: CardGrid,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { title: 'Lessons', actionLabel: 'See all', layout: 'Grid', rotateHues: true, cards: [{ title: 'Play with shapes', progress: 40 }, { title: 'Color logic', state: 'Completed' }, { title: 'Animals', state: 'Locked' }, { title: 'Night sky' }], onAction: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', width: 353, borderRadius: 24, padding: 20 }}>
      <CardGrid {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof CardGrid> = {};
