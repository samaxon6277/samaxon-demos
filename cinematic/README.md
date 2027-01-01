# Cinematic demos

Eleven Next.js cinematic demos. Each folder is one Vercel project root directory.
Push to `main` auto-deploys every Vercel project connected to this repository.

| Folder (root directory) | Vercel project | Live |
|---|---|---|
| cinematic/atelier-noir | atelier-noir-cinematic | https://atelier-noir-cinematic.vercel.app |
| cinematic/orbitwatch | orbitwatch | https://orbitwatch-kappa.vercel.app |
| cinematic/rewind | rewind-cassette-demo | https://rewind-cassette-demo.vercel.app |
| cinematic/embergrid | embergrid | https://embergrid-chi.vercel.app |
| cinematic/lumara | lumara-sustainable-material | https://lumara-sustainable-material.vercel.app |
| cinematic/aegis-vpn | aegis-vpn-cinematic | https://aegis-vpn-cinematic.vercel.app |
| cinematic/hydrapulse | hydrapulse-smart-bottle | https://hydrapulse-smart-bottle.vercel.app |
| cinematic/emerald-aurelia | emerald-aurelia | https://emerald-aurelia.vercel.app |
| cinematic/vow-and-light | vow-and-light-wedding | https://vow-and-light-wedding.vercel.app |
| cinematic/aureya | aureya-luxury-jewellery | https://aureya-luxury-jewellery.vercel.app |
| cinematic/aarohan-classes | aarohan-classes | https://aarohan-classes.vercel.app |

Binary WebP frames/images are stored as base64 text under each demo's
`assets-b64/` folder (the GitHub push tool only accepts UTF-8 text).
`scripts/unpack-assets.mjs` runs automatically before dev/build and restores
the exact original files. See each demo's `ASSETS.md`.
