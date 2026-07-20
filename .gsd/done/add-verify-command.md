# add-verify-command — Done

- Status: Shipped
- Started: 2026-07-20
- Closed: 2026-07-20

## What shipped

A `verify` npm script that runs lint, typecheck, tests, and the agent-doc drift
check in one command.

## Verification status

Green. `npm run verify` → exit 0. Evidence: `.agent/evidence/add-verify-command.md`.
Report: `.gsd/reports/add-verify-command.md`.

## Pipeline

Drove this change through the full ShipSpec flow (spec → validate → implement →
verify → report → release → done) as the first dogfood of the ShipSpec plugin.

## Follow-ups

- Wire `npm run verify` into CI.
