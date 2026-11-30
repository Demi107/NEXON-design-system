import type { UITree, TemplateName } from '../schema';
import tabRoot from '../../../ai/examples/tab-root.json';
import stageOverview from '../../../ai/examples/stage-overview.json';
import lesson from '../../../ai/examples/lesson.json';
import lessonResult from '../../../ai/examples/lesson-result.json';
import quiz from '../../../ai/examples/quiz.json';
import onboardingBrand from '../../../ai/examples/onboarding-step-brand.json';
import onboardingLight from '../../../ai/examples/onboarding-step-light.json';
import fullscreenDrawing from '../../../ai/examples/fullscreen-drawing.json';
import chat from '../../../ai/examples/chat.json';
import settings from '../../../ai/examples/settings.json';
import statusEmpty from '../../../ai/examples/status-empty.json';
import statusError from '../../../ai/examples/status-error.json';

/**
 * Golden examples: one valid tree per template (ai/examples/*.json).
 * They are the few-shot examples the model sees, and every test and story checks them.
 */
export const goldenExamples: Record<TemplateName, UITree> = {
  'Tab Root': tabRoot as UITree,
  'Stage Overview': stageOverview as UITree,
  Lesson: lesson as UITree,
  'Lesson Result': lessonResult as UITree,
  Quiz: quiz as UITree,
  'Onboarding Step - Brand': onboardingBrand as UITree,
  'Onboarding Step - Light': onboardingLight as UITree,
  'Fullscreen Drawing': fullscreenDrawing as UITree,
  Chat: chat as UITree,
  Settings: settings as UITree,
  'Status - Empty': statusEmpty as UITree,
  'Status - Error': statusError as UITree,
};

/* Short names kept for stories, tests and the AI Playground. */
export const homeExample = goldenExamples['Tab Root'];
export const quizExample = goldenExamples.Quiz;
export const lessonExample = goldenExamples.Lesson;
export const chatExample = goldenExamples.Chat;
export const settingsExample = goldenExamples.Settings;
export const examples = { homeExample, quizExample, lessonExample, chatExample, settingsExample };
