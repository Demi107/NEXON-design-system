import type { ReactNode } from 'react';
import { TopBar } from '../components/TopBar/TopBar';
import { BottomNav } from '../components/BottomNav/BottomNav';
import { ProgressBar } from '../components/ProgressBar/ProgressBar';
import { Tabs } from '../components/Tabs/Tabs';
import { LessonPicker, type LessonOption } from '../components/LessonPicker/LessonPicker';
import { Tag } from '../components/Tag/Tag';
import { IconButton } from '../components/IconButton/IconButton';
import { Button } from '../components/Button/Button';
import { Avatar } from '../components/Avatar/Avatar';
import { Timer, ToolButton, ToolDock, type TimerProps } from '../components/Drawing/Drawing';
import { EmptyState, type EmptyStateProps } from '../components/EmptyState/EmptyState';
import type { Hue } from '../components/LessonCard/LessonCard';
import { CTAZone, ChatComposer, type CTAZoneProps, type ChatComposerProps } from '../patterns/Patterns';
import { cx } from '../utils/cx';
import './Templates.css';

/**
 * Templates mirror the Figma "Template / …" components.
 * Fixed regions are props; every Figma SLOT is a ReactNode prop with the same name
 * (sections, lessons, instruction, activity, artwork, feedback, illustration, canvas, messages, groups).
 * `overlay` renders above the screen (ModalOverlay, VocabularyCard) - the "overlay layer".
 */

interface ScreenProps { bg?: 'canvas' | 'brand' | 'cream'; children: ReactNode; overlay?: ReactNode; className?: string; scroll?: boolean }
export function Screen({ bg = 'canvas', children, overlay, className, scroll = true }: ScreenProps) {
  return (
    <div className={cx('dd-screen', `dd-screen--${bg}`, !scroll && 'dd-screen--fixed', className)}>
      {children}
      {overlay && <div className="dd-screen__overlay">{overlay}</div>}
    </div>
  );
}
const Content = ({ children, gap = 6 }: { children: ReactNode; gap?: 4 | 5 | 6 }) => <main className={`dd-content dd-content--gap-${gap}`}>{children}</main>;
const Slot = ({ name, children }: { name: string; children?: ReactNode }) => <div className="dd-slot" data-slot={name}>{children}</div>;
type CTA = Omit<CTAZoneProps, 'tone'>;

/* Tab Root */
export interface TabRootProps { title: string; sections: ReactNode; activeNav: string; onNavigate?: (id: string) => void; onCreate?: () => void; action?: Parameters<typeof TopBar>[0]['action']; overlay?: ReactNode }
export function TabRoot({ title, sections, activeNav, onNavigate, onCreate, action, overlay }: TabRootProps) {
  return (
    <Screen overlay={overlay}>
      <TopBar type="Large title" title={title} action={action} />
      <Content><Slot name="Sections">{sections}</Slot></Content>
      <div className="dd-screen__nav"><BottomNav active={activeNav} onNavigate={onNavigate} onCreate={onCreate} /></div>
    </Screen>
  );
}

/* Stage Overview */
export interface StageOverviewProps { title: string; stageName: string; hue?: Hue; done: number; total: number; lessons: ReactNode; onBack?: () => void }
export function StageOverview({ title, stageName, hue = 'violet', done, total, lessons, onBack }: StageOverviewProps) {
  const tone = (hue[0].toUpperCase() + hue.slice(1)) as 'Violet';
  return (
    <Screen>
      <TopBar title={title} onBack={onBack} />
      <Content gap={4}>
        <div><Tag tone={hue === 'cream' ? 'Neutral' : tone} label={stageName} /></div>
        <ProgressBar value={(done / Math.max(total, 1)) * 100} label={`${done} of ${total} lessons done`} />
        <Slot name="Lessons">{lessons}</Slot>
      </Content>
    </Screen>
  );
}

/* Lesson */
export interface LessonProps {
  title: string;
  onBack?: () => void;
  progress: number;
  lessonTitle: string;
  lessonSubtitle?: string;
  lessons?: LessonOption[];
  currentLessonId?: string;
  onSelectLesson?: (id: string) => void;
  /** Hide "Tutorial" when the lesson has none. */
  tabs?: string[];
  selectedTab: number;
  onTab?: (i: number) => void;
  instruction: ReactNode;
  /** One of: drawing (PracticeCanvas + ToolDock) | choose (Timer + QuestionBlock Grid) | video | vocabulary (Tag + Chips). */
  activity: ReactNode;
  cta: CTA;
  overlay?: ReactNode;
}
export function Lesson({ title, onBack, progress, lessonTitle, lessonSubtitle, lessons, currentLessonId, onSelectLesson, tabs = ['Tutorial', 'Practice', 'Vocabulary'], selectedTab, onTab, instruction, activity, cta, overlay }: LessonProps) {
  return (
    <Screen overlay={overlay}>
      <TopBar title={title} onBack={onBack} />
      <Content gap={5}>
        <ProgressBar size="S" value={progress} label="Lesson progress" />
        <LessonPicker title={lessonTitle} subtitle={lessonSubtitle} lessons={lessons} currentId={currentLessonId} onSelect={onSelectLesson} />
        <Tabs items={tabs} selected={selectedTab} onChange={onTab} />
        <Slot name="Instruction">{instruction}</Slot>
        <Slot name="Activity">{activity}</Slot>
      </Content>
      <CTAZone {...cta} />
    </Screen>
  );
}

/* Lesson Result */
export interface LessonResultProps { title: string; heading: string; artwork: ReactNode; time?: string; points?: number; feedback: ReactNode; onBack?: () => void; onSave?: () => void; onNext?: () => void }
export function LessonResult({ title, heading, artwork, time, points, feedback, onBack, onSave, onNext }: LessonResultProps) {
  return (
    <Screen>
      <TopBar title={title} onBack={onBack} />
      <Content gap={4}>
        <h2 className="dd-text-display-md dd-center">{heading}</h2>
        <Slot name="Artwork">{artwork}</Slot>
        <div className="dd-row dd-row--center">{time && <Tag tone="Violet" label={time} />}{points !== undefined && <Tag tone="Warning" label={String(points)} leadingIcon="star" />}</div>
        <Slot name="Feedback">{feedback}</Slot>
      </Content>
      <CTAZone secondaryLabel="Save" onSecondary={onSave} primaryLabel="Next lesson" onPrimary={onNext} />
    </Screen>
  );
}

/* Quiz */
export interface QuizProps { title: string; onBack?: () => void; progress: number; progressLabel: string; question: ReactNode; cta: CTA }
export function Quiz({ title, onBack, progress, progressLabel, question, cta }: QuizProps) {
  return (
    <Screen>
      <TopBar title={title} onBack={onBack} />
      <Content gap={5}><ProgressBar value={progress} label={progressLabel} /><Slot name="Question">{question}</Slot></Content>
      <CTAZone {...cta} />
    </Screen>
  );
}

/* Onboarding Step */
export interface OnboardingStepProps { tone?: 'Brand' | 'Light'; progress: number; title: string; body?: string; illustration: ReactNode; cta: CTA; onBack?: () => void; onSkip?: () => void }
export function OnboardingStep({ tone = 'Brand', progress, title, body, illustration, cta, onBack, onSkip }: OnboardingStepProps) {
  const brand = tone === 'Brand';
  return (
    <Screen bg={brand ? 'brand' : 'canvas'} className={brand ? 'dd-on-brand' : undefined}>
      <div className="dd-step-bar">
        <IconButton icon="arrow-left" label="Go back" variant="Primary" appearance="Inverse" onClick={onBack} />
        <ProgressBar size="S" value={progress} label="Onboarding progress" />
        {onSkip && <Button variant="Tertiary" appearance={brand ? 'Inverse' : 'Default'} size="M" label="Skip" onClick={onSkip} className="dd-step-bar__skip" />}
      </div>
      <Content gap={4}>
        <h1 className="dd-text-display-lg dd-step-title">{title}</h1>
        {body && <p className="dd-text-body-lg dd-step-body">{body}</p>}
        <Slot name="Illustration">{illustration}</Slot>
      </Content>
      <CTAZone {...cta} tone={brand ? 'On Brand' : 'Light'} />
    </Screen>
  );
}

/* Fullscreen Drawing */
export interface FullscreenDrawingProps { canvas: ReactNode; timer?: TimerProps | null; magicLens?: boolean; onMagicLens?: () => void; onCollapse?: () => void; onCamera?: () => void; onAskBanana?: () => void; dockOpen?: boolean; dock?: ReactNode; onExpandDock?: () => void }
export function FullscreenDrawing({ canvas, timer, magicLens, onMagicLens, onCollapse, onCamera, onAskBanana, dockOpen, dock, onExpandDock }: FullscreenDrawingProps) {
  return (
    <Screen bg="cream" scroll={false} className="dd-fullscreen">
      <Slot name="Canvas">{canvas}</Slot>
      <div className="dd-fullscreen__top">{timer ? <Timer {...timer} /> : <span />}<ToolButton layout="Icon only" icon="magic-eye" label="Magic Lens" selected={magicLens} onClick={onMagicLens} /></div>
      <div className="dd-fullscreen__bottom">
        <div className="dd-fullscreen__left">{dockOpen && dock ? dock : <ToolDock mode="Collapsed" onExpand={onExpandDock} />}<ToolButton layout="Icon only" icon="collapse" label="Exit fullscreen" onClick={onCollapse} /></div>
        <div className="dd-row"><ToolButton layout="Icon only" icon="camera" label="Take a photo" onClick={onCamera} /><ToolButton layout="Icon only" icon="sparkle" label="Ask Banana" onClick={onAskBanana} className="dd-tool--ask" /></div>
      </div>
    </Screen>
  );
}

/* Chat */
export interface ChatProps { title?: string; onBack?: () => void; messages: ReactNode; composer?: ChatComposerProps }
export function Chat({ title = 'Banana Chat', onBack, messages, composer }: ChatProps) {
  return (
    <Screen scroll={false}>
      <TopBar title={title} onBack={onBack} />
      <Content gap={4}><Slot name="Messages">{messages}</Slot></Content>
      <ChatComposer {...composer} />
    </Screen>
  );
}

/* Settings */
export interface SettingsProps { title?: string; onBack?: () => void; profile: { name: string; level?: string; initials?: string; avatarSrc?: string }; groups: ReactNode }
export function Settings({ title = 'Settings', onBack, profile, groups }: SettingsProps) {
  return (
    <Screen>
      <TopBar title={title} onBack={onBack} />
      <Content>
        <div className="dd-row dd-profile"><Avatar size="L" initials={profile.initials} src={profile.avatarSrc} /><div className="dd-col"><span className="dd-text-heading-md">{profile.name}</span>{profile.level && <Tag tone="Brand" size="S" label={profile.level} />}</div></div>
        <Slot name="Groups">{groups}</Slot>
      </Content>
    </Screen>
  );
}

/* Status */
export interface StatusProps extends EmptyStateProps { title: string; topBarTitle?: string; onBack?: () => void }
export function Status({ tone = 'Light', topBarTitle, onBack, ...empty }: StatusProps) {
  const brand = tone === 'On Brand';
  return (
    <Screen bg={brand ? 'brand' : 'canvas'} scroll={false}>
      {!brand && topBarTitle && <TopBar title={topBarTitle} onBack={onBack} />}
      <Content><div className="dd-status"><EmptyState tone={tone} {...empty} /></div></Content>
    </Screen>
  );
}
