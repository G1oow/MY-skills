#!/usr/bin/env node
// Structural consistency gate for the frontend-product-architect pack.
// Checks: VERSION vs README version, SKILL.md frontmatter names/descriptions,
// template versions, slash-command skill targets, and in-pack path references.

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const fail = (message) => errors.push(message);
const version = readFileSync(join(root, "VERSION"), "utf8").trim();
if (!/^\d+\.\d+\.\d+$/.test(version)) fail(`VERSION is not semver: ${version}`);

const readme = readFileSync(join(root, "README.md"), "utf8");
const readmeVersion = (readme.match(/Version:\s*\*\*([^*]+)\*\*/) || [])[1];
if (readmeVersion !== version) fail(`README version (${readmeVersion}) !== VERSION (${version})`);

const skillsDir = join(root, "skills");
const skills = readdirSync(skillsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

for (const skill of skills) {
  const skillFile = join(skillsDir, skill, "SKILL.md");
  if (!existsSync(skillFile)) {
    fail(`missing SKILL.md for skill folder: ${skill}`);
    continue;
  }
  const text = readFileSync(skillFile, "utf8");
  const frontmatter = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!frontmatter) {
    fail(`${skill}/SKILL.md has no YAML frontmatter`);
    continue;
  }
  const name = (frontmatter[1].match(/^name:\s*(.+)$/m) || [])[1]?.trim();
  const description = (frontmatter[1].match(/^description:\s*(.+)$/m) || [])[1]?.trim();
  if (name !== skill) fail(`${skill}/SKILL.md frontmatter name (${name}) !== folder name`);
  if (!description || description.length < 20) fail(`${skill}/SKILL.md frontmatter description missing or too short`);
}

for (const skill of skills) {
  const templatesDir = join(skillsDir, skill, "templates");
  if (!existsSync(templatesDir)) continue;
  for (const entry of readdirSync(templatesDir, { withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const file = join(templatesDir, entry.name);
    const text = readFileSync(file, "utf8");
    const declared = (text.match(/模板版本：([0-9]+\.[0-9]+\.[0-9]+)/) || [])[1];
    if (declared !== version) fail(`${relative(root, file)} template version (${declared}) !== VERSION (${version})`);
  }
}

const commandsDir = join(root, "slash-commands");
for (const entry of readdirSync(commandsDir)) {
  const text = readFileSync(join(commandsDir, entry), "utf8");
  const target = (text.match(/Activate the `([a-z0-9-]+)` skill/) || [])[1];
  if (!target) fail(`slash-commands/${entry} does not name a skill to activate`);
  else if (!skills.includes(target)) fail(`slash-commands/${entry} activates unknown skill: ${target}`);
}

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });

const refPattern = /`((?:skills|slash-commands|scripts|references|templates)\/[A-Za-z0-9._/-]+)`/g;
const skillRoots = skills.map((skill) => join(skillsDir, skill));
let checkedRefs = 0;
for (const file of walk(root).filter((path) => path.endsWith(".md"))) {
  const text = readFileSync(file, "utf8");
  for (const match of text.matchAll(refPattern)) {
    const ref = match[1];
    if (ref.includes("//") || ref.includes("..")) continue;
    checkedRefs += 1;
    const candidates = [join(root, ref), join(dirname(file), ref), ...skillRoots.map((dir) => join(dir, ref))];
    if (!candidates.some((candidate) => existsSync(candidate))) {
      fail(`${relative(root, file)} references missing path: ${ref}`);
    }
  }
}

if (errors.length > 0) {
  console.error(`[verify-pack] ${errors.length} problem(s) found:`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}
console.log(`[verify-pack] OK: ${skills.length} skills, version ${version}, ${checkedRefs} path reference(s) resolved`);
