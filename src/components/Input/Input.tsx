import { useId, type InputHTMLAttributes } from 'react';
import { Icon, type IconName } from '../../icons/Icon';
import { cx } from '../../utils/cx';
import './Input.css';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Always-visible label (never use the placeholder as label). */
  label: string;
  helper?: string;
  /** Shows the Error state: 2px red border + this message. */
  error?: string;
  trailingIcon?: IconName;
  onTrailingIconClick?: () => void;
  trailingIconLabel?: string;
}

/** Single-line text field. States: Default, Filled, Focus (CSS), Error, Disabled. */
export function Input({ label, helper, error, trailingIcon, onTrailingIconClick, trailingIconLabel, id, className, disabled, ...rest }: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const msgId = `${inputId}-msg`;
  const msg = error ?? helper;
  return (
    <div className={cx('dd-input', error && 'dd-input--error', disabled && 'dd-input--disabled', className)}>
      <label htmlFor={inputId} className="dd-text-label-md dd-input__label">{label}</label>
      <div className="dd-input__field">
        <input id={inputId} className="dd-text-body-md dd-input__control" disabled={disabled} aria-invalid={!!error} aria-describedby={msg ? msgId : undefined} {...rest} />
        {trailingIcon && (
          <button type="button" className="dd-reset-btn dd-focus dd-input__trailing" onClick={onTrailingIconClick} aria-label={trailingIconLabel ?? trailingIcon} disabled={disabled}>
            <Icon name={trailingIcon} />
          </button>
        )}
      </div>
      {msg && <p id={msgId} className="dd-text-body-sm dd-input__msg">{msg}</p>}
    </div>
  );
}
