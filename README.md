# Jack Entertainment — E2E automation

End-to-end tests for the Jack Entertainment staging site covering registration, the welcome bonus flow, and login.

**Target application:** `https://jackentertainment.lv-stg.gameaccount.com/`

## Technology stack

| Layer | Choice | Role |
|--------|--------|------|
| Language | **TypeScript** | Type-safe tests and page objects; aligns with modern frontends and Playwright’s first-class TS support. |
| Test runner | **Playwright** (`@playwright/test`) | Cross-browser capable, built-in auto-waiting, traces/screenshots/video on failure, strong debugging (`--ui`, `--debug`). |
| Runtime | **Node.js** | Standard ecosystem for Playwright; LTS versions (e.g. 20.x or 22.x) are recommended. |

**Why Playwright + TypeScript:** Playwright reduces flaky tests via locator auto-waiting and web-first assertions. TypeScript catches mistakes at authoring time and keeps page objects and test data explicit. The stack is widely used in industry and fits CI/CD with minimal glue code.

## Setup instructions

1. **Install Node.js**  
   Use an [LTS](https://nodejs.org/) version (20 or newer).

2. **Install dependencies** (from the repository root):

   ```bash
   npm install
   ```

3. **Install Playwright browsers** (Chromium is used by this project):

   ```bash
   npx playwright install chromium
   ```

 

## Test execution guide

Run all tests with a visible browser:

```bash
npm test
```

Other useful commands (see `package.json`):

| Command | Purpose |
|---------|---------|
 
| `npm run test:ui` | Playwright UI mode (pick tests, time travel, inspect). |
| `npm run test:debug` | Step through with Playwright Inspector. |

 
After a run, open the HTML report (when generated):

```bash
npx playwright show-report
```

## Automated Test cases

Automated scenarios live under `tests/`. The main scenario file is:

- `tests/jack-entertainment-flow.spec.ts` — **Register** → **Welcome bonus** (modal assertion) → **Login** (after clearing cookies).

Human-readable case titles and steps use `test.describe` and `test.step` so reports show a clear flow.

## Design patterns used

- **Page Object Model (POM)** — `LoginPage` and `RegistrationPage` encapsulate selectors and user actions. Tests stay high-level and avoid duplicating locator strings.
- **Test data builder** — `buildNewUser()` in `test-data/new-user.ts` creates unique credentials per run so parallel runs do not collide and username length rules are respected.
- **Helper for cross-cutting UI** — `acceptCookiesIfPresent` centralizes cookie-banner handling so page objects stay focused on their screen.
- **Structured reporting** — `test.step` groups “Register”, “Welcome bonus”, and “Login” in the Playwright report for easier triage.
- **Web-first assertions** — Prefer `expect(locator).toBeVisible()` / `toBeHidden()` so Playwright retries until the UI reaches the expected state.

## Project layout

```
tests/              # Spec files
ui/pages/           # Page objects
ui/helpers/         # Shared helpers (e.g. cookies)
test-data/          # Builders and types for test data
playwright.config.ts
```
 