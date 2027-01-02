# CHRIS_DEV-21 – Build the Blog, post pages and Home carousel

- ID: CHRIS_DEV-21
- Title: Build the Blog, post pages and Home carousel
- Type: feat
- Status: todo
- Branch: feat/CHRIS_DEV-21

## Description

Adapt the existing cards to use the same published content on the Blog index, individual articles and the [Home page](CHRIS_DEV-19.md). Include the newsletter teaser.

See [home](../docs/website-docs/02-home.md), [blog](../docs/website-docs/03-blog.md), [design system](../docs/website-docs/07-design-system.md), [screens and accessibility](../docs/website-docs/08-screens-and-accessibility.md), [animations](../docs/website-docs/09-animations.md), [languages](../docs/website-docs/10-languages.md).

## Acceptance criteria

Apply the [shared acceptance criteria](../docs/tasks.md#shared-acceptance-criteria).

### Connect real posts to reusable blog cards

- [ ] Render cover, category, title, summary, publication date and reading time consistently. Use the specified icons and theme colours for all five categories.
- [ ] Localize category names, dates and reading times. Document and test the agreed behaviour for missing translations.
- [ ] Exclude sample posts from production. Check zero, one and many posts against the agreed visibility and overflow decisions.

### Replace the Blog placeholder and add the newsletter teaser

- [ ] Show the thicket, pinned orange note, heading and introduction. Feature the first post with its cover beside the text on desktop and above it elsewhere.
- [ ] Display remaining cards in two columns or one on phones. Verify that every published post is reachable.
- [ ] The closed shop and orange poster lead back to the posts. No signup or email field appears.

### Build localized blog post pages

- [ ] Layer the centered cover behind the header with the documented filter and gradient for each theme.
- [ ] Follow the cover with title, category, date and reading time, summary and article. Verify the 680, 640 and 280 px reading widths.
- [ ] Style paragraphs, headings, lists, quotes, links and code. Confirm the code typeface decision and keep long lines scrollable inside the code box.

### Replace the Home blog carousel

- [ ] Apply the agreed empty-blog behaviour to Home and navigation. Check one post and multiple posts without sample cards.
- [ ] Loop left at 26 px/s while visible. Stop on hover and manual scroll, respect persistent pause and start stationary under reduced motion.
- [ ] Verify back, pause, next and article links by keyboard and touch.
