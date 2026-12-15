# G-Y4's twin on release/v0.2 (strings-g-y4-twin-on-release-v0-2): the reviewer's full build gate at 092dbd63: PASS WITH NOTES

*Filed by the custodian. The reviewer's report (Opus), one of the piece's two full build gates under the form (`governance/forms/frontends/G-Y4-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md`) and its Amendment 1 (ADV-2026-12-15-02, `state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-02-g-y4s-twin-eight-open-points-as-recommended-cut-now-from-072ca75f-the-second-to-merge-takes-release-in-first.md`), of the head 092dbd630d9ca2c01118a895490520986ce9a984 on draft PR 418 into release/v0.2, one commit on 072ca75f. By the facts script its first call was at 2026-12-15T03:03:55.703Z and its last at 2026-12-15T03:09:21.070Z, on claude-opus-5-5 alone, its calls Bash 34, Read 28, Grep 12, SubagentHandback 1. The 17 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; the script lists none that names it. Received before 2026-12-15T03:10:16Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (17625 bytes, sha256 eb98c18f7cb95f34092af6d4cd900a9b6b2a2621cc44743a543a5d2f754b9f65). Gate-log row 1132. Its departures are in its own words under its heading for them.*

---

G-Y4 TWIN BUILD AT 092dbd630d9ca2c01118a895490520986ce9a984, REVIEWER: PASS WITH NOTES; New byte-equal: 3 of 3 places; doc comment byte-equal: yes; row G1 one replacement: yes; clauses untrue: 0; D-1 holds; D-2 holds; 4 files, 10 lines; M-Y4-1 to M-Y4-3 as the form: yes; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 1, of which before the merge: 1 — cut/strings-g-y4-twin-on-release-v0-2 @ 092dbd630d9ca2c01118a895490520986ce9a984

Verdict by AUTONOMY §22's three verdicts: Correctness, no findings. Evidence, no findings. Documentation, 1 finding (finding 1), to fix before the merge. Nothing blocks.

Preflight (r-01-preflight.txt). `rev-parse HEAD` printed H. `ls-remote` printed H for refs/heads/cut/strings-g-y4-twin-on-release-v0-2. `status --porcelain` printed nothing. Every rc was 0.

All of my output is under D:/wt-data/twin-gy4-g1-1215/rv/.

## 1. The New, byte for byte
Script r-05-bytes.mjs, output r-05-bytes.out, rc 0, 0 failures. It reads the files at H through `git show`, not from the working tree.
- **Source.** source-block-iii.md has exactly one line that begins `Y4: ` and holds no CR bytes. Cut as G-Y4 §4.5 step 1 says, the New is 92 bytes and 88 code points. The only code points above U+007F are U+2019 and U+2019. It holds no `"`, no `\` and no third sentence. Its sha256 is 3d1e0d15…8d8e, the same as the worker's t-new.txt.
- **Form.** The New equals the twin form's §0.1 fence.
- **Constant.** `CURRENT_VIEW_DISABLED_REASON` in frontends/shell/src/publish/PublishPanel.tsx is declared once, in the two-line shape. Its literal parsed as JSON equals the New, and the New occurs once in the file.
- **Test literals.**
  - PublishPanel.test.ts: the UPP1 `toBe` anchor occurs once and its literal equals the New.
  - App.selection.test.tsx: the RCV3 `text(".publish-scope-disabled-reason")` anchor occurs once and its literal equals the New.
  - Each file holds the New exactly once and has no CR.
- **Doc comment.** The line above the declaration equals byte for byte the one line in ruling-14-14.md's item 5 fence (573 bytes, sha256 c5fdc519…7b52).
- **Row G1.** Row G1 at H holds §2.4's New span exactly once. Row G1 at B holds the Old span once. Row G1 at H equals row G1 at B with exactly that one replacement.

## 2. Each clause against the code at H
I read the code; I ran nothing.

**The New:**
- **"The map hasn’t drawn this file’s data yet": true.** `App.tsx` `handleAdmitted` sets `viewBox.set(null)`. Only `showBox` (in App.tsx's `drawnViews.map`, guarded on `admittedDatasetRef`) sets the box non-null. `WorkingCanvas.tsx` `pushBatch` and `pushTileBatch` run the one-shot auto-fit (`hasAutoFitRef`) only when `residentExtentRef` is non-null, so a batch with no geometry does not use it up. `fitToExtent(…, false)` calls `render()` and then `onViewShownRef.current`. The `PublishPanelProps.getViewBox` doc agrees (paraphrase: no data of this file is drawn while the box is null).
- **"yet": true.** D-1 holds (below).
- **"Pan or zoom the map": true.** `WorkingCanvas.tsx` sets `controller: true`. On every tick `onViewStateChange` calls `reportViewport`, which calls `onViewportChangedRef.current`. App.tsx's `onViewportChanged` then calls `showBox(bbox)`, with no debounce before it. `PublishPanel`'s `scope` starts as `"current"`, so Current view is then already checked.
- **"or choose Whole dataset": true.**
  - The `Whole dataset` radio in `PublishControls` has no `disabled` prop.
  - `resolvePublishScope("whole", …)` returns `{ kind: "whole-file" }` without reading the box.
  - The `publish-open` `disabled` expression is `busy || (scope === "current" && currentDisabled) || state.kind === "dialog"`, which is false with scope `"whole"` when the panel is neither busy nor in its dialog.

**D-1 holds in ordinary use.**
- An empty or null-geometry file, or a session that ends before the first draw, leaves the box null. "yet" stays literally true, and a pan still reaches `showBox` through the controller.
- The baseline arm's refusal of a first batch needs `setResidencyArm`, which App.tsx registers only on the instrumented-build path. `residency/residencyArm.ts` sets `DEFAULT_RESIDENCY_ARM` to `"candidate"`, and the comment in `pushTileBatch` records that the candidate arm never refuses a batch.

**D-2 holds.**
- App.tsx's `onZoomToLayer` calls `void canvasRef.current?.fitToBounds()`. `fitToBounds` returns false when `chooseFitTarget(fitAnchorRef.current)` is null; `canvas/extent.ts` `chooseFitTarget` returns its argument, and the anchor is null until a batch with geometry. Nothing moves.
- A zoom of the map itself (wheel, double-click or drag) still reaches `showBox`. Read as a zoom of the map, the clause stays true.

**D-3** also holds: `applyView` calls `fitToExtent(…, false, view)`, which reports through `onViewShown`.

**The doc comment (`PublishPanel.tsx`, the line above `CURRENT_VIEW_DISABLED_REASON`):**
- "shown while the view box is null": true. `PublishControls` uses `currentDisabled = currentViewOptionDisabled(currentViewAvailable)`, and `currentViewAvailable` is `getViewBox() !== null` read through `useSyncExternalStore`.
- "which it is after an open until the map first reports the view it shows (`getViewBox`'s doc)": true. This is `handleAdmitted` plus `showBox`, and the `getViewBox` doc says it (paraphrase).
- "the first two sentences of their answer at the sitting's row Y4 (block (iii), filed 2026-12-06)": true, by the byte check and the source's file name.
- "approved with ADV-2026-12-06-14 item 4": cannot say by my own read, because the approved draft is not among my files. Both forms record it as true.
- "in place of their words of 2026-10-14 (the form's Amendment 4, item 3)" and "the form's section 2.4, OPEN-1 (a)": true as history.
  - governance/forms/frontends/EXPORT-CURRENT-VIEW-AFTER-UNREPORTED-FIT-PREREGISTRATION.md exists at H.
  - Its §2.4 is "Words", whose [OPEN-1 (a)] bullet is the disabled reason.
  - Its Amendment 4 item 3 is the source comment's provenance as the human's, approved on 2026-10-14.
  - These words were kept from the Old.
- "copied by script from the filed source that the form of the strings piece G-Y4 names": true.
  - w-02-texts.mjs reads the source by `git show` at main 5993de7d.
  - w-04-change.mjs writes the constant, the literals and the span from t-new.txt.
  - G-Y4's form names that source.

**Row G1:**
- **The New span is true.**
  - The `<p className="publish-scope-disabled-reason">` comes after both radio labels, inside the fieldset.
  - The text quoted as "verbatim" equals the constant byte for byte.
  - The constant's name and path exist at H.
  - "the human's words, given at the sitting's row Y4" matches the filed source.
- **The rest of row G1 is true.**
  - "checked by default": `scope` starts as `"current"`.
  - "disabled only until the map draws the file's first data, or until a pan or zoom if one comes first": the auto-fit and `onViewStateChange`. `onResize`'s unreported branch needs `cameraRef` to be non-null, so it cannot come first.
  - "No filter-scope sentence appears yet": the filter sentence needs `filterActive`.
  - "no refusal/summary block is present": true.
  - The purpose line and the selection sentence that row G1 does not mention are open point 7, which was ruled no action.

Untrue clauses: none. Nothing goes to the advisor.

## 3. The Olds and the kept text
Script r-06-kept.mjs, output r-06-kept.out, rc 0, 0 failures.
- **At B.** The §0.1 Old is present once, with the G-Y4 §2.2 Old doc line directly above it. The UPP1 and RCV3 Old lines and the Old span are each present once.
- **At H.** None of the four files holds the Old text, "Not available yet", the Old doc line, the Old span or the third sentence.
- **Byte-equal at B and H:**
  - rows Y1, Y4 and N5;
  - the whole walkthrough apart from line 333 (row G1), which also covers the rest of row G1;
  - PublishDialog.tsx, src-tauri/src/publish.rs (S-24 `row_scope_sentence` with 8 occurrences, and its test fn present), App.tsx, canvas/WorkingCanvas.tsx, feature/FeaturePanel.tsx, styles.css and src-tauri/src/commands.rs;
  - the trees frontends/shell/e2e, frontends/shell/src-tauri/capabilities, kernel, engine, protocol and docs.
- **PublishPanel.tsx** differs only at lines 69 (the doc comment) and 71 (the literal).
- **KNOWN-LIMITATIONS.md** is at the root, not under frontends/shell. Its diff from B to H is empty (r-07).

## 4. The ceiling (§7)
r-07-ceiling-merge.txt, rc 0. `git diff --numstat B H` lists exactly the four files of §7: MANUAL-WALKTHROUGH.md 1/1, App.selection.test.tsx 1/1, PublishPanel.test.ts 1/1, PublishPanel.tsx 2/2. That is 10 lines against the ceiling of 40. `origin/release/v0.2...H` gives the same.

## 5. No merge of main
r-07. origin/release/v0.2 is 072ca75f; `merge-base origin/release/v0.2 H` is 072ca75f, which is B. `rev-list B..H` gives H alone. H has one parent (072ca75f), so it is not a merge commit.

## 6. Declared unchanged (§5)
None changed. This covers:
- `currentViewOptionDisabled`, `resolvePublishScope` and `PublishControls` apart from the constant (lines 69 and 71 only);
- `handleAdmitted`, `showBox` and the three callbacks (App.tsx byte-equal);
- WorkingCanvas.tsx, PublishDialog.tsx, and publish.rs with S-24 and its test;
- KNOWN-LIMITATIONS.md, the e2e suites and their README;
- commands.rs and capabilities/;
- the kernel, the engine, the protocol and docs (the ADRs).

## 7. Tests, mutations, byte check, verify, cites
Script r-14-step6.mjs, output r-14-step6.out, rc 0, 0 failures. Worker logs read in r-03-worker-scripts.txt, r-04-mutlogs.txt and r-08-logs.txt.

- **Test lines.** round.diff equals `git diff B H` byte for byte (11520 bytes). The only test lines changed are UPP1's `toBe` (PublishPanel.test.ts line 429, inside `it("a disabled Current view shows the reason, …(UPP1)"`) and RCV3's text assertion (App.selection.test.tsx line 772, inside the RCV3 `it`).
- **Mutations.** In w-10-mutations.mjs each anchor is applied once:
  - M-Y4-1 changes U+2019 to U+0027 in the literal line only;
  - M-Y4-2 replaces `{currentDisabled && (` once;
  - M-Y4-3 removes the `showBox(bbox);` that is followed by "// Debounced to settle". I confirmed at H that this is the `onViewportChanged` one, at App.tsx line 2434; the other is at line 2445.

  Each log has head H. Each vitest run's rc was 1 with "Tests 2 failed | 75 passed (77)" and no skipped count, so the stay-green tests passed. RCV2 and UPP1 are declared with plain `it(`.
  - **M-Y4-1.** UPP1 fails at its `toBe` (line 429) and RCV3 at its text `toBe` (line 772). RCV2 passes.
  - **M-Y4-2.** UPP1 fails at `not.toContain("publish-scope-disabled-reason")` (line 431) and RCV3 at "no reason" (line 776). RCV2 passes.
  - **M-Y4-3.** RCV2 fails at "A has reported a box" (line 755). PublishPanel.test.ts passes whole, and RCV3 passes.
  - **RB17.** Under M-Y4-3, RB17 fails at `toContain(": 0")` (line 699) after `onViewportChanged`. §4.3 foresees this, by name, as no falsification.
  - **Restore.** In each case the sha256 before and after are equal. They also equal the H blob hashes I computed: PublishPanel.tsx d58b1a4e…87a7 and App.tsx d490d41a…14a7.
- **Byte check (w-06-bytecheck.mjs and .log, exit 0, 0 FAIL).** It covers G-Y4 §4.5 steps 1 to 5 and the twin's step 6 (step 4 at main 5993de7d; step 6 against pr416-net.diff plus the one-replacement G1 test). It reads the working tree at 03:41, before the commit at 03:58:17 (+01:00), and the log carries no head. My own run at H (r-05 and r-14) passes every step, and PR 416's removed and added lines equal the twin's in the three code and test files. So the check is closed at H.
- **Checks of the change (w-07-checks.mjs and .log).** They cover the four files, 10 lines, no Old, no "Not available yet", no third sentence, and rows Y1, Y4 and N5 equal. That is adequate.
- **verify (w-08-verify.log).** rc=0, "Test Files  123 passed (123)", "Tests  1570 passed (1570)", and the node tests end with 0 fail. It ran at 03:58:08, before the commit, on the tree the commit took. CI at H is green as well.
- **Cites (w-11-cites.log).** It ran at 03:59, after the commit. Its last line ends "verify:cites PASS — every rooted (in-tree) path:line reference across 3901 file(s) resolves. (267 loose reference(s) advised above.)" and then rc=0. The one advisory hit in the walkthrough is at its line 898, which predates this piece.
- **verify-mutation.** No worker file and no line of the worker's report mentions `verify-mutation` (grep rc 1, in r-08). The mutations are real runs.

## 8. The suites and the e2e README
r-09-e2e.txt and r-10-readme.txt. The e2e tree is byte-equal at B and H. No suite holds the class, the constant, the Old or the New. `export-view.mjs` E-CV-OPEN asserts only `radio.disabled === false`. The README's export-view paragraphs quote no reason words, and no sentence in them is made untrue by H. Outside state/ and governance/, the New occurs only in the four files.

## 9. CI
r-11-ci.txt (rc 0) and r-12-ci-json.txt. PR 418 is a draft with head H and base release/v0.2. Every check is SUCCESS:
- DCO sign-off / every commit is signed off (pull_request);
- Exposure scan / no profile path in the range (pull_request);
- Ported notices / ported-notices (pull_request and push);
- Product CI — shell / typecheck · build · vitest · cargo test (pull_request and push);
- Product CI — shell / tauri build (NSIS, build-only, no signing) (pull_request and push).

`gh run list --commit H` shows every run completed with success at head H. None is running. The four expected workflows are all present. The only difference from the expected list is that Ported notices and Product CI also ran on push.

## 10. Block-on-sight (§8)
None seen. Item 1's order holds: the span check at the form's commit was generated at 02:38:50Z (span-check-output.txt), before the change script at 03:41:37 +01:00.

## 11. Posture (§9)
- (a) What docs/09 covers: changes nothing. No command, capability, approval or audit path is touched; commands.rs, capabilities/, publish.rs and PublishDialog.tsx are byte-equal.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. The kernel, engine and protocol trees are byte-equal, and only a display literal, a comment, two test literals and one walkthrough span change.
- (c) What the page is allowed to call: changes nothing. The commands (commands.rs) and capabilities/ are byte-equal.

## 12. Findings
1. **The byte-check pass count in the worker's report** (worker-report.md, the "Byte check (w-06-bytecheck.log)" bullet).
   - The report says "28 PASS lines", but the log holds 29 (`grep -c '^PASS'` in r-08; 0 FAIL).
   - Class: Documentation. Fix before the merge: yes. Words only: yes.
   - Fix: wherever the count is carried (PR body or closing amendment), write 29 or cite the log instead of a number. The filed report itself stays as it is, under the append-only rule.

Notes (not findings):
- PR 413 is still OPEN at head 44bbdd5c with base release/v0.2, and shares MANUAL-WALKTHROUGH.md and PublishPanel.test.ts with this piece (r-15). Amendment 1 item 4's procedure applies to whichever merges second: a worker merge of origin/release/v0.2, the custodian's script, a narrow read of the shared paths, and CI at the merged head.
- The commit has the `Signed-off-by` trailer added by git `-s`, which the DCO check requires, and a Co-Authored-By trailer.

## Scripts and outputs (all in D:/wt-data/twin-gy4-g1-1215/rv)
- r-01-preflight.txt
- r-02-refs.txt
- r-03-worker-scripts.txt
- r-04-mutlogs.txt
- r-05-bytes.mjs and .out
- r-06-kept.mjs and .out
- r-07-ceiling-merge.txt
- r-08-logs.txt
- r-09-e2e.txt
- r-10-readme.txt
- r-11-ci.txt
- r-12-ci-json.txt
- r-13-spancheck.txt
- r-14-step6.mjs and .out
- r-15-misc.txt
- r-16-amend4.txt

## Files read
- **ref folder:** twin-form.md, round.diff, worker-report.md, SIZES.txt, numstat.txt, source-block-iii.md (first 4000 bytes shown; scripts read it whole), ruling-14-14.md, gy4-form.md (lines 89 to 353), span-check-output.txt and pr416-net.diff (scripts and hunk headers).
- **ref folder, not read:** twin-architect-draft.md and ruling-15-02.md.
- **Worker folder:** w-02, w-04, w-06, w-07 and w-10 (.mjs and .log), w-08-verify.log (head, grep, tail), w-09-msg.txt, w-11-cites.log (head, tail, grep), w-11-M-Y4-1.log, w-12-M-Y4-2.log, w-13-M-Y4-3.log and m-04-hold.txt.
- **D:/wt/twin-gy4:**
  - PublishPanel.tsx: lines 55 to 104, 315 to 434 and 595 to 714, plus a grep;
  - App.tsx: lines 1165 to 1184 and 2355 to 2454, plus a grep;
  - canvas/WorkingCanvas.tsx: lines 1105 to 1129, 1420 to 1464, 1555 to 1669, 1760 to 1824 and 2110 to 2209, plus a grep;
  - canvas/extent.ts `chooseFitTarget`;
  - a grep for `DEFAULT_RESIDENCY_ARM` and `controller:` over src;
  - through `git show` at B and H: the four files, publish.rs, PublishDialog.tsx, App.tsx, WorkingCanvas.tsx, FeaturePanel.tsx, styles.css, commands.rs, KNOWN-LIMITATIONS.md, e2e/README.md lines 770 to 780, and the EXPORT-CURRENT-VIEW form (grep, and lines 541 to 560).

## Paths needed and not given
None.

## Departures from the brief
- The first line ends with `cut/strings-g-y4-twin-on-release-v0-2 @ <H>`, to meet Round 25 item 2's branch @ commit rule beside the brief's format.
- I ran read-only `gh pr view 418`, `gh pr view 413` and `gh run list --commit H` in addition to `gh pr checks 418`.
- r-02 also listed the worker's folder (ls), which the brief gave me to read.

REPORT PATH: state/consults/gates/2026-12-15-strings-g-y4-twin-on-release-v0-2-build-reviewer.md

No call was refused.
