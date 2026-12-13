# G-ST's twin (strings-g-st-twin-on-release-v0-2), the build at 6442c3ad, the architect's full gate, PASS WITH NOTES

*Filed by the custodian. The report of the architect (Opus), the build of G-ST's twin at 6442c3ad, one of its two full gates (the twin form's §9; Amendment 1 item 15); by the facts script its first call was at 2026-12-12T21:40:45.303Z and its last at 2026-12-12T21:46:45.886Z, on claude-opus-5-5 alone, its calls Read 66, Grep 60, SubagentHandback 1. Received before 2026-12-12T21:47:38Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (16463 bytes, sha256 7ee7270e1d26c71de1202dae2aeb65fa2f4db294cd99cb98880e28b10a43a7ac). Nothing is changed. Gate-log row 1102. Its F1 (line 356) goes to the advisor with the reviewer's F2, whose words differ (ADV-2026-11-27-10 item 2), and its F4 goes to the advisor; its F2 and F3 are owed before the merge.*

---

G-ST TWIN BUILD AT 6442c3ad0f1ec13f63def480344295d015ed71c6, ARCHITECT: PASS WITH NOTES; News as the sources: 4 of 4; clauses untrue: 6, of which new: 0; S-C1-v02 clauses untrue or cannot say: 0; in place: yes; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing, else changes nothing; findings: 4, of which before the merge: 4
Reviewed: cut/strings-g-st-twin-on-release-v0-2 @ 6442c3ad0f1ec13f63def480344295d015ed71c6 (range origin/release/v0.2...HEAD, B = 68e6997b8624cb3645a283df4820e643539afbec). My cites are read at that commit.

Gate row (for the custodian): 2026-12-12 · strings-g-st-twin-on-release-v0-2 · build, full gate, architect · PASS WITH NOTES · at 6442c3ad · Correctness closed, Evidence closed for this gate (series, CI and the reviewer's mutation-log read are still owed before the merge) · 1 Documentation finding to fix before the merge · state/consults/gates/2026-12-12-strings-g-st-twin-on-release-v0-2-build-architect.md

Map onto AUTONOMY §22: Correctness: none open. Evidence: none blocking. F2 and F3 are owed before the merge. Documentation: F1, must-fix before the merge, or accepted by the advisor. F4 goes to the advisor before the merge.

## 1. The four News

**Do they match the sources? Yes, 4 of 4.** I used one Grep pattern per string. It has the U+2019 apostrophe, the em dash, the `${…}` placeholder and line anchors. Each string matched once in the code at H (`residencyStatus.ts`: the C-1 return, the C-2 no-total arm, `FIRST_LOOK_FAILED_NO_FRAME_TEXT`, `FIRST_LOOK_FAILED_TEXT`). Each matched once in twin-form §0.1. W1 and W2 matched once in dir-block-iii.md (its lines "W1: " and "W2: "). C-1 and C-2 matched once in dir-adv-2026-12-06-08.md (the second fences of items 2 and 3). The four strings are the same in the twin's §0.1 and in G-ST's §0.1 (gst-form.md).

**Clauses at H.** "As main" below means the same code, read on the branch.

- **C-1 "Showing all features in view": true when sent, except where declared.** `emitResidencyStatus` sends `settled: "complete"` only when `currentSettledState()` returns settled-complete. `settledState` needs `hasPlanned`, `!pendingViewportChange`, `trackedTileCount === 0`, `!untiledStreamRunning` and `fillComplete`. It is untrue in three declared cases:
  - D-1, during a drag;
  - D-2, under a filter (not judged);
  - D-12, the mint window. It is not new: ADV-2026-12-12-30 item 3 and Amendment 1 item 4 name it.
- **C-1 "N features loaded": true.** N is `canvas.getResidentCounts().totalResidentFeatures`. That is `TileResidentSet.totalResidentFeatures`, summed over every tile after dedupe.
- **C-1 "including any outside the view": true.** The same total covers every resident tile, with no view test. "any" also holds when nothing lies outside the view.
- **C-2 "Showing N features": true.** It is the same N.
- **C-2 "parts of this view are not drawn": true at a covering tile's grain.** Two places set the flag: the trim path in `ingestAndMaybeEstablishFrame`, and `manager.setOverBudget(!fits, …)` in `handleViewportChange`. D-3 is declared.
- **C-2 "to stay within the render budget": true when sent.** Untrue through a fill (D-4, S-C2). This is one of the three untrue clauses of ADV-2026-12-12-13 item 2.
- **C-2 "Zoom in to see more detail": not judged (D-5).**
- **W1 "The map couldn’t load data from this file": true when current.** It is untrue in the mint window (D-13), which Amendment 1 item 4 names.
  - In the untiled sink's `onTerminal` in `issueUntiledQuery`, S1's block sends `frame: false` only under four conditions:
    - `wasCurrent && !wasSelfCancelled && !relinquishedReEmitted`;
    - a non-`Completed` terminal;
    - `!hasPlanned`;
    - `manager.gridFrame === null`, read after `establishFrameFromExtent(latestUnionedExtent)`. So no batch with an extent was admitted.
  - D-13: `reissueUnrestricted` neither cancels the earlier look nor clears `untiledStreamHandle`. `issueUntiledQuery` sets the handle only after `viewportQuery` and `dataPlaneAttach`. The branch has no `untiledLookGeneration` (searched, zero hits).
- **W1 "Reopen the file to try again": true for a file opened directly.** The `[admitted]` effect in `App.tsx` starts a new `startCandidateArmSession`, and `reissueUnrestricted(null, …)` issues the first look. It is untrue in a session opened from a project (D-6). That is one of ADV-2026-12-12-13 item 2's three; the sentence of point 3 (b) declares it.
- **W2 "The map couldn’t load data for this view": true when current.** It needs a frame and `untiledRowsSeen === 0`. With rows the status is `partial-failure` instead. It is untrue in the mint window (D-13), already named.
- **W2 "Pan or zoom to try again": true.** With a frame, `handleViewportChange` plans, and `firstLookFailureStanding` then sends `candidate-fill-progress`.

**No new untrue clause.**

## 2. The declared sentences, at H

**S-C1 (line 357, first part): byte-equal to G-ST §2.2.** I compared it by eye against gst-form.md and pr406-into-main.diff; the worker's script also found it exactly once. Its clauses are true:
- `WorkingCanvas.tsx` `onViewStateChange` calls `reportViewport` on every tick.
- `debounce.ts` is trailing-edge, and `call` restarts the timer.
- `VIEWPORT_QUERY_MIN_INTERVAL_MS = 120` (`viewportStreamManager.ts`).
- `onViewportChanged` sets `pendingViewportChange = true` and calls `debounced.call`.
- `settledState` needs `trackedTileCount === 0` and `!untiledStreamRunning`.

**S-C2 (line 358): byte-equal to G-ST §2.2.** Its clauses are true:
- `setOverBudget(!fits, …)` is in `handleViewportChange`.
- `standingWithinBudgetComplete = false` follows the over-budget dispatch, so the within-budget not-settled branch sends nothing.
- SR-A3's comment is present at H, at the `p.text()` assertion in `candidateArmSession.refusal.test.ts`.
- The node `shell-tiled-arm-stream-refusal-shown-to-the-user` is `status: done` in the branch's PLAN.yaml.

**S-C1-v02 (line 357, after S-C1, one space): byte-equal to the twin's §2.2.** Each clause is true, by reading:
- **"read as current":** `wasCurrent = untiledStreamHandle === stream`. The reissue keeps the old handle until the new ticket is minted.
- **"can plan the view shown then":** the block after S1's needs terms (i) to (viii), a shown box and `manager.gridFrame`. It calls `handleViewportChange(shownViewportBbox)`, which sets `hasPlanned = true`. The reissue reset `relinquishClearPending` and `pendingViewportChange`.
- **"at the new look's terminal the first clause can be sent":** `hasPlanned` is set, so S1's branch calls `emitResidencyStatus()`. `untiledStreamHandle` was cleared just before, so settled-complete is reachable.
- **"while the view then shown is only partly filled":** I found more support than the form gives. `resetFitForNewGeneration` clears `hasAutoFitRef`. `pushTileBatch`'s auto-fit then calls `fitToExtent(…, false)`, and that write is not reported: it goes to `onViewShown` (App's `showBox`) and starts no query. So the camera can move off the planned view, with no pending change and no plan. This has been seen only in the reviewer's hand-ordered unit probe that item 68 cites, never in the app.

None untrue; none "cannot say".

**The sentence of point 3 (b) (line 449, after "without a frame.", one space): byte-equal to the form's point 3 (b).** Its clauses are true:
- "opening the same project again is refused while this session holds it": `Projects::release_ended` keeps entries whose dataset is live. `ProjectLock::try_lock` returns `LockRefused::Held`, which becomes `OpenFailure::OpenElsewhere` and then `SkpError::project_open_elsewhere`. That has code `skp.project_open_elsewhere` (protocol `error.rs`; SKP-V0 §12.4). `kernel/tests/project_reopen_skp.rs` has `case("held")`.
- "a window that no longer holds the project": `heldProject` in `App.tsx` returns null once `held.dataset !== admittedDatasetRef.current`.
- The branch's `App.tsx` has no recover route (searched, zero hits).

**Timing lines 451 and 458: unchanged.** Neither appears in any `-U0` hunk. Their clauses are true:
- `issueQueryRef.current` is `session.reissueUnrestricted`, and Apply, Clear and the Colour by effect (`issueQueryRef.current(null, null, activeFilterRef.current)`) reach it.
- The earlier look's failure is read with `wasCurrent` true and `hasPlanned` false, so it emits `candidate-first-look-failed`.
- The status stands until the session next emits.

## 3. Line 448

It is ADV-2026-12-12-17 item 1's line, byte for byte by comparison. Verbatim, copied from the branch file:
` * frame, so nothing is drawn; its second holds for a file opened directly, because opening the file again stops the old session`

Its clauses are true:
- "frame, so nothing is drawn": `gridFrame` is null after `establishFrameFromExtent`.
- "holds for a file opened directly … stops the old session": the `[admitted]` effect stops the old session and starts a new one, and line 449 continues "and starts a new first look". The project-session exception is declared on line 449.

## 4. The in-place rule

- `residencyStatus.ts` has 507 lines at H; I read it through its last line, 507.
- Every hunk in residencyStatus-U0.diff is balanced: 131 (2/2), 351 (3/3), 356 (3/3), 389 (1/1), 444 (2/2), 448 (2/2), 452 (3/3), 459 (1/1), 487 (1/1), 492 (1/1). That is 19/19, which agrees with numstat.
- So the file also has 507 lines at B.

## 5. Amendment 1 item 2's finding

- Main's W2 generation-check line is absent at H. I searched `frontends/shell/src` for its terms (`untiledLookGeneration`, `lookGeneration`, "never read as current"): zero hits in the residency files. Line 458 is the old timing line.
- Neither timing line changed. §8 item 13 is not triggered, and invalidator 5 is not met.

## 6. The places

Every hunk of round.diff is a place the form changes.

**`residencyStatus.ts`:**
- §2.3's lines;
- line 448 as ADV-2026-12-12-17 item 1 has it;
- line 449 lengthened;
- lines 451 and 458 kept.

**Line 528 of `candidateArmSession.ts`:** main's line, and the only change in that file.

**Tests:**
- `residencyStatus.test.ts`, `candidateArmSession.refusal.test.ts`, `candidateArmSession.test.ts` (U-FL3) and `App.streamFailure.test.tsx` change as §4.1 has them.
- The three renamed tests take main's names byte for byte. I compared them with pr406-into-main.diff.

**Suites (§2.7):**
- The regex literals in `layout.mjs` and `regression.mjs` are identical.
- `open-fills-fit-view.mjs`'s template escapes to the same `.source`.
- The comment above `layout.mjs`'s pattern stays.

**KNOWN-LIMITATIONS item 7:**
- G-ST §2.5's Old and New.
- The note goes after "ADR-028", joined by ". ", and ends before " -->". It names `strings-g-st-twin-on-release-v0-2` and is dated 2026-12-12.

**Walkthrough:**
- K2, K3 and L6 carry the tag in §2.6's form, with the twin's name.
- L1, M7, M15 and M16 keep their words and have the dated note appended.
- M16's two references now take `governance/forms/frontends/POLISH-87-88-89-PREREGISTRATION.md`, keeping lines 63 and 24. Both lines exist at H and hold the quoted spans.
- M18 is untouched.

**What stays:**
- KNOWN-LIMITATIONS item 68 is unchanged (not in the diff).
- Nothing §2.4 or §2.8 keeps has moved.

## 7. Block-on-sight

None seen.

- **Item 1** (order: form on main, span check rerun, then code): I cannot check commit order or the span-check rerun with my tools (no git). Not seen.
- **Item 14** (a commit that merges main): not seen. The three-dot range holds only the 11 files. Main's later code (`untiledLookGeneration`, the mintWindow test) is absent at H, and a merge of main would have brought it.

## 8. Posture

- **(a) docs/09:** no change to its text, and nothing it governs changes.
- **(b) ADR-019 and ADR-020:** nothing changes. There is no SKP command, admission ticket, data-plane listener, origin or CSP change.
- **(c) The page's calls:** no Tauri command, capability or binding call is added, removed or changed.
- **Anything else:** nothing changes in network access, listening sockets, data-plane admission, `capabilities/` or dependencies. The diff holds only strings, tests, suite patterns, comments and two documents, all in the 11 files.

## 9. Findings

**F1. Line 356 of `residencyStatus.ts`.**
- Class: Documentation. Does not block. Words only. Fix before the merge, or the advisor accepts it as it stands.
- The line says "Declared gaps of C-1 and C-2, each with its clause check in the form of strings-g-st-status-line-words (section 2.2):". On the branch, line 357 also carries S-C1-v02, and its clause check is in the twin's form §2.2, not G-ST's. A reader sent to G-ST's form will not find it.
- It is not the human's wording. My words, one line for one line:
  ` * Declared gaps of C-1 and C-2, each with its clause check in the form of strings-g-st-status-line-words (section 2.2); the mint-window sentence after the first has its clause check in the form of strings-g-st-twin-on-release-v0-2 (section 2.2):`
- Clause check of my words:
  - "each with its clause check in … strings-g-st-status-line-words (section 2.2)": true for S-C1 and S-C2 (gst-form §2.2).
  - "the mint-window sentence after the first": S-C1-v02 follows S-C1 on line 357.
  - "in the form of strings-g-st-twin-on-release-v0-2 (section 2.2)": twin-form §2.2 holds its clause check.
  - The file stays at 507 lines.
- §2.3 fixes lines 351 to 358 "as the diff". Applying this adds line 356 to the lines Amendment 1 item 10 says will differ from main. So the advisor rules whether it lands or is recorded as accepted.

**F2. Mutations.**
- Class: Evidence. Does not block this gate. Before the merge.
- The worker's mutation script ends "MUTATIONS-NOT-AS-PREDICTED". The worker says this comes from a name matcher. The failed tests it lists match §4.2 for all four mutations: M-SL1 5, M-SL2 8, M-SL3 4, M-SL4 2. The extra lines it names (`residencyStatus.test.ts` lines 21 and 155) are the assertion lines of M-SL1's two renamed tests.
- I was not given the w-10 logs. The reviewer confirms them by name before any record calls the mutations as predicted.

**F3. Owed runs.**
- Class: Evidence. Does not block this gate. Before the merge.
- The §9 runs are not in my evidence: CI on the PR into release/v0.2, and the `open-fills-fit-view.mjs` series on a measure build of the twin's head.

**F4. Authority over release/v0.2.**
- Class: Constitution (authority). Does not block this gate. For the advisor before the merge. Not words.
- ADV-2026-12-06-08 item 7 leaves to the human whether v0.2 carries C-1 and C-2.
- The KNOWN-LIMITATIONS item 7 note on the branch says they "go in by item 5 of the human's approved message ADV-2026-12-06-14".
- I was not given ADV-2026-12-06-14 or ADV-2026-12-06-40. I cannot say whether the human's approval covers this branch. The merge already waits on ADV-2026-12-12-31.

## Files read

- **Reference folder, all whole:** SIZES.txt, twin-form.md, gst-form.md, round.diff, residencyStatus-U0.diff, numstat.txt, tests-commit.txt, worker-report.md, dir-block-iii.md, and the five dir-adv rulings. Of pr406-into-main.diff, the residencyStatus.ts hunks plus Grep for the test names and headers.
- **D:/wt/gst-twin:**
  - `residencyStatus.ts`: lines 120 to 507.
  - `candidateArmSession.ts`: lines 715 to 864 and 1280 to 1816, plus Grep.
  - `debounce.ts`: whole.
  - `WorkingCanvas.tsx`: lines 1435 to 1459, 1650 to 1679, 1805 to 1843 and 2100 to 2209, plus Grep.
  - `tileResidentSet.ts`: lines 50 to 124.
  - `App.tsx`: Grep only.
  - `kernel/src/project/mod.rs`: lines 740 to 799, plus Grep.
  - `protocol/skp`: Grep.
  - `kernel/tests/project_reopen_skp.rs`: Grep.
  - `KNOWN-LIMITATIONS.md`: lines 539 to 541.
  - `governance/PLAN.yaml`: lines 7485 to 7499.
  - `governance/forms/frontends/POLISH-87-88-89-PREREGISTRATION.md`: lines 24 and 63.
  - The refusal test: Grep.

## Paths needed and not given

- The filed ADV-2026-12-06-14 approval and draft, and ADV-2026-12-06-40. Without them F4 is open.
- The worker's w-10 mutation logs. Without them F2 rests on the worker's account.
- A git view of the commit graph. Without it, §8 items 1 and 14 rest on the diff only.

## Departures from the brief

- The branch @ commit line required by Round 25 item 2 is the report's second line, so that the brief's first-line form stays exact.
- No Glob, no Bash, no git.

REPORT PATH: state/consults/gates/2026-12-12-strings-g-st-twin-on-release-v0-2-build-architect.md

No call was refused.
