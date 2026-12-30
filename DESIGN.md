# Design decisions

Read this before changing how the site looks or reads. It says what was chosen and why, so that a later change fits in
instead of starting a new style. The values live in `src/styles/global.css`.

## What the site has to do

A visitor from a company in Europe or the USA, not necessarily technical, should understand within ten seconds what
BlueFox Mind does, see one real thing working, and find it easy to book a call.

The idea behind everything: **anyone can say "our AI works"; we show how it was checked.** Every section either lets the
visitor try something or shows a count they can verify.

## Voice

- **We**, the company. The founder appears by name, in the third person, on Home, Company and Research.
- Plain words first. Technical words only under "for your engineers", in "The full story" and in "For researchers".
- Counts before percentages: "3,986 of 4,050", not "98.4 %". Counts are easier to judge.
- Say what does not work next to what does. No invented clients, team, numbers or quotes.
- Sentence case everywhere. No em dashes, no all-capitals labels, no small label above a title.
- Buttons say what happens: "Book a call", "See our work", "Next case".

## Colour

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--bg` / `--bg-elev` | `#f6f8fd` / `#ffffff` | `#0a1028` / `#121a3a` | page / cards |
| `--fg` / `--muted` | `#0d1530` / `#4b5673` | `#eef1fb` / `#b0bad8` | text / secondary text |
| `--accent` | `#1f3fc4` | `#a3b6ff` | links, marks |
| `--room` | `#1f3fc4` | `#2440bd` | the one full-blue section |
| `--marker` | `#ffe066` | yellow at 32 % | the highlighter |
| `--good` / `--bad` | `#11704a` / `#b0261d` | `#6fdca6` / `#ffa79e` | right / wrong, always with a word and an icon |

- **One blue room per page.** It holds the strongest moment (the three cases on Home, "Check us, too" on Company).
- **The highlighter marks evidence, never decoration.** Use it only on the words that prove something.
- No gradients on text, no glows, no glass, no grid background.

## Type

**Atkinson Hyperlegible Next**, one family for everything. The Braille Institute drew it for people with low vision,
which suits a company whose main client work is books for blind readers. It is free (OFL) and served from our own site.

- Titles: bold, tight (`.display`, `.section-title`). Text: 17 px, small labels never under 14 px, lines under about 70 characters.
- The font has no arrow signs. Use `Icon.astro` for icons, never typed arrows.

## Layout

- One column of content, `max-w-6xl`, left-aligned. Cards only for things that are really separate objects.
- Images are shown whole when they are charts or screens someone must read.
- On phones the text comes before the portrait, and cards drop their second sentence.
- Panels that replace each other share one place, so the page never jumps.
- Touch targets are at least 44 px high.

## The pieces that make it ours

| Piece | File | Rule |
|---|---|---|
| Hear a book | `AudiobookDemo.astro` | Real sound and real timings. The highlighter follows the voice. |
| Ask a document | `CitationDemo.astro` | Made-up contracts, and it says so. Every number opens its proof. |
| Three real cases | `Cases.astro` | True stories only, each with its source. The visitor decides before the answer shows. |
| One square per test | `CountGrid.astro` | Each square is one real test. Mistakes are drawn, never left out. |
| Photo and map slider | `CompareSlider.astro` | Real output, and the caption says where it is wrong. |

## Motion

Only when it explains something: the highlighter follows the voice or sweeps over the proof, and a project's picture
travels from its card to its page. Nothing fades in on scroll. With "reduce motion" switched on, everything appears at
once.

## Always check

- Text contrast of 4.5 to 1 or better, in light and in dark.
- Keyboard only: every control can be reached, and the focus is visible.
- 320 px wide, and in French, which is longer.
- JavaScript off: everything can still be read (`.needs-js` hides what cannot work), the email address included.

## The research behind it

| What was found | What we did |
|---|---|
| People judge how a site looks within 50 ms ([Lindgaard 2006](https://www.tandfonline.com/doi/abs/10.1080/01449290500330448)), and prefer simple, familiar layouts ([Tuch 2012](https://research.google/blog/users-love-simple-and-familiar-designs-why-websites-need-to-make-a-great-first-impression/)) | One clear sentence, one demo, a usual page structure |
| The risk of leaving is highest in the first 10 seconds and stays high until about 30 ([Liu, White and Dumais 2010](https://www.microsoft.com/en-us/research/publication/understanding-web-browsing-behaviors-through-weibull-analysis-of-dwell-time/), [explained by NN/g](https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/)) | Something to press on the first screen |
| People read 20 to 28 % of the words on a page ([Nielsen 2008](https://www.nngroup.com/articles/how-little-do-users-read/)) | Short sentences, details one click away |
| 57 % of viewing time goes to the first screen ([NN/g 2018](https://www.nngroup.com/articles/scrolling-and-attention/)) | The blue section shows at the bottom of the first screen |
| Technical words lower interest, even when they are explained ([Shulman 2020](https://news.osu.edu/the-use-of-jargon-kills-peoples-interest-in-science-politics/)); needlessly long words make the writer look less intelligent ([Oppenheimer 2006](https://www.eurekalert.org/news-releases/808085)) | A plain version of every project comes first |
| Concrete words raise satisfaction ([Packard and Berger 2021](https://knowledge.wharton.upenn.edu/article/how-language-boosts-customer-satisfaction/)) | "How much notice ends a supplier contract?" instead of "document intelligence" |
| Seeing the work behind a result raises its value ([Buell and Norton 2011](https://ideas.repec.org/a/inm/ormnsc/v57y2011i9p1564-1579.html)) | The check is shown while the voice reads |
| People remember an answer better when they were curious about it first ([Kang 2009](https://pubmed.ncbi.nlm.nih.gov/19619181/)) | The three cases ask before they tell |
| People reason better with counts than with percentages ([Gigerenzer and Hoffrage 1995](https://pages.ucsd.edu/~scoulson/203/GG_How_1995.pdf)) | One square per test |
| A person's photo raises trust in a site ([Cyr 2009](https://aisel.aisnet.org/misq/vol33/iss3/8)); so does showing the real people behind it ([Stanford](https://credibility.stanford.edu/guidelines)) | A real portrait and name, no stock pictures |

Some of these were read as abstracts, summaries or reports, not as full papers.
