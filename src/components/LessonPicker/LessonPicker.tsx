import { useState } from 'react';
import { Icon } from '../../icons/Icon';
import { cx, mod } from '../../utils/cx';
import './LessonPicker.css';

export interface MenuItemProps {
  label: string;
  subtitle?: string;
  state?: 'Default' | 'Selected' | 'Locked';
  onClick?: () => void;
}

/** One option inside a dropdown menu. Locked items are not selectable. */
export function MenuItem({ label, subtitle, state = 'Default', onClick }: MenuItemProps) {
  return (
    <button type="button" role="menuitemradio" aria-checked={state === 'Selected'} disabled={state === 'Locked'} onClick={onClick}
      className={cx('dd-reset-btn dd-focus dd-menu-item', `dd-menu-item--${mod(state)}`)}>
      <span className="dd-menu-item__text">
        <span className="dd-text-label-md">{label}</span>
        {subtitle && <span className="dd-text-body-sm dd-menu-item__sub">{subtitle}</span>}
      </span>
      {state === 'Selected' && <Icon name="check" />}
      {state === 'Locked' && <Icon name="lock" label="Locked" />}
    </button>
  );
}

export interface LessonOption { id: string; title: string; subtitle?: string; locked?: boolean }
export interface LessonPickerProps {
  title: string;
  subtitle?: string;
  lessons?: LessonOption[];
  currentId?: string;
  onSelect?: (id: string) => void;
  defaultOpen?: boolean;
  className?: string;
}

/** Lesson header that doubles as a dropdown. Menu overlays content (no layout push). */
export function LessonPicker({ title, subtitle, lessons = [], currentId, onSelect, defaultOpen = false, className }: LessonPickerProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={cx('dd-lesson-picker', className)}>
      <button type="button" aria-expanded={open} aria-haspopup="menu" onClick={() => setOpen(!open)} className="dd-reset-btn dd-focus dd-lesson-picker__trigger">
        <span className="dd-lesson-picker__text">
          <span className="dd-text-heading-lg dd-lesson-picker__title">{title}</span>
          {subtitle && <span className="dd-text-body-lg dd-lesson-picker__sub">{subtitle}</span>}
        </span>
        <span className="dd-lesson-picker__chevron"><Icon name={open ? 'chevron-up' : 'chevron-down'} /></span>
      </button>
      {open && lessons.length > 0 && (
        <div role="menu" className="dd-lesson-picker__menu">
          {lessons.map((l) => (
            <MenuItem key={l.id} label={l.title} subtitle={l.subtitle} state={l.locked ? 'Locked' : l.id === currentId ? 'Selected' : 'Default'} onClick={() => { onSelect?.(l.id); setOpen(false); }} />
          ))}
        </div>
      )}
    </div>
  );
}
