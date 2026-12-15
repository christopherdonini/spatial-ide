# The strings piece G-Y4 (strings-g-y4-current-view-reason), the architect's build gate at 09f24d16: PASS WITH NOTES

*Filed by the custodian. The architect's report (Opus), one of the two full build gates the form names (`governance/forms/frontends/G-Y4-CURRENT-VIEW-REASON-PREREGISTRATION.md`, section 9), of the build head 09f24d167a905616c803a175efb158ce2a7b718f on draft PR 416. By the facts script its first call was at 2026-12-14T23:41:58.863Z and its last at 2026-12-14T23:46:03.800Z, on claude-opus-5-5 alone, its calls Read 54, Grep 52, SubagentHandback 1. The script lists no call under the main checkout. Received before 2026-12-14T23:46:47Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (13350 bytes, sha256 91813d00b8eda3a39502098b7832e6883625c2285a943b0d78377e8932963e20). Gate-log row 1127. Its findings are words only; the PR body takes the reviewer's words for its findings 1 and 2, which cover the architect's finding 1. The worker's report (`state/consults/gates/2026-12-14-strings-g-y4-current-view-reason-build-worker-report.md`) says its byte check passed 19 checks; both gates count 18 PASS lines in its log. The filed report is not edited.*

---

G-Y4 BUILD AT 09f24d167a905616c803a175efb158ce2a7b718f, ARCHITECT: PASS WITH NOTES; clauses untrue: 0; D-1/D-2 untrue in ordinary use: 0; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 1, of which before the merge: 1

Branch and commit reviewed: cut/strings-g-y4-current-view-reason @ 09f24d167a905616c803a175efb158ce2a7b718f (base 79b17242b2cfaab4f07cd07d8b7e96b7851a6ef1). The verdict fails on nothing in Correctness or Evidence. The one finding is Documentation, in a record and not in the code.

**1. The New, clause by clause, at H** (`CURRENT_VIEW_DISABLED_REASON` in `frontends/shell/src/publish/PublishPanel.tsx`; it is rendered by `PublishControls` while `currentViewOptionDisabled(currentViewAvailable)` holds, and `currentViewAvailable` is `viewBox !== null` read through `useSyncExternalStore`).
- **"The map hasn’t drawn this file’s data yet": true.**
  - App.tsx `handleAdmitted` is the only place that writes `viewBox.set(null)`. Grep finds one null writer and one other writer, `showBox`. `FeaturePanel` receives the store and never calls `.set(`.
  - Every caller of `handleAdmitted` (AdmissionPanel open, `handleReopened`, the recover path) adopts a new open. The kernel mints each open's handle fresh (`kernel/src/skp.rs`, `DatasetHandle::mint()` in the open path; `protocol/skp/src/v0/handles.rs` `mint_hex_id`, OS CSPRNG). The `WorkingCanvas` is keyed on `admitted.dataset`, so every null comes with a freshly mounted canvas whose `hasAutoFitRef` is false and whose resident set is empty.
  - The first batch with a non-null extent runs the one-shot auto-fit in `pushBatch` or `pushTileBatch`. That calls `fitToExtent(…, false)`, which renders and then calls `onViewShown`, which calls `showBox`. Batches with no extent draw nothing and do not use up the fit.
  - So while the box is null, no data of this file has been drawn.
- **"yet": true.** It stays literally true in the D-1 cases (item 2).
- **"Pan or zoom the map": true.** Every deck tick (drag, wheel, double-click) runs `onViewStateChange`, which calls `reportViewport`. That calls `onViewportChanged` (App.tsx), which calls `showBox(bbox)` synchronously, with no debounce. The option is enabled and the reason goes on that tick. `scope` starts at `"current"`, so Current view is then already chosen.
- **"or choose Whole dataset": true.**
  - The `Whole dataset` radio is never disabled, and `resolvePublishScope("whole", …)` returns the whole-file scope.
  - The summary is asked for on a change of `scope`. The `publish-open` button's `disabled` expression `busy || summary === null || (scope === "current" && currentDisabled)` then no longer holds once the summary arrives.
  - Case noted, not untrue: the reason also shows when Whole dataset is already chosen and the box is null, so the instruction is redundant there.
- **Cases with no claim:**
  - A pan before any data makes the box non-null with nothing drawn (the `getViewBox` doc says so). The reason is gone, and the New says nothing about that state.
  - D-3, a saved view, is the same.

**2. D-1 and D-2.**
- **D-1: not untrue in ordinary use.**
  - (a) A file with no rows or only null geometries is reachable by ordinary use. Nothing is drawn, so "hasn’t drawn … yet" is literally true, and a pan still reaches `showBox` and enables Current view.
  - (b) A session that ends before the first draw is reachable. The same holds: `onViewStateChange` does not depend on the session.
  - (c) The ceiling refusal of the first batch is reached only by the instrumented build, so it is not ordinary use.
- **D-2: not untrue in ordinary use.** `fitToBounds` returns false when `fitAnchorRef` is null, and the map does not move, so the user has not zoomed the map. A wheel or double-click zoom still enables the option, so the remedy clause stays true.

**3. The doc comment and row G1, at H.**
- **The doc comment** (`PublishPanel.tsx`, above the constant):
  - "shown while the view box is null": true (`PublishControls`, `currentDisabled`).
  - "which it is after an open until the map first reports the view it shows (`getViewBox`'s doc)": true. Covered by `handleAdmitted` plus `showBox` through `onViewShown`, `onViewportChanged` and `onViewportWithinLastQuery`, and the doc of `PublishPanelProps.getViewBox` says the same.
  - "These words are the human's: the first two sentences of their answer at the sitting's row Y4 (block (iii), filed 2026-12-06)": true. I read the filed source's one `Y4: ` line, and the byte check's step 1 compares the bytes.
  - "approved with ADV-2026-12-06-14 item 4": true. The approved draft's item 4 names Y4.
  - "in place of their words of 2026-10-14 (the form's Amendment 4, item 3)": true as history, from main's Old comment.
  - "copied by script from the filed source that the form … names": true. `w-04-texts.mjs` cuts the New from the filed source into t-new.txt, and `w-05-change.mjs` writes it into the tree.
  - "the form's section 2.4, OPEN-1 (a)": I read it as the form's §2.2 does, as main's referent. That referent exists: `governance/forms/frontends/EXPORT-CURRENT-VIEW-AFTER-UNREPORTED-FIT-PREREGISTRATION.md` has "### 2.4 Words" and OPEN-1. This is a reading, not a finding. The line equals ADV-2026-12-14-14 item 5's fence; the ruling's only line with that prefix is inside that fence.
- **Row G1's New span** (`frontends/shell/MANUAL-WALKTHROUGH.md`):
  - "a reason paragraph below the two options": true. The `<p className="publish-scope-disabled-reason">` comes after both radio labels inside the fieldset.
  - "reads, verbatim, *"…"*": true. It is byte-equal to the source, by byte check step 5 and my own Grep of the source line.
  - "(`CURRENT_VIEW_DISABLED_REASON` in …PublishPanel.tsx, the human's words, given at the sitting's row Y4)": true.
  - The rest of the row is unchanged by H and stays true by item 1.
- No untrue clause.

**4. The byte check and the mutations' record.**
- **Byte check, `w-07-bytecheck2.mjs` and its log `w-07-bytecheck2.log`: all five steps pass.**
  - Step 1: one Y4 line; the cut ends at the second ". " with the full stop kept; 92 bytes, 88 code points; the only code points above U+007F are 2019 and 2019; no `"` and no `\`. A third sentence is excluded by the cut.
  - Step 2: the declaration occurs once, the next line matches `^  ("…");$`, and the JSON-parsed literal equals the New.
  - Step 3: each of the two test lines occurs once, ends in `.toBe("…");`, and equals the New.
  - Step 4: the line above the declaration equals the ruling's line.
  - Step 5: one `| G1 |` row; the form's span occurs in it once; `*"New"*` is present; neither Old phrase remains.
- **Why the first run, `w-06-bytecheck.log`, failed:**
  - `w-06-bytecheck.mjs` found row G1 with `l.startsWith("| G1")`, which also matches rows G11 to G19. That gives 10 rows (I confirmed by Grep: 10 lines start `| G1`, and 1 starts `| G1 |`).
  - Only "row G1 once" failed. Because `g1[0]` was still the true G1, the other step-5 checks passed.
  - `w-07` narrows the finder to `| G1 |`, and its other lines are identical.
- **Mutations** (`w-11-mut.mjs`, `w-11-mut.log`: each file restored with the same sha256 before and after):
  - **M-Y4-1** (each U+2019 becomes U+0027, only in the declaration's slice):
    - UPP1 fails at its `toBe` (PublishPanel.test.ts line 428).
    - RCV3 fails at its text assertion (App.selection.test.tsx line 784).
    - There are 2 failures of 89, so RCV2 stayed green.
  - **M-Y4-2** (`{currentDisabled && (` becomes `{true && (`):
    - UPP1 fails at `not.toContain("publish-scope-disabled-reason")` (line 430).
    - RCV3 fails at "no reason" (line 788).
    - RCV2 stayed green.
  - **M-Y4-3** (`showBox(bbox);` removed; the script matched exactly once, on the line followed by `// Debounced to settle`, which I read as the `onViewportChanged` callback in App.tsx):
    - RCV2 fails at "A has reported a box" (line 766).
    - The PublishPanel.test.ts file passed, so UPP1 stayed green.
    - App.selection.test.tsx's two failures are RB17 and RCV2, so RCV3 stayed green.
    - RB17's failure (line 710, `toContain(": 0")`) is recorded by name and assertion, as §4.4's second bullet requires.
- **Evidence limits:**
  - The logs do not carry the commit id. The attribution to H rests on the worker's report. The logs agree with H's tree: M-Y4-2's received markup shows the New.
  - I have no hash tool, so the reviewer can match the recorded sha256 of PublishPanel.tsx (e54ba99f…) and of App.tsx (0cd443bb…) to H's blobs.
  - No record calls a `verify-mutation` run an observation; the worker says none was run.

**5. Declared unchanged (§5): none changed.** round.diff touches only the constant's literal, its doc comment, two test literals and row G1's span. No other line of the four files changed. No line changed in:
- `currentViewOptionDisabled`, `resolvePublishScope`, `PublishControls`' logic, or any panel state;
- `handleAdmitted`, `showBox` or the three callbacks;
- `WorkingCanvas.tsx`;
- S-24 or its test;
- KNOWN-LIMITATIONS.md, the e2e suites or their README;
- any command, `capabilities/`, the kernel, the engine, the protocol, or any ADR.

**6. The suites and the e2e README: out of the piece.**
- Grep finds no `publish-scope-disabled-reason`, `CURRENT_VIEW_DISABLED_REASON`, or Old or New text under `frontends/shell/e2e/`.
- The README's Current-view paragraph (`export-view.mjs`: boxes, resize, the Zoom to layer record) states nothing about the reason's words or when the reason shows. No sentence is made untrue by H.

**7. Block-on-sight (§8): none seen.**
- Item 1: the form is on main at 79b17242, and main's commit 564fb0196 records the span check at that commit and the worker's dispatch after it. I took this from the commit summary given to me, not from a git read.

**8. Posture.**
- (a) docs/09 (capability grants, threats, sockets, predicate admission, telemetry): changes nothing.
- (b) how the data plane admits a consumer (ADR-019, ADR-020): changes nothing. No data-plane, origin or listener path is in the diff. I did not open ADR-019's file; I judged it by the diff's paths.
- (c) what the page is allowed to call: changes nothing. No `src-tauri` file and no file under `capabilities/` is in the diff.

**9. Findings.**
1. **Place:** the worker's report (`worker-report.md`, filed as `state/consults/gates/2026-12-14-strings-g-y4-current-view-reason-build-worker-report.md`), the "Step 4 byte check" paragraph.
   - **What is wrong:** it says "all 19 checks PASS". `w-07-bytecheck2.mjs` makes 18 `ok(` calls, and `w-07-bytecheck2.log` holds 18 PASS lines; the other two lines are information.
   - **Class:** Documentation (a record's miscount; the substance, every check passing, holds).
   - **Before the merge:** yes, where PR 416's body carries the count; it should read 18. I could not read the PR body. The filed report is not edited; a one-line note beside it is enough.
   - **Words only:** yes.

**Files read, with the part read**
- `D:/wt/gy4/governance/forms/frontends/G-Y4-CURRENT-VIEW-REASON-PREREGISTRATION.md`, whole.
- `D:/wt-data/gy4-g1-1214/ref/`: round.diff, numstat.txt, SIZES.txt and worker-report.md, all whole.
- `D:/wt-data/gy4-build-1214/w/`, whole:
  - w-07-bytecheck2.log and w-07-bytecheck2.mjs;
  - w-06-bytecheck.log and w-06-bytecheck.mjs;
  - w-11-mut.log and w-11-mut.mjs;
  - w-11-M-Y4-1.log, w-11-M-Y4-2.log and w-11-M-Y4-3.log;
  - w-04-texts.mjs and w-05-change.mjs.
- `D:/wt/gy4/frontends/shell/src/publish/PublishPanel.tsx`: lines 78–127 and 296–685, plus Grep.
- `D:/wt/gy4/frontends/shell/src/App.tsx`:
  - lines 1230–1259, 2495–2649 and 2718–2773;
  - Grep for `showBox`, `viewBox`, `handleAdmitted` and `resetFitForNewGeneration`.
- `D:/wt/gy4/frontends/shell/src/canvas/WorkingCanvas.tsx`: lines 1110–1139, 1425–1474, 1560–1679, 1790–1834 and 2115–2219, plus Grep.
- Grep only:
  - in `D:/wt/gy4/`: `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md` (the Y4 line), the ADV-2026-12-14-14 ruling file (structure and line 32), the approved draft ADV-2026-12-06-14 (items 4, 6 and 7), `governance/forms/frontends/EXPORT-CURRENT-VIEW-AFTER-UNREPORTED-FIT-PREREGISTRATION.md`, `frontends/shell/MANUAL-WALKTHROUGH.md` (the G1 row counts), `frontends/shell/e2e/` and its `README.md`, `docs/README.md`, the headings of `docs/09_Security_and_Privacy.md` and `docs/adr/ADR-020-data-plane-origin-admission-for-an-embedded-consumer.md`, the FeaturePanel files under `frontends/shell/src`, `kernel/src`, `protocol/skp/src/v0/handles.rs`, and the rust files of the tree;
  - `kernel/tests/session_end_event.rs` was not opened; one of its lines came back in a tree-wide Grep match.

**Paths needed and not given**
- ADR-019's file path. I did not look for it. It leaves ADR-019's text unread, and posture (b) for ADR-019 rests on the diff's paths.
- PR 416's body. It leaves unsaid whether the body carries "19 checks".

**Departures**
- No tool can recompute sha256 here (no Bash), so the restore hashes and the attribution of the mutation runs to H rest on the worker's record.
- The order of form, span check and build rests on main's commit summary as given to me, not on a git read.

REPORT PATH: state/consults/gates/2026-12-14-strings-g-y4-current-view-reason-build-architect.md

No call was refused.
