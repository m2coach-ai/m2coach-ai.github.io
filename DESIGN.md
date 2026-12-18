---
name: Mark Martin E-portfolio
description: One question, "It ran. Can it be trusted?". A dark landing page with motion, and light reading pages. Red for what is wrong, blue for what has been checked.
colors:
  landing-bg: "#0e0e10"
  landing-surface: "#18191d"
  landing-surface-2: "#1f2025"
  landing-ink: "#ffffff"
  landing-ink-body: "#c4c7cf"
  landing-ink-muted: "#9a9fab"
  landing-red: "#ff8a7c"
  landing-blue: "#a9bfff"
  page-bg: "#f3f4f7"
  page-surface: "#ffffff"
  page-ink: "#121316"
  page-ink-body: "#3b404a"
  page-ink-muted: "#5c626e"
  night: "#121212"
  red: "#b3261a"
  red-wash: "#fcece9"
  blue: "#1b3fb5"
  blue-deep: "#122c85"
  blue-wash: "#eaeffc"
typography:
  display:
    fontFamily: "Outfit, 'Segoe UI', Arial, sans-serif"
    fontSize: "clamp(2.4rem, 6.2vw, 4.6rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Outfit, 'Segoe UI', Arial, sans-serif"
    fontSize: "clamp(1.7rem, 3.4vw, 2.3rem)"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Outfit, 'Segoe UI', Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "ui-monospace, SFMono-Regular, Consolas, 'Courier New', monospace"
    fontSize: "0.74rem"
    fontWeight: 500
    letterSpacing: "0.08em"
    textTransform: "uppercase"
  code:
    fontFamily: "ui-monospace, SFMono-Regular, Consolas, 'Courier New', monospace"
    fontSize: "14px"
    lineHeight: 1.6
rounded:
  sm: "0.35rem"
  md: "0.75rem"
  lg: "1rem"
  pill: "99px"
spacing:
  gutter: "clamp(0.5rem, 3vw, 2rem)"
  block: "1.4rem"
  page-width: "1180px"
  landing-width: "1200px"
  measure: "62ch"
---

# Design System: Mark Martin E-portfolio

## Overview

The site is built on one question: "It ran. Can it be trusted?" It has two moods.

- **The landing page is dark and moves.** It is the showcase: one scene per module, with motion that rewards scrolling. Styles in `assets/css/question.css`, behaviour in `assets/js/question.js`.
- **Every other page is light and still.** Module pages, artefact pages, the Learning Loop and the assessor page are for reading, often at length, so they are quiet: a pale page, white cards, dark text. Styles in `assets/css/page.css`, behaviour in `assets/js/page.js`.

Readers are assessors first. Nothing on either page is decoration that gets in the way of finding the evidence.

## Colours

Colour means something, on both pages.

- **Red** means wrong, or in doubt: a missed case, a duplicate, a failed check. `#b3261a` on light pages; `#ff8a7c` as text on the dark landing page.
- **Blue** means checked: every link, the "Where to see it" notes, anything a reader can follow up. `#1b3fb5` on light pages; `#a9bfff` as text on the dark landing page.
- Everything else is white and greys on near-black (landing), or ink on a pale page (reading pages).

Neither colour is decoration, and each sits beside words that say what it means. Do not add a third accent to text, links, buttons or data.

**Atmosphere** is the one exception, on the landing page and in the opening band of the module pages and the Learning Loop: the dusk hero with its layered ridges, the colour band with its shimmering edge lines, film grain, and a soft glow of a different colour behind each module's scene (amber, violet, teal, blue). These colours carry no meaning, never sit on data, and never sit behind running text. The landscapes (the hero ridges, the dusk lake behind "Two ways in", and one scene per module page in that module's colour, with a winding river at dusk on the Learning Loop) are generated with Z-Image Turbo (Apache 2.0), kept in `assets/img/landing/` and `assets/img/scenes/` as WebP under 150 KB, decorative only, and always darkened under the words. Artefact pages have no opening picture: they stay light and plain. The link-preview image is `assets/img/og-image.jpg` (1200 by 630). White text over them still meets AA (3:1 for the large band text). Use the custom properties in `:root` of each stylesheet; do not hard-code new colours.

Text meets WCAG AA: 4.5:1 for body text, 3:1 for large text. Grey text on the dark landing page is the place this most often fails, so check it.

## Typography

One family, Outfit (Google Fonts, weights 400, 500, 600), for everything. Headings are weight 500 with tight negative letter-spacing. Small labels (section-list title, "Evidence", tags, the module number on the landing page) are the system monospace, uppercase, letter-spaced. Outfit has no italic, so nothing on the site relies on italics; quotations are set larger instead.

## Layout

- Reading pages: a sticky frosted header, an opening (breadcrumb, title, lede), then a sheet with the "On this page" list beside the sections on wide screens. Running text holds `--measure` (62ch).
- Module pages, the Learning Loop and 404 add `body.page--hub`: the large pale number beside the title.
- Landing: a full-height hero, one scene per module, "Two ways in", then a footer. On wide screens each scene's words stay pinned while its demonstration and figure scroll past.
- Tap targets are at least 2.8rem. No sideways scrolling at 390 px.

## Elevation and shape

Reading pages are flat: hairline borders on white cards, radius 0.75rem. A soft shadow appears only on hover, for things that can be clicked. The landing page uses one deep shadow under each figure frame. Pills are fully rounded.

## Components

Reading pages reuse the components in `COMPONENTS.md`: outcome cards, quotations (`figure.pullout`), evidence notes, threads, figures, downloads, tables, timelines, cards. Figures sit in a white card with the caption inside it.

The landing page's signature component is the **demonstration**: a dark panel showing an artefact's real result in HTML before any script runs. Each figure shown on the landing page must appear on the artefact it links to, with that page's alt text and caption.

## Motion

Motion is plain CSS and a little JavaScript. No animation library.

Landing page:
- the header becomes a floating bar once the page scrolls;
- the hero drifts back and fades as it scrolls away, and its ridges move at different speeds;
- on module pages and the Learning Loop, the opening scene settles in, then slowly drifts and enlarges as the page scrolls;
- the band's colours drift slowly and its edge lines shimmer;
- each scene's words stay pinned on wide screens;
- the scene in view comes into focus and the others dim (only when the script runs);
- figures start tilted and settle flat, and demonstrations lift in, as they scroll into view. Scroll-driven where the browser supports it, otherwise triggered by the script.

Reading pages:
- the opening rises in once;
- figures, quotations, tables and cards ease up as they scroll into view, never starting fully hidden;
- page-to-page cross-fade.

All of it stops under `prefers-reduced-motion: reduce`, and every page reads completely with JavaScript off.

## Do

- Copy outcomes, feedback, titles and quotations word for word.
- Put words beside every use of red or blue.
- Check each new page at 390 px and about 1440 px wide.

## Don't

- Don't add fonts, colours, libraries, a build step or any outside script.
- Don't put an image or texture behind running text on reading pages.
- Don't animate anything that has to be read before it can be understood, and never hide content until a script runs.
- Don't bring back anything from the retired desk-and-book design.
