import type { Preview } from '@storybook/react';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '../src/tokens/tokens.css';
import '../src/styles/base.css';

const preview: Preview = {
  // Device width for templates (toolbar). Tests use it too: 320 = iPhone SE, 393 = design width, 430 = Pro Max.
  globalTypes: {
    theme: { description: 'Color mode', toolbar: { title: 'Theme', icon: 'mirror', items: [{ value: 'light', title: 'Light' }, { value: 'dark', title: 'Dark' }], dynamicTitle: true } },
    device: { description: 'Device width for templates', toolbar: { title: 'Device', icon: 'mobile', items: [{ value: '320', title: '320 · iPhone SE' }, { value: '375', title: '375 · iPhone mini' }, { value: '393', title: '393 · design' }, { value: '430', title: '430 · Pro Max' }], dynamicTitle: true } },
  },
  initialGlobals: { device: '393', theme: 'light' },
  // Dark mode = data-theme="dark" on <html> (tokens.css). Paint colors never change.
  decorators: [(Story, ctx) => {
    if (typeof document !== 'undefined') document.documentElement.dataset.theme = ctx.globals.theme === 'dark' ? 'dark' : 'light';
    return <Story />;
  }],
  parameters: {
    layout: 'centered',
    backgrounds: { default: 'canvas', values: [{ name: 'canvas', value: 'var(--color-bg-canvas)' }, { name: 'brand', value: 'var(--color-bg-brand)' }, { name: 'surface', value: 'var(--color-bg-surface)' }] },
    controls: { expanded: true },
    options: { storySort: { order: ['Introduction', 'Docs', ['Design system', 'Content rules', 'Product context'], 'Foundations', 'Components', 'Patterns', 'Templates', 'AI', 'Examples'] } },
  },
};
export default preview;
