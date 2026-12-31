THE COUNT OF REQUESTS at 476cc77a4 on 49f1fe264: tests 5 of 5 green at the head; red at the base 4 of 4; mutations red 6 of 6; lines 167 of 150 in 4 files.

**OVER THE CEILING, nothing cut.** 22+10 session, 5 manager, 118 test, 12 note. Code and tests alone are 155. I finished note, commits and mutations first, then measured. The form makes this class 6, both gates. Not published.

**Finding for the reviewer and advisor:** one sentence of the note does not hold as written: "until this change it never counted out a tile that was let go while its ticket was still being made". `relinquishFill` (Cancel) already did, through `droppedQueued`, which includes issuing tiles. I entered the form's words byte for byte. I did not check the 2026-08-31 and 09-05 code.

**Ways a tile is let go, and where counted out** (`countLetGoTilesOut`, using the new read `isTileTracked`):
- camera change: after both `onCameraChange` calls
- Apply or Clear: replaces `countedIssuedTileKeys.clear()`
- ticket refused or connection failed, no second try: `onTileDropped`
- dataset session end: `endCandidateSession`
- close: after `await manager.stop()`
- already counted before, unchanged: Cancel (`relinquishFill`), in-flight cancels and drop-at-drain (`onTileSuperseded`), stream end (`onTerminal`)
- further, same reach: a tile queued for its second try and then pruned by a pan, now counted by the camera-change call. No test of its own.

**Departure:** `countedOutAtSessionEnd` and a guard in `onTerminal`, whose comment I reworded. The manager ends the session before that callback, so the tile whose terminal ended it would be counted in twice.

**Mutations** (session file, one at a time; restored sha256 equal to before, 1249875f...5844a):
- M-1, both camera-change calls removed: T-1, `expected { in: 4, out: 1 } to deeply equal { in: 4, out: 3 }`
- M-2a, clear call back to `countedIssuedTileKeys.clear()`: T-2, `Apply: { in: 3, out: 1 }` vs out 3
- M-2b, session-end call removed: T-2, `session end: { in: 3, out: 2 }` vs out 3
- M-3, `onTileDropped` call removed: T-3, `{ in: 3, out: 1 }` vs out 2
- M-4, after-stop call removed: T-4, `{ in: 3, out: 1 }` vs out 3
- M-5, filter to `() => true`: T-5, `still counted in while it waits: { in: 4, out: 4 }` vs out 1; T-3 also red
- extra M-6, guard removed: T-2, `session end: { in: 4, out: 4 }` vs 3 and 3
- after all: 5 passed

**Tests at the head:** new file `Tests  5 passed (5)`; `candidateArmSession.test.ts` 98 passed (98); `mintWindow` 13 passed (13); `tileViewportStreamManager.test.ts` 67 passed (67). Type check exit 0 at base and head. At base: `4 failed | 1 passed (5)`, T-5 green. `verify-cites` and `verify-quotes` on `RESULTS.md` both print PASS (quotes: 0 checked).

**Step 7:** no fixed figure of a real run is compared. `residencyInstrument.test.ts` asserts counts but drives the instrument alone. `candidateArmSession.test.ts` compares one generation with another. `layout.mjs`, `residency-harness.mjs` and `unplaced-rows-timing.mjs` wait on zero, `> 0` or a floor they read in the same run.

**Self-check:** interfaces read from the manager's own code; the one new read has a product caller (`countLetGoTilesOut`); no user-facing message changed; each test reaches its comparison (shown red by mutation). Model claude-sonnet-5-6, no override, no handoff.

**Not done:** no whole suite, build, app run or publish. Worktree clean; logs in D:/wt-data/cn-1231/logs. Times 04:25 to 04:32 UTC, 2026-12-31.

REPORT PATH: state/consults/gates/2026-12-31-the-count-of-requests-counts-a-dropped-tile-out-worker-report.md

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
