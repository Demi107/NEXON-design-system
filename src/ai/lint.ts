import { validateTree, type ValidationResult } from './validate';
import { checkContent } from './content';
import type { LintContext } from './semantic';
import type { UITree } from './schema';

/** Everything that must pass before a generated screen reaches a kid: design rules, meaning, words. */
export function lintScreen(tree: UITree, ctx?: LintContext): ValidationResult {
  const base = validateTree(tree, ctx);
  if (base.issues.some((i) => i.rule === 'unknown-template')) return base;
  const issues = [...base.issues, ...checkContent(tree, ctx)];
  return { valid: !issues.some((i) => i.level === 'error'), issues };
}
