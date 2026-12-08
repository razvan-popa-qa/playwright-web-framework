# Architecture

This document explains how the framework is put together, layer by layer, and why each layer exists.

## The big picture

```
 tests/*.spec.ts          WHAT to check        "after checkout, the total is subtotal + tax"
        │ uses
 fixtures/pages.ts        WIRING               hands ready-made page objects to each test
        │ creates
 pages/*.ts               HOW to interact      "to log in, fill username, fill password, click Login"
        │ uses
 Playwright `page`        THE BROWSER          clicks, typing, navigation

 test-data/   config/     INPUTS               users, products, URLs (used by tests and setup)
```

Each layer only talks to the one below it. Tests never contain selectors like `getByTestId('username')`, and page objects never contain assertions. When the site changes, you fix one page object; when the expected behaviour changes, you fix one test.

## 1. Configuration (`playwright.config.ts`, `config/env.ts`)

`playwright.config.ts` sets everything that applies to all tests:

- **Parallelism and retries.** Tests run in parallel. On CI (when the `CI` environment variable is set) failed tests retry twice and two workers run.
- **Reporters.** `list` prints to the terminal, `html` builds Playwright's report, and `allure-playwright` writes raw results to `allure-results/`.
- **`use` options.** `baseURL` (so tests write `goto('/cart.html')`), `testIdAttribute: 'data-test'` (SauceDemo's test attribute), and screenshots, videos and traces kept only for failures.
- **Projects.** A `setup` project that logs in once, then `chromium`, `firefox` and `webkit` projects that depend on it.

`config/env.ts` is the single place that reads environment variables. It loads an optional `.env` file with `dotenv` and falls back to public defaults. Everything else imports `env` from here, never `process.env`.

## 2. Logging in once (`tests/auth.setup.ts`)

Most tests need a logged-in user, but logging in through the UI in every test is slow and makes every test fail if the login page breaks.

So the `setup` project logs in once and saves the browser state (cookies and local storage) to `playwright/.auth/standard-user.json`. Each browser project loads that file through `storageState`, so its tests start already logged in.

`tests/login.spec.ts` is the exception: it needs a logged-out browser, so it sets `test.use({ storageState: { cookies: [], origins: [] } })`.

## 3. Page objects (`pages/`)

One class per page. Each has:

- **Locators** as `readonly` fields, built in the constructor. Locators are lazy: creating one does not search the page; Playwright searches when you act on it, and waits automatically until the element is ready.
- **Action methods** like `login()`, `addToCart()`, `checkout()`. Each is wrapped in `test.step(...)`, so reports show readable steps such as *Add "Sauce Labs Backpack" to the cart*.
- **Read methods** where a test needs data from the page, like `getProductPrices()`.

`BasePage` is the parent of all pages. It stores the `page`, the page's own `path`, the shared `title` locator and a `goto()` method.

`components/HeaderComponent.ts` is a **component object**: the header (cart icon, menu, logout) appears on many pages, so it is written once and included by the pages that show it (`inventoryPage.header.openCart()`).

### Locator strategy

In order of preference:
1. `getByTestId(...)`: SauceDemo's `data-test` attributes. Stable, because they exist only for testing.
2. `getByRole(..., { name })`: used where no test id exists (the menu button) or to pick a button inside a product card.
3. `filter({ has: ... })`: to narrow a list (all product cards) down to one (the card with a given name).

CSS and XPath selectors are avoided because they break when the page layout changes.

## 4. Fixtures (`fixtures/pages.ts`)

A fixture is something Playwright prepares and passes to a test, like the built-in `page`. We extend Playwright's `test` with one fixture per page object, so a test can ask for exactly the pages it needs:

```ts
test('...', async ({ inventoryPage, cartPage }) => { ... });
```

Tests import `test` and `expect` from `fixtures/pages.ts`, not from `@playwright/test`. Fixtures are created only when a test asks for them, and every test gets fresh ones, which keeps tests independent.

## 5. Test data (`test-data/`)

Users, product names, customer details and expected messages live here, not inside tests. This avoids typos, gives values a readable name (`products.backpack`), and means a change is made in one place.

## 6. Tests (`tests/`)

One spec file per feature. Each file:
- groups its tests with `test.describe`,
- uses `beforeEach` to set the Allure feature label and open the starting page,
- follows **Arrange, Act, Assert**: set up, do the thing, check the result,
- uses web-first assertions such as `expect(locator).toHaveText(...)`, which retry until they pass or time out, so there are no manual waits.

Tags such as `{ tag: '@smoke' }` mark the most important tests; `npm run test:smoke` runs only those.

## 7. Reporting

- **Playwright HTML report** (`playwright-report/`): built in, includes traces, screenshots and videos for failed tests.
- **Allure** (`allure-results/` to `allure-report/`): `allure-playwright` writes one result file per test; the Allure CLI turns them into a report with history, grouping by feature (`allure.feature(...)`), severity, steps and attachments.

Both output folders are git-ignored. In CI they will be published to GitHub Pages.
