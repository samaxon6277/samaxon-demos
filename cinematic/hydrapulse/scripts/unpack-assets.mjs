// Binary assets (images, hero video) are stored in git as base64 text under
// assets-b64/ because the GitHub push tool only accepts UTF-8 text files.
// Large files are split into .b64.partNN chunks; this script joins and
// restores the exact original files before dev/build.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
const root = process.cwd();
const src = join(root, "assets-b64");
if (!existsSync(src)) process.exit(0);
const groups = new Map();
function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.b64(\.part\d+)?$/.test(e.name)) {
      const rel = relative(src, p).replace(/\.b64(\.part\d+)?$/, "");
      if (!groups.has(rel)) groups.set(rel, []);
      groups.get(rel).push(p);
    }
  }
}
walk(src);
let restored = 0;
for (const [rel, parts] of groups) {
  parts.sort();
  const b64 = parts.map((p) => readFileSync(p, "utf8").trim()).join("");
  const data = Buffer.from(b64, "base64");
  const out = join(root, rel);
  if (!existsSync(out) || statSync(out).size !== data.length) {
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, data);
    restored++;
  }
}
console.log(`unpack-assets: ${restored} binary asset(s) restored`);
