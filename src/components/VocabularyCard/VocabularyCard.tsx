import { IconButton } from '../IconButton/IconButton';
import { Button } from '../Button/Button';
import './VocabularyCard.css';

export interface VocabularyCardProps {
  word: string;
  partOfSpeech?: string;
  /** Kid-level, max 15 words. */
  definition: string;
  accent?: string;
  ipa?: string;
  saved?: boolean;
  onSave?: () => void;
  onPlay?: () => void;
  onMore?: () => void;
}

/** Word card popping from a tapped word. Primary Save counts toward the overlay layer, not the screen. */
export function VocabularyCard({ word, partOfSpeech, definition, accent = 'UK', ipa, saved, onSave, onPlay, onMore }: VocabularyCardProps) {
  return (
    <div role="dialog" aria-label={`Word: ${word}`} className="dd-vocab">
      <div className="dd-vocab__header">
        <h3 className="dd-text-heading-lg dd-vocab__word">{word}</h3>
        {onMore && <IconButton icon="more" label="More" variant="Tertiary" onClick={onMore} />}
      </div>
      {partOfSpeech && <span className="dd-text-body-sm dd-vocab__pos">{partOfSpeech}</span>}
      <p className="dd-text-body-md dd-vocab__def">{definition}</p>
      <div className="dd-vocab__pron">
        <span className="dd-text-label-md">{accent}</span>
        {ipa && <span className="dd-text-body-sm dd-vocab__ipa">{ipa}</span>}
        <IconButton icon="volume" label={`Play ${word}`} variant="Secondary" onClick={onPlay} />
      </div>
      {saved ? <Button variant="Secondary" size="M" label="Saved" leadingIcon="check" fullWidth onClick={onSave} /> : <Button variant="Primary" size="M" label="Save word" fullWidth onClick={onSave} />}
    </div>
  );
}
