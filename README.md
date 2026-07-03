# Playwright Automation Framework

![Playwright Tests](https://github.com/jarunkumar2222/playwright-automation-framework/actions/workflows/main.yml/badge.svg)

An end-to-end test automation framework built with **Playwright** and **TypeScript**, demonstrating a clean, scalable approach to UI and API test automation with CI/CD integration.

It follows the same engineering practices I use day to day: the **Page Object Model**, fixture-based dependency injection, centralised test data, cross-browser execution, and pipelines that run on every commit.

---

## Tech stack

| Area | Choice |
|------|--------|
| Test runner | Playwright Test |
| Language | TypeScript |
| Design pattern | Page Object Model (POM) + custom fixtures |
| API testing | Playwright `request` context |
| CI/CD | GitHub Actions **and** Azure DevOps pipelines |
| Reporting | HTML report + JUnit (for CI dashboards) |

---

## What it demonstrates

- **Page Object Model** — UI selectors and actions live in `pages/`, so specs read like plain English and locators change in exactly one place.
- **Fixtures over boilerplate** — `fixtures/testFixtures.ts` injects ready-to-use page objects into every test, removing repetitive setup.
- **UI + API in one suite** — browser tests against a demo web app, plus pure REST API tests that need no browser.
- **Cross-browser & parallel** — the same suite runs across Chromium, Firefox and WebKit in parallel.
- **Reliability first** — retries, traces, screenshots and video on failure make flaky tests easy to diagnose.
- **Tagging** — `@smoke` tags allow a fast subset to run as a smoke check.
- **CI/CD ready** — identical suite wired into both GitHub Actions and Azure DevOps.

---

## Project structure

```
playwright-automation-framework/
├── pages/                  # Page Objects (BasePage, LoginPage, InventoryPage)
├── tests/
│   ├── ui/                 # Browser E2E tests (login, cart)
│   └── api/                # REST API tests
├── fixtures/               # Custom Playwright fixtures (inject page objects)
├── utils/                  # Shared test data
├── .github/workflows/      # GitHub Actions CI
├── azure-pipelines.yml     # Azure DevOps CI
├── playwright.config.ts    # Central config (browsers, reporters, retries)
└── tsconfig.json
```

Applications under test are free, public sandboxes intended for automation practice:
[SauceDemo](https://www.saucedemo.com) (UI) and [JSONPlaceholder](https://jsonplaceholder.typicode.com) (API).

---

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Install browsers (first run only)
npx playwright install

# 3. Run the full suite
npm test

# Other useful commands
npm run test:ui       # UI tests only
npm run test:api      # API tests only
npm run test:smoke    # only @smoke-tagged tests
npm run report        # open the last HTML report
```

---

## Continuous integration

Every push and pull request to `main` runs the full suite automatically:

- **GitHub Actions** — `.github/workflows/playwright.yml`, uploading the HTML report as an artifact.
- **Azure DevOps** — `azure-pipelines.yml`, publishing JUnit results to the test dashboard.

---

## AI-assisted testing (illustrative)

The `ai/` folder is a clean-room demo of an agentic testing workflow:
reusable **skills** (`ai/skills/*.skill.md`) plus a small **orchestrator**
(`ai/orchestrator.ts`) that routes a task to the right skill, with a mandatory
human-approval gate. It runs offline (no API key):

```bash
npm run ai:demo
```

See `ai/README.md` for the concept. This shows the *approach* to AI-driven QA
without any employer-specific architecture.

---

## About

Built by **Arunkumar Jayakumar**, QA Automation Engineer / SDET, as a public sample of my automation approach. Production work is employer-owned and therefore not shared here; this repository reflects the same patterns and tooling in a clean, runnable form.
