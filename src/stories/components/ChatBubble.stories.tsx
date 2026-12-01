import type { Meta, StoryObj } from '@storybook/react';

import { ChatBubble } from '../../components/ChatBubble/ChatBubble';

/** Playground for Chat Bubble: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof ChatBubble> = {
  title: 'Components/Chat Bubble',
  component: ChatBubble,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { sender: 'AI', message: "Let's start with a dark blue sky, then add a big yellow moon!" },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', width: 353, padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <ChatBubble {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof ChatBubble> = {};
