import type { ReactNode } from 'react';
import { Icon } from '../../icons/Icon';
import { Button } from '../Button/Button';
import { cx, mod } from '../../utils/cx';
import './EmptyState.css';

export interface EmptyStateProps {
  /** Light inside normal screens; On Brand for full brand-blue error screens (button turns black). */
  tone?: 'Light' | 'On Brand';
  title: string;
  body?: string;
  illustration?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
}

/** Friendly empty / error state. Never blame the kid; no error codes. */
export function EmptyState({ tone = 'Light', title, body, illustration, actionLabel, onAction }: EmptyStateProps) {
  const onBrand = tone === 'On Brand';
  return (
    <div className={cx('dd-empty', `dd-empty--${mod(tone)}`)}>
      <div className="dd-empty__art">{illustration ?? <Icon name="search" size={56} />}</div>
      <h2 className="dd-text-heading-lg dd-empty__title">{title}</h2>
      {body && <p className="dd-text-body-md dd-empty__body">{body}</p>}
      {actionLabel && <Button appearance={onBrand ? 'Inverse' : 'Default'} label={actionLabel} onClick={onAction} fullWidth />}
    </div>
  );
}
