# Binary assets

Images/posters are stored as base64 text in `assets-b64/` (mirroring their real paths) because the GitHub push tool only accepts UTF-8 text. `scripts/unpack-assets.mjs` runs automatically before `dev`/`build` and restores the exact original files. Do not edit `.b64` files by hand.

`public/film/hero.mp4` (full-screen hero video) is not in git: all 8 demo videos as base64 exceed the 16 MiB snapshot limit. It is uploaded to Vercel directly and referenced by SHA in each deployment. Originals live in `~/workspace/browser_downloads/` (Google Flow downloads).
