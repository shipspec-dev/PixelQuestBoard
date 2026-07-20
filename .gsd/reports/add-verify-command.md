# Report — add-verify-command

## Summary

Added a single `npm run verify` command chaining the required ShipSpec gates
(lint, typecheck, test) plus the agent-doc drift check, so contributors and the
verification hook can reproduce the full gate with one command.

## Change

- `package.json`: added `"verify": "npm run lint && npm run typecheck && npm test && npm run sync:agents:check"`.

## Verification

See `.agent/evidence/add-verify-command.md`. `npm run verify` passes on the
current tree (7/7 tests, lint/typecheck/drift clean).

## Risk

Low. Additive script only; no existing scripts or checks changed.
