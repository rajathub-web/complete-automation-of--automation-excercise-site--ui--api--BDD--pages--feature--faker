# Playwright + TypeScript

## Getting started

Install dependencies and the Playwright browsers:

```sh
npm install
npx playwright install
```

Run the tests and type-check the project:

```sh
npm test
npm run typecheck
```

## Reusable fixtures and BDD

Playwright tests in `tests/UI-testing/` can use the shared fixture module in
`tests/config/fixtures/fixtures.ts` for common page objects and a disposable
registered account created and removed through the API. Test data fixtures are
stored in `tests/config/fixtures/`; shared test data helpers and `testConfig.ts`
are in `tests/config/helpers/` and `tests/config/`.
Signup/login selectors are centralized in
`tests/UI-testing/pages/SignupLoginLocators.ts`.

The Cucumber BDD scenarios are organized by type in `features/UI-testing/` and
`features/API/`. They cover the existing-email signup check, UI Test Cases 6–26,
and API Test Cases 1–14. Each numbered scenario
has a case-ID tag (`@TC-NN` for UI or `@API-NN` for API), an area tag, and
`@regression`; step definitions reuse the same page objects and run in a fresh
headless Chromium context per UI scenario.
Use BDD for acceptance behavior and the Playwright specs for browser-level detail.
Run the complete BDD suite:

```sh
npm run test:bdd
```

Run either BDD area independently:

```sh
npm run test:bdd -- --tags "not @api"
npm run test:bdd -- --tags "@api"
```

The Cucumber HTML report is written to `reports/cucumber-report.html`. Both the
Playwright and Cucumber runs use `BASE_URL` when set, otherwise they use the
Automation Exercise site. Scenarios that need an account create a disposable
account through the API and remove it during teardown. Failed UI BDD scenarios
attach a screenshot and Playwright trace to the Cucumber report.

The `responsive-accessibility.spec.ts` smoke checks keyboard navigation at
mobile and desktop viewport sizes. Playwright UI specs run in Chromium, Firefox,
and WebKit. The GitHub Actions workflow runs type-checking, Playwright, and
Cucumber, then uploads reports and failure artifacts for 14 days.

Open the workspace in VS Code and accept the recommendations in
`.vscode/extensions.json` for Cucumber/Gherkin support, formatting, colored
indent guides, and file icons.

Use [Faker.js](https://fakerjs.dev/) to generate realistic test data:

```ts
import { faker } from "@faker-js/faker";

const email = faker.internet.email();
const name = faker.person.fullName();
```

`tests/UI-testing/test_steps/register-user.spec.ts` registers a generated
account and removes it through the API, including when the UI flow fails after
account creation.
`tests/UI-testing/test_steps/register-rajat-user.spec.ts` is a local-only
manual test excluded from normal runs and type-checking; it uses the ignored
`envconfig.ts` file. Do not share or commit that file.
`tests/UI-testing/test_steps/login-incorrect-credentials.spec.ts` checks the invalid-login error.
`tests/UI-testing/test_steps/logout-user.spec.ts` verifies logout using a disposable account.
`tests/UI-testing/test_steps/register-existing-email.spec.ts` verifies duplicate-signup rejection
using a disposable account created by the shared fixture.

All Playwright UI specs are organized in `tests/UI-testing/test_steps/`. Automation Exercise
Test Cases 6–26 are implemented in:

- `tests/UI-testing/test_steps/test-cases-6-to-11.spec.ts`
- `tests/UI-testing/test_steps/test-cases-12-13-17-20-22.spec.ts`
- `tests/UI-testing/test_steps/test-cases-14-to-16-and-23-to-24.spec.ts`
- `tests/UI-testing/test_steps/test-cases-18-19.spec.ts`
- `tests/UI-testing/test_steps/test-cases-21.spec.ts`
- `tests/UI-testing/test_steps/test-cases-25-26.spec.ts`

The 14 API-list scenarios are in
`tests/API/test_steps/automationexercise-api.spec.ts`. `tests/UI-testing/` and
`tests/API/` are sibling folders, each with a `test_steps/` folder. Run API tests independently
with `npm run test:api`; they execute once in the `api` project rather than once
per browser. Shared API requests and account-form handling live in
`tests/API/pages/AutomationExerciseApi.ts`.

UI page objects are in `tests/UI-testing/pages/`. Purchase scenarios submit test
orders and use generated accounts, which are deleted at the end of those flows.

Use `npm run test:headed` to watch tests in a browser, `npm run test:ui` for
Playwright's interactive test runner, or `npm run report` to view the latest
HTML report.
