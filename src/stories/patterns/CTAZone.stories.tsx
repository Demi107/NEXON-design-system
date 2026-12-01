import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { CTAZone } from '../../patterns/Patterns';

/** Playground for the CTA Zone pattern: every Control maps to a prop. */
const meta: Meta<typeof CTAZone> = {
  title: 'Patterns/CTA Zone',
  component: CTAZone,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { primaryLabel: 'Next lesson', secondaryLabel: 'Save', primaryDisabled: false, tone: 'Light', onPrimary: fn(), onSecondary: fn() },
  render: (args) => (
    <div style={{ background: (args.tone === 'On Brand') ? 'var(--color-bg-brand)' : 'var(--color-bg-canvas)', width: 393, borderRadius: 24, padding: 0 }}>
      <CTAZone {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof CTAZone> = {};
