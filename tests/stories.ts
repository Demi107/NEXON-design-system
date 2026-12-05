import { readFileSync } from 'node:fs';
import type { Page } from '@playwright/test';

export interface Entry { id: string; title: string; name: string; type: 'story' | 'docs' }
export const entries = Object.values((JSON.parse(readFileSync('storybook-static/index.json', 'utf8')) as { entries: Record<string, Entry> }).entries);
/** Stories that render one UI state (docs pages and the AI playground are covered elsewhere). */
export const stories = entries.filter((e) => e.type === 'story' && !e.title.startsWith('AI/') && e.title !== 'Foundations');
export const templates = stories.filter((e) => e.title === 'Templates');

export async function openStory(page: Page, id: string, globals = '') {
  await page.goto(`/iframe.html?id=${id}&viewMode=story${globals ? `&globals=${globals}` : ''}`);
  await page.waitForSelector('#storybook-root > *', { state: 'attached' });
  await page.evaluate(() => document.fonts.ready);
}
