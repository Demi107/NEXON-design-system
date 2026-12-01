import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Input } from '../../components/Input/Input';

/** Playground for Input: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { label: "What is the little artist's name?", placeholder: "Your child's name", helper: 'We only use it for your parents.', error: '', disabled: false, onChange: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', width: 353, padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <Input {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof Input> = {};
