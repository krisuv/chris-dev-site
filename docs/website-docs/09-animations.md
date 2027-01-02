# Animations

Motion on the site tells one story: an idea ripens and turns into a product. All other animations are short and calm. Ordinary text does not move, so that it stays easy to read.

**Penpot cannot play motion, so this file is the source of truth for it.** The Penpot frame `Animacje` shows what selected frames look like. Three things in it are out of date:

- its second part, about bricks going down to a section with past work,
- the scroll distances, because the orange now travels further,
- the order in which the speech bubbles appear.

## From orange to pyramid

This is the main animation. Scrolling drives it: the story moves forward as the visitor scrolls down and rewinds as they scroll back. The motion is long and smooth, and stretches across three texts.

1. **Fruit on the branch.** An orange with a leaf hangs still until someone scrolls.
2. **Letting go.** The branch shakes briefly, the leaf disappears, and the fruit tilts slightly and falls. The text about interfaces is beside it.
3. **Transformation.** Studs appear on the peel, the bottom narrows and the sides straighten. Halfway through, the text about the server, database and API is beside it.
4. **Finished brick.** The edges are sharp and the peel is gone. The text about automation and AI is beside it.
5. **Above the pyramid.** The brick hovers above the turquoise tower while the first outlines fly in from the sides.
6. **Connection.** The brick lands on top. The tower dips slightly and returns.
7. **Technologies.** Outlined bricks arrive from four sides. Some attach to the pyramid, others fill the space between its arms without touching anything. On a phone they settle below the pyramid and fade into the background.

There is always only **one** orange or one orange brick on screen. The long Penpot frame shows many figures one below another because they are selected moments of the same motion. The semi-transparent ones are in-between states.

Outlined bricks without a name are treated as elements in motion that are gone in the final state. This is an assumption to be confirmed.

### Timing

Positions are fractions of the whole scroll path, from 0 (start) to 1 (end). They describe the desktop layout.

| Position     | What is visible                                     |
| ------------ | --------------------------------------------------- |
| 0            | Fruit with a leaf, still                            |
| 0.13         | Fruit has let go; first text                        |
| 0.20 to 0.28 | First studs; the shape begins to change             |
| 0.36         | Half fruit, half brick; second text                 |
| 0.44 to 0.52 | The brick takes shape and the peel disappears       |
| 0.60         | Finished brick; third text                          |
| 0.68         | Brick hovers above the tower; first outlines arrive |
| 0.76         | Brick lands on the tower                            |
| 1            | All technology bricks are in place                  |

The path is about 5670 px long on desktop, 4640 px on a tablet and 4910 px on a phone. Two movements run on their own once the scroll reaches them: the branch shakes for 0.7 s, and the tower dips by 5 px and returns within 0.3 s.

## Other animations

| What moves                                  | When                                                                    | How                                                                                                                                                                                   |
| ------------------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Headings                                    | Once, on entering the screen                                            | They open from thin horizontal stripes into full letters over 0.8 s, slowing down towards the end                                                                                     |
| Speech bubbles                              | Once, on entering the screen                                            | They grow out of their tails from 55% to 100%, one after another, 0.42 s each and 0.16 s apart, slightly overshooting their final size. The order is English, German, Polish, Spanish |
| Translation in a bubble                     | On hover or tap                                                         | The line crossfades into a turquoise translation over 0.18 s. The bubble keeps its size, and the original returns when the pointer leaves                                             |
| Blog carousel                               | While on screen                                                         | It moves slowly to the left at 26 px per second, in a seamless loop. It stops under the pointer and after manual scrolling. Pause stops it for good                                   |
| Shine on the main button at the end of Home | When the e-mail line below it rises past the bottom fifth of the window | A light stripe passes beneath the label over 0.95 s                                                                                                                                   |
| Brick at the end of Home                    | Once, when the structure enters the screen                              | The orange brick falls onto the top, gaining speed, over 0.75 s                                                                                                                       |
| Light bulb                                  | On click                                                                | It turns on or off and the colours of the page change smoothly (proposal)                                                                                                             |

## Reduced motion

People who turned animations off on their device see the final state at once: the finished pyramid, complete headings and all the speech bubbles. The carousel stands still, and the path of the orange is shortened so that no empty space remains (proposal).
