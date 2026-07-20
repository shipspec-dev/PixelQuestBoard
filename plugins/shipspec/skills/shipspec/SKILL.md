---
name: shipspec
description: Use when working in a repository that follows the ShipSpec delivery protocol (a .gsd/ directory and gsd CLI are present), or when the user asks to start, spec, validate, verify, review, or ship a change the ShipSpec way. Drives changes through spec → validate → build → verify → review → ship with an auditable artifact trail and role handoffs.
---

# ShipSpec workflow

ShipSpec is a shared delivery protocol for humans and AI agents. Every change
moves through the same gated stages and leaves an auditable artifact trail in
`.gsd/` and `.agent/`.

## Before editing anything

1. Check the active change: read `.gsd/current.json`. If `slug` is `null`, there
   is no active change — start one before writing code.
2. Never edit code outside the scope of the active change.

## Stage sequence

Run these in order; do not skip gates.

- `gsd start "<title>"` — open a change (writes `.gsd/current.json`).
- `gsd spec` — write the proposal/spec before implementation.
- `gsd validate` — confirm the spec is coherent before coding.
- Implement — scoped to the active change only.
- `gsd verify --full` — run the full check suite before claiming done.
- `gsd validate --ready` — confirm ready before review or ship.
- `gsd report` — produce `.gsd/reports/<change>.md` for the review handoff.
- `gsd release` → `gsd done` — final handoff and close-out.

## Verification gates

The required checks live in `.gsd/workflow.json`. A change is not "done" until
every check with `"required": true` passes. This plugin also installs a
PreToolUse hook that re-runs those checks and blocks `git commit` if any fail —
so the gate is enforced, not just documented.

## Roles

Hand work off explicitly via `.agent/messages/` and `.agent/room/<change>/`.
Delegate to the matching agent when a stage calls for it:

- **planner** — owns spec clarity.
- **builder** — owns scoped implementation.
- **tester** — owns verification evidence.
- **reviewer** — owns risk and diff review.
- **release** — owns final handoff.

## Rules of thumb

- If the spec is ambiguous, stop and clarify with the planner before coding.
- Record verification evidence before marking a change done.
- Keep the artifact trail current: a stage isn't complete until its `.gsd/`
  artifact exists.
