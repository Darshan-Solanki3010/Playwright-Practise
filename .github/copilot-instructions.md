# Copilot instructions

## Project

This repository contains Playwright end-to-end tests using `@playwright/test`.

- Test files belong in `tests/` and use the `*.spec.js` naming convention.
- Shared Playwright configuration is in `playwright.config.js`.
- Existing tests use ES module imports from `@playwright/test`.
- The configured projects include Chromium, Firefox, and WebKit.

## Test implementation

- Inspect `playwright.config.js`, package scripts, and existing tests before making changes.
- Write tests that are independent and do not depend on shared mutable state.
- Prefer stable locators in this order: role, label, placeholder, text, then `testId`.
- Avoid brittle XPath, positional locators, and implementation-specific CSS selectors.
- Use `expect` assertions for observable behavior instead of timing-based waits.
- Add `test.step` for complex flows when it improves readability.
- Keep test data and credentials out of source files and never print secrets.
- Do not add application code or unrelated changes when the task only requires test work.

## Validation

Run the smallest relevant test first:

```bash
npx playwright test tests/<file>.spec.js --project=chromium
```

Run a broader relevant suite before completion:

```bash
npx playwright test --project=chromium
```

Use `--headed` only when visible browser behavior is required. Inspect failures from the
Playwright report, trace, screenshot, and error output before changing the test.
