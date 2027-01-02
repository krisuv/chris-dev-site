# CHRIS_DEV-19 – Rebuild Home and animate the orange-to-brick story

- ID: CHRIS_DEV-19
- Title: Rebuild Home and animate the orange-to-brick story
- Type: feat
- Status: todo
- Branch: feat/CHRIS_DEV-19

## Description

Replace the current Home sections with the Offer sequence. Move from the orange tree and pyramid through experience, testimonials and language bubbles to the blog carousel and closing contact invitation. Integrate the carousel from [CHRIS_DEV-21](CHRIS_DEV-21.md) when available.

See [home](../docs/website-docs/02-home.md), [design system](../docs/website-docs/07-design-system.md), [screens and accessibility](../docs/website-docs/08-screens-and-accessibility.md), [animations](../docs/website-docs/09-animations.md), [languages](../docs/website-docs/10-languages.md), [gaps and roadmap](../docs/website-docs/13-gaps-and-roadmap.md).

## Acceptance criteria

Apply the [shared acceptance criteria](../docs/tasks.md#shared-acceptance-criteria).

### Rebuild Home around the orange tree and pyramid

- [ ] Open with the tree, name, role, summary and scroll hint. Keep the primary contact button at the end.
- [ ] Place the three unheaded interface, backend and automation texts beside the figures or above them on phones.
- [ ] Show the pyramid, explanatory copy and exactly the 18 Penpot technology names. On phones place the fading bricks below the pyramid and keep all names readable by assistive technology.

### Animate the orange becoming a brick

- [ ] Follow the documented scroll positions and distances for each screen size. One fruit loses its leaf, grows studs and becomes one brick alongside the three texts.
- [ ] Check the 0.7 s branch shake, landing at 76%, 5 px tower dip over 0.3 s and arrival of the outlined technology bricks. Confirm the final unnamed brick treatment.
- [ ] Scrolling back rewinds the sequence. With reduced motion show the complete pyramid and all copy without the long empty scroll path.

### Add experience, CV and testimonials

- [ ] Use the softly blended experience background and desktop split layout. Stack the content on smaller screens.
- [ ] Only show supplied industry paragraphs and a working PDF download when available.
- [ ] Test the section with and without two attributed testimonials. Stack cards on phones and omit missing content without leaving gaps.

### Replace language scores with speech bubbles

- [ ] Use English B2+/C1, German B1+, native Polish and Spanish A1 in descending bubble size. Mark each original line with its own language.
- [ ] Reveal bubbles once in that order using the specified stagger. Stack them on phones.
- [ ] Test hover, keyboard and tap translations into the current locale, including Spanish on all three sites. Crossfade without resizing and restore the original.

### Rebuild the closing Home contact section

- [ ] Show the unfinished pyramid, guidance on what to write, the 24-hour reply promise, a localized Contact link and direct email.
- [ ] Check the one-time 0.75 s brick drop and 0.95 s button shine at their documented triggers.

### Automated tests

- [ ] Extend the [Playwright suite](CHRIS_DEV-18.md) on this branch. Verify the completed pyramid with reduced motion and follow the closing Contact link to the correct localized route on desktop and mobile.
