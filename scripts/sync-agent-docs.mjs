#!/usr/bin/env node
// Generates the per-tool agent instruction files from a single source of truth.
// Source: .gsd/agent-instructions.md
// Run: npm run sync:agents  (or: node scripts/sync-agent-docs.mjs [--check])
//
// Add new targets by appending to TARGETS below. Use --check in CI to fail
// when a generated file has drifted from the source.

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = join(root, ".gsd", "agent-instructions.md");
const BANNER =
  "<!-- GENERATED from .gsd/agent-instructions.md by scripts/sync-agent-docs.mjs. Do not edit directly; run `npm run sync:agents`. -->";

// Each target: the output file and an optional frontmatter block prepended
// before the banner (e.g. Cursor requires YAML frontmatter).
const TARGETS = [
  { file: "CLAUDE.md", frontmatter: null },
  { file: "AGENTS.md", frontmatter: null },
  { file: "GEMINI.md", frontmatter: null },
  {
    file: ".cursor/rules/gsd.mdc",
    frontmatter: "---\nalwaysApply: true\n---",
  },
];

const body = readFileSync(SOURCE, "utf8").trimEnd();

function render(target) {
  const parts = [];
  if (target.frontmatter) parts.push(target.frontmatter);
  parts.push(BANNER);
  parts.push(body);
  return parts.join("\n\n") + "\n";
}

const check = process.argv.includes("--check");
let drift = 0;

for (const target of TARGETS) {
  const path = join(root, target.file);
  const next = render(target);
  if (check) {
    let current = "";
    try {
      current = readFileSync(path, "utf8");
    } catch {
      current = "";
    }
    if (current !== next) {
      drift++;
      console.error(`drift: ${target.file} is out of sync with the source`);
    }
  } else {
    writeFileSync(path, next);
    console.log(`wrote ${target.file}`);
  }
}

if (check && drift > 0) {
  console.error(
    `\n${drift} file(s) out of sync. Run \`npm run sync:agents\` and commit.`,
  );
  process.exit(1);
}
