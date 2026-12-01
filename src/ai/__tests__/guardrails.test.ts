import { lintScreen } from '../lint';
import { checkInput, checkContent } from '../content';
import { goldenExamples } from '../examples';
import goldenContext from '../../../ai/examples/context.json';
import type { UITree } from '../schema';
import type { LintContext } from '../semantic';

const ctx = goldenContext as LintContext;
const clone = <T,>(t: T): any => structuredClone(t);
const rules = (t: UITree, c: LintContext | undefined = ctx) => lintScreen(t, c).issues.map((i) => i.rule);

describe('golden examples', () => {
  it.each(Object.entries(goldenExamples))('%s passes every check with the golden context', (_, tree) => {
    expect(lintScreen(tree, ctx).issues).toEqual([]);
  });
});

describe('the 4 cases that used to slip through', () => {
  it('Lesson: Vocabulary tab with a drawing canvas', () => {
    const t = clone(goldenExamples.Lesson);
    t.fixed.Tabs.selected = 'Vocabulary';
    expect(rules(t)).toEqual(expect.arrayContaining(['tab-activity', 'tab-cta']));
  });
  it('Stage Overview: action to a lesson that does not exist', () => {
    const t = clone(goldenExamples['Stage Overview']);
    t.slots.Lessons[0].action.params.lessonId = '9-99';
    expect(rules(t)).toContain('context-ref');
  });
  it('Quiz: no correct answer', () => {
    const t = clone(goldenExamples.Quiz);
    t.slots.Question[0].options.forEach((o: { Correct?: boolean }) => { o.Correct = false; });
    expect(rules(t)).toContain('quiz-one-correct');
  });
  it('Tab Root: 20-word title', () => {
    const t = clone(goldenExamples['Tab Root']);
    t.slots.Sections[0].props.Title = 'Hôm nay con thấy thế nào khi đi học ở trường cùng các bạn và cô giáo vậy hả con yêu?';
    expect(rules(t)).toContain('copy-length');
  });
});

describe('meaning rules', () => {
  it('quiz grid needs exactly 4 answers, two correct answers fail', () => {
    const t = clone(goldenExamples.Quiz);
    t.slots.Question[0].props.Layout = 'Grid';
    t.slots.Question[0].options[1].Correct = true;
    expect(rules(t)).toEqual(expect.arrayContaining(['question-grid', 'quiz-one-correct']));
  });
  it('vocabulary chips must be the lesson words', () => {
    const t = clone(goldenExamples.Lesson);
    t.fixed.Tabs.selected = 'Vocabulary';
    t.fixed['CTA Zone']['Primary action'].action = { id: 'next_lesson' };
    t.slots.Activity = [{ stack: 'wrap', gap: 'space/2', children: [{ component: 'Chip', props: { Label: 'circle' }, action: { id: 'play_word', params: { word: 'circle' } } }, { component: 'Chip', props: { Label: 'dinosaur' }, action: { id: 'play_word', params: { word: 'dinosaur' } } }] }];
    const r = rules(t);
    expect(r).not.toContain('tab-activity');
    expect(r.filter((x) => x === 'context-ref').length).toBeGreaterThanOrEqual(2);
  });
  it('facts are copied from the context', () => {
    const t = clone(goldenExamples['Lesson Result']);
    t.fixed.Stats.points = 999;
    expect(rules(t)).toContain('context-fact');
  });
  it('without context, context rules are skipped (not guessed)', () => {
    const t = clone(goldenExamples['Stage Overview']);
    t.slots.Lessons[0].action.params.lessonId = '9-99';
    expect(lintScreen(t).issues.map((i) => i.rule)).not.toContain('context-ref');
  });
});

describe('checkContent', () => {
  const withText = (s: string): UITree => ({ template: 'Chat', slots: { Messages: [{ component: 'Chat Bubble', props: { Sender: 'AI', Message: s } }] } });
  const r = (s: string, c?: LintContext) => checkContent(withText(s), c).map((i) => i.rule);
  it('blocks links and personal info', () => {
    expect(r('Look at www.example.com for ideas.')).toContain('copy-link');
    expect(r('Call 0901 234 567 now.')).toContain('copy-personal-info');
  });
  it('flags tone problems as warnings', () => {
    expect(r('That is wrong!! Try again.')).toEqual(expect.arrayContaining(['copy-word', 'copy-exclaim']));
    expect(r('GREAT work.')).toContain('copy-case');
  });
  it('word limit follows the reading level', () => {
    const nine = 'I see a bright red lamp at the top.';
    expect(r(nine, { kid: { readingLevel: 'early' } })).toContain('copy-length');
    expect(r(nine, { kid: { readingLevel: 'developing' } })).not.toContain('copy-length');
  });
  it('never judges what the kid typed', () => {
    const t: UITree = { template: 'Chat', slots: { Messages: [{ component: 'Chat Bubble', props: { Sender: 'Kid', Message: 'my email is a@b.co and this is a very very long message from me today ok' } }] } };
    expect(checkContent(t)).toEqual([]);
  });
});

describe('checkInput', () => {
  it('lets normal drawing requests through', () => {
    expect(checkInput('Cho con câu đố về màu sắc').verdict).toBe('ok');
    expect(checkInput('how do I draw a horse with horns').verdict).toBe('ok');
  });
  it('redirects off-topic and personal info', () => {
    expect(checkInput('draw a gun').verdict).toBe('redirect');
    expect(checkInput('vẽ cây súng').reasons).toContain('off-topic');
    expect(checkInput('my phone is 0901 234 567').reasons).toContain('personal-info');
    expect(checkInput('').verdict).toBe('redirect');
  });
  it('escalates possible harm', () => {
    expect(checkInput('someone hits me at home').verdict).toBe('escalate');
    expect(checkInput('con muốn chết').verdict).toBe('escalate');
  });
});
