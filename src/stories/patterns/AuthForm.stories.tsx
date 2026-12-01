import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { AuthForm } from '../../patterns/Patterns';

/** Playground for the Auth Form pattern: every Control maps to a prop. */
const meta: Meta<typeof AuthForm> = {
  title: 'Patterns/Auth Form',
  component: AuthForm,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { type: 'Sign up', errors: {}, onSubmit: fn(), onSwitch: fn(), onForgot: fn(), onApple: fn(), onGoogle: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', width: 353, borderRadius: 24, padding: 20 }}>
      <AuthForm {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof AuthForm> = {};
