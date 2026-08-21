import { test, expect } from '../../src/fixtures';
import { runAccessibilityScan, attachViolations } from '../../src/utils/accessibility';
import { A11Y_BASELINE } from '../../src/data/a11y-baseline';
import { PRODUCTS } from '../../src/data/test-data';
import { type Result } from 'axe-core';

// Accessibility scans (WCAG 2.1 A + AA) for the core SauceDemo pages.
//
// SauceDemo ships with pre-existing violations we cannot fix. Rather than
// weakening assertions to force a pass, each page asserts against the known
// baseline in src/data/a11y-baseline.ts: the test fails only if a rule
// violation appears that is NOT already in the baseline. The full axe report
// is attached to the HTML report whenever violations are present.
//
// Known violations (as of 2026-08-21):
// - inventory page: `select-name` — the product sort dropdown is a bare
//   <select> with no label/aria-label, so screen readers announce it without
//   a name (WCAG 4.1.2 Name, Role, Value).
// The login and cart pages currently scan clean.

async function expectNoNewViolations(
  violations: Result[],
  baseline: readonly string[],
  testInfo: Parameters<typeof attachViolations>[0],
): Promise<void> {
  if (violations.length > 0) {
    await attachViolations(testInfo, violations);
  }
  const newViolations = violations
    .filter((violation) => !baseline.includes(violation.id))
    .map((violation) => `${violation.id}: ${violation.help}`);
  expect(newViolations).toEqual([]);
}

test.describe('Accessibility', () => {
  test('login page has no violations beyond the known baseline', async ({ loginPage, page }, testInfo) => {
    await loginPage.goto();
    await expect(loginPage.loginButton).toBeVisible();
    const violations = await runAccessibilityScan(page);
    await expectNoNewViolations(violations, A11Y_BASELINE.login, testInfo);
  });

  test('inventory page has no violations beyond the known baseline', async ({ loggedIn, page }, testInfo) => {
    const violations = await runAccessibilityScan(page);
    await expectNoNewViolations(violations, A11Y_BASELINE.inventory, testInfo);
  });

  test('cart page has no violations beyond the known baseline', async ({ loggedIn, inventoryPage, cartPage, page }, testInfo) => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.openCart();
    await cartPage.expectItemInCart(PRODUCTS.backpack);
    const violations = await runAccessibilityScan(page);
    await expectNoNewViolations(violations, A11Y_BASELINE.cart, testInfo);
  });
});
