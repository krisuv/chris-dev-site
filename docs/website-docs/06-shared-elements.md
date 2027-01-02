# Shared elements

These elements appear on every page and work the same way everywhere.

## Header

**Design:** Penpot frame `Komponenty mobile i tablet` and the top of every page frame

The header lies directly on the scene, without a background of its own. The logo is on the left and the menu on the right: **Offer, Blog, About, Contact**. After a wider gap come the globe with the current language code and the light bulb. The current page is highlighted in orange.

The logo is a portrait of Chris made of horizontal stripes, with "Chris.dev" overlapping its bottom edge. In the dark theme, the outlines of the face match the outline of the lettering. In the light theme, the lettering has no outline and the bottom of the face fades out.

## Mobile menu

**Design:** Penpot frame `Komponenty mobile i tablet`

On a phone, the header holds only a smaller logo and a button with three lines. The button opens a full-screen menu with a solid, opaque background. The items stand one below another, separated by thin lines. Two settings are at the bottom: language and theme, each with its current value. The three lines turn into a cross that closes the menu.

Choosing a page also closes the menu, and the page underneath does not scroll (proposal).

## Language dropdown

**Design:** Penpot frame `Wybór języka`, components `Lista języków` and `Opcja języka`

The globe with the current language code opens a short list: **Polski (PL), English (EN), Deutsch (DE)**, in this order. Each language is named in itself, whatever the language of the page. The selected one has a filled row and a tick instead of its code. An option has three states: default, hovered and selected.

On desktop and tablet, the list is 224 px wide, with rows 48 px high. It opens 14 px below the globe and is aligned to the right edge of the header. On a phone, tapping the language row in the mobile menu opens the same list directly above that row, across the full width of the menu.

The list closes after a choice, a click outside it or the Esc key. Arrow keys move between options and Enter selects one (proposal). What happens to the page after a change is described in [10-languages.md](10-languages.md#choosing-a-language).

## Dark and light theme

The bulb switches the theme. It glows orange in the dark theme and is off in the light one. Both themes have the same content and layout. The light theme is not an inversion of colours but the same scene by day.

On the first visit, the site follows the theme set on the device. Later it remembers the visitor's choice (proposal).

## Footer

**Design and copy:** Penpot frame `Stopka / panorama`, which holds a separate footer for each menu page and screen width

A sunset panorama stretches above the footer: dark trees and palms with an orange sun between them. Each of the four menu pages has its own version. For the other pages, take the footer shown in their frames. Below it are five fields with thicker edges that resemble bricks:

1. e-mail address,
2. LinkedIn profile,
3. GitHub profile,
4. copyright with the company name and tax number (NIP),
5. a short signature about the site being made in the EU, with the EU flag. It stays in English in every language version (proposal).

The icons are not brand logos: a mailbox stands for e-mail, a briefcase for LinkedIn and a manuscript with a quill for GitHub. The tax number appears only in the footer. **To be supplied:** the tax number and the LinkedIn address. The year should update itself (proposal).

## Favicon

**Design:** Penpot frames `Favicon / duży (180 i więcej)` and `Favicon / mały (16, 32, 48)`

The browser tab icon is the portrait from the logo, without the lettering, on a light cyan background (`#7ad6d2`) with rounded corners. Small sizes use a tighter crop and a darker portrait, so that the face stays recognisable. One version serves both themes, because its own background is visible on light and dark tabs.

Ready files are in the [favicon](favicon/) folder next to this documentation: `favicon.ico` (16, 32 and 48 px) and PNG files of 16, 32, 48, 180, 192 and 512 px.
