import { Icon } from '../../icons/Icon';
import type { Hue } from '../LessonCard/LessonCard';
import { cx } from '../../utils/cx';
import './Avatar.css';

const SIZES = { S: 32, M: 40, L: 64, XL: 96 } as const;

export interface AvatarProps {
  /** Kid's own drawing or mascot image. Never a real photo of a child. */
  src?: string;
  initials?: string;
  size?: keyof typeof SIZES;
  hue?: Hue;
  online?: boolean;
  alt?: string;
}

export function Avatar({ src, initials, size = 'M', hue = 'lime', online, alt = '' }: AvatarProps) {
  const px = SIZES[size];
  const text = px >= 64 ? 'dd-text-heading-lg' : px >= 40 ? 'dd-text-label-md' : 'dd-text-label-sm';
  return (
    <span className={cx('dd-avatar', `dd-hue-${hue}`)} style={{ width: px, height: px }}>
      {src ? <img src={src} alt={alt} /> : initials ? <span className={text}>{initials}</span> : <Icon name="user" size={Math.round(px / 2)} />}
      {online && <span className="dd-avatar__status" style={{ width: Math.max(10, px / 4), height: Math.max(10, px / 4) }} role="img" aria-label="online" />}
    </span>
  );
}
