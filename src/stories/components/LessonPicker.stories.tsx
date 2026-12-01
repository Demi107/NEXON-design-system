import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { LessonPicker } from '../../components/LessonPicker/LessonPicker';

/** Playground for Lesson Picker: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof LessonPicker> = {
  title: 'Components/Lesson Picker',
  component: LessonPicker,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { title: 'Lesson 2', subtitle: 'The Traffic Light', currentId: '2', defaultOpen: true, lessons: [{ id: '1', title: 'Lesson 1', subtitle: 'The Fruit Garden' }, { id: '2', title: 'Lesson 2', subtitle: 'The Traffic Light' }, { id: '3', title: 'Lesson 3', subtitle: 'The Rocket', locked: true }], onSelect: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', width: 353, padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <LessonPicker {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof LessonPicker> = {};
