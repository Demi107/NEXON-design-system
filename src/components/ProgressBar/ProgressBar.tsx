import { cx } from '../../utils/cx';
import './ProgressBar.css';

export interface ProgressBarProps {
  /** 0-100. Figma exposes 0/25/50/75/100; code accepts any value. */
  value: number;
  /** M = 12px track + label row; S = 8px track only. */
  size?: 'M' | 'S';
  label?: string;
  /** Text on the right of the label row. Defaults to "<value>%". */
  valueText?: string;
  className?: string;
}

export function ProgressBar({ value, size = 'M', label, valueText, className }: ProgressBarProps) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className={cx('dd-progress', `dd-progress--${size}`, className)}>
      {size === 'M' && (
        <div className="dd-progress__header dd-text-label-md">
          <span>{label}</span>
          <span className="dd-progress__value">{valueText ?? `${Math.round(v)}%`}</span>
        </div>
      )}
      <div className="dd-progress__track" role="progressbar" aria-valuenow={Math.round(v)} aria-valuemin={0} aria-valuemax={100} aria-label={label ?? 'Progress'}>
        <div className="dd-progress__fill" style={{ width: `${v}%` }} />
      </div>
    </div>
  );
}
