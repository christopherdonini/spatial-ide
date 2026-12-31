VERDICT: PASS WITH NOTES — a clear of the map asks for no tile, pull request 535 at 764ee54a4, build gate, architect: the change the least one yes; claims wider than section 1 0; a further place no; typed text in the log line no; the needless requests gone yes; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

REPORT PATH: state/consults/gates/2026-12-31-a-clear-of-the-map-asks-for-no-tile-build-gate-architect.md

Base: main at 9bb47a4e6. I ran nothing. Where I rest on CI: the runs exist at the commit and succeeded; Rust has none there, as the diff holds no Rust file.

**1. Claims.** The diff does what section 1 allows. No comment, test name, log text or suite sentence says that an Apply cannot be refused, that the found code was seen, a time, or another platform.

**2. Place and size.** Right place, least change. `clearAll` empties the queue before it cancels, so `drainQueueIfRoom` finds nothing. In the callbacks, `trackedTileCount`, `isTileTracked`, `inFlightCount`, `overBudget` and the order read as before. Two differences, both harmless:
- `queuedCount` reads 0 inside a clear, where it counted down. Its one session reader, `fillActivity`, is suppressed in a reissue; at a session's end it runs only once no tile is tracked.
- `onBeforeTileIssue` no longer runs in a clear. `cancelUnplacedRows` has already done its work.

**3. The log line.** One place, `endRefusedLook`, before the generation check, called by both `catch` blocks. It holds the code, class and capacity for `engine.connections_exhausted` only, and set/none marks. No typed text; docs/09 is not touched. For whoever reads the log:
- `unknown` also covers an attach that failed after a ticket was granted, so "refused" is then not the engine's word.
- One Apply can leave two lines, and neither says which request it was.
- For the advisor, not this piece: older lines beside it (`filter-recovery-failed`, `candidate-unplaced-rows-refused`, `tile-stream-mint-refused`) carry a message or all fields, so they may hold typed text.

**4. Places.** Section 0's clause is so: `clearAll` lowers `overBudgetFlag` only after its loops. I checked every call site of `drainQueueIfRoom`, `cancelTileStream`, `clearAll` and `cancelTile` against the form's thirteen rows. No fourteenth.

**5. The arithmetic** is right: three tiles and one look make four. A sixth case is missing: a stream the page already counts as ended while its ticket still holds its place (ended by the data channel before the ticket was redeemed, or failed and only just cancelled). Its slot is free, so three newer tiles can stand beside it. Source: the doc of `startStream` in `adapterWs.ts`. Section 9 leaves room with "or a path not found here", so nothing is false. Wording, does not block: one sentence in the closing amendment.

**6. The runs.** E3's log, session log and picture agree with the tester's report:
- It shows the panel's refusal, the field `id >= 1`, "Applied: id >= 0", two `candidate-look-refused` lines (class stream, capacity 4, filter=set, area=none) and one `filter-recovery-failed`.
- The suite held the four places. The code is that run's, not the found case's.
- It does not show the map (the status line was null), nor how often this happens.
- One run: `hold2-out.log` has run 1 only, and `e3-2.log` is empty.
- The recover suite passed its five steps. That shows the suite passes, not that its earlier fault is gone.

**7. Item 126, for the advisor.** "Met in no run" still holds for loads that run by themselves, but the sentence is now too short.

OLD
```
Found by reading the code; met in no run.
```
NEW
```
Found by reading the code. A test that held four connections open on purpose then met both refusals, with the filter before still in force; it did not look at the map. With loads that run by themselves it was met in no run.
```
Clauses: "held four connections open", the four sockets with no event; "both refusals", the two log lines; "filter before still in force", the applied line; "did not look at the map", the picture is of the panel alone.

Grade: S3 stays. The rule of the node `a-new-filter-is-refused-while-earlier-first-looks-still-scan-and-the-map-can-stay-empty` needs a run in the app that shows the empty map. E3's header says "so the map stays empty", but that is reasoned, not observed, and its loads were held by the suite. The node's own first step stays owed.

**8. Standing sentences.** None found untrue in items 56, 67, 126, docs/09, the connection part of `kernel/README.md` or the form. `e2e/README.md` names only E1 and E2; section 7 already declares that as owed.

**9. The three rules** are kept: no operation, word or control changes, no scroll handling, no camera call.

**10. Needless requests.** Gone: a clear starts no queued tile. A tile whose ticket was already being made is still given up, as the form says.

**11. Posture.** (a), (b), (c): changes nothing. The same commands, fewer times.

**FINDINGS**

W-1. Wording, does not block, fix before the merge. Header of `frontends/shell/e2e/failed-connection.mjs`: the open and three Applies come first, so this is the fourth Apply and the fifth request. A worker's comment; no re-gate.

OLD
```
a fifth Apply, of `id >= 1`, is refused.
```
NEW
```
the fifth request, an Apply of `id >= 1`, is refused.
```

W-2. Wording, does not block: the sixth case of answer 5.

**Files read.** Whole: the form, `diff.txt`, the worker's and tester's reports, ADV-2026-12-31-17, `tileViewportStreamManager.ts`, `candidateArmSession.ts`, `adapterWs.ts`, `failed-connection.mjs`, docs/09, E3's session log and picture, `e3-1.log`, `hold2-out.log`, `recover.log`. In part: `App.tsx`, `log.ts`, `candidateArmSession.mintWindow.test.ts`, `skp.rs`, `pool.rs`, `dataset.rs`, `state.rs`, `commands.rs`, `kernel/README.md`, `KNOWN-LIMITATIONS.md`, `PLAN.yaml`. ADRs and walkthroughs: searched only.

**Not established.** The tests and mutations by my own run (the worker's claims; CI for the suite). The branch's name. Whether other suites count Console rows that the new log call adds to. The ADRs and walkthroughs as whole texts. One search of the whole checkout ran out of time; narrower searches replaced it.

No call was refused.

---

*Filed by the custodian as the gate gave it, unchanged.*
