import type { Meta, StoryObj } from '@storybook/react';

import { Avatar } from '../../components/Avatar/Avatar';

/** Playground for Avatar: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { initials: 'OR', size: 'L', hue: 'lime', online: true },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <Avatar {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof Avatar> = {};
