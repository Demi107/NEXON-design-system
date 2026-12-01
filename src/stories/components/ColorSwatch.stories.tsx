import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { ColorSwatch } from '../../components/Drawing/Drawing';

/** Playground for Color Swatch: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof ColorSwatch> = {
  title: 'Components/Color Swatch',
  component: ColorSwatch,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { paint: 'red', selected: true, onClick: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <ColorSwatch {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof ColorSwatch> = {};
