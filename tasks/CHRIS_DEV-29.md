# CHRIS_DEV-29 – Verify the redesign before launch

- ID: CHRIS_DEV-29
- Title: Verify the redesign before launch
- Type: chore
- Status: todo
- Branch: chore/CHRIS_DEV-29

## Description

Run the regression suites delivered with each task and review the complete localized site against the current frames and launch requirements.

See [screens and accessibility](../docs/website-docs/08-screens-and-accessibility.md), [animations](../docs/website-docs/09-animations.md), [languages](../docs/website-docs/10-languages.md), [gaps and roadmap](../docs/website-docs/13-gaps-and-roadmap.md).

## Acceptance criteria

Apply the [shared acceptance criteria](../docs/tasks.md#shared-acceptance-criteria).

- [ ] Exercise each route at 320, 720 and 1269 px, between breakpoints and at 200% zoom in both themes and all three locales. Check overflow, contrast, keyboard focus, touch targets and image descriptions.
- [ ] Confirm the full Vitest and Playwright suites pass on the release candidate. Review results for reduced motion, carousel pause, locale and theme changes, form feedback and real error statuses.
- [ ] Verify domain, NIP, LinkedIn, reviewed policy and all three language versions. Check missing optional content leaves no placeholders or dead links.
