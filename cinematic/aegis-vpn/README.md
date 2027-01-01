# Aegis VPN — Cinematic 3D Scroll Film

Cinematic concept demo for SamaXon Digital Solutions, rebuilt from the
Video 6 tablet-promo reference (dark navy/blue glow, spaced A E G I S,
glowing arc, "Fast. Reliable. Safe.", eclipse orb, dotted globe, CTA)
as a real multi-page website.

Film (GSAP ScrollTrigger + Lenis, one pinned WebGL canvas):
loader → spaced AEGIS + rotating glowing eclipse arcs → "Completely
anonymous" orb → dotted particle globe (procedural continents, glowing
server points, drag to spin with inertia, counters sync) → Data
Protection dome. Then a working phone mockup (connect, live timer,
moving speeds, custom location dropdown), pricing toggle + demo
checkout modal, FAQ accordion, CTA.

Pages: `/` film, `/locations` (search + custom region filter + city
modal), `/download` (platform cards + install-guide modal), `/join`
(custom plan dropdown, custom validation, success state).

All 3D is procedural (Three.js / React Three Fiber fresnel shaders,
points, torus arcs) — no stock imagery, no copied brand copy.
Prices, server counts, pings and speeds are illustrative demo figures,
labelled on screen. Google Flow credits used: 0.

Run: `npm install && npm run build && npm start`
Test: `node test-film.mjs http://localhost:3113`
