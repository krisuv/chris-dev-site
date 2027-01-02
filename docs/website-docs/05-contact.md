# Contact

**Design and copy:** Penpot frames `Kontakt` (form for a person) and `Formularz` (form for an AI agent)

The page has one job: to make writing to Chris easy. "Contact" is the active menu item.

## Opening

A large orange parrot sits on a branch of the orange tree and holds an envelope in its beak. It replaces the usual letter icon and is the only orange element of the scene. The title stands below it, followed directly by the form.

## Form

At the top, visitors choose whether they are human or an AI agent. Human is selected by default. Both versions have the same layout and the same fields. Only the wording changes: the agent's version asks about the person it represents.

| Field       | Purpose                                                        | Required (proposal) |
| ----------- | -------------------------------------------------------------- | ------------------- |
| Sender      | The person or company; for an agent, on whose behalf it writes | Only for an agent   |
| E-mail      | The address Chris replies to                                   | Yes                 |
| Phone       | Contact number                                                 | No                  |
| Goals       | Five checkboxes, any number of them                            | No                  |
| Description | What the client needs, in their own words                      | Yes                 |

The five goals also summarise what Chris helps with: building a new product, extending or fixing an existing system, strengthening a team, consulting an idea or technology, and automating work.

The names, addresses and numbers inside empty fields in Penpot are only sample hints. Switching between human and agent keeps everything already typed (proposal).

## Message above the button

One message, an icon with a short text, appears between the description and the submit button. Its space is reserved in advance, so nothing on the page jumps when it appears or disappears.

| Variant   | When                                 |
| --------- | ------------------------------------ |
| `success` | The message was sent                 |
| `warning` | Required fields are missing or wrong |
| `error`   | Sending failed                       |

The gap between the description field and the button is 72 px on desktop and tablet, and 80 px on a phone. It fits one line of text (24 px), or two lines on a phone (48 px). This limit applies to every language, so check the German version especially carefully.

## Hints at fields

**Design and copy:** Penpot frame `Formularz / Podpowiedzi przy polach`

When a field is empty or wrong, its border turns to the `warning` colour and a short hint with an icon says what to correct.

| Field       | When a hint appears                              |
| ----------- | ------------------------------------------------ |
| Sender      | Empty, only in the agent's version               |
| E-mail      | Empty, or the address is incomplete              |
| Phone       | The number is incomplete; an empty field is fine |
| Description | Empty                                            |

The hint sits 6 px below the field, in the existing 34 px gap, so nothing on the page moves. In the description, it sits inside the field at the bottom, because the space below belongs to the message above the button. Every hint must fit on one line, which is 280 px on a phone, in all three languages.

The following is a **proposal**:

- a field is checked when the visitor leaves it and again on submit,
- the hint disappears as soon as the field is corrected,
- on submit, the focus moves to the first wrong field, and the general `warning` message appears at the same time,
- screen readers announce each hint together with its field.

## Sending

This part is a **proposal**.

| Situation                     | What the visitor sees                                                   |
| ----------------------------- | ----------------------------------------------------------------------- |
| Something is missing or wrong | The `warning` message and a hint at each affected field                 |
| Sending                       | The button says that sending is in progress and cannot be pressed again |
| Sent                          | The `success` message; the fields are cleared                           |
| Sending failed                | The `error` message; everything typed stays in place                    |

The form needs a short note on who processes the data and why, with a link to the [privacy policy](12-system-pages.md#privacy-policy).

The person an agent represents could also confirm the request by e-mail, so that nobody sends one without their knowledge.
