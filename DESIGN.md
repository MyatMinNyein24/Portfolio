# Design system — redline proof sheets

The page is built to look like a proofing desk: a printed sheet being marked up
before it goes to press. Old copy is struck through, corrections are written in
one marking red, and each build is presented as an annotated proof.

## World rules

1. **Paper and ink first.** The page is warm paper; content is near-black ink.
   Red is the only marking colour and it means "correction", never decoration.
2. **Hairlines instead of containers.** Sections, rows and list items are divided
   by 1px rules. No cards, no rounded boxes, no shadows inside the page — the one
   exception is the browser sheet around each screenshot, which is a printed
   object sitting *on* the paper.
3. **Squares.** Buttons, frames and fields have no radius. Print doesn't round.
4. **Mono is data.** IBM Plex Mono appears only for measurements, labels,
   filenames, URLs and margin notes — never for body copy.
5. **Registration marks are structure, not confetti.** They sit at the hero
   corners and nowhere else.

## Tokens

| Token | Value | Use |
|---|---|---|
| `--paper` | `#EFEAE0` | page |
| `--paper-hi` | `#F7F4EC` | sheets, text on red |
| `--paper-lo` | `#E4DED1` | tape, browser chrome |
| `--ink` | `#17140F` | headings, body |
| `--ink-2` | `#423B31` | secondary copy |
| `--ink-3` | `#6C6355` | labels, meta |
| `--red` | `#C02A0F` | marks, rules, the contact block |
| `--red-deep` | `#8E1C06` | red text on paper (contrast) |
| `--cyan` / `--magenta` | `#11707F` / `#A81C5B` | proofing dots only |

**Type.** Archivo variable (`wght` 400–900, `wdth` 62–125). Display is 800–850
weight at 112–116 width with tracking −0.03em; body is 400 at 1.62 line-height,
measure capped near 60ch. Mono is 11px, letter-spacing .14em, uppercase.

**Scale.** Hero `clamp(2.9rem, 9.1vw, 6rem)`; section headings
`clamp(1.95rem, 4.6vw, 3.5rem)`; body `clamp(16px, 1.02vw, 17.5px)`.

## Motion

One authored moment: the hero headline is proofed on load — the old line fades
in, a red rule strikes through it, the corrected line rises out of a mask, and
the rule under "work" draws left to right (≈2s total). Everything else is
supporting:

- Work sheets rise 38px once, when they enter (a list appearing as a list).
- The process rail fills as you scroll through the steps (scroll position *is*
  the information).
- The spec tape loops slowly, pauses on hover and when off-screen.
- FAQ panels animate height; the header compresses after 20px.
- Each screenshot has a "View larger" control at its top right, which opens the
  image in a native `<dialog>` on a dimmed page. Close it with the button,
  Escape, or a click outside; focus returns to the control that opened it.

Easing is `power3.out` / `expo.out`; no bounce. Everything collapses to a static,
fully visible page under `prefers-reduced-motion`, without JS, or if GSAP fails —
the hero is hidden by the `.motion` class only, which JS always removes.

## Accessibility / performance floor

- Text contrast: ink on paper ≈ 13:1, red text uses `--red-deep` for small sizes.
- Visible focus rings (2px red, 3px offset) on every control; skip link first.
- Tap targets ≥ 44px for links and menu controls.
- No horizontal overflow from 320px to 1440px.
- Three font files (latin subset), two script files, no third-party requests.
  Total on first load ≈ 179 KB gzipped (fonts are 120 KB of that). The four
  screenshots (215 KB of WebP) are lazy-loaded below the fold.

## Adding a build

Copy one `<article class="build">` block. Put the screenshot in a `<figure
class="shot">` inside `.sheet` with its real `width`, `height` and `alt`, and
`loading="lazy"`. Screenshots are 1344–1350 × 768 WebP, 46–71 KB each. The
`sheet__note` says in one sentence what changed on the first screen. Every
figure also carries the `data-zoom` button and its `aria-label`, which is what
feeds the shared lightbox at the end of the page — the dialog reads the image
source, `alt` and the build name, so there is nothing per-project to maintain.

The metadata follows the same order every time, because the point is the
reasoning, not the pictures: a `<dl class="facts">` (Site / Role / Build), a
`Challenge` paragraph, a `did` list where each item is decision **and** reason,
and an honest `Result` line. Never add invented metrics — say "self-initiated
build, no client figures to claim" instead.
