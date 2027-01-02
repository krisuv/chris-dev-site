# Blog

The blog shows how Chris thinks about his work. "Blog" is the active menu item on both the list and a single post.

## Blog list

**Design and copy:** Penpot frame `Blog`

### Opening

The scene is a dense thicket that turns into a large tree on the right. An orange note is pinned to the trunk, the only orange element in the image. The title and one sentence about the blog stand in front of it. The note may link to the newest post (proposal).

### Posts

The first post is featured on a wide card, with the cover on the left and a large title and description on the right. Four regular cards follow, two in a row.

Every post has the same attributes, used on its card and on its page:

- cover image,
- category, one of Backend, Frontend, Ideas, Programming and Management, each with its own colour and icon,
- title,
- short description of one or two sentences,
- publication date,
- reading time.

Clicking anywhere on a card opens the post (proposal).

The posts in Penpot are **examples** and must not appear on the live site. Chris will add real articles over time. Until the first one exists, hide Blog in the menu and on Home (proposal).

### Newsletter teaser

At the bottom stands a shop that has not opened yet: no sign, an empty interior and a single bare bulb. An orange poster taped to the window says that a newsletter is coming and sends the reader back to the posts. It is only a teaser, without a sign-up form or an e-mail field.

## Blog post

**Design:** Penpot frame `Wpis na blogu`. The title, article and date in it are samples.

A post opens with its cover and continues as one comfortable column of text, like About. Everything except the article itself comes from the post card. The order is:

1. cover image,
2. title,
3. category,
4. publication date and reading time,
5. short description,
6. article.

### Cover

The cover takes exactly the place of the background scene on [About](04-about.md): it fills the top of the page from edge to edge, behind the header. It is cropped to fill the area, so keep the important part of the image near the centre. Three layers keep any cover in the style of the site:

1. the cover itself at the bottom,
2. a subtle cyan filter,
3. a gradient that darkens the top for the menu and blends the bottom into the page background. In the light theme, it brightens instead.

|                                      | Dark theme                                                 | Light theme                                                             |
| ------------------------------------ | ---------------------------------------------------------- | ----------------------------------------------------------------------- |
| Filter                               | `#46bdb8` at 18%                                           | `#74b8b4` at 50%                                                        |
| Gradient colour                      | `#021212`                                                  | `#dcf2ef`                                                               |
| Gradient opacity, from top to bottom | 100% at 0, 61% at 29%, 18% at 49%, 65% at 89%, 100% at 99% | 100% at 0, 86% at 17%, 20% at 40%, 8% at 68%, 70% at 88%, 100% at 98.5% |

The cover area is 1532 × 813 px on desktop, 1455 × 772 px on a tablet and 1042 × 553 px on a phone. Covers should be at least 1600 px wide, and ideally 3072 × 1630 px. The sample in Penpot is smaller, so it looks soft.

### Article

The text column is 680 px wide on desktop, 640 px on a tablet and 280 px on a phone. Blocks are 40 px apart, and elements within one section 16 px.

An article may contain paragraphs, subheadings, lists, quotes, links and code. Their styles are in the [design system](07-design-system.md#article-elements). On a phone, long lines of code scroll inside their box and never widen the page.

## Not in the design

- a blog without posts,
- a way to show more posts than fit on the list,
- browsing by category.
