# Myat Min Nyein — WordPress Developer & Designer

> A single-page, hand-coded site. No framework, no build step, no page builder.

[Open `index.html` · Serve with Python · View on GitHub](https://github.com/)

---

## Overview

| File | Purpose |
|---|---|
| `index.html` | The complete page. All copy lives here. |
| `styles.css` | All styling. Design tokens at the top in `:root`. |
| `main.js` | Hero animation, scroll reveals, FAQ, lightbox, copy-email, mobile menu. |
| `assets/fonts/` | Self-hosted Archivo (variable) + IBM Plex Mono, latin subset. |
| `assets/js/` | GSAP 3.13 + ScrollTrigger, vendored locally. No CDN calls. |
| `assets/img/` | Four project screenshots (WebP, 1348×768, ~215 KB total, lazy-loaded). |

---

## Live demos

Each build has a live demo (buttons sit under each project's list on the site):

| Build | Demo |
|---|---|
| BrightNest Home Services | [brightnest.infinityfreeapp.com](https://brightnest.infinityfreeapp.com/) |
| Harborstone Financial | [harborstonefinancial.infinityfreeapp.com](https://harborstonefinancial.infinityfreeapp.com/) |
| Localcraft Renovation | [localcraft.infinityfreeapp.com](https://localcraft.infinityfreeapp.com/) |
| Northstar Advisory | [northstaradvisory.infinityfreeapp.com](https://northstaradvisory.infinityfreeapp.com/) |

---

## What's real

This site is built and maintained by **Myat Min Nyein**. Current details reflected here match the live site:

- **Name:** Myat Min Nyein
- **Email:** bon93969@gmail.com (also in `mailto:` links and the copy-email button)
- **Location:** Yangon, Myanmar — based there, working remotely
- **Availability:** Available for new projects
- **Portfolio:** 4 self-initiated builds
- **Typical project rate:** $500 / $1,500 (quoted after audit)
- **Visual style:** Type-led design — no photo, the brand is structure and type

**The four case studies are self-initiated builds.** The screenshots and build details are real (Harborstone is the custom WordPress + ACF piece); there are no invented metrics, and each Result line says so plainly. Each build has a live demo, linked from a button under its list on the site and from the demos table above. When a build becomes paid client work, its Result line is updated with what actually happened.

---

## Quick stats (first load)

The site's performance is the pitch: three font files, two script files, zero network requests to third parties.

| Metric | Value |
|---|---|
| **Total gzipped assets** | ~179 KB (fonts: ~120 KB) |
| **Screenshots** | ~215 KB (WebP, lazy-loaded below the fold) |
| **Font files** | 3 (Archivo variable, IBM Plex Mono) |
| **Script files** | 2 (GSAP 3.13, ScrollTrigger) |
| **Third-party requests** | 0 |

Measure yourself:

```bash
for f in index.html styles.css main.js assets/js/*.js assets/fonts/*.woff2; do
  case "$f" in *.woff2) stat -c%s "$f";; *) gzip -9 -c "$f" | wc -c;; esac
done | paste -sd+ | bc
```

- Design decisions, tokens and motion rules are in `DESIGN.md`.
- Animation respects `prefers-reduced-motion`; with JS off or GSAP unavailable, the page is fully readable and every link still works.
- Contact is `mailto:` + click-to-copy. There is no backend and no database.

---

## Tech stack

- **Fonts:** Self-hosted Archivo variable (latin subset) + IBM Plex Mono
- **JS:** GSAP 3.13 + ScrollTrigger, vendored locally
- **Styling:** CSS custom tokens in `:root`, no CSS framework
- **Content:** WordPress custom themes, no page builder
- **Performance goal:** No third-party requests, <200 KB gzipped on first load

---

## Contact

Reach out:

- **Email:** [bon93969@gmail.com](mailto:bon93969@gmail.com)
- **Subject line:** Website enquiry
- **Helpful in first email:** URL · what you sell · rough timeline and budget

---

GitHub · [GitHub](https://github.com/) · Built with GitHub Pages