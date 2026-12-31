A CLEAR ASKS FOR NO TILE at 764ee54a4 on 9bb47a4e6: tests 4 of 4 green at the head; red at the base 3 of 3; mutations red 6 of 6; lines 218 of 280 in 6 files.
REPORT PATH: state/consults/gates/2026-12-31-a-clear-of-the-map-asks-for-no-tile-worker-report.md

Commits, not published, tree clean: 1292bfa2f (fix), 35f0b8783 (feat), 764ee54a4 (suites). 05:32 to 05:52 UTC.

**Clear, U-1.** Base: 6 queries, 3 of the plan and 3 by the clear. Head: none by the clear; the next plan asks for 3 again. S-1 at base: three tile queries with no filter before the look; head: the look alone. U-2 is green at base and head.

**Mutations** (files restored, sha256 equal):
- M-1, `this.queue = [];` back behind the cancels. U-1: "expected "vi.fn()" to be called 3 times, but got 6 times". S-1: "expected [ …(4) ] to deeply equal [ { box: null, …".
- M-2, loop over `dropped` before the cancels. U-2: "expected [ 2, 1, +0 ] to deeply equal [ 5, 4, 3 ]".
- M-3a, log call removed: "(a): one line: expected [] to deeply equal [ Array(1) ]".
- M-3b, `fields = err instanceof SkpCallError ? err.skpError.fields : {}`: "(b): one line: …"; the line received held the predicate in `detail`.
- M-3c, log call after the generation check: "(c): one line for the older look … expected []".
- M-3d, `endRefusedLook(…)` removed from the attach's catch: "(d): one line: expected []".

**Counts at head**, typecheck exit 0:
- tileViewportStreamManager 69 passed (69)
- candidateArmSession: mintWindow 15 (15), countedOut 5 (5), main 98 (98), refusal 22 (22), refillKeepsView 3 (3), unplacedRows 21 (21)
- App.reopenNotApplied 6 (6)

No time-limit failure.

**L-1 lines**, name `candidate-look-refused`, each after `initial-untiled-look: `:
- (a) `engine.connections_exhausted {"class":"stream","capacity":"4"} filter=set area=none`
- (b) `skp.filter_rejected_by_binder {} filter=set area=none`
- (c) `skp.filter_rejected_by_binder {} filter=set area=set`
- (d) `unknown {} filter=set area=none`

**Step 7.** No reader depends on `queuedCount` during a clear. Beyond the status emit, there is the e2e hook `residencyQueuedTileCount` (App.tsx; read by regression, residency-harness, layout, unplaced-rows-timing), which cannot run inside the synchronous clear. I found no log reader that newly matches the new name.

**E3, only a run can show:**
- the window holds unanswered connections open and may connect to that port;
- connections 2 to 4 are recorded (I believe, unverified, that Chromium runs one handshake per address at a time);
- the open and three Applies take all four stream connections, the button re-enables, and the fifth is refused within 25 s;
- both log lines are written before the copy;
- the panel's text and picture, and the status line.

**Departures**
- Socket record field `toClosedPort` renamed `toSuitePort`, since E3's port is open; E1 and E2 print the new name.
- E3 also requires non-empty refusal words and exactly "Applied: id >= 0"; settles before reading, as E2 does; names its picture by the open's second.
- S-1: the file's `answeringUnplaced` takes the unplaced-rows ask, by its last argument, before the recorded mock; the assertion message says so, with no second filter.
- L-1 is one test with four rows; (c) has a box. No row holds `filter=none`.
- For the commit split, L-1 was set aside in a copy in my folder.
- `worker.md` wants the other side cited in the commit; it is not. Read: in kernel/src/skp.rs, the `ConnectionsExhausted` arm and `filter_error_of`; `protocol_with_fields` in protocol/skp/src/v0/error.rs; `SessionLog::append` in src-tauri/src/state.rs.
- Commits also carry the session's `Claude-Session` line.
- verify-quotes on the six files: exit 0, PASS, 0 checked.

**Not done:** no app, neither suite run (`node --check` passes on both); no whole suite, no `npm run build`; e2e/README.md still names E1 and E2 only (owed, form section 7).

**Self-check.** Interfaces read on the other side; claims rest on the named tests; no user-facing words changed; each red is at its assertion. L-1 mocks the kernel boundary; the end-to-end proof from the real producer is E3, not yet run. No new export. Model: claude-sonnet-5-6; no override by me, no handoff.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
