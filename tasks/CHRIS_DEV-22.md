# CHRIS_DEV-22 – Build and deliver human and AI contact forms

- ID: CHRIS_DEV-22
- Title: Build and deliver human and AI contact forms
- Type: feat
- Status: todo
- Branch: feat/CHRIS_DEV-22

## Description

Replace the Contact placeholder with the parrot scene and both form modes. Connect validation, localized feedback and message delivery. Public submissions depend on the [privacy policy](CHRIS_DEV-23.md).

See [contact](../docs/website-docs/05-contact.md), [design system](../docs/website-docs/07-design-system.md), [screens and accessibility](../docs/website-docs/08-screens-and-accessibility.md), [system pages](../docs/website-docs/12-system-pages.md), [gaps and roadmap](../docs/website-docs/13-gaps-and-roadmap.md).

## Acceptance criteria

Apply the [shared acceptance criteria](../docs/tasks.md#shared-acceptance-criteria).

### Replace the Contact placeholder with both form variants

- [ ] Default to human mode. Switching to AI agent changes the wording to describe the represented client while retaining the same layout.
- [ ] Include sender, email, phone, five independently selectable goals and description. Stack email and phone on mobile and keep example hints out of submitted values.
- [ ] Check typed values across mode and language changes against the agreed retention behaviour.

### Add localized contact validation and feedback

- [ ] Confirm required fields for both modes, including sender and phone. Test empty and malformed inputs, correction and resubmission.
- [ ] Pair warning borders with an icon and a field-specific hint. Fit each hint on one 280 px line, with the description hint inside its field.
- [ ] Reserve 72 px above the button or 80 px on phones. Verify warning, success and error messages fit in all languages and are announced accessibly.

### Deliver contact requests and handle failures

- [ ] Validate submissions on the server and verify delivery to the intended inbox with mode, contact details, selected goals and description.
- [ ] Test invalid requests, repeated clicks while pending, confirmed delivery and failed delivery with retry. Preserve input on failure and clear only after success.
- [ ] Show the processing notice and working localized privacy link beside submit before enabling public submissions.
