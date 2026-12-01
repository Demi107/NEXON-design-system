import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Dialog } from '../../components/Dialog/Dialog';

/** Playground for Dialog: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof Dialog> = {
  title: 'Components/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { type: 'Celebrate', title: 'Doing great!', body: 'Banana gives you a perfect 10!', primaryLabel: 'Next lesson', secondaryLabel: '', onPrimary: fn(), onSecondary: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', width: 353, padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <Dialog {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof Dialog> = {};
