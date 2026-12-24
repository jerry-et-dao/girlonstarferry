# The Girl on the Star Ferry

A small, photo-book style placeholder for **girlonstarferry.com**. It is a Christmas gift and mood piece: no book copy, no launch details, no sales links.

## What is here

- `index.html` — cover, prologue, thirteen numbered photo pages, closing card, credits dialog
- `styles.css` — dark harbour palette, paper photo mats, grain, page transitions
- `script.js` — board button, scroll progress ferry, credits dialog, original generative score
- `assets/images/` — photos and the key mother-daughter image
- `assets/fonts/` — local Cormorant Garamond files
- `assets/favicon.svg` — small ferry mark
- `CNAME` — `girlonstarferry.com`
- `robots.txt`

## Photo book sequence

1. Cover — Star Ferry at night, `The Girl on the Star Ferry`, Chinese seal, `board` button
2. Prologue — a little girl on the Star Ferry, her mother's hand in hers; curious observer, lifelong participant; seventy years of metamorphosis, a harbour becomes a financial centre; small seal `抱緊眼前人`
3. 1946 — Kowloon Station, `The city began again.`
4. 1950 — Hong Kong waterfront, `She knew every tide.`
5. 1950s — mother in qipao holding her daughter's hand on the Star Ferry, `Her hand, across the harbour.`
6. 1950 — Temple Street, `Life, in plain sight.`
7. 1960s — Tsz Wan Shan Estate and tram, `She grew up with the city.`
8. 1995 — Star Ferries, `The crossing remained.`
9. London — red double-decker bus crossing Tower Bridge, `The world widened.`
10. Singapore, 1987 — Merlion at the Singapore River, `Another harbour.`
11. Shanghai, 1992 — the Bund under construction, `Across the water.`
12. Hong Kong, 2000s — Central skyline with Two IFC, `The city reached higher.`
13. Hong Kong, 2010s — harbour and financial district at night, `The harbour grew taller.`
14. Hong Kong, 2020s — Star Ferry crossing Victoria Harbour with the modern Central skyline behind, `Still crossing.`
15. Closing — `Merry Christmas` / `and Happy Holidays.`

## Key photo

The mother-daughter illustration is stored at `assets/images/mother-daughter.jpg` and was supplied from the project being edited. To swap it later, replace that file and keep the same filename. The layout uses `object-fit: contain` so the full page shows without cropping.

## Sound

Sound is on by default. The score is an original generative instrumental in the mood of 抱緊眼前人, made in the browser with Web Audio: a slow warm C-major ballad phrase, piano-like notes, soft pads, gentle echo, ferry bell and harbour air. One theme only; no section switching. No commercial recording or external music file is embedded, so no music licence is needed.

Browsers block autoplay, so audio starts on the first gesture (tap, click, key, wheel, or `board`). It fades in gently, pauses when the tab is hidden, and has a mute toggle. To use a licensed recording of 抱緊眼前人 instead, supply the audio file and replace the generative engine in `script.js`; do not use a commercial recording without a sync/master licence.

## Local preview

No build step. Serve the folder with any static server:

```sh
cd /Users/jerry/dev/girlonstarferry
python3 -m http.server 4173
```

Open `http://localhost:4173`.

## Analytics

Vercel Web Analytics is enabled for the project. The plain-HTML snippet is at the bottom of `index.html`. Dashboard: Vercel → project `girlonstarferry` → Analytics.

## Deploy

Any static host works. For Cloudflare Pages, Netlify, or Vercel:

- Build command: none
- Output directory: `/` (repo root)
- Custom domain: `girlonstarferry.com`

For GitHub Pages, the included `CNAME` file handles the custom domain.

## Credits

All photo credits are in the in-site `credits` dialog and in the vault project note. London is CC0; Hong Kong 2000s, Singapore 1987 and Shanghai 1992 are CC BY 2.0 and colour-graded; Hong Kong 2020s is CC BY 4.0 and colour-graded; cover and Hong Kong 2010s are CC BY-SA and colour-graded; the archive photos are public domain; the mother-daughter illustration is supplied artwork.
