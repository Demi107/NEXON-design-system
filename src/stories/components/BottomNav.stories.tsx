import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { BottomNav } from '../../components/BottomNav/BottomNav';

/** Playground for Bottom Nav: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof BottomNav> = {
  title: 'Components/Bottom Nav',
  component: BottomNav,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { active: 'home', onNavigate: fn(), onCreate: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', width: 393, padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <BottomNav {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof BottomNav> = {};
