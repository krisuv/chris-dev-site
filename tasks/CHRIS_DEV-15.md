# CHRIS_DEV-15 – Replace the theme, typography and shared layouts

- ID: CHRIS_DEV-15
- Title: Replace the theme, typography and shared layouts
- Type: feat
- Status: todo
- Branch: feat/CHRIS_DEV-15

## Description

Replace the existing palette and fonts and build the reusable scene, reading column, heading and button styles for the redesigned pages.

See [design system](../docs/website-docs/07-design-system.md), [screens and accessibility](../docs/website-docs/08-screens-and-accessibility.md), [animations](../docs/website-docs/09-animations.md).

## Acceptance criteria

Apply the [shared acceptance criteria](../docs/tasks.md#shared-acceptance-criteria).

### Replace the existing theme and typography

- [ ] Define the documented dark and light colours by role, including status and category colours. Check text contrast of at least 4.5:1.
- [ ] Use Merriweather Sans for headings, buttons and logo lettering and DM Sans for body copy. Verify the type scale and Polish and German glyphs.
- [ ] Apply the spacing and radius scales and switch side margins from 20 to 40 to 111 px at 320, 720 and 1269 px respectively.

### Build the shared scene and content layouts

- [ ] Horizontal-line artwork uses the appropriate day or night variant, keeps the header legible and blends into the page without visible seams.
- [ ] Provide the shared reading column and brick buttons with the specified hover and pressed states.
- [ ] Headings reveal once over 0.8 s. Ordinary text stays still and error pages skip the effect.
