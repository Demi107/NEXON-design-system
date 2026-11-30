/// <reference types="vite/client" />
import designSystemMd from '../../ai/design-system.md?raw';
import contentRulesMd from '../../ai/content-rules.md?raw';
import templatesSpec from './contracts/templates.json';
import schema from '../../ai/ui-tree.schema.json';

/** Every ai/contracts/*.json (one per component) goes into the system prompt. Add a contract file and it is picked up automatically. */
const contractFiles = import.meta.glob('../../ai/contracts/*.json', { eager: true, import: 'default' });
const CONTRACTS = Object.values(contractFiles);
import type { UITree } from './schema';
import { validateTree, type ValidationResult } from './validate';

/**
 * Builds a Claude Messages API request that can only answer with a valid screen.
 * Run it on your BACKEND (never ship an API key to the app). Send the result with the Anthropic SDK:
 *   const req = buildGenerationRequest(context);
 *   const res = await anthropic.messages.create({ model: 'claude-…', max_tokens: 4000, ...req });
 *   const { tree, meta, validation } = parseGenerationResponse(res);
 */

/** What the backend knows about this moment (content-rules.md §6). Copy facts from your DB; never send legal names or birthdays. */
export interface GenerationContext {
  screenIntent: string;
  kid?: { displayName?: string; ageBand?: string; locale?: string; readingLevel?: 'early' | 'developing' | 'fluent' };
  lesson?: { stage?: number; stageName?: string; hue?: string; lessonId?: string; title?: string; goal?: string; vocabulary?: string[] };
  progress?: { done?: number; total?: number; points?: number };
  conversation?: { sender: 'Kid' | 'AI'; message: string }[];
  /** Anything else the product team wants the model to know (already moderated). */
  extra?: Record<string, unknown>;
}

export interface GenerationMeta { safety: 'ok' | 'redirected' | 'escalate'; note?: string }

export const RENDER_TOOL = 'render_screen';
export const DESIGN_SYSTEM_VERSION: string = (templatesSpec as { version: string }).version;

const ROLE = `You are the UI generator for Doooodle, a drawing app for kids aged 4-10, and you speak as Banana, the app's drawing buddy.
Return exactly one screen by calling the ${RENDER_TOOL} tool. Never answer in plain text.
Use ONLY templates, patterns, components, tokens and icons defined below. Follow design-system.md for UI and content-rules.md for words and safety.
Copy facts (names, points, progress, lesson titles) from the context; never invent them.
If a request cannot be served safely, return the "Status - Empty" template with a friendly redirect and meta.safety "redirected" (or "escalate" per content-rules.md §4.3).`;

export function buildGenerationRequest(context: GenerationContext) {
  return {
    system: [
      { type: 'text' as const, text: ROLE },
      { type: 'text' as const, text: `<content-rules>\n${contentRulesMd}\n</content-rules>` },
      { type: 'text' as const, text: `<design-system version="${DESIGN_SYSTEM_VERSION}">\n${designSystemMd}\n</design-system>` },
      { type: 'text' as const, text: `<component-contracts>\n${JSON.stringify(CONTRACTS)}\n</component-contracts>` },
      // Static blocks above are identical on every call: cache them.
      { type: 'text' as const, text: `<templates>\n${JSON.stringify(templatesSpec)}\n</templates>`, cache_control: { type: 'ephemeral' as const } },
    ],
    tools: [{ name: RENDER_TOOL, description: 'Render one Doooodle screen as a template + slots tree, with safety metadata.', input_schema: schema as Record<string, unknown> }],
    tool_choice: { type: 'tool' as const, name: RENDER_TOOL },
    messages: [{ role: 'user' as const, content: `<context designSystemVersion="${DESIGN_SYSTEM_VERSION}">\n${JSON.stringify(context, null, 2)}\n</context>` }],
  };
}

interface ToolUseBlock { type: 'tool_use'; name: string; input: unknown }
interface MessageLike { content: Array<{ type: string; name?: string; input?: unknown }> }

/** Pulls the tree out of a Messages API response and lints it. `validation.valid === false` → show the fallback, log the issues. */
export function parseGenerationResponse(res: MessageLike): { tree: UITree | null; meta: GenerationMeta; validation: ValidationResult } {
  const block = res.content.find((b) => b.type === 'tool_use' && b.name === RENDER_TOOL) as ToolUseBlock | undefined;
  const input = (block?.input ?? {}) as { tree?: UITree; meta?: GenerationMeta };
  if (!input.tree) {
    return { tree: null, meta: input.meta ?? { safety: 'ok' }, validation: { valid: false, issues: [{ level: 'error', path: 'tree', rule: 'missing', message: 'Model did not return a tree' }] } };
  }
  return { tree: input.tree, meta: input.meta ?? { safety: 'ok' }, validation: validateTree(input.tree) };
}
