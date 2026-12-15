G-AC10 SHELL BUILD AT 3aa61263de73e4f234ce77d5eaf34534cf14241b, ARCHITECT: PASS WITH NOTES; clauses untrue: 0; gaps reached untrue: 0; comments untrue: 0; section 2.5 sentences made untrue: 0; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 0, of which before the merge: 0

Branch and commit reviewed: cut/strings-g-ac10-shell-wordings-1-to-5-and-7-to-12 @ 3aa61263de73e4f234ce77d5eaf34534cf14241b (base 330e4fec179c872f1e9cf847801829e20ae16785). Gate classes (AUTONOMY §22): Correctness closed, Evidence closed (with notes N1 and N2 on checks that are not yet in evidence), Documentation: no finding.

## 1. Each clause of each New, against the code at H

I checked each literal by eye against block iii (`state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md`, the AC10 block), and the worker's byte check agrees (item 4). Every New lands byte for byte outside its slots. Every slot is filled by the expression §0.2 names.

- **1** (`NO_COLUMN_PROJECTED_TEXT`, `feature/FeatureTab.tsx`): **true.** `attributesSection` shows it only when the row is `null`. `readRow` (`attributes/values.ts`) returns `null` only when the block is `null`. `copyAttributes` (`canvas/decodeBatch.ts`) returns `null` only when the projection is `null`, and `projectionFor` (`attributes/projection.ts`) gives `null` only when no column is projectable. The `tileResidentSet.ts` rebuild keeps the block as it is.
- **2** (`NOT_HELD_TEXT`): **true, both sentences.** `readRow` gives `"not-held"` for a `"not-held"` block or for a block with `kept: "match"`. Only `withinAttributeCeiling` (`canvas/limits.ts`) makes either, and only past `RESIDENT_ATTRIBUTE_MAX_BYTES`. There is no other product assignment of `"not-held"`; I searched by Grep. The two U+2019 marks are present.
- **3a** ("Fields not shown in this view: {columns}."): **true.** `{columns}` is `summary.notProjected.join(", ")`. `projectionSummary` builds it from the columns that are not projectable, excluding the geometry and identity columns. Neither the Feature tab nor the Table (its columns come from the projection) shows those columns.
- **3b** ("Additional fields left out: {n}. The map can show up to 32 …"): **true.** `{n}` is `summary.leftOut`, which is the projectable columns minus the projected ones. "32" is rendered from `ATTRIBUTE_PROJECTION_MAX` (32, per open; it mirrors the engine's `MAX_PROJECTED_ATTRIBUTES`). PA-R1 pins the rendered "32".
- **3, the join:** **true.** `unprojectedLine` keeps the parts that apply, in order, joins them with one space and adds no mark. It returns `null` when neither part applies. Part (b) shows when it stands alone; the part-(b)-alone assertion proves it.
- **4** (`ATTRIBUTE_NULL_MARKER`): **true.** `displayValue` returns it only for the `null` kind. `readCell` gives that kind only for a null or undefined cell. The Feature tab and the Table's cells (`TableTab.tsx`, through `displayValue`) share it.
- **7** (the `aria-label` in `attributesSection`): **true.** It is the section's accessible name, "Attributes", with no mark.
- **8** (`UnexpectedProjectionError`): **true, every clause.**
  - It is thrown in `copyAttributes` when the parsed `attribute_columns` is not the expected list, or when the fields are not `["id", geometry, ...expected]`.
  - The slots are `declared ?? "(absent)"`, `JSON.stringify(fieldNames)` and `JSON.stringify(expected)`, in that order.
  - "The lists do not match" covers both conditions, and an unparseable list too.
  - "will not guess … from its position" is true: the batch is refused and never read by position.
- **9** (the column-type throw in `copyAttributes`): **true.** It is thrown when `isReadableAttributeType` is false. The slots are `JSON.stringify(field.name)` and `String(field.type)`. The Table decodes with the same `decodeBatch` (`tableSource.ts`, `add`), and the map's decoder does not support the type either.
- **10** (`readCell`'s throw): **true.** The readable set is the same one `isReadableAttributeType` gives. The slot is `String(type)`.
- **11** (`HOVER_SESSION_COVERAGE_LOST_TEXT`): **true, every clause.** Nothing in this chain is in round.diff; the 13 changed files contain none of it. I re-read the chain at H:
  - `sessionEndReasonOf` (`App.tsx`).
  - `isSessionEndedTerminal` and `isSessionEndedRefusal` (`streaming/liveTicketSet.ts`) admit only `engine.source_changed` and `engine.source_coverage_lost`.
  - `watch_thread` (`engine/src/watch.rs`) raises `CoverageLost` on a read error other than the disarm's abort, on a 0-byte completion, and on a failed re-issue, and returns after each. So "could no longer monitor" holds.
  - On the shipped arm (`DEFAULT_RESIDENCY_ARM` is "candidate"), `endCandidateSession` calls `clearAllTiles`. So "The map was cleared" holds.
  - The latch until a reopen gives "can no longer be identified" and "Reopen the dataset".
- **12** (`ENDED_BECAUSE["coverage-lost"]`): **true.** It is the same reason as 11. `noticeText`'s frame is unchanged.

Untrue clauses: none. Nothing goes to the advisor under invalidator 1.

## 2. The declared gaps D-1 to D-6

None of them reads as an untrue clause that ordinary use reaches.

- **D-1:** holds.
  - The engine's `admit_attribute_type` (`engine/src/attributes.rs`) emits only Utf8, Boolean, the eight integer types, Float32, Float64, and a dictionary as its value type. All of these are in the shell's readable set, so 9 is not reached.
  - `BatchEnvelope` (`engine/src/envelope.rs`) writes `attribute_columns` from the projected fields, so 8 is not reached in ordinary use.
  - The Table route is as stated: a throw inside `onBatch` becomes a `SinkPoisoned` terminal (`streaming/adapterWs.ts`), and `tableSource.ts` `terminal` turns that into a refusal.
- **D-2:** holds. `readRow` reads blocks made by `copyAttributes`, by `keepMatchColumn` (taken from such a block) or by the deduplication rebuild, and `copyAttributes` refuses the same types first.
- **D-3:** holds. It claims only that no walkthrough step provokes 11 or 12. Ordinary use on Windows can reach them, but they are true when shown (item 1). Off Windows, `PlatformWatch::arm` returns `ChecksOnly`.
- **D-4:** holds. `App.tsx` and `console/surfaceRegistry.ts` are not in round.diff, and `ATTRIBUTES_NOT_HELD_TEXT` keeps main's words and mark.
- **D-5:** holds. The diff does not touch `release/v0.2`.
- **D-6:** holds, as the reviewer's edge. It needs a full 64-slot queue at one instant (`SESSION_END_EVENT_QUEUE_BOUND` in `kernel/src/skp.rs`), which is not ordinary use. As Amendment 1 item 4 says, it has no source comment.

## 3. The comments, clause by clause, at H

Every whose-words clause carries exactly the ruling's item 20 text (ADV-2026-12-15-07 item 20, checked against the ruling file). Where a comment has another sentence, it is true against the code (Amendment 1 item 3).

- **The Feature tab's header line:** true. It is a paragraph of its own: a bare ` *` line before it and ` */` after it (Amendment 1 item 5). It names wordings 1, 2, 3 and 12, and does not name 7, as §2.2 requires. ADV-2026-12-06-14 item 4 (the advisor's draft, item 4) is the human's approval of their AC10 wordings. The paragraph before it ("Every string here still marked … the twelve unmarked under ADV-2026-12-06-10 item 1 …") stays true.
- **`values.ts`:** the marker's doc and the comment above `readCell`'s throw are true. `isReadableAttributeType`'s doc stays true.
- **`decodeBatch.ts`:** `UnexpectedProjectionError`'s doc is true. Its second sentence, "It states the shell's own fact only.", is true: the message reports the batch's lists, the shell's request and the shell's refusal, and no other module's consequence. The comment above the throw for 9 is true.
- **`HoverReadoutView.tsx`:** the doc above the texts is true. The branch comment is true: `HoverReadoutView.test.tsx` asserts that the refusal renders, that no id does ("renders the refusal …" and "no id in the readout"), that each reason has its own sentence, and that the coverage-lost sentence is verbatim (the reason test, its `toBe`).
- **§2.3, the test doc in `HoverReadoutView.test.tsx`:** true. Nothing in that block asserts the source-changed sentence verbatim (it checks `toContain("The source file changed")` only), and the reason test asserts New 11 verbatim.
- **The assertion messages changed to "verbatim":**
  - `FeatureTab.test.tsx` and `HoverReadoutView.test.tsx` use them with `toBe`: true.
  - `App.lateResult.test.tsx` uses "the notice verbatim" with `toContain(New 12)`. It checks the whole of wording 12 verbatim inside the notice; line 627 then ties the status bar to the notice. §2.3 prescribes the word, and the check is a verbatim one. I record this as note N2, not a finding.
- **The RECORDED MUTATION comments:** the history comments are not edited (`HoverReadoutView.test.tsx` SE-U2, `FeatureTab.test.tsx` SE-U3, `App.lateResult.test.tsx` SE-R1). The two new ones, M-9 in `decodeBatch.test.ts` and M-10 in `values.test.ts`, are true against w-12-M-9.log and w-12-M-10.log: the whole-message assertion fails and receives the Old's words.

Untrue comment clauses: none. No replacement words are needed.

## 4. The byte check and the mutations' record

**The byte check.**
- w-04b-bytecheck.mjs reads block iii's lines 58 to 80 by index. It runs three parts:
  - part 1: the six literals, compared exactly, and the 3/8/9/10 templates, with each slot expression replaced by its placeholder. A slot filled by any other expression would therefore fail.
  - part 2: the 16 test and e2e literals. For 8 the three rendered lists go into the slots; for 9 and 10, `"h"` and `Float16`.
  - part 3: no `[P6 placeholder]` in the ten places or on the e2e line.
- w-06-bytecheck.log ends "BYTE CHECK: ALL PASS" with every line OK.
- **Why w-05 stopped:** the first script's `lit()` requires its anchor exactly once. The anchor `expect(refusal, "the whole message, verbatim").toBe(` appears twice in `decodeBatch.test.ts` (PA-U3 and PA-U3b), so it threw. Every line before the stop read OK. The corrected script collects both matches with `matchAll` and asserts there are 2.
- From the diff I confirm (§8 item 6, second half) that no mark was removed outside the ten places. The byte check does not cover this.

**The mutations.**
- In w-12-mutations.mjs each row works like this: it reads HEAD (3aa61263…) and takes the sha256 of the file; it swaps the head line or lines for the base's Old lines (M-3 is the `&&` condition §4.3 gives); it runs vitest on the named files and writes the file back; then it takes the sha256 again.
- w-13-mutations.log and w-12-summary.txt show rc=1 and sha before = after, `restored=true`, for M-1, M-2, M-3, M-4, M-7, M-9, M-10, M-11 and M-12.
- From each w-12-M-*.log, each named test failed at its named assertion:
  - M-1: PA-R1 at the no-column `toBe`.
  - M-2: PA-R1 at the not-held `toBe`.
  - M-3: PA-R1 at "part (b) alone" (received null).
  - M-4: the TableTab NULL test at `cells()` `toEqual`.
  - M-7: PA-R1 at the aria-label `toBe`.
  - M-9: PA-U3b at "the whole message, verbatim".
  - M-10: "readRow refuses …" at "the whole message, verbatim".
  - M-11: the HoverReadoutView reason test at "the coverage-lost readout verbatim", and the FeatureTab notice test at "the coverage-lost last-click line verbatim".
  - M-12: the FeatureTab notice test at "the coverage-lost notice", and the App.lateResult coverage-lost test at "the notice verbatim".
- **Why M-8 did not run in the first pass:** its base prefix "`[P6 placeholder] batch schema names" matched two base lines, `UnexpectedEncodingError`'s and `UnexpectedProjectionError`'s. `findLines` threw before any write (the NOTE in w-12-summary.txt), and the file was restored unchanged.
- w-14-mutation-m8.mjs narrows the prefix to "… names attribute_columns" and swaps 2 lines. w-14-M-8.log shows PA-U3 failing at "the whole message, verbatim" (Received: the Old). w-14-summary.txt and w-15-m8.log show rc=1, the same sha before and after, `restored=true`, at head 3aa61263.
- No record calls a `verify-mutation` run an observation of a mutation.

## 5. The texts of §2.5

They are out of the piece: none of the three is in round.diff. No sentence is made untrue by H.
- **Walkthrough row AC2:** the marker, and a line naming `d32`. Still true.
- **Walkthrough row AC10:** it names the strings by subject and by constant. "its count of columns left out over the limit of 32" is true of part (b). The constant and symbol names are kept, and the coverage-lost cause is unchanged.
- **Walkthrough row AC12:** not touched; that is wording 5.
- **KNOWN-LIMITATIONS item 51:** "shows that its attributes are not held" paraphrases New 2's state, and the symbols its comment names still exist. Still true.
- **KNOWN-LIMITATIONS item 57:** unaffected.
- **The e2e README's `attributes.mjs` entry:** "a NULL `zone` shows the marker; the not-projected line names `d32`" is still true. `attributes.mjs` reads the marker through `NULL_MARKER` and `includes("d32")`.

Nothing goes to the advisor under invalidator 3.

## 6. Declared unchanged

None changed. In round.diff:
- Untouched: wordings 5 and 6 and their files (`App.tsx`, `console/surfaceRegistry.ts`); wordings 13 to 20; the kernel, the engine and the protocol; every ADR; `src-tauri` and the files under `capabilities/`; the walkthrough, KNOWN-LIMITATIONS and the e2e README.
- Not changed in logic: `sessionEndReasonOf`, `noticeText`'s frame, `sessionEndedText`, `isReadableAttributeType`, `copyAttributes`' checks, `readRow`, `projectionFor` and `projectionSummary`. In `unprojectedLine`, only the parts, the join and the dropped "column"/"columns" choice changed, as §0.2 gives.
- Wording 5's place is unchanged at H: `ATTRIBUTES_NOT_HELD_TEXT` in `App.tsx` keeps main's marked text.

## 7. The `float16` fixture kind

It changes what no other test builds: none.
- `attributeBatchIpc.ts` only widens one union member and adds one `case` to `vectorOf`; the other cases are byte-identical.
- The only users of `float16` are PA-U3b and "readRow refuses a value of a type it does not read, naming the type".
- The other users of `AttributeColumn` build only utf8, int64, float64 and bool: the `values.test.ts` `shown` helper and the `utf8Columns` and `mixedColumns` builders in `tableCeilingMeasurement.test.ts`.

## 8. Block-on-sight (§8)

None seen.
- Item 1: the span check at the form's commit is filed as `state/consults/2026-12-15-the-strings-piece-g-ac10-shell-the-span-check-at-the-forms-commit-861d8efe-by-the-custodians-script.md`, and Amendment 1 names the reviewer's form gate. I did not open either.
- Items 2 to 12: as items 1 and 3 to 6 above.

## 9. Posture (§9)

- (a) What docs/09 covers (`docs/09_Security_and_Privacy.md`): **changes nothing.** The piece changes only display and error text and tests. It adds no input, file, network, logging or permission path, and the error texts carry the same names, lists and types as before.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing.** `decodeBatch`'s checks, the sink, the streaming files and the protocol are untouched.
- (c) What the page is allowed to call: **changes nothing.** No Tauri command, no `src-tauri` file and no file under `capabilities/` is in round.diff.

## 10. Findings

None. Notes (neither is a finding, and neither blocks):
- **N1, Evidence still outstanding before the merge request:** two of the form's own §9 checks are not yet in evidence: the e2e suite run once at H (§4.5; the worker did not run it, by its brief) and CI's shell run. The numstat is 114 lines over 13 files, within §7's 140/14 (the reviewer checks the ceiling). The worker's verify log w-09-verify.log shows 141 files and 1767 tests passed, rc=0.
- **N2:** the label "the notice verbatim" in `App.lateResult.test.tsx` (item 3) sits on a `toContain` of the whole of New 12. §2.3 prescribes it, and it is not untrue.

## Files read, with the part read
- D:/wt-data/gac10s-g1-1215/ref/: round.diff (whole), numstat.txt (whole), worker-report.md (whole), SIZES.txt (whole).
- D:/wt-data/gac10s-build-1215/w/:
  - read whole: w-04b-bytecheck.mjs, w-05-bytecheck.log, w-06-bytecheck.log, w-12-mutations.mjs, w-13-mutations.log, w-12-summary.txt, w-12-M-1.log, w-14-mutation-m8.mjs, w-14-M-8.log, w-15-m8.log, w-14-summary.txt.
  - read in part: w-12-M-4.log (lines 40 to 71).
  - searched by Grep only: w-12-M-2, -3, -7, -9, -10, -11 and -12 logs, and w-09-verify.log.
- D:/wt/gac10s, read whole:
  - the form (G-AC10-SHELL-WORDINGS-1-TO-4-AND-7-TO-12-PREREGISTRATION.md);
  - `frontends/shell/src/feature/FeatureTab.tsx`, `attributes/values.ts`, `canvas/decodeBatch.ts`, `attributes/projection.ts`, `testUtils/attributeBatchIpc.ts`.
- D:/wt/gac10s, read in part:
  - block iii (lines 54 to 81);
  - `canvas/HoverReadoutView.tsx` (lines 1 to 100); `canvas/HoverReadoutView.test.tsx` (lines 100 to 199); `feature/FeatureTab.test.tsx` (lines 205 to 263); `App.lateResult.test.tsx` (lines 598 to 629); `App.tsx` (lines 1645 to 1684);
  - `table/tableSource.ts` (lines 180 to 292); `table/tableCeilingMeasurement.test.ts` (lines 43 to 62); `canvas/tileResidentSet.ts` (lines 225 to 268); `streaming/liveTicketSet.ts` (lines 40 to 89); `streaming/adapterWs.ts` (lines 95 to 154);
  - `engine/src/attributes.rs` (lines 70 to 114); `engine/src/envelope.rs` (lines 225 to 254); `engine/src/watch.rs` (lines 318 to 402);
  - `frontends/shell/MANUAL-WALKTHROUGH.md` (lines 2030 to 2049); `frontends/shell/e2e/README.md` (lines 808 and 906 to 909); `KNOWN-LIMITATIONS.md` (lines 477 to 504).
- D:/wt/gac10s, searched by Grep only: the ruling ADV-2026-12-15-07 (item 20); the advisor draft ADV-2026-12-06-14 (items 4 and 6); `docs/09` (title); `e2e/attributes.mjs`; `kernel/src/skp.rs` and `kernel/tests/session_end_event.rs` (the queue bound); `limits.ts`, `WorkingCanvas.tsx`, `TableTab.tsx`, `TableTab.test.tsx`, `tableScope.ts` and other shell sources, for the symbols named above.

## Paths I needed and was not given
None. I did not read w-04-bytecheck.mjs, the first byte-check script; w-05's stack trace names it, and the reason for the stop can be read from w-05 alone.

## Departures from this brief
- I found `KNOWN-LIMITATIONS.md` and the span-check file at the form's commit by Grep with a filename glob inside D:/wt/gac10s, not from a given path. Both are within "the files of D:/wt/gac10s". No Glob was run.
- I did not check the sizes or sha256 values in SIZES.txt, and I ran no git command. The worker's claims of an empty porcelain and of the file shas at H are its own; the restore check inside its scripts is consistent with them.

REPORT PATH: state/consults/gates/2026-12-15-strings-g-ac10-shell-wordings-1-to-5-and-7-to-12-build-architect.md

No call was refused.
