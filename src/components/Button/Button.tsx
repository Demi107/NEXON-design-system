import type { ButtonHTMLAttributes } from 'react';
import { Icon, type IconName } from '../../icons/Icon';
import { Logo, type SocialProvider } from '../../icons/logos';
import { cx, mod } from '../../utils/cx';
import { Spinner } from '../Spinner/Spinner';
import './Button.css';

/** Figma `Type`. (`type` is the HTML button attribute, so React uses `variant`.) */
export type ButtonVariant = 'Primary' | 'Secondary' | 'Tertiary' | 'Social';
/** Figma `Appearance`. Default on light backgrounds, Inverse ONLY on bg/brand. */
export type ButtonAppearance = 'Default' | 'Inverse';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Primary = the one main CTA. Secondary = outline alternative. Tertiary = low emphasis (Skip, See all). Social = Sign in with Apple/Google (parent Auth Form only). */
  variant?: ButtonVariant;
  /** Default on light backgrounds; Inverse only on bg/brand (Primary turns black, Secondary white, Tertiary white text). Social has Default only. */
  appearance?: ButtonAppearance;
  /** L = 56 (kid-facing), M = 48 (parent/settings). */
  size?: 'L' | 'M';
  label: string;
  /** Figma Icon = left. Max one icon per button. */
  leadingIcon?: IconName;
  /** Figma Icon = right. Max one icon per button. */
  trailingIcon?: IconName;
  /** Required when variant = Social. */
  provider?: SocialProvider;
  /** Figma State = Loading: spinner, keeps the width, blocks taps. */
  loading?: boolean;
  /** Stretch to the parent width (CTA Zone, forms). */
  fullWidth?: boolean;
}

/** Text button. Icon-only actions use IconButton; canvas tools use ToolButton. */
export function Button({ variant = 'Primary', appearance = 'Default', size = 'L', label, leadingIcon, trailingIcon, provider, loading, fullWidth, disabled, className, type = 'button', onClick, ...rest }: ButtonProps) {
  const app = variant === 'Social' ? 'Default' : appearance;
  return (
    <button
      type={type}
      disabled={disabled}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      aria-label={loading ? label : undefined /* content is visually hidden while loading */}
      onClick={loading ? undefined : onClick}
      className={cx('dd-reset-btn dd-focus dd-button', `dd-button--${mod(variant)}`, app === 'Inverse' && 'dd-button--inverse', `dd-button--${size}`, fullWidth && 'dd-button--full', loading && 'dd-button--loading', className)}
      {...rest}
    >
      <span className="dd-button__content">
        {variant === 'Social' && provider ? <Logo provider={provider} /> : leadingIcon && <Icon name={leadingIcon} />}
        <span className={size === 'L' ? 'dd-text-label-lg' : 'dd-text-label-md'}>{label}</span>
        {variant !== 'Social' && trailingIcon && <Icon name={trailingIcon} />}
      </span>
      {loading && <Spinner className="dd-button__spinner" />}
    </button>
  );
}
