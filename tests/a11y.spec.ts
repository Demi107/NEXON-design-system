import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { stories, openStory } from './stories';

/** Axe rules that do not apply to isolated stories (no page landmarks / title around a single component). */
const PAGE_LEVEL = ['region', 'landmark-one-main', 'page-has-heading-one', 'document-title', 'html-has-lang'];

for (const theme of ['light', 'dark']) for (const s of stories) {
  test(`a11y ${theme}: ${s.title} / ${s.name}`, async ({ page }) => {
    await openStory(page, s.id, theme === 'dark' ? 'theme:dark' : '');
    const r = await new AxeBuilder({ page }).include('#storybook-root').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).disableRules(PAGE_LEVEL).analyze();
    const found = r.violations.map((v) => `${v.id} (${v.impact}): ${v.help} - ${v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(' | ')}`);
    expect(found).toEqual([]);
  });
}
