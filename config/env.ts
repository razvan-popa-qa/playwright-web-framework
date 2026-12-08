import dotenv from 'dotenv';
import path from 'path';

/**
 * Central place for environment-specific values.
 *
 * Values are read from a `.env` file (see `.env.example`) or from real environment
 * variables, e.g. secrets set in GitHub Actions. If neither is set, the public
 * SauceDemo defaults below are used, so the project works out of the box.
 *
 * Tests and page objects never read `process.env` directly. They import `env`
 * from here, so there is exactly one place to change when a value moves.
 */
dotenv.config({ path: path.resolve(__dirname, '..', '.env'), quiet: true });

export const env = {
  baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com',
  users: {
    standard: process.env.STANDARD_USER ?? 'standard_user',
    lockedOut: process.env.LOCKED_OUT_USER ?? 'locked_out_user',
  },
  password: process.env.PASSWORD ?? 'secret_sauce',
  /** True when running in CI. GitHub Actions sets CI=true automatically. */
  isCI: !!process.env.CI,
};

/**
 * Where the logged-in browser state is saved by tests/auth.setup.ts and loaded
 * by the browser projects in playwright.config.ts. The folder is git-ignored.
 */
export const AUTH_FILE = 'playwright/.auth/standard-user.json';
