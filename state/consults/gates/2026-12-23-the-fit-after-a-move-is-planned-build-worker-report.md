FIT AFTER A MOVE BUILD: STOPPED at step 8: after the app build (cargo build --locked, rc=0) the floor check printed "/d UNDER floor"; a second check minutes later printed the same. The brief says to start nothing and stop, and I removed nothing. Nothing is published: the three commits are local only, so push them (or tell me to) before anything removes the worktree. The /c line printed "/c above floor" both times.

Not done: R6 (the app run), R7 (the three suites and the measure build), the ADR-028 note commit, the KNOWN-LIMITATIONS commit, the head verifiers, the push and ls-remote. So "R6 attempts", "regression/selection/open-fills exit", "note bytes", "clauses untrue", "cites/quotes/test-claims/verify-mutation exit" are all NOT RUN. No app, driver or suite was started. No spatial-ide-shell.exe is running (tasklist checked at the stop). I did not copy the driver, but I did check the inputs: drive.mjs is 26887 bytes with the expected sha256, and H.parquet is 1025956625 bytes (its sha256 I did not compute).

Summary line as far as it holds: base 00fc7dc1f; commits 3; lines 520 of 579 over 4 files (the ADR note and KNOWN-LIMITATIONS rows are unused); R1 as predicted yes; new tests green yes (34 of 34 at head); whole shell exit 0 (rerun after `npm run build`; see runs); typecheck exit 0; mutations red as named 8 of 8, with extra failures (see the table).

COMMITS (head 2dfddc8417c8ec3b2f7a94f5168b7286e28aa7f8, branch cut/the-fit-after-a-move-is-planned, all `-s`, trailers Co-Authored-By Claude Sonnet 5.5 plus the Claude-Session line from the harness reminder)
1. afd87d0ea9f83c38581712d22aebef59ffc78a1f `fix: shell: when the automatic fit replaces a move, the fitted view is asked for (apply-then-a-pan-before-the-first-batch-the-complete-sentence-over-a-view-never-planned)`.
2. f241b61e8856def28c9b088166900134f0b76bbf `test: shell: the fit-after-a-move tests, the settled setup waits out a plan the session still holds` (2 lines in the new test file; see departures).
3. 2dfddc8417c8ec3b2f7a94f5168b7286e28aa7f8 `docs: shell: the recorded mutations of the fit-after-a-move tests` (comments only).
Numstat vs 00fc7dc1f..., against section 7:
- WorkingCanvas.tsx: 7 ins + 3 del = 10 (ceiling 16).
- candidateArmSession.ts: 16 + 1 = 17 (26).
- candidateArmSession.fitAfterMove.test.tsx: 468 (480).
- WorkingCanvas.wiring.test.tsx: 25 (35).
- ADR-028: none yet (20). KNOWN-LIMITATIONS.md: none yet (2).
- Total 520. No file outside the table is in the diff.

THE CHANGE, by symbol
- WorkingCanvas.tsx:
  - `TileBatchIngestOutcome` gains optional `cameraFitted?: boolean`, with a doc line.
  - `pushTileBatch`'s return object adds `cameraFitted: renderedByAutoFit`.
  - The doc of `shownViewportBbox?` now names two product callers.
- candidateArmSession.ts, `ingestAndMaybeEstablishFrame`: just before its last `emitResidencyStatus()` I inserted the form's block byte for byte, with two comment lines above it:
```ts
if (outcome.cameraFitted === true && (hasPlanned || pendingViewportChange)) {
  const box = canvas.shownViewportBbox?.() ?? null;
  if (box !== null) {
    pendingViewportChange = true;
    debounced.call(box);
  }
}
```
- Comments corrected in candidateArmSession.ts, all as insertions: the top comment "When tile-keyed planning starts" (a third moment), the `pendingViewportChange` doc (a second place sets it), and the `relinquishFill` doc in the interface (a Cancel inside the fitted view's wait does not stop its plan). The block comment says the same. `relinquishFill` itself is unchanged, and it does not call `cancelViewportDebounce`.

R1 (base, before the product change), `w-02-r1.log`, exit 1: 7 failed, 27 passed. `w-03-compare.sh` printed "failing set equals the form's: P1 P2 P3 P4 P5 P8 U1". P6 and P7 passed. No setup assertion failed on the base. Assertion messages on the base:
- P1–P5, P8 at "row 3 is resident: expected [ 1, 2 ] to include 3" (P4: [ 1, 4 ]).
- P1–P5, P8 at "every tile of the shown view is whole at rest" (72 tiles not whole in the common case).
- P1–P5 at "no complete event came while row 3 was missing: expected [ 'candidate-within-budget' ] to deeply equal []".
- P8 at "the last sentence is the complete one: expected 'Filling stopped — showing 2 features …' to match …" and at "the stopped sentence stood until that plan: expected undefined to be 'candidate-fill-progress'".
- U1 at "the first batch fits the map: expected undefined to be true".
- Extra failures in my own soft assertions, in P1, P3 and P4 ("exactly one plan after that batch: expected +0 to be 1"), P2 and P5 ("the plan asked for the view the fit showed, not V") and P8 ("the fitted view was planned when the wait ended"). The form lists only the three common failures for P1–P5, so these are additions of mine.

RUNS (each foreground-free, in a shared hold; hold logs `m-01` to `m-07-hold.txt`, run logs in `D:/wt-data/fit-build-1223/w`; every hold was granted and released, no exit 96 to 99)
- w-01-prep.log: `npm ci` in renderer/bundle-viewer rc 0; `npm ci` in shell rc 0; `npm run build` rc 2. Cause: `tsc` rejected my U1, since `cameraFitted` did not exist yet on the base. It is the expected base state.
- w-02-r1.log: R1, exit 1 as above.
- w-05a-r2.log: R2, the two files, exit 0, 34 of 34 passed.
- w-05b-r4-vitest.log: whole shell run, exit 1: 7 failed in 4 files, all notice tests (duckdbAmalgamation, noticeByteIdentity, noticeDeterminism, portedNotices). The cause was the provisional NOTICE.txt left by the failed build above. No existing test of the residency or canvas area was red.
- w-05c-r4-tsc.log: `npx tsc --noEmit`, exit 0.
- w-06a-build.log: `npm run build`, exit 0. w-06b-r4-vitest.log: whole shell run, exit 0, "Test Files 147 passed (147)", "Tests 1825 passed | 1 expected fail (1826)". This is the R4 figure.
- w-10-head.log: the two files at commit 2, exit 0, 34 of 34.
- w-15-cargo.log: `cargo build --locked --manifest-path .../src-tauri/Cargo.toml`, rc 0.
- The head was not re-run through the whole suite or tsc after commits 2 and 3, which are test-only and comment-only. The step-10 reruns were not done.

MUTATIONS (R3). Logs `w-08-M<n>.log`, with `.diff` holding the changed lines; M4 and M7 were rerun in `w-10-M4.log` and `w-10-M7.log`. After each run `git checkout --` was run on the two product files. The status after M1–M8 and again after the M4/M7 rerun was empty; `w-08-status.txt` and `w-10-status.txt` show it, and the second shows only the uncommitted test file that commit 2 then took.

| Mutation (changed line) | Failing tests | Test's own assertion message |
|---|---|---|
| M1: condition becomes `false && (hasPlanned \|\| pendingViewportChange)` | P1 P2 P3 P4 P5 P8 | P1: "row 3 is resident: expected [ 1, 2 ] to include 3" |
| M2: condition `outcome.cameraFitted === true && hasPlanned` | P2 P5 | "row 3 is resident: expected [ 1, 2 ] to include 3" |
| M3: condition `… === true && pendingViewportChange` | P1 P3 P4 P8 | P4: "row 3 is resident: expected [ 1, 4 ] to include 3" |
| M4: condition `outcome.cameraFitted === true` alone | first run (commit 1): P1 P2 P3 P4 P6 P7 P8, the others at the setup; after commit 2: P6 only | P6: "one plan: expected +0 to be 1 // Object.is equality" |
| M5: line `debounced.call(box);` deleted | P1 P2 P3 P4 P5 P8 | P1: "the last sentence is the complete one: expected '(the status line shows nothing)' to match …" |
| M6: line `pendingViewportChange = true;` deleted | P1 P3 P4 (P8 green, as predicted) | "no complete event came while row 3 was missing: expected [ 'candidate-within-budget' ] to deeply equal []" |
| M7: `cameraFitted: true,` for every batch | first run: U1 P1–P8; after commit 2: U1 and P7 at their own assertions, the rest at "the last sentence is the complete one" | U1: "a second batch does not: expected true to be false"; P7: "no more calls of applyTileViewportContext after a full wait: expected 4 to be 3" |
| M8: wait given `outcome.fitAnchor ?? box` | P1 P2 P3 P4 P5 P8 | "every tile of the shown view is whole at rest: expected [ '4:3', '4:4', '4:5', '4:6', …(58) ] to deeply equal []"; P2 and P5 also at "the plan asked for the view the fit showed, not V" |

P8 can fail: it fails under M1, M3, M5 and M8, and not under M6, as predicted. Under M8 it fails at the tiles of the shown view and at "from the press on, no event brought the complete sentence while a tile of the shown view was not whole".

M1, M2, M3, M5, M6 and M8 were observed on commit 1; M4 and M7 were rerun on commit 2.

CLAUSE TABLE: not done, because the ADR-028 note was not written. I did not check the note's clauses against the code.

SECTION 8, by the diff as it stands
- A write of the camera: no.
- A change to `fitToExtent`, `lastQueriedRef` or the look's terminal guards: no.
- A plan started by a batch whose fit replaced no planned or waiting view: no, by the condition and by P6 and P7.
- A changed string: no.
- A changed shown word of KNOWN-LIMITATIONS: no, the file is untouched.
- A file of the not-edited list in the diff: no.
- A claim of speed: no.

DEPARTURES AND POINTS READABLE ANOTHER WAY
- Commit 2 is a test strengthening that the brief did not name. Under M4 and M7 the open's own batches put a plan into the wait, and my `settled()` setup read the view before it came. P1–P4, P7 and P8 were red at the setup, not at their own assertions. `settled()` now waits out the wait and drains again before it asserts rest. M1, M2, M3, M5, M6 and M8 were not rerun after that change. They do not touch the open's first batch, where `hasPlanned` and `pendingViewportChange` are both false. The head run of the two files was green.
- V's numbers are mine: V is (-0.2, -0.025, 1.2, 1.025), a box around row 1 with the canvas's 4 to 3 shape. Its cover is tiles 7:3, 7:4, 8:3 and 8:4.
- The extra soft assertions in P1–P5 and P8 listed under R1 are mine.
- The first `npm run build` failed on the base by design, which left the NOTICE provisional and made 7 notice tests red in the first whole run. The rerun after a good build was green.
- I added a Claude-Session trailer line from the harness reminder, beside the brief's Co-Authored-By line.
- Every hold line is in the `m-0n-hold.txt` files; none carried a $( ), backtick or heredoc.

FLOOR CHECKS: before step 1 both above; after the first R2/R4 run both above; before commit 1 both above; after commit 3 both above; after the app build "/c above floor", "/d UNDER floor", repeated once with the same result (stop).

PRE-GATE SELF-CHECK (the four classes)
- Cross-module code uses the interface the other side exposes: yes. `cameraFitted` comes from `pushTileBatch`'s outcome, and `shownViewportBbox` is optional on the handle and called as `canvas.shownViewportBbox?.()`.
- Every completion claim points to evidence that exists and proves it: the evidence is the logs named above. R6 and R7 are not claimed.
- Every user-facing message describes behaviour implemented at this commit: no user-facing string changed.
- Every required test reaches its intended assertion, not only its setup: after commit 2, yes for M4 (P6) and M7 (U1, P7). The other mutations reached their tests' own assertions, as the table shows.
Model I observe myself running as: Sonnet 5.5. No model override. I received one context handoff, a compaction summary of this same session.

REPORT PATH: state/consults/gates/2026-12-23-the-fit-after-a-move-is-planned-build-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: the first report of this build, as it arrived (11421 bytes, sha256 b091594e95fb90a1841d9905638c069d103c873e01bd1a257178b243125a5050). It stopped by its brief, because drive D: stood under its floor after the build of the app. The custodian made room (the ledger line of this report's commit), and the worker went on from the run of the app with nothing of its work changed. Its second report follows this one.
