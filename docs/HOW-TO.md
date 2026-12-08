# How-to guide

Practical recipes for working with the framework.

## Add a test to an existing page

1. Open the spec file for that feature, e.g. `tests/inventory.spec.ts`.
2. Add a `test(...)` inside the `test.describe` block, asking for the page objects you need:

   ```ts
   test('shows the price of the backpack', async ({ inventoryPage }) => {
     const price = inventoryPage.item(products.backpack).getByTestId('inventory-item-price');
     await expect(price).toHaveText('$29.99');
   });
   ```
3. Run just that test: `npx playwright test -g "price of the backpack"`.

If the test needs an action the page object doesn't have yet, add a method to the page object (see below) rather than calling `page.click(...)` in the test.

## Add a new page object

1. Create `pages/MyNewPage.ts`:

   ```ts
   import { test, type Page, type Locator } from '@playwright/test';
   import { BasePage } from './BasePage';

   export class MyNewPage extends BasePage {
     readonly path = '/my-page.html';
     readonly saveButton: Locator;

     constructor(page: Page) {
       super(page);
       this.saveButton = page.getByTestId('save');
     }

     async save(): Promise<void> {
       await test.step('Save', async () => {
         await this.saveButton.click();
       });
     }
   }
   ```
2. Register it as a fixture in `fixtures/pages.ts`: add it to the `PageFixtures` type and add
   `myNewPage: async ({ page }, use) => { await use(new MyNewPage(page)); },`
3. Use it in tests: `async ({ myNewPage }) => { ... }`.

## Find a locator

- In the browser: right-click the element, choose **Inspect**, and look for a `data-test="..."` attribute.
- With Playwright: `npx playwright codegen https://www.saucedemo.com` opens a browser and writes code for whatever you click. Its **Pick locator** button shows the best locator for any element.

## Add test data

Put values in the matching file in `test-data/` and import them. For a new kind of data, create a new file and export a constant with `as const`.

## Use a different environment or user

Copy `.env.example` to `.env` and change the values. `.env` is git-ignored, so it is safe for local secrets. In CI the same names are set as GitHub Actions secrets or variables.

## Tag a test

```ts
test('my test', { tag: '@smoke' }, async ({ ... }) => { ... });
```
Run tagged tests with `npx playwright test --grep @smoke`. Several tags: `{ tag: ['@smoke', '@cart'] }`.

## Debug a failing test

1. **Read the error** in the terminal. Playwright prints the locator, the expected and the received value.
2. **Open the report**: `npm run report`. Failed tests have a screenshot, a video and a trace.
3. **Open the trace**: click it in the report. You can step through every action and see the page, network and console at that moment.
4. **Watch it run**: `npm run test:ui`, or `npx playwright test -g "name" --debug` to pause before each step.

## Run in another browser

`npx playwright test --project=firefox` or `npm run test:all-browsers`.
