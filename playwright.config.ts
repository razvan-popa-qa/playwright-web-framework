import { defineConfig, devices } from '@playwright/test';
import { env, AUTH_FILE } from './config/env';

/**
 * Playwright configuration: the heart of the framework.
 * Full reference: https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  // Where the tests live. Playwright picks up every *.spec.ts and *.setup.ts in here.
  testDir: './tests',

  // Run tests in parallel, even tests inside the same file. Each test must be independent.
  fullyParallel: true,

  // On CI, fail the run if someone left `test.only` in the code by mistake.
  forbidOnly: env.isCI,

  // Retry failed tests twice on CI (absorbs network hiccups). Never locally, so you see failures at once.
  retries: env.isCI ? 2 : 0,

  // How many tests run at the same time. CI machines are small; locally Playwright picks based on CPU cores.
  workers: env.isCI ? 2 : undefined,

  // Reporters: what gets produced after a run.
  //  - 'list'              prints each test in the terminal
  //  - 'html'              Playwright's own report (npm run report), not opened automatically
  //  - 'allure-playwright' raw results in ./allure-results, turned into a report by the Allure CLI
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['allure-playwright', { resultsDir: 'allure-results' }],
  ],

  // Settings shared by every test in every project.
  use: {
    // Lets tests call page.goto('/cart.html') instead of the full address.
    baseURL: env.baseURL,
    // SauceDemo marks elements with data-test="...", so getByTestId() should look for that attribute.
    testIdAttribute: 'data-test',
    // Debugging material, kept only when a test fails.
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  // A "project" is one run of the tests with particular settings (here: one per browser).
  projects: [
    // 1. Logs in once and saves the session (tests/auth.setup.ts). Runs before the browser projects.
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },

    // 2. The browsers. Each one starts logged in by loading the saved session.
    //    `npm test` runs only chromium; `npm run test:all-browsers` runs all three.
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
  ],
});
