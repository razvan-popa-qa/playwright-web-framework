import * as allure from 'allure-js-commons';
import { test, expect } from '../fixtures/pages';
import { products } from '../test-data/products';

// These tests start logged in, thanks to the saved state from tests/auth.setup.ts.
test.describe('Inventory', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await allure.feature('Inventory');
    await inventoryPage.goto();
  });

  test('shows all six products', { tag: '@smoke' }, async ({ inventoryPage }) => {
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('sorts products by price, low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');

    const prices = await inventoryPage.getProductPrices();
    // A copy of the list, sorted by us. If the page sorted correctly, both match.
    const expected = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(expected);
  });

  test('sorts products by name, Z to A', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('za');

    const names = await inventoryPage.getProductNames();
    const expected = [...names].sort().reverse();
    expect(names).toEqual(expected);
  });

  test('adding and removing a product updates the cart badge', async ({ inventoryPage }) => {
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.addToCart(products.bikeLight);
    await expect(inventoryPage.header.cartBadge).toHaveText('2');

    await inventoryPage.removeFromCart(products.backpack);
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
  });
});
