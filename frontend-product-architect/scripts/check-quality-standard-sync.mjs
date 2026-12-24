#!/usr/bin/env node
// Keeps the /FPADO copy of FRONTEND_QUALITY_STANDARD.md byte-identical to the
// single source of truth shipped with /FPA.
//
// Usage:
//   node scripts/check-quality-standard-sync.mjs          # verify (exit 1 on drift)
//   node scripts/check-quality-standard-sync.mjs --sync   # copy source -> stale/missing copies

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = join(root, "skills", "fpa", "references", "FRONTEND_QUALITY_STANDARD.md");
const copies = [join(root, "skills", "fpado", "references", "FRONTEND_QUALITY_STANDARD.md")];
const sync = process.argv.includes("--sync");
const sha256 = (file) => createHash("sha256").update(readFileSync(file)).digest("hex");

if (!existsSync(source)) {
  console.error(`[quality-standard-sync] missing source: ${source}`);
  process.exit(2);
}

let drift = false;
for (const copy of copies) {
  const missing = !existsSync(copy);
  if (!missing && sha256(source) === sha256(copy)) continue;
  drift = true;
  if (sync) {
    mkdirSync(dirname(copy), { recursive: true });
    writeFileSync(copy, readFileSync(source));
    console.log(`[quality-standard-sync] synced -> ${copy}`);
  } else {
    console.error(`[quality-standard-sync] ${missing ? "missing" : "out of sync"}: ${copy}`);
  }
}

if (drift && !sync) {
  console.error("[quality-standard-sync] Run with --sync to copy skills/fpa/references/FRONTEND_QUALITY_STANDARD.md into the stale copy.");
  process.exit(1);
}
if (!drift) console.log("[quality-standard-sync] OK: all copies match skills/fpa/references/FRONTEND_QUALITY_STANDARD.md");
