import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import {
  CheckoutInfoPage,
  CheckoutOverviewPage,
  CheckoutCompletePage,
} from '../pages/CheckoutPages';

/**
 * Custom fixtures.
 *
 * A fixture is something Playwright prepares for a test and hands over as an
 * argument, like the built-in `page`. Here we add one fixture per page object,
 * so tests can write:
 *
 *     test('...', async ({ inventoryPage }) => { ... })
 *
 * instead of `const inventoryPage = new InventoryPage(page)` in every test.
 * Playwright only creates the fixtures a test actually asks for.
 *
 * Tests import `test` and `expect` from this file instead of '@playwright/test'.
 */
type PageFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutInfoPage: CheckoutInfoPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  checkoutCompletePage: CheckoutCompletePage;
};

export const test = base.extend<PageFixtures>({
  // `use` hands the object to the test. Code after `await use(...)` would run
  // after the test finishes (teardown); these fixtures need none.
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutInfoPage: async ({ page }, use) => {
    await use(new CheckoutInfoPage(page));
  },
  checkoutOverviewPage: async ({ page }, use) => {
    await use(new CheckoutOverviewPage(page));
  },
  checkoutCompletePage: async ({ page }, use) => {
    await use(new CheckoutCompletePage(page));
  },
});

export { expect } from '@playwright/test';
