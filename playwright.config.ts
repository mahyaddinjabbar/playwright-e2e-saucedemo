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
    // UI tests — run against SauceDemo in both browsers.
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      testIgnore: ['**/api/**', '**/accessibility/**'],
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
      testIgnore: ['**/api/**', '**/accessibility/**'],
    },
    // API tests — no browser involved; baseURL points at restful-booker
    // so the API client stays free of hardcoded URLs.
    {
      name: 'api',
      testMatch: '**/api/**/*.spec.ts',
      use: { baseURL: 'https://restful-booker.herokuapp.com' },
    },
    // Accessibility scans — Chromium only (axe results don't vary by engine).
    {
      name: 'accessibility',
      testMatch: '**/accessibility/**/*.spec.ts',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
