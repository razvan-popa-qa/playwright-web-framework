import { type Page, type Locator } from '@playwright/test';

/**
 * Parent class for every page object.
 *
 * It holds the things all pages share, so each page class only describes what
 * is unique to it. Every page:
 *  - keeps a reference to the Playwright `page` (the browser tab),
 *  - knows its own URL `path`, so tests can open it directly with `goto()`,
 *  - has a `title` element (SauceDemo shows one on every page after login).
 */
export abstract class BasePage {
  readonly page: Page;
  /** The page's address relative to baseURL, e.g. '/cart.html'. */
  abstract readonly path: string;
  /** The heading in the grey bar under the logo, e.g. "Products" or "Your Cart". */
  readonly title: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByTestId('title');
  }

  /** Open this page directly. `page.goto` adds baseURL from playwright.config.ts. */
  async goto(): Promise<void> {
    await this.page.goto(this.path);
  }
}
