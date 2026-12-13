*The architect's full form draft for N1, the filter scope sentence, with KNOWN-LIMITATIONS item 8. Its dispatch is noted at 2026-12-05T21:07:56Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-05T21:17:01Z (date -u, the hold note), with the harness's two-space indent removed (29656 bytes, sha256 7afdd91b2ac27e173d09d67dea1ad864332bac57336aeef336540db0628a1661); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-05T21:07:49.134Z to 2026-12-05T21:15:33.279Z, the model claude-opus-5-5 only (99 records); tool_use items Glob 10, Read 66, Grep 52 as the script counts them over the records (the completion notice figure was not recorded in the hold note, so the counts stand as the script gives them); no call named the main checkout. No call refused. It is a draft for the advisor, not a gate verdict.*

---

P1 FORM: SHOWN IN the Export section (Current view chosen, a filter on, with the option enabled or disabled) and the approval dialog (a Current-view attempt prepared with a filter on); UNTRUE CLAUSES clause 1's word "current", in the dialog, after the map moves between the click on Export interactive map… and Publish (found by reading the code; whether ordinary use reaches it rests on one fact I did not read, OP-1); WAITS ON 13 BRANCHES (11 if the e2e README is not in the piece, OP-4); OPEN POINTS OP-1, OP-2, OP-3, OP-4, OP-5, OP-6, OP-7, OP-8

Read at main @ 4c949646 in the read checkout D:/wt/read-1205m. I have no shell, so I could not confirm that HEAD. No sha256 below is computed by me.

---

# Preregistration draft: P1, N1's filter-scope sentence with KNOWN-LIMITATIONS item 8 (full form)

## Header
- **Title.** The filter-scope sentence in the human's own words (block (ii) N1), with KNOWN-LIMITATIONS item 8 in the same piece.
- **Form file (placeholder).** `<governance/forms/frontends/SITTING-WORDING-P1-FILTER-SCOPE-SENTENCE-PREREGISTRATION.md>`
- **Authority.**
  - PLAN node `sitting-wording-n1-to-n7`.
  - The human's block (ii) answers, at `<filed path of the human's block (ii) message>`.
  - ADV-2026-12-05-45, items 3 and 4.
  - ADV-2026-12-05-47, items 2, 6 and 7 (item 2 replaces item 4 of -45 for N1).
  - Each of these is cited at its filed path on main, never at the ref folder. The ref folder is untracked, so the form cannot cite it as Authority.
- **Drafted by.** The architect, on the custodian's brief, read-only.
  - Inputs: the ref folder; main @ 4c949646.
  - The 2026-11-03 draft (N1, Piece A, OPEN-2, OPEN-3, OPEN-5, "What I could not settle"). It was read at ab9b52ab. It is an input only, and its class was replaced by -47 item 1.
- **Committed before any code.** Not before the human's answers and both rulings are filed on main, and not while the human sits (-47 item 8).
- **Append-only once committed.** An amendment made after any outcome has been seen says so in its first line.

## §0. Disclosure
- **The sitting script.** -45 names "the sitting script of 2026-11-21". No file of that name is on main. I read `state/drafts/sitting-script-2026-11-24.md`, whose title calls it a draft of 2026-11-21, at its section "Block (ii). N1 to N8, the wording answers, with OPEN-3 and OPEN-5" (OP-7).
- **The 2026-11-03 draft is out of date** (paraphrase):
  - It found a third copy of the sentence in `e2e/publish.mjs` and said the sentence showed under either scope. Neither holds at main.
  - The publish.mjs copy is gone.
  - Since the node `publish-filter-sentence-under-whole-dataset`, the sentence shows only for Current view with a filter on.
- **Lead ADV-2026-12-05-52** (S2, sent to a probe) is treated as a hypothesis only (§2.3).
- No test was run and nothing was measured.

## §1. What this may and may not claim
- **May claim:** that both copies of `FILTER_SCOPE_SENTENCE` render the human's words byte for byte, with no P6 mark (OPEN-5 (a)), and that item 8 and walkthrough row G8 describe them.
- **Changes no behaviour:**
  - No condition for showing the sentence changes.
  - No query changes.
  - No field of the prompt changes.
  - No command and no capability changes.
- No performance figure, no docs/08 row and no ADR-018 vocabulary.
- **Wording.**
  - The New is the human's.
  - Item 8's new words are the advisor's (-45 item 3; -47 item 2).
  - G8's words and both doc comments are not the human's wording.
- **ADRs.** Cited: ADR-017 §8, ADR-024 and ADR-006 (class 3). None is amended.

## §2. The change

### 2.1 The sentence

There are two copies, kept equal by the pin test in `PublishPanel.test.ts` ("matches frontends/shell/src-tauri/src/publish.rs::FILTER_SCOPE_SENTENCE exactly, Rust line-continuation collapsed").

**Copy 1 (host).** `frontends/shell/src-tauri/src/publish.rs`, constant `FILTER_SCOPE_SENTENCE`. Old, verbatim, byte-copied from main:
```
pub const FILTER_SCOPE_SENTENCE: &str =
    "[P6 placeholder] this bundle format cannot record a row predicate (ADR-017 \
     §8, bundle_version 1); publishing publishes the viewport extent, not your filter";
```

**Copy 2 (the panel's echo).** `frontends/shell/src/publish/types.ts`, constant `FILTER_SCOPE_SENTENCE`. Old, verbatim, byte-copied from main:
```
export const FILTER_SCOPE_SENTENCE =
  "[P6 placeholder] this bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1); publishing " +
  "publishes the viewport extent, not your filter";
```

**As it renders.** Verbatim from the sitting script's N1 bullet, which gives it "copied; one space at the join":
```
[P6 placeholder] this bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1); publishing publishes the viewport extent, not your filter
```
Not plain ASCII in the Old: "§" (U+00A7), in both copies.

**New.** Verbatim, byte-copied from N1's line of `human-block-ii-answers-2026-12-05.md`:
```
This export uses the current map extent, not your filter. It can include features your filter hides.
```
- **Where it sits in N1's line.**
  - It begins at the "T" that follows the lead-in `my words: ` and its trailing space.
  - It ends at the full stop after "hides", just before the closing double quote.
  - Neither the opening `N1: "`, nor the lead-in `my words: `, nor the closing quotation mark is part of it.
- **Bytes.** By my count by hand (the filing script's count governs):
  - The New is bytes 16 to 115 of the file, 100 bytes.
  - The file is LF-terminated, and its 225-byte size in SIZES.txt agrees with an all-ASCII, LF reading.
  - Every character of the New is plain ASCII. It has no "§" and no mark.
- **Mark.** None (OPEN-5 (a); -45 item 3).
- **Filing.** The custodian's filing script byte-copies the New from the filed message into both copies, G8 and item 8 (-45 item 4, last bullet). No hand-typed copy.
- **The Rust literal.**
  - Either one line, or a `\` continuation with the space kept before the backslash. A Rust continuation drops the next line's leading whitespace, and the pin test and `export-view.mjs`'s `readFilterScopeSentence` collapse it the same way.
  - The New holds no `"` and no `\`, so both regexes still capture it.

### 2.2 Clause check, case by case

**Where it shows** (by symbol):
- The panel shows its copy when `filterActive && scope === "current"` (`PublishControls`), only while the Export disclosure is expanded.
  - There is no term for `currentDisabled`, so it shows with Current view disabled too.
  - It shows in every panel state: idle, preparing, dialog, refused, cancelled and succeeded.
- The dialog shows `prompt.filter_scope` when it is non-null (`PublishDialog`, block `publish-dialog-filter-scope`).
  - The host sets it by `PublishScope::filter_scope_sentence`: `ViewportBbox` with `filter_active`.
  - `filterActive` is App's `activeFilter !== null`.
- **Not shown:**
  - Whole dataset, with or without a filter (U12; `the_whole_dataset_scope_carries_no_filter_scope_sentence_with_or_without_a_filter`).
  - Current view without a filter (`the_current_view_scope_carries_the_filter_scope_sentence_only_with_a_filter_active`).
  - A collapsed disclosure.

The two clauses: **C1** "This export uses the current map extent, not your filter." **C2** "It can include features your filter hides."

| Case | C1 | C2 |
|---|---|---|
| S1. Panel: Current view enabled, filter on | **True.** `runPrepare` reads `getViewBox()` at the click (`resolvePublishScope`). `to_query` sends that box and `filter: None`. | **True.** `filter: None` in both arms of `PublishScope::to_query`, so rows the filter hides inside the box are streamed. |
| S2. Panel: Current view disabled (no view box), filter on | **Cannot say.** The sentence shows; `PublishControls` has no `currentDisabled` term. No extent exists (`getViewBox()` null) and the button is disabled. The walkthrough's Part H record, H6, shows the old sentence was read as the blocker in this state (OP-2). | True as a statement about the export once enabled. |
| S3. Dialog: Current-view attempt, filter on, map unmoved | **True.** The pending attempt's `query` is the box at the click. `build_operation` records `covering-bbox-intersects` with it. | **True** (as S1). |
| S4. Dialog as S3, the map panned or zoomed after the click | **Untrue in "current"** (found by reading the code). `checkScope` compares view id, resource, generation, filter and selection, not the box (`checkStagedExportScope`). The execute uses the box at the click, which the Row scope line gives. The dialog is inline, not an overlay (`.publish-dialog` comment in styles.css). I did not read the canvas's input path while the dialog shows (OP-1). | True. |
| S5. Dialog as S3, the radio moved to Whole dataset afterwards | **True.** The attempt's query is fixed at prepare (`PendingAttempt.query`). The panel copy hides; the dialog copy stays and is true of the attempt. | True. |
| S6. Dialog as S3, the filter cleared or changed afterwards | True of the attempt as prepared. Publish is then refused by `scopeChangedOutcome` ("the filter changed"), and nothing is written. | True of the attempt; no rows are written. |
| S7. Map of width or height 0 at the click | **Cannot say.** `getViewBox`'s doc says the box is then not an area the map shows. Whether ordinary use reaches it is unread (OP-3). | True. |

- **No clause is reworded.** S4 goes to the advisor unreworded. S2 and S7 are "cannot say" (-45 item 4; -47 item 2).
- **Leaving rows out beyond the filter** (by symbol). Yes, a Current-view export can leave out rows the filter keeps, besides those outside the extent:
  - The query is `covering-bbox-intersects`, not geometric intersection (ADR-017 §8, "The filter is named for what it is").
  - So a row whose geometry meets the extent but whose covering bbox does not is left out, and the converse is included.
  - Whether the map draws such a row by another path I did not read.
- **If lead ADV-2026-12-05-52 holds** (rows with an empty covering bbox, or one that does not cover the geometry, are left out of any query with an area):
  - C1, C2 and "not your filter" stay true.
  - Neither clause claims that every feature drawn or kept is exported. C1 says only what the export uses, and C2 is a "can".
  - I do not assert the lead.

### 2.3 KNOWN-LIMITATIONS item 8

**Item 8 on main.** Verbatim, byte-copied: the item's line and its correction line. The HTML source comment that follows is not reproduced. It opens with "Revised 2026-10-10 (drift sweep area E, finding 8)", and its pins at 8e093734 and b391e436 stay as history, authoritative as history.
```
8. **A filter is never part of what is published.** The bundle format cannot record a row filter, so the app does not send one. With a filter applied, **Export interactive map…** still exports the current view or the whole file, unfiltered. With **Current view** chosen, the Export section and the approval dialog both show a sentence, marked **[P6 placeholder]**, saying that the bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1). With **Whole dataset** chosen, neither shows it, and the dialog's row-scope line says the whole file, every row the dataset contains. Rows you filtered out of the map are in the bundle. A bundle that carries a filtered subset is `bundle_version` 2 and does not exist yet.
   *Corrected 2026-10-10: this item used to say that publishing with a filter applied is refused. That was wrong, for v0.1.0 too: the export goes through, without the filter.*
```

**Draft for the advisor to make theirs.** The number and the place do not change. The human's sentence inside it is byte-copied by the filing script. Non-ASCII characters: "…" (U+2026), as on main.
```
8. **A filter is never part of what is published.** The bundle format cannot record a row filter, so the app does not send one. With a filter applied, **Export interactive map…** still exports the current view or the whole file, unfiltered. With **Current view** chosen and a filter applied, the Export section and the approval dialog both show the sentence *"This export uses the current map extent, not your filter. It can include features your filter hides."* With **Whole dataset** chosen, neither shows it, and the dialog's row-scope line says the whole file, every row the dataset contains. Rows your filter hides are in the bundle when they fall in the chosen scope: under **Whole dataset**, every row; under **Current view**, rows are chosen by their bounding box against the map's extent when **Export interactive map…** was clicked, which the dialog's row-scope line gives, and not by the filter. A bundle that carries a filtered subset is `bundle_version` 2 and does not exist yet.
   *Corrected 2026-10-10: this item used to say that publishing with a filter applied is refused. That was wrong, for v0.1.0 too: the export goes through, without the filter.*
```

**Appended to the HTML comment** (draft; the comment's old pins are not edited):
```
Revised <date> (PLAN node sitting-wording-n1-to-n7, piece P1): the sentence is the human's own words, block (ii) N1 of the sitting of 2026-12-05 (<filed path>), with no mark (OPEN-5 (a)); this item's words are the advisor's (ADV-2026-12-05-45 item 3; ADV-2026-12-05-47 item 2). <pin of publish.rs FILTER_SCOPE_SENTENCE at a main commit>; <pin of types.ts FILTER_SCOPE_SENTENCE at a main commit>.
```

**Clause check of the draft** (by symbol):
- "never part of what is published" / "does not send one": `to_query` sets `filter: None` in both arms, and `preflight` refuses a filter (`RowFilterNotRecordable`). True.
- "cannot record a row filter": ADR-017 §8 allows two shapes only. True.
- "With Current view chosen and a filter applied … both show": the `PublishControls` condition and `filter_scope_sentence`. True. The panel copy also shows while the option is disabled, which the words do not deny.
- "With Whole dataset chosen, neither shows it" and the row-scope words: U12, `the_whole_dataset_scope_carries_no_filter_scope_sentence_with_or_without_a_filter`, `row_scope_sentence`. True.
- "under Whole dataset, every row": `ViewportQuery::all()`. The e2e FILTERED' step asserts the fixture's full count. True, except where a ceiling refusal writes no bundle at all.
- "chosen by their bounding box against the map's extent when … was clicked": `resolvePublishScope` at `runPrepare`, `Filter::CoveringBboxIntersects` in `build_operation`, and `row_scope_sentence`. True. It makes no completeness claim, so it holds under lead -52. S7's zero-size case is shared with the human's Row scope words.
- "bundle_version 2 … does not exist yet": `RowFilterNotRecordable`'s Display says so. True.

### 2.4 Doc comments rewritten (not quotes; untrue after the change)

`publish.rs` and `types.ts`, each on `FILTER_SCOPE_SENTENCE`. Both say the sentence is a P6 placeholder, that the `[P6 placeholder] ` prefix is the mark, and that "every byte after it is unchanged". Draft for `publish.rs`; `types.ts` keeps its own second half about the panel's echo:
```
/// The filter-scope sentence: the human's own words, typed at the sitting of 2026-12-05 as block (ii) N1 (<filed path>), with no P6 mark (OPEN-5 (a)). It reaches the approval payload only under [`PublishScope::filter_scope_sentence`]'s condition: a filter active and the current view. `src/publish/types.ts` holds the panel's copy; the pin test in `PublishPanel.test.ts` keeps the two equal.
```
Clause check: "only under … condition" is true by `filter_scope_sentence`. "Keeps the two equal" is true by the pin test.

### 2.5 What else holds the old words (OPEN-2 (a) of 2026-11-03)

| Where | Holds | Changes? |
|---|---|---|
| `publish.rs` `FILTER_SCOPE_SENTENCE` and its doc comment | the literal | Yes: the literal (2.1) and the comment (2.4). |
| `types.ts` `FILTER_SCOPE_SENTENCE` and its doc comment | the literal | Yes: the same. |
| `PublishPanel.test.ts`: the pin test, U12, "Current view shows the filter sentence with a filter on and not with it off" | the constant by name, no literal | No. They assert behaviour or equality. |
| `publish.rs` tests `the_whole_dataset_scope_carries_no_filter_scope_sentence_with_or_without_a_filter` and `the_current_view_scope_carries_the_filter_scope_sentence_only_with_a_filter_active` | the constant by name | No. Their RECORDED MUTATION comments hold "[P6 placeholder] this bundle format ...", as observed at ec847095 (OP-5). |
| `e2e/export-view.mjs` E-CV EV4 | reads the literal from `publish.rs` at run start | No literal to change. Its header lines "Observed at 5b1911103884…" for E-CV EV2 and EV4 quote the old sentence whole, as a recorded run (OP-5). |
| `e2e/publish.mjs` (APPROVED', FILTERED') | only `filter_scope` null | No. |
| `e2e/selection.mjs` E-EXPORT | only `filter_scope` null | No. |
| e2e README: the publish entry (FILTERED') and the export-view entry | the condition in words, no old words | No change found (OP-4). |
| `MANUAL-WALKTHROUGH.md` row G8 | the mark and the "row predicate" words | Yes, that span alone (below). |
| `MANUAL-WALKTHROUGH.md` rows G1, G3, M8 | "filter-scope sentence/block" or "the dialog says so (G8)", no old words | No. |
| `MANUAL-WALKTHROUGH.md` Part G and Part H run records | history | No. |
| `styles.css` `.publish-panel` comment | the old block's measured height, opened as HISTORY | No. |
| `governance/RELEASE-0.1.md`, forms and consults | history | No. |
| Kernel | no old text. `RowFilterNotRecordable`'s Display is different words and is not shown by the shell, which never sends a filter. | Nothing. |
| Protocol | no old text | Nothing. |
| ADR-017 | no old text. §8 is the source the old sentence cited. | Nothing. |
| ADR-024 | no old words. Its Decision names the constant as the conditional block's requirement "discharged verbatim" (OP-6). | Not widened. |

**G8's span on main**, verbatim, byte-copied from row G8's expected outcome:
```
a placeholder sentence beginning **"[P6 placeholder] "**, saying this bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1) (`publish.rs::FILTER_SCOPE_SENTENCE`).
```
**Draft replacement** (not the human's wording, except the quoted sentence, which the filing script copies):
```
the human's sentence *"This export uses the current map extent, not your filter. It can include features your filter hides."* (`publish.rs::FILTER_SCOPE_SENTENCE`; block (ii) N1 of the sitting of 2026-12-05).
```
The row text is edited in place and its result logs stay untouched (OPEN-4 (a) of 2026-11-03).

### 2.6 What it waits for (-47 item 7; the human's rule of 2026-11-23)

From `own-commit-branches-p1.txt`:
- `types.ts`, `publish.rs`, `PublishPanel.test.ts`, `PublishPanel.tsx`, `PublishDialog.tsx`, `publish.mjs`: no branch.
- The walkthrough: 9 branches. KNOWN-LIMITATIONS: 10. The e2e README: 13, less `cut/e2e-launched-app-webview-data-folder`, which ended unmerged (ADV-2026-12-04-10).

**The union is 13 branches:**
1. `cut/a-second-save-is-announced` (478d2222)
2. `cut/b2-piece-1c-step-3-recovery-offer` (9bb5f557), README only
3. `cut/colour-by-refill-keeps-the-view` (129fe697)
4. `cut/identity-declaration-route-for-session-tier` (50a6b0f5)
5. `cut/partitioned-ordinal-refusal-opens-the-identity-form` (79f4380b), KNOWN-LIMITATIONS only
6. `cut/relink-after-refusal` (4e422392)
7. `cut/reload-asking-first-or-off-in-the-installed-build` (bed1709a)
8. `cut/reload-ends-the-old-pages-opens` (5ce0525a), README only
9. `cut/shell-migration-milestone-5-pr-a` (260d81f1)
10. `cut/shell-migration-milestone-5-pr-b` (c903e6b3)
11. `cut/shell-scale-display` (56897cb4)
12. `cut/text-id-opens-for-the-session-by-row-position` (aac98c7a)
13. `cut/text-id-reopen-with-a-recorded-declaration` (f7770e1a)

- Without the e2e README, items 2 and 8 drop and the count is 11 (OP-4).
- `export-view.mjs` is not in the list. It changes only if OP-5 is ruled so, and then its branches are `<to be listed>`.
- The piece is built on the last of these to merge, unless the human approves ADV-2026-12-05-46. It is not split.
- Whether any of these is PR 368 or 372, closed, I cannot tell (OP-8).
- On `release/v0.2`, nothing goes without the human's word.

## §3. Fixtures
- The unit tests use their own fixtures (`fixture(&d, 20)` in `publish.rs` tests).
- e2e: `filter-zoned.parquet`. The suite records its sha256 before and after: `<sha256 before>`, `<sha256 after>`.

## §4. Tests and mutations
- **Unchanged** (each keeps its text):
  - the pin test;
  - U12;
  - "Current view shows the filter sentence with a filter on and not with it off";
  - `the_whole_dataset_scope_carries_no_filter_scope_sentence_with_or_without_a_filter`;
  - `the_current_view_scope_carries_the_filter_scope_sentence_only_with_a_filter_active`.
- **New** in `PublishPanel.test.ts`, on the `CURRENT_VIEW_DISABLED_REASON` precedent: "FILTER_SCOPE_SENTENCE is the human's block (ii) N1 words". It asserts that the constant equals the New, byte-copied by script.
  - Mutation: restore the Old in both copies. It fails by name at that `expect`. It is observed, with the commit, and reverted.
- **e2e:** `npm run e2e:export-view` once at the head. E-CV EV4 compares the dialog's `filter_scope` with the literal read from `publish.rs`. Result: `<pending>`. Machine rules apply.

## §5. Predictions, unchanged, invalidators, falsification
- **Predicted:**
  - The five unchanged tests and the new test pass.
  - E-CV passes.
  - The new test fails under its mutation.
  - Both copies render the 100 bytes of the New.
- **Declared unchanged:**
  - `filter_scope_sentence`, `to_query` and `row_scope_sentence`;
  - the `PublishControls` condition, and `PublishDialog` and its order;
  - `PublishPromptData`'s fields;
  - every `#[tauri::command]` signature, and `capabilities/`;
  - kernel, engine, protocol, ADR-017, ADR-024.
- **Invalidators** (stop the piece):
  - a ruling on OP-1, OP-2 or OP-3 that the words change;
  - the filed message's N1 bytes differing from the ref copy;
  - a held branch that changes either copy or the pin test;
  - the human answering ADV-2026-12-05-46 differently.
- **Falsification:** any test or e2e literal holding the Old that 2.5 did not list.

## §6. Instruments
Assertions only: string equality and presence. No measurement.

## §7. Declared values and ceilings
- No new constant bounds a quantity.
- **Budget, estimates marked as such** (§21c counting: insertions plus deletions):
  - `publish.rs` about 17;
  - `types.ts` about 25;
  - `PublishPanel.test.ts` about 5;
  - `MANUAL-WALKTHROUGH.md` 2;
  - `KNOWN-LIMITATIONS.md` 4.
  - That is about 53 lines over 5 files (about 47 over the 3 code and test files), under §21c's 150 and 8.
- The full form is taken by -47 item 2, not by size.
- An overrun is class 8, and this line is never edited. Counting command: `<git diff --numstat origin/main...HEAD, the form excluded>`.

## §8. Block-on-sight
1. Either copy renders other than the New's bytes as filed, or carries a mark.
2. Any change to a condition, query, field, command or capability (§5's unchanged list).
3. An edit to a test that asserts behaviour, beyond the one new test.
4. Any file under `kernel/`, `engine/`, `protocol/`, `docs/adr/` or `capabilities/` in the diff.
5. Item 8 renumbered or moved, or its HTML comment's old pins edited.
6. A recorded observation (OP-5) edited without a ruling.
7. A clause reworded without the advisor's ruling.
8. A quote of the human's words marked verbatim that differs from the filed source.
9. A base earlier than the last held branch's merge without the human's approval of -46.

## §9. Gates
Four gates: the form's architect gate, the form's reviewer gate, the build's architect gate and the build's reviewer gate. Each gives, in so many words, "changes nothing", "changes" with where, or "cannot say", on:
- (a) what docs/09 covers;
- (b) how the data plane admits a consumer (ADR-019, ADR-020);
- (c) what the page may call (the app's commands and `capabilities/`).

A "changes" or a "cannot say" goes to the human (-45 item 4). Each gate's slots: `<(a)>` `<(b)>` `<(c)>`.

My drafting reading, not a gate's:
- (a) Changes nothing. docs/09's grants, class-3 approval and reversibility declaration are untouched; the prompt still requires the typed phrase.
- (b) Changes nothing. The sentence crosses on the binding-local `binding_publish_prepare` (publish.rs module docs), not SKP or the data plane, and no `protocol/` file is in Scope.
- (c) Changes nothing. No command is added or changed, and `capabilities/default.json` (core, opener and dialog defaults) is not in Scope.

Suites: vitest, cargo test for the shell crate, verify-cites, verify-quotes. Operator: G8 with a blank result log, queued for the next sitting.

## §10. Amendments
Opens empty.

---

## Open points
- **OP-1.** C1's "current" is untrue in the dialog after a pan or zoom between the click and Publish. `checkScope` has no box term. Whether ordinary use reaches it depends on the canvas taking input while the inline dialog shows, which I did not read. Turns on -45 item 4 and -47 item 2.
- **OP-2.** C1 cannot be said while Current view is disabled with a filter on. The panel shows it, and the walkthrough's H6 record shows the old sentence upstaged the reason. Turns on the `PublishControls` condition and -47 item 2.
- **OP-3.** C1 at a map of width or height 0 cannot be said, per `getViewBox`'s doc. Its reach by ordinary use is unread. Turns on -47 item 2.
- **OP-4.** On my read the e2e README holds no old words, while -47 item 7 lists it as P1's file. That makes the count 13 or 11. Turns on -47 item 7.
- **OP-5.** Recorded observations hold the Old: `export-view.mjs`'s EV2 and EV4 "Observed at 5b19111…" lines, and two RECORDED MUTATION comments in `publish.rs`. I recommend they stay as history. Turns on -47 item 6 and round 14's historical-pin rule.
- **OP-6.** ADR-024's Decision calls `FILTER_SCOPE_SENTENCE` the conditional block's requirement "discharged verbatim". After P1 the constant holds the human's words. No old words are there, the ADR is immutable, and I propose no widening. Turns on ADR-024 and the advisor.
- **OP-7.** No sitting script dated 2026-11-21 is on main. I read `state/drafts/sitting-script-2026-11-24.md`, drafted 2026-11-21. Turns on -45 item 2.
- **OP-8.** I cannot tell whether PRs 368 and 372 are among the 13 branches, or what "closed" means for them. Turns on -45 item 5 and -47 item 7.

## Files read
- D:/wt-data/p1form-1205/ref/SIZES.txt, human-block-ii-answers-2026-12-05.md, ADV-2026-12-05-45.md, ADV-2026-12-05-47.md, own-commit-branches-p1.txt: whole.
- D:/wt/read-1205m/frontends/shell/src/publish/types.ts: whole.
- D:/wt/read-1205m/frontends/shell/src/publish/PublishPanel.tsx: whole.
- D:/wt/read-1205m/frontends/shell/src-tauri/src/publish.rs: module docs through `prepare_with_query`'s preflight; tests `filter_scope_of` and the two filter-scope tests; search.
- D:/wt/read-1205m/frontends/shell/src/publish/PublishPanel.test.ts: the pin test through the MF3 render tests.
- D:/wt/read-1205m/frontends/shell/src/publish/PublishDialog.tsx: the `PublishDialog` component through the irreversible warning.
- D:/wt/read-1205m/frontends/shell/src/publish/PublishDialog.test.ts and client.ts: search only.
- D:/wt/read-1205m/frontends/shell/src/App.tsx: `stageExportScope`, `checkStagedExportScope`, the `PublishPanel` element; search.
- D:/wt/read-1205m/frontends/shell/src/workspace/scope.ts: search (`resolveScope`, `checkScope`).
- D:/wt/read-1205m/frontends/shell/src/styles.css: the `.publish-panel` comment through `.publish-dialog`; search.
- D:/wt/read-1205m/frontends/shell/src-tauri/src/commands.rs: search.
- D:/wt/read-1205m/frontends/shell/src-tauri/capabilities/default.json: whole.
- D:/wt/read-1205m/frontends/shell/e2e/export-view.mjs: header through `readFilterScopeSentence`; search.
- D:/wt/read-1205m/frontends/shell/e2e/publish.mjs and selection.mjs: search.
- D:/wt/read-1205m/frontends/shell/e2e/README.md: the publish entry's fixture paragraph through its environment notes; the export-view entry; search.
- D:/wt/read-1205m/frontends/shell/MANUAL-WALKTHROUGH.md: Part G table G1 to G11; M8; the Part G and Part H run records; search.
- D:/wt/read-1205m/KNOWN-LIMITATIONS.md: items 7 and 8 whole; heading search.
- D:/wt/read-1205m/docs/PREREGISTRATION-TEMPLATE.md: whole.
- D:/wt/read-1205m/governance/AUTONOMY.md: §21 to §21c.
- D:/wt/read-1205m/state/consults/2026-11-03-sitting-wording-n1-to-n7-pieces-architect-draft.md: the filing note, the preamble, N1, "The pieces" (Piece A), OPEN items, "What I could not settle".
- D:/wt/read-1205m/state/drafts/sitting-script-2026-11-24.md: Block (ii) whole; search.
- D:/wt/read-1205m/docs/09_Security_and_Privacy.md: whole.
- D:/wt/read-1205m/docs/adr/ADR-017-static-bundle-format-and-publish-semantics.md: §8's digest table end, the filter shapes and the decisions list.
- D:/wt/read-1205m/docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md: the `binding_publish_prepare` paragraph; the `PublishScope` paragraph.
- D:/wt/read-1205m/docs/adr/ADR-019-control-plane-admission-tickets.md and ADR-020-data-plane-origin-admission-for-an-embedded-consumer.md: headings only.
- D:/wt/read-1205m/kernel/src/publish/mod.rs: `build_operation`'s filter; search.
- D:/wt/read-1205m/kernel/src/publish/error.rs: `RowFilterNotRecordable`, its doc and its Display.
- D:/wt/read-1205m/kernel/src/publish/ceilings.rs: search.
- Repository-wide searches under D:/wt/read-1205m for the old sentence's phrases.

REPORT PATH: state/drafts/2026-12-05-n1-filter-scope-sentence-with-known-limitations-item-8-full-form-architect-draft.md

No call was refused.
