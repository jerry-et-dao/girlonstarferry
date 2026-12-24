# The Girl on the Star Ferry

A small, photo-book style placeholder for **girlonstarferry.com**. It is a Christmas gift and mood piece: no book copy, no launch details, no sales links.

- Live: https://www.girlonstarferry.com
- GitHub: https://github.com/jerry-et-dao/girlonstarferry
- Vercel project: `girlonstarferry` under team `et-dao`
- Branch: `main` — pushes to `main` auto-deploy to production

## Design direction

**Concept.** A quiet online photo book structured as one life crossing Victoria Harbour. The cover is a night Star Ferry. The prologue states the arc — a little girl holding her mother's hand, curious observer and lifelong participant, seventy years of metamorphosis into a financial centre. The sequence then moves through post-war Hong Kong, the wider world, and the city's 2000s–2020s development.

**Title.** The site uses **The Girl on the Star Ferry** — proper English and specific to one woman, fitting a memoir/biography. The shorter **Girl on the Star Ferry** is punchier and more art-book/poster-like; the domain drops "the" (`girlonstarferry.com`) but the site title keeps it.

**Visual system.**

| Token | Value | Role |
| --- | --- | --- |
| `--ink` | `#071b19` | Deep harbour base |
| `--deep` | `#0b2623` | Page ground |
| `--sea` | `#123a34` | Radial glow |
| `--paper` | `#e9dfca` | Type, photo mats |
| `--amber` | `#d8a65c` | Years, progress ferry, small accents |
| `--red` | `#b74732` | Chinese seals |
| `--mist` | `#88a39b` | Muted secondary |

- **Type:** self-hosted Cormorant Garamond for display and captions; Helvetica Neue/system sans for metadata, buttons and controls; Songti SC / Noto Serif CJK for the vertical Chinese seals.
- **Layout:** vertical scroll-snap photo book. Cover full-bleed; prologue typographic; archival pages as matted paper plates with slight rotation; later city pages full-bleed. 100svh sections, numbered folios `01`–`13`.
- **Texture:** CSS grain overlay, inset vignette, warm sepia/contrast grading on photos to unify different eras.
- **Signature details:** `board` ticket-style button, tiny ferry moving along the bottom progress line, vertical seals `天星小輪上的女孩` on cover and `抱緊眼前人` on prologue, closing motion photo of the Central WinterFest Christmas tree.
- **Closing motion:** full-bleed Central Christmas tree photo with slow Ken Burns drift (26s alternate) + subtle drifting/twinkling light sparks; reduced-motion keeps the photo static. Text sits in the darkened lower third above the footer print.

## Photo book sequence

1. Cover — Star Ferry at night, `The Girl on the Star Ferry`, seal `天星小輪上的女孩`, `board` button
2. Prologue — a little girl on the Star Ferry, her mother's hand in hers; curious observer, lifelong participant; seventy years of metamorphosis, a harbour becomes a financial centre; seal `抱緊眼前人`
3. 1946 — Kowloon Station, `The city began again.` — matted plate
4. 1950 — Hong Kong waterfront, `She knew every tide.` — matted plate
5. 1950s — mother in qipao holding her daughter's hand on the Star Ferry, `Her hand, across the harbour.` — key feature plate
6. 1950 — Temple Street, `Life, in plain sight.` — matted plate
7. 1960s — Tsz Wan Shan Estate and tram, `She grew up with the city.` — tall matted plate
8. 1995 — Star Ferries, `The crossing remained.` — full-bleed
9. London — red double-decker bus crossing Tower Bridge, `The world widened.` — full-bleed
10. Singapore, 1987 — Merlion at the Singapore River, `Another harbour.` — full-bleed
11. Shanghai, 1992 — the Bund under construction, `Across the water.` — full-bleed
12. Hong Kong, 2000s — Central skyline with Two IFC, `The city reached higher.` — matted plate
13. Hong Kong, 2010s — harbour and financial district at night, `The harbour grew taller.` — full-bleed
14. Hong Kong, 2020s — Star Ferry crossing Victoria Harbour with modern Central skyline, `Still crossing.` — full-bleed
15. Closing — animated Central Christmas tree photo (WinterFest 2025), `Merry Christmas` / `and Happy Holidays.`, credits link, `girlonstarferry.com`, `built by ET Dao · www.et-dao.com`

## Key photo

The mother-daughter illustration lives at `assets/images/mother-daughter.jpg` and was supplied from the project being edited. It is on page 04. Swap the file with the same filename to update; the layout uses `object-fit: contain` so the full page shows without cropping.

## Interaction and accessibility

- `board` enables sound and scrolls to the prologue.
- Scroll / swipe pages; `ArrowLeft` / `ArrowRight` moves between pages.
- Fixed wordmark returns to cover; credits open in a native `<dialog>`.
- Sound toggle is always visible; starts on first user gesture because browsers block autoplay.
- `prefers-reduced-motion` disables scroll-snap, cover motion and reveal transitions.
- Skip link, descriptive alt text, visible focus rings, 44px-ish tap targets.
- Checked at 1440 / 390 / 360 widths; no horizontal overflow.

## Sound

Sound is on by default. The score is an original generative instrumental in the mood of 抱緊眼前人, made in the browser with Web Audio: slow warm C-major ballad phrase, piano-like notes, soft pads, gentle echo, ferry bell and harbour air. One theme only; no section switching. No commercial recording or external music file is embedded, so no music licence is needed.

Browsers block autoplay, so audio starts on the first gesture (tap, click, key, wheel, or `board`). It fades in gently, pauses when the tab is hidden, and has a mute toggle. To use a licensed recording of 抱緊眼前人 instead, supply the audio file and replace the generative engine in `script.js`; do not use a commercial recording without a sync/master licence.

## What is here

- `index.html` — cover, prologue, thirteen numbered photo pages, closing card, credits dialog, analytics snippet
- `styles.css` — palette, paper photo mats, grain, layout, motion, responsive rules
- `script.js` — board button, scroll progress ferry, credits dialog, generative score
- `assets/images/` — graded photo assets, closing Christmas tree photo, and key mother-daughter image
- `assets/fonts/` — local Cormorant Garamond WOFF2 files
- `assets/favicon.svg` — small ferry mark
- `CNAME` — `girlonstarferry.com`
- `robots.txt`

## Local preview

No build step. Serve the folder with any static server:

```sh
cd /Users/jerry/dev/girlonstarferry
python3 -m http.server 4173
```

Open `http://localhost:4173`.

## Analytics

Vercel Web Analytics is enabled for project `girlonstarferry`. The plain-HTML snippet (`window.va` stub + `/_vercel/insights/script.js`) sits at the bottom of `index.html`. Live check confirmed POST `/_vercel/insights/view` returns 200. Dashboard: Vercel → project `girlonstarferry` → Analytics.

Hobby limits: 50,000 events/month shared across all team Hobby projects; 1-month reporting window; no custom events; over-limit pauses after 3-day grace period. One-page site = one pageview per load; ad blockers undercount.

## Deploy

Static site, no build step. GitHub `main` → Vercel production.

- Build command: none
- Output directory: repo root
- Custom domain: `www.girlonstarferry.com` (apex 308-redirects to `www`)
- `CNAME` included for GitHub Pages fallback

## Credits

All photo credits are in the in-site `credits` dialog. London is CC0; Hong Kong 2000s, Singapore 1987 and Shanghai 1992 are CC BY 2.0 and colour-graded; Hong Kong 2020s is CC BY 4.0 and colour-graded; cover, Hong Kong 2010s and the closing Central Christmas tree are CC BY-SA and colour-graded; the archive photos are public domain; the mother-daughter illustration is supplied artwork.
