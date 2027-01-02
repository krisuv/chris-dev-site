# React component guidelines

Apply these rules whenever you create or change a component.

## 1. Follow the project’s Atomic Design structure

Choose a home under `app/[locale]/ui/components/` by responsibility. Check for an existing component you can reuse first.

| Directory    | Responsibility                                              | Examples                         |
| ------------ | ----------------------------------------------------------- | -------------------------------- |
| `atoms/`     | Render one basic UI element.                                | `Avatar`, `TwoToneText`          |
| `molecules/` | Combine elements for one small task.                        | `LanguageSelect`, `BlogTimeInfo` |
| `organisms/` | Compose a complete feature or reusable block.               | `BlogCard`, `Carousel`           |
| `templates/` | Define shared layout and slots for content.                 | `SectionTemplate`                |
| `sections/`  | Assemble content and components for a specific page region. | `BlogSection`, `ContactSection`  |

Pages live in App Router `page.tsx` files under `app/[locale]/`. Compose only the layers a feature needs.
For example, `BlogSection` chooses which posts to show, `BlogCard` renders one post, and `BlogTimeInfo` displays its timing details.

## 2. Design for accessibility first

Before styling, decide how users will identify, reach and operate the component with a keyboard and a screen reader.

- Start with semantic HTML. Use links for navigation, buttons for actions and associated labels for form controls. Add ARIA only where native semantics need support.
- Give every control an accessible name. Localize labels, meaningful image descriptions and error messages using the [i18n guide](./i18n.md). Hide decorative icons from assistive technology.
- Preserve logical focus order and visible focus. When a dialog closes, return focus to the control that opened it when possible.
- Provide text cues for errors and status changes. Check contrast in both themes and respect reduced motion preferences.
- Before merging, exercise the full interaction by keyboard, check names and states with a screen reader, and verify the layout at 200% zoom in all supported languages.

See [Screens and accessibility](./website-docs/08-screens-and-accessibility.md) for site-specific design details.

## 3. Use React 19 function components and Hooks

- Write TypeScript function components with typed props. Keep rendering pure and treat props and state as immutable.
- Default to [Server Components](https://nextjs.org/docs/app/getting-started/server-and-client-components). Put `'use client'` at the smallest boundary that needs state, event handlers or browser APIs.
- Follow the [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks). Call Hooks at the top level of a function component or custom Hook, before early returns. React 19's `use` API can also run in conditions and loops.
- Keep state close to the interaction. Calculate derived values during render, handle user actions in event handlers and reserve `useEffect` for synchronizing with external systems. Clean up subscriptions and timers.
- Use `useId` to connect labels, hints and errors across repeated component instances. Use stable data IDs for list keys.
- When a function component needs to expose a DOM node, accept `ref` as a prop. For forms backed by Actions, use `useActionState` when the UI needs the result and pending state.

See the [Rules of React](https://react.dev/reference/rules) and [React 19 API examples](https://react.dev/blog/2024/12/05/react-19).
