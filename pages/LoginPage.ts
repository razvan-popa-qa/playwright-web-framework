import { test, type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * The login page: https://www.saucedemo.com/
 *
 * A page object has two parts:
 *  1. Locators: how to find each element (built once, in the constructor).
 *  2. Actions: what a user can do on the page (async methods).
 *
 * It contains no assertions. Tests decide what should be true;
 * page objects only know how to interact with the page.
 */
export class LoginPage extends BasePage {
  readonly path = '/';
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page); // runs BasePage's constructor (sets this.page and this.title)
    // getByTestId finds data-test="..." because playwright.config.ts sets testIdAttribute.
    // Locators are lazy: nothing is searched for until an action like fill() or click().
    this.usernameInput = page.getByTestId('username');
    this.passwordInput = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.errorMessage = page.getByTestId('error');
  }

  /** Fill in the form and submit it. Works for valid and invalid credentials alike. */
  async login(username: string, password: string): Promise<void> {
    await test.step(`Log in as "${username}"`, async () => {
      await this.usernameInput.fill(username);
      await this.passwordInput.fill(password);
      await this.loginButton.click();
    });
  }
}
