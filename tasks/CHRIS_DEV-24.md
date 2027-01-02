# CHRIS_DEV-24 – Build the 404 and server error pages

- ID: CHRIS_DEV-24
- Title: Build the 404 and server error pages
- Type: feat
- Status: todo
- Branch: feat/CHRIS_DEV-24

## Description

Provide two static recovery screens with the shared header and footer and no active navigation item.

See [screens and accessibility](../docs/website-docs/08-screens-and-accessibility.md), [system pages](../docs/website-docs/12-system-pages.md).

## Acceptance criteria

Apply the [shared acceptance criteria](../docs/tasks.md#shared-acceptance-criteria).

- [ ] Unknown addresses return HTTP 404 with the missing top brick and a localized Home action.
- [ ] Server failures preserve the actual 5xx status and show the collapsed pyramid, email, same-address retry and Home link.
- [ ] Test both responses directly. Place artwork above the text below desktop width and disable animations.
