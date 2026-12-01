import type { Meta, StoryObj } from '@storybook/react';

import { ProgressBar } from '../../components/ProgressBar/ProgressBar';

/** Playground for Progress Bar: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof ProgressBar> = {
  title: 'Components/Progress Bar',
  component: ProgressBar,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { value: 40, label: 'Practice', size: 'M' },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', width: 353, padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <ProgressBar {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof ProgressBar> = {};
