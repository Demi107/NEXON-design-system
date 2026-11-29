import type { ButtonHTMLAttributes } from 'react';
import { Icon, type IconName } from '../../icons/Icon';
import { cx } from '../../utils/cx';
import './Chip.css';

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  label: string;
  selected?: boolean;
  /** L = 56 (kid-facing), M = 48. */
  size?: 'L' | 'M';
  leadingIcon?: IconName;
}

/** Selectable pill (topics, emotions, filters). Selected = pink + check (never color alone). */
export function Chip({ label, selected = false, size = 'L', leadingIcon, className, type = 'button', ...rest }: ChipProps) {
  return (
    <button type={type} aria-pressed={selected} className={cx('dd-reset-btn dd-focus dd-chip', `dd-chip--${size}`, selected && 'dd-chip--selected', className)} {...rest}>
      {leadingIcon && <Icon name={leadingIcon} />}
      <span className={size === 'L' ? 'dd-text-label-lg' : 'dd-text-label-md'}>{label}</span>
      {selected && <Icon name="check" size={20} />}
    </button>
  );
}
