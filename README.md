# Doooodle Design System

AI-native design system for **Doooodle**, a drawing and edtech app for kids. React + TypeScript components that mirror the Figma library 1:1, plus a JSON contract so an AI can generate screens in real time.

- **Figma (source of truth):** [AI-native design system](https://www.figma.com/design/Nv6JODgBtGSMimdioqHIWN/AI-native-design-system)
- **Storybook:** `npm run dev` → http://localhost:6006 (also deployed to GitHub Pages by CI once Pages is enabled)
- **Rules & rationale:** [`ai/design-system.md`](ai/design-system.md)

```
Tokens → Components (30) → Patterns (7) → Templates (12, with slots) → Screens
```

## Install & use

```bash
npm i @doooodle/design-system @fontsource/manrope
```

```tsx
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@doooodle/design-system/styles.css';
import { Lesson, PracticeCanvas, ToolDock } from '@doooodle/design-system';

<Lesson
  title="Stage 1"
  progress={25}
  lessonTitle="Lesson 2"
  lessonSubtitle="The Traffic Light"
  selectedTab={1}
  instruction={<p className="dd-text-body-lg">Draw a traffic light with three round lamps.</p>}
  activity={<><PracticeCanvas timer={{ time: '05:00' }} /><ToolDock /></>}
  cta={{ primaryLabel: 'Submit', onPrimary: submit }}
/>
```

## Structure

| Path | What |
|---|---|
| `src/tokens/tokens.json` | W3C DTCG tokens exported from Figma variables (Primitives → Semantic → Components, plus Paint) |
| `scripts/build-tokens.mjs` | Generates `tokens.css` (CSS variables + `.dd-text-*` classes) and `tokens.ts` (typed token names) |
| `src/icons` | 33 icons on a 24px grid, 2px round stroke |
| `src/components` | 30 components; props mirror the Figma properties (`variant="Primary"` = Figma Type, `appearance="Inverse"`, `size="L"`) |
| `src/patterns` | CTA Zone, Section Header, Question Block, Card Grid, Auth Form, Chat Composer, Modal Overlay |
| `src/templates` | 12 screen templates. Every Figma **slot** is a `ReactNode` prop with the same name |
| `src/ai` | `UIRenderer`, `validateTree()`, the JSON schema types and example trees |
| `ai/product-context.md` | What Doooodle is: navigation, learning structure, glossary, what is NOT in the product (DRAFT from Figma) |
| `ai/screen-rules.json` | Action catalog (what buttons and cards may do) + per-template intents and composition rules (DRAFT) |
| `ai/examples/*.json` | One golden example per template: few-shot for the model, fixtures for tests and stories |
| `ai/evals/cases.json` | 42 prompt → expected-screen cases; `npm run eval` scores Claude on them (Storybook: AI / Evals) |
| `ai/contracts/*.json` | Component contracts, one per component (30). Rendered for humans in Storybook (Components/<Name>/Contract); only each contract's short `ai` block goes into the runtime prompt |
| `ai/` | Machine-readable contracts: `design-system.md` (UI rules), `content-rules.md` (Banana voice, copy, child safety), `ui-tree.schema.json` (structured output schema), `tokens.json`, `components.json`, `templates.json` |

### Templates and slots (Figma ⇄ code)

| Template | Slot props | Figma slot property |
|---|---|---|
| `TabRoot` | `sections` | `Sections#5039:0` |
| `StageOverview` | `lessons` | `Lessons#5039:1` |
| `Lesson` | `instruction`, `activity` | `Instruction#5039:2`, `Activity#5039:3` |
| `LessonResult` | `artwork`, `feedback` | `Artwork#5039:4`, `Feedback#5039:5` |
| `Quiz` | `question` | (edited on instance) |
| `OnboardingStep` (`tone="Brand" \| "Light"`) | `illustration` | `Illustration#5039:6` / `#5039:7` |
| `FullscreenDrawing` | `canvas` | `Canvas#5039:8` |
| `Chat` | `messages` | `Messages#5039:9` |
| `Settings` | `groups` | `Groups#5039:10` |
| `Status` (`tone="Light" \| "On Brand"`) | (none) | (none) |

`overlay` on `TabRoot` / `Lesson` is the overlay layer (Modal Overlay, Vocabulary Card).

## Rules that code enforces

- **Tokens only.** CSS uses `var(--color-*)`, `var(--space-*)`, `var(--radius-*)` and `.dd-text-*`; no raw hex or px in components.
- **Brand blue roles.** `action/primary/bg` (#3454CC, white text 6.39:1) for buttons. Logo blue #4169FF only for logo, illustration and titles ≥ 24px. On a brand-blue background buttons switch to **Appearance=Inverse** (black Primary, white Secondary).
- **Kid-first.** Touch targets ≥ 48px (56 for the kid CTA), kid text ≥ 16px (instructions 20px), 14px minimum anywhere.
- **One main CTA per layer.** Screen layer and overlay layer each get one.
- **Never color alone.** Selected / correct / incorrect states always add an icon or text.
- **Category hues** rotate violet → pink → lime → sky → peach → cream (`HUE_ROTATION`), one hue per stage.
- **Paint ≠ UI.** `paint/*` colors are for artwork only (Color Swatch, canvas).

## For AI: template + slots JSON

The AI returns one template, values for its fixed regions, and content for each slot (format in `ai/design-system.md` §8). Prop names are the Figma property names, so the same JSON renders in Figma (plugin) and in React.

```json
{
  "template": "Quiz",
  "fixed": {
    "Top Bar": { "Title": "Magic Eye test" },
    "Progress Bar": { "Value": 50, "Label": "Question 2 of 4" },
    "CTA Zone": { "Actions": "Single", "Primary action": { "Label": "Check" } }
  },
  "slots": {
    "Question": [
      { "pattern": "Question Block", "props": { "Layout": "List", "Question": "Which plane is red?" },
        "options": [{ "Key": "A", "Label": "The big one" }, { "Key": "B", "Label": "The small one" }] }
    ]
  }
}
```

```tsx
import { UIRenderer, validateTree } from '@doooodle/design-system';

const result = validateTree(tree);   // { valid, issues: [{ level, path, rule, message }] }
<UIRenderer tree={tree} onAction={(a) => handle(a)} />   // a = { region, action, value }
```

`validateTree()` checks the tree against `ai/templates.json` and `ai/components.json`:

| Rule | Checks |
|---|---|
| `unknown-template` / `unknown-slot` / `unknown` | Only names that exist in the system |
| `slot-required` / `slot-min` / `slot-max` | Figma `slotSettings` (min/max children) |
| `slot-accepts` | Each slot only takes what its `accepts` list allows |
| `variant-value` | Variant props use valid options (`Size: "XL"` fails) |
| `list-row-value` · `stage-one-hue` · `chip-one-size` · `progress-range` · `tabs-items` · `nav-active` · `timer-format` · `empty-state-copy` | Component contract rules: Toggle rows carry their Value, one hue per stage, one Chip size per group, numbers 0-100, valid tabs / nav / timer, short Empty State titles |
| `button-surface` · `button-social` · `button-runtime-state` | Appearance follows the background; Social only in parent sign-in; AI outputs State Default or Disabled only |
| `token-only` | Text styles, spacing and colors are tokens |
| `icon` | Icons exist in the 33-icon set |
| `one-main-cta` | One main CTA on the screen layer |
| `action-required` / `action-unknown` / `action-not-allowed` / `action-params` | Every button and card does something the app supports on that screen, with the right params |
| `quiz-one-correct` / `question-grid` | Every question has exactly one right answer; Grid has 4 answers, List 2-4 |
| `tab-activity` / `tab-cta` | Lesson Activity and main button match the selected tab |
| `context-ref` / `context-fact` (with context) | Ids, words, points, time and titles come from the request context, never invented |
| `copy-length` / `copy-link` / `copy-personal-info` (+ warnings) | `checkContent`: kid copy limits, no links or personal info |

Guardrails around the model: `checkInput(prompt)` before the call (escalate / redirect / ok), `lintScreen(tree, context)` after it (all rules above). `ai/examples/context.json` is the context the golden examples are checked against.
| `overlay` | Only Modal Overlay / Dialog / Vocabulary Card in the overlay layer |
| `kid-copy`, `kid-text-size` (warnings) | Short labels, ≥ 16px kid text |

When validation fails, `UIRenderer` shows a friendly error screen instead of a broken one (pass `unsafe` to render anyway in development). Try it in Storybook under **AI / Playground**.

### What the model reads (token budget)

The model never reads the source code or the full docs. `npm run build` compiles them into `ai/runtime/bundle.json`:

- **Core rules** (~2.1k tokens, cached): the `<!-- ai:runtime -->` blocks of `design-system.md` and `content-rules.md`.
- **One template digest**: its regions and slots, plus only the components and patterns that template allows.
- **One per-template schema**: the model cannot name a component the screen does not allow.

Each request is about **3.4k-7.7k tokens** (it was about 23k when everything was sent). See `ai/runtime/budget.json` or Storybook **AI / Runtime budget**. Free-text prompts first go through a ~300-token router call (`buildRouterRequest`) that picks the template.

### Calling Claude from the backend

```ts
import Anthropic from '@anthropic-ai/sdk';
import { buildGenerationRequest, parseGenerationResponse } from '@doooodle/design-system';

// screenIntent picks the template ('lesson.*' -> Lesson). For free user prompts call buildRouterRequest() first.
const req = buildGenerationRequest({
  screenIntent: 'lesson.practice',
  kid: { displayName: 'Orion', ageBand: '6-7', locale: 'en', readingLevel: 'early' },
  lesson: { stage: 1, stageName: 'Shapes', hue: 'violet', title: 'The Traffic Light', goal: 'Draw three equal circles' },
  progress: { done: 3, total: 10, points: 120 },
});
const res = await new Anthropic().messages.create({ model: process.env.CLAUDE_MODEL!, max_tokens: 4000, ...req });
const { tree, meta, validation } = parseGenerationResponse(res);
// validation.valid === false -> one repair round: buildRepairRequest(req, res, validation.issues), then the fallback
// meta.safety === 'escalate' -> run the parent notification flow (content-rules.md §4.3)
// send `tree` to the app -> <UIRenderer tree={tree} onAction={...} />
```

What the model receives on every call: the compiled core rules and one template digest (both cached), the context JSON, and that template's schema as the only tool it may call. It never sees the database or past sessions; everything it needs is in the request. Run this on the server only: never ship the API key in the app.

## Workflow

1. **Change design in Figma first** (variables, components, slots).
2. Re-export `ai/*.json` and `src/tokens/tokens.json`.
3. `npm run build`: regenerates tokens, `ai/ui-tree.schema.json` and the runtime bundle `ai/runtime/`, syncs AI contracts into `src/ai/contracts`, type-checks and builds `dist/`.
4. `npm test`: validator and renderer tests (all example trees must stay valid).

```bash
npm install
npm run dev          # Storybook
npm test             # Vitest
npm run typecheck
npm run build        # dist/ (ESM + d.ts + style.css)
```

## Known gaps

- **Video Player** (Lesson Tutorial tab) and **Camera capture** have no component yet in Figma or code.
