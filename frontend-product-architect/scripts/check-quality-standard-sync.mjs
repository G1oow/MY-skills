#!/usr/bin/env node
// Keeps every skill's copy of FRONTEND_QUALITY_STANDARD.md byte-identical to the
// single source of truth shipped with /FPA.
//
// Copies are discovered: every skill other than fpa whose SKILL.md references
// references/FRONTEND_QUALITY_STANDARD.md must ship an identical copy.
//
// Usage:
//   node scripts/check-quality-standard-sync.mjs          # verify (exit 1 on drift)
//   node scripts/check-quality-standard-sync.mjs --sync   # copy source -> stale/missing copies

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const skillsDir = join(root, "skills");
const source = join(skillsDir, "fpa", "references", "FRONTEND_QUALITY_STANDARD.md");
const sync = process.argv.includes("--sync");
const sha256 = (file) => createHash("sha256").update(readFileSync(file)).digest("hex");

if (!existsSync(source)) {
  console.error(`[quality-standard-sync] missing source: ${relative(root, source)}`);
  process.exit(2);
}

const copies = readdirSync(skillsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && entry.name !== "fpa")
  .map((entry) => ({
    skill: entry.name,
    skillFile: join(skillsDir, entry.name, "SKILL.md"),
    copy: join(skillsDir, entry.name, "references", "FRONTEND_QUALITY_STANDARD.md"),
  }))
  .filter(({ skillFile }) =>
    existsSync(skillFile) && readFileSync(skillFile, "utf8").includes("references/FRONTEND_QUALITY_STANDARD.md"))
  .map(({ copy }) => copy);

if (copies.length === 0) {
  console.error("[quality-standard-sync] no skill references the baseline; expected at least one copy");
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
    console.log(`[quality-standard-sync] synced -> ${relative(root, copy)}`);
  } else {
    console.error(`[quality-standard-sync] ${missing ? "missing" : "out of sync"}: ${relative(root, copy)}`);
  }
}

if (drift && !sync) {
  console.error("[quality-standard-sync] Run with --sync to copy skills/fpa/references/FRONTEND_QUALITY_STANDARD.md into stale or missing copies.");
  process.exit(1);
}
if (!drift) console.log(`[quality-standard-sync] OK: ${copies.length} copy/copies match skills/fpa/references/FRONTEND_QUALITY_STANDARD.md`);
