import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { fn } from '@storybook/test';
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
const meta: Meta = { title: 'Templates', parameters: { layout: 'centered' }, decorators: [(S, ctx) => <div data-device-frame style={{ width: Number(ctx.globals.device ?? 393), border: '1px solid var(--color-border-default)', borderRadius: 32, overflow: 'hidden', ['--dd-safe-top' as string]: '54px', ['--dd-safe-bottom' as string]: '20px' }}><S /></div>] };
export default meta;
/* eslint-disable @typescript-eslint/no-explicit-any */
type S = StoryObj;
const hueOpt = { control: 'select' as const, options: ['violet', 'pink', 'lime', 'sky', 'peach', 'cream'] };

const Plate = ({ h = 240, label = 'Illustration' }: { h?: number; label?: string }) => <div role="img" aria-label={label} style={{ height: h, width: '100%', borderRadius: 'var(--radius-xl)', background: 'var(--color-accent-cream-bg)', display: 'grid', placeItems: 'center', color: 'var(--color-text-secondary)', font: '600 14px Manrope' }}>{label}</div>;

/* Fixed regions are Controls; slot content stays as authored example content (slots take components, not text). */

export const TabRoot: S = {
  args: { title: 'Hi Orion!', activeNav: 'home', onCreate: fn() },
  argTypes: { activeNav: { control: 'inline-radio', options: ['home', 'lessons', 'gallery', 'me'] } },
  render: function R(args: any) {
    const [nav, setNav] = useState(args.activeNav);
    return (
      <T.TabRoot {...args} activeNav={nav} onNavigate={setNav} sections={<>
        <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }}><SectionHeader title="How are you today?" /><div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}><Chip size="M" label="Happy" selected /><Chip size="M" label="Bored" /><Chip size="M" label="Sleepy" /></div></section>
        <StreakCard title="Today" value="60%" progress={60} body="2 lessons left - you can do it!" timeLeft="3h left" points={20} />
        <CardGrid title="Keep drawing" actionLabel="See all" cards={[{ title: 'Play with shapes', progress: 40 }, { title: 'Color logic', state: 'Completed' }]} />
      </>} />
    );
  },
};

export const StageOverview: S = {
  args: { title: 'Stage 1', stageName: 'Shapes', hue: 'violet', done: 3, total: 10, onBack: fn() },
  argTypes: { hue: hueOpt, done: { control: { type: 'range', min: 0, max: 10 } } },
  render: (args: any) => <T.StageOverview {...args} lessons={<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>{['Circle', 'Square', 'Triangle', 'Star'].map((t, i) => <LessonCard key={t} title={t} hue={args.hue} state={i < 3 ? 'Completed' : 'In progress'} meta={`Lesson ${i + 1}`} />)}</div>} />,
};

const lessonArgTypes = { progress: { control: { type: 'range', min: 0, max: 100, step: 5 } }, selectedTab: { control: { type: 'range', min: 0, max: 2 } } };

export const LessonPractice: S = {
  name: 'Lesson - Practice (drawing)',
  args: { title: 'Stage 1', progress: 25, lessonTitle: 'Lesson 2', lessonSubtitle: 'The Traffic Light', selectedTab: 1, ctaLabel: 'Submit', onBack: fn() },
  argTypes: lessonArgTypes,
  render: function R({ ctaLabel, ...args }: any) {
    const [tab, setTab] = useState(args.selectedTab);
    return <T.Lesson {...args} selectedTab={tab} onTab={setTab}
      instruction={<p className="dd-text-body-lg" style={{ margin: 0 }}>Draw a traffic light with <b style={{ color: 'var(--color-text-brand)' }}>three round lamps</b>.</p>}
      activity={<><PracticeCanvas timer={{ time: '05:00' }} height={360} /><ToolDock /></>}
      cta={{ primaryLabel: ctaLabel, onPrimary: fn() }} />;
  },
};

export const LessonChoose: S = {
  name: 'Lesson - Practice (choose)',
  args: { title: 'Stage 2', progress: 60, lessonTitle: 'Lesson 5', lessonSubtitle: 'Colors', ctaLabel: 'Check', ctaDisabled: true },
  argTypes: { progress: lessonArgTypes.progress },
  render: ({ ctaLabel, ctaDisabled, ...args }: any) => <T.Lesson {...args} tabs={['Practice', 'Vocabulary']} selectedTab={0}
    instruction={<p className="dd-text-body-lg" style={{ margin: 0 }}>Tap the warm color.</p>}
    activity={<><Timer time="00:45" /><QuestionBlock layout="Grid" question="Which one is warm?" options={[{ label: 'Red', correct: true }, { label: 'Blue' }, { label: 'Green' }, { label: 'Purple' }]} selected={null} /></>}
    cta={{ primaryLabel: ctaLabel, primaryDisabled: ctaDisabled }} />,
};

export const LessonVocabularyOverlay: S = {
  name: 'Lesson - Vocabulary + overlay',
  args: { title: 'Stage 1', progress: 80, lessonTitle: 'Lesson 1', lessonSubtitle: 'The Fruit Garden', ctaLabel: 'Next', showOverlay: true },
  argTypes: { progress: lessonArgTypes.progress },
  render: ({ ctaLabel, showOverlay, ...args }: any) => <T.Lesson {...args} selectedTab={2}
    instruction={<p className="dd-text-body-lg" style={{ margin: 0 }}>Tap a word to hear it.</p>}
    activity={<><Tag tone="Violet" label="6 words" /><div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{['square', 'circle', 'apple', 'leaf', 'round', 'green'].map((w) => <Chip key={w} size="M" label={w} selected={w === 'square'} />)}</div></>}
    cta={{ primaryLabel: ctaLabel }}
    overlay={showOverlay ? <div style={{ position: 'absolute', left: 20, right: 20, bottom: 120 }}><VocabularyCard word="square" partOfSpeech="noun" ipa="/skweər/" definition="A flat shape with four equal sides and four corners." /></div> : undefined} />,
};

export const LessonResult: S = {
  args: { title: 'Completed works', heading: 'Great job, Orion!', time: '04:12', points: 30, feedback: 'I love the bright red lamp! Next time try making the circles the same size.', onSave: fn(), onNext: fn() },
  render: ({ feedback, ...args }: any) => <T.LessonResult {...args} artwork={<Plate h={300} label="Kid's drawing" />} feedback={<ChatBubble sender="AI" message={feedback} />} />,
};

export const Quiz: S = {
  args: { title: 'Magic Eye test', progress: 50, progressLabel: 'Question 2 of 4', question: 'Which plane is red?', ctaLabel: 'Check' },
  argTypes: { progress: lessonArgTypes.progress },
  render: ({ question, ctaLabel, ...args }: any) => <T.Quiz {...args} question={<QuestionBlock question={question} artwork={<Plate h={180} label="Two planes" />} options={[{ label: 'The big one' }, { label: 'The small one' }]} selected={0} />} cta={{ primaryLabel: ctaLabel }} />,
};

export const OnboardingBrand: S = {
  name: 'Onboarding Step - Brand',
  args: { progress: 33, title: 'Hi! I am\nBanana', body: 'I will draw with you every day.', ctaLabel: "Let's go!", onSkip: fn() },
  argTypes: { progress: lessonArgTypes.progress },
  render: ({ ctaLabel, ...args }: any) => <T.OnboardingStep tone="Brand" {...args} illustration={<Plate h={280} label="Mascot" />} cta={{ primaryLabel: ctaLabel }} />,
};

export const OnboardingLight: S = {
  name: 'Onboarding Step - Light',
  args: { progress: 66, title: 'What do you love?', body: 'Pick 3 things.', ctaLabel: 'Next' },
  argTypes: { progress: lessonArgTypes.progress },
  render: ({ ctaLabel, ...args }: any) => <T.OnboardingStep tone="Light" {...args} illustration={<div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>{['Animals', 'Space', 'Cars', 'Princess', 'Robots', 'Food'].map((t, i) => <Chip key={t} label={t} selected={i < 2} />)}</div>} cta={{ primaryLabel: ctaLabel }} />,
};

export const FullscreenDrawing: S = {
  args: { time: '12:30', timerState: 'Running', magicLens: false, dockOpen: false, onCamera: fn(), onAskBanana: fn(), onCollapse: fn() },
  argTypes: { timerState: { control: 'inline-radio', options: ['Running', 'Low time', "Time's up"] } },
  render: ({ time, timerState, dockOpen, ...args }: any) => <T.FullscreenDrawing {...args} canvas={<div style={{ width: '100%', height: '100%', backgroundImage: 'radial-gradient(var(--color-border-strong) 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }} />} timer={{ time, state: timerState }} dockOpen={dockOpen} dock={<ToolDock />} />,
};

export const Chat: S = {
  args: { title: 'Banana Chat', kidMessage: 'How do I draw a moon?', aiMessage: 'Start with a big yellow circle!', thinking: true, onBack: fn() },
  render: ({ kidMessage, aiMessage, thinking, ...args }: any) => <T.Chat {...args} messages={<><ChatBubble sender="Kid" message={kidMessage} /><ChatBubble sender="AI" message={aiMessage} />{thinking && <ChatBubble sender="AI thinking" />}</>} composer={{ onSend: fn() }} />,
};

export const Settings: S = {
  args: { title: 'Settings', name: 'Orion', level: 'Level 3', initials: 'OR', onBack: fn() },
  render: ({ name, level, initials, ...args }: any) => <T.Settings {...args} profile={{ name, level, initials }} groups={<><SectionHeader title="Sound" /><ListRow label="Background music" leadingIcon="volume" trailing="Toggle" checked /><ListRow label="Language" leadingIcon="book" /><SectionHeader title="Account" /><ListRow label="Parent settings" leadingIcon="lock" /><ListRow label="Log out" trailing="None" /></>} />,
};

export const StatusEmpty: S = {
  name: 'Status - Empty',
  args: { topBarTitle: 'Gallery', title: 'No drawings yet', body: 'Finish a lesson and your art shows up here.', actionLabel: 'Start drawing', onAction: fn(), onBack: fn() },
  render: (args: any) => <T.Status {...args} />,
};

export const StatusError: S = {
  name: 'Status - Error',
  args: { title: 'Oops!', body: 'This page went on an adventure.', actionLabel: 'Go home', onAction: fn() },
  render: (args: any) => <T.Status tone="On Brand" {...args} />,
};
