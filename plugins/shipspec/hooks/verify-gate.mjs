#!/usr/bin/env node
// ShipSpec verification gate (PreToolUse hook on Bash).
//
// When Claude is about to run `git commit`, this re-runs every required check in
// the project's .gsd/workflow.json and blocks the commit (exit 2) if any fail.
// This turns the ShipSpec "verify before ship" rule into an enforced gate rather
// than a documented convention.
//
// Non-commit Bash commands, or repos without a .gsd/workflow.json, pass through.

import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";
import { join } from "node:path";

function readStdin() {
  try {
    return readFileSync(0, "utf8");
  } catch {
    return "";
  }
}

function allow() {
  process.exit(0);
}

function block(message) {
  // exit code 2 signals the tool call should be blocked; stderr is shown to Claude.
  console.error(message);
  process.exit(2);
}

let payload;
try {
  payload = JSON.parse(readStdin() || "{}");
} catch {
  allow();
}

const toolName = payload.tool_name ?? payload.toolName ?? "";
const command =
  payload.tool_input?.command ?? payload.toolInput?.command ?? "";

if (toolName !== "Bash" || !/\bgit\s+commit\b/.test(command)) {
  allow();
}

const projectDir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const workflowPath = join(projectDir, ".gsd", "workflow.json");

let workflow;
try {
  workflow = JSON.parse(readFileSync(workflowPath, "utf8"));
} catch {
  // No ShipSpec workflow in this repo — nothing to enforce.
  allow();
}

const checks = (workflow.checks ?? []).filter((c) => c.required);
if (checks.length === 0) {
  allow();
}

const failures = [];
for (const check of checks) {
  try {
    execSync(check.command, {
      cwd: projectDir,
      stdio: "ignore",
      env: process.env,
    });
  } catch {
    failures.push(check.name || check.command);
  }
}

if (failures.length > 0) {
  block(
    `ShipSpec gate blocked the commit. Failing required checks: ${failures.join(
      ", ",
    )}.\nRun the ShipSpec verify step and fix these before committing.`,
  );
}

allow();
