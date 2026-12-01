import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Tabs } from '../../components/Tabs/Tabs';

/** Playground for Tabs: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { items: ['Tutorial', 'Practice', 'Vocabulary'], selected: 1, onChange: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', width: 353, padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <Tabs {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof Tabs> = {};
