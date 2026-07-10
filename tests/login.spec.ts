import { test, expect } from '../src/fixtures';
import { USERS, ERROR_MESSAGES } from '../src/data/test-data';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user can log in successfully', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await inventoryPage.expectLoaded();
  });

  test('locked out user sees an error message', async ({ loginPage }) => {
    await loginPage.login(USERS.lockedOut.username, USERS.lockedOut.password);
    await loginPage.expectErrorMessage(ERROR_MESSAGES.lockedOut);
  });

  test('invalid credentials are rejected', async ({ loginPage }) => {
    await loginPage.login(USERS.invalid.username, USERS.invalid.password);
    await loginPage.expectErrorMessage(ERROR_MESSAGES.invalidCredentials);
  });

  test('empty username shows a validation error', async ({ loginPage }) => {
    await loginPage.login('', USERS.standard.password);
    await loginPage.expectErrorMessage(ERROR_MESSAGES.missingUsername);
  });

  test('user stays on login page after failed login', async ({ loginPage, page }) => {
    await loginPage.login(USERS.invalid.username, USERS.invalid.password);
    await expect(page).toHaveURL('/');
  });
});
