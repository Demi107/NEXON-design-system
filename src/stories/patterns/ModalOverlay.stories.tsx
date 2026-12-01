import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { ModalOverlay } from '../../patterns/Patterns';

/** Playground for the Modal Overlay pattern: every Control maps to a prop. */
const meta: Meta<typeof ModalOverlay> = {
  title: 'Patterns/Modal Overlay',
  component: ModalOverlay,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { open: true, type: 'Celebrate', title: 'Doing great!', body: 'Banana gives you a perfect 10!', primaryLabel: 'Next lesson', secondaryLabel: '', onPrimary: fn(), onSecondary: fn(), onDismiss: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', width: 393, height: 600, position: 'relative', overflow: 'hidden', borderRadius: 24, padding: 0 }}>
      <ModalOverlay {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof ModalOverlay> = {};
