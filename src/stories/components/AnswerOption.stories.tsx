import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { AnswerOption } from '../../components/AnswerOption/AnswerOption';

/** Playground for Answer Option: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof AnswerOption> = {
  title: 'Components/Answer Option',
  component: AnswerOption,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { label: 'Three squares', answerKey: 'A', state: 'Default', onClick: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', width: 353, padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <AnswerOption {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof AnswerOption> = {};
