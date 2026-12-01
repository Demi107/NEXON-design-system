import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { IconButton } from '../../components/IconButton/IconButton';

/** Playground for Icon Button: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof IconButton> = {
  title: 'Components/Icon Button',
  component: IconButton,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { icon: 'arrow-left', label: 'Go back', variant: 'On Brand', size: 'M', onClick: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <IconButton {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof IconButton> = {};
