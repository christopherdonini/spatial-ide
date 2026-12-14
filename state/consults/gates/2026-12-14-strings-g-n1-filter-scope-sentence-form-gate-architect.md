# G-N1's form: the architect's form gate at cafa0e65: PASS WITH NOTES; invalidator 2 met (a dated ADR-024 note), D1 words for an Amendment 1; to the advisor, no code before the answer

*Filed by the custodian. The report of the architect (Opus), the form gate of the node, attempt 1, on the form `governance/forms/frontends/G-N1-FILTER-SCOPE-SENTENCE-PREREGISTRATION.md` as committed at cafa0e65 (ADV-2026-12-14-01 item 6); read only, in a read worktree of main at that commit; its words go to the advisor before any commit (ADV-2026-11-27-10 item 2); by the facts script its first call was at 2026-12-14T12:08:11.990Z and its last at 2026-12-14T12:15:36.653Z, on claude-opus-5-5 alone, its calls Read 78, Grep 66, SubagentHandback 1, none into the main checkout. Received before 2026-12-14T12:17:37Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (19293 bytes, sha256 b804d98e3ab76d1e1c2259246151398363fa1a0db75b3332c7d8d749d3582d0f). Nothing is changed.*

*Gate-log row 1113, PASS WITH NOTES, attempt 1. Its findings and its proposed words went to the advisor before any commit; the build waits for the answer on invalidator 2 (the form, section 0, step 4).*

---

VERDICT: PASS WITH NOTES — form G-N1 at cafa0e65 (detached main @ cafa0e6525934cc57292869b7413174341d2d694). Nothing fails on Correctness or Evidence. The clause "whose bounding box meets" is true. §5 invalidator 2 IS MET: ADR-024's "discharged verbatim" does not stay true against the New. Under the form's own words no code may be written until that is answered: the advisor rules on the note's words and the custodian files the class-9 amendment. There is one Documentation finding, words only.

## Check 1. ADR-024 and ADR-017 (§5 invalidator 2; ADV-2026-12-05-55 item 6)

- **ADR-024, Decision, the `binding_publish_prepare` bullet: does not stay true.**
  - The bullet says the filter-scope sentence is shown as the conditional block's requirement, verbatim: "discharged verbatim as\n  `FILTER_SCOPE_SENTENCE`" (byte-copied, marked verbatim).
  - "Verbatim" there names the text the constant carried. The code comments of the time called that text verbatim from `NEXT-CUT.md`'s conditional block. `governance/forms/frontends/PUBLISH-FILTER-SENTENCE-UNDER-WHOLE-DATASET-PREREGISTRATION.md`, its paragraph "The comments' claim", records that.
  - Since 2026-11-06 the constant carried that text after a `[P6 placeholder] ` prefix, every byte after the prefix unchanged.
  - After the build the constant holds N1, the human's sentence, and none of that text. So the "verbatim" clause becomes untrue.
  - The requirement itself still holds. `PublishScope::filter_scope_sentence`'s `ViewportBbox` arm, with a filter active, puts the constant into `PublishSummary.filter_scope`, and the New says in words that the export is not the filter.
  - ADR-024's other passage on the sentence (Decision, "Row scope: exactly ADR-017 §8's two shapes…"; the prompt "says so in the filter-scope sentence") stays true. The New's first sentence says so. That the prompt is now the summary is already recorded by the appended note of 2026-12-10.
- **ADR-017 §8: stays true.**
  - §8 names the filter `covering-bbox-intersects` and says it is neither SQL nor geometric intersection.
  - Nothing the New or item 8's New says contradicts that. Item 8 says "bounding box", not geometry, which agrees with §8's own warning.
  - The operation record's kinds (`Filter::WholeFile`, `Filter::CoveringBboxIntersects` in `kernel/src/bundle/mod.rs`, written by `Filter::to_json`) are untouched.
- **The dated note, words for the advisor** (not the human's words; `<date>` filled at the commit):

  Note <date> — `FILTER_SCOPE_SENTENCE` no longer holds the text it held when this ADR was filed: since strings-g-n1-filter-scope-sentence it holds the human's sentence N1 (ADV-2026-12-06-14 item 2, approved by the human), with no mark, so "discharged verbatim" in the Decision no longer describes it. The requirement the Decision names still holds: with a filter active under Current view, the export's summary says in words that the filter is not what is exported. Nothing else changes, and this ADR stays Proposed.

  Clause check, against the tree after the build as the form declares it:
  - "no longer holds the text it held": §0.1's New replaces the Old in both copies.
  - "with no mark": §8 item 4.
  - "the export's summary says in words…": `compose_summary` sets `filter_scope` from `filter_scope_sentence`'s `ViewportBbox` arm under `filter_active`. The New reads "not your filter".
- **A point for the advisor (Architecture).** An ADR amendment is a §B red line under `governance/AUTONOMY.md` §21a, first bullet. The appended note of 2026-12-10 went in on the human's approval of the advisor's draft. §5 invalidator 2 routes the note's words to the advisor only. Whether the human's approval is needed before this note is committed is the advisor's to rule. I do not choose.

## Check 2. "whose bounding box meets" (§5 invalidator 1)

- **TRUE at cafa0e65.** Under Current view, a row is in the bundle when its recorded bounding box meets the extent the summary's row-scope line gives, and no other row is. The rows a filter hides are no exception.
  - `PublishScope::to_query` (`frontends/shell/src-tauri/src/publish.rs`) sends `bbox` from the scope, with `filter: None`, `limit: None` and `bbox_crs: None`.
  - `publish_prepared` (`kernel/src/publish/mod.rs`) streams through `Dataset::stream_for_publish` (`engine/src/stream.rs`). Its plan, `StreamPlan::for_publish`, has `IndexUse::Off`.
  - So `Dataset::build_sql` takes the plain covering-bbox arm: four closed comparisons of each row's covering box against the extent. The values are bound in the producer, in the block whose comment says "Bbox intersection". No other condition is ANDed in, because no filter is sent.
- **Edges.**
  - A box that only touches the extent's edge is included: the comparisons are `<=` and `>=`. A point-sized box on the edge is included too.
  - A row whose covering box is NULL is not included, because SQL NULL comparisons are false. Such a row has no bounding box, so the words do not claim it.
  - "Bounding box" is the box the file records for each row: the `covering.bbox` columns, through `Dataset::covering`. It is not a box the app computes from the geometry. KNOWN-LIMITATIONS item 9 already says a `covering.bbox` is required.
  - A file whose recorded boxes are float32-rounded can differ from the geometry's own box only within rounding at the edge. An operator cannot observe that in ordinary use; I name it for the source comment.
- **Coordinate space: the dataset's own CRS.** It is the same space as the four numbers the row-scope line shows.
  - `to_query` sends `bbox_crs: None`, which means the dataset's own coordinates (its comment cites ADR-015 §7.3). `stream_inner`'s CRS check is skipped when that is None.
  - The page's box is an `AuthoritativeBbox`, documented "in the dataset's own CRS" (`frontends/shell/src/canvas/viewportBbox.ts`).
  - `row_scope_sentence` prints the same `JsBbox` f64 values with Rust `{}`, which writes the shortest decimal that reads back to the same value. So the numbers shown are the numbers compared.
- **The custodian's lead.** The form's sentence in §2.3's clause check ("rests on `build_operation`'s `covering-bbox-intersects`") is not right as it stands, as a ground.
  - `build_operation` (`kernel/src/publish/mod.rs`) only records the kind `Filter::CoveringBboxIntersects` in the manifest's operation.
  - The string `covering-bbox-intersects` is written by `Filter::to_json` in `kernel/src/bundle/mod.rs`, and in ADR-017 §8. `engine/src/index.rs` holds the same name in `ANSWERS_PREDICATE`.
  - The rows are chosen by `build_sql` in `engine/src/stream.rs`. The clause is true, but on that ground. This is finding D1.

## Check 3. The rulings, clause by clause

- **ADV-2026-12-14-01:**
  - item 1: met (§2.1 S5; D-3 names the node; §1).
  - item 2: met. The row sentence in §2.3 is byte-equal to the ruling's second fence. The rest of item 8's New is byte-equal to the refreshed draft's New, which I compared at its Item 8 New fence. The read of `build_operation` is in §9. The appended comment sentence is in §2.3.
  - item 3: met (§2.4 last line; §8 item 7).
  - item 4: met. The G8 and G16 New spans are byte-equal to the ruling's fences. The script copy and the untouched result logs are in §2.4 and §8 item 7.
  - item 5: met (§2.2, §2.5, §2.7, §4.2, §4.3, §7).
  - item 6: met (§9, §5 invalidator 6).
  - item 7: met (§9, the last bullet).
  - item 8: met (§0.1 "Whose words"; §8 item 9).
- **ADV-2026-12-05-55:**
  - item 2: met (D-1, with H6).
  - item 3: met (D-2).
  - item 4: met (§2.7). The README holds none of the Old's words; I searched for both of the Old's phrases.
  - item 5: met (§2.5; EV4 holds no literal).
  - item 6: met (§5 invalidator 2; §9). It is now triggered (Check 1).
  - item 8: met. The appended sentence cites it.
- **ADV-2026-12-06-40:**
  - item 1: met (Base).
  - item 3: met for main (§0.3, the re-run at the form's commit). The places on `release/v0.2` are named by the branch only and deferred to the twin, which ADV-2026-12-14-01 item 7 and this ruling's item 5 allow.
  - item 5: met (§9).
  - item 6: met (Turn).
- **ADV-2026-12-06-14 (the approved draft):**
  - item 2: met. The New is byte-equal to the first fence.
  - item 6: met (Base; §9 "The strings of the sitting").
  - item 7: met (§9 twin; D-6).
- **ADV-2026-12-12-08:**
  - items 1 to 3: met (§2.1 checked against the export as G3 built it; Mark none; Old and New for KL and the walkthrough).
  - item 7: met.

## Check 4. §2.1's cases at cafa0e65

- **S1: confirmed.** In `PublishControls` the button is disabled unless `summary` is set, and `summary` is set only while `answerIsCurrent` holds. `summaryInputsKey` includes `scope` with its box. `handleExportClick` sends `answer.inputs` with `summary_digest`. `ExportInputs::new` then builds the query from that scope through `to_query`. `export_with_progress` compares `compose_summary`'s digest, and `digest_summary` covers `row_scope`. C2: `filter: None` in both arms.
- **S2: confirmed.** The view-box subscription effect changes `currentKey` at once, so `summary` is null and the echo shows. The button is disabled.
- **S3: confirmed.** `scope` defaults to `"current"`. The echo's condition does not test whether Current view is available, so the echo shows. The button is disabled through `scope === "current" && currentDisabled`.
- **S4: confirmed.** A refused outcome gives a null `summary`, so the echo shows and the button is disabled.
- **S5: confirmed.** The summary effects run while `busy`, and `askSummary` refreshes `answer` with the new box.
- **S6: confirmed.** The key holds only the flag. `checkStagedExportScope` goes to `checkScope`, which compares `filterAsApplied` by value (`frontends/shell/src/workspace/scope.ts`). `scopeRefusal` then refuses before any export call.
- **S7: confirmed** by the doc of `PublishPanelProps.getViewBox`.
- **S8: confirmed.** The hooks are registered only under `import.meta.env.DEV`. `binding_publish_export_e2e_destination` is `#[cfg(debug_assertions)]` in `commands.rs` and in `lib.rs`'s handler list.
- **The picker's parent:** confirmed (`binding_publish_export`, `.set_parent(&window)`).

## Check 5. §2.2 to §2.5

- **Each Old is in its file once, and byte-equal:**
  - the `publish.rs` literal and its doc comment (above `FILTER_SCOPE_SENTENCE`);
  - the `types.ts` literal and the first four lines of its doc comment;
  - KNOWN-LIMITATIONS item 8's line;
  - walkthrough G8's span and G16's span. Each was found once, on G8's row and G16's row.
- **Each New's clauses are true.**
  - The host doc New: "reaches the summary only under…" holds by `filter_scope_sentence`'s only returning arm.
  - The types.ts kept condition matches `PublishControls`.
  - Item 8's clauses hold as §2.3 checks them. The rows clause holds per Check 2.
  - The comment's insertion point holds: it ends `publish.rs. -->`.
  - G8 and G16 New are true of the New.
- **Each place that stays has its reason.** I searched outside `state/` and `governance/` for both of the Old's phrases. They are found only in:
  - the two literals;
  - KL item 8;
  - G8;
  - `export-view.mjs`'s two Observed lines (history);
  - `formatPublishRefusal.test.ts`, another refusal's text.

  The doc of `PREPARE_CANCEL_KEY_PREFIX` and `client.ts` name the constant only. So does the RECORDED MUTATION comment above the current-view host test, which is history.

## Check 6. §4 to §8

- **The new test and M-N1.** M-N1 fails the new test at its equality: the types.ts Old is not the New.
  - Every test of §4.1 stays green. The pin test compares the two copies, which stay equal under M-N1. U12, the panel test and both host tests assert against the constant by name.
  - The New holds no `"`, `\`, `&` or `'`. So the pin regex in `PublishPanel.test.ts` and `readFilterScopeSentence` in `export-view.mjs` capture the one-line literal. The HTML-entity decoding in the render tests is not touched.
  - The publish.rs line is 4 + 1 + 92 + 2 = 99 columns.
- **§4.4 against `frontends/shell/e2e/README.md`: consistent.**
  - It matches the README's sections "Running it" and "The store of a launched app" (scratch store; `SPATIAL_E2E_OWN_STORE`; the port 9223 default; an inherited `SPATIAL_IDE_AUDIT_LOG` passed through as is).
  - It matches the README's "Export view spec": no export is run.
  - The New makes no sentence of the README untrue. The spec's "matched whole against the human's wording" was already untrue before this piece, of S-24 and of the old placeholder. That is a docs-lane lead, as §2.7 says.
- **Predictions and invalidators: complete for the change declared.**
  - No prediction can be edited after an outcome.
  - Invalidators 3, 5 and 6 can first be raised by the build gates, after the build. They then stop the merge, and their handling is already ruled. That is by design, not a defect.
- **§7.** The estimate is ~42 lines over a ceiling of 100. An ADR-024 note (~4 to 6 lines) fits as the seventh file.
- **§8.** Items 1 to 11 can each be checked by a gate, from the diff, the records or byte comparison.
- **Round 25.** Class 8 and class 9 are stated, and the `verify-mutation` wording is correct (§4.3, §8 item 11). The test-text and five-line rules do not apply.

## Check 7. Posture

Posture (a): changes nothing — the piece changes the words of one shown sentence, its doc comments, KNOWN-LIMITATIONS and walkthrough text, and possibly a dated ADR-024 note; no grant, approval, reversibility declaration or audit record that docs/09 covers is touched (§5 declared unchanged; §8 item 3).
Posture (b): changes nothing — no data-plane admission, origin, ticket or session code is in §7's files (ADR-019, ADR-020).
Posture (c): changes nothing — no Tauri command, handler list entry or file under `capabilities/` is in §7's files, and §8 item 3 blocks any such change.

## Findings

- **D1 — Documentation; must be fixed before the merge; words only; not needed before code.**
  - The problem: §2.3's clause check grounds "whose bounding box meets" in `build_operation`'s `covering-bbox-intersects`. `build_operation` only records the kind. The predicate that chooses the rows is `build_sql` in `engine/src/stream.rs`.
  - Old, found once in the form: "rests on `build_operation`'s `covering-bbox-intersects`, as read on 2026-12-05."
  - The form is append-only, so the fix is a §10 amendment, whole:

    Amendment 1 — class 3, a cite fix, before any code, on the architect's form gate at cafa0e65. §2.3's clause check grounds "whose bounding box meets" in `build_operation`'s `covering-bbox-intersects`, but `build_operation` (`kernel/src/publish/mod.rs`) only records the kind `Filter::CoveringBboxIntersects`, whose name `Filter::to_json` (`kernel/src/bundle/mod.rs`) writes. The rows are chosen by `Dataset::build_sql` (`engine/src/stream.rs`, reached through `Dataset::stream_for_publish` with `IndexUse::Off`), whose closed comparisons of each row's covering box with the extent, in the dataset's own coordinates, the form gate read and found to make the clause true.

  - These words go to the advisor before any commit (ADV-2026-11-27-10 item 2).
- **A1 — Architecture; the invalidator, not a defect of the form; must be answered before code.**
  - §5 invalidator 2 is met (Check 1). The note's words are given above, for the advisor.
  - Whether the human must approve the note (AUTONOMY §21a, first bullet) is the advisor's to rule.
  - Then the custodian's class-9 amendment comes before any code of it, and ADR-024 enters §7 as the seventh file.
- **Observations, no finding:**
  - The comment sentence appended to item 8 cites ADV-2026-12-05-55 item 8 for the advisor's words. The rows sentence's own source, ADV-2026-12-14-01 item 2, is not cited. The sentence is not untrue, and ADV-2026-12-14-01 item 2 ruled that the drafted sentence stands.
  - §5 invalidator 2 names class 9 for the ADR note. Class 9 is defined for work added by a standing rule. Here the work is pre-declared in the form under a ruling for this piece. If the advisor wants a different class, that is theirs to rule.

No sentence needs replacement words under the wording-blocks rule. N1 is the human's sentence and is true in every case §2.1 judges. Item 8's rows sentence is the advisor's and is true.

## Files read

- **Whole:**
  - governance/forms/frontends/G-N1-FILTER-SCOPE-SENTENCE-PREREGISTRATION.md;
  - the four ADV rulings named (ADV-2026-12-14-01, ADV-2026-12-05-55, ADV-2026-12-12-08, ADV-2026-12-06-40);
  - state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-…md;
  - docs/PREREGISTRATION-TEMPLATE.md;
  - docs/09_Security_and_Privacy.md.
- **In part:**
  - governance/AUTONOMY.md, §21 to §21d;
  - docs/adr/ADR-024: Status to What it does not decide, and every appended note;
  - docs/adr/ADR-017: Status and §8;
  - docs/adr/ADR-019 and ADR-020: Status and Context opening;
  - kernel/src/publish/mod.rs: `build_operation`, and the partitions loop opening in `publish_prepared`;
  - kernel/src/bundle/mod.rs: `Filter` and `Filter::to_json`;
  - engine/src/stream.rs: `StreamPlan::for_publish`, `stream_for_publish`, `stream_inner`'s CRS check, `build_sql`, and the parameter binding;
  - engine/src/index.rs: a search for the predicate name and its comparisons;
  - engine/src/dataset.rs: `covering`;
  - engine/src/geoparquet.rs: `CoveringBbox`;
  - frontends/shell/src-tauri/src/publish.rs: the constants, `PublishScope`, the summary, `export_with_progress`, the doc of `PREPARE_CANCEL_KEY_PREFIX`, and the two host tests;
  - frontends/shell/src-tauri/src/commands.rs and lib.rs: a search only;
  - frontends/shell/src/publish/PublishPanel.tsx: the panel body, `PublishControls`, `resolvePublishScope`, `summaryInputsKey`, `answerIsCurrent`, and the props doc;
  - frontends/shell/src/publish/types.ts: the constant and its doc;
  - frontends/shell/src/publish/PublishPanel.test.ts: the pin test, UPP1, U12 and the panel test;
  - frontends/shell/src/App.tsx: the `PublishPanel` element, `stageExportScope` and `checkStagedExportScope`;
  - frontends/shell/src/workspace/scope.ts: a search;
  - frontends/shell/src/canvas/viewportBbox.ts: `AuthoritativeBbox`;
  - frontends/shell/e2e/README.md: Running it, the Export view spec, and The store of a launched app;
  - e2e export-view.mjs and publish.mjs: a search;
  - KNOWN-LIMITATIONS.md: items 8 and 9 and their comments;
  - frontends/shell/MANUAL-WALKTHROUGH.md: rows G8 to G16;
  - state/drafts/2026-12-14-the-filter-scope-sentence-g-n1-refreshed-architect-draft.md: Item 8 Old and New, and a search. It is not in the brief's list; I read it for ADV-2026-12-14-01 items 2 and 5's "as drafted";
  - governance/forms/frontends/PUBLISH-FILTER-SENTENCE-UNDER-WHOLE-DATASET-PREREGISTRATION.md: its paragraph on the comments' claim. It is not in the brief's list; I read it for the meaning of "verbatim".
- **Named and not read:**
  - engine/src/rowgroup.rs: the publish plan has `IndexUse::Off`, so `build_sql`'s row-group block is never entered on the export path.
  - The human's approval message of 2026-12-06: the form cites it by name, and the brief did not list it.

REPORT PATH: state/consults/gates/2026-12-14-strings-g-n1-filter-scope-sentence-form-gate-architect.md

No call was refused.
