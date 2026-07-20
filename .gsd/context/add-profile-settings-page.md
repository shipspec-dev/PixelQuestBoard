# Agentic Context Pack

Local Agentic RAG-style context for an AI coding pass. Generated from repo files and ShipSpec artifacts only.

## Mission

- Title: Add profile settings page
- Slug: add-profile-settings-page
- Branch: main
- Next command: gsd operate
- Next reason: Operation report is missing for the active change.

## Retrieval Strategy

- Decompose the request into intent tokens from the title and slug.
- Rank local files using likely-file inference, Git changes, project memory, and path/token matches.
- Read top ranked sources first, then inspect adjacent code only when needed.
- Use ShipSpec evidence and validation gaps as the evaluation loop.

## Ranked Local Sources

### 1. src/app.js

- Score: 220
- Signals: likely-file, changed-file, intent-match

```text
1: const starterQuests = [
2: {
3: id: "gather-herbs",
```

### 2. src/quest-board.js

- Score: 216
- Signals: likely-file, changed-file, intent-match

```text
1: export function createQuestBoard(initialQuests = []) {
2: const streakBonusXp = 10;
3: const quests = initialQuests.map((quest) => ({
```

### 3. src/styles.css

- Score: 216
- Signals: likely-file, changed-file, intent-match

```text
1: :root {
2: color-scheme: light;
3: --bg: #f6f2e8;
```

### 4. test/quest-board.test.js

- Score: 216
- Signals: likely-file, changed-file, intent-match

```text
1: import assert from "node:assert/strict";
2: import { test } from "node:test";
3: 
```


## Memory Signals

- Common files: None recorded.
- Common checks: None recorded.
- Recent risks: None recorded.
- Ship pattern: None recorded.

## Evidence Signals

- No verification evidence summary available yet.

## Risk Signals

- Level: medium
- Verification evidence missing
- ready validation failing
- UI changed; consider screenshot or E2E proof
- next action pending: gsd operate

## Evaluation Hints

- Spec validation currently passes.
- Ready validation has gaps; implementation should refresh verification evidence.
- Risk level: medium.
- After coding, run `gsd verify --full`, `gsd review`, and `gsd validate --ready`.

## AI Handoff

- Read the active proposal and tasks before coding.
- Start from the ranked sources above.
- Keep edits scoped to the active change.
- If retrieved context is weak, inspect neighboring files before editing.
- Do not deploy or access secrets from this context pack.
