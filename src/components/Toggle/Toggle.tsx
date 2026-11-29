import { cx } from '../../utils/cx';
import './Toggle.css';

export interface ToggleProps {
  checked: boolean;
  onChange?: (next: boolean) => void;
  disabled?: boolean;
  /** Accessible name when not inside a labelled List Row. */
  label?: string;
}

/** On/off switch. Lives inside a List Row - the row (56px) is the tap target. */
export function Toggle({ checked, onChange, disabled, label }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={cx('dd-reset-btn dd-focus dd-toggle', checked && 'dd-toggle--on')}
    >
      <span className="dd-toggle__thumb" />
    </button>
  );
}
