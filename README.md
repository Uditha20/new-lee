# LeeHarvey Creative Agency website

Single-page marketing site for LeeHarvey, built with **React 19 + Vite 6** and plain CSS. No UI library, no CSS framework, no router: the whole page is one scroll with anchor links.

The approved design prototype is in `design-reference/index.html` (plain HTML, open it in a browser). This React project reproduces it exactly.

---

## Quick start

Requirements: **Node.js 20 or newer** (tested on Node 24), npm 10+.

```bash
npm install        # install dependencies
npm run dev        # local dev server at http://localhost:5174
npm run build      # production build into /dist
npm run preview    # serve the production build locally
```

### Deploying

`npm run build` outputs a static site in `dist/`. Upload the **contents** of `dist/` to any static host:

- **Netlify / Vercel / Cloudflare Pages:** build command `npm run build`, output folder `dist`.
- **cPanel / shared hosting:** upload everything inside `dist/` to `public_html/`.

---

## Project structure

```
index.html                 HTML shell, meta tags, Google Fonts (Inter)
src/
  main.jsx                 React entry point
  App.jsx                  Page composition (section order)
  data/site.js             ALL content: text, prices, links, images, contact details
  lib/motion.js            Scroll helpers + hooks (useScrollFrame, useRevealOnScroll)
  styles/global.css        All styles, design tokens at the top
  components/
    Nav.jsx                Fixed header; turns white over light sections, mobile menu
    Hero.jsx               "Hello." + VSL video player (muted preview, click to play with sound)
    Statement.jsx          Headline, word-by-word scroll reveal, partner photo, showreel
    Platforms.jsx          Platform grid
    Work.jsx               "Our work." horizontal scroll-driven project slider
    Capabilities.jsx       Three cascading cards (Strategy / Production / Growth)
    Services.jsx           Numbered service list with hover image preview
    Packages.jsx           Pricing with Business / Personal brands & web tabs
    Academy.jsx            Growth Academy cards (YouTube, TikTok, Behance)
    Contact.jsx            Contact details + enquiry form
    Footer.jsx             Footer links, newsletter, address, logo
    FloatingButtons.jsx    Floating showreel + WhatsApp buttons
```

**To change content** (prices, copy, links, images), edit `src/data/site.js` only. Components read from it.

---

## Design system

Defined as CSS variables at the top of `src/styles/global.css`.

**Palette: Earthy Harmony**

| Token | Hex | Use |
|---|---|---|
| `--forest` | `#3B6255` | Dark sections (hero, work, academy, footer), dark cards |
| `--sand` | `#D2C49E` | Highlights on dark backgrounds, primary CTA |
| `--mint` | `#CBDED3` | Packages background, Production card |
| `--stone` | `#E2DFDA` | Light cards, tiles, dividers |
| `--sage` | `#8BA49A` | Soft secondary text |
| `--ink` | `#1C3029` | Body text and dark buttons (deepened forest for contrast) |

Text accents on **white** use `--forest`, not sand (sand fails contrast on white).

**Typography: Inter, three sizes only**

| Token | Size | Use |
|---|---|---|
| `--fs-l` | `clamp(36px, 4.4vw, 60px)` | Section headings, prices |
| `--fs-m` | `clamp(20px, 1.6vw, 24px)` | Subheadings, card titles |
| `--fs-s` | `16px` | Body, buttons, labels |

Weights: 400 (text) and 600 (headings); 700 for the logo only. Please don't add new font sizes; use the three tokens.

**Breakpoints:** 1100px (tablet), 860px (mobile layout: stacked slider, burger menu), 560px (single column).

**Motion:** every scroll effect respects `prefers-reduced-motion`. Desktop-only effects (horizontal slider, cascading cards, hover previews) switch off below 860px.

---

## Before launch (TODO)

1. **Contact form:** `src/components/Contact.jsx` currently only logs to the console. Connect it to Formspree, EmailJS or your own API. Send leads to `info@leeharvey.co.uk`.
2. **Newsletter form:** `src/components/Footer.jsx`. Connect to the mailing list provider (Mailchimp, Brevo, etc.).
3. **VSL video:** the hero video is a free Pexels placeholder clip. Replace `vsl` in `src/data/site.js` with the real sales video (MP4, ideally 1080p plus a 720p version, and a poster image).
4. **Host images locally:** images are hotlinked from Pexels (free licence, no attribution required) and leeharvey.co.uk. Download them into `public/images/` and update the URLs in `src/data/site.js`, so the site doesn't depend on other servers.
5. **Placeholder content to confirm with the client:**
   - Personal brand website plan: £299 price and feature list.
   - "Best value" and "Most popular" badges.
   - Growth Academy card copy, "Reply within 24 hours" promise.
   - Project descriptions in "Our work." (all link to Behance for now).
6. **Legal:** "Privacy." and "Legal notices." in the footer are plain text. Add the pages and link them, plus a cookie banner if analytics are added.
7. **SEO:** add a favicon, Open Graph image and tags, and analytics (GA4 or Plausible).
8. **Accessibility pass:** keyboard focus styles, form labels and error states.

---

## Note for Windows machines

`package.json` contains:

```json
"overrides": { "rollup": "npm:@rollup/wasm-node@^4.40.0" }
```

This swaps Rollup's native binary for its WebAssembly build. It's needed because Windows **Smart App Control** on the original machine blocks Rollup's unsigned `.node` file (`ERR_DLOPEN_FAILED: An Application Control policy has blocked this file`). Builds are slightly slower but output is identical. You can remove the override on Mac or Linux, or on Windows without Smart App Control; then delete `node_modules` and `package-lock.json` and run `npm install` again.
