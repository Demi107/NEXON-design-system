import { Icon } from '../../icons/Icon';
import { IconButton } from '../IconButton/IconButton';
import { Button } from '../Button/Button';
import { cx } from '../../utils/cx';
import './SearchBar.css';

export interface SearchBarProps {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  onCancel?: () => void;
  className?: string;
}

/** 56px pill. While typing: focus ring + 48px Clear + Cancel. */
export function SearchBar({ value, onChange, placeholder = 'Search everything', onCancel, className }: SearchBarProps) {
  const typing = value.length > 0;
  return (
    <div className={cx('dd-search', className)} role="search">
      <label className="dd-search__field">
        <Icon name="search" color="text/secondary" />
        <input className="dd-text-body-md dd-search__input" value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} aria-label={placeholder} />
        {typing && <IconButton icon="close" label="Clear search" variant="Tertiary" onClick={() => onChange('')} />}
      </label>
      {typing && onCancel && <Button variant="Tertiary" size="M" label="Cancel" onClick={onCancel} />}
    </div>
  );
}
