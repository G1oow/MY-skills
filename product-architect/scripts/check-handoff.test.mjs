import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const script = fileURLToPath(new URL("../skills/patd/scripts/check-handoff.mjs", import.meta.url));

function run(t, tickets, version = "2") {
  const dir = mkdtempSync(join(tmpdir(), "pa handoff "));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const index = join(dir, "PROJECT_PLAN_INDEX.md");
  const folder = join(dir, "tickets");
  mkdirSync(folder);
  writeFileSync(index, "# Project Plan Index\r\n- Plan version: " + version + "\r\n");
  writeFileSync(join(folder, "INDEX.md"), "# Overview");
  tickets.forEach(([id, deps = "None", status = "ready-for-agent", source = "2"], i) => {
    const content = [
      "# " + id + ": Search",
      "- Status: `" + status + "`",
      source && "- Source plan version: " + source,
      "- Blocked by: `" + deps + "`",
      "## Handoff log",
      "- Status: old entry",
    ];
    writeFileSync(join(folder, i + ".md"), content.join("\r\n"));
  });
  return spawnSync(process.execPath, [script, index, folder], { encoding: "utf8" });
}

test("only unfinished, ready tickets with satisfied dependencies enter the frontier", t => {
  const result = run(t, [
    ["T01", "None", "done", "1"], ["T02", "T01", "todo"],
    ["T03", "T01, T02"], ["T04", "None", "blocked"], ["T05", "None", "in-progress"],
    ["T06", "None (can start immediately)"],
  ]);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout.trim(), /Frontier: T02, T06$/);
});

for (const [label, tickets, error, version] of [
  ["cycle", [["T01", "T02"], ["T02", "T01"]], /cycle/],
  ["duplicate ID", [["T01"], ["T01"]], /duplicate/],
  ["unknown dependency", [["T02", "T01"]], /unresolved/],
  ["stale ticket", [["T01", "None", "todo", "1"]], /review source/],
  ["legacy ticket", [["T01", "None", "todo", ""]], /review source/],
  ["unversioned plan", [["T01"]], /Plan version/, ""],
  ["empty directory", [], /No local tickets/],
  ["missing status", [["T01", "None", ""]], /invalid status/],
]) {
  test(label, t => {
    const result = run(t, tickets, version);
    assert.equal(result.status, 1);
    assert.match(result.stderr, error);
    assert.equal(result.stdout, "");
  });
}
