import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { SearchBar } from '../../components/SearchBar/SearchBar';

/** Playground for Search Bar: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof SearchBar> = {
  title: 'Components/Search Bar',
  component: SearchBar,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { value: 'moon', placeholder: 'Search everything', onChange: fn(), onCancel: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', width: 353, padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <SearchBar {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof SearchBar> = {};
