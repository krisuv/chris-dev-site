# CHRIS_DEV-17 – Rebuild the header, navigation and settings

- ID: CHRIS_DEV-17
- Title: Rebuild the header, navigation and settings
- Type: feat
- Status: todo
- Branch: feat/CHRIS_DEV-17

## Description

Replace the header across all screen sizes. Integrate the theme switch and locale selector into the full navigation and mobile menu.

See [overview](../docs/website-docs/01-overview.md), [shared elements](../docs/website-docs/06-shared-elements.md), [screens and accessibility](../docs/website-docs/08-screens-and-accessibility.md), [animations](../docs/website-docs/09-animations.md), [languages](../docs/website-docs/10-languages.md), [gaps and roadmap](../docs/website-docs/13-gaps-and-roadmap.md).

## Acceptance criteria

Apply the [shared acceptance criteria](../docs/tasks.md#shared-acceptance-criteria).

### Replace the header and mobile navigation

- [ ] Use the striped portrait variant for each theme. Offer links to Home, Blog stays active on posts and system pages have no active item.
- [ ] Show full navigation and settings from 720 px. Below that, the compact logo and menu button open an opaque full-screen menu with settings at the bottom.
- [ ] Verify opening, closing and navigation by keyboard and touch, including the menu button changing to a close control.

### Add the light bulb theme switch

- [ ] The bulb glows orange in dark mode and switches off in light mode. Mobile settings show the current theme.
- [ ] Switching updates the logo, scenes, controls and footer without changing layout, content or form values.
- [ ] Record the first-visit and persistence decision and test fresh visits, navigation and reloads against it.

### Replace the language selector

- [ ] List Polski, English and Deutsch in order with codes, a filled selected row and a tick. Test hover and keyboard selection.
- [ ] The 224 px list opens below the globe on larger screens and full-width above the mobile language row. Check selection, outside click and Escape.
- [ ] Test direct locale URLs and the agreed first-visit, same-page and remembered-choice behaviour across all three locales.
