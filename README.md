# SauceDemo E2E Test Automation Framework

![E2E Tests](https://github.com/YOUR_USERNAME/playwright-e2e-saucedemo/actions/workflows/tests.yml/badge.svg)

End-to-end test automation framework for [SauceDemo](https://www.saucedemo.com), built with **Playwright** and **TypeScript**. Tests run automatically on every push via **GitHub Actions** across Chromium and Firefox.

## Tech Stack

- [Playwright](https://playwright.dev/) — browser automation
- TypeScript — type-safe test code
- GitHub Actions — CI pipeline with report artifacts
- Page Object Model + custom fixtures — maintainable architecture

## Test Coverage

| Area     | Scenarios                                                                 |
| -------- | ------------------------------------------------------------------------ |
| Login    | Valid login, locked-out user, invalid credentials, empty field validation |
| Cart     | Add single/multiple items, cart badge count, remove items                 |
| Checkout | Full purchase happy path, form validation                                 |
| Sorting  | Product sort order verification                                           |

## Running Locally

```bash
# Install dependencies and browsers
npm ci
npx playwright install

# Run all tests (headless, parallel, Chromium + Firefox)
npm test

# Run in headed mode / interactive UI mode
npm run test:headed
npm run test:ui

# Open the HTML report after a run
npm run report
```

## Project Structure

```
├── src/
│   ├── pages/        # Page Objects — all locators and page actions live here
│   ├── data/         # Centralized test data (users, products, messages)
│   └── fixtures.ts   # Custom fixtures injecting page objects + auth state
├── tests/            # Test specs, organized by feature
└── .github/workflows # CI pipeline
```

## Framework Design Decisions

- **Page Object Model** — locators and page interactions are encapsulated in page classes, so a UI change requires editing one file, not every test.
- **Custom fixtures over inheritance** — instead of a `BaseTest` class, tests receive ready-made page objects and a `loggedIn` state through Playwright fixtures, the idiomatic Playwright pattern.
- **No hardcoded waits** — the framework relies exclusively on Playwright's auto-waiting and web-first assertions; there is no `waitForTimeout` anywhere in the codebase.
- **Data separation** — credentials, product names, and expected messages live in one data module, keeping specs readable and DRY.
- **CI-aware config** — retries and worker throttling activate only in CI; traces, screenshots, and videos are captured on failure for fast debugging.

## Roadmap

- [ ] API test layer
- [ ] Visual regression checks
- [ ] Publish HTML report to GitHub Pages
