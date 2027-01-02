# Design system

**Design:** Penpot frame `Design system`

The style in one sentence: a dark, calm landscape of horizontal lines, in which turquoise builds the world and orange points to the most important thing.

## Principles

1. **Orange is rare.** Each scene has one main orange element: a fruit, a note or a parrot. Outside the scenes, orange belongs to the active menu item, the main button, the transforming brick, the newsletter poster, the lit bulb and small accents in the footer.
2. **Thicker top edge.** Fields, carousel buttons and speech bubbles have a top edge clearly thicker than the others. It echoes the lines of the illustrations.
3. **The brick as a signature.** The main button and the footer have thicker right and bottom edges, like a brick seen from above.
4. **An outline is a promise.** An element with a dashed outline is yet to be built or is just joining the structure.
5. **Room to breathe.** Large empty spaces separate the sections, and content is never crowded.

## Colours

### Palette

Names of colours and of all variables are in English and match those in Penpot.

| Name        | Colour               | Used for                                              |
| ----------- | -------------------- | ----------------------------------------------------- |
| `primary`   | cyan                 | headings, menu, edges, illustration lines             |
| `secondary` | orange               | main button, active menu item, one element of a scene |
| `success`   | green                | confirmation that a message was sent                  |
| `warning`   | yellow               | something still needs to be filled in                 |
| `error`     | red                  | something failed                                      |
| `neutral`   | near-black turquoise | page background                                       |

The higher the shade number, the darker the colour.

| Shade | `primary` | `secondary` | `success` | `warning` | `error`   | `neutral` |
| ----- | --------- | ----------- | --------- | --------- | --------- | --------- |
| 50    | `#eaf6f5` |             |           |           |           |           |
| 300   | `#7ad6d2` | `#f3bb7d`   |           |           |           |           |
| 400   | `#5cc4c0` | `#f6a94a`   | `#5fd07a` | `#ddd751` | `#f4827c` |           |
| 500   | `#46bdb8` | `#e9942f`   |           |           |           |           |
| 600   | `#3f8784` | `#eb8825`   |           |           |           |           |
| 700   | `#2d7d7d` | `#df842d`   | `#1b6b34` | `#5c5300` | `#a32b2b` |           |
| 800   | `#246868` | `#7d4604`   |           |           |           |           |
| 900   | `#0b4b4b` | `#542b0e`   |           |           |           |           |
| 950   |           | `#1e0f00`   |           |           |           | `#021212` |

For `success`, `warning` and `error`, shade 400 is for the dark theme and shade 700 for the light one. These colours serve messages only and are never decoration.

### Usage

| Used for                                               | Dark theme | Light theme |
| ------------------------------------------------------ | ---------- | ----------- |
| Page background                                        | `#021212`  | `#dcf2ef`   |
| Inset backgrounds, e.g. Experience and Human languages | `#051d1d`  | `#c6e9e5`   |
| Background of the final section and footer on Home     | `#041a1a`  | `#dcf2ef`   |
| Form fields and testimonial cards                      | `#021212`  | `#f6fcfb`   |
| Speech bubbles                                         | `#021212`  | `#fafefd`   |
| Selected option of the switch                          | `#0b4b4b`  | `#bfe6e2`   |
| Text                                                   | `#eaf6f5`  | `#0c2e2e`   |
| Headings, menu, labels                                 | `#7ad6d2`  | `#0f6b68`   |
| Post title on a card                                   | `#46bdb8`  | `#0f706d`   |
| Message: success                                       | `#5fd07a`  | `#1b6b34`   |
| Message: warning                                       | `#ddd751`  | `#5c5300`   |
| Message: error                                         | `#f4827c`  | `#a32b2b`   |
| Active menu item                                       | `#eb8825`  | `#984a05`   |
| Edges of fields and cards                              | `#3f8784`  | `#3f8784`   |
| Strong edge: bubble, selected option                   | `#7ad6d2`  | `#1f7a77`   |
| Edges of footer bricks                                 | `#0b4b4b`  | `#a6d8d4`   |
| Lines in the mobile menu                               | `#1d4a49`  | `#8cc9c4`   |
| Main button                                            | `#e9942f`  | `#e9942f`   |
| Edge of the main button                                | `#7d4604`  | `#b9651a`   |
| Label of the main button                               | `#1e0f00`  | `#1e0f00`   |
| Illustration lines and bubble shadow                   | `#5cc4c0`  | `#86ceca`   |
| Turquoise bricks                                       | `#2d7d7d`  | `#86d6d1`   |
| Orange bricks                                          | `#eb8825`  | `#f8b262`   |

The page background is never black or white, only a very dark or very light turquoise. The label on an orange button is always dark.

The light set is not yet saved as colours in Penpot. Its values come from the finished screens.

### Post categories

| Category    | Dark: background and text | Light: background and text |
| ----------- | ------------------------- | -------------------------- |
| Backend     | `#1a0b0b`, `#dd5353`      | `#fbe3e1`, `#a32b2b`       |
| Frontend    | `#042713`, `#12db66`      | `#d8f5e3`, `#0b6b35`       |
| Ideas       | `#1c2a0b`, `#7dc328`      | `#e9f6d6`, `#3f6b0c`       |
| Programming | `#1d0f2b`, `#ba78ff`      | `#efe3fb`, `#6b2fb0`       |
| Management  | `#2d2d11`, `#dddb53`      | `#fbf3c4`, `#5c5300`       |

## Typography

Everything starts from body text at 16 px. All other sizes come from one scale: **14, 16, 18, 20, 24, 28, 32, 36 and 42 px**. Do not add other sizes. The only exception is the lettering in the logo, which scales with the drawing.

**Merriweather Sans** is used for headings, the logo and buttons. **DM Sans** is used for everything else. The one addition is **DM Mono** for code in blog posts (proposal). Headings are strong and compact, without an outline. Text has generous line height for comfortable reading and is aligned to the left. Both typefaces must cover Polish and German characters.

| Style                                         | Desktop | Tablet | Phone | Weight | Line height |
| --------------------------------------------- | ------- | ------ | ----- | ------ | ----------- |
| Home title and the title of its final section | 42 px   | 36 px  | 28 px | 800    | 1.2         |
| Title of other pages                          | 36 px   | 36 px  | 28 px | 800    | 1.2         |
| Section heading                               | 32 px   | 32 px  | 24 px | 800    | 1.2         |
| Title of the featured post                    | 36 px   | 32 px  | 24 px | 800    | 1.2         |
| Title on a post card                          | 24 px   | 20 px  | 20 px | 800    | 1.35        |
| Small heading, language name                  | 20 px   | 20 px  | 20 px | 700    | 1.35        |
| Text beside the falling orange                | 24 px   | 20 px  | 20 px | 500    | 1.6         |
| Testimonial quote                             | 20 px   | 20 px  | 18 px | 400    | 1.6         |
| Body text                                     | 16 px   | 16 px  | 16 px | 400    | 2.0         |
| Card description, field value                 | 16 px   | 16 px  | 16 px | 400    | 1.75        |
| Menu                                          | 18 px   | 18 px  | 18 px | 600    | 1.4         |
| Button                                        | 18 px   | 18 px  | 18 px | 800    | 1.4         |
| Form message                                  | 16 px   | 16 px  | 16 px | 500    | 1.5         |
| Field label                                   | 14 px   | 14 px  | 14 px | 600    | 1.3         |
| Hint at a field                               | 14 px   | 14 px  | 14 px | 500    | 1.3         |

On desktop and tablet, the lines in the speech bubbles are 32, 24, 18 and 16 px, in the order English, German, Polish and Spanish. On a phone they are 20, 18, 18 and 16 px.

Letters in headings are slightly tightened, by about 1 px. Letters in body text are slightly spaced out, by 0.36 px.

## Spacing and shapes

- Spacing inside elements: 8, 10, 16, 26, 34, 44 and 72 px.
- Corner radius: 5 px for small elements, 8 px for fields, buttons and bubbles, 18 px for post cards.
- Reading column: text is at most **760 px** wide. Every paragraph respects this limit, also outside the reading column.
- Margins and gaps between sections are in [08-screens-and-accessibility.md](08-screens-and-accessibility.md).

## Components

| Component               | Look                                                                                                                                                            |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Main button             | Orange, 52 px high. Edge of 2 px, and 7 px on the right and bottom. On hover it brightens to `#f6a94a`. When pressed, the thick edges shrink to 3 px.           |
| CV download button      | The same shape, but outlined and with a download icon. It does not compete with the contact button.                                                             |
| Form field              | Label inside the field, at the top. Edge of 1 px, top edge of 4 px.                                                                                             |
| Checkbox                | A 36 px square with a thicker top. A tick marks the selection.                                                                                                  |
| Human / AI agent switch | Two equal halves in one frame, each with an icon. The selected one has a filled background.                                                                     |
| Form message            | A 17 px icon and text in `success`, `warning` or `error`, without a frame or background. Every variant has its own icon. Its space is reserved even when empty. |
| Post card               | A large cover with a category label, and text without a frame below it. Only the featured post has a thin frame.                                                |
| Speech bubble           | A rectangle with a tail. Edge of 2 px, top edge of 5 px. Horizontal lines form its shadow.                                                                      |
| Testimonial card        | A quote and a signature. The current dashed frame marks missing content; a real testimonial gets a solid one (proposal).                                        |
| Carousel buttons        | Three small fields with icons: back, pause, next.                                                                                                               |
| Form field to correct   | Border in the `warning` colour. The text of an empty field is body colour at 65% opacity.                                                                       |
| Hint at a field         | A warning icon and a short text in the `warning` colour.                                                                                                        |
| Language dropdown       | A framed list with a thicker top edge. The selected row is filled and has a tick.                                                                               |

### Article elements

| Element                     | Look                                                                                         |
| --------------------------- | -------------------------------------------------------------------------------------------- |
| Subheading                  | Merriweather Sans, 24 px, weight 800                                                         |
| Paragraph                   | Body text, 16 px, line height 2                                                              |
| Short description and quote | DM Sans, 20 px, weight 500, line height 1.6. A quote also has a 4 px line on the left        |
| List                        | Square 8 px markers                                                                          |
| Link                        | Underlined, in the heading colour                                                            |
| Code                        | DM Mono, 14 px, line height 1.7, in a box with a 1 px edge, a 4 px top edge and 8 px corners |

## Illustrations

Images are made of horizontal lines of varying thickness. On a dark background, a thicker line means more light. There are no greys, smooth shadows or frames.

- **Nature** should look hand-made: irregular leaves, gaps in the crown, no duplicated copies.
- **Bricks** are seen at an angle from above, without brand marks. Solid ones already stand, outlined ones are still arriving.
- **The photo of Chris** is the only photograph in the scenes. Blog covers are separate images chosen for each post.
- **Transitions:** scenes darken at the top so that the menu is readable, and blend smoothly into the background at the bottom. The edge of an image is never visible.
- **The light theme** shows the same world by day. Lines and bricks are lighter, and a glow behind the bricks looks like the sun behind a cloud.

A new drawing must have the same stroke, light and scale as the rest. Already rejected: a carrier pigeon, smooth trees that look like 3D models, blog posts on a string and other drawing styles.
