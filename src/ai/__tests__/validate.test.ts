import { validateTree } from '../validate';
import { examples } from '../examples';
import type { UITree } from '../schema';

const rules = (t: UITree) => validateTree(t).issues.filter((i) => i.level === 'error').map((i) => i.rule);

describe('validateTree', () => {
  it.each(Object.entries(examples))('%s is valid', (_, tree) => {
    const r = validateTree(tree);
    expect(r.issues.filter((i) => i.level === 'error')).toEqual([]);
    expect(r.valid).toBe(true);
  });

  it('rejects unknown templates', () => {
    expect(rules({ template: 'Dashboard' as never })).toEqual(['unknown-template']);
  });

  it('requires required slots', () => {
    expect(rules({ template: 'Chat', slots: {} })).toContain('slot-required');
  });

  it('rejects slots the template does not have', () => {
    expect(rules({ ...examples.chatExample, slots: { ...examples.chatExample.slots, Footer: [] } })).toContain('unknown-slot');
  });

  it('enforces slot accepts', () => {
    expect(rules({ template: 'Chat', slots: { Messages: [{ component: 'Button', props: { Label: 'Go' } }] } })).toContain('slot-accepts');
  });

  it('enforces max children', () => {
    const t: UITree = { ...examples.lessonExample, slots: { ...examples.lessonExample.slots, Instruction: [{ text: 'One', style: 'body/lg' }, { text: 'Two', style: 'body/lg' }] } };
    expect(rules(t)).toContain('slot-max');
  });

  it('rejects unknown components and variant values', () => {
    expect(rules({ template: 'Tab Root', slots: { Sections: [{ component: 'Carousel' }] } })).toContain('unknown');
    expect(rules({ template: 'Tab Root', slots: { Sections: [{ component: 'Chip', props: { Label: 'Hi', Size: 'XL' } }] } })).toContain('variant-value');
  });

  it('rejects non-token text styles, spacing and icons', () => {
    expect(rules({ ...examples.lessonExample, slots: { ...examples.lessonExample.slots, Instruction: [{ text: 'Hi', style: '18px bold' }] } })).toContain('token-only');
    expect(rules({ template: 'Tab Root', slots: { Sections: [{ stack: 'wrap', gap: 'space/7' as never, children: [] }] } })).toContain('token-only');
    expect(rules({ template: 'Settings', slots: { Groups: [{ component: 'List Row', props: { Label: 'X', 'Leading glyph': 'Icon/rocket' } }] } })).toContain('icon');
  });

  it('allows only one main CTA per layer', () => {
    const t: UITree = { template: 'Tab Root', slots: { Sections: [{ component: 'Lesson Card', props: { Title: 'a' }, action: { id: 'open_lesson', params: { lessonId: '1-1' } } }] } };
    expect(rules(t)).toEqual([]);
    const two: UITree = { ...examples.quizExample, slots: { Question: [...examples.quizExample.slots!.Question, { component: 'Button', props: { Label: 'Skip' } }] } };
    expect(rules(two)).toEqual(expect.arrayContaining(['one-main-cta']));
  });

  it('only allows overlays in the overlay layer', () => {
    expect(rules({ ...examples.homeExample, overlay: [{ component: 'Chip', props: { Label: 'x' } }] })).toContain('overlay');
    expect(rules({ ...examples.homeExample, overlay: [{ pattern: 'Modal Overlay', props: { Title: 'Doing great!' } }] })).toEqual([]);
  });
});

describe('Button contract rules', () => {
  const brand = (extra: object = {}): UITree => ({ template: 'Onboarding Step - Brand', fixed: { 'CTA Zone': { Tone: 'On Brand', 'Primary action': { Label: 'Next', action: { id: 'next_step' } } } }, slots: { Illustration: [{ slot: 'mascot' }] }, ...extra });
  it('accepts a correct brand screen', () => {
    expect(rules(brand())).toEqual([]);
  });
  it('button-surface: CTA tone must match the template surface', () => {
    expect(rules(brand({ fixed: { 'CTA Zone': { Tone: 'Light' } } }))).toContain('button-surface');
    expect(rules({ ...examples.quizExample, fixed: { ...examples.quizExample.fixed, 'CTA Zone': { Tone: 'On Brand' } } })).toContain('button-surface');
  });
  it('button-kid-size and one-icon', () => {
    const t: UITree = { template: 'Status - Empty', slots: {} };
    const sizeIssues = validateTree({ ...t, template: 'Tab Root', slots: { Sections: [{ component: 'Button', props: { Type: 'Primary', Size: 'M', Label: 'Go' } }] } }).issues.map((i) => i.rule);
    expect(sizeIssues).toContain('button-kid-size');
    const iconIssues = validateTree({ template: 'Tab Root', slots: { Sections: [{ component: 'Button', props: { Type: 'Secondary', Label: 'Go', 'Leading glyph': 'Icon/star', 'Trailing glyph': 'Icon/arrow-right' } }] } }).issues.map((i) => i.rule);
    expect(iconIssues).toContain('button-one-icon');
  });
  it('kid-copy counts words', () => {
    const r = validateTree({ template: 'Tab Root', slots: { Sections: [{ component: 'Button', props: { Type: 'Tertiary', Label: 'Go to next one' } }] } });
    expect(r.issues.map((i) => i.rule)).toContain('kid-copy');
  });
});

describe('actions (screen-rules.json)', () => {
  const rulesOf = (t: UITree) => validateTree(t).issues.filter((i) => i.level === 'error').map((i) => i.rule);
  it('every golden example passes with zero issues', async () => {
    const { goldenExamples } = await import('../examples');
    for (const [name, tree] of Object.entries(goldenExamples)) expect(validateTree(tree).issues, name).toEqual([]);
  });
  it('interactive elements need an action', () => {
    expect(rulesOf({ template: 'Tab Root', slots: { Sections: [{ component: 'Lesson Card', props: { Title: 'a' } }] } })).toContain('action-required');
    expect(rulesOf({ ...examples.quizExample, fixed: { ...examples.quizExample.fixed, 'CTA Zone': { Actions: 'Single', Tone: 'Light', 'Primary action': { Label: 'Check' } } } })).toContain('action-required');
  });
  it('blocks invented features and actions from other screens', () => {
    expect(rulesOf({ template: 'Tab Root', slots: { Sections: [{ component: 'Lesson Card', props: { Title: 'a' }, action: { id: 'share_with_friends' } }] } })).toContain('action-unknown');
    expect(rulesOf({ template: 'Tab Root', slots: { Sections: [{ component: 'Lesson Card', props: { Title: 'a' }, action: { id: 'submit_drawing' } }] } })).toContain('action-not-allowed');
  });
  it('checks action params', () => {
    expect(rulesOf({ template: 'Tab Root', slots: { Sections: [{ component: 'Lesson Card', props: { Title: 'a' }, action: { id: 'open_lesson' } }] } })).toContain('action-params');
    expect(rulesOf({ template: 'Settings', slots: { Groups: [{ component: 'List Row', props: { Label: 'X', Trailing: 'Toggle' }, action: { id: 'toggle_setting', params: { key: 'wifi' } } }] } })).toContain('action-params');
  });
});

describe('Button v2 (Type x Appearance)', () => {
  const rules = (template: string, props: Record<string, unknown>) => validateTree({ template: template as never, slots: template === 'Tab Root' ? { Sections: [{ component: 'Button', props }] } : { Illustration: [{ slot: 'mascot' }] } as never }).issues.map((i) => i.rule);
  it('Inverse only on bg/brand', () => {
    expect(rules('Tab Root', { Type: 'Secondary', Appearance: 'Inverse', Label: 'Leave' })).toContain('button-surface');
    expect(rules('Tab Root', { Type: 'Tertiary', Appearance: 'Default', Label: 'Skip' })).not.toContain('button-surface');
  });
  it('Social only in parent/auth areas, Default only', () => {
    expect(rules('Tab Root', { Type: 'Social', Label: 'Continue with Apple', 'Leading glyph': 'Logo/Apple' })).toContain('button-social');
    expect(rules('Tab Root', { Type: 'Social', Label: 'Continue with Apple', 'Leading glyph': 'Logo/Apple' })).not.toContain('icon');
  });
  it('Logo glyphs are not icons for other props', () => {
    expect(rules('Tab Root', { Type: 'Tertiary', Label: 'Skip', 'Trailing glyph': 'Logo/Apple' })).toContain('icon');
  });
  it('runtime states are not for the AI', () => {
    expect(rules('Tab Root', { Type: 'Tertiary', Label: 'Skip', State: 'Loading' })).toContain('button-runtime-state');
  });
  it('old Variant values are rejected', () => {
    expect(rules('Tab Root', { Type: 'Ghost', Label: 'Skip' })).toContain('variant-value');
  });
});
