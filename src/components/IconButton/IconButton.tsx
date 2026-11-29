import type { ButtonHTMLAttributes } from 'react';
import { Icon, type IconName } from '../../icons/Icon';
import { cx, mod } from '../../utils/cx';
import './IconButton.css';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: IconName;
  /** Accessible name - an action verb, e.g. "Go back". Required. */
  label: string;
  /** Primary = blue (FAB/main icon action). On Brand = black (back button, actions on bg/brand). */
  variant?: 'Primary' | 'On Brand' | 'Secondary' | 'Ghost';
  /** L = 56, M = 48. Never smaller. */
  size?: 'L' | 'M';
}

export function IconButton({ icon, label, variant = 'On Brand', size = 'M', className, type = 'button', ...rest }: IconButtonProps) {
  return (
    <button type={type} aria-label={label} title={label} className={cx('dd-reset-btn dd-focus dd-icon-button', `dd-icon-button--${mod(variant)}`, `dd-icon-button--${size}`, className)} {...rest}>
      <Icon name={icon} />
    </button>
  );
}
