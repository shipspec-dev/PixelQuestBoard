# Add tiny demo polish Builder

Duty: Owns implementation inside the validated ShipSpec contract.

## Notes

- Added quest reward previews to `src/quest-board.js` via `previewQuestReward(questId)`.
- Rendered projected claim status in `src/app.js` so each demo card shows whether the next claim includes a streak-adjusted XP value.
- Styled the new reward preview badge in `src/styles.css`.
- Preserved existing completion behavior, duplicate completion behavior, XP totals, priorities, and file-open fallback logic.
