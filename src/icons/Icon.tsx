import { iconPaths, type IconName } from './paths';
import type { ColorToken } from '../tokens/tokens';

export type { IconName };

export interface IconProps {
  /** Icon name - mirrors Figma `Icon/<name>`. */
  name: IconName;
  /** 16 | 20 | 24 | 32 | 48 (24 = default grid). */
  size?: number;
  /** Semantic color token; defaults to currentColor so the parent text color wins. */
  color?: ColorToken;
  /** Accessible label. Omit for decorative icons (aria-hidden). */
  label?: string;
  className?: string;
}

/** Stroke icon (24px grid, 2px round stroke). Color follows `currentColor` unless a token is given. */
export function Icon({ name, size = 24, color, label, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color ? `var(--color-${color.replace(/\//g, '-')})` : 'currentColor'}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      dangerouslySetInnerHTML={{ __html: iconPaths[name] }}
    />
  );
}
