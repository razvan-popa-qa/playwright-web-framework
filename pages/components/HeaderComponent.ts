import { test, type Page, type Locator } from '@playwright/test';

/**
 * The header bar that appears on every page after login:
 * burger menu (with Logout), the logo, and the shopping cart icon.
 *
 * It is a "component object" rather than a page object: it is not a page of its
 * own, so pages that show it simply create one (see InventoryPage, CartPage).
 */
export class HeaderComponent {
  readonly page: Page;
  readonly menuButton: Locator;
  readonly logoutLink: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    // The menu button has no data-test attribute, so we use its accessible role and name.
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    this.logoutLink = page.getByTestId('logout-sidebar-link');
    this.cartLink = page.getByTestId('shopping-cart-link');
    // The little red number on the cart icon. It only exists when the cart is not empty.
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  async openCart(): Promise<void> {
    // test.step groups the actions inside it under one readable name
    // in the Playwright HTML report, the trace viewer and the Allure report.
    await test.step('Open the cart', async () => {
      await this.cartLink.click();
    });
  }

  async logout(): Promise<void> {
    await test.step('Log out', async () => {
      await this.menuButton.click();
      await this.logoutLink.click();
    });
  }
}
