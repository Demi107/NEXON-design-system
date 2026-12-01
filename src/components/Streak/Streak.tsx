import { Icon } from '../../icons/Icon';
import { Tag } from '../Tag/Tag';
import { ProgressBar } from '../ProgressBar/ProgressBar';
import { IconButton } from '../IconButton/IconButton';
import type { Hue } from '../LessonCard/LessonCard';
import { cx, mod } from '../../utils/cx';
import './Streak.css';

export interface DayPillProps { weekday: string; date: string; state?: 'Upcoming' | 'Done' | 'Today' | 'Missed' }
/** One day of the week strip. Done adds a star; Today a brand label (never color alone). */
export function DayPill({ weekday, date, state = 'Upcoming' }: DayPillProps) {
  return (
    <div className={cx('dd-day', `dd-day--${mod(state)}`)} aria-label={`${weekday} ${date}: ${state}`}>
      <span className="dd-text-label-sm dd-day__weekday">{weekday}</span>
      <span className="dd-text-label-md dd-day__date">{date}</span>
      <span className="dd-day__mark">{state === 'Done' && <Icon name="star" size={16} />}</span>
    </div>
  );
}

export interface StreakCardProps {
  title: string;
  value: string;
  progress: number;
  body?: string;
  timeLeft?: string;
  points?: number;
  /** Today = sky, Practice = pink, Vocabulary = lime. */
  hue?: Hue;
  onGo?: () => void;
}
export function StreakCard({ title, value, progress, body, timeLeft, points, hue = 'sky', onGo }: StreakCardProps) {
  return (
    <section className={cx('dd-streak', `dd-hue-${hue}`)}>
      <div className="dd-streak__header">
        <h3 className="dd-text-heading-lg dd-streak__title">{title}</h3>
        <span className="dd-text-heading-lg dd-streak__value">{value}</span>
      </div>
      <ProgressBar size="S" value={progress} label={`${title} progress`} />
      {body && <p className="dd-text-body-md dd-streak__body">{body}</p>}
      <div className="dd-streak__footer">
        {timeLeft && <Tag tone="Violet" label={timeLeft} />}
        {points !== undefined && <Tag tone="Warning" label={String(points)} leadingIcon="star" />}
        <span className="dd-streak__spacer" />
        {onGo && <IconButton icon="arrow-right" label={`Open ${title}`} variant="Primary" appearance="Inverse" onClick={onGo} />}
      </div>
    </section>
  );
}
