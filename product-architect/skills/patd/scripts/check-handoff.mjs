import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

function read(path) {
  return readFileSync(path, "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
}

function field(header, name) {
  const matches = header.split("\n").filter(line => line.startsWith("- " + name + ":"));
  if (matches.length !== 1) return "";
  return matches[0].slice(name.length + 3).trim().replace(/^`(.*)`$/, "$1").trim();
}

function known(version) {
  return version && !/^(unknown|unavailable|none|n\/a)$/i.test(version) && !/[<>]/.test(version);
}

function check(index, directory) {
  const version = field(read(index), "Plan version");
  const errors = [];
  if (!known(version)) errors.push("Missing or ambiguous Plan version");
  const tickets = new Map();
  for (const file of readdirSync(directory).sort()) {
    if (!/\.md$/i.test(file) || /^index\.md$/i.test(file)) continue;
    const header = read(join(directory, file)).split(/^##\s/m, 1)[0];
    const id = header.match(/^#\s+(T\d+)\s*[:：]/m)?.[1];
    if (!id || tickets.has(id)) {
      errors.push(file + ": missing or duplicate ID " + (id ?? ""));
      continue;
    }
    const status = field(header, "Status");
    const source = field(header, "Source plan version");
    if (!["ready-for-agent", "todo", "in-progress", "done", "blocked"].includes(status)) {
      errors.push(id + ": invalid status " + status);
    }
    if (status !== "done" && (!known(source) || source !== version)) {
      errors.push(id + ": review source version " + (source || "missing") + " against " + version);
    }
    const raw = field(header, "Blocked by");
    const deps = /^None(?:\s*\([^)]*\))?$/i.test(raw) ? [] : raw.split(/[,，]/).map(s => s.trim());
    tickets.set(id, { status, deps });
  }
  if (!tickets.size) errors.push("No local tickets found");
  const visiting = new Set();
  const visited = new Set();
  function visit(id) {
    if (visited.has(id)) return;
    if (visiting.has(id)) {
      errors.push("Dependency cycle: " + [...visiting, id].join(" -> "));
      return;
    }
    visiting.add(id);
    for (const dep of tickets.get(id).deps) {
      if (tickets.has(dep)) visit(dep);
      else errors.push(id + ": unresolved dependency " + (dep || "(missing Blocked by)"));
    }
    visiting.delete(id);
    visited.add(id);
  }
  for (const id of tickets.keys()) visit(id);
  if (errors.length) throw new Error(errors.join("\n"));

  const frontier = [];
  for (const [id, { status, deps }] of tickets) {
    if (["todo", "ready-for-agent"].includes(status) && deps.every(dep => tickets.get(dep).status === "done")) {
      frontier.push(id);
    }
  }
  console.log("Plan " + version + " | Tickets: " + tickets.size + " | Frontier: " + (frontier.join(", ") || "none"));
}

try {
  if (process.argv.length !== 4) throw new Error("Usage: node check-handoff.mjs <plan-index> <ticket-dir>");
  check(process.argv[2], process.argv[3]);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
