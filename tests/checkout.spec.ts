import * as allure from 'allure-js-commons';
import { test, expect } from '../fixtures/pages';
import { products } from '../test-data/products';
import { customers, messages } from '../test-data/checkout';

test.describe('Checkout', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await allure.feature('Checkout');
    await inventoryPage.goto();
  });

  test('user can complete an order', { tag: '@smoke' }, async ({
    inventoryPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    await allure.severity('critical');

    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.addToCart(products.bikeLight);
    // Remember the prices shown on the product list, to check the totals later.
    const prices = [
      await inventoryPage.item(products.backpack).getByTestId('inventory-item-price').textContent(),
      await inventoryPage.item(products.bikeLight).getByTestId('inventory-item-price').textContent(),
    ].map((text) => Number(text?.replace('$', '')));

    await inventoryPage.header.openCart();
    await cartPage.checkout();
    await checkoutInfoPage.fillInfo(customers.valid);
    await checkoutInfoPage.continue();

    // Overview: right products, and the totals add up.
    await expect(checkoutOverviewPage.itemNames).toHaveText([products.backpack, products.bikeLight]);
    const subtotal = await checkoutOverviewPage.getSubtotal();
    const tax = await checkoutOverviewPage.getTax();
    const total = await checkoutOverviewPage.getTotal();
    expect(subtotal).toBeCloseTo(prices[0] + prices[1], 2);
    expect(total).toBeCloseTo(subtotal + tax, 2);

    await checkoutOverviewPage.finish();
    await expect(checkoutCompletePage.completeHeader).toHaveText(messages.orderComplete);
  });

  test('checkout requires a first name', async ({ inventoryPage, cartPage, checkoutInfoPage }) => {
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.header.openCart();
    await cartPage.checkout();

    // Leave the form empty and try to continue.
    await checkoutInfoPage.continue();

    await expect(checkoutInfoPage.errorMessage).toContainText(messages.firstNameRequired);
  });
});
