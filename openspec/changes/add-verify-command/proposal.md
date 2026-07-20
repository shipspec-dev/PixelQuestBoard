# Add verify command

## Intent

Provide a single `npm run verify` command that runs every required ShipSpec gate.

## Problem

The required checks (lint, typecheck, test) plus the agent-doc drift check exist
as separate npm scripts and in `.gsd/workflow.json`, but there is no one command
a human or agent can run to reproduce the full gate locally. This makes "verify
before ship" harder to follow and easy to do partially.

## User Value

Contributors and the ShipSpec verification hook can run one command to confirm a
change is green before committing, matching what the gate enforces.

## Scope

- Add a `verify` script to `package.json` that chains lint, typecheck, test, and
  the agent-doc drift check.

## Out Of Scope

- Changing the checks themselves or `.gsd/workflow.json`.
- CI configuration.

## Acceptance Criteria

- [ ] `npm run verify` runs lint, typecheck, tests, and the drift check in order.
- [ ] `npm run verify` exits non-zero if any step fails.
- [ ] Existing scripts remain unchanged.

## Verification Plan

- Run `npm run verify` on the current tree and confirm it passes.
- Confirm failure propagation (a failing step fails the whole command).
