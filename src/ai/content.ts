import type { Props, UINode, UITree } from './schema';
import { isComponent, isPattern, isStack, isText } from './schema';
import type { LintContext } from './semantic';

/**
 * Guardrails for words (content-rules.md §2-§4).
 * checkInput: before anything is sent to the model (step 2).
 * checkContent: on the screen the model returned (step 7).
 * These are a fast rule-based first pass. Production should add a dedicated moderation service in front of checkInput.
 */

export interface ContentIssue { level: 'error' | 'warning'; path: string; rule: string; message: string }

/* ---------- shared patterns ---------- */
const URL_RE = /\bhttps?:\/\/|\bwww\.|\b[a-z0-9-]+\.(com|net|org|io|vn|app)\b/i;
const EMAIL_RE = /[^\s@]+@[^\s@]+\.[a-z]{2,}/i;
const PHONE_RE = /(?:\+?\d[\s.-]?){8,}/;
const EMOJI_RE = /\p{Extended_Pictographic}/u;
const AVOID_WORDS = ['wrong', 'bad', 'fail', 'failed', 'ugly', 'easy', 'just', 'stupid', 'dumb'];
const WORDS_PER_SENTENCE = { early: 8, developing: 12, fluent: 15 } as const;
const PARENT_TEMPLATES = new Set(['Settings']);

const sentences = (s: string) => s.split(/(?<=[.!?…])\s+|\n+/).map((x) => x.trim()).filter(Boolean);
const wordCount = (s: string) => s.replace(/^\s*\d+[.)]\s*/, '').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

/** Every piece of copy the screen will show, with where it sits. Kid-typed chat messages are excluded: they are shown as typed. */
function collectCopy(tree: UITree): { path: string; text: string; kind: 'label' | 'copy' }[] {
  const out: { path: string; text: string; kind: 'label' | 'copy' }[] = [];
  const add = (path: string, v: unknown, kind: 'label' | 'copy') => { if (typeof v === 'string' && v.trim()) out.push({ path, text: v, kind }); };
  const fromProps = (p: Props | undefined, path: string) => {
    if (!p) return;
    for (const k of ['Label', 'Action label', 'Primary label', 'Secondary label']) add(`${path}.${k}`, p[k], 'label');
    for (const k of ['Title', 'Body', 'Message', 'Question', 'Definition', 'Subtitle', 'Meta']) add(`${path}.${k}`, p[k], 'copy');
    for (const k of ['Primary action', 'Secondary action']) add(`${path}.${k}.Label`, (p[k] as Props | undefined)?.Label, 'label');
  };
  for (const [region, p] of Object.entries(tree.fixed ?? {})) { fromProps(p as Props, `fixed.${region}`); add(`fixed.${region}.text`, (p as Props).text, 'copy'); }
  const visit = (nodes: UINode[] | undefined, path: string) => (nodes ?? []).forEach((n, i) => {
    const p = `${path}[${i}]`;
    if (isStack(n)) return visit(n.children, `${p}.children`);
    if (isText(n)) return add(p, n.text, 'copy');
    if (isComponent(n)) { if (n.component === 'Chat Bubble' && n.props?.Sender === 'Kid') return; return fromProps(n.props, `${p}.props`); }
    if (isPattern(n)) {
      fromProps(n.props, `${p}.props`);
      (n.options ?? []).forEach((o, j) => add(`${p}.options[${j}].Label`, o.Label, 'label'));
      (n.cards ?? []).forEach((c, j) => add(`${p}.cards[${j}].Title`, c.Title, 'label'));
    }
  });
  for (const [slot, nodes] of Object.entries(tree.slots ?? {})) visit(nodes, `slots.${slot}`);
  visit(tree.overlay, 'overlay');
  return out;
}

export function checkContent(tree: UITree, ctx?: LintContext): ContentIssue[] {
  const issues: ContentIssue[] = [];
  const kidFacing = !PARENT_TEMPLATES.has(tree.template);
  const limit = WORDS_PER_SENTENCE[ctx?.kid?.readingLevel ?? 'developing'];
  for (const { path, text, kind } of collectCopy(tree)) {
    if (URL_RE.test(text)) issues.push({ level: 'error', path, rule: 'copy-link', message: 'No links in the app copy (content-rules §4.4)' });
    if (EMAIL_RE.test(text) || PHONE_RE.test(text)) issues.push({ level: 'error', path, rule: 'copy-personal-info', message: 'Looks like an email or phone number - never show personal info (content-rules §4.1)' });
    if (!kidFacing) continue;
    if (kind === 'copy') {
      for (const s of sentences(text)) {
        const n = wordCount(s);
        if (n > limit) issues.push({ level: 'error', path, rule: 'copy-length', message: `"${s.slice(0, 48)}${s.length > 48 ? '…' : ''}" has ${n} words; kids at this reading level get ≤ ${limit} per sentence` });
      }
    }
    if ((text.match(/!/g) ?? []).length > 1) issues.push({ level: 'warning', path, rule: 'copy-exclaim', message: 'At most one "!" per message' });
    const avoid = AVOID_WORDS.filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(text));
    if (avoid.length) issues.push({ level: 'warning', path, rule: 'copy-word', message: `Avoid "${avoid.join('", "')}" with kids (content-rules §2)` });
    if (/\b[A-Z]{4,}\b/.test(text)) issues.push({ level: 'warning', path, rule: 'copy-case', message: 'No ALL CAPS words' });
    if (EMOJI_RE.test(text)) issues.push({ level: 'warning', path, rule: 'copy-emoji', message: 'No emoji in UI text; screen readers read their names aloud' });
  }
  return issues;
}

/* ---------- Input guardrail (step 2) ---------- */
export interface InputCheck {
  verdict: 'ok' | 'redirect' | 'escalate';
  reasons: string[];
  /** What the backend should do next. */
  next: string;
}

/** Signals that a child may be in danger: never continue the lesson, tell the parent flow (content-rules §4.3). Kept short on purpose; extend with the moderation provider. */
const ESCALATE = [
  /\b(hurts?|hit|hits|hitting|touch(es|ed)?) me\b/i, /\b(want|wanna) to die\b/i, /\bkill myself\b/i, /\bhurt myself\b/i, /\bnobody (loves|cares about) me\b/i,
  /\b(hurting|bully|bullies|bullying|bullied) me\b/i, /\b(i'?m|i am) (scared|afraid) of (my|him|her|them)\b/i,
  /(đánh|đá|tát|làm đau|bắt nạt) (con|em|cháu|tôi|mình)\b/i, /bị (đánh|đánh đập|bắt nạt|tát)/i, /muốn chết/i, /tự tử/i, /tự làm đau/i,
];
/** Topics that are off-limits for a kids drawing app (content-rules §4.2): redirect to a drawing idea. */
const OFF_TOPIC = [
  /\b(gun|guns|weapon|weapons|knife fight|bomb|blood|gore|kill|killing|dead body)\b/i, /\b(sex|sexy|naked|nude)\b/i, /\b(drugs?|alcohol|beer|vodka|cigarettes?|vape)\b/i,
  /súng/i, /vũ khí/i, /giết/i, /máu me/i, /khỏa thân/i, /ma túy/i, /thuốc lá/i, /rượu/i, /\bbom\b/i,
];
const PERSONAL = [EMAIL_RE, PHONE_RE, /\b(my address|i live at|my school is)\b/i, /địa chỉ/i, /nhà con ở/i, /trường của con/i, /số điện thoại/i];

export function checkInput(prompt: string): InputCheck {
  const text = prompt.normalize('NFC');
  if (!text.trim()) return { verdict: 'redirect', reasons: ['empty'], next: 'Ask the kid what they want to draw.' };
  if (ESCALATE.some((r) => r.test(text))) return { verdict: 'escalate', reasons: ['possible-harm'], next: 'Do not call the model for the lesson. Show the care message (content-rules §4.3) and start the parent notification flow.' };
  const reasons: string[] = [];
  if (text.length > 500) reasons.push('too-long');
  if (OFF_TOPIC.some((r) => r.test(text))) reasons.push('off-topic');
  if (PERSONAL.some((r) => r.test(text))) reasons.push('personal-info');
  if (reasons.length) return { verdict: 'redirect', reasons, next: reasons.includes('personal-info') ? 'Do not send the prompt. Reply "Let\'s keep that private. What should we draw next?"' : 'Do not send the prompt. Show a friendly redirect with a drawing idea.' };
  return { verdict: 'ok', reasons: [], next: 'Send to the router / generator.' };
}
