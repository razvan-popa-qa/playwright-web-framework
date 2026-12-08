import { test, type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { HeaderComponent } from './components/HeaderComponent';

/** The values of the sort dropdown, as they appear in the page's HTML. */
export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

/** The product list shown after login: /inventory.html */
export class InventoryPage extends BasePage {
  readonly path = '/inventory.html';
  readonly header: HeaderComponent;
  readonly sortDropdown: Locator;
  readonly items: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.sortDropdown = page.getByTestId('product-sort-container');
    // These match every product on the page, not just one.
    this.items = page.getByTestId('inventory-item');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
  }

  /**
   * The product "card" whose name matches. `filter` narrows the list of all
   * products down to the one that contains this text.
   */
  item(productName: string): Locator {
    return this.items.filter({ has: this.page.getByText(productName, { exact: true }) });
  }

  async addToCart(productName: string): Promise<void> {
    await test.step(`Add "${productName}" to the cart`, async () => {
      // Search for the button only inside this product's card. Button text is
      // "Add to cart" on every card, so scoping is what picks the right one.
      await this.item(productName).getByRole('button', { name: 'Add to cart' }).click();
    });
  }

  async removeFromCart(productName: string): Promise<void> {
    await test.step(`Remove "${productName}" from the cart`, async () => {
      await this.item(productName).getByRole('button', { name: 'Remove' }).click();
    });
  }

  async sortBy(option: SortOption): Promise<void> {
    await test.step(`Sort products by "${option}"`, async () => {
      await this.sortDropdown.selectOption(option);
    });
  }

  /** All product names, in the order they are shown. */
  async getProductNames(): Promise<string[]> {
    return this.itemNames.allTextContents();
  }

  /** All prices as numbers, in the order they are shown ("$29.99" becomes 29.99). */
  async getProductPrices(): Promise<number[]> {
    const texts = await this.itemPrices.allTextContents();
    return texts.map((text) => Number(text.replace('$', '')));
  }
}
