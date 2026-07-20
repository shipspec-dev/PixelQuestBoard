# Evidence — add-verify-command

- Date: 2026-07-20
- Verifier: tester

## Commands run

- `npm run verify` → exit 0

## Results

`npm run verify` executed lint, typecheck, tests, and the agent-doc drift check
in sequence:

- lint (eslint): pass
- typecheck (tsc --noEmit): pass
- tests (node --test): 7 passed, 0 failed
- sync:agents:check: pass (no drift)

## Acceptance criteria

- [x] `npm run verify` runs lint, typecheck, tests, and the drift check in order.
- [x] `npm run verify` exits non-zero if any step fails — chained with `&&`, so
      any non-zero step short-circuits and fails the command.
- [x] Existing scripts remain unchanged (only a new `verify` script was added).
