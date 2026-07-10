import { test } from '../src/fixtures';
import { PRODUCTS } from '../src/data/test-data';

test.describe('Shopping cart', () => {
  test('adding a product updates the cart badge', async ({ loggedIn, inventoryPage }) => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.expectCartCount(1);
  });

  test('added product appears in the cart', async ({ loggedIn, inventoryPage, cartPage }) => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.openCart();
    await cartPage.expectItemInCart(PRODUCTS.backpack);
  });

  test('multiple products can be added to the cart', async ({ loggedIn, inventoryPage, cartPage }) => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.addProductToCart(PRODUCTS.bikeLight);
    await inventoryPage.expectCartCount(2);
    await inventoryPage.openCart();
    await cartPage.expectItemCount(2);
  });

  test('removing a product empties the cart', async ({ loggedIn, inventoryPage, cartPage }) => {
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.openCart();
    await cartPage.removeItem(PRODUCTS.backpack);
    await cartPage.expectItemCount(0);
  });
});
