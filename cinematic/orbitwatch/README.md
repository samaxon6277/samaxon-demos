# OrbitWatch — Space Debris Scroll Story

Cinematic scroll-film demo for SamaXon Digital Solutions.
Black / monospace / red technical aesthetic. The Earth is a realistic
scroll-controlled image sequence: 96 WebP frames extracted with FFmpeg from a
Google Flow orbit video (desktop 1280x720 in `public/frames/desktop`, lighter
640x360 set for mobile in `public/frames/mobile`), drawn on Canvas and scrubbed
by GSAP ScrollTrigger with eased interpolation — reverse scrolling plays the
orbit backwards smoothly. No code-drawn planet. Satellites and red debris
tracks are in the footage; HUD tracking reticles drift above it.
Year (1957→2049) and debris counter (000.000.001→123.001.210) stay in sync.
Finale: "ENVIRONMENTAL HARM CAN BE STOPPED".

Below the film: Mission Control demo panels — debris tracker by altitude band,
collision risk meter with a custom year slider (2025→2049), and a filterable
satellite fleet list with modal tracking cards (background locked).
Navbar hides on scroll down and returns on scroll up.
Pages: `/` film + mission control, `/data`, `/solutions`, `/join`.
All figures are illustrative demo numbers, labelled on screen.

Run: `npm install && npm run build && npm start`
