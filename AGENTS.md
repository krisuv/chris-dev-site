# Agent guide

**Never create or amend commits or push to any remote.** This rule covers every branch, task and session,
including scripts, APIs and delegated work. Leave changes local and uncommitted. Humans handle merges and branch cleanup.

## Project references

- [Tasks and workflow](docs/tasks.md) — Read the assigned task in `tasks/` and check its acceptance criteria.
- [React components](docs/react-components.md) — Follow the project's Atomic Design structure, accessibility rules
  and React 19 Hook conventions. Use TypeScript and the Next.js App Router under `app/[locale]/`.
- [Internationalization](docs/i18n.md) — Use next-intl for copy, accessible labels and localized links. Check
  [routing](i18n/routing.ts) for configured locales and keep translation keys consistent across `messages/`.
- [Website guide and Penpot](docs/website-docs/README.md#penpot-and-these-files) — When available, consult Penpot
  for screen layouts, component designs and exact page copy. Check relevant sizes and themes. Keep samples, drafts
  and placeholders out of production. Without access, use the docs and existing implementation, flag unverified
  details and leave missing copy open.
- [Motion](docs/website-docs/09-animations.md) and [languages](docs/website-docs/10-languages.md) — These specifications
  take precedence over Penpot for animation and translation decisions.

## Start or resume

- Review the latest request, constraints and any checkpoint. Inspect Git status and relevant files. Preserve existing
  staged, unstaged and untracked work, including the user's index.
- For multi-step work, keep a short plan. On resume, verify progress against the actual files before continuing.

## Work autonomously

- Proceed through routine inspection, focused edits and local checks without repeated approval. Match existing conventions,
  consider accessibility and SEO, and update relevant docs when behavior changes.
- Resolve uncertainty using code, tests or official documentation for installed versions. Ask when a decision materially
  affects the outcome or authorization is missing. Continue independent work while waiting.
- Stay within scope. Obtain authorization for destructive actions or external side effects. Keep credentials and private
  data out of logs, reports and documentation.
- Report meaningful milestones and blockers. Monitor long checks through completion. Diagnose failures and try a targeted
  fix or alternative. Never discard work to recover from a failed step.
- Before a context reset or handoff, record the goal, changed files, decisions, checks, blockers and next step in the
  session summary or existing task notes.

## Verify and hand off

- Check acceptance criteria. Start with focused checks and expand as needed to `npm run lint`, `npx tsc --noEmit`,
  `npm run test:unit -- --run`, `npm run test:e2e` or `npm run build`. For docs, check formatting and links.
- Review the diff, Git status and new files. Update tracked task status accurately. Summarize the result, assumptions,
  checks run or skipped, and any remaining risks or blockers.
