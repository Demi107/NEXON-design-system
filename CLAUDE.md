# Doooodle Design System - instructions for coding agents

This repo is the design system for Doooodle, a drawing app for kids aged 4-10. Figma is the source of truth for visuals; `ai/` is the source of truth for rules.

## Before you write UI code
- Read `ai/design-system.md` (rules) and browse Storybook (`npm run dev`, or https://demi107.github.io/NEXON-design-system/).
- Use only what exists: components in `src/components`, patterns in `src/patterns`, templates in `src/templates`. Import them from `@doooodle/design-system` in app code.
- Never create a new component, color, spacing, radius or font size. If something is missing, stop and report the gap; it must be designed in Figma first.
- Styles use tokens only: `var(--color-*)`, `var(--space-*)`, `var(--radius-*)`, `.dd-text-*`. No hex, no raw px.

## Generated files: never edit by hand
`src/tokens/tokens.css`, `src/tokens/tokens.ts`, `src/ai/contracts/*`, `ai/ui-tree.schema.json`, `ai/runtime/*`. Change the source (`ai/*.json`, `ai/*.md`, `src/tokens/tokens.json`) and run `npm run build`.

## Component contracts
- One file per component in `ai/contracts/` (format `doooodle.component-contract/1`). Button is hand-written; the others are authored in `scripts/author/contracts_data.py` and written with `npm run contracts` (also regenerates the Storybook pages `src/stories/contracts/*.mdx`: each contract shows under its component as **Contract**).
- The `ai` block of a contract is what the runtime model reads; keep it to one line each for use / avoid / rules.
- Examples point into `ai/examples/*.json` by path; a `dont` example is one edit that `lintScreen` must catch (`expect`). `src/ai/__tests__/contracts.test.ts` checks tokens, rule ids, exports and every example.

## AI evals
- `ai/evals/cases.json`: prompt → expected screen. Add a case when you fix a generation bug. Offline checks run in `npm test`; `npm run eval` needs `ANTHROPIC_API_KEY` (`EVAL_FAKE=1` self-tests the harness without the API).

## When you change rules
- Rules the model needs go inside `<!-- ai:runtime -->` blocks; keep them short. `npm test` fails if a template request exceeds the token budget.
- New interactive behavior needs an action in `ai/screen-rules.json`, implemented by the app.
- Every golden example in `ai/examples/` must pass `validateTree()` with zero issues.

## Checks before committing
`npm run typecheck && npm test && npm run build`. Use `-` instead of em dashes in docs.
