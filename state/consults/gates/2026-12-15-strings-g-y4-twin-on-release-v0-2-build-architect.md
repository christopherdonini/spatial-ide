# G-Y4's twin on release/v0.2 (strings-g-y4-twin-on-release-v0-2): the architect's full build gate at 092dbd63: PASS WITH NOTES

*Filed by the custodian. The architect's report (Opus), one of the piece's two full build gates under the form (`governance/forms/frontends/G-Y4-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md`) and its Amendment 1 (ADV-2026-12-15-02, `state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-02-g-y4s-twin-eight-open-points-as-recommended-cut-now-from-072ca75f-the-second-to-merge-takes-release-in-first.md`), of the head 092dbd630d9ca2c01118a895490520986ce9a984 on draft PR 418 into release/v0.2, one commit on 072ca75f. By the facts script its first call was at 2026-12-15T03:03:55.698Z and its last at 2026-12-15T03:07:34.027Z, on claude-opus-5-5 alone, its calls Read 56, Grep 34, SubagentHandback 1; the script lists no call into the main checkout. Received before 2026-12-15T03:08:19Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (14553 bytes, sha256 d30856ddf4293f49cbb7069f85b6fcb9ccd4d1866f645a873d2ee3f110d3563f). Gate-log row 1131. Its departures are in its own words under its heading for them.*

---

G-Y4 TWIN BUILD AT 092dbd630d9ca2c01118a895490520986ce9a984, ARCHITECT: PASS WITH NOTES; clauses untrue: 0; D-1 holds; D-2 holds; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 2, of which before the merge: 2

Reviewed: cut/strings-g-y4-twin-on-release-v0-2 @ 092dbd630d9ca2c01118a895490520986ce9a984 (base release/v0.2 @ 072ca75f1bab3803836bd70606e070e129f25762). Under §22 of governance/AUTONOMY.md: Correctness closed, Evidence closed, Documentation has 2 findings that must be fixed before the merge. Nothing blocks.

## 1. The New at H, clause by clause (§2.1)

How the reason is shown on the branch, by my own read at H:
- `PublishControls` (PublishPanel.tsx) renders `<p className="publish-scope-disabled-reason">` inside the Row scope fieldset, after both radio labels, while `currentViewOptionDisabled(currentViewAvailable)` holds.
- `PublishPanel` derives `currentViewAvailable` as `getViewBox() !== null` through `useSyncExternalStore`, and its `scope` starts at `"current"`.
- In non-test `src`, the view box is written in two places only, both in App.tsx:
  - `handleAdmitted` sets it to null.
  - `showBox` sets it to a box, and only when `admitted.dataset === admittedDatasetRef.current`.
- `showBox` is reached from `onViewShown`, `onViewportChanged` and `onViewportWithinLastQuery`.
- The store is `createViewBoxStore` in feature/FeaturePanel.tsx.

The clauses:
- **"The map hasn’t drawn this file’s data yet": TRUE.**
  - In WorkingCanvas.tsx, `pushBatch` and `pushTileBatch` run the one-shot auto-fit (`hasAutoFitRef`) only when `residentExtentRef.current` is non-null. A batch with no features, or with only null geometry, does not use it up.
  - `fitToExtent(…, false)` calls `render()` and then `onViewShownRef.current?.(…)`. So the box becomes non-null in the same synchronous call that first draws the data.
  - No path renders this file's data while the box stays null. After a new open, the old canvas's calls are refused by `showBox`'s guard, and the sentence names "this file", which is the new one.
  - The doc of `PublishPanelProps.getViewBox` agrees (paraphrase): no data of this file is drawn while the box is null.
- **"yet": TRUE.** D-1 holds (below). A pan or zoom always ends the reason.
- **"Pan or zoom the map": TRUE.**
  - `controller: true` holds for every tool.
  - `onViewStateChange` calls `reportViewport(computeAuthoritativeViewportBbox(…))` on every tick. That reaches `onViewportChanged` and then `showBox(bbox)` in App.tsx, with no debounce before `showBox`.
  - Because `scope` starts at `"current"`, Current view is then already chosen.
- **"or choose Whole dataset": TRUE.**
  - The `Whole dataset` radio has no `disabled`.
  - `resolvePublishScope("whole", …)` returns `{ kind: "whole-file" }` without reading the box.
  - In the `publish-open` `disabled` expression, the term `scope === "current" && currentDisabled` then fails. The button is enabled unless the panel is busy or in its dialog.
  - The branch has no summary step, as §0.1 says.
- **D-1 holds in ordinary use on the branch.**
  - A file with no geometry batch, or a session that ends before the first draw: the box stays null, "yet" stays literally true, and a pan or zoom enables Current view.
  - The baseline arm is reached only through `setResidencyArm`. It is registered as an e2e hook inside the `isInstrumentedBuild()`-gated effect, and `DEFAULT_RESIDENCY_ARM` is `"candidate"` (residency/residencyArm.ts).
- **D-2 holds.**
  - `onZoomToLayer` calls `canvasRef.current?.fitToBounds()`. That returns false when `chooseFitTarget(fitAnchorRef.current)` is null, and nothing moves.
  - The sentence does not claim that Zoom to layer helps, and every pan or zoom gesture still works.
- **D-3** (not asked, checked anyway): `applyView` reports through `onViewShown` before any data, so no reason is shown.

**The doc comment (§2.2).** At H, the line above the declaration equals the fence of ADV-2026-12-14-14 item 5 in ruling-14-14.md. I compared them by eye, and byte-check step 4 compared them byte for byte. Its clauses:
- "shown while the view box is null": `PublishControls` over `getViewBox() !== null`. TRUE.
- "which it is after an open until the map first reports the view it shows (`getViewBox`'s doc)": `handleAdmitted` and `showBox`, and the branch's `getViewBox` doc says the same. TRUE.
- "the first two sentences of their answer at the sitting's row Y4 (block (iii), filed 2026-12-06)": source-block-iii.md, the line that begins `Y4: `, cut after its second sentence. TRUE, and byte-check step 1 confirms it.
- "approved with ADV-2026-12-06-14 item 4": as the form's Header states. TRUE, read through the form.
- "in place of their words of 2026-10-14 (the form's Amendment 4, item 3)": TRUE as history. The removed Old line gives the same cite. The referent form, governance/forms/frontends/EXPORT-CURRENT-VIEW-AFTER-UNREPORTED-FIT-PREREGISTRATION.md, exists on the branch and has its §2.4 and OPEN-1 (checked by Grep).
- "copied by script from the filed source that the form of the strings piece G-Y4 names": TRUE on the worker's record. The report says the source was read from main at 5993de7d by git show, and w-06 steps 1 to 3 pass. That source lives on main only. As the form's §2.2 says, that does not make the clause untrue.

**Row G1 (§2.4).**
- The New span at H equals the form's §2.4 New span, and the twin's line equals the base's line with exactly one replacement (w-06, step 6, last line).
- Inside the span, "reads, verbatim" quotes the constant at H and the human's first two sentences. They match: two U+2019, the same text.
- "a reason paragraph below the two options": TRUE, as described at the top of this item.
- "the human's words, given at the sitting's row Y4": TRUE.
- The rest of the row:
  - "Current view (checked by default)": TRUE (`scope` starts at `"current"`).
  - "With the file's data drawn on the map, Current view is enabled and no reason paragraph appears": TRUE.
  - "disabled only until the map draws the file's first data, or until a pan or zoom if one comes first": TRUE in ordinary use (`handleAdmitted`, the auto-fit, `onViewStateChange`).
  - "no refusal/summary block is present": TRUE at G1. There is no refusal state, and `publish-summary` renders only on success.
- The purpose line and the selection sentence that the row does not mention make nothing untrue. They are held as a lead (Amendment 1 item 8).

## 2. Declared unchanged (§5, §2.5)
None changed. round.diff touches four paths only. That leaves untouched PublishDialog.tsx, publish.rs with S-24 (`row_scope_sentence`) and its test (the_viewport_bbox_row_scope_sentence_is_the_humans_words_with_the_four_numbers, present on the branch), KNOWN-LIMITATIONS.md, frontends/shell/e2e (suites and README), App.tsx and canvas/WorkingCanvas.tsx. The walkthrough hunk changes only row G1's line, so rows Y1, Y4 and N5 are unchanged, and w-07 also passes them as equal at base and now.

## 3. The places
Every hunk is in one of §7's four files, at a place §2 changes:
- PublishPanel.tsx: the doc comment line and the literal line (§2.2).
- PublishPanel.test.ts: UPP1's `toBe` line (§2.3).
- App.selection.test.tsx: RCV3's text-assertion line (§2.3).
- MANUAL-WALKTHROUGH.md: row G1's line (§2.4).

§2.5's places are unchanged: rows Y4, Y1 and N5, Part G's OPEN row, the history line, KL item 42, styles.css, the RECORDED MUTATION comments, and S-24 with its test.

## 4. The suites and the e2e README
Both stay out of the piece. A Grep of frontends/shell/e2e at H finds no hit for the class, the constant, the Old, the New or "disabled reason". The README's export-view paragraph (E-CV-OPEN, E-CV, E-CV-RESIZE, EV5) quotes no reason words, and H makes none of its sentences untrue.

## 5. The byte check and the mutations' record
**Byte check.** w-06-bytecheck.log covers all six steps of §4.4, with "failures: 0":
- step 1: one Y4 line; 92 bytes and 88 code points; two U+2019 only; no `"`, `\` or third sentence;
- step 2: the declaration once, its next-line shape, the literal equal to the New;
- step 3: each test file has one line in the right shape, equal to the New;
- step 4: the fence is one line, and the doc line equals it;
- step 5: one row G1, the New span once, no Old words;
- step 6: removed and added lines match PR 416's in the three code and test files, and G1 is the base line with exactly one replacement.

My own comparison of round.diff with pr416-net.diff agrees: the removed and added lines are the same text, and only the line positions and outside context differ. Gaps in the record are findings 1 and 2.

**Mutations.** Each run's log has vitest rc 1, "Tests 2 failed | 75 passed (77)", the head 092dbd63…, and the file's sha256 equal before and after (w-10). In each, the failing tests are exactly those §4.3 names, and the stay-green tests pass:
- M-Y4-1: UPP1 fails at its `toBe` (received U+0027), and RCV3 fails at its text `toBe`. RCV2 passes.
- M-Y4-2: UPP1 fails at `not.toContain("publish-scope-disabled-reason")`, and RCV3 fails at "no reason". RCV2 passes.
- M-Y4-3: RCV2 fails at "A has reported a box". UPP1 passes (PublishPanel.test.ts is green), and RCV3 passes.
  - The removed `showBox(bbox);` is the one in `onViewportChanged`: the worker names the line followed by "// Debounced to settle", which is that callback at H.
  - RB17 also fails, at `expect(shown(".feature-outside-view")).toContain(": 0")` after `onViewportChanged` alone. §4.3's bullet foresees this, and it is not a falsification.

No record calls a `verify-mutation` run an observation; vitest was run directly. The test text is named with the build commit's id.

## 6. The release merge (Amendment 1 item 9)
- Nothing else of the piece is likely to differ from main. In PublishPanel.tsx, PublishPanel.test.ts and App.selection.test.tsx, the twin's added lines equal pr416-net.diff's added lines, so after the twin those lines are the same on both branches.
- Other differences around the piece already existed between the branches and are not the piece's:
  - the trailing context of the PublishPanel.tsx hunk: the branch's `resolvePublishScope` doc reads `binding_publish_prepare` expects, where main's reads that the summary and export commands expect;
  - UPP1's other assertions use `render(` on the branch and `renderControls(` on main;
  - RCV2's name;
  - line positions.
- Row G1's line differs outside the span, as declared. It will probably conflict at that merge, and its settlement is declared.
- PR 413 shares two of the paths. Amendment 1 item 4 governs that, and it is not a difference from main.
- I could not run a trial merge.

## 7. Block-on-sight (§8)
None seen.
- Item 1: the form is on main at 5993de7d, and span-check-output.txt was generated at that commit. I cannot read H's commit time, and nothing I read shows code before it.
- Items 2, 8, 9, 13 and 14: not met. The paths are the four files, and H is described as one commit on 072ca75f.
- Items 3 to 7 and 10 to 12: not met.

## 8. Posture (§9)
- (a) docs/09 (Security and Privacy): changes nothing. The piece touches one display literal, one comment, two test literals and one walkthrough span, and no command, capability, approval or audit path.
- (b) ADR-019 and ADR-020: changes nothing. No data-plane code is touched.
- (c) What the page is allowed to call: changes nothing. Neither commands.rs nor any file under capabilities/ is touched.

Also checked:
- ADR-006 class: no operation changes.
- docs/08: no perf claim.
- Scope: the change is within ADV-2026-12-06-14 item 7 (the strings go into v0.2, and nothing else changes).
- Cross-module seams: none crossed.

## 9. Findings
1. **worker-report.md, "Byte check" bullet.** It says "28 PASS lines". w-06-bytecheck.log has 29: line 1, then lines 3 to 30. Class: Documentation (a miscount in the record, like G-Y4's 19 against 18; it is not a claim about the product). Must be fixed before the merge: the PR body and the closing amendment give the right count, and the filed report is not edited. Words only.
2. **worker-report.md, step 6.** The form's §4.4 step 6 names PR 416's lines as `git diff d905f84b 9b111b28`. The report says the comparison was against pr416-net.diff and does not say what range that file was made from. My own comparison of the two diffs agrees, so the claim stands. Class: Documentation. Must be fixed before the merge: the PR body or the closing amendment names pr416-net.diff's range and commit ids. Words only.

No sentence of the human's is found untrue, so no replacement words are proposed. Nothing goes to the advisor under Amendment 1 item 11.

## Files read
- D:/wt-data/twin-gy4-g1-1215/ref/, all read whole: twin-form.md, round.diff, numstat.txt, worker-report.md, pr416-net.diff, source-block-iii.md, ruling-14-14.md, ruling-15-02.md, span-check-output.txt, SIZES.txt. Also gy4-form.md from its §2.1 to its end (Amendment 1).
- D:/wt-data/twin-gy4-build-1215/w/, read whole: w-06-bytecheck.log, w-07-checks.log, w-10-mutations.log, w-11-M-Y4-1.log, w-12-M-Y4-2.log, w-13-M-Y4-3.log.
- D:/wt/twin-gy4 at H:
  - PublishPanel.tsx, read whole.
  - App.tsx, by Grep, plus `handleAdmitted`, the `WorkingCanvas` element with `showBox` and its three callbacks, the `PublishPanel` element, and the `setResidencyArm` registration.
  - canvas/WorkingCanvas.tsx: `reportViewport`, `fitToExtent`, `pushBatch`'s auto-fit, `fitToBounds`, `applyView`, `resetFitForNewGeneration`, `pushTileBatch`'s auto-fit, `onResize` and `onViewStateChange`, plus a Grep for `controller:`.
  - feature/FeaturePanel.tsx: `createViewBoxStore`.
  - By Grep only: residencyArm.ts and limits.ts (`DEFAULT_RESIDENCY_ARM`); App.selection.test.tsx and PublishPanel.test.ts (test names); publish.rs (S-24 and its test); MANUAL-WALKTHROUGH.md (rows Y1, Y4, N5); the e2e folder and e2e/README.md; docs/09 and ADR-019/020 (titles only); EXPORT-CURRENT-VIEW-AFTER-UNREPORTED-FIT-PREREGISTRATION.md (its §2.4 and OPEN-1 headings).

## Paths needed and not given
None needed. Two things are left unsaid: H's commit time and the provenance of pr416-net.diff. Neither is a path I lack, and git is not in my tools.

## Departures
To find docs/09's and ADR-019/020's file names, I used Grep's glob filter inside D:/wt/twin-gy4/docs. That is a search within the worktree's files, not the Glob tool, but I name it in case it reads as a listing. No other departure.

REPORT PATH: state/consults/gates/2026-12-15-strings-g-y4-twin-on-release-v0-2-build-architect.md

No call was refused.
