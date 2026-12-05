import { test, expect } from '@playwright/test';
import { stories, templates, openStory } from './stories';

/**
 * Visual regression: one screenshot per story (+ templates at 320 and 430) compared with tests/__screenshots__.
 * Baselines must come from the same browser image as CI, so they are made by the "Visual baselines" workflow, never locally.
 */
test.skip(!process.env.CI && !process.env.VISUAL, 'Visual baselines are CI-only (set VISUAL=1 to run locally)');

for (const s of stories) {
  test(`visual: ${s.id}`, async ({ page }) => {
    await openStory(page, s.id);
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`${s.id}.png`);
  });
}
for (const width of [320, 430]) {
  for (const s of templates) {
    test(`visual ${width}: ${s.id}`, async ({ page }) => {
      await page.setViewportSize({ width: width + 200, height: 1000 });
      await openStory(page, s.id, `device:${width}`);
      await expect(page.locator('#storybook-root')).toHaveScreenshot(`${s.id}--${width}.png`);
    });
  }
}
