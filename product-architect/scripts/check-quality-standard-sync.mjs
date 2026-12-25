#!/usr/bin/env node
// Keeps every skill's copies of the shared references — the quality baseline
// (QUALITY_STANDARD.md), next-step routing (NEXT_STEP_ROUTING.md), plan
// version/status rules (PLAN_HANDOFF.md) and the platform preview specs
// (platforms/*.md) — byte-identical to the single source of truth shipped with /PA.
//
// Copies are discovered: every skill other than pa whose SKILL.md references
// references/QUALITY_STANDARD.md must ship identical copies of every shared file.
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
const sourceSkill = "pa";
const sourceDir = join(skillsDir, sourceSkill, "references");
const baseline = join(sourceDir, "QUALITY_STANDARD.md");
const platformsDir = join(sourceDir, "platforms");
const sync = process.argv.includes("--sync");
const sha256 = (file) => createHash("sha256").update(readFileSync(file)).digest("hex");

if (!existsSync(baseline)) {
  console.error(`[quality-standard-sync] missing source: ${relative(root, baseline)}`);
  process.exit(2);
}

if (!existsSync(platformsDir)) {
  console.error(`[quality-standard-sync] missing platforms directory: ${relative(root, platformsDir)}`);
  process.exit(2);
}
const platforms = readdirSync(platformsDir).filter((name) => name.endsWith(".md")).sort();
const sharedFiles = ["QUALITY_STANDARD.md", "NEXT_STEP_ROUTING.md", "PLAN_HANDOFF.md", ...platforms.map((name) => `platforms/${name}`)];
if (platforms.length === 0) {
  console.error("[quality-standard-sync] no platform preview spec found under skills/pa/references/platforms");
  process.exit(2);
}

const targetSkills = readdirSync(skillsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && entry.name !== sourceSkill)
  .map((entry) => entry.name)
  .filter((skill) => {
    const skillFile = join(skillsDir, skill, "SKILL.md");
    return existsSync(skillFile) && readFileSync(skillFile, "utf8").includes("references/QUALITY_STANDARD.md");
  });

if (targetSkills.length === 0) {
  console.error("[quality-standard-sync] no skill references the baseline; expected at least one copy");
  process.exit(2);
}

let drift = false;
for (const skill of targetSkills) {
  for (const rel of sharedFiles) {
    const source = join(sourceDir, rel);
    const copy = join(skillsDir, skill, "references", rel);
    if (!existsSync(source)) {
      console.error(`[quality-standard-sync] missing source: ${relative(root, source)}`);
      process.exit(2);
    }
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
}

if (drift && !sync) {
  console.error(`[quality-standard-sync] Run with --sync to copy skills/${sourceSkill}/references/{QUALITY_STANDARD.md,NEXT_STEP_ROUTING.md,platforms/*.md} into stale or missing copies.`);
  process.exit(1);
}
if (!drift) console.log(`[quality-standard-sync] OK: ${targetSkills.length} skill copy(ies) match skills/${sourceSkill}/references (${sharedFiles.length} shared file(s))`);
