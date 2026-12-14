# G-N1: N1, the filter-scope sentence, with KNOWN-LIMITATIONS item 8 (preregistration, full form)

## Header

- **Authority.**
  - PLAN node `strings-g-n1-filter-scope-sentence`.
  - **The string.** The human approved ADV-2026-12-06-14 in their message filed at `state/directives/2026-12-06-the-humans-message-adv-2026-12-06-32-14-and-11-approved-the-toolchain-stays-the-results-of-labs-10-and-11-as-leads-for-the-advisor.md`. That file is cited by name, as the G-ST form cites it, and was not opened for this form. The approved draft is filed at `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-for-the-humans-approval-on-all-the-strings-of-the-sitting-so-far-not-the-humans-words.md`. Its item 2 gives N1 without the word "current". Its items 6 and 7 give the base and the twin.
  - **The advisor's rulings** under the human's delegation of 2026-11-13. None of them is the human's words.
    - ADV-2026-12-14-01 (the three open points; item 8's sentence on the rows; the walkthrough's two spans; the form may be written): `state/directives/2026-12-14-advisor-ruling-adv-2026-12-14-01-g-n1-the-three-open-points-item-8s-words-the-walkthroughs-words-the-form-may-be-written.md`.
    - ADV-2026-12-12-08 (the refresh; what is already answered; OPEN-3 (a) and OPEN-5 (a)): `state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-08-the-strings-pieces-the-architect-refreshes-each-draft-what-is-answered-what-g-st-carries-the-sitting-wording-node.md`.
    - ADV-2026-12-05-55 (the declared cases, the e2e README, recorded observations, the ADR-024 read, item 8's words): `state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-55-the-architects-draft-of-p1s-form-n1-with-known-limitations-item-8-directions-on-its-eight-open-points-and-one-fact-to-be-read-before-i.md`.
    - ADV-2026-12-06-40 (the groups, the span checks, the twins): `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-40-the-strings-pieces-the-seven-groups-and-their-order-span-checks-before-each-form-and-the-twins-after-each-merge.md`.
  - **Made from** two filed drafts, under ADV-2026-12-14-01 item 6:
    - the architect's refreshed draft at fe0a6eae, `state/drafts/2026-12-14-the-filter-scope-sentence-g-n1-refreshed-architect-draft.md`;
    - the draft it refreshes, `state/drafts/2026-12-05-n1-filter-scope-sentence-with-known-limitations-item-8-full-form-architect-draft.md`.
- **Grounds.** Architecture (ADV-2026-11-18-02 item 2 (b)). The piece changes what the user is told about which of their data an export holds.
- **Drafted by** the architect agent, on the custodian's brief. It was read at main `1b5a35658b8559c6d92840d95930be635a58275c` in D:/wt/read-gn1-1214. That is the brief's commit; the architect ran no git command to confirm it. The refreshed draft read the code at fe0a6eae. At 1b5a3565 the architect re-read every symbol the cases of §2.1 rest on (listed in §2.1).
- **Order.**
  1. The form goes on main.
  2. The custodian runs the span check again at the form's commit (ADV-2026-12-06-40 item 3).
  3. The architect's form gate runs (§9).
  4. Then the build starts. No code is written before steps 1 to 3 are done and every invalidator the form gate raises is answered.
- **Append-only once committed.** An amendment made after any outcome has been seen says so in its first line, and names what it touches or invalidates.
- **Base.** The piece is cut from main at the form's commit (ADV-2026-12-06-40 item 1). It goes in ahead of the held pieces that change the same files. Each held piece takes these changes when it next merges main. Where a held piece changes this string, the advisor brings that string to the human before the held piece merges (ADV-2026-12-06-14 item 6; ADV-2026-12-12-08 item 2).
- **Turn.** No more than two strings pieces are in work at once (ADV-2026-12-06-40 item 6; ADV-2026-12-12-08 item 7).

## §0. Disclosure

### 0.1 The string

There is one string, N1, in two copies. The pin test keeps them equal: in `frontends/shell/src/publish/PublishPanel.test.ts`, the describe block `FILTER_SCOPE_SENTENCE -- pinned against publish.rs's own copy`.

**Old, copy 1 (host).** `frontends/shell/src-tauri/src/publish.rs`, the constant `FILTER_SCOPE_SENTENCE`. Verbatim from that file at the read commit:
````text
pub const FILTER_SCOPE_SENTENCE: &str =
    "[P6 placeholder] this bundle format cannot record a row predicate (ADR-017 \
     §8, bundle_version 1); publishing publishes the viewport extent, not your filter";
````

**Old, copy 2 (the panel's echo).** `frontends/shell/src/publish/types.ts`, the constant `FILTER_SCOPE_SENTENCE`. Verbatim from that file at the read commit:
````text
export const FILTER_SCOPE_SENTENCE =
  "[P6 placeholder] this bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1); publishing " +
  "publishes the viewport extent, not your filter";
````

**New.** Verbatim from `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-for-the-humans-approval-on-all-the-strings-of-the-sitting-so-far-not-the-humans-words.md`, item 2, its first fence:
````text
This export uses the map extent, not your filter. It can include features your filter hides.
````
- **Whose words.** The human's: their typed N1 of block (ii) without the word "current" (paraphrase), approved with ADV-2026-12-06-14. The words are not changed (ADV-2026-12-14-01 item 8).
- **Mark.** None. The human answered OPEN-5 with (a) (ADV-2026-12-12-08 item 2).
- **Bytes.** 92 by the architect's hand count, all plain ASCII; the filing script's count governs. The Old holds "§" (U+00A7) in both copies.
- **Filing.** The build copies the New by script from this form into both literals, into item 8 (§2.3) and into row G8 (§2.4), byte for byte. Nothing is typed by hand.
- **The two literals after the build.** The form's layout, not a quotation; the sentence inside each is the New:
  - `publish.rs`: the line `pub const FILTER_SCOPE_SENTENCE: &str =` stays, and the two literal lines become one line: four spaces, `"`, the New, `";`. That is 99 columns, within rustfmt's 100.
  - `types.ts`: the line `export const FILTER_SCOPE_SENTENCE =` stays, and the two literal lines become one line: two spaces, `"`, the New, `";`.
  - The New holds no `"` and no `\`. So the pin test's regex and `export-view.mjs`'s `readFilterScopeSentence` still capture it.

### 0.2 KNOWN-LIMITATIONS item 8 is in this piece

The human answered OPEN-3 with (a) (ADV-2026-12-12-08 item 2). Item 8's Old and New are in §2.3. Its New is the refreshed draft's, with the sentence on the rows in the advisor's words (ADV-2026-12-14-01 item 2).

### 0.3 The span check

The custodian's script ran the span check of ADV-2026-12-06-40 item 3 at main fe0a6eae. It is filed at `state/consults/2026-12-14-the-strings-pieces-g-st-and-g-n1-the-span-check-at-fe0a6eae-by-the-custodians-script.md`. It found no hit for N1 in any open pull request's changed lines (PR 373, since merged). Every place it names on main is named in §2, as changed or as staying. Row G16 holds none of the searched phrases; §2.4 changes it all the same.

The custodian runs the check again at this form's commit, before the build. A place holding the Old that §2 does not name stops the build (§5, invalidator 4). The words on `release/v0.2` belong to the twin (§9).

### 0.4 No other disclosure

No test was run and nothing was measured for this form. ADR-024, ADR-017 and the kernel were not read for it. The form gate reads them (§9).

## §1. What this preregistration may and may not claim

- **May claim:**
  - both copies of `FILTER_SCOPE_SENTENCE` hold the New byte for byte, with no mark;
  - each clause of the New was checked against the code at the read commit, case by case (§2.1), with the gaps of §5 declared;
  - KNOWN-LIMITATIONS item 8 and walkthrough rows G8 and G16 describe the New, in the advisor's words where §2 says so;
  - the mutation of §4.2 turned the new test red by name at a named commit;
  - `e2e/export-view.mjs`'s step E-CV read the New in the app's real summary, in the piece's own series.
- **May not claim:**
  - any change to when either sentence shows, or to any query, digest, field, command or capability;
  - anything about `WHOLE_FILE_FILTER_SENTENCE` (S-26) or the row-scope sentence (S-24); neither is changed;
  - that the summary shown during a run names the running export's extent (S5; §5, D-3);
  - that C1 holds with Current view disabled (S3) or at a map of width or height 0 (S7);
  - anything about `release/v0.2` (the twin, §9);
  - any performance number (docs/08);
  - any ADR change, unless invalidator 2 of §5 is met.

## §2. The change, stated before it is applied

### 2.1 N1 against the export as G3 built it

**Re-read at the read commit**, by symbol:
- in `publish.rs`: `PublishScope::to_query`, `filter_scope_sentence` and `row_scope_sentence`; `PublishSummary`; `digest_summary`; `compose_summary`; `export_with_progress`'s digest comparison; the two host tests named in §4.1;
- in `PublishPanel.tsx`: `PublishControls`, `askSummary`, the two summary effects, `handleExportClick`, `runExport`, `runExportWithDestination`, `summaryInputsKey`, and the doc of `PublishPanelProps.getViewBox`;
- in `App.tsx`: the `PublishPanel` element's `filterActive` and `getViewBox`.

**Where N1 shows**, by symbol:
- **The host copy.** `PublishSummary.filter_scope` is set by `PublishScope::filter_scope_sentence`, in its `ViewportBbox` arm with `filter_active`. `PublishControls` draws it in `.publish-export-summary`, below the row-scope line.
- **The page's copy.** `PublishControls` shows it when `summary === null && filterActive && scope === "current"`.
- `filterActive` is `activeFilter !== null` (`App.tsx`, the `PublishPanel` element).
- There is no approval dialog. The picker's accept is the approval (`ShellPickerApproval`).

C1 is the New's first sentence, and C2 its second.

| Case | C1 | C2 |
|---|---|---|
| S1. A summary is shown, under Current view, with a filter on (the host copy) | **True.** The button is enabled only while `answerIsCurrent(answer, currentKey)` holds, and `summaryInputsKey` takes in the scope with its box. `handleExportClick` sends `answer.inputs` with `summary_digest`. `export_with_progress` composes the summary again and compares the digests; `digest_summary` covers `row_scope`, which carries the box. So the export uses the box the summary showed. `to_query` sets `filter: None`. | **True.** `filter: None` in both arms of `to_query`, so rows the filter hides inside the box are streamed. |
| S2. The page's copy, Current view enabled, no summary yet (the section just opened, or after a move until the debounced `askSummary` answers) | **True** of the export the next summary describes. The button is disabled (`summary === null`). | True. |
| S3. The page's copy, Current view disabled (`getViewBox()` null) | **Cannot say:** no extent exists. The declared case of ADV-2026-12-05-55 item 2 (§5, D-1). | True of the export once enabled. |
| S4. The page's copy beside a refused summary | True of the export as asked. None can run: the button is disabled while `summary` is null. | True; nothing is exported. |
| S5. During a run, the map is moved | Both clauses hold; the summary then shown names the next export's extent in its row-scope line, not the running one's. A finding on the export piece, not on N1, at the node `export-summary-during-a-run-names-the-next-extent` (ADV-2026-12-14-01 item 1). | True. |
| S6. The filter is changed after the summary and stays active | True. The key holds only the flag `filterActive`. The click is refused by `scopeRefusal` (S-22), and nothing is exported. | True. |
| S7. The map has a width or a height of 0 | **Not judged.** The doc of `PublishPanelProps.getViewBox` says the box is then not an area the map shows. The declared gap of ADV-2026-12-05-55 item 3 (§5, D-2). | True. |
| S8. The debug seam `runExportWithDestination` sends the current inputs with a given digest | Debug builds only (`import.meta.env.DEV`; `binding_publish_export_e2e_destination` is `#[cfg(debug_assertions)]`). Not ordinary use (§5, D-4). | n/a |

- **The picker's window.** `binding_publish_export` calls `.set_parent(&window)`. Whether the map stays still while the picker is open is platform behaviour, not shown by the code. The export uses the summary's box either way, held by the digest, so C1 holds.
- **Untrue clauses: none.** No words are proposed for the human's sentence.

### 2.2 Product files

**`frontends/shell/src-tauri/src/publish.rs`.**
- The `FILTER_SCOPE_SENTENCE` literal: Old to New (§0.1).
- Its doc comment. After the change it is untrue twice: it calls the sentence a P6 placeholder whose bytes after the mark are unchanged, and it names the "approval payload", which G3 removed. Old, verbatim from the file at the read commit:
  ````text
  /// The filter-scope sentence, a P6 placeholder (the human's ruling of 2026-11-05, evening, item 2):
  /// the visible `[P6 placeholder] ` prefix is the mark (the custodian's reading of the human's
  /// ruling of 2026-11-05, evening, item 2, confirmed by the human on 2026-11-06), and every byte
  /// after it is unchanged. It reaches the approval payload only under
  /// [`PublishScope::filter_scope_sentence`]'s condition: a filter active and the current view.
  /// `src/publish/types.ts` holds the panel's copy; the pin test in `PublishPanel.test.ts` keeps the
  /// two equal.
  ````
  New: the refreshed draft's words (its section 2, place 2), with the list's indent removed. They are the architect's words, not the human's, and the worker applies them:
  ````text
  /// The filter-scope sentence: the human's own words, block (ii) N1 of the sitting of 2026-12-05
  /// without the word "current" (ADV-2026-12-06-14 item 2, approved by the human), with no P6 mark
  /// (OPEN-5 (a)). It reaches the summary only under [`PublishScope::filter_scope_sentence`]'s
  /// condition: a filter active and the current view. `src/publish/types.ts` holds the panel's copy;
  /// the pin test in `PublishPanel.test.ts` keeps the two equal.
  ````
  Clause check:
  - "reaches the summary only under … condition": `compose_summary` sets `filter_scope` from `filter_scope_sentence`, whose only arm that returns this constant is `ViewportBbox` with `filter_active`. True.
  - "keeps the two equal": the pin test's last assertion. True.
  - "without the word "current" … approved by the human" and "no P6 mark (OPEN-5 (a))": ADV-2026-12-06-14 item 2 and ADV-2026-12-12-08 item 2. True.

**`frontends/shell/src/publish/types.ts`.**
- The `FILTER_SCOPE_SENTENCE` literal: Old to New (§0.1).
- Its doc comment. Its first sentence is replaced, in place. The rest stays: the echo's condition, the Whole dataset clause and the pin test. Old, verbatim from the file at the read commit (the comment's first four lines of text):
  ````text
   * The filter-scope sentence, a P6 placeholder (the human's ruling of 2026-11-05, evening, item 2):
   * the visible `[P6 placeholder] ` prefix is the mark (the custodian's reading of the human's ruling
   * of 2026-11-05, evening, item 2, confirmed by the human on 2026-11-06), and every byte after it is
   * unchanged. Restated here for `PublishPanel.tsx`'s own echo, shown while no summary is shown, only
  ````
  New, the form's words. They carry the same provenance as the host's comment and are not the human's; the worker applies them:
  ````text
   * The filter-scope sentence: the human's own words, block (ii) N1 of the sitting of 2026-12-05
   * without the word "current" (ADV-2026-12-06-14 item 2, approved by the human), with no P6 mark
   * (OPEN-5 (a)). Restated here for `PublishPanel.tsx`'s own echo, shown while no summary is shown, only
  ````
  Clause check: the kept condition matches `summary === null && filterActive && scope === "current"` in `PublishControls`. The provenance clauses are checked as for the host's comment.

### 2.3 KNOWN-LIMITATIONS item 8 (`KNOWN-LIMITATIONS.md`)

It changes in place, on its one line. The correction line under it stays as it is.

**Old**, verbatim from the file at the read commit:
````text
8. **A filter is never part of what is published.** The bundle format cannot record a row filter, so the app does not send one. With a filter applied, **Export interactive map…** still exports the current view or the whole file, unfiltered. With **Current view** chosen, the Export section shows a sentence, marked **[P6 placeholder]**, saying that the bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1). With **Whole dataset** chosen and a filter applied, it shows another sentence, also marked **[P6 placeholder]**, saying that your filter is not applied to this export and that the rows it hides on the map are exported too; its row-scope line says the whole file, every row the dataset contains. Rows you filtered out of the map are in the bundle. A bundle that carries a filtered subset is `bundle_version` 2 and does not exist yet.
````

**New.** This is the composed text, not a quotation of one source. It is the refreshed draft's New, with its sentence on the rows replaced by the advisor's. The human's sentence inside it is copied by the filing script from §0.1's New. Its one non-ASCII character is "…" (U+2026), as on main.
````text
8. **A filter is never part of what is published.** The bundle format cannot record a row filter, so the app does not send one. With a filter applied, **Export interactive map…** still exports the current view or the whole file, unfiltered. With **Current view** chosen and a filter applied, the Export section shows the sentence *"This export uses the map extent, not your filter. It can include features your filter hides."* With **Whole dataset** chosen and a filter applied, it shows another sentence, marked **[P6 placeholder]**, saying that your filter is not applied to this export and that the rows it hides on the map are exported too; its row-scope line says the whole file, every row the dataset contains. Rows your filter hides are in the bundle when they fall in the chosen scope: under **Whole dataset**, all of them; under **Current view**, those whose bounding box meets the extent given in the summary's row-scope line. A bundle that carries a filtered subset is `bundle_version` 2 and does not exist yet.
````

**The sentence on the rows**, the advisor's words, verbatim from ADV-2026-12-14-01 item 2, its second fence (the "New"):
````text
Rows your filter hides are in the bundle when they fall in the chosen scope: under **Whole dataset**, all of them; under **Current view**, those whose bounding box meets the extent given in the summary's row-scope line.
````

**Clause check of the New**, by symbol:
- "does not send one" and "unfiltered": `to_query` has `filter: None` in both arms. True.
- "With Current view chosen and a filter applied, the Export section shows the sentence": the host arm, and the page's echo condition. True. The page's copy also shows with Current view disabled (S3), which the words do not deny.
- "another sentence, marked": `WHOLE_FILE_FILTER_SENTENCE` carries the mark. True. The Old's "also marked" would be untrue after the build.
- "its row-scope line says the whole file …": `row_scope_sentence`, the `WholeFile` arm. True.
- "under Whole dataset, all of them": `ViewportQuery::all()` with no filter. True. A refusal or a cancel writes no bundle at all.
- "under Current view, those whose bounding box meets the extent given in the summary's row-scope line":
  - "the extent given in the summary's row-scope line": S-24 gives the box's four numbers, and the export's box is the summary's, held by `digest_summary` over `row_scope`. True.
  - Under S5, the summary then shown is the next export's. The clause is true of the summary the click sent; the case is S5's, on its node.
  - "whose bounding box meets": rests on `build_operation`'s `covering-bbox-intersects`, as read on 2026-12-05. The form gate reads it at the form's base (§9; §5, invalidator 1).
- The Old's "Rows you filtered out of the map are in the bundle" was untrue under Current view for hidden rows outside the extent. The New does not carry it.

**The sentence appended to the item's comment.** Verbatim from the refreshed draft, section 2, the span after "(draft): " in the paragraph "Item 8's comment, appended sentence":
````text
Revised <date> by <piece>: the Current view sentence is the human's own words, block (ii) N1 of the sitting of 2026-12-05 without the word "current" (ADV-2026-12-06-14 item 2, approved by the human), with no mark (OPEN-5 (a)); the item's changed words are the advisor's (ADV-2026-12-05-55 item 8), not the human's.
````
- **Where.** After the comment's last sentence, which ends `publish.rs.`. It is joined by one space and ends before ` -->`. Nothing else in the comment changes; its earlier pins stay as history.
- **`<piece>`** becomes `strings-g-n1-filter-scope-sentence`.
- **`<date>`** is the UTC date on which the worker writes it, by `date -u +%F`, in the build commit. It is not written again if the merge falls on a later day.
- **Who.** The worker fills both, at the build commit. The reviewer checks them.

### 2.4 The walkthrough (`frontends/shell/MANUAL-WALKTHROUGH.md`)

Both rows are edited in place. Neither row's result log is touched, and no tag is added to either row (none is ruled).

**G8, Old span**, verbatim from the file at the read commit:
````text
a placeholder sentence beginning **"[P6 placeholder] "**, saying this bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1) (`publish.rs::FILTER_SCOPE_SENTENCE`).
````
**G8, New span**, the advisor's words, verbatim from ADV-2026-12-14-01 item 4, its first fence. The quoted sentence inside it is copied by the filing script:
````text
the sentence *"This export uses the map extent, not your filter. It can include features your filter hides."* (`publish.rs::FILTER_SCOPE_SENTENCE`; your own words, with no mark).
````

**G16, Old span**, verbatim from the file at the read commit:
````text
the two filter sentences, one under Current view and one under Whole dataset (G8)
````
**G16, New span**, the advisor's words, verbatim from ADV-2026-12-14-01 item 4, its second fence:
````text
the filter sentence under Whole dataset (G8; the one under Current view is your own words and carries no mark)
````

Row M8 is not G-N1's: its Old and New go to the docs lane's next form, with F6 (ADV-2026-12-14-01 item 3).

### 2.5 Places that stay, each with its reason

- **Tests that name the constant:** the pin test, U12 and the panel test (§4.1), and the two host tests. They refer to the constant by name.
- **Recorded observations, kept as history** (ADV-2026-12-05-55 item 5):
  - the RECORDED MUTATION comment over `the_current_view_scope_carries_the_filter_scope_sentence_only_with_a_filter_active`, which holds the Old's opening words;
  - `e2e/export-view.mjs`, the header's two Observed lines for E-CV EV2 and EV4, "Observed at 1b9f03c9… on 2026-12-10".
- **`e2e/export-view.mjs` EV4** compares the app's summary with the literal it reads from `publish.rs`. It holds no literal to change.
- **`e2e/publish.mjs` and `e2e/selection.mjs`** assert S-26 or null only. The comment in `publish.mjs` names the constant only.
- **`formatPublishRefusal.test.ts`'s plain-message test** holds another refusal's text, not N1.
- **Places that name the constant only:** `client.ts`; `publish.rs`'s doc of `PREPARE_CANCEL_KEY_PREFIX`, of `filter_scope_sentence` and of `PublishSummary.filter_scope`; `types.ts`'s doc of `PublishSummary.filter_scope`; `PublishPanel.tsx`'s import and echo; ADR-024's Decision (read by the form gate, §9).
- **The walkthrough:** G1, G2, the Part G coverage table and the Part G and H run records hold no N1 words. The run records are history.

### 2.6 What changed on main since the 2026-12-05 draft

These are carried from the refreshed draft, by reference: G3 removed the dialog; the echo shows only while no summary is shown; S-26 was added; G3 rewrote item 8 and G8; G16 is new. PR 373 merged after the refreshed draft's read. No symbol of §2.1 reads otherwise at the read commit.

### 2.7 The e2e README

`frontends/shell/e2e/README.md` holds none of N1's words. It is out of the piece if both build gates find that none of its sentences is made untrue by the New (ADV-2026-12-05-55 item 4; ADV-2026-12-14-01 item 5). On the architect's read, none is. The export-view entry calls the summary's sentences "the human's wording", and the build makes no sentence of it untrue. Whether that sentence was true before the piece is not this piece's: if a gate finds it untrue, it is a docs-lane lead.

If a gate finds a sentence of the README made untrue by the New:
1. the gate names the sentence;
2. its Old and New go to the advisor before any code of it;
3. the custodian records them by an amendment (class 9) before the commit that changes the file;
4. the file is then the sixth file of §7.

## §3. Fixtures

None new. The unit tests use their own fixtures. `e2e/export-view.mjs` uses `filter-zoned.parquet` at the path the suite names, and records its sha256 before and after the run.

## §4. Tests and mutations

### 4.1 Tests that stay (names at main)

- `PublishPanel.test.ts`:
  - the pin test, `matches frontends/shell/src-tauri/src/publish.rs::FILTER_SCOPE_SENTENCE exactly, Rust line-continuation collapsed`;
  - `Whole dataset with a filter on shows no filter sentence (U12)`;
  - `Current view shows the filter sentence with a filter on and not with it off, while no summary is shown`.
- `publish.rs` tests:
  - `the_current_view_scope_carries_the_filter_scope_sentence_only_with_a_filter_active`;
  - `the_whole_dataset_scope_carries_the_whole_file_filter_sentence_only_with_a_filter_active`.

### 4.2 The new test

One new unit test in `PublishPanel.test.ts`, named by description here: a test that the panel's FILTER_SCOPE_SENTENCE equals the New, the human's block (ii) N1 words. The worker names it; the PR body gives the name. The New in it is copied by script from this form. Its precedent is the assertion on `CURRENT_VIEW_DISABLED_REASON` in `a disabled Current view shows the reason, and an available one shows none (UPP1)`. A RECORDED MUTATION comment over it names the mutation below and its predicted failure, as the comment over the whole-file host test does. It carries no commit id.

### 4.3 The mutation

| id | mutation | tests that must fail | tests that stay green |
|---|---|---|---|
| M-N1 | the Old restored in both copies, each literal as on main | the new test, at its equality assertion | every test of §4.1: the copies stay equal, and each test names the constant |

The worker reads it this way (Round 25, item 2):
1. apply the mutation to the build commit's tree;
2. run `PublishPanel.test.ts` with vitest, and the two host tests by name with cargo;
3. record each failure by test name, at an assertion, with the build commit's id;
4. revert.

It is observed at the build commit and recorded with it, in the worker's report and the PR body (ADV-2026-12-14-01 item 5). No record calls a `verify-mutation` run an observation of a mutation.

### 4.4 The e2e series

One suite runs in the piece's series: `frontends/shell/e2e/export-view.mjs` (`npm run e2e:export-view`), once, at the build head, in its own port turn, under the machine rules of the tester's brief.
- **Why this one.** Its step E-CV, at EV4, is the one suite step that reads N1 in the running app: the host's real summary under Current view with a filter on. It compares that whole with the literal it reads from `publish.rs`, through the same capture as the pin test. A pass shows the New in the app, and that the reader still captures the new one-line literal.
- **Why no other.** `publish.mjs` and `selection.mjs` assert S-26 or null, not N1. No other suite reads N1.
- **Its environment variables, as the suites' README gives them:**
  - the suite launches the app on a scratch store of its own: the command sets neither `LOCALAPPDATA` nor `SPATIAL_E2E_OWN_STORE`;
  - `SPATIAL_E2E_CDP_PORT` is set only if the port is not 9223;
  - `SPATIAL_IDE_AUDIT_LOG`, if the brief sets it, is an absolute path, and is passed through to the app as it is. This suite runs no export, so no line is written to it.

## §5. Predictions · declared unchanged · invalidators · falsification · declared gaps

**Predicted:**
- every test of §4.1 and the new test are green at the build head;
- M-N1 turns the new test red at its equality assertion, and every test of §4.1 stays green;
- `export-view.mjs` passes, E-CV at EV4 included;
- the shell's `npm run verify`, the shell crate's cargo tests and CI's shell run are green.

**Declared unchanged:**
- `to_query`, `filter_scope_sentence`, `row_scope_sentence`, `digest_summary` and `compose_summary`;
- the echo's condition in `PublishControls`, `summaryInputsKey` and every panel state;
- `WHOLE_FILE_FILTER_SENTENCE` (S-26) and the row-scope sentence (S-24);
- every Tauri command and the files under `capabilities/`;
- the kernel, the engine, the protocol and every ADR, unless invalidator 2 is met.

**Invalidators** (each stops the build until it is answered):
1. The form gate finds "whose bounding box meets" in item 8 untrue at the form's base. The words go to the advisor before the build commit (ADV-2026-12-14-01 items 2 and 6).
2. The form gate finds that ADR-024's Decision no longer holds true against the New, where it says the requirement is "discharged verbatim". ADR-024 then gets an appended dated note in this piece (ADV-2026-12-05-55 item 6):
   - the note's words go to the advisor before a commit;
   - nothing above the note is edited;
   - the custodian records it by an amendment (class 9) before any code of it;
   - the ADR file is then within §7.
3. A gate finds a clause of the New untrue. Nothing changes; the clause goes to the advisor, who brings it to the human (ADV-2026-12-12-08 item 3).
4. The span check at the form's commit finds one of two things:
   - a place holding the Old that §2 does not name. It is added by an amendment (class 9) before any code of it;
   - an open branch that changes this string. The string goes to the advisor as main has it and as the branch has it (ADV-2026-12-06-40 item 4).
5. A gate finds a sentence of the e2e README made untrue (§2.7).
6. A gate gives a posture sentence other than "changes nothing" (§9). It goes to the advisor, who takes it to the human (ADV-2026-12-14-01 item 6).

**Falsification:**
- after the build, either copy differs by a byte from the New, or carries a mark;
- M-N1 leaves the new test green;
- M-N1 turns a test of §4.1 red. Then the form's reading that those tests name the constant is wrong; the build stops and the finding goes to the advisor;
- E-CV fails at EV4.

**Declared gaps:**
- **D-1 (S3).** C1 with Current view disabled. Declared, with the walkthrough's Part H record of H6, where the old sentence was read as the blocker. It goes on the sitting's queue as a question of how it reads, not as a fault of the new words (ADV-2026-12-05-55 item 2).
- **D-2 (S7).** C1 at a map of width or height 0: the clause was not judged there (ADV-2026-12-05-55 item 3).
- **D-3 (S5).** The summary shown during a run names the next export's extent. A finding on the export piece, at its node `export-summary-during-a-run-names-the-next-extent` (ADV-2026-12-14-01 item 1).
- **D-4 (S8).** The debug seam is not ordinary use.
- **D-5.** Whether the map takes input while the native picker is open. Platform behaviour; C1 holds either way (§2.1).
- **D-6.** `release/v0.2` keeps the Old until the twin (§9).

## §6. Instruments

Assertions only: string equality in the unit tests, and whole-string equality at E-CV. Nothing is measured, and nothing goes against docs/08. No accessor is added.

## §7. Declared values and ceilings

- **Ceiling:** at most 100 changed lines over at most 5 files, the form excepted. A sixth file (the e2e README, §2.7) and a seventh (ADR-024, §5 invalidator 2) may enter only as those places say, by an amendment before any code of them, within the same 100 lines. An overrun is class 8, and this line is never edited to match.
- **Counted as** insertions plus deletions against the merge base, by `git diff --numstat $(git merge-base origin/main HEAD) HEAD`, read at a named commit. The form and the records the custodian commits (`governance/PLAN.yaml`, `governance/CUSTODIAN-QUEUE.*`, `site/**`, `state/**`) are left out.
- **The 5 files:**
  1. `frontends/shell/src-tauri/src/publish.rs`
  2. `frontends/shell/src/publish/types.ts`
  3. `frontends/shell/src/publish/PublishPanel.test.ts`
  4. `KNOWN-LIMITATIONS.md`
  5. `frontends/shell/MANUAL-WALKTHROUGH.md`
- **The estimate** (insertions plus deletions, counted by the architect at the read commit):

| file | lines |
|---|---|
| `publish.rs` (literal 3, doc comment 12) | ~15 |
| `types.ts` (literal 3, doc comment 7) | ~10 |
| `PublishPanel.test.ts` | ~9 |
| `KNOWN-LIMITATIONS.md` (the item's line, the comment's line) | 4 |
| `MANUAL-WALKTHROUGH.md` (G8, G16) | 4 |
| **total** | **~42** |

## §8. Block-on-sight

1. Code committed before this form is on main, the span check has run again at its commit, and the architect's form gate has closed.
2. Any path outside §7's files, other than the form and the custodian's records; the e2e README or ADR-024 without the amendment §7 requires.
3. Any change to a condition, query, digest, key, field, panel state, command or capability (§5, declared unchanged).
4. Either copy differing by a byte from the New, or carrying a mark.
5. `WHOLE_FILE_FILTER_SENTENCE` or the row-scope sentence changed.
6. KNOWN-LIMITATIONS item 8 changed beyond §2.3's Old and New and the appended sentence; the item renumbered or moved; or a word of its comment edited before the appended sentence.
7. G8 or G16 changed beyond §2.4's spans; a result log touched; or row M8 changed.
8. A recorded observation of §2.5 edited.
9. A clause of the New reworded.
10. A quote of the human's words marked verbatim that differs from its filed source.
11. A record that calls a `verify-mutation` run an observation of a mutation.

## §9. Gates

- **The architect's form gate**, on the committed form, before any code:
  - it reads ADR-024's Decision and ADR-017's section 8 against the New, and says whether "discharged verbatim" stays true (ADV-2026-12-05-55 item 6; §5, invalidator 2);
  - it reads the kernel's `build_operation` at the form's base and says whether "whose bounding box meets" in item 8's New is true there. If it is not, the words go to the advisor before the build commit (ADV-2026-12-14-01 items 2 and 6).
- **The build gates: architect and reviewer, both full.**
  - Each checks each clause of the New against the code that lands, case by case as §2.1, and says so in so many words.
  - Each checks each clause of item 8's New, of G8's and G16's New spans, and of both doc comments.
  - Each says whether the e2e README is out of the piece (§2.7).
  - The reviewer checks `<date>` and `<piece>` (§2.3), the ceiling (§7) and the mutation's record (§4.3).
- **Posture.** Each build gate report states in so many words, for each of these, "changes nothing", "changes" with where, or "cannot say":
  - (a) what docs/09 covers;
  - (b) how the data plane admits a consumer (ADR-019, ADR-020);
  - (c) what the page is allowed to call: the app's commands and the files under `capabilities/`.

  Any sentence other than "changes nothing" goes to the advisor, who takes it to the human with their approval of these words named (ADV-2026-12-14-01 item 6). The sentence is shown where the user approves an export, and the host's file is among the changed files.
- **Checks:** the shell's `npm ci` and `npm run verify`; the shell crate's cargo tests; CI's shell run; M-N1 (§4.3); `export-view.mjs` in the piece's series (§4.4).
- **Span check:** run again by the custodian at this form's commit, before the build.
- **The strings of the sitting.** Where the piece changes a string of the human's sitting, ADV-2026-12-06-14 item 6 applies. Held pieces take the change when they next merge main. Where a held piece changes this string, the advisor brings it to the human before that piece merges.
- **After the merge on main:** the twin against `release/v0.2` is a node of its own (ADV-2026-12-06-40 item 5). Its draft reads that branch's text, where the dialog still stands, and not main's (ADV-2026-12-14-01 item 7).

## §10. Amendments

(Opens empty.)

## Open points

None. The refreshed draft's three open points are ruled by ADV-2026-12-14-01 items 1 to 3.

## Amendment 1 — 2026-12-14 — class 3, a cite fix, before any code: the architect's D1 from its form gate at cafa0e65, as written, with a second paragraph (ADV-2026-12-14-04 item 4)

*The first paragraph is the architect's, byte for byte from its form-gate report (`state/consults/gates/2026-12-14-strings-g-n1-filter-scope-sentence-form-gate-architect.md`, finding D1). The New in the second paragraph is the advisor's, byte for byte from ADV-2026-12-14-04 item 4 (`state/directives/2026-12-14-advisor-ruling-adv-2026-12-14-04-g-n1-the-adr-024-note-as-written-no-approval-of-the-human-class-9-d1-with-one-cite-added.md`). The rest is the custodian's. None of it is the human's.*

Amendment 1 — class 3, a cite fix, before any code, on the architect's form gate at cafa0e65. §2.3's clause check grounds "whose bounding box meets" in `build_operation`'s `covering-bbox-intersects`, but `build_operation` (`kernel/src/publish/mod.rs`) only records the kind `Filter::CoveringBboxIntersects`, whose name `Filter::to_json` (`kernel/src/bundle/mod.rs`) writes. The rows are chosen by `Dataset::build_sql` (`engine/src/stream.rs`, reached through `Dataset::stream_for_publish` with `IndexUse::Off`), whose closed comparisons of each row's covering box with the extent, in the dataset's own coordinates, the form gate read and found to make the clause true.

The New of the sentence appended to item 8's comment (§2.3, the paragraph headed "The sentence appended to the item's comment") becomes, verbatim from the ruling's item 4:

````text
Revised <date> by <piece>: the Current view sentence is the human's own words, block (ii) N1 of the sitting of 2026-12-05 without the word "current" (ADV-2026-12-06-14 item 2, approved by the human), with no mark (OPEN-5 (a)); the item's changed words are the advisor's (ADV-2026-12-05-55 item 8; the rows sentence, ADV-2026-12-14-01 item 2), not the human's.
````

The only change is the added span `; the rows sentence, ADV-2026-12-14-01 item 2`, which names the ruling the rows sentence came from.

## Amendment 2 — 2026-12-14 — class 9, scope addition: ADR-024's appended note, on the form's own invalidator 2 (`governance/forms/frontends/G-N1-FILTER-SCOPE-SENTENCE-PREREGISTRATION.md`, §5), ADV-2026-12-05-55 item 6 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-55-the-architects-draft-of-p1s-form-n1-with-known-limitations-item-8-directions-on-its-eight-open-points-and-one-fact-to-be-read-before-i.md`) and ADV-2026-12-14-04 items 1 to 3 (`state/directives/2026-12-14-advisor-ruling-adv-2026-12-14-04-g-n1-the-adr-024-note-as-written-no-approval-of-the-human-class-9-d1-with-one-cite-added.md`)

The addition comes on a ruling for this piece and on the form's own invalidator 2, not on a standing rule. The architect's form gate at cafa0e65 (`state/consults/gates/2026-12-14-strings-g-n1-filter-scope-sentence-form-gate-architect.md`, Check 1) found that ADR-024's Decision no longer holds where it says the requirement is "discharged verbatim". The advisor ruled the note's words, that the note needs no approval of the human, and this class, for this amendment only (ADV-2026-12-14-04 items 1 to 3). This paragraph and the list are the custodian's words; the block is the advisor's, byte for byte from the ruling's item 1.

- **The file:** `docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md`.
- **The block:** appended at the file's end, byte for byte as below, with both `<date>` filled with the UTC date of the commit that appends it. Nothing above the new heading is edited.

````text
## Appended note, <date>

*Appended in strings-g-n1-filter-scope-sentence on the advisor's ruling ADV-2026-12-14-04 item 1. The words are the advisor's under the delegation of 2026-11-13, not the human's; the sentence N1 that the note names is the human's. Nothing above this heading is changed.*

Note <date> — `FILTER_SCOPE_SENTENCE` no longer holds the text it held when this ADR was filed: since strings-g-n1-filter-scope-sentence it holds the human's sentence N1 (ADV-2026-12-06-14 item 2, approved by the human), with no mark, so "discharged verbatim" in the Decision no longer describes it. The requirement the Decision names still holds: with a filter active under Current view, the export's summary says in words that the filter is not what is exported. Nothing else changes, and this ADR stays Proposed.
````

- **No test, and why:** the block is words in an ADR. Each build gate compares the block in the diff with this fence and says so (ADV-2026-12-14-04 item 1).
- **Unchanged:** everything in ADR-024 above the new heading, and its Status, which stays Proposed.
- **Section 7:** ADR-024 is then the seventh file, within the same ceiling of 100 changed lines.
- **Order:** Amendment 1, then this amendment, both on main before any code (ADV-2026-12-14-04 item 5). The form is not gated again for them. Each build gate reads both and the note.
- **Posture:** the form gate's three posture sentences named the note and said "changes nothing". A build gate that gives another sentence brings the piece to the advisor, who takes it to the human (§5, invalidator 6; ADV-2026-12-14-04 item 2).
- **The class** is settled for this amendment only. It is not a new class and not a change to the template (ADV-2026-12-14-04 item 3).
- **Invalidator 2** is answered by ADV-2026-12-14-04 items 1 to 3. Invalidator 1 is not met (the form gate's Check 2). The build may start once both amendments are on main (item 6).

## Amendment 3 — 2026-12-14 — class 1, the closing amendment of the build at fee4d2f9

*Post-result amendment. References and hashes only. Nothing above is edited.*

1. **The head** is fee4d2f965f60de6d0af23ed742aba251125a125 on cut/strings-g-n1-filter-scope-sentence, the draft PR 411. Its commits after the base e5d7d14ffd7486611bd74b093fd6db3ee87993b6: b59884d1404a616ce9f1314adaf0a40711cc0b33, the new test, red before the change; fee4d2f965f60de6d0af23ed742aba251125a125, the change. Main has changed none of the piece's six paths since the base.
2. **The build gates**, both full (§9): the architect's, attempt 2, PASS WITH NOTES, gate-log row 1116; the reviewer's, attempt 1, PASS WITH NOTES, row 1117. Each finds no clause of N1 untrue, case by case as §2.1, and each says "changes nothing" for (a), (b) and (c) of the posture. Invalidators 3 and 5 are not met. The architect's finding 1, the series and CI owed before the merge, is met by items 4 and 6.
3. **The evidence,** each by its path, the commit that filed it, and the sha256 of its bytes as filed:
   - the build worker: `state/consults/gates/2026-12-14-strings-g-n1-filter-scope-sentence-build-worker-report.md`, filed at 18b3f7a0c5362ff8960bdc93df4e038b672182db, sha256 8871fe81bca57515e27a177baf470629a2e888df6ddc8bc1eea33e08dedf0a94;
   - the architect's build gate (row 1116): `state/consults/gates/2026-12-14-strings-g-n1-filter-scope-sentence-build-architect.md`, filed at 7728e9e06a494f34202138e3dc031cd17024a826, sha256 1cbc79b0acfeda6df47757a13cd4b47684c8513364317abc265c3a53e35a056e;
   - the reviewer's build gate (row 1117): `state/consults/gates/2026-12-14-strings-g-n1-filter-scope-sentence-build-reviewer.md`, filed at 7728e9e06a494f34202138e3dc031cd17024a826, sha256 eeb781746b568b8be2ee18c6f814b0269d6f203806d03e961f33727eef2aa8e5;
   - the e2e series: `state/consults/gates/2026-12-14-strings-g-n1-filter-scope-sentence-e2e-tester-report.md`, filed at 7728e9e06a494f34202138e3dc031cd17024a826, sha256 691f6996e91539a584fe360b272cd69cc5a54e83d35f94ca6e4ee9510a2590f5.
4. **The series** (§4.4): `export-view.mjs` once at fee4d2f965f60de6d0af23ed742aba251125a125, in its own port turn, PASS, exit 0, with E-CV at EV4 among its passing steps; no warm-up. It printed no line naming the audit log; the value set was a path under the run's own folder on D: (ADV-2026-12-14-08 item 10; ADV-2026-12-13-28 item 1).
5. **§7:** `git diff --numstat` from the base to the head gives 6 files, 25 lines added and 19 removed, 44 against the ceiling of 100. M-N1 at the head is as §4.3 predicts, by the worker's report and the reviewer's check of its logs.
6. **CI at fee4d2f965f60de6d0af23ed742aba251125a125,** each run completed with success, read by gh before filing: Exposure scan 49304459518 (pull_request), DCO sign-off 49304455100 (pull_request), Rust fmt 49304455139 (pull_request), Ported notices 49304455096 (pull_request), Governance CI — plan, queue, site 49304455106 (pull_request), Product CI — shell 49304455361 (pull_request), Rust fmt 49300803549 (push), Product CI — shell 49300803500 (push), Governance CI — plan, queue, site 49300803451 (push), Ported notices 49300803467 (push).
7. **The PR body** takes the reviewer's words for its findings 1 and 2, both words only.
8. **Leads, not findings of this piece:** the architect's leads (i) to (iii), for the docs lane.
9. **The departures** are recorded as each report gives them, and go to the advisor's daily batch.
10. **Next:** the pull request leaves draft, and the merge request goes to the advisor. It names the recurrence of the plan check's GitHub 5xx on main's Pages run at 3f4a3255 (ledger 1214n; ADV-2026-12-05-03 item 5).
