import type { UITree } from '../schema';

/** Valid example trees - same JSON an AI generator returns (design-system.md §8). */
export const homeExample: UITree = {
  template: 'Tab Root',
  fixed: { 'Top Bar': { Title: 'Hi Orion!' }, 'Bottom Nav': { active: 'Home' } },
  slots: {
    Sections: [
      { pattern: 'Section Header', props: { Title: 'How are you today?', Action: 'None' } },
      { stack: 'wrap', gap: 'space/2', children: [
        { component: 'Chip', props: { Size: 'M', State: 'Selected', Label: 'Happy' } },
        { component: 'Chip', props: { Size: 'M', State: 'Default', Label: 'Bored' } },
        { component: 'Chip', props: { Size: 'M', State: 'Default', Label: 'Sleepy' } },
      ] },
      { pattern: 'Card Grid', props: { Title: 'Keep drawing', Layout: 'Grid' }, cards: [
        { Title: 'Play with shapes', State: 'In progress', Progress: 40 },
        { Title: 'Color logic', State: 'Completed' },
        { Title: 'Animals', State: 'Locked' },
        { Title: 'Night sky', State: 'In progress', Progress: 10 },
      ] },
    ],
  },
};

export const quizExample: UITree = {
  template: 'Quiz',
  fixed: {
    'Top Bar': { Title: 'Magic Eye test' },
    'Progress Bar': { Value: 50, Label: 'Question 2 of 4' },
    'CTA Zone': { Actions: 'Single', Tone: 'Light', 'Primary action': { Label: 'Check' } },
  },
  slots: {
    Question: [
      { pattern: 'Question Block', props: { Layout: 'List', Question: 'Which plane is red?' }, options: [
        { Key: 'A', Label: 'The big one', State: 'Selected' },
        { Key: 'B', Label: 'The small one', State: 'Default' },
        { Key: 'C', Label: 'Both of them', State: 'Default' },
      ] },
    ],
  },
};

export const lessonExample: UITree = {
  template: 'Lesson',
  fixed: {
    'Top Bar': { Title: 'Stage 1' },
    'Progress Bar': { Value: 25 },
    'Lesson Picker': { Title: 'Lesson 2', Subtitle: 'The Traffic Light' },
    Tabs: { items: ['Tutorial', 'Practice', 'Vocabulary'], selected: 'Practice' },
    'CTA Zone': { Actions: 'Single', 'Primary action': { Label: 'Submit' } },
  },
  slots: {
    Instruction: [{ text: 'Draw a traffic light with three round lamps.', style: 'body/lg' }],
    Activity: [{ component: 'Practice Canvas', props: { Timer: '05:00' } }, { component: 'Tool Dock', props: { Mode: 'Expanded' } }],
  },
};

export const chatExample: UITree = {
  template: 'Chat',
  slots: {
    Messages: [
      { component: 'Chat Bubble', props: { Sender: 'Kid', Message: 'How do I draw a moon?' } },
      { component: 'Chat Bubble', props: { Sender: 'AI', Message: 'Start with a big yellow circle, then add a smaller dark circle on one side!' } },
    ],
  },
};

export const settingsExample: UITree = {
  template: 'Settings',
  fixed: { Profile: { name: 'Orion', level: 'Level 3', initials: 'OR' } },
  slots: {
    Groups: [
      { pattern: 'Section Header', props: { Title: 'Sound' } },
      { component: 'List Row', props: { Label: 'Background music', Trailing: 'Toggle', Value: 'On', 'Leading glyph': 'Icon/volume' } },
      { component: 'List Row', props: { Label: 'Language', Trailing: 'Chevron', 'Leading glyph': 'Icon/book' } },
    ],
  },
};

export const examples = { homeExample, quizExample, lessonExample, chatExample, settingsExample };
