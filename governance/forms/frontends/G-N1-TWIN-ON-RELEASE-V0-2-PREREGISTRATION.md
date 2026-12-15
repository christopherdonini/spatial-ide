# G-N1's twin on release/v0.2, N1 with KNOWN-LIMITATIONS item 8 (preregistration, full form)

## Header
- **Authority.**
  - PLAN node `strings-g-n1-twin-on-release-v0-2`, made under ADV-2026-12-06-40 item 5.
  - ADV-2026-12-14-01 item 7: the dialog stands on the branch, so the draft reads the branch's own text.
  - The human's approved ADV-2026-12-06-14, items 2, 7 and 8. Item 8 says, in paraphrase, that nothing changes the approval dialog beyond N1's sentence.
  - Every other authority is as G-N1's Header (ADV-2026-12-14-01, -14-04, -12-12-08, -12-05-55, -12-06-40). None of it is the human's words except N1.
- **Grounds.** Architecture (ADV-2026-11-18-02 item 2 (b)). On this branch the sentence is shown inside the approval dialog of a class-3 export.
- **Drafted by** the architect, from the reads listed at the end of this report.
- **Base.**
  - The branch is cut from `origin/release/v0.2` at 4c7f9dd5, or at its head when it is cut; the PR body names that head.
  - No merge of main and no record path. The form and its amendments go on main; the branch carries no form.
  - The advisor checks and merges the twin (ADV-2026-11-26-21 item 1).
  - The sitting folder is not touched (ADV-2026-12-06-40 item 5).
- **Order.**
  1. The form goes on main.
  2. The custodian runs the span check again for release/v0.2 at the form's commit, with the open PRs into release/v0.2.
  3. The narrow read of open point 6.
  4. Then the build. No code is written before steps 1 to 3 are done.
- **Append-only** and **Turn:** as G-N1's.

## §0. Disclosure

### 0.1 The string
There is one string, N1, in two copies, pinned equal by the describe block `FILTER_SCOPE_SENTENCE -- pinned against publish.rs's own copy` in `frontends/shell/src/publish/PublishPanel.test.ts`. That block is present on the branch.

**Old, copy 1 (host).** `frontends/shell/src-tauri/src/publish.rs`, constant `FILTER_SCOPE_SENTENCE`. Verbatim from the branch:
````text
pub const FILTER_SCOPE_SENTENCE: &str =
    "[P6 placeholder] this bundle format cannot record a row predicate (ADR-017 \
     §8, bundle_version 1); publishing publishes the viewport extent, not your filter";
````

**Old, copy 2 (the panel's echo).** `frontends/shell/src/publish/types.ts`, constant `FILTER_SCOPE_SENTENCE`. Verbatim from the branch:
````text
export const FILTER_SCOPE_SENTENCE =
  "[P6 placeholder] this bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1); publishing " +
  "publishes the viewport extent, not your filter";
````
- **Against main's Old before G-N1:** both literals are byte-identical to the diff's minus lines, by my read; no hash was run.

**New.** Verbatim from G-N1's form §0.1, which copies ADV-2026-12-06-14 item 2's first fence:
````text
This export uses the map extent, not your filter. It can include features your filter hides.
````
- **Whose words, Mark, Bytes, Filing, and the two literals after the build:** as G-N1's §0.1.
  - 92 bytes, ASCII.
  - The host literal becomes one line of 99 columns.
  - The New holds no `"` and no `\`, so the pin test's regex and `export-view.mjs`'s `readFilterScopeSentence` still capture it. Both are the same regex on the branch.

### 0.2 KNOWN-LIMITATIONS item 8 is in this piece
As G-N1's §0.2 (OPEN-3 (a)). Its New on the branch is open point 1: G-N1's New does not hold there (§2.3).

### 0.3 The span check
The custodian's record, section "release/v0.2 (4c7f9dd5)". Its line numbers are leads only.

How the branch's places differ from main's:
- **`publish.rs`:** 3 hits for the Old's opening words, where main had 2.
  - The constant.
  - Two RECORDED MUTATION comments, each "Observed at ec847095…": one over the_whole_dataset_scope_carries_no_filter_scope_sentence_with_or_without_a_filter and one over `the_current_view_scope_carries_the_filter_scope_sentence_only_with_a_filter_active`.
  - Main had one such comment. Both are recorded observations, which stay (ADV-2026-12-05-55 item 5).
- **`e2e/publish.mjs`:** no hit for the constant's name. Main had one, in a comment.
- **Walkthrough:** the branch has rows G1 to G9 and G11 in Part G, and no G12 to G19. **Row G16 does not exist**, and G8 is a different row (§2.4).
- **KNOWN-LIMITATIONS item 8 and its comment:** different texts from main's (§2.3).
- **No branch file holds N1's old words that main's did not.**
- The record's open-PR section read PRs against main only. The rerun adds the PRs into release/v0.2 (as the G-ST twin's Amendment 1 item 13).

### 0.4 No other disclosure
- No test was run.
- Not read on the branch: `engine/src/stream.rs` (`Dataset::build_sql`), `frontends/shell/src/workspace/scope.ts`, `App.tsx`, ADR-017.

## §1. What this preregistration may and may not claim
As G-N1's §1, with these differences:
- **May claim:** `export-view.mjs`'s E-CV read the New at EV4 in the host's real **approval payload** (`prepared.prompt.filter_scope`, through the debug prepare seam). On main it was read in a summary.
- **May not claim:**
  - drop "the summary shown during a run" (S5): there is no summary on the branch;
  - "anything about release/v0.2" becomes "anything about main";
  - add: that the dialog's DOM renders the New (D-7);
  - add: anything about what `checkStagedScope` compares (D-8).

## §2. The change, stated before it is applied

### 2.1 N1 against the branch's export, where the approval dialog stands
**Read on the branch**, by symbol:
- **`publish.rs`:**
  - `PublishScope::to_query`, `filter_scope_sentence`, `row_scope_sentence`;
  - `PublishPromptData` and its `row_scope` and `filter_scope` docs;
  - `prepare_with_progress`, `prepare_with_query`, `PendingAttempt`, `execute_with_progress` (its head: `store.take`, then `query: pending.query`);
  - `ShellApproval`;
  - the two host tests of §4.1.
- **`PublishPanel.tsx`:**
  - `PublishControls`, `resolvePublishScope`, `runPrepare`, `runPrepareWithDestination`, `executeInStagedScope`, `scopeChangedOutcome`, `SCOPE_CHANGE_WORDS`, `currentViewOptionDisabled`;
  - the docs of `PublishPanelProps.filterActive` and `getViewBox`.
- **`PublishDialog.tsx`:** the `Row scope` field and the `.publish-dialog-filter-scope` block.
- **`commands.rs`, by Grep:** `binding_publish_prepare` and `binding_publish_prepare_e2e_destination` (`#[cfg(debug_assertions)]`).

**Where N1 shows on the branch:**
- **The host copy.** `filter_scope_sentence` returns the constant only in its `ViewportBbox` arm with `filter_active`. It goes into `PublishPromptData.filter_scope` through `prepare_with_progress` and `prepare_with_query`. `PublishDialog` renders it in its alert block, below the field list that holds Row scope.
- **The page's copy.** `PublishControls` shows it whenever `filterActive && scope === "current"`, in **every** panel state: idle, preparing, dialog, refused, cancelled and succeeded. Main had a `summary === null` condition; the branch has none.
- **The approval** is the typed phrase in the dialog (`ShellApproval`, route `ShellDialog`).
- **The extent.** `runPrepare` reads `getViewBox()` at the click. `to_query` builds the query from that box with `filter: None`. `prepare_with_query` stores the query in `PendingAttempt.query`. `execute_with_progress` streams `pending.query`. The dialog's Row scope line (`row_scope_sentence`, `ViewportBbox` arm) names that box as the map's extent when Export interactive map… was clicked.

C1 is the New's first sentence, and C2 its second.

| Case | C1 | C2 |
|---|---|---|
| B1. The dialog's alert block (host copy), Current view, filter on | **True.** The export streams `pending.query`, the click's box, with `filter: None`. The Row scope line in the same dialog names that extent. | **True.** `filter: None` in both arms of `to_query`. |
| B2. The map is moved while the picker or the dialog is open | **True.** The query is fixed at prepare. N1 says "the map extent", not "current", and the Row scope line says which extent. This is the human's own reason in ADV-2026-12-06-14 item 2 (see the note under the table). A change of view may also be refused at execute (`executeInStagedScope`, ScopeChange `view`; D-8). C1 does not rest on that refusal. | True. |
| B3. The page's copy, idle, Current view enabled | **True** of the export a click would make. | True. |
| B4. The page's copy while preparing, in the dialog, or after a refusal, a cancel or a success | **True.** It is true of the staged attempt (its box was taken at the click), or of the next export. | True. |
| B5. The page's copy with Current view disabled (`getViewBox()` null; scope stays `"current"` and the button is disabled) | **Cannot say:** no extent exists. As G-N1's D-1. The branch's own Part H record of H6 reports this sentence read as the blocker. | True of the export once it is enabled. |
| B6. The filter is changed while the dialog stands | True of any export that runs. The dialog keeps the prompt's copy. The panel echo follows `filterActive`. The execute is refused when `checkStagedScope` reports a filter change (`SCOPE_CHANGE_WORDS` has `filter`); what it compares was not read (D-8). | True; `filter: None` always. |
| B7. The map has a width or a height of 0 | **Not judged.** The doc of `getViewBox` is the same as main's. As G-N1's D-2. | True. |
| B8. The debug seam `runPrepareWithDestination` | Debug builds only (`#[cfg(debug_assertions)]`). Not ordinary use (D-4). | n/a |

- The note to B2 quotes the draft the human approved: verbatim from `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-for-the-humans-approval-on-all-the-strings-of-the-sitting-so-far-not-the-humans-words.md`, item 2. The draft is written in the human's voice and is not their typed words: "The export uses the extent as it was when I clicked Export, and the map can still be moved while the approval dialog is open. The dialog's Row scope line says which extent it is."
- G-N1's S5 (a summary during a run names the next extent) **does not arise on the branch**: there is no summary, and the dialog's prompt is fixed at prepare.
- **N1's untrue clauses: none.** Nothing goes to the human.

### 2.2 Product files
**`publish.rs`.**
- The literal: Old to New (§0.1), as G-N1's.
- The doc comment: **G-N1's New does not hold on the branch.** Its clause "It reaches the summary only under…" is untrue there. No summary exists; the sentence reaches `PublishPromptData.filter_scope`, the approval payload. The branch's Old says "approval payload", which is true there.
- The twin's change: replace the Old's first four lines only.
  - Old, verbatim from the branch:
    ````text
    /// The filter-scope sentence, a P6 placeholder (the human's ruling of 2026-11-05, evening, item 2):
    /// the visible `[P6 placeholder] ` prefix is the mark (the custodian's reading of the human's
    /// ruling of 2026-11-05, evening, item 2, confirmed by the human on 2026-11-06), and every byte
    /// after it is unchanged. It reaches the approval payload only under
    ````
  - New, the architect's words, not the human's. Lines 1 and 2 are byte-identical to G-N1's New in the diff. Line 3 keeps the branch's "approval payload":
    ````text
    /// The filter-scope sentence: the human's own words, block (ii) N1 of the sitting of 2026-12-05
    /// without the word "current" (ADV-2026-12-06-14 item 2, approved by the human), with no P6 mark
    /// (OPEN-5 (a)). It reaches the approval payload only under
    ````
  - The Old's last three lines stay byte for byte. They begin with ``/// [`PublishScope::filter_scope_sentence`]'s condition``.
- Clause check:
  - "reaches the approval payload only under … condition": `prepare_with_progress` sets `filter_scope` from `filter_scope_sentence(filter_active)`, whose only arm that returns the constant is `ViewportBbox` with `filter_active`. True.
  - "keeps the two equal": the pin test's last `expect`. True.
  - The provenance clauses: ADV-2026-12-06-14 item 2 and ADV-2026-12-12-08 item 2. True.

**`types.ts`.**
- The literal: as G-N1's.
- The doc comment: replace its first four lines.
  - Old, verbatim from the branch:
    ````text
     * The filter-scope sentence, a P6 placeholder (the human's ruling of 2026-11-05, evening, item 2):
     * the visible `[P6 placeholder] ` prefix is the mark (the custodian's reading of the human's ruling
     * of 2026-11-05, evening, item 2, confirmed by the human on 2026-11-06), and every byte after it is
     * unchanged. Restated here for `PublishPanel.tsx`'s own echo, shown BEFORE any host round-trip only
    ````
  - New: G-N1's first two lines byte for byte, then a third line made of G-N1's opening and the **branch's** tail, "shown BEFORE any host round-trip only" (main's tail is "shown while no summary is shown, only"):
    ````text
     * The filter-scope sentence: the human's own words, block (ii) N1 of the sitting of 2026-12-05
     * without the word "current" (ADV-2026-12-06-14 item 2, approved by the human), with no P6 mark
     * (OPEN-5 (a)). Restated here for `PublishPanel.tsx`'s own echo, shown BEFORE any host round-trip only
    ````
- Clause check of the kept text:
  - The condition matches `filterActive && scope === "current"`. True.
  - "reaches `PublishPromptData.filter_scope` under the same condition and is what `PublishDialog.tsx` renders; under Whole dataset neither shows it": true.
  - "shown BEFORE any host round-trip" is true read as "shown even before". The echo is also shown after the round trip, which the words do not deny. See open point 4.

### 2.3 KNOWN-LIMITATIONS item 8 (`KNOWN-LIMITATIONS.md`)
**Old on the branch**, verbatim:
````text
8. **A filter is never part of what is published.** The bundle format cannot record a row filter, so the app does not send one. With a filter applied, **Export interactive map…** still exports the current view or the whole file, unfiltered. With **Current view** chosen, the Export section and the approval dialog both show a sentence, marked **[P6 placeholder]**, saying that the bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1). With **Whole dataset** chosen, neither shows it, and the dialog's row-scope line says the whole file, every row the dataset contains. Rows you filtered out of the map are in the bundle. A bundle that carries a filtered subset is `bundle_version` 2 and does not exist yet.
````
- **Against main's Old before G-N1:**
  - the branch names the approval dialog beside the Export section;
  - it has no Whole dataset sentence (S-26 does not exist on the branch: no `WHOLE_FILE_FILTER_SENTENCE` anywhere in product files);
  - its row-scope clause names the dialog's row-scope line.
- **G-N1's New, clause by clause, on the branch:**
  - "does not send one", "unfiltered": `to_query`, `filter: None` in both arms. True.
  - "With **Current view** chosen and a filter applied, the Export section shows the sentence *"…"*": true (`PublishControls`). It is **incomplete**: the dialog shows it too, and the branch's Old says so.
  - **U1, untrue.** "With **Whole dataset** chosen and a filter applied, it shows another sentence, marked **[P6 placeholder]**, saying that your filter is not applied…". No such sentence exists on the branch. `filter_scope_sentence` gives `None` for `WholeFile`, and the echo needs `scope === "current"`.
  - **U2, untrue as to place.** "its row-scope line says the whole file…". "Its" is the Export section, which has no row-scope line on the branch. The dialog's line says this (`row_scope_sentence`, `WholeFile` arm).
  - "under **Whole dataset**, all of them": `ViewportQuery::all()`, no filter. True.
  - **U3, untrue as to place.** "the extent given in the summary's row-scope line". No summary exists on the branch. The extent is given in the **approval dialog's Row scope line**.
  - "whose bounding box meets": **cannot say on the branch.** On main, G-N1's Amendment 1 grounds it in `Dataset::build_sql`; that file was not read on the branch (open point 6).
- **The branch Old's own "Rows you filtered out of the map are in the bundle"** is untrue under Current view for hidden rows outside the extent, as on main (G-N1 §2.3, last bullet). The twin should not keep it.
- **New:** open point 1. U1 to U3 go to the advisor. No words are proposed for the advisor's sentences.
- **The comment's appended sentence.**
  - Where: after the branch comment's last sentence, which ends `not as the current tree.`, joined by one space, before ` -->`.
  - `<piece>`: open point 5.
  - `<date>`: as G-N1's.
  - Its cite parenthesis follows open point 1's ruling. As ADV-2026-12-14-04 item 4 has it, it would cite rulings whose words the branch does not carry.

### 2.4 The walkthrough (`frontends/shell/MANUAL-WALKTHROUGH.md`)
- **G8.**
  - The Old span is byte-identical to G-N1's §2.4 G8 Old, by my read; it stands once, in the Expected cell after "below **Row scope**: ". Verbatim from the branch:
    ````text
    a placeholder sentence beginning **"[P6 placeholder] "**, saying this bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1) (`publish.rs::FILTER_SCOPE_SENTENCE`).
    ````
  - The New span: ADV-2026-12-14-01 item 4's first fence, byte for byte, as G-N1's (verbatim):
    ````text
    the sentence *"This export uses the map extent, not your filter. It can include features your filter hides."* (`publish.rs::FILTER_SCOPE_SENTENCE`; your own words, with no mark).
    ````
- **G8's clause check on the branch**, with its context: "the Export section shows a filter sentence below the **Row scope** options and above the button, and the approval dialog carries it in its own alert block below **Row scope**: [New]".
  - In `PublishControls` the order is fieldset, echo, selection sentence, button. True.
  - In `PublishDialog`, the alert block follows the field list that holds Row scope. True.
  - The quoted sentence equals both copies after the build. True.
  - "your own words, with no mark": true (ADV-2026-12-06-14 item 2; OPEN-5 (a)).
  - G8's Whole dataset clause, "neither the Export section nor the dialog shows it", stays true. It is not touched.
- **G16:** absent on the branch, so nothing changes. **M8** holds no N1 words on the branch; it is not the twin's.
- **Stay:** G1 ("No filter-scope sentence appears yet") and G3 ("no filter-scope block") hold no N1 words and stay true. The Part G coverage table and the Part H run record (H6) are history. No result log is touched.

### 2.5 Places that stay, each with its reason
As G-N1's §2.5, at the branch's places:
- **Tests that name the constant:** the pin test, U12, `Current view shows the filter sentence with a filter on and not with it off`, and the two host tests of §4.1.
- **Recorded observations:**
  - both RECORDED MUTATION comments over the two host tests (§0.3);
  - `export-view.mjs`'s header Observed lines for E-CV EV2 and EV4 ("Observed at 5b191110…").
- **`export-view.mjs` EV4** compares the payload's `filter_scope` with the literal it reads from `publish.rs`.
- **`publish.mjs` and `selection.mjs`** assert `filter_scope` null only.
- **`formatPublishRefusal.test.ts`'s plain message** is another refusal's text.
- **Name-only places:**
  - `client.ts`'s doc;
  - in `publish.rs`, the docs of `PublishPromptData.filter_scope` and of the source-text discipline (the doc that names the constant beside the filter-scope one);
  - `types.ts`'s doc of `PublishPromptData.filter_scope`;
  - in `PublishPanel.tsx`, the import, the echo, and the doc of `filterActive`;
  - `PublishDialog.tsx`, which renders `prompt.filter_scope` and holds no words.
- **Branch-only mention:** `styles.css`'s layout comment above `.publish-panel` records a height measured with the old sentence block. It is a recorded measurement and stays as history. Main holds the same comment, and G-N1's form did not name it.

### 2.6 What differs on the branch from main before G-N1
- The approval dialog stands.
- The panel echo has no summary condition.
- There is no S-26 and no summary.
- G8 and item 8 are the pre-G3 texts.
- There is no G12 to G19.
- `e2e/publish.mjs` holds no mention of the constant.
- ADR-024 ends at its 2026-11-13 note; the branch has no 2026-12-10 or 2026-12-12 note.

### 2.7 The e2e README
It is out of the piece, on my read.
- The export-view entry's "each prompt's sentence is matched whole against the human's wording" is made more true, not less: after the build, `filter_scope` holds the human's sentence.
- The FILTERED' paragraph's "the sentence is carried only under the current view with a filter active" stays true.
- Each build gate says whether it agrees. The procedure is as G-N1's §2.7.

### 2.8 ADR-024
**The note applies on the branch.**
- The branch's Decision, in the `binding_publish_prepare` bullet, says the conditional block's requirement is discharged verbatim as `FILTER_SCOPE_SENTENCE` (paraphrase of the bullet's last clause).
- After the twin, the constant holds N1 with no mark, so "discharged verbatim" stops describing it, for the same reason as on main.
- The requirement still holds: `filter_scope` carries N1 to the dialog, and `to_query` never sends the filter.

**ADV-2026-12-14-04 item 1's block is untrue in three clauses on the branch:**
- **A1.** The italic line's "Appended in strings-g-n1-filter-scope-sentence": on the branch the twin appends it.
- **A2.** "since strings-g-n1-filter-scope-sentence it holds": G-N1 is not on the branch, and the twin makes no merge of main.
- **A3.** "the export's summary says in words": no summary exists on the branch. The approval dialog's alert block says it, and so does the Export section's echo.

Placement: at the file's end, after the 2026-11-13 note. Nothing above it is edited, and the Status stays Proposed (it reads Proposed on the branch). See open point 2.

## §3. Fixtures
As G-N1's §3. The suite's fixture path is fixed in `export-view.mjs` (`FIXTURE`).

## §4. Tests and mutations

### 4.1 Tests that stay (names on the branch)
- **`PublishPanel.test.ts`:**
  - `matches frontends/shell/src-tauri/src/publish.rs::FILTER_SCOPE_SENTENCE exactly, Rust line-continuation collapsed`;
  - `Whole dataset with a filter on shows no filter sentence (U12)`;
  - `Current view shows the filter sentence with a filter on and not with it off`. Main's name ends ", while no summary is shown".
- **`publish.rs` tests:**
  - `the_current_view_scope_carries_the_filter_scope_sentence_only_with_a_filter_active`;
  - the_whole_dataset_scope_carries_no_filter_scope_sentence_with_or_without_a_filter. Main's is `…the_whole_file_filter_sentence_only_with_a_filter_active`.

### 4.2 The new test
- As G-N1's §4.2, byte-identical to PR 411's test, at the same place: the end of the describe block, after the pin test.
- Its precedent, `a disabled Current view shows the reason, and an available one shows none (UPP1)`, is on the branch.
- The one difference is in the RECORDED MUTATION comment: "put back to the Old as on main" is untrue on the branch once main holds the New. See open point 3.
- A record names this test text by the build commit's id (Round 25 item 2).

### 4.3 The mutation
M-N1 is as G-N1's §4.3: the Old restored in both copies, each literal as on release/v0.2 before the piece.
- It must fail: the new test, at its equality assertion.
- It must leave green: every test of §4.1. Each names the constant, and the copies stay equal.
- How it is read (Round 25 item 2):
  1. Apply it to the build commit's tree.
  2. Run `PublishPanel.test.ts` with vitest, and the two host tests of §4.1 by name with cargo.
  3. Record each failure by test name, with the build commit's id.
  4. Revert.
- No record calls a `verify-mutation` run an observation of a mutation.

### 4.4 The e2e series
`frontends/shell/e2e/export-view.mjs` (`npm run e2e:export-view`, in the branch's `package.json`), once, at the build head, in its own port turn.
- **EV4** asserts that the host's real **approval payload** `filter_scope` equals the literal read from `publish.rs`, through the same capture as the pin test.
- **The environment differs from G-N1's §4.4.** The branch's e2e folder has no `SPATIAL_E2E_OWN_STORE` (Grep: no hit). `SPATIAL_E2E_CDP_PORT` exists (`lib.mjs`). The suite prepares and never executes, so no audit line is written. The store and the build are open point 7.
- No other suite reads N1: `publish.mjs` and `selection.mjs` assert null.

## §5. Predictions · declared unchanged · invalidators · falsification · gaps
As G-N1's §5, with these differences:
- **Declared unchanged:**
  - `to_query`, `filter_scope_sentence`, `row_scope_sentence`, `PublishPromptData`, `prepare_with_progress` and `prepare_with_query`;
  - `execute_with_progress`, `ShellApproval` and the typed-phrase check;
  - `PublishDialog`, the echo's condition and `executeInStagedScope`;
  - every command and `capabilities/`;
  - kernel, engine, protocol;
  - every ADR but ADR-024's appended note.
- **Invalidators:**
  1. "whose bounding box meets", or the advisor's branch equivalent, is untrue against the branch's `Dataset::build_sql`. The words go to the advisor before the build commit (ADV-2026-12-14-01 item 2).
  2. Replaced by §2.8 and open point 2.
  3. As G-N1's 3 to 6, with 4 read on release/v0.2 and the PRs into it.
  4. New: a conflict with release/v0.2's movement, or any commit that merges main.
- **Falsification:** as G-N1's, with E-CV failing at EV4 on the payload.
- **Declared gaps:**
  - **D-1** (B5) and **D-2** (B7): as G-N1's.
  - **D-3:** does not arise; dropped.
  - **D-4** (B8): the prepare seam.
  - **D-5:** the map moves while the picker or the dialog is open. C1 holds (B2).
  - **D-6:** replaced. Main holds the New since 614b2bd9.
  - **D-7, new:** no test renders N1 in the dialog's DOM. `PublishDialog.test.ts` has `filter_scope: null` only, and EV4 reads the payload.
  - **D-8, new:** what `checkStagedScope` compares was not read. C1 and C2 do not rest on it.

## §6. Instruments
As G-N1's.

## §7. Declared values and ceilings
- **Ceiling:** at most 100 changed lines over at most 6 files, the form excepted.
  - ADR-024 is declared from the start, if open point 2 is (a).
  - The e2e README may enter as G-N1's §2.7 says, by an amendment, within the same 100.
  - An overrun is class 8, and this line is never edited to match.
- **Counted** by `git diff --numstat $(git merge-base origin/release/v0.2 HEAD) HEAD`, read at a named commit.
- **The 6 files:** `publish.rs`, `types.ts`, `PublishPanel.test.ts`, `KNOWN-LIMITATIONS.md`, `MANUAL-WALKTHROUGH.md`, and `docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md`.
- **Estimate:**

| file | in | out | lines |
|---|---|---|---|
| `publish.rs` (literal 1/2, comment 3/4) | 4 | 6 | 10 |
| `types.ts` (literal 1/2, comment 3/4) | 4 | 6 | 10 |
| `PublishPanel.test.ts` | 5 | 0 | 5 |
| `KNOWN-LIMITATIONS.md` (item, comment) | 2 | 2 | 4 |
| `MANUAL-WALKTHROUGH.md` (G8) | 1 | 1 | 2 |
| ADR-024 (the block) | 6 | 0 | 6 |
| **total** | **22** | **15** | **~37** |

## §8. Block-on-sight
As G-N1's items 1 to 11, with these differences:
- Item 1: the form is the twin's, and the span check is release/v0.2's.
- Item 6: item 8 as ruled under open point 1.
- Item 7: G8 only; G16 and M8 are not touched.
- New items:
  - 12: any commit that merges main;
  - 13: ADR-024 beyond the ruled block, or anything above it edited;
  - 14: the kept last three lines of the host doc comment, or the kept tail of the `types.ts` comment, changed.

## §9. Gates
- **Form read:** open point 6.
- **Build gates: architect and reviewer, both full.** Each reads `origin/release/v0.2...HEAD` (three-dot), from the twin branch's merge base with origin/release/v0.2. Each checks, against the branch code:
  - each clause of N1, case by case as §2.1;
  - each clause of item 8's ruled New;
  - G8's span;
  - both doc comments;
  - ADR-024's block, compared byte for byte with the ruled fence.

  Each also says whether the e2e README is out. The reviewer checks `<date>`, `<piece>`, the ceiling and the mutation's record.
- **Posture.** Each build gate states, in so many words, "changes nothing", "changes" with where, or "cannot say", for each of:
  - (a) what docs/09 covers. On the branch the sentence sits inside the approval dialog itself. The approval (typed phrase, `ShellApproval`, grant, audit) is not touched; only the display text of `filter_scope` is.
  - (b) how the data plane admits a consumer (ADR-019, ADR-020). No data-plane code is touched.
  - (c) what the page is allowed to call: the app's commands and the files under `capabilities/`. Neither is touched.

  Any sentence other than "changes nothing" goes to the advisor, who takes it to the human (ADV-2026-12-14-01 item 6).
- **Checks:**
  - `npm ci` and `npm run verify` in `frontends/shell` on the branch;
  - the shell crate's cargo tests;
  - the worker runs `node scripts/plan/verify-cites.mjs` in the foreground, with its exit code, before the build gates. KNOWN-LIMITATIONS and the walkthrough are touched (ADV-2026-12-12-27 item 6). Whether the script exists on the branch is taken from the G-ST twin form; I did not check it;
  - the CI that runs on a PR into release/v0.2 (open point 8);
  - M-N1;
  - `export-view.mjs` in the series.
- **No merge of main.** The advisor merges.

## §10. Amendments
(Opens empty.)

## Open points
1. **Item 8's New on the branch.**
   - Place: `KNOWN-LIMITATIONS.md` item 8 and its comment's appended sentence.
   - The choice:
     - (a) The advisor words a branch New from the **branch's Old**. It changes only two sentences: the Current view sentence (to quote N1, copied by script, naming both the Export section and the dialog) and "Rows you filtered out of the map are in the bundle" (to the rows fact, with the extent given in **the approval dialog's Row scope line**). The Whole dataset sentence stays as the branch has it, which is true. The comment's cite parenthesis names that ruling.
     - (b) G-N1's New byte for byte. It carries U1 to U3.
     - (c) Change only the Current view sentence, keeping the untrue "Rows you filtered out…".
   - Recommendation: (a). I propose no words.
2. **ADR-024's note on the branch.**
   - The choice:
     - (a) The advisor rules a branch block of the same shape, with A1 to A3 made true of the branch. It is declared in this form from the start, as the 6th file, not by a later class 9, and placed after the 2026-11-13 note.
     - (b) No note. "Discharged verbatim" is then left untrue on the branch.
     - (c) ADV-2026-12-14-04 item 1's block byte for byte. It carries A1 to A3.
   - Recommendation: (a), with the advisor confirming ADV-2026-12-14-04 item 2's reading for the branch: the note records the constant's text, not a change in how an export is approved.
3. **The new test's RECORDED MUTATION comment.**
   - Place: `PublishPanel.test.ts`, over the new test.
   - The choice:
     - (a) PR 411's comment with "put back to the Old as on main" replaced by "put back to the Old as on release/v0.2 before this piece". These are the worker's words, not the human's, so they apply with no re-gate, and the PR body lists them.
     - (b) Byte-identical to main's. Untrue on the branch.
   - Recommendation: (a). The test's name and body stay byte-identical to PR 411's.
4. **The kept tail "shown BEFORE any host round-trip only"** in `types.ts`.
   - The choice: (a) keep it byte for byte, as §2.2 does, and name it as a lead for the docs lane; (b) reword it in this piece.
   - Recommendation: (a). It is not untrue, and it is outside N1.
5. **The piece name** in item 8's comment.
   - The choice: (a) `strings-g-n1-twin-on-release-v0-2`; (b) G-N1's name.
   - Recommendation: (a), as the G-ST twin's Amendment 1 item 10.
6. **"Whose bounding box meets" on the branch, before code.**
   - The choice:
     - (a) A narrow architect read, at the form's commit, of the branch's `Dataset::build_sql` (`engine/src/stream.rs`) and its use by the publish stream. ADR-024's Decision text is already read (§2.8).
     - (b) The build gates only.
   - Recommendation: (a). ADV-2026-12-14-01 item 2 puts the words before the commit.
7. **The series' store and build.** The branch has no `SPATIAL_E2E_OWN_STORE`.
   - Recommendation: the custodian names in the tester's brief the store and the build of the twin's head, as for the G-ST twin's series, under the standing launch-brief lines.
8. **CI on a PR into release/v0.2.**
   - Recommendation: as the G-ST twin's Amendment 1 item 14. The custodian names the runs, and the worker's foreground cite check stands where the governance job does not start.
9. **The lines that will differ at the final merge of release/v0.2 into main:**
   - the host comment's third line;
   - the `types.ts` comment's third line;
   - the test comment;
   - item 8 and its comment;
   - the ADR-024 block.

   Recommendation: declare them in the form, settled at that merge, as the G-ST twin's Amendment 1 item 10.


## Amendment 1 — 2026-12-14 — the custodian's, in the form's own commit, under ADV-2026-12-14-10: the draft taken; its nine open points answered; G-N1's form named; five files, no ADR-024 note

*Made in the form's own commit, before any outcome. Everything above this amendment is the section of the architect's filed draft (`state/drafts/2026-12-14-the-filter-scope-sentence-g-n1-twin-on-release-v0-2-architect-draft.md`) that begins at its title and ends before the separator above its list of files read, byte for byte, but for two changes: the title drops the words "The draft: "; and the test name the_whole_dataset_scope_carries_no_filter_scope_sentence_with_or_without_a_filter, which names a test that release/v0.2 holds and main does not, stands without its code marks at its two places (§0.3 and §4.1), since the test-claims check reads names so marked against main's tests. Where the text above leaves a choice open, the answer below binds. The ruling is filed at `state/directives/2026-12-14-advisor-ruling-adv-2026-12-14-10-g-n1s-twin-item-8s-words-for-the-branch-no-adr-024-note-the-form-may-be-written.md`; each item below names the ruling's item. The fences below are copied from it by script.*

1. **G-N1's form** (item 7). Wherever this form says "as G-N1's", "G-N1's §" or "G-N1's form", it names `governance/forms/frontends/G-N1-FILTER-SCOPE-SENTENCE-PREREGISTRATION.md` as it stands on main at f70dc4c2ece3e2a8b177a9d3beb39bb988f17596, with its Amendments 1 to 3. A later amendment to that form changes nothing of this one.
2. **Open point 1: (a)** (item 1). Item 8's New on the branch is the branch's Old (§2.3) with two sentences changed, in the advisor's words, not the human's; every other sentence of the item stays as the branch has it.
   - The Current view sentence. Old:

````text
With **Current view** chosen, the Export section and the approval dialog both show a sentence, marked **[P6 placeholder]**, saying that the bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1).
````

     New, with N1 inside it copied by the worker's script from its filed source (§0.1), never typed:

````text
With **Current view** chosen and a filter applied, the Export section and the approval dialog both show the sentence *"This export uses the map extent, not your filter. It can include features your filter hides."*
````

   - The rows sentence. Old:

````text
Rows you filtered out of the map are in the bundle.
````

     New:

````text
Rows your filter hides are in the bundle when they fall in the chosen scope: under **Whole dataset**, all of them; under **Current view**, those whose bounding box meets the extent given in the dialog's row-scope line.
````

   - The sentence appended to the item's comment, placed as §2.3 says, with `<date>` the day the twin's worker writes it and `<piece>` `strings-g-n1-twin-on-release-v0-2` (item 3):

````text
Revised <date> by <piece>: the Current view sentence is the human's own words, block (ii) N1 of the sitting of 2026-12-05 without the word "current" (ADV-2026-12-06-14 item 2, approved by the human), with no mark (OPEN-5 (a)); the item's changed words are the advisor's (ADV-2026-12-14-10 item 1), not the human's.
````

   - "whose bounding box meets" stands on the architect's read of item 4 (this amendment's item 5). If that read finds it untrue on the branch, or cannot say, the words go to the advisor before the build commit.
3. **Open point 2: (b)** (item 2). The twin appends no note to ADR-024 and does not touch it. The gap, declared in the ruling's words: after the twin, "discharged verbatim" in ADR-024's Decision no longer describes the constant on the branch; main's note of 2026-12-14 records the same fact for main; whether v0.2 carries such a note is the human's to say. That question is reserved for the human (item 9).
   - §2.8's block, open point 2's (a) and (c), §5's "every ADR but ADR-024's appended note", §7's sixth file and the ADR-024 row of its estimate, §8's item 13 and §9's check of ADR-024's block are read with this. The piece has five files: `publish.rs`, `types.ts`, `PublishPanel.test.ts`, `KNOWN-LIMITATIONS.md` and `MANUAL-WALKTHROUGH.md`. Every ADR is declared unchanged, and block-on-sight item 13 is any change to ADR-024. The ceiling stays at 100 changed lines, now over at most five files.
   - A build gate that reads this gap as a finding names it. It is answered by this item and does not hold the piece.
4. **Open points 3, 4 and 5: (a) each** (item 3). The new test's RECORDED MUTATION comment is PR 411's with "put back to the Old as on main" replaced by "put back to the Old as on release/v0.2 before this piece". The kept tail in `types.ts` stays byte for byte and goes to the docs lane as a lead. The piece's name in item 8's comment is `strings-g-n1-twin-on-release-v0-2`.
5. **Open point 6: (a)** (item 4). The architect reads the branch's `Dataset::build_sql` (`engine/src/stream.rs`) and its use by the publish stream narrowly, at this form's commit, before any code. Its report is filed before the build.
6. **Open points 7 and 8: as recommended** (item 5). The tester's brief names the store and the build of the twin's head and carries items 1 and 3 of ADV-2026-12-13-28. The custodian names in the worker's brief the CI runs that start on a pull request into release/v0.2; where the governance job does not start, the worker's own foreground run of the cite check before the build gates stands for it (ADV-2026-12-12-27 item 6). One series: `export-view.mjs` once at the twin's head (§4.4).
7. **Open point 9: declared** (item 6), without the ADR-024 block. These lines will differ from main's at the final merge of release/v0.2 into main, and are settled then, not now: the host comment's third line; the `types.ts` comment's third line; the test comment; item 8 with its comment.
8. **The rest of the draft stands** (item 7): N1 in both copies, byte for byte from the human's approved text; the two doc comments with the branch's own tails; the walkthrough's G8 span as on main; the new test; the mutation; one run of the export-view suite at the head; the gaps D-7 and D-8.
9. **The gates** (item 8). The full form and both build gates, each reading the range from release/v0.2 (§9), each giving the three posture sentences in so many words. On this branch the sentence shows inside the approval dialog; the human's approval covers that, and the piece changes nothing of the dialog beyond N1's sentence (ADV-2026-12-06-14 item 8). Any sentence but "changes nothing" goes to the advisor, who takes it to the human. Nothing is merged from main into the branch, and the advisor checks and merges the twin (ADV-2026-11-26-21 item 1).
10. **Reserved** (item 9): whether v0.2 carries an ADR-024 note. Nothing else.
11. **Base.** At this commit release/v0.2 is at 4c7f9dd553866f8291b9780634bd23f614168ed1 (git rev-parse, after a fetch). The span check of the Order's step 2 reads it, with the open pull requests into release/v0.2.

## Amendment 2 — 2026-12-14 — the custodian's closing amendment: the head that merges, its gates, series and CI, case B9 and the cite check's corrections

*Records only: references and hashes. Nothing above is edited.*

1. **The head that merges:** 44bbdd5cc67f17ac2295c6ad49e2b2ea482c182c (tests 80df6cc47dc667da2014cf39fe7a1c35d5bb1d50), PR 413 into release/v0.2. The merge base with release/v0.2 is 4c7f9dd553866f8291b9780634bd23f614168ed1 (Amendment 1), and release/v0.2 is still there. The twin changes 5 paths. The open pull requests into release/v0.2 are #413 and #414, and #414 shares none of its paths with #413. All by the custodian's script (git and gh, at this filing; ADV-2026-12-12-25 item 8).
2. **The build gates** (§9): the architect, PASS WITH NOTES, `state/consults/gates/2026-12-14-strings-g-n1-twin-on-release-v0-2-build-architect.md` (sha256 65cd539ce08a9542e0a936195606b90da549ecaf9e782a08300312917a02266e), gate-log row 1122; the reviewer, PASS WITH NOTES, `state/consults/gates/2026-12-14-strings-g-n1-twin-on-release-v0-2-build-reviewer.md` (sha256 256375c19ac6829388d3b27e364046fa1fdbb939db80b50263685a5cfd214626), row 1123. Both on main at 6ec6928c942289ed4c8f402b8e03567b8f760702.
3. **Case B9** (the architect's F1): named, with the reading under which C1 holds, in PR 413's body as edited (sha256 of the body 7de468ad97258b25994a688f0e41272aa6bc845ee4a876cfc5f9f784fe5d6c1d), by reference to the architect's report, its item 1 and §9. The advisor is told in the merge request.
4. **The cite check** (the reviewer's findings 1 and 2): the reviewer's replacement words stand in PR 413's body, byte for byte; the exit code is shown by Governance CI run 49365953129 (pull_request, at 44bbdd5c, success).
5. **The series** (§9; Amendment 1 item 6): `export-view.mjs` once at 44bbdd5c, PASS, 4 of 4, in `state/consults/gates/2026-12-14-strings-g-n1-twin-on-release-v0-2-e2e-tester-report.md` (sha256 270e4132ce17436700fbabb4ebfa76474e811a674b2332f023b07e9c4b373fa2), on main at 36ac496e22406bd47c6fb64beb92654f005f1f47.
6. **CI at 44bbdd5c** (§9). All ten runs ended in success (gh run list, at this filing):
   - on the pull request: 49365953107 (Rust fmt), 49365953121 (Ported notices), 49365953128 (DCO sign-off), 49365953129 (Governance CI — plan, queue, site), 49365953280 (Exposure scan), 49365953301 (Product CI — shell);
   - on the branch's push event: 49362960352 (Product CI — shell), 49362960489 (Governance CI — plan, queue, site), 49362960629 (Ported notices), 49362960636 (Rust fmt).
7. **ADR-024** (the architect's F2): the declared gap, answered by Amendment 1 item 3 and reserved to the human by its item 10.
8. **The worker's report:** `state/consults/gates/2026-12-14-strings-g-n1-twin-on-release-v0-2-build-worker-report.md` (sha256 4913a483b884e7c04aa3e8a38dc5356f7af92077e9009532ef0f09109d03747f), on main at 2c7194bacaa8c93092a65e82cedca240e4d577ee.

## Amendment 3 — 2026-12-15 — class 1, the closing amendment of the release-in at 803a5f6e

*Post-result amendment. References and hashes only. Nothing above is edited.*

1. **The head that merges** is 803a5f6e641c535d71e6deb4d5c4af00179acb22 on cut/strings-g-n1-twin-on-release-v0-2, PR 413 into release/v0.2. After the base 4c7f9dd553866f8291b9780634bd23f614168ed1, release/v0.2 changed two of the piece's five paths, the walkthrough and `PublishPanel.test.ts`, by PR 418's merge 53067778973c9ea0cf23896239be59f558d0e6ec (G-Y4's twin). The worker took release/v0.2 at 53067778973c9ea0cf23896239be59f558d0e6ec in by the merge commit 803a5f6e641c535d71e6deb4d5c4af00179acb22, parents 44bbdd5cc67f17ac2295c6ad49e2b2ea482c182c (Amendment 2 item 1) and 53067778973c9ea0cf23896239be59f558d0e6ec, git's own merge with no conflict (ADV-2026-12-15-02 item 3; ADV-2026-12-15-10 item 4). No commit merges main (§8 item 12). The open pull requests into release/v0.2: #413 alone (gh, at this filing).
2. **The evidence,** each filed with this amendment, by its path and the sha256 of its bytes as filed:
   - the release-in worker, no row: `state/consults/gates/2026-12-15-strings-g-n1-twin-on-release-v0-2-release-in-worker-report.md`, sha256 fcc3ae844141f075776d302099f0fbe00567725861aa44b69a40d2e75c726915;
   - the custodian's check at the merged head: `state/consults/gates/2026-12-15-strings-g-n1-twin-on-release-v0-2-release-in-the-custodians-check-output.md`, sha256 d6558c3e3e119a8b6037f52f724daa09ae3847b70d10028e159b4016dc4e1dab;
   - the reviewer's narrow read (row 1141): `state/consults/gates/2026-12-15-strings-g-n1-twin-on-release-v0-2-release-in-narrow-read-reviewer.md`, sha256 12cfb71b547598f9a41253d1cffe9374ad9b045860d132168b7a912d9b857e9d.
3. **The check** at the merged head ends "RESULT: every line holds". Its lines 1 and 3 hold, so the series is not run again (ADV-2026-12-12-25 item 5, applied as ADV-2026-12-15-02 item 3 has it).
4. **The narrow read,** the reviewer's, PASS, gate-log row 1141, has no finding. It finds git's own merge, no line by hand, no other commit, the piece's five paths unchanged, the walkthrough and the test file holding together, no id twice by the merge, and N1 as at 44bbdd5c. It says "changes nothing" for (a), (b) and (c).
5. **CI at 803a5f6e641c535d71e6deb4d5c4af00179acb22,** each run completed with success, read by gh before filing: on the pull request: 49532220637 (Ported notices), 49532220701 (Governance CI — plan, queue, site), 49532220714 (Product CI — shell), 49532220821 (Rust fmt), 49532220867 (Exposure scan), 49532220879 (DCO sign-off); on the branch's push event: 49532211617 (Product CI — shell), 49532211668 (Ported notices).
6. **The human's approval** of ADV-2026-12-14-13 (N1 in v0.2; case B9 into KNOWN-LIMITATIONS) is filed at 861d8efee5f249e5898cad9e56e1adc4753c741d. ADV-2026-12-15-10 item 4 places the KNOWN-LIMITATIONS piece after this merge.
7. **The PR body** names the release-in and this amendment.
8. **Next:** the merge request to the advisor.
