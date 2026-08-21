# SauceDemo E2E Test Automation Framework

![E2E Tests](https://github.com/YOUR_USERNAME/playwright-e2e-saucedemo/actions/workflows/tests.yml/badge.svg)

End-to-end test automation framework for [SauceDemo](https://www.saucedemo.com), built with **Playwright** and **TypeScript**, plus an API test layer against [restful-booker](https://restful-booker.herokuapp.com) and axe-core accessibility scans. Tests run automatically on every push via **GitHub Actions** across Chromium and Firefox, and the HTML report is published to **GitHub Pages** on every run on `main`.

## Tech Stack

- [Playwright](https://playwright.dev/) — browser automation + built-in API testing (`request` fixture, no extra HTTP library)
- TypeScript — type-safe test code
- [@axe-core/playwright](https://github.com/dequelabs/axe-core-npm) — WCAG 2.1 A/AA accessibility scans
- GitHub Actions — CI pipeline with report artifacts + GitHub Pages publishing
- Page Object Model + custom fixtures — maintainable architecture

## Test Coverage

| Area          | Scenarios                                                                                     |
| ------------- | --------------------------------------------------------------------------------------------- |
| Login         | Valid login, locked-out user, invalid credentials, empty field validation                      |
| Cart          | Add single/multiple items, cart badge count, remove items                                      |
| Checkout      | Full purchase happy path, form validation                                                      |
| Sorting       | Product sort order verification                                                                |
| API (booking) | Auth token creation, create + retrieve, update, delete, invalid auth, non-existent booking id  |
| Accessibility | axe-core WCAG 2.1 A/AA scans of login, inventory, and cart pages against a documented baseline |

## Running Locally

```bash
# Install dependencies and browsers
npm ci
npx playwright install

# Run everything: UI (Chromium + Firefox), API, and accessibility projects
npm test

# Run individual projects
npm run test:chromium   # UI tests, Chromium only
npm run test:firefox    # UI tests, Firefox only
npm run test:api        # API tests against restful-booker (no browser)
npm run test:a11y       # Accessibility scans (Chromium)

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
│   ├── api/          # API client classes wrapping restful-booker endpoints
│   ├── utils/        # Helpers (axe-core accessibility scan)
│   ├── data/         # Centralized test data (users, products, bookings, a11y baseline)
│   └── fixtures.ts   # Custom fixtures injecting page objects, API client + auth state
├── tests/            # UI test specs, organized by feature
│   ├── api/          # API test specs
│   └── accessibility/ # axe-core accessibility scans
└── .github/workflows # CI pipeline
```

## Framework Design Decisions

- **Page Object Model** — locators and page interactions are encapsulated in page classes, so a UI change requires editing one file, not every test.
- **Custom fixtures over inheritance** — instead of a `BaseTest` class, tests receive ready-made page objects and a `loggedIn` state through Playwright fixtures, the idiomatic Playwright pattern.
- **No hardcoded waits** — the framework relies exclusively on Playwright's auto-waiting and web-first assertions; there is no `waitForTimeout` anywhere in the codebase.
- **Data separation** — credentials, product names, and expected messages live in one data module, keeping specs readable and DRY.
- **CI-aware config** — retries and worker throttling activate only in CI; traces, screenshots, and videos are captured on failure for fast debugging.
- **API layer mirrors the POM idea** — restful-booker endpoints and payload types live in `BookingApiClient`, injected via a fixture; specs only assert. Built on Playwright's own `request` fixture, so no extra HTTP dependency.
- **Accessibility baseline, not weakened assertions** — SauceDemo is a third-party site with pre-existing WCAG violations (currently one: the inventory sort `<select>` has no accessible name, axe rule `select-name`). Instead of relaxing the scan to force a pass, known violations are pinned in `src/data/a11y-baseline.ts` and each test fails only on *new* violations beyond that baseline. If SauceDemo fixes an issue, removing it from the baseline locks in the improvement. The full axe report is attached to the HTML report whenever violations are found.

## CI Report on GitHub Pages

Every run on `main` publishes the Playwright HTML report to GitHub Pages (in addition to the downloadable artifact). One-time repo setup: **Settings → Pages → Build and deployment → Source → "GitHub Actions"**.

## Roadmap

- [x] API test layer
- [x] Accessibility scans (axe-core, WCAG 2.1 A/AA)
- [x] Publish HTML report to GitHub Pages
- [ ] Visual regression checks
