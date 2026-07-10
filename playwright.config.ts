import { defineConfig, devices } from '@playwright/test';

/**
 * Framework configuration.
 * - Runs fully parallel locally; retries + single worker throttling handled for CI.
 * - baseURL keeps page objects free of hardcoded URLs.
 * - Trace + screenshot captured automatically on failure (great for debugging & reports).
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI, // fail CI if a test.only slips into the codebase
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ['html', { open: 'never' }],
    ['list'],
  ],
  use: {
    baseURL: 'https://www.saucedemo.com',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
  ],
});
