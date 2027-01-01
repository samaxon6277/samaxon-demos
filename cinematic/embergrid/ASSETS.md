# Binary assets

WebP frames/images are stored as base64 text in `assets-b64/` (mirroring their real paths) because the GitHub push tool only accepts UTF-8 text. `scripts/unpack-assets.mjs` runs automatically before `dev`/`build` and restores the exact original files. Do not edit `.b64` files by hand.
