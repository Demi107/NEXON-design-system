import { cx } from '../../utils/cx';
import './Spinner.css';

/** Loading indicator used by Button / IconButton State=Loading. Color follows currentColor (the button fg token). */
export function Spinner({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg className={cx('dd-spinner', className)} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2.5" />
      <path d="M12 3a9 9 0 0 1 8.56 6.22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
