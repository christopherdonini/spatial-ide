*The evidence-reader's extraction of the Old texts as the two strings drafts list them, G-ST and G-N1, the input of the span checks that ADV-2026-12-06-40 orders before each strings form. Filed by the custodian from the agent's final message, received before 2026-12-06T11:34:57Z (date -u, the hold note), with the harness's two-space indent removed (9853 bytes, sha256 3793029c39f17b440f981eb872c8fbb4d9ee543c39bbb6cf4e0c57094671437e); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T11:33:14.259Z to 2026-12-06T11:33:57.519Z, the model claude-sonnet-5-5 only (4 records); tool_use items Read 4, SubagentHandback 1 as the script counts them over the records; no entry against the main checkout. No call refused.*

---

**Status:** complete. I read both named files whole. Nothing else was opened and no call was refused.

G-ST is `state/drafts/2026-12-06-the-status-line-words-c-1-c-2-w1-and-w2-full-form-architect-draft.md` (read at main cec27a45, per its own text). G-N1 is `state/drafts/2026-12-05-n1-filter-scope-sentence-with-known-limitations-item-8-full-form-architect-draft.md` (read at main 4c949646, per its own text). All paths below are as the drafts name them, and the text inside each block is byte-copied from the draft's fenced quote.

**Findings (one block per string, draft order, G-ST first)**

G-ST names four changed strings, C-1, C-2, W1 and W2, all in §0. I added three more blocks (the "§4 test literal" ones) for the C-1 Old literals that the §4 test table lists. G-ST names no walkthrough or KNOWN-LIMITATIONS Old text as a quote. See Unclear.

````
=== BEGIN G-ST | C-1 | §0 | frontends/shell/src/residency/residencyStatus.ts residencyStatusText; src/residency/residencyStatus.test.ts (tests "candidate, within budget: ...", "candidate-within-budget, settled: 'complete' ..."); src/residency/candidateArmSession.refusal.test.ts (SR-A4, SR-A-apply-success); src/residency/candidateArmSession.test.ts (U-FL3); src/residency/candidateArmSession.mintWindow.test.ts (COMPLETE_TEXT, needs no change); e2e/open-fills-fit-view.mjs (WITHIN_BUDGET_TEMPLATE, WITHIN_BUDGET_PATTERN); e2e/layout.mjs HELD (WITHIN_BUDGET_PATTERN); e2e/regression.mjs HELD (FIND_WITHIN_BUDGET_PATTERN); candidateArmSession.ts HELD (five comments quoting the full Old, §7); MANUAL-WALKTHROUGH.md rows K3, L1, L6, M7, M15, M16 and Part L's "If anything deviates" paragraph; QUICKSTART.md §3; KNOWN-LIMITATIONS.md item 7
Showing all ${status.residentFeatureCount} features in view
=== END
=== BEGIN G-ST | C-2 | §0 | frontends/shell/src/residency/residencyStatus.ts residencyStatusText; residencyStatus.test.ts (the NO honest total test, Item A, Item B tests); candidateArmSession.refusal.test.ts (OVER_BUDGET const; SR-A3, SR-C, SR-C2); MANUAL-WALKTHROUGH.md rows K2 (Judge line), L6, M7; QUICKSTART.md §3; KNOWN-LIMITATIONS.md item 7
Showing ${status.residentFeatureCount} features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail.
=== END
=== BEGIN G-ST | W1 | §0 | frontends/shell/src/residency/residencyStatus.ts FIRST_LOOK_FAILED_NO_FRAME_TEXT (and its doc comment); candidateArmSession.refusal.test.ts (const W1; SR-B2-open); residencyStatus.test.ts (RS-F1, local consts); frontends/shell/src/App.streamFailure.test.tsx (const W1, APP-SR1); KNOWN-LIMITATIONS.md item 56 (paraphrase only, per the draft)
const FIRST_LOOK_FAILED_NO_FRAME_TEXT = "The data for the map failed to load. Open the file again to retry.";
=== END
=== BEGIN G-ST | W2 | §0 | frontends/shell/src/residency/residencyStatus.ts FIRST_LOOK_FAILED_TEXT (and its doc comment); candidateArmSession.refusal.test.ts (const W2; SR-B2-apply); residencyStatus.test.ts (RS-F1, local consts); KNOWN-LIMITATIONS.md item 56 (paraphrase only, per the draft)
const FIRST_LOOK_FAILED_TEXT = "The data for this view failed to load. Pan or zoom to retry.";
=== END
=== BEGIN G-ST | C-1 (§4 test literal, N=42) | §4 | frontends/shell/src/residency/residencyStatus.test.ts (tests "candidate, within budget: 'Showing all {N} features in view'" and "candidate-within-budget, settled: 'complete': byte-identical ...")
Showing all 42 features in view
=== END
=== BEGIN G-ST | C-1 (§4 test literal, N=3) | §4 | frontends/shell/src/residency/candidateArmSession.refusal.test.ts (SR-A4 "after a settled view, a pan to one tile refused twice: the same"; SR-A-apply-success)
Showing all 3 features in view
=== END
=== BEGIN G-ST | C-1 (§4 test template, ${FEATURES}) | §4 | frontends/shell/src/residency/candidateArmSession.test.ts (U-FL3 "when every covering stream of that plan completes, ...")
`Showing all ${FEATURES} features in view`
=== END
````

G-N1 has one changed string, N1. The draft quotes its Old as two copies, plus a rendered form and two documentation texts.

````
=== BEGIN G-N1 | N1 (copy 1, host) | §2.1 | frontends/shell/src-tauri/src/publish.rs FILTER_SCOPE_SENTENCE (and its doc comment, §2.4); frontends/shell/src/publish/PublishPanel.test.ts (pin test, by constant name, no literal); publish.rs tests the_whole_dataset_scope_carries_no_filter_scope_sentence_with_or_without_a_filter and the_current_view_scope_carries_the_filter_scope_sentence_only_with_a_filter_active (RECORDED MUTATION comments hold the old words, §2.5); frontends/shell/e2e/export-view.mjs (E-CV EV2/EV4 "Observed at 5b19111..." header lines; readFilterScopeSentence reads the literal from publish.rs)
pub const FILTER_SCOPE_SENTENCE: &str =
    "[P6 placeholder] this bundle format cannot record a row predicate (ADR-017 \
     §8, bundle_version 1); publishing publishes the viewport extent, not your filter";
=== END
=== BEGIN G-N1 | N1 (copy 2, panel echo) | §2.1 | frontends/shell/src/publish/types.ts FILTER_SCOPE_SENTENCE (and its doc comment, §2.4); PublishPanel.test.ts pin test
export const FILTER_SCOPE_SENTENCE =
  "[P6 placeholder] this bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1); publishing " +
  "publishes the viewport extent, not your filter";
=== END
=== BEGIN G-N1 | N1 (as it renders) | §2.1 | derived from the two copies above; the draft takes it from the sitting script's N1 bullet (state/drafts/sitting-script-2026-11-24.md)
[P6 placeholder] this bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1); publishing publishes the viewport extent, not your filter
=== END
=== BEGIN G-N1 | N1-KL8 (KNOWN-LIMITATIONS item 8 on main) | §2.3 | KNOWN-LIMITATIONS.md item 8 (the item's line and its correction line; the following HTML source comment is not reproduced by the draft)
8. **A filter is never part of what is published.** The bundle format cannot record a row filter, so the app does not send one. With a filter applied, **Export interactive map…** still exports the current view or the whole file, unfiltered. With **Current view** chosen, the Export section and the approval dialog both show a sentence, marked **[P6 placeholder]**, saying that the bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1). With **Whole dataset** chosen, neither shows it, and the dialog's row-scope line says the whole file, every row the dataset contains. Rows you filtered out of the map are in the bundle. A bundle that carries a filtered subset is `bundle_version` 2 and does not exist yet.
   *Corrected 2026-10-10: this item used to say that publishing with a filter applied is refused. That was wrong, for v0.1.0 too: the export goes through, without the filter.*
=== END
=== BEGIN G-N1 | N1-G8 (walkthrough row G8 span) | §2.5 | frontends/shell/MANUAL-WALKTHROUGH.md row G8 (expected outcome; Part G table)
a placeholder sentence beginning **"[P6 placeholder] "**, saying this bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1) (`publish.rs::FILTER_SCOPE_SENTENCE`).
=== END
````

**Counts**
- G-ST: 7 blocks. They are the 4 changed strings (C-1, C-2, W1, W2) plus 3 §4 test-literal blocks. 0 have `NO OLD TEXT`.
- G-N1: 5 blocks. They are copy 1, copy 2, the rendered form, KL item 8 and the G8 span. 0 have `NO OLD TEXT`.

**Unclear** (I did not resolve any of these)
- G-ST §0, "The arm with a total" (in §2): this sentence is quoted verbatim, but the draft says it is not changed, so I made no block for it.
- G-ST §0, W1 and W2: the Old is given as the whole constant line (`const ... = "...";`), not as the string alone. The New lines are not copied, as you asked for Old only.
- G-ST §4, C-1 and C-2 test rows: the Old is given only by reference ("as above", "C-2 Old (N=900)", "Old + suffix", "the Old constants' text", "Old texts"). Only the three C-1 literals above are quoted.
- G-ST §4, `e2e/open-fills-fit-view.mjs`, `layout.mjs` and `regression.mjs`: the Old is given as "Old template" or "anchored regex of the Old", with no bytes quoted.
- G-ST "The walkthrough gap" section (rows K2, K3, L1, L6, Part L paragraph, M7, M15, M16) and "Other documents" (QUICKSTART §3, KNOWN-LIMITATIONS items 7 and 56): the draft names them as holding Old text but quotes none of it. It says only "C-1 Old" and similar.
- G-ST §7, "Comments in scope": the Old text of these comments is not quoted. They are the doc comments of both constants, the `residencyStatusText` block comment, the Item B paragraph, the `ResidencyStatusEvent` doc and the test and e2e comments. Five comments in `candidateArmSession.ts` (held) quote "the full Old C-1", also unquoted.
- G-N1 §2.4, doc comments on `FILTER_SCOPE_SENTENCE` in `publish.rs` and `types.ts`: the draft says they "are not quotes" and paraphrases their old content ("a P6 placeholder", "every byte after it is unchanged"). No Old bytes are given. Only the draft's replacement is quoted.
- G-N1 §2.1 versus the rendered form: the rendered form comes from the sitting script's N1 bullet ("copied; one space at the join"). I copied it as the draft quotes it. The draft does not say whether it is byte-identical to the two literal copies after joining.
- G-N1 §2.5 and §2.3, appended HTML comment and new test name ("FILTER_SCOPE_SENTENCE is the human's block (ii) N1 words"): these are additions with no Old text. I made no blocks for them.
- G-N1 §2.5, e2e README (publish and export-view entries): the draft says they hold no old words. MANUAL-WALKTHROUGH rows G1, G3 and M8 refer to "filter-scope sentence" without quoting it.

**Coverage:** I read both files whole (G-ST 428 lines, G-N1 349 lines). I opened nothing else.

REPORT PATH: state/consults/2026-12-06-the-strings-pieces-g-st-and-g-n1-the-old-texts-as-the-drafts-list-them-evidence-reader.md
Refusals: none
