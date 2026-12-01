import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { QuestionBlock } from '../../patterns/Patterns';

/** Playground for the Question Block pattern: every Control maps to a prop. */
const meta: Meta<typeof QuestionBlock> = {
  title: 'Patterns/Question Block',
  component: QuestionBlock,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { question: 'Which plane is red?', layout: 'List', selected: 0, revealed: false, options: [{ label: 'The big one', correct: true }, { label: 'The small one' }, { label: 'Both of them' }], onSelect: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', width: 353, borderRadius: 24, padding: 20 }}>
      <QuestionBlock {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof QuestionBlock> = {};
