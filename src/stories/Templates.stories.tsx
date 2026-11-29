import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import * as T from '../templates/Templates';
import { SectionHeader, CardGrid, QuestionBlock } from '../patterns/Patterns';
import { Chip } from '../components/Chip/Chip';
import { StreakCard } from '../components/Streak/Streak';
import { LessonCard } from '../components/LessonCard/LessonCard';
import { ChatBubble } from '../components/ChatBubble/ChatBubble';
import { ListRow } from '../components/ListRow/ListRow';
import { PracticeCanvas, ToolDock, Timer } from '../components/Drawing/Drawing';
import { Tag } from '../components/Tag/Tag';
import { VocabularyCard } from '../components/VocabularyCard/VocabularyCard';

/** Every template's slots are ReactNode props named exactly like the Figma SLOT properties. */
const meta: Meta = { title: 'Templates', parameters: { layout: 'centered' }, decorators: [(S) => <div style={{ width: 393, border: '1px solid var(--color-border-default)', borderRadius: 32, overflow: 'hidden', ['--dd-safe-top' as string]: '54px', ['--dd-safe-bottom' as string]: '20px' }}><S /></div>] };
export default meta;
type S = StoryObj;

const Plate = ({ h = 240, label = 'Illustration' }: { h?: number; label?: string }) => <div role="img" aria-label={label} style={{ height: h, width: '100%', borderRadius: 'var(--radius-xl)', background: 'var(--color-accent-cream-bg)', display: 'grid', placeItems: 'center', color: 'var(--color-text-tertiary)', font: '600 14px Manrope' }}>{label}</div>;

export const TabRoot: S = {
  render: function R() {
    const [nav, setNav] = useState('home');
    return (
      <T.TabRoot title="Hi Orion!" activeNav={nav} onNavigate={setNav} sections={<>
        <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }}><SectionHeader title="How are you today?" /><div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}><Chip size="M" label="Happy" selected /><Chip size="M" label="Bored" /><Chip size="M" label="Sleepy" /></div></section>
        <StreakCard title="Today" value="60%" progress={60} body="2 lessons left - you can do it!" timeLeft="3h left" points={20} />
        <CardGrid title="Keep drawing" actionLabel="See all" cards={[{ title: 'Play with shapes', progress: 40 }, { title: 'Color logic', state: 'Completed' }]} />
      </>} />
    );
  },
};

export const StageOverview: S = { render: () => <T.StageOverview title="Stage 1" stageName="Shapes" hue="violet" done={3} total={10} onBack={() => {}} lessons={<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>{['Circle', 'Square', 'Triangle', 'Star'].map((t, i) => <LessonCard key={t} title={t} hue="violet" state={i < 3 ? 'Completed' : 'In progress'} meta={`Lesson ${i + 1}`} />)}</div>} /> };

export const LessonPractice: S = {
  name: 'Lesson - Practice (drawing)',
  render: function R() {
    const [tab, setTab] = useState(1);
    return <T.Lesson title="Stage 1" onBack={() => {}} progress={25} lessonTitle="Lesson 2" lessonSubtitle="The Traffic Light" selectedTab={tab} onTab={setTab}
      instruction={<p className="dd-text-body-lg" style={{ margin: 0 }}>Draw a traffic light with <b style={{ color: 'var(--color-text-brand)' }}>three round lamps</b>.</p>}
      activity={<><PracticeCanvas timer={{ time: '05:00' }} height={360} /><ToolDock /></>}
      cta={{ primaryLabel: 'Submit' }} />;
  },
};

export const LessonChoose: S = {
  name: 'Lesson - Practice (choose)',
  render: () => <T.Lesson title="Stage 2" progress={60} lessonTitle="Lesson 5" lessonSubtitle="Colors" tabs={['Practice', 'Vocabulary']} selectedTab={0}
    instruction={<p className="dd-text-body-lg" style={{ margin: 0 }}>Tap the warm color.</p>}
    activity={<><Timer time="00:45" /><QuestionBlock layout="Grid" question="Which one is warm?" options={[{ label: 'Red', correct: true }, { label: 'Blue' }, { label: 'Green' }, { label: 'Purple' }]} selected={null} /></>}
    cta={{ primaryLabel: 'Check', primaryDisabled: true }} />,
};

export const LessonVocabularyOverlay: S = {
  name: 'Lesson - Vocabulary + overlay',
  render: () => <T.Lesson title="Stage 1" progress={80} lessonTitle="Lesson 1" lessonSubtitle="The Fruit Garden" selectedTab={2}
    instruction={<p className="dd-text-body-lg" style={{ margin: 0 }}>Tap a word to hear it.</p>}
    activity={<><Tag tone="Violet" label="6 words" /><div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{['square', 'circle', 'apple', 'leaf', 'round', 'green'].map((w) => <Chip key={w} size="M" label={w} selected={w === 'square'} />)}</div></>}
    cta={{ primaryLabel: 'Next' }}
    overlay={<div style={{ position: 'absolute', left: 20, right: 20, bottom: 120 }}><VocabularyCard word="square" partOfSpeech="noun" ipa="/skweər/" definition="A flat shape with four equal sides and four corners." /></div>} />,
};

export const LessonResult: S = { render: () => <T.LessonResult title="Completed works" heading="Great job, Orion!" time="04:12" points={30} artwork={<Plate h={300} label="Kid's drawing" />} feedback={<ChatBubble sender="AI" message="I love the bright red lamp! Next time try making the circles the same size." />} /> };

export const Quiz: S = { render: () => <T.Quiz title="Magic Eye test" progress={50} progressLabel="Question 2 of 4" question={<QuestionBlock question="Which plane is red?" artwork={<Plate h={180} label="Two planes" />} options={[{ label: 'The big one' }, { label: 'The small one' }]} selected={0} />} cta={{ primaryLabel: 'Check' }} /> };

export const OnboardingBrand: S = { name: 'Onboarding Step - Brand', render: () => <T.OnboardingStep tone="Brand" progress={33} title={'Hi! I am\nBanana'} body="I will draw with you every day." illustration={<Plate h={280} label="Mascot" />} cta={{ primaryLabel: "Let's go!" }} onSkip={() => {}} /> };

export const OnboardingLight: S = { name: 'Onboarding Step - Light', render: () => <T.OnboardingStep tone="Light" progress={66} title="What do you love?" body="Pick 3 things." illustration={<div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>{['Animals', 'Space', 'Cars', 'Princess', 'Robots', 'Food'].map((t, i) => <Chip key={t} label={t} selected={i < 2} />)}</div>} cta={{ primaryLabel: 'Next', primaryDisabled: false }} /> };

export const FullscreenDrawing: S = { render: function R() { const [open, setOpen] = useState(false); return <T.FullscreenDrawing canvas={<div style={{ width: '100%', height: '100%', backgroundImage: 'radial-gradient(var(--color-border-strong) 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }} />} timer={{ time: '12:30' }} dockOpen={open} dock={<ToolDock />} onExpandDock={() => setOpen(true)} />; } };

export const Chat: S = { render: () => <T.Chat onBack={() => {}} messages={<><ChatBubble sender="Kid" message="How do I draw a moon?" /><ChatBubble sender="AI" message="Start with a big yellow circle!" /><ChatBubble sender="AI thinking" /></>} /> };

export const Settings: S = { render: () => <T.Settings onBack={() => {}} profile={{ name: 'Orion', level: 'Level 3', initials: 'OR' }} groups={<><SectionHeader title="Sound" /><ListRow label="Background music" leadingIcon="volume" trailing="Toggle" checked /><ListRow label="Language" leadingIcon="book" /><SectionHeader title="Account" /><ListRow label="Parent settings" leadingIcon="lock" /><ListRow label="Log out" trailing="None" /></>} /> };

export const StatusEmpty: S = { name: 'Status - Empty', render: () => <T.Status topBarTitle="Gallery" onBack={() => {}} title="No drawings yet" body="Finish a lesson and your art shows up here." actionLabel="Start drawing" /> };

export const StatusError: S = { name: 'Status - Error', render: () => <T.Status tone="On Brand" title="Oops!" body="This page went on an adventure." actionLabel="Go home" /> };
