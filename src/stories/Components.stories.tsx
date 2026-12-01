import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Button } from '../components/Button/Button';
import { IconButton } from '../components/IconButton/IconButton';
import { Input } from '../components/Input/Input';
import { Chip } from '../components/Chip/Chip';
import { AnswerOption } from '../components/AnswerOption/AnswerOption';
import { Toggle } from '../components/Toggle/Toggle';
import { Tag } from '../components/Tag/Tag';
import { Tabs } from '../components/Tabs/Tabs';
import { ProgressBar } from '../components/ProgressBar/ProgressBar';
import { ListRow } from '../components/ListRow/ListRow';
import { TopBar } from '../components/TopBar/TopBar';
import { BottomNav } from '../components/BottomNav/BottomNav';
import { LessonCard, HUE_ROTATION } from '../components/LessonCard/LessonCard';
import { Dialog } from '../components/Dialog/Dialog';
import { ChatBubble } from '../components/ChatBubble/ChatBubble';
import { ToolButton, ColorSwatch, Timer, ToolDock, PracticeCanvas, DEFAULT_PAINTS } from '../components/Drawing/Drawing';
import { LessonPicker } from '../components/LessonPicker/LessonPicker';
import { SearchBar } from '../components/SearchBar/SearchBar';
import { DayPill, StreakCard } from '../components/Streak/Streak';
import { VocabularyCard } from '../components/VocabularyCard/VocabularyCard';
import { Avatar } from '../components/Avatar/Avatar';
import { EmptyState } from '../components/EmptyState/EmptyState';

const meta: Meta = { title: 'Components/All variants', parameters: { layout: 'padded', controls: { disable: true } } };
export default meta;
type S = StoryObj;
const Row = ({ children, wrap = true }: { children: React.ReactNode; wrap?: boolean }) => <div style={{ display: 'flex', gap: 12, flexWrap: wrap ? 'wrap' : 'nowrap', alignItems: 'center' }}>{children}</div>;
const Col = ({ children, w = 353 }: { children: React.ReactNode; w?: number }) => <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: w }}>{children}</div>;

export const ButtonVariants: S = {
  render: () => (
    <Col>
      <Button label="Primary - action blue" />
      <Button label="Secondary" variant="Secondary" />
      <Button label="Tertiary" variant="Tertiary" />
      <Button label="Continue with Apple" variant="Social" provider="apple" />
      <Button label="Loading" loading />
      <Button label="Disabled" disabled />
      <div style={{ background: 'var(--color-bg-brand)', padding: 16, borderRadius: 16 }}><Button label="Primary Inverse - only on blue" variant="Primary" appearance="Inverse" fullWidth /></div>
    </Col>
  ),
};

export const IconButtons: S = { render: () => <Row>{(['Primary', 'Secondary', 'Tertiary'] as const).map((v) => <IconButton key={v} icon="arrow-left" label={v} variant={v} appearance="Default" />)}<IconButton icon="arrow-left" label="Back" /><IconButton icon="brush" label="Create" variant="Primary" size="L" /></Row> };

export const Inputs: S = {
  render: function R() {
    const [v, setV] = useState('');
    return <Col><Input label="What is the little artist's name?" placeholder="Your child's name" helper="We only use it for your parents." value={v} onChange={(e) => setV(e.target.value)} /><Input label="Email" defaultValue="orion@" error="That email looks unfinished." /><Input label="Disabled" disabled placeholder="Can't type here" /></Col>;
  },
};

export const Chips: S = {
  render: function R() {
    const [sel, setSel] = useState(['Happy']);
    const items = ['Happy', 'Bored', 'Sleepy', 'Excited'];
    return <Row>{items.map((i) => <Chip key={i} label={i} size="M" selected={sel.includes(i)} onClick={() => setSel((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]))} />)}<Chip label="Adventure" leadingIcon="sparkle" /></Row>;
  },
};

export const AnswerOptions: S = { render: () => <Col>{(['Default', 'Selected', 'Correct', 'Incorrect', 'Disabled'] as const).map((s, i) => <AnswerOption key={s} answerKey={'ABCDE'[i]} label={`${s} - 3 squares`} state={s} />)}</Col> };

export const Toggles: S = { render: function R() { const [on, setOn] = useState(true); return <Row><Toggle checked={on} onChange={setOn} label="Music" /><Toggle checked={false} disabled label="Disabled" /></Row>; } };

export const Tags: S = { render: () => <Row>{(['Neutral', 'Brand', 'Violet', 'Pink', 'Lime', 'Sky', 'Peach', 'Success', 'Warning', 'Error', 'Inverse'] as const).map((t) => <Tag key={t} tone={t} label={t} />)}<Tag tone="Warning" label="120" leadingIcon="star" /></Row> };

export const TabsStory: S = { name: 'Tabs', render: function R() { const [i, setI] = useState(1); return <Col><Tabs items={['Tutorial', 'Practice', 'Vocabulary']} selected={i} onChange={setI} /></Col>; } };

export const Progress: S = { render: () => <Col><ProgressBar value={40} label="Practice" /><ProgressBar value={75} size="S" label="Lesson progress" /></Col> };

export const ListRows: S = { render: function R() { const [on, setOn] = useState(true); return <Col><ListRow label="Background music" leadingIcon="volume" trailing="Toggle" checked={on} onToggle={setOn} /><ListRow label="Language" leadingIcon="book" /><ListRow label="Log out" trailing="None" /></Col>; } };

export const TopBars: S = { render: () => <Col w={393}><TopBar title="Stage 1" onBack={() => {}} /><TopBar type="Large title" title="Hi Orion!" /></Col> };

export const BottomNavStory: S = { name: 'Bottom Nav', render: function R() { const [a, setA] = useState('home'); return <BottomNav active={a} onNavigate={setA} />; } };

export const LessonCards: S = {
  render: () => (
    <Row>
      <LessonCard title="Play with shapes" meta="Lesson 1-10" progress={40} hue="violet" />
      <LessonCard title="Color logic" state="Completed" hue="pink" />
      <LessonCard title="Animals" state="Locked" hue="lime" />
      <div style={{ width: 353 }}><LessonCard title="Night sky" layout="Horizontal" hue="sky" meta="Lesson 4" progress={10} /></div>
    </Row>
  ),
};
export const HueRotation: S = { render: () => <Row>{HUE_ROTATION.map((h, i) => <LessonCard key={h} title={`Stage ${i + 1}`} hue={h} stageLabel={h} />)}</Row> };

export const Dialogs: S = { render: () => <Row><Dialog title="Doing great!" body="Banana gives you a perfect 10!" primaryLabel="Next lesson" /><Dialog type="Confirm" title="Leave the lesson?" body="Your drawing will be saved." primaryLabel="Stay" secondaryLabel="Leave" /></Row> };

export const ChatBubbles: S = { render: () => <Col><ChatBubble sender="Kid" message="How do I draw a moon?" /><ChatBubble sender="AI thinking" /><ChatBubble sender="AI" message="Let's start with a dark blue sky, then add a big yellow moon!" /></Col> };

export const Drawing: S = {
  render: function R() {
    const [paint, setPaint] = useState<(typeof DEFAULT_PAINTS)[number]>('red');
    return (
      <Col w={393}>
        <Row><ToolButton icon="brush" label="Brush" selected /><ToolButton icon="eraser" label="Eraser" /><ToolButton icon="magic-eye" label="Magic Lens" layout="Icon only" /></Row>
        <Row>{DEFAULT_PAINTS.map((p) => <ColorSwatch key={p} paint={p} selected={p === paint} onClick={() => setPaint(p)} />)}</Row>
        <Row><Timer time="60:00" /><Timer time="00:30" state="Low time" /><Timer time="00:00" state="Time's up" /></Row>
        <ToolDock paint={paint} onPaint={setPaint} />
        <ToolDock mode="Collapsed" />
        <PracticeCanvas />
      </Col>
    );
  },
};

export const LessonPickerStory: S = { name: 'Lesson Picker', render: function R() { const [c, setC] = useState('2'); return <Col><LessonPicker title={`Lesson ${c}`} subtitle="The Traffic Light" currentId={c} onSelect={setC} lessons={[{ id: '1', title: 'Lesson 1', subtitle: 'The Fruit Garden' }, { id: '2', title: 'Lesson 2', subtitle: 'The Traffic Light' }, { id: '3', title: 'Lesson 3', subtitle: 'The Rocket', locked: true }]} /></Col>; } };

export const Search: S = { render: function R() { const [v, setV] = useState(''); return <Col><SearchBar value={v} onChange={setV} onCancel={() => setV('')} /></Col>; } };

export const Streak: S = { render: () => <Col><Row wrap={false}><DayPill weekday="Sun" date="7" state="Done" /><DayPill weekday="Mon" date="8" state="Missed" /><DayPill weekday="Tue" date="9" state="Today" /><DayPill weekday="Wed" date="10" /></Row><StreakCard title="Today" value="100%" progress={100} body="You finished all lessons today!" timeLeft="2h left" points={30} /></Col> };

export const Vocabulary: S = { render: () => <VocabularyCard word="square" partOfSpeech="noun" ipa="/skweər/" definition="A flat shape with four equal sides and four corners." /> };

export const Avatars: S = { render: () => <Row>{(['S', 'M', 'L', 'XL'] as const).map((s) => <Avatar key={s} size={s} initials="OR" online={s === 'M'} />)}</Row> };

export const EmptyStates: S = { render: () => <Row><div style={{ width: 353 }}><EmptyState title="Oh no!" body="We can't find that. Try another word!" actionLabel="Clear search" /></div><div style={{ width: 353, background: 'var(--color-bg-brand)', padding: 16, borderRadius: 16 }}><EmptyState tone="On Brand" title="Oops!" body="This page went on an adventure." actionLabel="Go home" /></div></Row> };
