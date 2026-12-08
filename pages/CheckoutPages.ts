import { test, type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * SauceDemo's checkout has three pages. They are small and always used
 * together, so they live in one file, one class per page.
 */

/** The data the first checkout page asks for. */
export interface CustomerInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

/** Step 1, "Checkout: Your Information": /checkout-step-one.html */
export class CheckoutInfoPage extends BasePage {
  readonly path = '/checkout-step-one.html';
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.errorMessage = page.getByTestId('error');
  }

  async fillInfo(info: CustomerInfo): Promise<void> {
    await test.step('Fill in customer information', async () => {
      await this.firstNameInput.fill(info.firstName);
      await this.lastNameInput.fill(info.lastName);
      await this.postalCodeInput.fill(info.postalCode);
    });
  }

  async continue(): Promise<void> {
    await test.step('Continue to the overview', async () => {
      await this.continueButton.click();
    });
  }
}

/** Step 2, "Checkout: Overview": /checkout-step-two.html */
export class CheckoutOverviewPage extends BasePage {
  readonly path = '/checkout-step-two.html';
  readonly itemNames: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;

  constructor(page: Page) {
    super(page);
    this.itemNames = page.getByTestId('inventory-item-name');
    this.subtotalLabel = page.getByTestId('subtotal-label');
    this.taxLabel = page.getByTestId('tax-label');
    this.totalLabel = page.getByTestId('total-label');
    this.finishButton = page.getByTestId('finish');
  }

  /** Reads a money label such as "Item total: $29.99" and returns 29.99. */
  private async readAmount(label: Locator): Promise<number> {
    const text = await label.textContent();
    return Number(text?.split('$')[1]);
  }

  async getSubtotal(): Promise<number> {
    return this.readAmount(this.subtotalLabel);
  }

  async getTax(): Promise<number> {
    return this.readAmount(this.taxLabel);
  }

  async getTotal(): Promise<number> {
    return this.readAmount(this.totalLabel);
  }

  async finish(): Promise<void> {
    await test.step('Finish the order', async () => {
      await this.finishButton.click();
    });
  }
}

/** Step 3, "Checkout: Complete!": /checkout-complete.html */
export class CheckoutCompletePage extends BasePage {
  readonly path = '/checkout-complete.html';
  readonly completeHeader: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.completeHeader = page.getByTestId('complete-header');
    this.backHomeButton = page.getByTestId('back-to-products');
  }
}
