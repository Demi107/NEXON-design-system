import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { CTAZone, SectionHeader, QuestionBlock, CardGrid, AuthForm, ChatComposer, ModalOverlay } from '../patterns/Patterns';

const meta: Meta = { title: 'Patterns/All patterns', parameters: { layout: 'padded', controls: { disable: true } } };
export default meta;
type S = StoryObj;
const Frame = ({ children, h }: { children: React.ReactNode; h?: number }) => <div style={{ width: 393, minHeight: h, position: 'relative', background: 'var(--color-bg-canvas)', border: '1px solid var(--color-border-default)', borderRadius: 24, overflow: 'hidden' }}>{children}</div>;

export const CTAZoneStory: S = { name: 'CTA Zone', render: () => <div style={{ display: 'grid', gap: 16 }}><Frame><CTAZone primaryLabel="Next" /></Frame><Frame><CTAZone primaryLabel="Submit" secondaryLabel="Back" /></Frame><div style={{ width: 393, background: 'var(--color-bg-brand)', borderRadius: 24 }}><CTAZone tone="On Brand" primaryLabel="Let's go!" /></div></div> };

export const SectionHeaderStory: S = { name: 'Section Header', render: () => <Frame><div style={{ padding: 20 }}><SectionHeader title="Keep drawing" actionLabel="See all" /></div></Frame> };

export const QuestionBlockStory: S = {
  name: 'Question Block',
  render: function R() {
    const [sel, setSel] = useState<number | null>(null);
    const [rev, setRev] = useState(false);
    return (
      <Frame>
        <div style={{ padding: 20 }}>
          <QuestionBlock question="Which plane is red?" options={[{ label: 'The big one', correct: true }, { label: 'The small one' }, { label: 'Both of them' }]} selected={sel} onSelect={(i) => { setSel(i); setRev(false); }} revealed={rev} />
        </div>
        <CTAZone primaryLabel={rev ? 'Next' : 'Check'} primaryDisabled={sel === null} onPrimary={() => setRev(true)} />
      </Frame>
    );
  },
};

export const QuestionGrid: S = { render: () => <Frame><div style={{ padding: 20 }}><QuestionBlock layout="Grid" question="How many squares?" options={[{ label: '2' }, { label: '3', correct: true }, { label: '4' }, { label: '5' }]} selected={1} /></div></Frame> };

export const CardGridStory: S = { name: 'Card Grid', render: () => <Frame><div style={{ padding: 20 }}><CardGrid title="Lessons" actionLabel="See all" cards={[{ title: 'Play with shapes', progress: 40 }, { title: 'Color logic', state: 'Completed' }, { title: 'Animals', state: 'Locked' }, { title: 'Night sky' }]} /></div></Frame> };

export const AuthFormStory: S = { name: 'Auth Form', render: () => <Frame><div style={{ padding: 20 }}><AuthForm /></div></Frame> };

export const ChatComposerStory: S = { name: 'Chat Composer', render: () => <Frame><ChatComposer /></Frame> };

export const ModalOverlayStory: S = {
  name: 'Modal Overlay',
  render: function R() {
    const [open, setOpen] = useState(true);
    return <Frame h={600}><div style={{ padding: 20 }}><button onClick={() => setOpen(true)}>Open</button></div><ModalOverlay open={open} onDismiss={() => setOpen(false)} title="Doing great!" body="Banana gives you a perfect 10!" primaryLabel="Next lesson" onPrimary={() => setOpen(false)} /></Frame>;
  },
};
