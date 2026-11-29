import { Icon } from '../../icons/Icon';
import { cx, mod } from '../../utils/cx';
import './ChatBubble.css';

export interface ChatBubbleProps {
  /** Kid = right, pink. AI = left with avatar + name. AI thinking = streaming placeholder. */
  sender: 'Kid' | 'AI' | 'AI thinking';
  message?: string;
  aiName?: string;
  className?: string;
}

/** Banana Chat message. Stream into "AI thinking", then switch sender to "AI". Never render raw markdown. */
export function ChatBubble({ sender, message = '', aiName = 'Banana', className }: ChatBubbleProps) {
  const ai = sender !== 'Kid';
  return (
    <div className={cx('dd-chat', `dd-chat--${mod(sender)}`, className)}>
      {ai && <span className="dd-chat__avatar"><Icon name="sparkle" size={20} /></span>}
      <div className="dd-chat__content">
        {ai && <span className="dd-text-label-sm dd-chat__name">{aiName}</span>}
        <p className="dd-text-body-md dd-chat__bubble" aria-live={sender === 'AI thinking' ? 'polite' : undefined}>
          {sender === 'AI thinking' ? `${aiName} is thinking…` : message}
        </p>
      </div>
    </div>
  );
}
