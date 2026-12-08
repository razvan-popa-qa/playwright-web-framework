import { test as setup, expect } from '../fixtures/pages';
import { users } from '../test-data/users';
import { AUTH_FILE } from '../config/env';

/**
 * Logs in once, before all other tests, and saves the browser's cookies to a file.
 *
 * The browser projects in playwright.config.ts load that file (`storageState`),
 * so every test starts already logged in, without going through the login page.
 * That makes tests faster, and a broken login page only fails the login tests.
 *
 * This runs as its own "setup" project; the browser projects depend on it.
 */

setup('log in as standard user', async ({ page, loginPage, inventoryPage }) => {
  await loginPage.goto();
  await loginPage.login(users.standard.username, users.standard.password);
  // Wait until login really finished before saving the state.
  await expect(inventoryPage.title).toHaveText('Products');
  await page.context().storageState({ path: AUTH_FILE });
});
