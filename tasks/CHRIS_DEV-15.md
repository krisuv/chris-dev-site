# CHRIS_DEV-15 – Replace the theme, typography and shared layouts

- ID: CHRIS_DEV-15
- Title: Replace the theme, typography and shared layouts
- Type: feat
- Status: in-progress
- Branch: feat/CHRIS_DEV-15

## Description

Introduce the shared theme on the existing site. Pages and components still use the old design and will migrate in their own tasks.
Remove four obsolete Home sections and the old footer. Simplify the shared header to navigation links only.

Use the [design system](../docs/website-docs/07-design-system.md) and [responsive guidelines](../docs/website-docs/08-screens-and-accessibility.md)
for these deliverables. The shared acceptance criteria apply to these deliverables only.

## Acceptance criteria

- [ ] Define dark and light role tokens from the shared palette, including status and category pairs. Default to dark and respect the system light preference. Verify text contrast of at least 4.5:1.
- [ ] Apply Merriweather Sans to headings and buttons and DM Sans to body copy. Check the type scale and Polish and German glyphs.
- [ ] Provide spacing and radius scales, centred shared layout and 20/40/111 px side margins at 320/720/1269 px.
- [ ] Keep the reusable day/night Scene with blended edges, 760 px reading column and brick button with hover, pressed and focus states. Verify in isolation where possible. Do not redesign pages to demonstrate them.
- [ ] Show headings immediately without animation. Remove the heading reveal component, its usages, animation styles and dedicated tests.
- [ ] Remove `A11ySection` (accessibility demo), `ContactSection` (social media), `LanguageSection` (foreign languages) and `TechStackSection` (technologies) from Home in all locales. Remove their implementations and imports, without placeholders or replacements.
- [ ] Remove the shared footer from all pages without a replacement.
- [ ] Keep only the existing Contact, Home and Blog text links in the header on every screen size. Remove the logo and language selector. Keep keyboard navigation and the current locale when following links.
- [ ] Remove only dependencies made unused by these deletions, including dedicated styles, assets, helpers, translation keys in en/pl/de and obsolete test assertions. Check remaining consumers first.
- [ ] Verify Home still renders its main landmark and blog. Preserve the separate contact route, direct access to English, Polish and German URLs, keyboard access and shared contrast utilities.
- [ ] Review the final diff against the boundaries below and record focused verification after cleanup.

## Migration boundaries

- Preserve page content, structure, routes and interactions outside the listed changes. Global styles may change their appearance.
  Prefer shared compatibility aliases for old utilities. Only keep a minimal local change when a specific break caused by this migration cannot be fixed centrally.
- Undo task-introduced redesigns and unrelated repairs to the carousel, blog and contact page. Defer the new header and footer designs.
  Leave other legacy components in place. Keep accessibility checks for the new styles.
- No new screens, translations, category renaming, CI changes, dependencies or browser test infrastructure.
  Preserve independent work, including the previously retained 404, without extending it. Remove any heading reveal usage there.
- Keep tests for the deliverables and existing unrelated tests. Retire checks specific to removed UI and task-added checks for withdrawn features or unrelated redesigns.
  Report pre-existing failures separately. Do not expand the task to make unrelated tests pass.
- Compare staged, unstaged and untracked changes separately. Preserve the index and unrelated user work. Never restore whole mixed files, commit or push.
