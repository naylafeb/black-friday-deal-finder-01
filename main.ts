// Deal Beacon — a Black Friday deal finder, handed in as a static site.
//
// The site is this directory's app/ folder: plain static files a browser opens at
// app/index.html (ES modules, CSS, no build step), its 29 deals held in its own
// files (app/data.js, each deal checked on 27 Nov 2026 with its store link, sale
// price, usual price, check time, source and an honest new-low / strong / routine
// verdict). Nothing the site runs, styles or shows loads over the network, and
// each deal links out to its store.
//
// This program hands the site in: it copies app/ and screenshots/ from beside
// this file to /output and writes /output/dossier.json, the summary the judge
// reads (the screenshots, the first load's files and bytes, and the source),
// with the vendored make.fun library. Leave vendor/makefun-frontend.ts as it
// is: the scorer requires dossier.json to be byte for byte what its own copy
// writes. The copy is verified file by file before the dossier is written, so
// a partial copy can never be handed in as a complete one.
//
// Serve the site locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// List every regular file under a directory, relative to it, in sorted order.
function listFiles(dir, prefix = "") {
  const found = [];
  for (const entry of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const rel = prefix === "" ? entry.name : `${prefix}/${entry.name}`;
    if (entry.isDirectory()) found.push(...listFiles(join(dir, entry.name), rel));
    else if (entry.isFile()) found.push(rel);
  }
  return found;
}

// Copy a tree and check the copy matches the source byte for byte.
function copyVerified(from, to) {
  cpSync(from, to, { recursive: true });
  const sources = listFiles(from);
  for (const rel of sources) {
    const a = readFileSync(join(from, rel));
    const b = readFileSync(join(to, rel));
    if (!a.equals(b)) throw new Error(`copy mismatch: ${rel}`);
    if (statSync(join(to, rel)).size !== a.length) throw new Error(`size mismatch: ${rel}`);
  }
  return sources.length;
}

mkdirSync(out, { recursive: true });
const appFiles = copyVerified(join(here, "app"), join(out, "app"));
mkdirSync(join(out, "screenshots"), { recursive: true });
let shotFiles = 0;
if (existsSync(join(here, "screenshots"))) {
  shotFiles = copyVerified(join(here, "screenshots"), join(out, "screenshots"));
}
if (appFiles === 0) throw new Error("app/ is empty: nothing to hand in");
if (shotFiles < 3 || shotFiles > 4) throw new Error(`expected 3 or 4 screenshots, found ${shotFiles}`);

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the
// bytes; the others refuse an entry the scorer would refuse (more than 4
// screenshots or one over 256 KiB; more than 993 files and directories in app/
// or 16 MiB of app files: app/ counts beside /output's own 1000-entry cap, its
// screenshots/ and dossier.json).
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
console.log(`handed in ${appFiles} app files and ${shotFiles} screenshots to ${out}`);
