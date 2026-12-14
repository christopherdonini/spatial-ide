# The filter-scope sentence (G-N1): the architect's refreshed draft at fe0a6eae

*Filed by the custodian. The report of the architect (Opus), the refresh of the G-N1 draft to today's rulings and to main at fe0a6eae, under ADV-2026-12-12-08 item 1; by the facts script its first call was at 2026-12-14T10:40:29.124Z and its last at 2026-12-14T10:46:54.113Z, on claude-opus-5-5 alone, its calls Read 42, Grep 70, SubagentHandback 1. Received before 2026-12-14T10:48:06Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (22483 bytes, sha256 674771aa8a676b67ef7dec7fc0f7d7e345491b054634b10e2a1909cb2efe772e). A draft, not a gate verdict. It goes to the advisor once before any form is committed (ADV-2026-12-12-08 item 1). The draft it refreshes is `state/drafts/2026-12-05-n1-filter-scope-sentence-with-known-limitations-item-8-full-form-architect-draft.md`; the span check it read is filed at `state/consults/2026-12-14-the-strings-pieces-g-st-and-g-n1-the-span-check-at-fe0a6eae-by-the-custodians-script.md`.*

---

G-N1 REFRESHED AT fe0a6eae: strings 1; untrue clauses 0; places on main 8; open points 3; full form: yes

Read at main @ fe0a6eaed773ffef6e9518b56fce515548b580b2, in the worktree D:/wt/read-gn1-1214, read only. I have no shell, so I could not confirm that HEAD myself. I computed no sha256. This is a draft for the advisor, not a gate verdict.

---

# Refreshed draft: G-N1, N1's filter-scope sentence with KNOWN-LIMITATIONS item 8 (full form)

## Section 0. The strings

There is one string, N1, held in two copies. The pin test in `PublishPanel.test.ts` keeps them equal: the describe block "FILTER_SCOPE_SENTENCE -- pinned against publish.rs's own copy".

**Old, copy 1 (host).** `frontends/shell/src-tauri/src/publish.rs`, the constant `FILTER_SCOPE_SENTENCE`. Verbatim, copied from main:
```
pub const FILTER_SCOPE_SENTENCE: &str =
    "[P6 placeholder] this bundle format cannot record a row predicate (ADR-017 \
     §8, bundle_version 1); publishing publishes the viewport extent, not your filter";
```

**Old, copy 2 (the panel's echo).** `frontends/shell/src/publish/types.ts`, the constant `FILTER_SCOPE_SENTENCE`. Verbatim, copied from main:
```
export const FILTER_SCOPE_SENTENCE =
  "[P6 placeholder] this bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1); publishing " +
  "publishes the viewport extent, not your filter";
```

**New.** Verbatim, copied from the first fence of item 2 (first bullet) of `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-for-the-humans-approval-on-all-the-strings-of-the-sitting-so-far-not-the-humans-words.md`. The human approved that draft in their message filed at `state/directives/2026-12-06-the-humans-message-adv-2026-12-06-32-14-and-11-approved-the-toolchain-stays-the-results-of-labs-10-and-11-as-leads-for-the-advisor.md` ("approved ADV-2026-12-06-14"):
```
This export uses the map extent, not your filter. It can include features your filter hides.
```
- It is the human's typed N1 (block (ii), `state/directives/2026-12-05-the-humans-answers-at-the-sitting-of-2026-12-05-block-ii.md`) without the word "current" (paraphrase).
- **Mark:** none. The human answered OPEN-5 with (a) (ADV-2026-12-12-08 item 2).
- **Bytes:** 92 by my count by hand; the filing script's count governs. All plain ASCII, whereas the Old holds "§" (U+00A7) in both copies.
- **Filing:** the filing script byte-copies the New into both literals, G8 and item 8. Nothing is typed by hand.
- **Rust literal:** one line, `    "<New>";`, comes to 99 columns, within rustfmt's 100. The New holds no `"` and no `\`, so the pin test's regex and `export-view.mjs`'s `readFilterScopeSentence` still capture it.

**KNOWN-LIMITATIONS item 8** goes in G-N1 because the human answered OPEN-3 with (a) (ADV-2026-12-12-08 item 2). Its words are a document text, not a string. Old and New are in section 3, and its New is open point 1.

## Section 1. N1 against the export as G3 built it

**Where N1 shows on main** (by symbol):
- **The host copy.** It is in `PublishSummary.filter_scope`, set by `PublishScope::filter_scope_sentence`: the `ViewportBbox` arm with `filter_active`. `compose_summary` carries it, and `PublishControls` draws it in `.publish-export-summary` below the row-scope line.
- **The page copy.** `PublishControls` shows it when `summary === null && filterActive && scope === "current"`. That is new since 2026-12-05: the echo now shows only while no summary is shown.
- `filterActive` is `activeFilter !== null` (`App.tsx`, the `PublishPanel` element).
- The approval dialog is gone. No hit for N1 is in any dialog file by the span check, and the picker's accept is the approval (`ShellPickerApproval`).

**The clauses.**
- **C1:** "This export uses the map extent, not your filter."
- **C2:** "It can include features your filter hides."

| Case | C1 | C2 |
|---|---|---|
| S1. Summary shown, Current view, filter on (host copy) | **True.** The button is enabled only while `answerIsCurrent(answer, currentKey)` holds, and `summaryInputsKey` includes the box from `getViewBox` (`viewBox.get`). `handleExportClick` sends `answer.inputs` with `summary_digest`. `export_with_progress` recomposes the summary (`compose_summary`) and compares digests; `digest_summary` covers `row_scope`, which carries the box. So the export uses the box the summary showed, which is the map's box at the click. `PublishScope::to_query` sets `filter: None`. | **True.** `filter: None` in both arms of `to_query`, so rows the filter hides inside the box are streamed. |
| S2. Page echo, Current view enabled, no summary yet (section just opened, or after a move until the debounced `askSummary` answers) | **True** of the export the next summary describes. The button is disabled (`summary === null`). | True. |
| S3. Page echo, Current view disabled (`getViewBox()` null) | **Cannot say.** No extent exists. This is the declared case: ADV-2026-12-05-55 item 2 (left as it is, declared with H6's record, on the sitting's queue). | True of the export once enabled. |
| S4. Page echo beside a refused summary (`shown.status === "refused"`) | True of the export as asked. None can run, because the button is disabled while `summary` is null. | True; nothing is exported. |
| S5. During a run (after the picker's accept) the map is moved | **True.** Nothing gates `askSummary` on `busy`, so the subscription re-asks, and a new summary for the new box shows with N1 while the run uses the old box. N1 claims no moment; "the map extent" holds for either box. See open point 2. | True. |
| S6. The filter is changed but stays active after the summary | True. The key holds only `filterActive`. The click is refused by `scopeRefusal` (S-22, from `checkStagedScope`), and nothing is exported. | True. |
| S7. The map has width or height 0 | **Cannot say.** The doc of `PublishPanelProps.getViewBox` says the box is then not an area the map shows. This is the declared gap of ADV-2026-12-05-55 item 3. | True. |
| S8. The dev seam `runExportWithDestination` sends the current inputs with a given digest | Dev-only (`import.meta.env.DEV`; `binding_publish_export_e2e_destination` is `#[cfg(debug_assertions)]`). Not ordinary use; named for the source comment. | n/a |

- **The picker window.** `binding_publish_export` calls `.set_parent(&window)`. Whether that holds the map still while the picker is open is platform behaviour, not shown by the code. Either way the export uses the summary's box, held by the digest, so C1 holds.
- **Untrue clauses: none.** No words are proposed for the human's sentence.

**G3's second sentence under Whole dataset** (S-26). Where it stands, by symbol:
- `WHOLE_FILE_FILTER_SENTENCE` in `publish.rs`, carried by the `WholeFile if filter_active` arm of `PublishScope::filter_scope_sentence` and drawn by the same `summary.filter_scope` line of `PublishControls`.
- Its test is `the_whole_dataset_scope_carries_the_whole_file_filter_sentence_only_with_a_filter_active`.
- `e2e/publish.mjs` FILTERED' reads it from `publish.rs` and asserts it.
- Walkthrough G8 quotes it, and KNOWN-LIMITATIONS item 8 describes it.

G-N1 changes none of these. Only item 8's word "also" next to it changes (open point 1), because after G-N1 the Current view sentence carries no mark.

## Section 2. The files G-N1 changes, and the places that stay

**Changes (8 places on main):**
1. `publish.rs`, the `FILTER_SCOPE_SENTENCE` literal: Old to New (section 0).
2. `publish.rs`, its doc comment. After the change it is untrue twice: it says "a P6 placeholder … every byte after it is unchanged", and it names the "approval payload", which G3 removed. Draft (not the human's wording; the worker applies it):
   ```
   /// The filter-scope sentence: the human's own words, block (ii) N1 of the sitting of 2026-12-05
   /// without the word "current" (ADV-2026-12-06-14 item 2, approved by the human), with no P6 mark
   /// (OPEN-5 (a)). It reaches the summary only under [`PublishScope::filter_scope_sentence`]'s
   /// condition: a filter active and the current view. `src/publish/types.ts` holds the panel's copy;
   /// the pin test in `PublishPanel.test.ts` keeps the two equal.
   ```
   Clause check: "only under … condition" is true by the `ViewportBbox if filter_active` arm. "Keeps the two equal" is true by the pin test.
3. `types.ts`, the `FILTER_SCOPE_SENTENCE` literal: Old to New.
4. `types.ts`, its doc comment. The first sentence (P6 placeholder, the mark, "every byte after it is unchanged") is replaced by the same provenance as item 2. The rest stays: the echo's condition, the Whole dataset clause and the pin test. Clause check: the echo condition matches `summary === null && filterActive && scope === "current"`.
5. `KNOWN-LIMITATIONS.md`, item 8's line (Old and New below).
6. `KNOWN-LIMITATIONS.md`, item 8's HTML comment: one sentence appended; the old pins are not edited.
7. `MANUAL-WALKTHROUGH.md` row G8: the span below.
8. `MANUAL-WALKTHROUGH.md` row G16: the span below. This place is new since 2026-12-05. It holds none of the old words, so the span check's phrases do not find it, but the New makes it untrue: it lists the Current view sentence among the *marked* strings for sight.

Plus one addition: a new unit test in `PublishPanel.test.ts`, "FILTER_SCOPE_SENTENCE is the human's block (ii) N1 words". It asserts that the constant equals the New, byte-copied by script; the precedent is `CURRENT_VIEW_DISABLED_REASON`. Its mutation (the Old restored in both copies) must be observed with the commit, not taken from a verify-mutation run. The advisor reads it in the filed draft (ADV-2026-12-05-55 item 8).

**Item 8, Old.** Verbatim, copied from main (the item's line; the correction line under it is unchanged):
```
8. **A filter is never part of what is published.** The bundle format cannot record a row filter, so the app does not send one. With a filter applied, **Export interactive map…** still exports the current view or the whole file, unfiltered. With **Current view** chosen, the Export section shows a sentence, marked **[P6 placeholder]**, saying that the bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1). With **Whole dataset** chosen and a filter applied, it shows another sentence, also marked **[P6 placeholder]**, saying that your filter is not applied to this export and that the rows it hides on the map are exported too; its row-scope line says the whole file, every row the dataset contains. Rows you filtered out of the map are in the bundle. A bundle that carries a filtered subset is `bundle_version` 2 and does not exist yet.
```

**Item 8, New.** A draft for the advisor (the advisor's words to rule; ADV-2026-12-05-55 item 8). The human's sentence inside it is byte-copied by the filing script. The only non-ASCII character is "…" (U+2026), as on main.
```
8. **A filter is never part of what is published.** The bundle format cannot record a row filter, so the app does not send one. With a filter applied, **Export interactive map…** still exports the current view or the whole file, unfiltered. With **Current view** chosen and a filter applied, the Export section shows the sentence *"This export uses the map extent, not your filter. It can include features your filter hides."* With **Whole dataset** chosen and a filter applied, it shows another sentence, marked **[P6 placeholder]**, saying that your filter is not applied to this export and that the rows it hides on the map are exported too; its row-scope line says the whole file, every row the dataset contains. Rows your filter hides are in the bundle when they fall in the chosen scope: under **Whole dataset**, every row; under **Current view**, the rows whose bounding box meets the map's extent when the export's summary was taken, which the summary's row-scope line gives. A bundle that carries a filtered subset is `bundle_version` 2 and does not exist yet.
```

Clause check of the New, by symbol:
- "does not send one" and "unfiltered": `to_query`, `filter: None` in both arms. True.
- "With Current view chosen and a filter applied … shows the sentence": the host arm and the page echo's condition. True. The page copy also shows with Current view disabled, which the words do not deny.
- "another sentence, marked": `WHOLE_FILE_FILTER_SENTENCE` carries the mark. True. The Old's "also marked" would be untrue after G-N1.
- "its row-scope line says the whole file …": `row_scope_sentence`, the `WholeFile` arm. True.
- "under Whole dataset, every row": `ViewportQuery::all()`. True. A refusal or a cancel writes no bundle at all.
- "under Current view, the rows whose bounding box meets the map's extent when the export's summary was taken": the time is from `row_scope_sentence` (S-24) and the digest held at `export_with_progress`. "Bounding box" rests on `build_operation`'s `covering-bbox-intersects` as read at 4c949646 on 2026-12-05; `kernel/` is not in this brief's list, so I did not re-read it at fe0a6eae.
- The Old's "Rows you filtered out of the map are in the bundle" is untrue under Current view for hidden rows outside the extent. That is a limit claim, so it goes to the advisor under open point 1.

**Item 8's comment, appended sentence** (draft): Revised <date> by <piece>: the Current view sentence is the human's own words, block (ii) N1 of the sitting of 2026-12-05 without the word "current" (ADV-2026-12-06-14 item 2, approved by the human), with no mark (OPEN-5 (a)); the item's changed words are the advisor's (ADV-2026-12-05-55 item 8), not the human's.

**G8, Old span.** Verbatim, copied from main:
```
a placeholder sentence beginning **"[P6 placeholder] "**, saying this bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1) (`publish.rs::FILTER_SCOPE_SENTENCE`).
```
**G8, New** (not the human's wording, except the quoted sentence, which the filing script copies):
```
the human's sentence *"This export uses the map extent, not your filter. It can include features your filter hides."* (`publish.rs::FILTER_SCOPE_SENTENCE`).
```

**G16, Old span.** Verbatim, copied from main:
```
the two filter sentences, one under Current view and one under Whole dataset (G8)
```
**G16, New** (not the human's wording):
```
the filter sentence under Whole dataset (G8; the one under Current view is the human's own words and carries no mark)
```

Both walkthrough rows are edited in place, and their result logs stay untouched.

**Unchanged places, each with its reason:**
- **Pin test, U12, and the panel test** "Current view shows the filter sentence with a filter on and not with it off, while no summary is shown": they refer to the constant by name.
- **The two host tests** `the_current_view_scope_carries_the_filter_scope_sentence_only_with_a_filter_active` and the whole-file test: by name.
- **Recorded observations, kept as history** (ADV-2026-12-05-55 item 5):
  - the RECORDED MUTATION comment over the current-view host test, which holds "[P6 placeholder] this bundle format ...";
  - `export-view.mjs` header lines E-CV EV2 and EV4, "Observed at 1b9f03c9… on 2026-12-10".
- **`export-view.mjs` EV4:** it compares with the literal it reads from `publish.rs`, so there is no literal to change.
- **`e2e/publish.mjs` and `selection.mjs`:** S-26 or null only.
- **`e2e/README.md`:** it holds no N1 words, so it is out of the piece, as ADV-2026-12-05-55 item 4 has it, if both gates agree.
- **`formatPublishRefusal.test.ts`'s plain-message test:** it holds a different refusal text ("refused: ADR-017 §8 -- bundle_version 1 cannot record a row predicate"), not N1.
- **`client.ts`, the `publish.rs` comment over `PREPARE_CANCEL_KEY_PREFIX`, and ADR-024's Decision:** they name the constant only. ADR-024 is not read here: the form's architect gate reads it and ADR-017 §8 (ADV-2026-12-05-55 item 6).
- **Walkthrough G1, G2, the Part G coverage table, and the Part G and H run records:** no N1 words. The run records are history.

**What changed on main since 2026-12-05:**
- G3 removed the dialog. N1 now shows in the Export section's summary.
- The echo shows only while no summary is shown.
- S-26 was added. The whole-file host test was renamed from `the_whole_dataset_scope_carries_no_filter_scope_sentence_with_or_without_a_filter`, and the panel test gained ", while no summary is shown".
- G3 rewrote item 8 and G8 (the advisor's words: ADV-2026-12-10-25 item 7; ADV-2026-12-11-10 items 2 and 3).
- G16 is new.
- The export-view Observed lines moved to 1b9f03c9.
- `publish.mjs` FILTERED' now asserts S-26.
- The doc comment of `publish.rs` `FILTER_SCOPE_SENTENCE` still says "approval payload".
- The 13-branch wait of 2026-12-05 is gone (ADV-2026-12-06-14 item 6).

**Size.** An estimate of insertions plus deletions:
- `publish.rs` about 17
- `types.ts` about 13
- `PublishPanel.test.ts` about 9
- `KNOWN-LIMITATIONS.md` 4
- `MANUAL-WALKTHROUGH.md` 4

That is about 47 lines over 5 files.

**Full form: yes.** ADV-2026-12-05-47 item 2 and ADV-2026-12-06-40 item 2 make it full. Main gives no reason against: after G3 the summary that carries N1 is what the picker's accept approves, and it tells the user which part of their data the export holds.

## Section 3. The twin (leads only, from the span check; I could not read release/v0.2's text)

The line numbers below are the span check's and are leads only.

- **`publish.rs`.** The old words are on 3 lines on v0.2 (79, 2195, 2214) against 2 on main: one more recorded line on v0.2. The symbol is named 5 times on v0.2 against 6 on main.
- **`types.ts`.** The old words are at 133–134 on v0.2 and the symbol at 35, 126 and 132. The layout differs from main's (102–103; 23, 96, 101); v0.2 may still carry the prompt types.
- **`e2e/publish.mjs`.** No mention on v0.2; main has one, in the S-26 reader's comment. v0.2's publish.mjs likely predates S-26.
- **`KNOWN-LIMITATIONS.md` item 8.** At 115 and 117 on v0.2, against 116 and 118 on main. Whether G3's item 8 revision is on v0.2 cannot be told from the span check.
- **Line numbers only differ:** `PublishPanel.tsx` (25 and 693, against 26 and 643), `PublishPanel.test.ts`, `client.ts` (79 against 86), and `export-view.mjs`'s FILTER_SCOPE_SENTENCE mentions (11, 54, 56, 57 against 11, 53, 55, 56).
- **Same line numbers on both:** export-view's Observed lines (25 and 27) and walkthrough G8 (340); their content on v0.2 is unread. Whether G16 exists on v0.2 is unknown, and the span check's phrases would not find it.
- **PR 373:** holds none of them.

## Section 4. The open points

1. **KNOWN-LIMITATIONS item 8's New words.**
   - Place: item 8's line.
   - Choices: (a) the draft in section 2; (b) only the Current view sentence swapped and "also" dropped, keeping "Rows you filtered out of the map are in the bundle."
   - Recommendation: (a). Under Current view, (b) keeps a limit claim that is untrue for hidden rows outside the extent.
   - This is the advisor's ruling (ADV-2026-12-05-55 item 8; held back by ADV-2026-12-05-57 item 1).
2. **The reason the human gave for the New.**
   - The reason, verbatim from ADV-2026-12-06-14 item 2: "The dialog's Row scope line says which extent it is."
   - Under G3 there is no dialog. In S5 (the map moved during a run), the summary then shown carries N1 and an S-24 row-scope line that names the next export's box, not the running one's. Both N1 clauses stay true.
   - Choices: (a) G-N1 goes in as approved, and the form records S5 with the S-24 line as a lead for the sitting's strings or G3's follow-up; (b) the case goes to the human before the form.
   - Recommendation: (a). No clause of the human's sentence is untrue, and the row-scope line is S-24, not G-N1's.
3. **Walkthrough M8 still describes the dialog.**
   - Place: row M8 says, verbatim, "the dialog says so (G8)" and "read the approval dialog in full (Part G's G3)". It holds no N1 words and was already untrue after G3.
   - Choices: (a) not G-N1's, by ADV-2026-12-06-14 item 6's scope; a lead for G3's Part M re-run; (b) G-N1 changes "the dialog says so (G8)" to "the summary says so (G8)" and leaves the rest.
   - Recommendation: (a).

**The 2026-12-05 draft's eight points, and what closed each:**
- OP-1: ADV-2026-12-05-57 item 1, then ADV-2026-12-06-14 item 2 (N1 without "current", approved). G3 also removed the dialog.
- OP-2: ADV-2026-12-05-55 item 2.
- OP-3: ADV-2026-12-05-55 item 3.
- OP-4: ADV-2026-12-05-55 item 4. Its wait was ended by ADV-2026-12-06-14 item 6, restated by ADV-2026-12-12-08 item 2.
- OP-5: ADV-2026-12-05-55 item 5.
- OP-6: ADV-2026-12-05-55 item 6. It is a duty of the form's architect gate, carried on the form.
- OP-7: ADV-2026-12-05-55 item 7.
- OP-8: ADV-2026-12-05-55 item 7; made moot by ADV-2026-12-06-14 item 6.

ADV-2026-12-12-08 itself closes OPEN-3 (item 8 in G-N1) and OPEN-5 (no mark).

---

**Files read:**
- The 2026-12-05 draft, whole.
- Rulings ADV-2026-12-12-08, ADV-2026-12-05-55, -57 and -47, and ADV-2026-12-06-40, whole.
- ADV-2026-12-12-07 item 7. See the departures for what else of that file I saw.
- The human's block (ii) answers and the human's 2026-12-06 message, whole.
- The ADV-2026-12-06-14 draft, whole.
- D:/wt-data/gn1-refresh-1214/ref/span-gst-gn1-1214.txt, whole.
- `publish.rs`: lines 1–680, the tests from `filter_scope_of` to the current-view test, the `PREPARE_CANCEL_KEY_PREFIX` doc, and searches.
- `types.ts` and `PublishPanel.tsx`, whole.
- `PublishPanel.test.ts`, `formatPublishRefusal.test.ts`, `client.ts`, `commands.rs` and `App.tsx`: searches.
- `export-view.mjs`: lines 1–70.
- `e2e/publish.mjs`, `selection.mjs` and `e2e/README.md`: searches.
- `KNOWN-LIMITATIONS.md`: items 7's tail to 9's head.
- `MANUAL-WALKTHROUGH.md`: Part G rows G1–G17, the H-run record lines, and searches (M8, line 418's row).

**Paths I needed and was not given:**
- `docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md` and ADR-017 §8 (the gate reads them).
- `kernel/src/publish/mod.rs` `build_operation`, to re-read item 8's bounding-box clause at fe0a6eae.
- The text of each place at release/v0.2 4c7f9dd5.

**Departures:**
- For ADV-2026-12-12-07 the brief allowed item 7 only. A search over the whole file for item heads showed me the first lines of items 1 to 6, 8 and 9. I used none of them.
- Two broad searches overflowed, and the harness saved their output to files under <profile>. I did not open those files.
- No Glob was run.

REPORT PATH: state/drafts/2026-12-14-the-filter-scope-sentence-g-n1-refreshed-architect-draft.md

No call was refused.
