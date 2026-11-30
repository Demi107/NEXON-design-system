/**
 * Template + slots format (design-system.md §8).
 * AI output = ONE template, prop values for its fixed regions, and content for each slot. Nothing else.
 * Prop names are the Figma property names ("Label", "State", "Size"…), so the same JSON renders in Figma and in React.
 */
import type { TextStyle, ColorToken, SpaceToken } from '../tokens/tokens';

export type TemplateName =
  | 'Tab Root' | 'Stage Overview' | 'Lesson' | 'Lesson Result' | 'Quiz'
  | 'Onboarding Step - Brand' | 'Onboarding Step - Light'
  | 'Fullscreen Drawing' | 'Chat' | 'Settings' | 'Status - Empty' | 'Status - Error';

export type Props = Record<string, unknown>;

/** An app action from ai/screen-rules.json. Interactive nodes must carry one; ids in params come from the request context. */
export interface ActionRef { id: string; params?: Record<string, string | number> }

export interface PatternNode { pattern: string; props?: Props; options?: Props[]; cards?: (Props & { action?: ActionRef })[]; action?: ActionRef }
export interface ComponentNode { component: string; props?: Props; action?: ActionRef }
export interface StackNode { stack: 'vertical' | 'horizontal' | 'wrap'; gap?: `space/${SpaceToken}`; padding?: `space/${SpaceToken}`; children: UINode[] }
export interface TextNode { text: string; style: TextStyle | `text/${string}` | string; color?: ColorToken }
/** Illustration / photo / mascot / artwork placeholder. `src` is optional; renders a tinted plate when missing. */
export interface SlotPlaceholderNode { slot: 'illustration' | 'image' | 'mascot' | 'artwork' | string; src?: string; alt?: string; height?: number }

export type UINode = PatternNode | ComponentNode | StackNode | TextNode | SlotPlaceholderNode;

export interface UITree {
  template: TemplateName;
  fixed?: Record<string, Props>;
  slots?: Record<string, UINode[]>;
  /** Optional overlay layer (Modal Overlay, Vocabulary Card). */
  overlay?: UINode[];
}

export const isPattern = (n: UINode): n is PatternNode => 'pattern' in n;
export const isComponent = (n: UINode): n is ComponentNode => 'component' in n;
export const isStack = (n: UINode): n is StackNode => 'stack' in n;
export const isText = (n: UINode): n is TextNode => 'text' in n;
export const isPlaceholder = (n: UINode): n is SlotPlaceholderNode => 'slot' in n;

export const nodeName = (n: UINode): string =>
  isPattern(n) ? n.pattern : isComponent(n) ? n.component : isStack(n) ? `stack:${n.stack}` : isText(n) ? 'text' : 'placeholder';
