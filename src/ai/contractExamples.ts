import { goldenExamples } from './examples';
import type { TemplateName, UITree } from './schema';

/**
 * Examples in a component contract point into a golden example instead of copying it,
 * so they can never drift: `do` = the node as it is in the golden tree,
 * `dont` = the same tree with one small edit that a lint rule (`expect`) must catch.
 */
export interface ContractExample {
  caption: string;
  /** Template name of the golden example. */
  example: TemplateName;
  /** Path into the tree: `fixed.Top Bar`, `slots.Sections[1].children[0]`. Empty = whole tree. */
  path?: string;
  /** Edit the node at `path`: keys are dot paths relative to it (`props.State`). `null` deletes the key. */
  set?: Record<string, unknown>;
  /** Replace the node at `path` with this node. */
  replace?: unknown;
  /** Rule id that lintScreen must report for this edit (dont examples). */
  expect?: string;
}

const split = (path: string) => path.match(/[^.[\]]+/g)?.map((k) => (/^\d+$/.test(k) ? Number(k) : k)) ?? [];

export function getAt(root: unknown, path?: string): unknown {
  return split(path ?? '').reduce<unknown>((o, k) => (o == null ? undefined : (o as Record<string | number, unknown>)[k]), root);
}

function setAt(root: unknown, path: string, value: unknown) {
  const keys = split(path);
  const last = keys.pop()!;
  let o = root as Record<string | number, unknown>;
  for (const k of keys) {
    if (o[k] == null) o[k] = {};
    o = o[k] as Record<string | number, unknown>;
  }
  if (value === null) delete o[last];
  else o[last] = value;
}

/** Returns the full tree (edited for dont examples) and the node the example is about. */
export function resolveExample(ex: ContractExample): { tree: UITree; node: unknown } {
  const base = goldenExamples[ex.example];
  if (!base) throw new Error(`Unknown golden example "${ex.example}"`);
  const tree = structuredClone(base) as UITree;
  if (ex.replace !== undefined) {
    if (!ex.path) throw new Error('replace needs a path');
    setAt(tree, ex.path, structuredClone(ex.replace));
  }
  if (ex.set) {
    const node = ex.path ? getAt(tree, ex.path) : tree;
    if (node == null) throw new Error(`No node at "${ex.path}" in ${ex.example}`);
    for (const [k, v] of Object.entries(ex.set)) setAt(node, k, v);
  }
  return { tree, node: ex.path ? getAt(tree, ex.path) : tree };
}
