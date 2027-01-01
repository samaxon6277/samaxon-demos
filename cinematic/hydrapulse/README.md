# HydraPulse — Smart Bottle (cinematic redo)

Slug: `hydrapulse` · Live preview: https://hydrapulse-smart-bottle.vercel.app
Project: `~/workspace/cinematic-demos/hydrapulse/` · Vercel project `hydrapulse-smart-bottle` (deployment `dpl_8oN4R2WzeLWXkVXLuDjHtweLiuPh`, READY)

Next.js 15 + React 19 + TypeScript + Three.js/R3F + GSAP ScrollTrigger + Lenis.
Procedural WebGL only — Flow credits used: 0. No stock images. Live samaxon.site / Mars untouched.

## Film (home, 540vh sticky scroll story)
Loading (HYDRAPULSE letters + progress) → dark-teal hero, giant serif
"Because you deserve better hydration." behind a real WebGL matte-teal bottle
(lathe body, smart cap, glowing sensor ring, curved canvas-texture label with
live temperature, water volume inside, droplet particles, orbit rings) →
scroll rotates/rises the bottle, camera orbits, water level + counters sync
(98% purity, 750 ml, 12 reminders — demo-labelled) → label counts 19°C→42°C
with temperature card → exploded layers (cap / sensor / filter / steel body)
with leader-line labels. Drag-to-rotate with inertia everywhere a bottle sits;
off-screen canvases pause rendering.

## Below the film + pages
- Home: temperature lab (+/− buttons, 19/28/42 presets, SVG history graph,
  Purity/TDS/Filter tabs — label on the 3D bottle updates live), feature
  cards, shop band with 4 live colours + add-to-bag.
- `/features` — Sense/Remind/Care tabs, hydration calculator (weight slider +
  activity segmented control), compact lab.
- `/technology` — explode slider pulls the 4 layers apart in 3D, full lab,
  specs accordion.
- `/shop` — $69 demo price, 4 colour cards recolour the live bottle, quantity
  stepper, bag drawer (background lock) → demo checkout with custom
  validation → order-placed state. No real payment.
- `/support` — FAQ accordion, contact form with custom dropdown + validation.

Rules kept: premium dark teal, zero browser-default UI (custom dropdown /
scrollbar / range / validation, no blue tap flash, no alerts), zero emoji
(SVG icons), clear MENU hamburger with numbered drawer, bag/menu background
lock, footer "Crafted by SamaXon Digital Solutions" → samaxon.site, mobile
separately optimised (bottle lifted, panels bottom-anchored, smaller scale,
wider camera), all prices/figures demo-labelled.

## Sizes (measured)
- Home first-load JS 399 kB; inner pages 105–346 kB; `.next/static` 2.2 MB
- Live HTML: home 22.7 kB, features 18.1, technology 18.9, shop 16.2, support 15.0 kB
- Deploy payload: 16 source files, 127 KB

## Testing
`node test-film.mjs <base>` — Playwright headless (SwiftShader), desktop
1440×900 + mobile 390×844: hero, drag, scroll scenes, counters, temperature
card, exploded labels, reverse scroll, lab presets/+/−/tabs, colour switch,
bag + lock, checkout validation/success, menu, shop qty, technology explode,
features calculator, support dropdown/validation. First full run 34/36
(counters finished late); after fix, targeted re-check
(`node test-targeted.mjs`) counters exact 98%/750 ml on both viewports,
zero page errors. Live URL: all 5 routes HTTP 200 (curl); headless Chromium
could not tunnel to the live URL from this VM, so live interaction was
verified on the identical local production build.

## Honest limits
- Bottle is procedural (lathe/cylinders/canvas label), not a sculpted GLB —
  premium matte look, not photoreal product photography.
- Loader progress is timed, not asset-bound.
- Headless SwiftShader is far slower than a real phone GPU; smoothness
  verdict needs Samar's phone.
- All product figures/prices are illustrative demo values, labelled on-page.
