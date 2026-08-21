import { type Page, type TestInfo } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import { type Result } from 'axe-core';


// Accessibility scan helper built on axe-core.
// Scans the current page against WCAG 2.1 A and AA rules (the 2.1 tags extend
// the 2.0 ones, so both sets are included) and returns the violations found.

export async function runAccessibilityScan(page: Page): Promise<Result[]> {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  return results.violations;
}

/** Attaches the full violation report to the Playwright HTML report for debugging. */
export async function attachViolations(testInfo: TestInfo, violations: Result[]): Promise<void> {
  await testInfo.attach('accessibility-violations', {
    body: JSON.stringify(violations, null, 2),
    contentType: 'application/json',
  });
}
