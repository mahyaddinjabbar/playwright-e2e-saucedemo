import { test as base } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { InventoryPage } from './pages/InventoryPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { BookingApiClient } from './api/BookingApiClient';
import { USERS } from './data/test-data';


// Custom fixtures — the idiomatic Playwright replacement for a BaseTest class.
// Tests receive ready-to-use page objects, and `loggedIn` gives an
// authenticated starting state without repeating login steps in every test.

type Fixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  /** Ready-to-use restful-booker client built on the built-in `request` fixture. */
  bookingApi: BookingApiClient;
  /** Starts the test already logged in as the standard user, on the inventory page. */
  loggedIn: void;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  bookingApi: async ({ request }, use) => {
    await use(new BookingApiClient(request));
  },
  loggedIn: async ({ loginPage, inventoryPage }, use) => {
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await inventoryPage.expectLoaded();
    await use();
  },
});

export { expect } from '@playwright/test';
