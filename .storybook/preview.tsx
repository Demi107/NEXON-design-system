import type { Preview } from '@storybook/react';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '../src/tokens/tokens.css';
import '../src/styles/base.css';

const preview: Preview = {
  parameters: {
    layout: 'centered',
    backgrounds: { default: 'canvas', values: [{ name: 'canvas', value: '#FFFDF7' }, { name: 'brand', value: '#3454CC' }, { name: 'surface', value: '#FDFDFD' }] },
    controls: { expanded: true },
    options: { storySort: { order: ['Introduction', 'Docs', ['Design system', 'Content rules', 'Product context'], 'Foundations', 'Components', 'Patterns', 'Templates', 'AI', 'Examples'] } },
  },
};
export default preview;
