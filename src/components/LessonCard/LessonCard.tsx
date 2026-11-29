import type { ReactNode } from 'react';
import { Icon } from '../../icons/Icon';
import { Tag } from '../Tag/Tag';
import { ProgressBar } from '../ProgressBar/ProgressBar';
import { cx, mod } from '../../utils/cx';
import './LessonCard.css';

export type Hue = 'violet' | 'pink' | 'lime' | 'sky' | 'peach' | 'cream';
/** Category hue rotation - assign in this order, loop after 6. */
export const HUE_ROTATION: Hue[] = ['violet', 'pink', 'lime', 'sky', 'peach', 'cream'];

export interface LessonCardProps {
  title: string;
  meta?: string;
  state?: 'In progress' | 'Locked' | 'Completed';
  layout?: 'Vertical' | 'Horizontal';
  /** ONE hue per stage/category (card bg, artwork, title). */
  hue?: Hue;
  /** Stage label shown in the In-progress tag. */
  stageLabel?: string;
  progress?: number;
  /** Lesson image; falls back to an icon on the accent artwork. */
  artwork?: ReactNode;
  onClick?: () => void;
  className?: string;
}

export function LessonCard({ title, meta, state = 'In progress', layout = 'Vertical', hue = 'violet', stageLabel = 'Stage 1', progress, artwork, onClick, className }: LessonCardProps) {
  const locked = state === 'Locked';
  const tag = state === 'Completed' ? <Tag size="S" tone="Success" label="Done" /> : locked ? <Tag size="S" tone="Neutral" label="Locked" /> : <Tag size="S" tone="Brand" label={stageLabel} />;
  const value = progress ?? (state === 'Completed' ? 100 : locked ? 0 : 50);
  return (
    <button type="button" disabled={locked} aria-disabled={locked} onClick={onClick}
      className={cx('dd-reset-btn dd-focus dd-lesson-card', `dd-lesson-card--${mod(layout)}`, `dd-hue-${hue}`, locked && 'dd-lesson-card--locked', className)}>
      <span className="dd-lesson-card__art">{artwork ?? <Icon name={locked ? 'lock' : 'brush'} size={32} />}</span>
      <span className="dd-lesson-card__body">
        {tag}
        <span className="dd-text-heading-md dd-lesson-card__title">{title}</span>
        {meta && <span className="dd-text-body-sm dd-lesson-card__meta">{meta}</span>}
        <ProgressBar size="S" value={value} label={`${title} progress`} />
      </span>
    </button>
  );
}
