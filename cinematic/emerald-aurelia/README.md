# Emerald Aurelia — Luxury Hotel & Resort (Cinematic Demo)

Demo for SamaXon Digital Solutions. Live: https://emerald-aurelia.vercel.app

- Stack: Next.js 15 + React 19 + TypeScript + GSAP ScrollTrigger + Lenis
- Home hero: scroll-controlled image sequence from the real Flow/Veo luxury-hotel
  walkthrough video (FFmpeg → WebP). Desktop 96 frames @1280×720 (~4.1 MB),
  mobile 48 frames @640×360 (~0.9 MB) in `public/film/`. Scroll walks the camera
  from the grand chandelier lobby, down the marble corridor, into a sea-view
  suite; reverse scroll rewinds smoothly (canvas lerp, zero jhatka).
- All card/gallery/page-hero imagery is high-quality AI hotel stills from the
  same film — no code-drawn palace/items, no stock images.
- Navbar hides on scroll down, returns on scroll up. MENU drawer, modal and
  lightbox lock the background. Zero emoji (SVG icons), zero browser-default UI,
  no blue tap flash.
- Pages: Rooms & Suites (filters + custom sort), Dining, Experiences, Gallery
  (lightbox), Offers (copy code), Contact & Reserve (custom calendar, guest
  steppers, offer code, live price estimate, validated demo form + modal).
- All prices, ratings, testimonials, phone are labelled demo placeholders.
- Footer: Crafted by SamaXon Digital Solutions → https://samaxon.site
