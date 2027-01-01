VERDICT: PASS WITH NOTES - the export panel's row count, form gate, architect: the count comes from the shell; a case in which the folder holds another number: one beyond 2.3, a file swapped in while the export reads and put back after; the ended session no number, with the line's height kept; a string of the human's changes no; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read: the form, questions and ruling whole; code at 44bd6892 (ED's head); records at d6e50785. Nothing was run.

**THE FOURTEEN ANSWERS**

1. **The way.** The shell passes it; right.
   - The owner is the engine. `describe_dataset` (kernel/src/skp.rs) and the ceiling check in `preflight_pinless_parts` both read `identity().verified_rows()`, set once at the open and never changed. For one handle the two places cannot disagree.
   - `PublishPanel` takes handle and count from one `admitted` object and is keyed by the dataset. The shell repeats a kernel fact and works nothing out (docs/02).
   - What could go wrong is a changed file, and there the export refuses whoever says the number.
   - A number from the host would cost a field on `PublishSummary`, a decision on the digest and changed fixtures. It would protect nothing more, as it is constant for the handle. The digest leaves out the outcome sentence too.

2. **Honesty.** "Rows to export" claims no more than the count of the file as opened.
   - I followed `ViewportQuery::all`, `build_sql`, `produce` and `run_inner`. A whole-file statement has no condition and no limit. The two places that skip a row run only for the unplaced-rows read. Every other unreadable row ends the stream with an error.
   - One case is missing. Another file takes the original's place during the read, and the original is put back, size and time the same, before the later checks. `post_check_source` and `verify_by_heuristic` then see nothing (F3).
   - All three leftovers need either limitation 19's blind spot or timing inside one request. None is owed a new limitation or a word in the line; the source comment is enough.

3. **The name of the choice.** The reason is sound: the radio buttons in `PublishControls` are never disabled by a running export. The line is as clear as the summary above it, which also follows the radio buttons and not the run. "With Whole dataset" reads as a condition, which is right.

4. **The summary's words.** True in each row of 2.2 that shows a summary.
   - Refused rows show no summary, so no sentence.
   - Empty extent: no rows, so nothing false is said. Today's "one or more" is false there.
   - The sentence is drawn in one place only. The row-scope line is the first line of the same block, and the "Row scope" choice stands above that. Both name the same scope in one render; a map move withdraws the whole block.

5. **The number's form.** No grouping. `DescribeSummary` and Rows print it plain; `formatBytesHashed` is the only number formatter found in the shell.

6. **The ended session.** No number, but keep the height.
   - The movement is real. The Inspector has its own grid area, so the attention strip does not move it. Nothing in the export panel reads the session's end today. As drafted, this piece would alone move the button, and during a run also Cancel export, without a press.
   - The harm is small: the first Export click after the end is refused by `checkStagedExportScope`. A Cancel under the pointer would stop a run.
   - The height can be kept without a new string: the same paragraph stays, with `visibility: hidden` and no reference from the button. A reserved one-line height is not exact, because the line can wrap. See F2.

7. **The screen reader's reference.** Yes, only while the line is visible. The reference must go when the line is hidden, because a description can be taken from a hidden element.

8. **Whose words.** No string of the human's changes. S-11 is the advisor's by ADV-2026-12-06-43 item 4. The human's Y4 sentence can stand on screen with N-1, and both use "Whole dataset" in one sense. The human's filter sentence belongs to Current view, where N-1 never stands. "None found" is enough here, since those labels are untouched and keep their meaning.

9. **The three rules.** The first is met by this panel for both choices. It asks for the number when that is known. Whole dataset: records and number. Current view: the records are named and the number is not known, so nothing is owed; counting an area would be a new operation. The second and third are met.

10. **The second node.** Apart is right: another lane, a dependency of its own, other texts.

11. **Tests.**
   - A1 proves the seam from App to panel, through the real App and panel and a typed `describe`. It does not prove kernel to shell, as the SKP client is mocked. COUNT proves that, in the app.
   - Held by no test: S-11 word for word (F4), an absent prop (F1), and D3, which the picture shows.
   - R2 is in the right place, since `to_query` is private to the host. R3 is in the right place and is a guard only: `publish_prepared` already promises it.

12. **What becomes untrue.** Section 8 lacks two places (F6). I found no ADR, limitation or owner's-index line that becomes untrue. ADR-017's condition 1 holds.

13. **Ceiling, stops, block-on-sight.** All can be met. Ten files are allowed and ten are named, so an eleventh is a stop; F6 stays inside them. One block-on-sight line changes with F2. None is missing.

14. **Posture.**
   (a) docs/09: changes nothing. A number already on screen is shown a second time.
   (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. No consumer, ticket or stream is added.
   (c) What the page may call: changes nothing. No command or permission is added.

**FINDINGS** (none blocks; all before the form is committed)

**F1, Correctness.** The prop is optional, so it can be absent. D2 and P4 speak of null alone; code that asks only for null would print the word "undefined".
- OLD: `shown and the value is not null`
  NEW: `shown and the value is a string, neither null nor absent`
- OLD: `Value null: no line`
  NEW: `Value null, and the prop left out: no line in either`

**F2, Architecture.** The height at the session's end (answer 6). Described change, if the advisor takes it:
- D1: two props. `wholeRowCount` is always the count; `sessionEnded` is `sessionEnded !== null`, as `TableTab` already gets it.
- D2: with the session ended the same paragraph stays, with an inline `visibility: hidden`, and the button loses its reference.
- A2: the session ends; the paragraph is still there and hidden, the button has no reference, the summary stays. M7 stays.
- 2.8: the exception at its end goes. The line then makes no move of its own.
- Sections 5 and 11: "after the session has ended" becomes "visible, or referred to, after the session has ended".

**F3, Correctness.** The missing case of 2.3. Evidence: `run_inner`, `stream_inner`, `post_check_source`, `ContentPin::verify_by_heuristic`.
- OLD: `The last two are named in the comment beside the new line. Neither is claimed away.`
  NEW: `A third needs timing inside one export: another file stands in the original's place while the export reads, and the original is put back, with its size and time, before the later checks. These three are named in the comment beside the new line. None is claimed away.`

**F4, Evidence.** The host's test compares the sentence with its own constant, and the page's fixture is a copy tied to nothing. A slip in the ruled words would pass every test.
- OLD: `S-11 does not contain "selected"; its present assertions hold`
  NEW: `S-11 equals the ruled sentence, written out whole in the test; its present assertions hold`

**F5, Documentation, wording alone.** Two sentences say slightly too much. A hidden staging folder can remain beside the destination (limitation 30; `StagingNotRemoved`). And `PublishControls` shows Rows only for `success`, not for `succeeded-unaudited`.
- OLD: `leaves nothing at the destination.`
  NEW: `leaves nothing at the destination. A hidden staging folder beside it can remain after a forced end or a failed removal (limitation 30).`
- OLD: `After the export, Rows gives the real number.`
  NEW: `After an export whose outcome record was written, Rows gives the real number.`
- With it, R3. OLD: `its whole export is an error and no folder exists`
  NEW: `its whole export is an error, and neither a folder nor a staging folder beside it exists`

**F6, Documentation.** Section 8 lacks two places that list the steps of `publish.mjs` and would lack COUNT. Described change: one row more for each, the worker's words.
- MANUAL-WALKTHROUGH, Part G's coverage: the sentence naming APPROVED', TAKEN', CHANGED' and FILTERED', and the table after it.
- The opening comment of `e2e/publish.mjs`, which names the same four.

**Views on A to E, for the advisor:** A as drafted. B as drafted. C no grouping. D no number, height kept (F2). E yes, while visible.

**WHAT I DID NOT ESTABLISH**
- Whether a file with one missing geometry opens and is counted. R3 shows it, and its red at the base is a stop.
- Whether Windows lets a file be swapped while the engine reads it. F3 holds either way, as a named possibility.
- Whether another section above Export changes its height when a session ends.
- Whether ED changed the host, the kernel or the engine. I had no tool to compare two trees.
- The reviewer's reading of 2026-12-30 (F7, F8) was read only through ADV-2026-12-31-07 and the reviewer's two texts.
- No hash was computed. That each OLD phrase stands once rests on my reading of the form, not on a count.
- No place beyond the named ones was needed.

REPORT PATH: state/consults/gates/2027-01-01-the-export-panel-and-the-known-row-count-form-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
