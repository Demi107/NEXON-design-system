import { useState, type ReactNode } from 'react';
import { Button } from '../components/Button/Button';
import { AnswerOption, type AnswerState } from '../components/AnswerOption/AnswerOption';
import { LessonCard, type LessonCardProps, HUE_ROTATION } from '../components/LessonCard/LessonCard';
import { Input } from '../components/Input/Input';
import { IconButton } from '../components/IconButton/IconButton';
import { Dialog, type DialogProps } from '../components/Dialog/Dialog';
import { Icon } from '../icons/Icon';
import { cx, mod } from '../utils/cx';
import './Patterns.css';

/* ---------- CTA Zone ---------- */
export interface CTAZoneProps {
  primaryLabel: string;
  onPrimary?: () => void;
  primaryDisabled?: boolean;
  /** Double = Secondary (left) + main (right), equal widths. */
  secondaryLabel?: string;
  onSecondary?: () => void;
  /** Light = Primary blue on canvas; On Brand = Primary Inverse (black) + Secondary Inverse (white) on bg/brand. */
  tone?: 'Light' | 'On Brand';
  /** State=Loading on the main CTA (e.g. submitting a drawing). */
  primaryLoading?: boolean;
}
/** Pinned bottom action area - exactly one per non-tab-root screen. */
export function CTAZone({ primaryLabel, onPrimary, primaryDisabled, primaryLoading, secondaryLabel, onSecondary, tone = 'Light' }: CTAZoneProps) {
  const appearance = tone === 'On Brand' ? 'Inverse' : 'Default';
  return (
    <div className={cx('dd-cta-zone', `dd-cta-zone--${mod(tone)}`)}>
      {secondaryLabel && <Button variant="Secondary" appearance={appearance} label={secondaryLabel} onClick={onSecondary} fullWidth />}
      <Button variant="Primary" appearance={appearance} label={primaryLabel} onClick={onPrimary} disabled={primaryDisabled} loading={primaryLoading} fullWidth />
    </div>
  );
}

/* ---------- Section Header ---------- */
export interface SectionHeaderProps { title: string; actionLabel?: string; onAction?: () => void }
export function SectionHeader({ title, actionLabel, onAction }: SectionHeaderProps) {
  return (
    <div className="dd-section-header">
      <h2 className="dd-text-heading-md">{title}</h2>
      {actionLabel && <Button variant="Tertiary" size="M" label={actionLabel} onClick={onAction} />}
    </div>
  );
}

/* ---------- Question Block ---------- */
export interface QuestionOption { key?: string; label: string; correct?: boolean }
export interface QuestionBlockProps {
  question?: string;
  artwork?: ReactNode;
  options: QuestionOption[];
  /** List = 2-4 answers; Grid = exactly 4 very short answers (2x2). */
  layout?: 'List' | 'Grid';
  /** Controlled selection (index). */
  selected?: number | null;
  onSelect?: (i: number) => void;
  /** After "Check": show Correct/Incorrect, others Disabled. */
  revealed?: boolean;
}
export function QuestionBlock({ question, artwork, options, layout = 'List', selected = null, onSelect, revealed = false }: QuestionBlockProps) {
  const stateOf = (i: number): AnswerState => {
    if (!revealed) return i === selected ? 'Selected' : 'Default';
    if (options[i].correct) return 'Correct';
    if (i === selected) return 'Incorrect';
    return 'Disabled';
  };
  return (
    <div className="dd-question">
      {question && <p className="dd-text-body-lg dd-question__text">{question}</p>}
      {artwork !== null && <div className="dd-question__art">{artwork ?? <Icon name="gallery" size={48} />}</div>}
      <div className={cx('dd-question__options', `dd-question__options--${mod(layout)}`)}>
        {options.map((o, i) => (
          <AnswerOption key={i} answerKey={o.key ?? String.fromCharCode(65 + i)} label={o.label} state={stateOf(i)} onClick={() => !revealed && onSelect?.(i)} />
        ))}
      </div>
    </div>
  );
}

/* ---------- Card Grid ---------- */
export interface CardGridProps {
  title?: string;
  actionLabel?: string;
  onAction?: () => void;
  cards: Omit<LessonCardProps, 'layout'>[];
  layout?: 'Grid' | 'List';
  /** Apply the hue rotation automatically when cards have no hue. */
  rotateHues?: boolean;
}
export function CardGrid({ title, actionLabel, onAction, cards, layout = 'Grid', rotateHues = true }: CardGridProps) {
  return (
    <section className="dd-card-grid">
      {title && <SectionHeader title={title} actionLabel={actionLabel} onAction={onAction} />}
      <div className={cx('dd-card-grid__cards', `dd-card-grid__cards--${mod(layout)}`)}>
        {cards.map((c, i) => (
          <LessonCard key={i} {...c} hue={c.hue ?? (rotateHues ? HUE_ROTATION[i % HUE_ROTATION.length] : 'violet')} layout={layout === 'Grid' ? 'Vertical' : 'Horizontal'} />
        ))}
      </div>
    </section>
  );
}

/* ---------- Auth Form ---------- */
export interface AuthFormProps {
  type?: 'Sign up' | 'Sign in';
  onSubmit?: (values: Record<string, string>) => void;
  onSwitch?: () => void;
  onForgot?: () => void;
  onApple?: () => void;
  onGoogle?: () => void;
  errors?: Partial<Record<'name' | 'email' | 'password', string>>;
}
/** Parent-facing. Never ask a child's email or age. */
export function AuthForm({ type = 'Sign up', onSubmit, onSwitch, onForgot, onApple, onGoogle, errors = {} }: AuthFormProps) {
  const up = type === 'Sign up';
  const [v, setV] = useState({ name: '', email: '', password: '' });
  const [show, setShow] = useState(false);
  return (
    <form className="dd-auth" onSubmit={(e) => { e.preventDefault(); onSubmit?.(v); }}>
      <div className="dd-auth__fields">
        {up && <Input label="What is the little artist’s name?" placeholder="Your child’s name" value={v.name} error={errors.name} onChange={(e) => setV({ ...v, name: e.target.value })} />}
        <Input label="Parent’s email" type="email" placeholder="name@email.com" value={v.email} error={errors.email} onChange={(e) => setV({ ...v, email: e.target.value })} />
        <Input label="Password" type={show ? 'text' : 'password'} placeholder={up ? 'At least 8 characters' : 'Your password'} value={v.password} error={errors.password}
          trailingIcon={show ? 'eye' : 'eye-off'} trailingIconLabel={show ? 'Hide password' : 'Show password'} onTrailingIconClick={() => setShow(!show)} onChange={(e) => setV({ ...v, password: e.target.value })} />
        {!up && <div className="dd-auth__forgot"><Button variant="Tertiary" size="M" label="Forgot password?" onClick={onForgot} /></div>}
      </div>
      <Button type="submit" label={up ? 'Sign up' : 'Sign in'} fullWidth />
      <div className="dd-auth__sso">
        <span className="dd-text-body-sm">Or continue with</span>
        <Button variant="Social" provider="apple" size="M" label="Continue with Apple" fullWidth onClick={onApple} />
        <Button variant="Social" provider="google" size="M" label="Continue with Google" fullWidth onClick={onGoogle} />
      </div>
      <Button variant="Tertiary" size="M" label={up ? 'Already have an account? Sign in' : 'New here? Sign up'} onClick={onSwitch} />
    </form>
  );
}

/* ---------- Chat Composer ---------- */
export interface ChatComposerProps { onSend?: (text: string) => void; onVoice?: () => void; onAttach?: () => void; placeholder?: string }
/** Voice-first: empty shows Voice (mic), typing shows Send. Replaces CTA Zone on chat screens. */
export function ChatComposer({ onSend, onVoice, onAttach, placeholder = 'Ask Banana anything…' }: ChatComposerProps) {
  const [text, setText] = useState('');
  const typing = text.trim().length > 0;
  return (
    <form className="dd-composer" onSubmit={(e) => { e.preventDefault(); if (typing) { onSend?.(text.trim()); setText(''); } }}>
      <IconButton icon="plus" label="Attach a drawing" variant="Tertiary" onClick={onAttach} />
      <input className="dd-text-body-md dd-composer__input" value={text} placeholder={placeholder} aria-label={placeholder} onChange={(e) => setText(e.target.value)} />
      {typing ? <IconButton type="submit" icon="arrow-right" label="Send" variant="Primary" /> : <IconButton icon="mic" label="Talk to Banana" variant="Primary" onClick={onVoice} />}
    </form>
  );
}

/* ---------- Modal Overlay ---------- */
export interface ModalOverlayProps extends DialogProps { open: boolean; onDismiss?: () => void }
/** Scrim (bg/overlay 50%) + centered Dialog. Tap-outside dismisses only Celebrate. */
export function ModalOverlay({ open, onDismiss, ...dialog }: ModalOverlayProps) {
  if (!open) return null;
  return (
    <div className="dd-modal" onClick={() => dialog.type !== 'Confirm' && onDismiss?.()}>
      <div className="dd-modal__scrim" />
      <div className="dd-modal__center" onClick={(e) => e.stopPropagation()}><Dialog {...dialog} /></div>
    </div>
  );
}
