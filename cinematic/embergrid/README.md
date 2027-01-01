# EmberGrid — Architecture & Design Studio (cinematic demo)

Demo brand: **EmberGrid**, an architecture and design studio. The home page
is a scroll-controlled film of the studio at dusk — material library,
scale-model table, glass wall with the city beyond, drafting table — built
from a Google Flow video (camera gliding into the architecture studio).

## Stack
Next.js 15 + React 19 + TypeScript + GSAP ScrollTrigger + Lenis.
No procedural/code-made items anywhere: every visual is a real frame or
still extracted from the Flow video with FFmpeg.

## The film (home)
- Desktop: 96 WebP frames (1280×720, ~3.2 MB total, progressive preload —
  loader opens after the first 42, the rest stream in).
- Mobile: 72 WebP frames (486×648 portrait crop that pans with the camera,
  ~864 KB total).
- Canvas draws the damped scroll position with a crossfade between
  neighbouring frames, so forward and reverse scroll are equally smooth.
- Scenes: 01 The Studio → 02 Material Library → 03 The Model Table →
  04 City Light → 05 The Drafting Table (finale CTAs).
- Navbar hides on scroll down, returns on scroll up (always visible at
  the top and while the menu drawer is open).

## Pages
- `/` studio film + selected spaces + studio numbers + CTA
- `/work` 8 demo architecture projects (Residences / Workplaces /
  Interiors / Masterplans), category filter, case modal (prev/next, Esc,
  background scroll lock), card + banner stills from the film
- `/studio` principles, demo stats, sample team, banner still
- `/services` architecture / interiors / masterplanning / models,
  process, demo pricing tiers, banner still
- `/contact` custom dropdown, budget pills, inline validation, success
  reference code (demo form — nothing is sent), banner still

All projects, people, prices and numbers are labelled demo content.
Footer carries the "Crafted by SamaXon Digital Solutions" button linking
to samaxon.site.

## Test
`node test-architecture.mjs http://127.0.0.1:3111` — headless Chromium:
loader, hero, sequence frames changing with scroll, counters, finale,
navbar hide/show, reverse rewind, overflow 0, menu drawer + lock, work
filter + modal, contact validation + submit, subpage banners.
Desktop 1440×900 and phone 390×844, screenshots in `/tmp/embergrid-shots2`.
