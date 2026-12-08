import * as allure from 'allure-js-commons';
import { test, expect } from '../fixtures/pages';
import { users } from '../test-data/users';
import { messages } from '../test-data/checkout';

/**
 * Login tests must start logged OUT, so this file switches off the saved
 * login state that every other test uses (see tests/auth.setup.ts).
 */
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await allure.feature('Login'); // groups these tests under "Login" in Allure's Behaviors tab
    await loginPage.goto();
  });

  test('standard user can log in', { tag: '@smoke' }, async ({ loginPage, inventoryPage, page }) => {
    await loginPage.login(users.standard.username, users.standard.password);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('locked out user sees an error', async ({ loginPage, page }) => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);

    await expect(loginPage.errorMessage).toContainText(messages.lockedOut);
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('wrong credentials show an error', async ({ loginPage }) => {
    await loginPage.login(users.invalid.username, users.invalid.password);

    await expect(loginPage.errorMessage).toContainText(messages.invalidCredentials);
  });

  test('user can log out', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.header.logout();

    await expect(loginPage.loginButton).toBeVisible();
  });
});
