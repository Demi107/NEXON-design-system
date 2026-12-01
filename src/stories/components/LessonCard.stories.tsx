import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { LessonCard } from '../../components/LessonCard/LessonCard';

/** Playground for Lesson Card: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof LessonCard> = {
  title: 'Components/Lesson Card',
  component: LessonCard,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { title: 'Play with shapes', meta: 'Lessons 1-10', state: 'In progress', layout: 'Vertical', hue: 'violet', stageLabel: 'Stage 1', progress: 40, onClick: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <LessonCard {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof LessonCard> = {};
