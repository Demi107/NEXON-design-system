import { cx } from '../../utils/cx';
import './Tabs.css';

export interface TabsProps {
  /** 2-4 one-word labels. */
  items: string[];
  selected: number;
  onChange?: (index: number) => void;
  label?: string;
  className?: string;
}

/** Segmented control (Tutorial / Practice / Vocabulary). Selected = raised white pill. */
export function Tabs({ items, selected, onChange, label = 'Sections', className }: TabsProps) {
  return (
    <div role="tablist" aria-label={label} className={cx('dd-tabs', className)}>
      {items.map((item, i) => (
        <button
          key={item}
          type="button"
          role="tab"
          aria-selected={i === selected}
          onClick={() => onChange?.(i)}
          className={cx('dd-reset-btn dd-focus dd-tabs__item dd-text-label-md', i === selected && 'dd-tabs__item--selected')}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
