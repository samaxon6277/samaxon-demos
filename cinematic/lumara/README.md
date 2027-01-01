# Lumara — Sustainable Material (cinematic redo)

Slug: `lumara` · Live preview: https://lumara-sustainable-material.vercel.app
Project: `~/workspace/cinematic-demos/lumara/` · Vercel project `lumara-sustainable-material` (deployment `dpl_DBuPsbMWyeZF9wWfMj5wm7kLicfL`)

Next.js 15 + React 19 + TypeScript + Three.js/R3F + GSAP ScrollTrigger + Lenis.
Procedural WebGL only — Flow credits used: 0. No stock images.

## Film (home, 480vh sticky scroll story)
Loading (LUMARA letters + progress) → sky-blue hero with real WebGL glass shapes
(gold ring, teal spiral tower, glass sphere with green core + orbit ring, pink
hexagon prism, purple orb, red ribbon, bead) + SVG daisy/clover, word-reveal
headline "Innovative material for a sustainable future", right feature cards →
shapes orbit around camera → glass sphere centre hero with scroll-synced counters
(71% CO₂ saved, 92% recycled, 61 MPa — labelled demo) → shapes stack into
material layers → settle/CTA. Below: exploded-layers slider, 3D-tilt
application cards, CTA band.

## Pages
- `/material` — 4 grade tabs (Aero/Terra/Coral/Violet), 8 swatches recolour live 3D orb
- `/technology` — temperature lab slider (−30…120°C) changes orb colour/posture + specs
- `/applications` — category filters (8 stories), modal with background scroll lock
- `/sustainability` — animated counters, loop cards (demo-labelled)
- `/contact` — custom dropdown, custom validation, success state (sends nothing)

Rules kept: premium light, zero browser-default UI (custom dropdown/scrollbar,
no blue tap flash, no alerts), zero emoji (SVG icons), clear MENU hamburger with
numbered drawer, modal/drawer background lock, footer "Crafted by SamaXon
Digital Solutions" → samaxon.site, mobile separately optimised (lighter glass:
transmission off, lower DPR, wider camera, compressed shape spread).

## Sizes (measured)
- Home first-load JS 163 kB; inner pages 105–111 kB; `.next/static` total 2.1 MB
- Live HTML: home 24.8 kB, inner pages 15–18 kB

## Testing
`node test-film.mjs <base>` — Playwright headless (SwiftShader), desktop
1440×900 + mobile 390×844: hero, scroll scenes, counters, reverse scroll,
explode slider, menu, grade tabs + swatches, lab slider, filters + modal lock,
form validation/dropdown/success. Final targeted re-check after fixes: counters
exact 71%/92%/61 MPa on both viewports, zero page errors. Live URL: all 6
routes HTTP 200.

## Honest limits
- Glass transmission is light (0.45 desktop, off on mobile) for performance —
  premium glossy look, not full physical refraction.
- Headless SwiftShader is far slower than a real phone GPU; smoothness verdict
  needs Samar's phone. Loader progress is timed, not asset-bound.
- All material figures are illustrative demo numbers, labelled on-page.

## Fix round (1 Jan 2027, deployment `dpl_6vWK5VFaxBVW8msKNAkp6eAAEppi`)
- Hero title: italic "sustainable" ka akhri hissa word-reveal mask se kat raha
  tha — mask padding/margin + em padding se theek; desktop/mobile/small
  (1440/390/360) par saare 6 routes overflow 0, title zoom screenshot verified.
- 3D quality: studio environment reflections (RoomEnvironment PMREM), DPR
  1.25–2, geometry segments up (sphere 96, torus 128/160, tubes 300+),
  roughness down, iridescence/clearcoat, transmission 0.52 with
  transmissionResolutionScale 0.65 (mobile glass glossy, transmission off).
- Fish reaction: pointer paas aane / click / tap par har shape machhli ki
  tarah sideways swirl ke saath door bhaagta hai, soft spring se naram wapas;
  physics sub-stepped (low fps par bhi lively). Hero par hint chip. MiniOrb
  (material/technology) par bhi same reaction.
- Material Lab (home, `#lab`): grade chips + recycled/thickness/flex sliders,
  live demo outputs (strength/weight/CO2/bend/compost, animated numbers +
  gauges), press-and-hold Bend test, Drop test, Copy demo spec with custom
  toast. Sab demo-labelled.
- Navbar: scroll down par smooth hide, scroll up par wapas (direction
  accumulator, jitter-proof); drawer open/focus par hamesha visible.
- Tests: `node test-fix.mjs <base>` (overflow/title, 3 viewports x 6 routes),
  `node test-interact.mjs <base>` (fish shots, nav class, lab, mobile lab).
  Headless SwiftShader me nav transition pixel-lag karta hai; class state aur
  lab screenshot me nav-wapas verified. Live: 6 routes HTTP 200.
