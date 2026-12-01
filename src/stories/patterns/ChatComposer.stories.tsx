import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { ChatComposer } from '../../patterns/Patterns';

/** Playground for the Chat Composer pattern: every Control maps to a prop. */
const meta: Meta<typeof ChatComposer> = {
  title: 'Patterns/Chat Composer',
  component: ChatComposer,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { placeholder: 'Ask Banana anything…', onSend: fn(), onVoice: fn(), onAttach: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', width: 393, borderRadius: 24, padding: 0 }}>
      <ChatComposer {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof ChatComposer> = {};
