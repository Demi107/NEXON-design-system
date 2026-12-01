import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { VocabularyCard } from '../../components/VocabularyCard/VocabularyCard';

/** Playground for Vocabulary Card: every Control maps to a prop (Figma property names). Rules: Docs / Design system. */
const meta: Meta<typeof VocabularyCard> = {
  title: 'Components/Vocabulary Card',
  component: VocabularyCard,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { word: 'square', partOfSpeech: 'noun', ipa: '/skweər/', definition: 'A flat shape with four equal sides and four corners.', accent: 'UK', saved: false, onSave: fn(), onPlay: fn(), onMore: fn() },
  render: (args) => (
    <div style={{ background: 'var(--color-bg-canvas)', width: 353, padding: 24, borderRadius: 24, display: 'flex', justifyContent: 'center' }}>
      <VocabularyCard {...args} />
    </div>
  ),
};
export default meta;
export const Playground: StoryObj<typeof VocabularyCard> = {};
