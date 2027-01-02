# CHRIS_DEV-18 – Establish Playwright tests for the local site

- ID: CHRIS_DEV-18
- Title: Establish Playwright tests for the local site
- Type: chore
- Status: todo
- Branch: chore/CHRIS_DEV-18

## Description

Complete this task before rebuilding [Home in CHRIS_DEV-19](CHRIS_DEV-19.md). Replace the Playwright demo with a repeatable smoke suite for the current site. Each subsequent task extends coverage as it changes the site.

See the [Playwright configuration](../playwright.config.ts), [end-to-end tests](../__tests__/e2e/) and [test scripts](../package.json).

## Acceptance criteria

Apply the [shared acceptance criteria](../docs/tasks.md#shared-acceptance-criteria).

- [ ] Configure Playwright to use a local base URL and start the application automatically when needed. Document browser installation, server prerequisites and the commands for local and CI runs.
- [ ] Replace the example tests against playwright.dev with checks that `/en`, `/pl` and `/de` render the Home page with the correct document language and a visible main landmark.
- [ ] Exercise navigation from Home to an existing localized page and verify the destination retains the locale. Use accessible locators and avoid relying on Home sections scheduled for replacement.
- [ ] Verify `npm run test:e2e` passes with no server already running across the configured Chromium, Firefox and WebKit projects. Include a phone-width smoke check.
