# Portfolio — designer & WordPress developer

A single-page, hand-coded site. No framework, no build step, no page builder.
Open `index.html` or serve the folder:

```bash
python3 -m http.server 3001 --bind 0.0.0.0
```

## What's here

| Path | What it is |
|---|---|
| `index.html` | The whole page. All copy lives here. |
| `styles.css` | All styling. Design tokens are at the top in `:root`. |
| `main.js` | Hero animation, scroll reveals, FAQ, screenshot lightbox, copy-email, mobile menu. |
| `assets/fonts/` | Self-hosted Archivo (variable) + IBM Plex Mono, latin subset. |
| `assets/js/` | GSAP 3.13 + ScrollTrigger, vendored locally. No CDN calls. |
| `assets/img/` | The four project screenshots (WebP, 1348×768, ~215 KB total, lazy-loaded). |

## Placeholders to replace

Everything that needs your real information is marked `data-tk="…"`, so you can
find every one at once:

```bash
grep -n 'data-tk' index.html
```

| Marker | Currently | Replace with |
|---|---|---|
| `name` | Myat Min Nyein | Your name |
| `email` | bon93969@gmail.com | Your email (also in the `mailto:` links and the `data-copy` button) |
| `city` | Yangon, Myanmar | Where you're based |
| `availability` | [Month] | When you can start |
| `years`, `projects` | [X], [XX] | Your real numbers, or delete the line |
| `price-low`, `price-high` | £1,800 / £4,500 | Your real range |
| `portrait` | dashed frame | A photo (or delete the frame and keep it type-led) |
| `project-1` … `project-4` | four self-initiated builds | Your own project facts once they are real client work |

**The four case studies are self-initiated builds.** The screenshots and the
build details are real (Harborstone is the custom WordPress + ACF piece); there
are no invented metrics, and each Result line says so plainly. There are no live
URLs yet — the builds live in their own source folders — so the per-project
links are gone and the section ends with an offer to walk through any of them on
a call. When a build becomes paid client work, replace its Result line with what
actually happened.

## Notes

- The site's own performance is the pitch: three font files, two script files,
  zero network requests to third parties. Keep it that way. The footer claims
  179 KB on first load — screenshots excluded, since they lazy-load below the
  fold at ~215 KB. Re-measure if you add anything heavy:

  ```bash
  for f in index.html styles.css main.js assets/js/*.js assets/fonts/*.woff2; do
    case "$f" in *.woff2) stat -c%s "$f";; *) gzip -9 -c "$f" | wc -c;; esac
  done | paste -sd+ | bc
  ```

- Design decisions, tokens and motion rules are in `DESIGN.md`.
- Animation respects `prefers-reduced-motion`; with JS off or GSAP unavailable,
  the page is fully readable and every link still works.
- Contact is `mailto:` + click-to-copy. There is no backend and no database.
