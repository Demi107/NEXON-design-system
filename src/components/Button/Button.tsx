import type { ButtonHTMLAttributes } from 'react';
import { Icon, type IconName } from '../../icons/Icon';
import { cx, mod } from '../../utils/cx';
import './Button.css';

export type ButtonVariant = 'Primary' | 'On Brand' | 'Secondary' | 'Ghost';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Primary = brand blue main CTA on light screens. On Brand = black, ONLY on bg/brand. */
  variant?: ButtonVariant;
  /** L = 56 (kid-facing), M = 48 (parent/settings). */
  size?: 'L' | 'M';
  label: string;
  leadingIcon?: IconName;
  trailingIcon?: IconName;
  /** Stretch to the parent width (CTA Zone, forms). */
  fullWidth?: boolean;
}

/** The only button component. One main CTA (Primary / On Brand) per layer. */
export function Button({ variant = 'Primary', size = 'L', label, leadingIcon, trailingIcon, fullWidth, className, type = 'button', ...rest }: ButtonProps) {
  return (
    <button type={type} className={cx('dd-reset-btn dd-focus dd-button', `dd-button--${mod(variant)}`, `dd-button--${size}`, fullWidth && 'dd-button--full', className)} {...rest}>
      {leadingIcon && <Icon name={leadingIcon} />}
      <span className={size === 'L' ? 'dd-text-label-lg' : 'dd-text-label-md'}>{label}</span>
      {trailingIcon && <Icon name={trailingIcon} />}
    </button>
  );
}
