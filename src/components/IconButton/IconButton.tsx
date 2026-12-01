import type { ButtonHTMLAttributes } from 'react';
import { Icon, type IconName } from '../../icons/Icon';
import { cx, mod } from '../../utils/cx';
import { Spinner } from '../Spinner/Spinner';
import './IconButton.css';

/** Figma `Type`. Same emphasis names as Button, plus Overlay for photos/artwork. */
export type IconButtonVariant = 'Primary' | 'Secondary' | 'Tertiary' | 'Overlay';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: IconName;
  /** Accessible name - an action verb, e.g. "Go back". Required. */
  label: string;
  /** Primary = main icon action (Create FAB). Secondary = outline. Tertiary = soft, low emphasis (share, more, close). Overlay = on photos/artwork (download, expand). */
  variant?: IconButtonVariant;
  /** Inverse = black Primary / white Secondary / white-icon Tertiary. On bg/brand, and Primary Inverse is also the brand back/next button on light screens. Overlay has Default only. */
  appearance?: 'Default' | 'Inverse';
  /** L = 56, M = 48. Never smaller (Overlay draws a 32/40 plate inside the same tap area). */
  size?: 'L' | 'M';
  /** Figma State = Loading. */
  loading?: boolean;
}

export function IconButton({ icon, label, variant = 'Primary', appearance = 'Inverse', size = 'M', loading, className, type = 'button', onClick, ...rest }: IconButtonProps) {
  const app = variant === 'Overlay' ? 'Default' : appearance;
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      onClick={loading ? undefined : onClick}
      className={cx('dd-reset-btn dd-focus dd-icon-button', `dd-icon-button--${mod(variant)}`, app === 'Inverse' && 'dd-icon-button--inverse', `dd-icon-button--${size}`, loading && 'dd-icon-button--loading', className)}
      {...rest}
    >
      <span className="dd-icon-button__plate">
        {loading ? <Spinner size={variant === 'Overlay' ? 20 : 24} /> : <Icon name={icon} size={variant === 'Overlay' && size === 'M' ? 20 : 24} />}
      </span>
    </button>
  );
}
