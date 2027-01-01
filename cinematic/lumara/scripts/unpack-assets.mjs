// Binary assets (WebP frames/images) are stored in git as base64 text under
// assets-b64/ because the GitHub push tool only accepts UTF-8 text files.
// This script restores the exact original files before dev/build.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
const root = process.cwd();
const src = join(root, "assets-b64");
if (!existsSync(src)) process.exit(0);
let restored = 0;
function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith(".b64")) {
      const rel = relative(src, p).replace(/\.b64$/, "");
      const out = join(root, rel);
      const data = Buffer.from(readFileSync(p, "utf8").trim(), "base64");
      if (!existsSync(out) || statSync(out).size !== data.length) {
        mkdirSync(dirname(out), { recursive: true });
        writeFileSync(out, data);
        restored++;
      }
    }
  }
}
walk(src);
console.log(`unpack-assets: ${restored} binary asset(s) restored`);
