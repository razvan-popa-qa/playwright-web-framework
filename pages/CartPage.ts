import { test, type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { HeaderComponent } from './components/HeaderComponent';

/** The shopping cart: /cart.html */
export class CartPage extends BasePage {
  readonly path = '/cart.html';
  readonly header: HeaderComponent;
  readonly items: Locator;
  readonly itemNames: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.items = page.getByTestId('inventory-item');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.checkoutButton = page.getByTestId('checkout');
    this.continueShoppingButton = page.getByTestId('continue-shopping');
  }

  async removeItem(productName: string): Promise<void> {
    await test.step(`Remove "${productName}" from the cart page`, async () => {
      await this.items
        .filter({ has: this.page.getByText(productName, { exact: true }) })
        .getByRole('button', { name: 'Remove' })
        .click();
    });
  }

  async checkout(): Promise<void> {
    await test.step('Go to checkout', async () => {
      await this.checkoutButton.click();
    });
  }
}
