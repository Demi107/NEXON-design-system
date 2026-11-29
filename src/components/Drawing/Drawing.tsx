import type { ReactNode } from 'react';
import { Icon, type IconName } from '../../icons/Icon';
import type { PaintToken } from '../../tokens/tokens';
import { cx, mod } from '../../utils/cx';
import './Drawing.css';

/* ---------- Tool Button ---------- */
export interface ToolButtonProps {
  icon: IconName;
  label: string;
  /** Labeled 64x64 inside Tool Dock; Icon only 48x48 floating on the canvas. */
  layout?: 'Labeled' | 'Icon only';
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}
export function ToolButton({ icon, label, layout = 'Labeled', selected, disabled, onClick, className }: ToolButtonProps) {
  return (
    <button type="button" aria-pressed={selected} aria-label={layout === 'Icon only' ? label : undefined} title={label} disabled={disabled} onClick={onClick}
      className={cx('dd-reset-btn dd-focus dd-tool', `dd-tool--${mod(layout)}`, selected && 'dd-tool--selected', className)}>
      <Icon name={icon} />
      {layout === 'Labeled' && <span className="dd-text-label-sm">{label}</span>}
    </button>
  );
}

/* ---------- Color Swatch ---------- */
export type Paint = PaintToken;
export interface ColorSwatchProps {
  /** Artwork color from the Paint collection - never a UI token. */
  paint: Paint;
  selected?: boolean;
  onClick?: () => void;
}
export function ColorSwatch({ paint, selected, onClick }: ColorSwatchProps) {
  return (
    <button type="button" aria-pressed={selected} aria-label={paint} onClick={onClick} className={cx('dd-reset-btn dd-focus dd-swatch', selected && 'dd-swatch--selected')}>
      <span className="dd-swatch__paint" style={{ background: `var(--paint-${paint})` }} />
    </button>
  );
}

/* ---------- Timer ---------- */
export interface TimerProps { time: string; state?: 'Running' | 'Low time' | "Time's up"; className?: string }
export function Timer({ time, state = 'Running', className }: TimerProps) {
  return (
    <span role="timer" aria-live={state === 'Running' ? 'off' : 'assertive'} className={cx('dd-timer', `dd-timer--${mod(state)}`, className)}>
      <Icon name="timer" size={20} />
      <span className="dd-text-label-lg">{time}</span>
    </span>
  );
}

/* ---------- Tool Dock ---------- */
export const DEFAULT_PAINTS: Paint[] = ['purple', 'red', 'green', 'yellow', 'blue'];
export const DEFAULT_TOOLS: { id: string; label: string; icon: IconName }[] = [
  { id: 'brush', label: 'Brush', icon: 'brush' },
  { id: 'ruler', label: 'Ruler', icon: 'ruler' },
  { id: 'erase', label: 'Erase', icon: 'eraser' },
  { id: 'hand', label: 'Hand', icon: 'hand' },
];
export interface ToolDockProps {
  mode?: 'Expanded' | 'Collapsed';
  paints?: Paint[];
  paint?: Paint;
  onPaint?: (p: Paint) => void;
  tool?: string;
  onTool?: (id: string) => void;
  onOpenPalette?: () => void;
  onExpand?: () => void;
  className?: string;
}
export function ToolDock({ mode = 'Expanded', paints = DEFAULT_PAINTS, paint = 'red', onPaint, tool = 'brush', onTool, onOpenPalette, onExpand, className }: ToolDockProps) {
  if (mode === 'Collapsed') {
    return (
      <div className={cx('dd-dock dd-dock--collapsed', className)}>
        <ToolButton layout="Icon only" icon="palette" label="Colors" onClick={onExpand} />
        <ToolButton layout="Icon only" icon="brush" label="Tools" onClick={onExpand} />
      </div>
    );
  }
  return (
    <div className={cx('dd-dock', className)}>
      <div className="dd-dock__row">
        <ToolButton layout="Icon only" icon="palette" label="All colors" onClick={onOpenPalette} />
        <div className="dd-dock__tray" role="radiogroup" aria-label="Colors">
          {paints.slice(0, 5).map((p) => <ColorSwatch key={p} paint={p} selected={p === paint} onClick={() => onPaint?.(p)} />)}
        </div>
      </div>
      <div className="dd-dock__row">
        <ToolButton layout="Icon only" icon="brush" label="Tool options" />
        <div className="dd-dock__tray" role="radiogroup" aria-label="Tools">
          {DEFAULT_TOOLS.map((t) => <ToolButton key={t.id} icon={t.icon} label={t.label} selected={t.id === tool} onClick={() => onTool?.(t.id)} />)}
        </div>
      </div>
    </div>
  );
}

/* ---------- Practice Canvas ---------- */
export interface PracticeCanvasProps {
  /** Artwork slot: tracing guide, image or your <canvas>. */
  children?: ReactNode;
  timer?: TimerProps | null;
  magicLens?: boolean;
  onMagicLens?: () => void;
  onUndo?: () => void;
  onAskBanana?: () => void;
  height?: number;
  className?: string;
}
export function PracticeCanvas({ children, timer = { time: '60:00' }, magicLens, onMagicLens, onUndo, onAskBanana, height = 420, className }: PracticeCanvasProps) {
  return (
    <div className={cx('dd-canvas', className)} style={{ height }}>
      <div className="dd-canvas__top">
        {timer ? <Timer {...timer} /> : <span />}
        <ToolButton layout="Icon only" icon="magic-eye" label="Magic Lens" selected={magicLens} onClick={onMagicLens} />
      </div>
      <div className="dd-canvas__art">{children ?? <span className="dd-text-body-md dd-canvas__placeholder">Artwork / tracing guide</span>}</div>
      <div className="dd-canvas__bottom">
        <ToolButton layout="Icon only" icon="undo" label="Undo" onClick={onUndo} />
        <ToolButton layout="Icon only" icon="sparkle" label="Ask Banana" onClick={onAskBanana} className="dd-tool--ask" />
      </div>
    </div>
  );
}
