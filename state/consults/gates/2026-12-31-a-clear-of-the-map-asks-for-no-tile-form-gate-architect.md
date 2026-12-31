VERDICT: PASS WITH NOTES — the form of the clear that asks for no tile, form gate, architect: the cause right yes; places missing in the table 3; the least change yes; cases not cured and not named 2; claims wider than their evidence 3; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read: form draft 1 (sha256 as given in the task, not recomputed) against main @ da9eaf4193347292d8d1e1d1eae3db441a89e114. By reading only.

## Answers

**1. The cause: right.** `clearAll` cancels while its queue is full. `cancelTileStream` ends in `drainQueueIfRoom`, which reaches `viewportQuery` in the same turn, with the old filter. `reissueUnrestricted` sends the look behind those requests. In the log, tiles 3 to 5 have no refused or abandoned line, so they had handles. Tiles 6 and 7 are abandoned and 8 is refused with class stream, capacity 4, so 6 to 8 can only come from the drain. Both "shown" rows are fair; the second is shown by elimination over the callers. The Apply's own code is rightly called concluded.

**2. The change: least and safe.** Inside `onTileSuperseded`, `trackedTileCount` stays 5, 4, 3. Swapped loops give 2, 1, 0 and could release a status at a session's end. `queuedCount` is read only in `emitResidencyStatus`'s over-budget branch: suppressed in the reissue, and at a session's end reached only with nothing tracked. `onBeforeTileIssue` loses nothing, as the unplaced-rows request is given up before the clear. The count piece's "is tracked" read answers as before.

**3. The table.** Every "no" is right. Three drains are missing, all "no" (F4). I found no other path for a needless request. No unplaced-rows request leaves between a clear and its look.

**4. The arithmetic.** Three late tiles and one look make four for every caller in 2.4. The unplaced-rows request matters only as a late holder (case 2). Two holders are not named (F5). The nodes are right: the second covers a tile, a first look, the Table and an export refused after a cancel.

**5. The log line.** Its place before the generation check is right. `class` is a fixed engine word, `capacity` a number, the code a kernel string, so none can carry typed text, a path or a name. `{}` for other codes is needed: `filter_error_of` puts `detail`, `construct` and `column` in the fields. The session log is a fit place; the sentence on `docs/09` is too wide (F6). The line itself makes no limitation untrue.

**6. E3.** It rests on shipped facts, not a new promise: `TICKET_TTL` is 30 s, and a pending ticket holds its lease. The page is altered by the driver alone, so its rights are not widened. It shows the panel at a refused Apply, once F2 is fixed. It also shows item 126's case in the app, which the form does not follow through (F3).
From general knowledge, not from the tree: a browser may hold back a second unanswered connection to the same address and port. Count connections where `replaceSocket` counts them, in the page. A count at the server could read one and void every run.

**7. Claims and closing.** Section 1 is no wider than its tests. The node's closing is right. Three sentences elsewhere are too wide: F3, F6, F7.

**8. The three rules.** All three quotations match the human's message, and each is kept as the form says.

**9. Posture.** (a) `docs/09`: changes nothing. (b) ADR-019 and ADR-020: changes nothing. (c) What the page may call: changes nothing. It sends fewer `viewport_query` requests, and one more session-log write for each refused look.

**10. What a build could get wrong, worst first.**
1. The log line behind the generation check, or in one `catch` only: every listed test stays green (F1).
2. E3's fifth press through the suite's own `apply`, which always types the same text (F2).
3. A silent server that closes or refuses. The page then cancels and E3 gives no refusal; the tester's stop catches it.

## Findings (none blocks)

**F1. Evidence.** 2.2 promises a line for a look refused after a newer one began, and from both `catch` blocks. L-1 tests neither.
OLD
```
Two rows. (a)
```
NEW
```
Four rows. (a)
```
OLD
```
In no logged call of either row does the predicate's text occur.
```
NEW
```
(c) The first look's mint is held, a reissue begins, then the first is refused: exactly one line for it. (d) The attach fails after the mint: exactly one line, `unknown` and `{}`. In no logged call of any row does the predicate's text occur.
```
OLD
```
M-3b: all fields written turns (b) red.
```
NEW
```
M-3b: all fields written turns (b) red. M-3c: the call moved behind the generation check turns (c) red. M-3d: the call left out for a failed attach turns (d) red.
```

**F2. Evidence.** With `id >= 0` typed a fifth time, the kept text cannot be told from the applied one.
OLD
```
The fifth press is an Apply.
```
NEW
```
The fifth press is an Apply of another text, `id >= 1`, so that the text left in the field differs from the filter in force. The panel then also shows "Applied: id >= 0"; in the found case no filter was in force.
```

**F3. Evidence.** Item 126 says "Found by reading the code; met in no run." Its node says "where the map stays empty it becomes S2 if a run in the app shows it, and then goes to the advisor". E3 as expected is such a run, though with loads held open by the suite. The form says only that item 126 stays true.
OLD
```
Items 126 and 127 stay true. No limitation is added.
```
NEW
```
Item 127 stays true. Item 126 stays true in what it says the app does. If E3 ends as expected, its words "met in no run" need the advisor's look, and so does its node's rule on the grade, since E3 meets that case with loads the suite holds open. The closing amendment takes both to the advisor. This piece changes no limitation.
```

**F4. Wording.** Three drains are missing from 2.3. Add after the row on the requeue:
NEW
```
| Drop after a refused mint that is not asked again | needs the tile's epoch, as above | no: it starts only queued tiles of the view in force | no |
| Drop after a failed attach | the same | no, the same | no |
| Ordinary end of a tile's stream | needs the running stream's entry, which a clear deletes | no, the same | no |
```
OLD
```
says whether a tenth place exists
```
NEW
```
says whether a thirteenth place exists
```

**F5. Wording.** Two holders are not named: an earlier look given up while its ticket was being made, and tiles cancelled by the Cancel button or the render budget.
OLD
```
1. An earlier look that still scans: a reissue does not cancel it
```
NEW
```
1. An earlier look that still scans, which a reissue does not cancel, or one whose ticket was still being made and whose place is not back yet
```
OLD
```
5. Tiles a pan or zoom cancelled just before the press, beside three new ones
```
NEW
```
5. Tiles that a pan, a zoom, the Cancel button or the render budget cancelled just before the press, beside three newer ones
```

**F6. Wording.** `docs/09` also says "Every action by a user, plugin, or AI agent is attributable and logged." and "secrets are redacted from logs".
OLD
```
`docs/09` says nothing of the session log beyond audit retention as an open point.
```
NEW
```
`docs/09` does not name the session log. It says that actions are logged and that secrets are redacted from logs; this line adds a code and no typed text, so it goes against neither.
```

**F7. Evidence.** The session log has no line for a request that is sent, and 6 (c) itself says the mint lines are ambiguous. That half of the falsifier can never be read.
OLD
```
**Falsified if** U-1 or S-1 is red at the head, or a session log at the head shows a tile query sent between a clear and its look.
```
NEW
```
**Falsified if** U-1 or S-1 is red at the head. The session log cannot show it: it has no line for a request that is sent.
```

**F8. Documentation.** The bare line numbers in sections 0 and 2.2 go stale when the count piece merges. Name the symbols alone: `clearAll`, `drainQueueIfRoom`, `reissueUnrestricted`, `endRefusedLook`, `MAX_STREAM_CONNECTIONS`. In section 4, write the two shortened test names whole.

All words above are the form's, not the human's. Fix them before the form is committed. No ADR is missing.

## Not established

- That the window keeps an unanswered connection open for E3's seconds.
- What the panel looked like in the found case, and that refusal's code.
- The form's search for standing text resting on the two filed sentences: not repeated. I confirmed the first in the reviewer's file and did not open the second.
- ADR-010, 019 and 020 were not re-read for this gate; ADR-028 was searched only. No conflict is claimed from them beyond what the code shows.
- `docs/PREREGISTRATION-TEMPLATE.md`, `docs/02` and ADR-006 were not opened.

## Files read

- **Whole:** the form; both rulings; the log read and the log head; the count piece's form; the shared files; the manager; the session and its mintWindow test; `adapterWs.ts`; `failed-connection.mjs`; `recover.mjs`; `pool.rs`; `log.ts`; `docs/01`; `docs/09`.
- **In part:** `App.tsx`, `FilterPanel.tsx`, `client.ts`, `skp.rs`, `dataset.rs`, `regression.mjs`; items 56, 67, 126 and 127; the two PLAN nodes; AUTONOMY section 40.
- **Searched only:** the manager's test, the refusal test, `s5dVerdict.mjs`, the human's design message.

REPORT PATH: state/consults/gates/2026-12-31-a-clear-of-the-map-asks-for-no-tile-form-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
