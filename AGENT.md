# AGENT.md – The Cut Loft (formerly Salon D3)

Guidance for any AI agent / developer working on this project.

## Project
Frontend-only marketing site for **The Cut Loft (formerly Salon D3) – Unisex Salon**. Static HTML/CSS/JS, hosted on **Vercel** (no build step, no backend).

## Business facts (single source of truth)
- Phone / WhatsApp: 070 511 9009 (wa.me number `94705119009`)
- Hours: Open daily, 9:00 AM – 8:00 PM
- Notes: Walk-ins Welcome | Hygienic & Professional Service
- Prices: Hair Cut Rs 700 · Beard Rs 500 · Black Colour Rs 700 · School Cut Rs 400 · Shape Cut Rs 500 · Cleanup Rs 1500

## Rules
1. **No payment gateway. No booking system.** All enquiries/bookings go through WhatsApp links only.
2. **Strict black & white theme.** All images must be monochrome (CSS `grayscale(1)` is applied as a safety net). Optional gold accent `--accent` is commented out by default.
3. Colours come only from the CSS variables in `css/style.css` `:root`.
4. Flow: **Loading screen (Enter button) → glass-break animation → Home** (Hero, Services/Categories, Price List, Gallery, Contact + Map, Footer).
5. Images live in `assets/images/`. The owner will replace them later – **keep the filenames** (`loading-bg.jpg`, `hero.jpg`, `haircut.jpg`, `beard.jpg`, `colour.jpg`, `cleanup.jpg`, `tools.jpg`) so swapping needs no code changes.
6. Respect `prefers-reduced-motion`.
7. Map: update the iframe `src` in `index.html` (`#location`) once the exact address / Google Maps embed link is known.

## Structure
```
index.html
css/style.css
js/main.js        (loader, glass-break, reveal, WhatsApp links)
assets/images/
vercel.json
```

## Deploy
Push to Git and import in Vercel (Framework: Other, no build command, output dir = root), or run `vercel`.
