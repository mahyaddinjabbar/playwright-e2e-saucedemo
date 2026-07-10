import { test, expect } from '../src/fixtures';
import { PRODUCTS, CHECKOUT_INFO } from '../src/data/test-data';

test.describe('Checkout', () => {
  test('full purchase flow: add to cart -> checkout -> order confirmed', async ({
    loggedIn,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.addProductToCart(PRODUCTS.boltTShirt);
    await inventoryPage.openCart();

    await cartPage.expectItemCount(2);
    await cartPage.proceedToCheckout();

    await checkoutPage.fillCustomerInfo(
      CHECKOUT_INFO.firstName,
      CHECKOUT_INFO.lastName,
      CHECKOUT_INFO.postalCode,
    );
    await checkoutPage.expectTotalVisible();
    await checkoutPage.finishOrder();
    await checkoutPage.expectOrderConfirmed();
  });

  test('checkout requires customer information', async ({
    loggedIn,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();

    // Submit with empty form
    await checkoutPage.continueButton.click();
    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
  });
});

test.describe('Product sorting', () => {
  test('products sort by name Z to A', async ({ loggedIn, inventoryPage }) => {
    await inventoryPage.sortBy('za');
    const names = await inventoryPage.getProductNames();
    const sorted = [...names].sort().reverse();
    expect(names).toEqual(sorted);
  });
});
