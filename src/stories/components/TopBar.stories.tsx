import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { TopBar } from '../../components/TopBar/TopBar';

/** Playground for Top Bar: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof TopBar> = {
  title: 'Components/Top Bar',
  component: TopBar,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { title: 'Stage 1', type: 'Compact', showBack: true, onBrand: false, onBack: fn() },
  render: (args) => (
    <div style={{ background: (args.onBrand) ? 'var(--color-bg-brand)' : 'var(--color-bg-canvas)', width: 393, padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <TopBar {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof TopBar> = {};
