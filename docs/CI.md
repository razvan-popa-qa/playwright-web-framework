# Continuous integration (CI)

The workflow in [`.github/workflows/tests.yml`](../.github/workflows/tests.yml) runs the tests on GitHub's servers and publishes the Allure report to GitHub Pages:

**Live report:** https://razvan-popa-qa.github.io/playwright-web-framework/

## When it runs

| Trigger | What happens |
| --- | --- |
| Push to `main` | Tests run, then the report is published |
| Pull request | Tests run; the result shows on the PR. Nothing is published |
| "Run workflow" button (Actions tab) | Same as a push to `main` |

## The two jobs

```
 test  ──────────────►  report
 (always)               (main only, even if tests failed)
```

### `test`
1. **Check out the code**: the runner starts empty, so it first copies the repository.
2. **Set up Node.js** (latest LTS), with npm's download cache reused between runs.
3. **`npm ci`**: installs the exact versions from `package-lock.json`.
4. **Install Chromium**: `--with-deps` also installs the Linux libraries the browser needs.
5. **Type check**: catches TypeScript errors before any test runs.
6. **Run tests**: `npm test`. GitHub sets `CI=true`, so `playwright.config.ts` turns on 2 retries and 2 workers, and fails if a `test.only` was left in.
7. **Save reports** as *artifacts* (downloadable files attached to the run, kept 14 days). `if: always()` makes these run even when tests failed, which is exactly when you need them.

### `report`
1. Runs after `test` (`needs: test`), only for `main`, and even when tests failed (`always()`), so a red run still gets a report.
2. **Download Allure results** saved by the `test` job (jobs run on separate machines and share files through artifacts).
3. **Fetch report history** from the live site, so Allure's trend charts continue across runs.
4. **Add build info** (`executor.json`): the report's Overview links back to the CI run.
5. **Generate** the HTML report with the Allure CLI (Java is set up for it).
6. **Upload and deploy** the report to GitHub Pages.

## Other settings explained

- `permissions: contents: read`: the workflow's token can only read the code by default. Only the `report` job gets `pages: write` and `id-token: write`, which deploying needs.
- `concurrency`: a newer run on the same branch cancels an older one still running.
- `timeout-minutes`: a stuck job is stopped instead of running for hours.

## Where to look when CI fails

1. Open the run from the **Actions** tab (or the red ✘ on the commit or PR) and expand the failed step.
2. Download the **playwright-report** artifact, unzip it, and run `npx playwright show-report <folder>` to see traces, screenshots and videos.
3. For `main`, open the live Allure report.

## One-time setup

GitHub Pages must be enabled with **Settings, Pages, Source: GitHub Actions**.
