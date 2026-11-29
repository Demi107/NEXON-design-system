import { Icon, type IconName } from '../../icons/Icon';
import { cx, mod } from '../../utils/cx';
import './Tag.css';

export type TagTone = 'Neutral' | 'Brand' | 'Violet' | 'Pink' | 'Lime' | 'Sky' | 'Peach' | 'Success' | 'Warning' | 'Error' | 'Inverse';

export interface TagProps {
  label: string;
  /** Pick by meaning: Success=done, Warning=streak/points, accent hues=category (match the card hue). */
  tone?: TagTone;
  size?: 'M' | 'S';
  leadingIcon?: IconName;
  className?: string;
}

/** Non-interactive label. Max 2 per card, 14px text. */
export function Tag({ label, tone = 'Neutral', size = 'M', leadingIcon, className }: TagProps) {
  return (
    <span className={cx('dd-tag', `dd-tag--${mod(tone)}`, `dd-tag--${size}`, 'dd-text-label-sm', className)}>
      {leadingIcon && <Icon name={leadingIcon} size={16} />}
      {label}
    </span>
  );
}
