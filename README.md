# Playwright Web Test Automation Framework

[![Web tests](https://github.com/razvan-popa-qa/playwright-web-framework/actions/workflows/tests.yml/badge.svg)](https://github.com/razvan-popa-qa/playwright-web-framework/actions/workflows/tests.yml)
[![Allure report](https://img.shields.io/badge/Allure-report-orange)](https://razvan-popa-qa.github.io/playwright-web-framework/)

A web UI test automation framework built with **Playwright** and **TypeScript**, testing the public demo shop [SauceDemo](https://www.saucedemo.com).

It is a learning and portfolio project that shows how a real-world framework is structured: Page Object Model, custom fixtures, a one-time login shared by all tests, environment config, test data separated from tests, tags, and **Allure** reporting.

## What's inside

| Folder / file | What it holds |
| --- | --- |
| `tests/` | The test specs (`*.spec.ts`) and the one-time login setup (`auth.setup.ts`) |
| `pages/` | Page objects: one class per page, plus shared components like the header |
| `fixtures/` | Custom fixtures that hand page objects to tests |
| `test-data/` | Users, products, customer details and expected messages |
| `config/` | Environment values (base URL, credentials) with defaults |
| `playwright.config.ts` | Browsers, reporters, timeouts, retries, and other global settings |
| `docs/` | How the framework works and how to extend it |

## Test coverage

| Area | Tests |
| --- | --- |
| Login | valid login `@smoke`, locked-out user, wrong credentials, logout |
| Inventory | product list `@smoke`, sort by price, sort by name, cart badge updates |
| Cart | added products appear, remove a product |
| Checkout | full order with total check `@smoke`, required first name |

## Requirements

- Node.js 20 or newer (LTS recommended)
- Allure CLI 2 (only for the Allure report), e.g. `scoop install allure` on Windows. Allure needs Java.

## Getting started

```bash
npm ci                                # install the exact dependency versions from package-lock.json
npx playwright install --with-deps    # download the browsers Playwright drives
npm test                              # run all tests in Chromium
```

Optional: copy `.env.example` to `.env` to point the tests at another URL or user. Without it, the public SauceDemo defaults are used.

## Running tests

| Command | What it does |
| --- | --- |
| `npm test` | All tests, Chromium only |
| `npm run test:smoke` | Only tests tagged `@smoke` |
| `npm run test:all-browsers` | All tests in Chromium, Firefox and WebKit |
| `npm run test:headed` | Chromium with the browser window visible |
| `npm run test:ui` | Playwright UI mode: pick tests, watch them step by step, time-travel through each action |
| `npx playwright test tests/login.spec.ts` | One file |
| `npx playwright test -g "log out"` | Tests whose name matches the text |
| `npm run typecheck` | Check the TypeScript code for errors without running tests |

## Reports

**Live Allure report from CI** (latest run on `main`): https://razvan-popa-qa.github.io/playwright-web-framework/

**Playwright HTML report**, created on every run:
```bash
npm run report
```

**Allure report**, built from `allure-results/` that every run writes:
```bash
npm run allure:serve      # build a temporary report and open it in the browser
# or, to keep the report as files:
npm run allure:generate   # writes ./allure-report
npm run allure:open
```

Failed tests keep a screenshot, a video and a Playwright trace. Open a trace from the HTML report, or with `npx playwright show-trace <path-to-trace.zip>`.

## Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): how the pieces fit together and why
- [docs/HOW-TO.md](docs/HOW-TO.md): adding a page, a test or test data; debugging failures
- [docs/CI.md](docs/CI.md): the GitHub Actions workflow and the published report

## Tech stack

Playwright Test · TypeScript · Allure Report · dotenv · GitHub Actions · GitHub Pages
