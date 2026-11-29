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
    const t: UITree = { template: 'Tab Root', slots: { Sections: [{ component: 'Lesson Card', props: { Title: 'a' } }] } };
    expect(rules(t)).toEqual([]);
    const two: UITree = { ...examples.quizExample, slots: { Question: [...examples.quizExample.slots!.Question, { component: 'Button', props: { Label: 'Skip' } }] } };
    expect(rules(two)).toEqual(expect.arrayContaining(['one-main-cta']));
  });

  it('only allows overlays in the overlay layer', () => {
    expect(rules({ ...examples.homeExample, overlay: [{ component: 'Chip', props: { Label: 'x' } }] })).toContain('overlay');
    expect(rules({ ...examples.homeExample, overlay: [{ pattern: 'Modal Overlay', props: { Title: 'Doing great!' } }] })).toEqual([]);
  });
});
