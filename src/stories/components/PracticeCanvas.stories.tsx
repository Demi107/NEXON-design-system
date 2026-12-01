import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { PracticeCanvas } from '../../components/Drawing/Drawing';

/** Playground for Practice Canvas: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof PracticeCanvas> = {
  title: 'Components/Practice Canvas',
  component: PracticeCanvas,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { height: 360, timer: { time: '05:00' }, magicLens: false, onMagicLens: fn(), onUndo: fn(), onAskBanana: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', width: 393, padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <PracticeCanvas {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof PracticeCanvas> = {};
