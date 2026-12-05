import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { MenuItem } from '../../components/LessonPicker/LessonPicker';

/** Playground for Menu Item: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof MenuItem> = {
  title: 'Components/Menu Item',
  // A menu item only exists inside a menu (Lesson Picker); the wrapper gives it that context.
  decorators: [(S) => <div role="menu" aria-label="Lessons" style={{ width: 320 }}><S /></div>],
  component: MenuItem,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { label: 'Lesson 2', subtitle: 'The Traffic Light', state: 'Default', onClick: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', width: 353, padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <MenuItem {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof MenuItem> = {};
