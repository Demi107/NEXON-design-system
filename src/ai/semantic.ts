import type { ActionRef, Props, UINode, UITree } from './schema';
import { isComponent, isPattern, isPlaceholder, isStack, isText } from './schema';

/**
 * Meaning checks: a tree can use the right components and still be wrong for the kid.
 * These rules need no AI; they compare the tree with itself and with the request context.
 */

/** What the backend knows, as sent in the generation request (content-rules.md §6). All optional: a rule whose data is missing is skipped. */
export interface LintContext {
  kid?: { readingLevel?: 'early' | 'developing' | 'fluent'; locale?: string };
  lesson?: { title?: string; vocabulary?: string[] };
  progress?: { done?: number; total?: number; points?: number };
  /** Facts of a finished lesson (Lesson Result). */
  result?: { points?: number; time?: string };
  /** Ids and values that exist, so actions can only point at real things. */
  known?: { stageIds?: string[]; lessonIds?: string[]; artworkIds?: string[]; topics?: string[]; locales?: string[] };
}

export interface SemanticIssue { level: 'error' | 'warning'; path: string; rule: string; message: string }

type Visit = (node: UINode, path: string) => void;
function walk(nodes: UINode[] | undefined, path: string, visit: Visit) {
  (nodes ?? []).forEach((n, i) => {
    const p = `${path}[${i}]`;
    visit(n, p);
    if (isStack(n)) walk(n.children, `${p}.children`, visit);
  });
}
const names = (nodes: UINode[] | undefined) => {
  const out: string[] = [];
  walk(nodes, '', (n) => {
    if (isComponent(n)) out.push(n.component);
    else if (isPattern(n)) out.push(n.pattern);
    else if (isPlaceholder(n)) out.push('placeholder');
    else if (isText(n)) out.push('text');
  });
  return out;
};

/* ---------- Question Block: exactly one right answer ---------- */
function checkQuestions(tree: UITree, issues: SemanticIssue[]) {
  for (const [slot, nodes] of Object.entries(tree.slots ?? {})) {
    walk(nodes, `slots.${slot}`, (n, path) => {
      if (!isPattern(n) || n.pattern !== 'Question Block') return;
      const opts = n.options ?? [];
      const correct = opts.filter((o) => o.Correct === true).length;
      if (correct !== 1) issues.push({ level: 'error', path, rule: 'quiz-one-correct', message: `A question needs exactly one option with Correct: true (found ${correct})` });
      if (n.props?.Layout === 'Grid' && opts.length !== 4) issues.push({ level: 'error', path, rule: 'question-grid', message: `Grid layout needs exactly 4 short answers (found ${opts.length})` });
      if (n.props?.Layout !== 'Grid' && (opts.length < 2 || opts.length > 4)) issues.push({ level: 'error', path, rule: 'question-grid', message: `List layout needs 2-4 answers (found ${opts.length})` });
    });
  }
}

/* ---------- Lesson: the Activity and the CTA must match the selected tab ---------- */
const TAB_RULES: Record<string, { needs: string[]; forbids: string[]; cta: string[]; say: string }> = {
  Tutorial: { needs: [], forbids: ['Practice Canvas', 'Tool Dock', 'Question Block', 'Chip'], cta: ['start_practice'], say: 'an illustration or video placeholder' },
  Practice: { needs: ['Practice Canvas', 'Question Block'], forbids: ['Chip'], cta: ['submit_drawing', 'check_answer', 'next_question'], say: 'a Practice Canvas (+ Tool Dock) or a Question Block' },
  Vocabulary: { needs: ['Chip'], forbids: ['Practice Canvas', 'Tool Dock', 'Question Block'], cta: ['next_lesson'], say: 'the lesson words as Chips' },
};
function checkLessonTab(tree: UITree, issues: SemanticIssue[]) {
  if (tree.template !== 'Lesson') return;
  const tabs = (tree.fixed?.Tabs ?? {}) as Props;
  const items = (tabs.items as string[] | undefined) ?? ['Tutorial', 'Practice', 'Vocabulary'];
  const selected = String(tabs.selected ?? items[0]);
  const rule = TAB_RULES[selected];
  if (!rule) return;
  const inActivity = names(tree.slots?.Activity);
  const bad = inActivity.filter((n) => rule.forbids.includes(n));
  const missing = rule.needs.length > 0 && !rule.needs.some((n) => inActivity.includes(n));
  if (bad.length || missing) issues.push({ level: 'error', path: 'slots.Activity', rule: 'tab-activity', message: `Tab "${selected}" shows ${rule.say}${bad.length ? `, not ${[...new Set(bad)].join(', ')}` : ''}` });
  const cta = ((tree.fixed?.['CTA Zone'] as Props | undefined)?.['Primary action'] as { action?: ActionRef } | undefined)?.action?.id;
  let expected = rule.cta;
  if (selected === 'Practice') expected = inActivity.includes('Practice Canvas') ? ['submit_drawing'] : ['check_answer', 'next_question'];
  if (cta && !expected.includes(cta)) issues.push({ level: 'error', path: 'fixed.CTA Zone.Primary action', rule: 'tab-cta', message: `On the "${selected}" tab the main button does ${expected.join(' or ')}, not ${cta}` });
}

/* ---------- Context: ids, words and facts must come from the request ---------- */
const PARAM_SOURCE: Record<string, (c: LintContext) => string[] | undefined> = {
  stageId: (c) => c.known?.stageIds,
  lessonId: (c) => c.known?.lessonIds,
  artworkId: (c) => c.known?.artworkIds,
  word: (c) => c.lesson?.vocabulary,
  topic: (c) => c.known?.topics,
  locale: (c) => c.known?.locales,
};
const norm = (s: unknown) => String(s).trim().toLowerCase();

function checkContextRefs(tree: UITree, ctx: LintContext, issues: SemanticIssue[]) {
  const checkAction = (a: ActionRef | undefined, path: string) => {
    for (const [k, v] of Object.entries(a?.params ?? {})) {
      const list = PARAM_SOURCE[k]?.(ctx);
      if (list && !list.map(norm).includes(norm(v))) issues.push({ level: 'error', path: `${path}.action.params.${k}`, rule: 'context-ref', message: `${k} "${v}" is not in the request context (${list.slice(0, 6).join(', ')}${list.length > 6 ? '…' : ''})` });
    }
  };
  for (const [slot, nodes] of Object.entries(tree.slots ?? {})) {
    walk(nodes, `slots.${slot}`, (n, path) => {
      if (isComponent(n) || isPattern(n)) checkAction(n.action, path);
      if (isPattern(n)) (n.cards ?? []).forEach((c, j) => checkAction(c.action, `${path}.cards[${j}]`));
    });
  }
  // Vocabulary chips must be the lesson's own words.
  const vocab = ctx.lesson?.vocabulary?.map(norm);
  if (tree.template === 'Lesson' && vocab?.length) {
    walk(tree.slots?.Activity, 'slots.Activity', (n, path) => {
      if (isComponent(n) && n.component === 'Chip' && !vocab.includes(norm(n.props?.Label))) issues.push({ level: 'error', path, rule: 'context-ref', message: `"${String(n.props?.Label)}" is not one of this lesson's words (${vocab.join(', ')})` });
    });
  }
}

function checkContextFacts(tree: UITree, ctx: LintContext, issues: SemanticIssue[]) {
  const f = tree.fixed ?? {};
  const same = (path: string, shown: unknown, truth: unknown, what: string) => {
    if (shown === undefined || truth === undefined) return;
    if (norm(shown) !== norm(truth)) issues.push({ level: 'error', path, rule: 'context-fact', message: `${what} shows "${String(shown)}" but the context says "${String(truth)}". Copy facts, never invent them.` });
  };
  if (tree.template === 'Lesson Result') {
    const stats = (f.Stats ?? {}) as Props;
    same('fixed.Stats.points', stats.points, ctx.result?.points, 'Points');
    same('fixed.Stats.time', stats.time, ctx.result?.time, 'Time');
  }
  if (tree.template === 'Stage Overview') {
    const p = (f.Progress ?? {}) as Props;
    same('fixed.Progress.done', p.done, ctx.progress?.done, 'Lessons done');
    same('fixed.Progress.total', p.total, ctx.progress?.total, 'Lessons total');
  }
  if (tree.template === 'Lesson') same('fixed.Lesson Picker.Subtitle', ((f['Lesson Picker'] ?? {}) as Props).Subtitle, ctx.lesson?.title, 'Lesson title');
  walk(tree.slots?.Sections, 'slots.Sections', (n, path) => {
    if (isComponent(n) && n.component === 'Streak Card') same(`${path}.props.Points`, n.props?.Points, ctx.progress?.points, 'Points');
  });
}

/** Component-level meaning rules from the component contracts (ai/contracts/*.json). */
function checkComponentMeaning(tree: UITree, issues: SemanticIssue[]) {
  const stageHue = (tree.fixed?.Tag as Props | undefined)?.hue as string | undefined;
  const lessonHues = new Set<string>();
  for (const [slot, nodes] of Object.entries(tree.slots ?? {})) {
    walk(nodes, `slots.${slot}`, (n, path) => {
      if (isComponent(n) && n.component === 'List Row') {
        const toggle = n.props?.Trailing === 'Toggle';
        const v = n.props?.Value;
        if (toggle && v !== 'On' && v !== 'Off') issues.push({ level: 'error', path, rule: 'list-row-value', message: 'A Toggle row needs Value On or Off (the current setting from context)' });
        if (!toggle && v !== undefined) issues.push({ level: 'error', path, rule: 'list-row-value', message: 'Only Trailing=Toggle rows carry a Value' });
      }
      if (tree.template === 'Stage Overview' && isComponent(n) && n.component === 'Lesson Card') {
        const h = n.props?.hue as string | undefined;
        if (h) lessonHues.add(h);
        if (h && stageHue && h !== stageHue) issues.push({ level: 'error', path, rule: 'stage-one-hue', message: `Lessons of one stage share the stage hue (${stageHue}), got ${h}` });
      }
      if (isComponent(n) && ['Lesson Card', 'Streak Card'].includes(n.component)) {
        const pr = n.props?.Progress;
        if (pr !== undefined && !(typeof pr === 'number' && pr >= 0 && pr <= 100)) issues.push({ level: 'error', path, rule: 'progress-range', message: 'Progress is a number 0-100' });
      }
      if (isStack(n)) {
        const sizes = new Set(n.children.filter((c) => isComponent(c) && c.component === 'Chip').map((c) => (c as { props?: Props }).props?.Size ?? 'L'));
        if (sizes.size > 1) issues.push({ level: 'warning', path, rule: 'chip-one-size', message: 'Chips in one group share one Size' });
      }
    });
  }
  if (!stageHue && lessonHues.size > 1) issues.push({ level: 'error', path: 'slots.Lessons', rule: 'stage-one-hue', message: 'Lessons of one stage share one hue' });
}

export function checkSemantics(tree: UITree, ctx?: LintContext): SemanticIssue[] {
  const issues: SemanticIssue[] = [];
  checkQuestions(tree, issues);
  checkLessonTab(tree, issues);
  checkComponentMeaning(tree, issues);
  if (ctx) {
    checkContextRefs(tree, ctx, issues);
    checkContextFacts(tree, ctx, issues);
  }
  return issues;
}
