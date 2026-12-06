// After `next build`: make the static site in out/ portable.
// 1. Asset URLs become relative (./assets/...), so the site works from any folder or host.
// 2. Next's "_next" folder is renamed "assets": some hosts (like claude.ai pages) reserve names starting with "_".
import fs from "node:fs";
import path from "node:path";

const out = path.resolve("out");
const walk = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

if (fs.existsSync(path.join(out, "_next"))) {
  fs.rmSync(path.join(out, "assets"), { recursive: true, force: true });
  fs.renameSync(path.join(out, "_next"), path.join(out, "assets"));
}

let n = 0;
for (const f of walk(out)) {
  if (!/\.(html|js|css|txt)$/.test(f)) continue;
  const s = fs.readFileSync(f, "utf8");
  const t = s.replace(/(["'(])\.?\/_next\//g, "$1./assets/");
  if (t !== s) {
    fs.writeFileSync(f, t);
    n++;
  }
}
console.log(`made asset paths relative in ${n} files`);
