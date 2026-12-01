import { IconButton } from '../IconButton/IconButton';
import type { IconName } from '../../icons/Icon';
import { cx, mod } from '../../utils/cx';
import './TopBar.css';

export interface TopBarProps {
  title: string;
  /** Compact = inner screens (back + title); Large title = tab roots. */
  type?: 'Compact' | 'Large title';
  onBack?: () => void;
  showBack?: boolean;
  action?: { icon: IconName; label: string; onClick?: () => void } | null;
  /** On brand-blue screens the back button stays On Brand (black) and text turns white. */
  onBrand?: boolean;
  className?: string;
}

export function TopBar({ title, type = 'Compact', onBack, showBack = true, action = { icon: 'bell', label: 'Notifications' }, onBrand, className }: TopBarProps) {
  const compact = type === 'Compact';
  return (
    <header className={cx('dd-top-bar', `dd-top-bar--${mod(type)}`, onBrand && 'dd-top-bar--on-brand', className)}>
      {compact && showBack && <IconButton icon="arrow-left" label="Go back" variant="Primary" appearance="Inverse" onClick={onBack} />}
      <h1 className={cx('dd-top-bar__title', compact ? 'dd-text-heading-lg' : 'dd-text-display-md')}>{title}</h1>
      {action && <IconButton icon={action.icon} label={action.label} variant="Tertiary" onClick={action.onClick} />}
    </header>
  );
}
