import type { Meta, StoryObj } from '@storybook/react';

import { Tag } from '../../components/Tag/Tag';

/** Playground for Tag: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof Tag> = {
  title: 'Components/Tag',
  component: Tag,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { label: 'Stage 1', tone: 'Violet', size: 'M' },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <Tag {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof Tag> = {};
