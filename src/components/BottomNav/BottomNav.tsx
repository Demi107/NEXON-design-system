import { Icon, type IconName } from '../../icons/Icon';
import { IconButton } from '../IconButton/IconButton';
import { cx } from '../../utils/cx';
import './BottomNav.css';

export interface NavItem { id: string; label: string; icon: IconName }

export const defaultNavItems: NavItem[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'lessons', label: 'Lessons', icon: 'book' },
  { id: 'gallery', label: 'Gallery', icon: 'gallery' },
  { id: 'me', label: 'Me', icon: 'user' },
];

export interface BottomNavProps {
  active: string;
  items?: NavItem[];
  onNavigate?: (id: string) => void;
  onCreate?: () => void;
  className?: string;
}

/** Floating dark bar for tab roots only: 4 labelled items + center Create FAB (Primary, brush). */
export function BottomNav({ active, items = defaultNavItems, onNavigate, onCreate, className }: BottomNavProps) {
  const half = Math.ceil(items.length / 2);
  const render = (it: NavItem) => (
    <button key={it.id} type="button" aria-current={it.id === active ? 'page' : undefined} onClick={() => onNavigate?.(it.id)}
      className={cx('dd-reset-btn dd-focus dd-nav-item', it.id === active && 'dd-nav-item--active')}>
      <Icon name={it.icon} />
      <span className="dd-text-label-sm">{it.label}</span>
      <span className="dd-nav-item__dot" />
    </button>
  );
  return (
    <nav className={cx('dd-bottom-nav', className)} aria-label="Main">
      {items.slice(0, half).map(render)}
      <IconButton icon="brush" label="Create" variant="Primary" size="L" onClick={onCreate} />
      {items.slice(half).map(render)}
    </nav>
  );
}
