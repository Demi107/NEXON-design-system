import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../components/Button/Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button (playground)',
  component: Button,
  tags: ['autodocs'],
  args: { label: "Let's go!", variant: 'Primary', size: 'L' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['Primary', 'On Brand', 'Secondary', 'Ghost'], description: 'Primary = action blue. On Brand = black, only on brand-blue backgrounds.' },
    size: { control: 'inline-radio', options: ['L', 'M'] },
    leadingIcon: { control: 'text' },
    trailingIcon: { control: 'text' },
  },
};
export default meta;
export const Playground: StoryObj<typeof Button> = {};
export const OnBrand: StoryObj<typeof Button> = { args: { variant: 'On Brand' }, parameters: { backgrounds: { default: 'brand' } } };
