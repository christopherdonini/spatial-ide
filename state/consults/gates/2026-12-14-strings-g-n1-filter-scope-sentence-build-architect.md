# G-N1, the filter-scope sentence: the architect's build gate at fee4d2f9

*Filed by the custodian. The report of the architect's build gate of G-N1, attempt 2 (its form gate was attempt 1), at the build head fee4d2f9, draft PR 411 (node:strings-g-n1-filter-scope-sentence@build-gate-architect). By the facts script its first call was at 2026-12-14T14:05:52.645Z and its last at 2026-12-14T14:09:48.555Z, on claude-opus-5-5 alone, its calls Read 40, Grep 48, SubagentHandback 1; none into the main checkout. Received before 2026-12-14T14:10:37Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (13892 bytes, sha256 18c474b77df65d0ef469baea2b8e500ed36589566391e41a70e4151175157388). Nothing is changed.*

*Gate-log row 1116 (state/gate-log.json).*

---

G-N1 BUILD AT fee4d2f965f60de6d0af23ed742aba251125a125, ARCHITECT: PASS WITH NOTES; clauses untrue: 0; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 1, of which before the merge: 1
Reviewed: cut/strings-g-n1-filter-scope-sentence @ fee4d2f965f60de6d0af23ed742aba251125a125 (base e5d7d14f, tests b59884d1). The cites below are read at that commit.

Under §22 the verdict is Correctness closed and Evidence open on one scheduled check (finding 1). There are no Documentation findings in this piece.

## 1. N1, clause by clause, at H (cases as in §2.1)

Both copies hold N1 byte for byte with no mark: `publish.rs::FILTER_SCOPE_SENTENCE` and `types.ts::FILTER_SCOPE_SENTENCE`. They equal the fence in item 2 of the approved draft ADV-2026-12-06-14. Below, C1 is "This export uses the map extent, not your filter." and C2 is "It can include features your filter hides." The code under both clauses is unchanged by round.diff: the only Rust and TS changes are the two literals and their doc comments.

- **S1 (host copy, summary shown, Current view, filter on).**
  - C1: true. `PublishScope::to_query` builds the `ViewportBbox` arm with `filter: None`. The click sends `answer.inputs` and `summary_digest` (`handleExportClick`, gated by `answerIsCurrent`; the key comes from `summaryInputsKey`, which includes the box). `export_with_progress` composes the summary again. `digest_summary` covers `row_scope`, which carries the box. So the export uses the box the summary showed, and no filter.
  - C2: true. `filter: None`, and `Dataset::build_sql` selects by covering bbox only, so hidden rows inside the box are streamed.
- **S2 (page echo, no summary yet).** C1 true of the export the next summary describes. The button is disabled (`summary === null` in `PublishControls`). C2 true.
- **S3 (Current view disabled).** C1 cannot say, because no extent exists. This is declared gap D-1 (ADV-2026-12-05-55 item 2). C2 true of the export once Current view is enabled.
- **S4 (echo beside a refused summary).** C1 true of the export as asked. None can run: the button is disabled. C2 true, since nothing is exported.
- **S5 (map moved during a run).** C1 and C2 true. The next extent shown in the summary is declared gap D-3, on node `export-summary-during-a-run-names-the-next-extent`.
- **S6 (filter changed, still active).** C1 and C2 true. `scopeRefusal` refuses the click (S-22), so nothing is exported.
- **S7 (map width or height 0).** C1 not judged; declared gap D-2, per the doc of `PublishPanelProps.getViewBox`. C2 true.
- **S8 (debug seam).** Debug builds only: `import.meta.env.DEV`, and `binding_publish_export_e2e_destination` is behind `#[cfg(debug_assertions)]`. Not ordinary use (D-4).

The engine read under C1 and C2: `engine/src/stream.rs::Dataset::build_sql` uses closed comparisons `xmin <= ? AND xmax >= ? AND ymin <= ? AND ymax >= ?` on the covering columns. This is consistent with ADR-017 §8 (covering-bbox-intersects, not geometric intersection).

No clause is untrue, so invalidator 3 is not met. I propose no words for N1.

## 2. The other News, clause by clause, at H

**KNOWN-LIMITATIONS item 8 New.** It is byte-equal to the form's §2.3 New, and the rows sentence equals line 29 of ADV-2026-12-14-01, by grep.
- "cannot record a row filter, so the app does not send one": true. ADR-017 §8 defines two filter shapes, and `to_query` has `filter: None` in both arms.
- "still exports the current view or the whole file, unfiltered": true, by `to_query`.
- "With Current view chosen and a filter applied, the Export section shows the sentence *N1*": true. The host arm is `filter_scope_sentence`'s `ViewportBbox` arm when `filter_active`. The echo condition is `summary === null && filterActive && scope === "current"`. So the sentence shows in every state, summary or not.
- "With Whole dataset chosen and a filter applied, it shows another sentence, marked [P6 placeholder] …": true. `WHOLE_FILE_FILTER_SENTENCE` carries the mark and shows whenever a summary is shown. See lead (iii) for the refused-summary state.
- "its row-scope line says the whole file, every row the dataset contains": true, by the `WholeFile` arm of `row_scope_sentence`.
- "Rows your filter hides are in the bundle when they fall in the chosen scope: under Whole dataset, all of them": true. `ViewportQuery::all()` is used with no filter.
- "under Current view, those whose bounding box meets the extent given in the summary's row-scope line": true. S-24 prints the box's four numbers, and the export's box is held to the summary's by `digest_summary` over `row_scope`. The "meets" rests on the closed covering-bbox comparisons in `build_sql`, which is Amendment 1's ground.
- "bundle_version 2 … does not exist yet": true.

**Item 8's appended comment sentence (Amendment 1).** It is byte-equal to the Amendment 1 fence and to ADV-2026-12-14-04 line 44, with `<date>` 2026-12-14 and `<piece>` strings-g-n1-filter-scope-sentence. It is appended after "publish.rs." and before " -->".
- "the Current view sentence is the human's own words … without the word "current" (ADV-2026-12-06-14 item 2, approved by the human)": true, by the approved draft's item 2.
- "with no mark (OPEN-5 (a))": true, by ADV-2026-12-12-08 item 2 (its line 21).
- "the item's changed words are the advisor's (ADV-2026-12-05-55 item 8; the rows sentence, ADV-2026-12-14-01 item 2), not the human's": true. Item 8 of ADV-2026-12-05-55 says that item 8's words are the advisor's to rule.

**G8 New span.** It is byte-equal to ADV-2026-12-14-01 line 42.
- "the summary carries a filter sentence below its row-scope sentence": true. In `PublishControls`, `.publish-row-scope` is rendered before `summary.filter_scope`.
- The quoted N1 equals the literal.
- "(`publish.rs::FILTER_SCOPE_SENTENCE`; your own words, with no mark)": true.

**G16 New span.** It is byte-equal to ADV-2026-12-14-01 line 48. "the filter sentence under Whole dataset (G8 …)" is true: S-26 is marked. "the one under Current view is your own words and carries no mark" is true.

**publish.rs doc comment.** It matches the form's §2.2 New.
- The provenance clauses are true, as for item 8's comment.
- "It reaches the summary only under [`PublishScope::filter_scope_sentence`]'s condition: a filter active and the current view": true. `compose_summary` sets `filter_scope` from that function, and only its `ViewportBbox` arm with `filter_active` returns this constant.
- "the pin test in `PublishPanel.test.ts` keeps the two equal": true. It is the pin test's `expect(collapsed).toBe(FILTER_SCOPE_SENTENCE)`.

**types.ts doc comment.** Its first sentence matches the form's §2.2 New, and its provenance clauses are true as above. The kept condition matches the echo condition in `PublishControls`. The kept Whole dataset clause matches `filter_scope_sentence` and the echo condition.

**ADR-024 note (Amendment 2).** The italic line matches ADV-2026-12-14-04 line 20. The Note line, with `<date>` set to 2026-12-14, matches the ruling's line 22 by a full-line anchored grep in both files (1 hit each).
- "`FILTER_SCOPE_SENTENCE` no longer holds the text it held when this ADR was filed": true. It now holds N1.
- "so "discharged verbatim" in the Decision no longer describes it": true.
- "with a filter active under Current view, the export's summary says in words that the filter is not what is exported": true, by C1 and the host arm.
- "this ADR stays Proposed": true, since the Status line is unchanged.

No untrue clause outside N1.

## 3. ADR-024

- The note is at the end of the file. The hunk is pure addition after the last line of the 2026-12-12 note, numstat for the file is 6/0, and nothing above the new heading changed.
- The Decision (its `binding_publish_prepare` bullet: "the filter-scope sentence in words (never silently dropped … discharged verbatim as `FILTER_SCOPE_SENTENCE`)") holds true against N1 with the note read beside it.
  - The requirement still holds: a sentence is shown in words, under Current view as N1 and under Whole dataset as S-26.
  - The note corrects "verbatim".
- ADR-017 §8 is consistent with N1 and with item 8's "bounding box meets".
- Invalidator 2 is answered as Amendment 2 states. ADR-024 is Proposed and not architect-blockable.

## 4. Declared unchanged (§5)

None changed. round.diff touches no line of `to_query`, `filter_scope_sentence`, `row_scope_sentence`, `digest_summary` or `compose_summary`. It touches no line of the echo condition, `summaryInputsKey`, any panel state, `WHOLE_FILE_FILTER_SENTENCE`, S-24, any Tauri command, `capabilities/`, the kernel, the engine or the protocol. The only ADR touched is ADR-024, by Amendment 2.

## 5. The e2e README (§2.7, invalidator 5)

- It is out of the piece: it is not in round.diff, and numstat lists 6 files.
- No sentence of it is made untrue by H.
  - The export-view entry says that each prompt's sentence "is matched whole against the human's wording". For N1 that is now true.
  - `export-view.mjs::readFilterScopeSentence` uses the same regex as the pin test and captures the new one-line literal, since N1 has no `"` and no `\`.
- See lead (i). Invalidator 5 is not met.

## 6. Block-on-sight (§8)

None seen. On item 1: the form is on main (cafa0e65) and the span check at cafa0e65 is filed (the custodian's span-check file at that commit, under `state/consults`; it reports invalidator 4 not met and no open pull request). The form gate is filed (90bc2276), and Amendments 1 and 2 are at B (e5d7d14f). T and H follow B.

## 7. Posture (§9)

- (a) What docs/09 covers: **changes nothing**. Grants, the approval, the class-3 declaration and the audit are untouched. The only Rust change is a string literal and its doc comment.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing**. No engine, protocol or stream code is in the diff.
- (c) What the page is allowed to call (the app's commands and the files under `capabilities/`): **changes nothing**. No command and no capabilities file is in the diff.

## 8. Findings

1. **The `export-view.mjs` series has not been observed at H.**
   - Place: form §4.4, §5 Predicted, §9 Checks. The worker report lists no `npm run e2e:export-view` run, and I was given no CI result for the branch.
   - Class: Evidence, a scheduled check owed and not a defect of the build. The predictions "E-CV passes at EV4" and "CI's shell run green" are not yet observed.
   - Must be fixed before the merge: yes. The tester's run at H and CI's shell run must be green.
   - Words only: no.

**Leads, not findings of this piece.** Each lies outside the form's bounds (§2.7; §8 items 2 and 6) and is not made untrue by H. They are for the docs lane.
- (i) The e2e README's export-view entry: "matched whole against the human's wording" was and still is untrue for the row-scope sentence S-24, which is the advisor's and marked. §2.7 names this a docs-lane lead.
- (ii) The doc of `publish.rs::PublishScope::filter_scope_sentence` opens "The payload's `filter_scope`". G3 removed the approval payload; the field is now `PublishSummary.filter_scope`. This is a name only, and §2.5 lists it as staying.
- (iii) Item 8's Whole dataset clause holds whenever a summary is shown. With a refused summary under Whole dataset, no filter sentence shows, and no export can run. The same was true of the Old.

I need no wording block, and there is no red-line text.

## Files read, with the part read

- D:/wt-data/gn1-g1-1214/ref/: round.diff, tests.diff, numstat.txt, SIZES.txt and worker-report.md, all whole.
- D:/wt/gn1/governance/forms/frontends/G-N1-FILTER-SCOPE-SENTENCE-PREREGISTRATION.md, whole.
- D:/wt/gn1/frontends/shell/src-tauri/src/publish.rs: lines 50 to 549, and 2370 to 2419 (host tests); plus a grep for the named symbols.
- D:/wt/gn1/frontends/shell/src/publish/PublishPanel.tsx: lines 270 to 689; plus a grep.
- D:/wt/gn1/frontends/shell/src/publish/types.ts: lines 88 to 102.
- D:/wt/gn1/frontends/shell/src/publish/PublishPanel.test.ts: lines 205 to 229.
- D:/wt/gn1/engine/src/stream.rs: lines 1600 to 1639; plus a grep for `build_sql` and the comparisons.
- D:/wt/gn1/docs/adr/ADR-024-…: lines 1 to 97, and 300 to 337.
- D:/wt/gn1/docs/adr/ADR-017-…: lines 340 to 399; plus a grep for "filter".
- D:/wt/gn1/docs/09_Security_and_Privacy.md: grep only.
- D:/wt/gn1/frontends/shell/e2e/README.md: lines 744 to 773; plus a grep.
- D:/wt/gn1/frontends/shell/e2e/export-view.mjs: grep only (lines 11 and 53 to 56).
- D:/wt/gn1/frontends/shell/MANUAL-WALKTHROUGH.md: greps only (row heads and the filter-sentence lines).
- D:/wt/gn1/state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-…: lines 1 to 40.
- D:/wt/gn1/state/directives: ADV-2026-12-05-55 (grep of its items), ADV-2026-12-12-08 (grep for OPEN-3 and OPEN-5), ADV-2026-12-14-01 (grep of the three fences), and ADV-2026-12-14-04 (grep of the fences, with a full-line anchored match).
- D:/wt/gn1/state/consults/2026-12-14-g-n1-the-filter-scope-sentence-the-span-check-at-the-forms-commit-cafa0e65-by-the-custodians-script.md, whole.
- A repository-wide grep in D:/wt/gn1 for "row predicate", with state/ excluded.

## Paths needed and not given

- The worker's logs under D:/wt-data/gn1-1214/w/ are off limits. The red-first, green, verify, cargo and M-N1 results are the worker's claims, and I did not check them.
- The branch's CI results were not given. Finding 1 stays open on both.

## Departures from the brief

- The span-check file at cafa0e65 was not named in the brief. I located it with a Grep for "cafa0e65" inside D:/wt/gn1/state/consults, which is a search in files of D:/wt/gn1 and not a listing.
- The second line of this report names the branch and commit, as Round 25 item 2 asks.

REPORT PATH: state/consults/gates/2026-12-14-strings-g-n1-filter-scope-sentence-build-architect.md

No call was refused.
