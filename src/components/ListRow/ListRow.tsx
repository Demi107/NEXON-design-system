import { Icon, type IconName } from '../../icons/Icon';
import { Toggle } from '../Toggle/Toggle';
import { cx } from '../../utils/cx';
import './ListRow.css';

export interface ListRowProps {
  label: string;
  leadingIcon?: IconName;
  /** Chevron = navigates; Toggle = instant setting; None = info / destructive. */
  trailing?: 'Chevron' | 'Toggle' | 'None';
  checked?: boolean;
  onToggle?: (next: boolean) => void;
  onClick?: () => void;
  className?: string;
}

/** 56px settings row - the whole row is the tap target. */
export function ListRow({ label, leadingIcon, trailing = 'Chevron', checked = false, onToggle, onClick, className }: ListRowProps) {
  const isToggle = trailing === 'Toggle';
  return (
    <div
      role={isToggle ? undefined : 'button'}
      tabIndex={isToggle ? undefined : 0}
      onClick={isToggle ? () => onToggle?.(!checked) : onClick}
      onKeyDown={(e) => { if (!isToggle && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onClick?.(); } }}
      className={cx('dd-focus dd-list-row', className)}
    >
      {leadingIcon && <Icon name={leadingIcon} />}
      <span className="dd-text-label-md dd-list-row__label">{label}</span>
      {trailing === 'Chevron' && <Icon name="chevron-right" color="text/tertiary" />}
      {isToggle && <Toggle checked={checked} onChange={onToggle} label={label} />}
    </div>
  );
}
