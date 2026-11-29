import type { ButtonHTMLAttributes } from 'react';
import { Icon } from '../../icons/Icon';
import { cx, mod } from '../../utils/cx';
import './AnswerOption.css';

export type AnswerState = 'Default' | 'Selected' | 'Correct' | 'Incorrect' | 'Disabled';

export interface AnswerOptionProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  label: string;
  /** A-D or emoji. Pass null to hide. */
  answerKey?: string | null;
  state?: AnswerState;
}

/** Quiz answer row. Flow: Default → Selected → Correct/Incorrect, others Disabled. */
export function AnswerOption({ label, answerKey = 'A', state = 'Default', className, type = 'button', ...rest }: AnswerOptionProps) {
  const result = state === 'Correct' ? 'check' : state === 'Incorrect' ? 'close' : null;
  return (
    <button
      type={type}
      aria-pressed={state === 'Selected'}
      disabled={state === 'Disabled' || rest.disabled}
      className={cx('dd-reset-btn dd-focus dd-answer', `dd-answer--${mod(state)}`, className)}
      {...rest}
    >
      {answerKey && <span className="dd-text-label-md dd-answer__key">{answerKey}</span>}
      <span className="dd-text-label-lg dd-answer__label">{label}</span>
      {result && <Icon name={result} label={state} />}
    </button>
  );
}
