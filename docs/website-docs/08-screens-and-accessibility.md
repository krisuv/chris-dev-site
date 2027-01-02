# Screens and accessibility

The content is the same on every screen. The layout, heading sizes and spacing change.

|                              | Phone        | Tablet       | Desktop       |
| ---------------------------- | ------------ | ------------ | ------------- |
| Window width                 | from 320 px  | from 720 px  | from 1269 px  |
| Side margins                 | 20 px        | 40 px        | 111 px        |
| Gap between sections on Home | about 220 px | about 276 px | 340 to 410 px |

On screens wider than the design, the content stays centred and does not stretch, while scenes and backgrounds fill the whole window (proposal).

## What changes

| Element                      | Phone                                                           | Tablet                      | Desktop                                           |
| ---------------------------- | --------------------------------------------------------------- | --------------------------- | ------------------------------------------------- |
| Header                       | Small logo and menu button                                      | Full menu, tighter          | Full menu                                         |
| Texts beside the orange      | Above the figures                                               | Beside the figures          | Beside the figures                                |
| Pyramid                      | Full screen width                                               | Centred, smaller            | Centred                                           |
| Technology bricks            | Below the pyramid, fading until they vanish into the background | Around the pyramid          | Around the pyramid                                |
| Experience                   | Heading, text, CV button                                        | Heading, text, CV button    | Heading and button on the left, text on the right |
| Testimonials                 | One below another                                               | Two side by side            | Two side by side                                  |
| Speech bubbles               | One below another                                               | Loosely arranged            | Loosely arranged                                  |
| Featured post                | Cover above the text                                            | Cover above the text        | Cover beside the text                             |
| Other posts                  | One column                                                      | Two columns                 | Two columns                                       |
| E-mail and phone in the form | One below another                                               | Side by side                | Side by side                                      |
| Error pages                  | Illustration above the text                                     | Illustration above the text | Text on the left, illustration on the right       |
| Language dropdown            | In the mobile menu, full width                                  | Below the globe             | Below the globe                                   |
| Footer                       | Fields one below another                                        | Fields in rows              | Fields in rows                                    |

On a phone, the last technology bricks are almost invisible, and this is intentional. The full list of technologies must therefore also be available as plain text for screen readers (proposal).

Text length differs between languages, and German is usually the longest. Buttons, the menu, field labels and form messages must fit in all three without breaking the layout.

## Accessibility

Apart from contrast and the carousel pause, the points below are a **proposal**, because the design does not show them.

- **Contrast:** the checked pairs of text and background colours reach at least 4.5:1 in both themes.
- **Keyboard:** every element can be reached and used without a mouse, and the focused one has a clear orange outline.
- **Touch:** buttons and icons have a target of at least 44 × 44 px, even when the icon itself is smaller.
- **Motion:** the carousel can be stopped, and people with reduced motion enabled see the final state at once.
- **Images:** meaningful ones have a description, in the language of the page. Screen readers skip decorative ones.
- **Colour:** it is never the only carrier of information. Form messages also have an icon and text, and categories a name and an icon.
- **Language:** each page declares its language, and every speech bubble declares its own, so that screen readers pronounce them correctly.
- **Zoom:** at 200% the site stays readable and does not scroll sideways.
