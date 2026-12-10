# LeeHarvey — Website UI v2 (dark, 3D glass)

The full redesign of **leeharvey.co.uk**: every section restyled to match the 3D-card services section.
All copy, prices, links and images are the same as the live site. Only the look and the motion are new.

---

## 1. Run it

```bash
npm install
npm run dev        # local dev server → http://localhost:5173
npm run build      # production build → /dist
npm run preview    # serve the built /dist locally
```

Stack: **React 18 + Vite 6**. No UI library, no CSS framework, no animation library. It's plain CSS and about 150 lines of vanilla JS for the motion.
Run `npm run build` to get a deployable `/dist`. It's a static site, so you can upload `/dist` to any host (Hostinger, the VPS, Netlify, etc.).

---

## 2. Folder structure

```
public/media/               ← all photos + hero video (served as /media/…)
src/
├─ main.jsx                 entry: loads global CSS first, then <App/>
├─ App.jsx                  section order (same order as live site)
├─ data/content.js          ← ALL text, prices, links, image paths live here
├─ styles/
│  ├─ tokens.css            colours, type scale, spacing, radius, easing
│  └─ base.css              shared primitives (.sec, .glass, .tilt, .btn, .eyebrow, reveal…)
├─ lib/reveal.js            scroll-reveal (IntersectionObserver)
└─ components/
   ├─ TiltCard.jsx          reusable 3D tilt surface (used everywhere)
   ├─ Icons.jsx             inline SVG line icons
   ├─ Nav.jsx/.css          glass pill nav, scroll-spy, mobile sheet
   ├─ Hero.jsx/.css         #hero      – "Hello." + video card
   ├─ Approach.jsx/.css     #approach  – statement (words light up on scroll) + showreel
   ├─ Platforms.jsx/.css    platforms grid
   ├─ Work.jsx/.css         #work      – sticky horizontal scroll of projects
   ├─ Capabilities.jsx/.css #capabilities
   ├─ Services.jsx/.css     #solutions – "What we make." 3D service cards
   ├─ Packages.jsx/.css     #packages  – Business / Personal toggle + plans
   ├─ Academy.jsx/.css      #academy
   ├─ Contact.jsx/.css      #contact   – form
   ├─ Footer.jsx/.css       "Cheers." footer + newsletter
   └─ FloatingActions.jsx   WhatsApp "Get a quote" + showreel mini-player
```

**Section IDs are unchanged** (`#hero #approach #work #capabilities #solutions #packages #academy #contact`), so existing links and nav anchors keep working.

---

## 3. Design system

### Colours (`tokens.css`)
The brand palette is the same as the live site. The base just moves to dark.

| Token | Hex | Use |
|---|---|---|
| `--ink-950` | `#0e1a15` | darkest band (hero, work, footer) |
| `--ink-900` | `#15251f` | page background / alternate sections |
| `--ink-800` / `--ink` | `#1c3029` | alternate sections |
| `--forest` | `#3b6255` | featured plan tint |
| `--mint` | `#cbded3` | primary accent, active states, focus rings |
| `--sand` | `#d2c49e` | CTAs, highlights, "dot" in headlines |
| `--sage` | `#8ba49a` | third accent tone |
| `--text` / `--text-2` / `--text-3` | white @ 100 / 68 / 46 % | text hierarchy |
| `--line` | mint @ 14 % | card borders |

Sections alternate `--ink-950` → `--ink-900` → `--ink-800` so the page has rhythm without hard colour jumps.
Each section adds blurred **glow** blobs (`.glow--sage|sand|mint` + `.glow--tl|tr|bl|br`). Hero, Capabilities, Services and Footer also get a perspective **grid floor** (`.floor`).

### Type
Inter 400/500/600/700 (Google Fonts). Headings use tight tracking (−0.035em to −0.06em).
Scale tokens: `--fs-mega`, `--fs-xl`, `--fs-l`, `--fs-m`. One accent word per heading uses the `.grad` mint→sand gradient.

### Core pattern: glass + tilt
```jsx
<TiltCard as="a" href="#x" tone="sand" max={8} className="glass my-card">
  <span className="z4">floats most</span>
  <h3 className="z3">…</h3>
  <p className="z2">…</p>
</TiltCard>
```
- `tone`: `mint | sand | sage`. It sets the colour of the edge glow, the icon tile, the arrow and the label.
- `max`: tilt angle in degrees. Big cards use 3–6, small tiles use 8–14.
- `.z1–.z4` push children forward in 3D (20 → 70 px) for the layered depth.
- Tilt turns itself off on touch devices, for `prefers-reduced-motion`, and on scroll.

### Motion
| Where | What |
|---|---|
| All cards | 3D tilt following the pointer, glare, glowing edge |
| `[data-reveal]` | fade + rise when scrolled into view (`data-reveal-delay` staggers) |
| Approach | paragraph words light up as you scroll |
| Work | vertical scroll drives a horizontal project track (desktop). On mobile it becomes a swipe carousel |
| Packages | sliding pill toggle; plans animate in on tab change |
| Hero | floating chips, pulsing dots, scroll hint |
All motion is CSS transitions plus `requestAnimationFrame`, and all of it respects reduced motion.

### Breakpoints
`1100` (plans 4→2) · `1000` (services 3→2) · `980` (nav → burger) · `900` (hero/caps/contact stack, Work → swipe) · `760` (platforms 4→2) · `640/600` (single column).

---

## 4. Things to wire up (search the code for `TODO(dev)` / `NOTE for developers`)

1. **Contact form** (`Contact.jsx → handleSubmit`): right now it opens WhatsApp with the enquiry pre-filled. Replace this with your API or form service if enquiries should be stored or emailed.
2. **Newsletter** (`Footer.jsx → handleSubscribe`): right now it only shows a thank-you message. Connect it to the mailing list.
3. **Facebook URL** (`content.js → LINKS.facebook`): paste the full `profile.php?id=…` link from the current site.
4. **Privacy / Legal notices** links in the footer point to `#privacy` and `#legal`. Point them to the real pages.
5. **Portfolio website screenshots are missing.** The live site points to `/assets/images/our-portfolio/coco.png`, `twoagents.png`, `Viametrics_5 1.png`, `Daduo_10 4.png` and `Beetlo.png`, and to the footer logo `Artboard_3.png`. All of them return 404 on the server. To bring back the floating website screenshot on each Work card, put the PNGs in `public/media/portfolio/`. Then in `content.js`, change `shot: null` to `shot: shot("coco.png")` and so on (each line has a comment saying which file it needs). Cards without a screenshot still look finished.

---

## 5. Accessibility and quality
- Real links and buttons throughout, with visible focus rings (mint), `aria-label`s on icon buttons, and `role=tablist` on the package toggle.
- The form has real `<label>`s (floating-label style), `required` fields and an `aria-live` status line.
- No horizontal scroll at 390 px (checked). The production build has no console errors.
- The production JS bundle is about 56 KB gzipped (most of it is React), and the CSS is about 7 KB gzipped.

## 6. Media (all bundled, nothing hot-linked)

Everything is in `public/media/` and referenced from `src/data/content.js`. These are the same photos and video as the live site, originally from Pexels, which allows free commercial use with no attribution required.

| File | Used in |
|---|---|
| `hero-video.mp4` (720p) + `hero-poster.jpg` | Hero video card |
| `approach-studio.jpg` | Approach photo card |
| `showreel-editor.jpg` | Showreel banner |
| `work-furniture.jpg`, `work-delivery.jpg`, `work-viametrics.jpg`, `work-hotel.jpg`, `work-babylight.jpg` | Our work cards + floating showreel mini-player |
| `cap-strategy.jpg`, `cap-production.jpg`, `cap-growth.jpg` | Capabilities cards |
| `academy-youtube.jpg`, `academy-tiktok.jpg`, `academy-behance.jpg` | Growth Academy cards |

To swap an image, replace the file and keep the same name, or change the path in `content.js`.
Photos are 1600 px wide JPEGs. For extra speed you can convert them to WebP; the code doesn't need to change apart from the file extensions.
