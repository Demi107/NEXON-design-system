import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { ListRow } from '../../components/ListRow/ListRow';

/** Playground for List Row: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof ListRow> = {
  title: 'Components/List Row',
  component: ListRow,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { label: 'Background music', leadingIcon: 'volume', trailing: 'Toggle', checked: true, onToggle: fn(), onClick: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', width: 353, padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <ListRow {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof ListRow> = {};
