import type { ReactElement, ReactNode } from 'react';
import { Fragment } from 'react';
import type { IconName } from '../icons/paths';
import type { Hue } from '../components/LessonCard/LessonCard';
import { Button } from '../components/Button/Button';
import { IconButton } from '../components/IconButton/IconButton';
import { Chip } from '../components/Chip/Chip';
import { AnswerOption } from '../components/AnswerOption/AnswerOption';
import { Tag, type TagTone } from '../components/Tag/Tag';
import { ProgressBar } from '../components/ProgressBar/ProgressBar';
import { ListRow } from '../components/ListRow/ListRow';
import { LessonCard } from '../components/LessonCard/LessonCard';
import { ChatBubble } from '../components/ChatBubble/ChatBubble';
import { Dialog } from '../components/Dialog/Dialog';
import { Toggle } from '../components/Toggle/Toggle';
import { Avatar } from '../components/Avatar/Avatar';
import { SearchBar } from '../components/SearchBar/SearchBar';
import { StreakCard } from '../components/Streak/Streak';
import { VocabularyCard } from '../components/VocabularyCard/VocabularyCard';
import { EmptyState } from '../components/EmptyState/EmptyState';
import { PracticeCanvas, Timer, ToolDock, ToolButton } from '../components/Drawing/Drawing';
import { CardGrid, QuestionBlock, SectionHeader, CTAZone, ModalOverlay } from '../patterns/Patterns';
import * as T from '../templates/Templates';
import './UIRenderer.css';
import { type ActionRef, type UINode, type UITree, type Props, isComponent, isPattern, isPlaceholder, isStack, isText } from './schema';
import { type ValidationResult } from './validate';
import { lintScreen } from './lint';
import type { LintContext } from './semantic';

/** Every interaction in a generated screen is reported here; the host app decides what it means. */
/** `action` is an id from ai/screen-rules.json when the tree provides one (e.g. 'open_lesson'), with its params in `value`. */
export interface UIAction { region: string; action: string; value?: unknown }
export interface UIRendererProps {
  tree: UITree;
  onAction?: (a: UIAction) => void;
  /** Render even when validation fails (dev only). Default: show a friendly error state instead. */
  unsafe?: boolean;
  onValidate?: (r: ValidationResult) => void;
  /** Request context, so ids and facts are checked too. */
  context?: LintContext;
}

type Ctx = { emit: (region: string, action: string, value?: unknown) => void };
const s = (v: unknown, d = '') => (v === undefined || v === null ? d : String(v));
const n = (v: unknown, d = 0) => (v === undefined ? d : Number(v));
const icon = (v: unknown) => (v ? (String(v).replace(/^Icon\//, '') as IconName) : undefined);
const hue = (v: unknown) => (v ? (String(v).toLowerCase().replace(/^accent\//, '') as Hue) : undefined);
const id = (p: Props, fallback: string) => s(p.id ?? p.Label ?? p.Title, fallback);

/* ---------- component registry: Figma names + Figma props -> React ---------- */
type Render = (p: Props, ctx: Ctx, node: UINode) => ReactElement;
const COMPONENTS: Record<string, Render> = {
  Button: (p, c) => <Button label={s(p.Label)} variant={(p.Type as 'Primary') ?? 'Primary'} appearance={(p.Appearance as 'Default') ?? 'Default'} size={(p.Size as 'L') ?? 'L'} provider={/google/i.test(s(p['Leading glyph'])) ? 'google' : 'apple'} leadingIcon={icon(p['Leading glyph'])} trailingIcon={icon(p['Trailing glyph'])} disabled={p.State === 'Disabled'} fullWidth={Boolean(p['Full width'])} onClick={() => c.emit(id(p, 'button'), 'press')} />,
  'Icon Button': (p, c) => <IconButton icon={icon(p.Icon) ?? 'arrow-left'} label={s(p.Label, s(p.Icon))} variant={(p.Type as 'Primary') ?? 'Primary'} appearance={(p.Appearance as 'Default') ?? 'Default'} size={(p.Size as 'M') ?? 'M'} disabled={p.State === 'Disabled'} onClick={() => c.emit(id(p, s(p.Icon)), 'press')} />,
  Chip: (p, c) => <Chip label={s(p.Label)} size={(p.Size as 'M') ?? 'L'} selected={p.State === 'Selected'} leadingIcon={p['Leading icon'] === false ? undefined : icon(p['Leading glyph'])} onClick={() => c.emit(id(p, 'chip'), 'toggle')} />,
  'Answer Option': (p, c) => <AnswerOption label={s(p.Label)} answerKey={s(p.Key, 'A')} state={(p.State as 'Default') ?? 'Default'} onClick={() => c.emit(id(p, 'answer'), 'select', p.Key)} />,
  Tag: (p) => <Tag label={s(p.Label)} tone={(p.Tone as TagTone) ?? 'Neutral'} size={(p.Size as 'M') ?? 'M'} leadingIcon={icon(p['Leading glyph'])} />,
  'Progress Bar': (p) => <ProgressBar value={n(p.Value)} size={(p.Size as 'M') ?? 'M'} label={s(p.Label) || undefined} />,
  'List Row': (p, c) => <ListRow label={s(p.Label)} leadingIcon={icon(p['Leading glyph'])} trailing={(p.Trailing as 'Chevron') ?? 'Chevron'} checked={p.Value === 'On'} onToggle={(v) => c.emit(id(p, 'row'), 'toggle', v)} onClick={() => c.emit(id(p, 'row'), 'press')} />,
  'Lesson Card': (p, c) => <LessonCard title={s(p.Title)} meta={s(p.Meta) || undefined} stageLabel={s(p.Label) || undefined} state={(p.State as 'In progress') ?? 'In progress'} layout={(p.Layout as 'Vertical') ?? 'Vertical'} hue={hue(p.hue ?? p.Hue)} progress={p.Progress === undefined ? undefined : n(p.Progress)} onClick={() => c.emit(id(p, 'lesson'), 'open')} />,
  'Chat Bubble': (p) => <ChatBubble sender={(p.Sender as 'Kid') ?? 'Kid'} message={s(p.Message)} />,
  Dialog: (p, c) => <Dialog type={(p.Type as 'Celebrate') ?? 'Celebrate'} title={s(p.Title)} body={s(p.Body) || undefined} primaryLabel={s(p['Primary label'], 'Continue')} onPrimary={() => c.emit('dialog', 'primary')} secondaryLabel={s(p['Secondary label']) || undefined} onSecondary={() => c.emit('dialog', 'secondary')} />,
  Toggle: (p, c) => <Toggle checked={p.Value === 'On'} disabled={p.State === 'Disabled'} label={s(p.Label, 'Toggle')} onChange={(v) => c.emit(id(p, 'toggle'), 'toggle', v)} />,
  Avatar: (p) => <Avatar size={(p.Size as 'M') ?? 'M'} initials={s(p.Initials) || undefined} hue={hue(p.Hue)} online={Boolean(p['Show status'])} />,
  'Search Bar': (p, c) => <SearchBar value={s(p.Query)} onChange={(v) => c.emit('search', 'change', v)} />,
  'Streak Card': (p, c) => <StreakCard title={s(p.Title)} value={s(p.Value)} progress={n(p.Progress)} body={s(p.Body) || undefined} timeLeft={s(p['Time left']) || undefined} points={p.Points === undefined ? undefined : n(p.Points)} hue={hue(p.Hue)} onGo={() => c.emit(id(p, 'streak'), 'go')} />,
  'Vocabulary Card': (p, c) => <VocabularyCard word={s(p.Word)} partOfSpeech={s(p['Part of speech']) || undefined} definition={s(p.Definition)} ipa={s(p.IPA) || undefined} onSave={() => c.emit('vocabulary', 'save', p.Word)} onPlay={() => c.emit('vocabulary', 'play', p.Word)} />,
  'Empty State': (p, c) => <EmptyState tone={(p.Tone as 'Light') ?? 'Light'} title={s(p.Title)} body={s(p.Body) || undefined} actionLabel={p['Show action'] === false ? undefined : s(p['Action label'], 'Try again')} onAction={() => c.emit('empty-state', 'action')} />,
  Timer: (p) => <Timer time={s(p.Time, '60:00')} state={(p.State as 'Running') ?? 'Running'} />,
  'Tool Dock': (p, c) => <ToolDock mode={(p.Mode as 'Expanded') ?? 'Expanded'} onPaint={(v) => c.emit('tool-dock', 'paint', v)} onTool={(v) => c.emit('tool-dock', 'tool', v)} onExpand={() => c.emit('tool-dock', 'expand')} />,
  'Tool Button': (p, c) => <ToolButton icon={icon(p.Icon) ?? 'brush'} label={s(p.Label)} layout={(p.Layout as 'Labeled') ?? 'Labeled'} selected={p.State === 'Selected'} onClick={() => c.emit(id(p, 'tool'), 'press')} />,
  'Practice Canvas': (p, c) => <PracticeCanvas timer={p.Timer === false ? null : { time: s(p.Timer, '60:00') }} onUndo={() => c.emit('canvas', 'undo')} onAskBanana={() => c.emit('canvas', 'ask-banana')} onMagicLens={() => c.emit('canvas', 'magic-lens')} />,
};

/* ---------- patterns ---------- */
const PATTERNS: Record<string, Render> = {
  'Section Header': (p, c) => <SectionHeader title={s(p.Title)} actionLabel={p.Action === 'See all' ? 'See all' : undefined} onAction={() => c.emit(s(p.Title), 'see-all')} />,
  'Card Grid': (p, c, node) => <CardGrid title={s(p.Title) || undefined} layout={(p.Layout as 'Grid') ?? 'Grid'} cards={((node as { cards?: Props[] }).cards ?? []).map((k) => ({ title: s(k.Title), stageLabel: s(k.Label) || undefined, meta: s(k.Meta) || undefined, state: (k.State as 'In progress') ?? 'In progress', hue: hue(k.hue ?? k.Hue), progress: k.Progress === undefined ? undefined : n(k.Progress), onClick: () => c.emit(s(k.Title), (k.action as ActionRef | undefined)?.id ?? 'open', (k.action as ActionRef | undefined)?.params) }))} />,
  'Question Block': (p, c, node) => {
    const opts = (node as { options?: Props[] }).options ?? [];
    const sel = opts.findIndex((o) => o.State === 'Selected');
    return <QuestionBlock question={s(p.Question)} layout={(p.Layout as 'List') ?? 'List'} options={opts.map((o) => ({ key: s(o.Key) || undefined, label: s(o.Label), correct: o.Correct === true }))} selected={sel >= 0 ? sel : null} onSelect={(i) => c.emit('question', 'select', i)} />;
  },
  'CTA Zone': (p, c) => <CTAZone tone={(p.Tone as 'Light') ?? 'Light'} primaryLabel={s((p['Primary action'] as Props | undefined)?.Label, 'Continue')} onPrimary={() => c.emit('cta', 'primary')} secondaryLabel={p.Actions === 'Double' ? s((p['Secondary action'] as Props | undefined)?.Label, 'Back') : undefined} onSecondary={() => c.emit('cta', 'secondary')} />,
  'Modal Overlay': (p, c) => <ModalOverlay open type={(p.Type as 'Celebrate') ?? 'Celebrate'} title={s(p.Title)} body={s(p.Body) || undefined} primaryLabel={s(p['Primary label'], 'Continue')} onPrimary={() => c.emit('modal', 'primary')} secondaryLabel={s(p['Secondary label']) || undefined} onSecondary={() => c.emit('modal', 'secondary')} onDismiss={() => c.emit('modal', 'dismiss')} />,
};

function renderNode(node: UINode, ctx: Ctx, key: string): ReactNode {
  if (isStack(node)) {
    const style = { gap: node.gap ? `var(--space-${node.gap.replace('space/', '')})` : undefined, padding: node.padding ? `var(--space-${node.padding.replace('space/', '')})` : undefined };
    return <div key={key} className={`dd-ai-stack dd-ai-stack--${node.stack}`} style={style}>{node.children.map((c, i) => renderNode(c, ctx, `${key}.${i}`))}</div>;
  }
  if (isText(node)) {
    const style = node.style.replace(/^text\//, '').replace('/', '-');
    return <p key={key} className={`dd-text-${style} dd-ai-text`} style={node.color ? { color: `var(--color-${node.color.replace(/\//g, '-')})` } : undefined}>{node.text}</p>;
  }
  if (isPlaceholder(node)) {
    return node.src
      ? <img key={key} className="dd-ai-media" src={node.src} alt={node.alt ?? ''} style={{ height: node.height }} />
      : <div key={key} className="dd-ai-media dd-ai-media--empty" role="img" aria-label={node.alt ?? node.slot} style={{ height: node.height ?? 200 }} />;
  }
  const r = isPattern(node) ? PATTERNS[node.pattern] : isComponent(node) ? COMPONENTS[node.component] : undefined;
  if (!r) return null;
  // A node's declared app action wins over the generic event (screen-rules.json).
  const a = (node as { action?: ActionRef }).action;
  const nodeCtx: Ctx = a ? { emit: (region, _action, value) => ctx.emit(region, a.id, a.params ?? value) } : ctx;
  return <Fragment key={key}>{r((node as { props?: Props }).props ?? {}, nodeCtx, node)}</Fragment>;
}

const fx = (tree: UITree, region: string): Props => tree.fixed?.[region] ?? {};
const lbl = (p: Props | undefined, d: string) => s((p as Props | undefined)?.Label, d);

/** Renders template + slots JSON into the real React templates. Same contract as the Figma plugin path. */
export function UIRenderer({ tree, onAction, unsafe, onValidate, context }: UIRendererProps) {
  const result = lintScreen(tree, context);
  onValidate?.(result);
  const ctx: Ctx = { emit: (region, action, value) => onAction?.({ region, action, value }) };
  if (!result.valid && !unsafe)
    return <T.Status title="Oops, this screen got mixed up" body="Let's try again in a moment." actionLabel="Try again" onAction={() => ctx.emit('renderer', 'retry', result.issues)} />;

  const slot = (name: string) => (tree.slots?.[name] ?? []).map((n2, i) => renderNode(n2, ctx, `${name}.${i}`));
  const overlay = tree.overlay?.length ? <>{tree.overlay.map((n2, i) => renderNode(n2, ctx, `overlay.${i}`))}</> : undefined;
  const top = fx(tree, 'Top Bar');
  const back = () => ctx.emit('top-bar', 'go_back');
  const progress = fx(tree, 'Progress Bar');
  const cta = fx(tree, 'CTA Zone');
  const ctaAct = (k: string, fallback: string) => () => { const a = (cta[k] as { action?: ActionRef } | undefined)?.action; ctx.emit('cta', a?.id ?? fallback, a?.params); };
  const ctaProps = {
    primaryLabel: lbl(cta['Primary action'] as Props, 'Continue'), onPrimary: ctaAct('Primary action', 'primary'),
    secondaryLabel: cta.Actions === 'Double' ? lbl(cta['Secondary action'] as Props, 'Back') : undefined, onSecondary: ctaAct('Secondary action', 'secondary'),
  };

  switch (tree.template) {
    case 'Tab Root':
      return <T.TabRoot title={s(top.Title, 'Home')} activeNav={s(fx(tree, 'Bottom Nav').active, 'Home').toLowerCase()} onNavigate={(v) => ctx.emit('bottom-nav', 'navigate', v)} onCreate={() => ctx.emit('bottom-nav', 'create')} sections={slot('Sections')} overlay={overlay} />;
    case 'Stage Overview': {
      const tag = fx(tree, 'Tag');
      return <T.StageOverview title={s(top.Title, 'Stage 1')} onBack={back} stageName={s(tag.Label, 'Stage')} hue={hue(tag.hue ?? tag.Hue)} done={n(fx(tree, 'Progress').done)} total={n(fx(tree, 'Progress').total, 1)} lessons={slot('Lessons')} />;
    }
    case 'Lesson': {
      const picker = fx(tree, 'Lesson Picker');
      const tabs = fx(tree, 'Tabs');
      const items = (tabs.items as string[] | undefined) ?? ['Tutorial', 'Practice', 'Vocabulary'];
      return <T.Lesson title={s(top.Title, 'Stage 1')} onBack={back} progress={n(progress.Value)} lessonTitle={s(picker.Title, 'Lesson 1')} lessonSubtitle={s(picker.Subtitle) || undefined} tabs={items} selectedTab={Math.max(0, items.indexOf(s(tabs.selected, items[0])))} onTab={(i) => ctx.emit('tabs', 'select', items[i])} instruction={slot('Instruction')} activity={slot('Activity')} cta={ctaProps} overlay={overlay} />;
    }
    case 'Lesson Result': {
      const stats = fx(tree, 'Stats');
      return <T.LessonResult title={s(top.Title, 'Completed works')} onBack={back} heading={s(fx(tree, 'Title').text, 'Great job!')} time={s(stats.time) || undefined} points={stats.points === undefined ? undefined : n(stats.points)} artwork={slot('Artwork')} feedback={slot('Feedback')} onSave={() => ctx.emit('cta', 'save_artwork')} onNext={() => ctx.emit('cta', 'next_lesson')} />;
    }
    case 'Quiz':
      return <T.Quiz title={s(top.Title, 'Quiz')} onBack={back} progress={n(progress.Value)} progressLabel={s(progress.Label, '')} question={slot('Question')} cta={ctaProps} />;
    case 'Onboarding Step - Brand':
    case 'Onboarding Step - Light': {
      const text = fx(tree, 'Title & Body');
      return <T.OnboardingStep tone={tree.template.endsWith('Brand') ? 'Brand' : 'Light'} progress={n(progress.Value)} title={s(text.Title)} body={s(text.Body) || undefined} illustration={slot('Illustration')} cta={ctaProps} onBack={back} onSkip={fx(tree, 'Step bar').skip === false ? undefined : () => ctx.emit('step-bar', 'skip')} />;
    }
    case 'Fullscreen Drawing': {
      const timer = fx(tree, 'Timer');
      return <T.FullscreenDrawing canvas={slot('Canvas')} timer={timer.Time ? { time: s(timer.Time), state: (timer.State as 'Running') ?? 'Running' } : null} onMagicLens={() => ctx.emit('canvas', 'magic-lens')} onCollapse={() => ctx.emit('canvas', 'collapse')} onCamera={() => ctx.emit('canvas', 'camera')} onAskBanana={() => ctx.emit('canvas', 'ask-banana')} onExpandDock={() => ctx.emit('tool-dock', 'expand')} />;
    }
    case 'Chat':
      return <T.Chat title={s(top.Title, 'Banana Chat')} onBack={back} messages={slot('Messages')} composer={{ onSend: (v) => ctx.emit('composer', 'send', v), onVoice: () => ctx.emit('composer', 'voice'), onAttach: () => ctx.emit('composer', 'attach') }} />;
    case 'Settings': {
      const prof = fx(tree, 'Profile');
      return <T.Settings title={s(top.Title, 'Settings')} onBack={back} profile={{ name: s(prof.name, 'Little artist'), level: s(prof.level) || undefined, initials: s(prof.initials) || undefined }} groups={slot('Groups')} />;
    }
    case 'Status - Empty':
    case 'Status - Error': {
      const e = fx(tree, 'Empty State');
      const error = tree.template === 'Status - Error';
      return <T.Status tone={error ? 'On Brand' : 'Light'} topBarTitle={error ? undefined : s(top.Title) || undefined} onBack={back} title={s(e.Title, error ? 'Oh no!' : 'Nothing here yet')} body={s(e.Body) || undefined} actionLabel={e['Show action'] === false ? undefined : s(e['Action label'], error ? 'Go home' : 'Try again')} onAction={() => { const a = (e as { action?: ActionRef }).action; ctx.emit('empty-state', a?.id ?? 'action', a?.params); }} />;
    }
    default:
      return <T.Status title="Unknown screen" />;
  }
}
