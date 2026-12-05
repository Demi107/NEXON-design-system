import { defineConfig } from '@playwright/test';

/**
 * Browser checks against the built Storybook (npm run build-storybook first):
 *  - a11y:   axe (WCAG 2.1 A/AA) on every story
 *  - widths: every template at 320 / 393 / 430 has nothing sticking out of the screen
 *  - visual: screenshot of every story vs the committed baseline (CI only: baselines come from the CI image)
 */
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 4 : 6,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: 'http://localhost:6106', viewport: { width: 800, height: 1000 } },
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.002, animations: 'disabled' } },
  snapshotPathTemplate: '{testDir}/__screenshots__/{arg}{ext}',
  webServer: { command: 'node scripts/serve-static.mjs storybook-static 6106', url: 'http://localhost:6106/index.json', reuseExistingServer: !process.env.CI },
  projects: [
    { name: 'a11y', testMatch: /a11y\.spec\.ts/ },
    { name: 'widths', testMatch: /widths\.spec\.ts/ },
    { name: 'visual', testMatch: /visual\.spec\.ts/ },
  ],
});
