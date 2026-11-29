import type { ReactNode } from 'react';
import { Button } from '../Button/Button';
import { Icon } from '../../icons/Icon';
import { cx, mod } from '../../utils/cx';
import './Dialog.css';

export interface DialogProps {
  type?: 'Celebrate' | 'Confirm';
  title: string;
  body?: string;
  /** Mascot / illustration slot (max 160px). */
  illustration?: ReactNode;
  primaryLabel: string;
  onPrimary?: () => void;
  /** Confirm only: the risky option lives here (kids tap the prominent one). */
  secondaryLabel?: string;
  onSecondary?: () => void;
  className?: string;
}

/** Modal card. Use inside ModalOverlay (scrim). Width 329, radius 2xl. */
export function Dialog({ type = 'Celebrate', title, body, illustration, primaryLabel, onPrimary, secondaryLabel, onSecondary, className }: DialogProps) {
  const celebrate = type === 'Celebrate';
  return (
    <div role="dialog" aria-modal="true" aria-label={title} className={cx('dd-dialog', `dd-dialog--${mod(type)}`, className)}>
      <div className="dd-dialog__art">{illustration ?? <Icon name={celebrate ? 'star' : 'sparkle'} size={48} />}</div>
      <h2 className="dd-text-heading-lg dd-dialog__title">{title}</h2>
      {body && <p className="dd-text-body-md dd-dialog__body">{body}</p>}
      <div className="dd-dialog__actions">
        {!celebrate && secondaryLabel && <Button variant="Secondary" label={secondaryLabel} onClick={onSecondary} fullWidth />}
        <Button variant="Primary" label={primaryLabel} onClick={onPrimary} fullWidth />
      </div>
    </div>
  );
}
