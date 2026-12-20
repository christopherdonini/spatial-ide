VERDICT: PASS WITH NOTES — item 90 at e70f4ef3; constitution kept; ADRs hold; words 1 untrue, 0 cannot say; draft -11 all hold; sights clear; docs/08 no claim; posture (a) changes nothing (b) changes nothing (c) changes nothing; new ADR none — cut/item-90-area-comparisons-a-row-whose-stored-box-holds-nan @ e70f4ef32307f608c7cefd01faa2b5e866ac35e0

Nothing blocks. There is no Correctness or Evidence finding. There are three Documentation findings (D1 to D3, in part 8). Each must be fixed before the merge, and each comes with replacement words. The "1 untrue" in the first line is D2, a clause in Fence B. It is the advisor's wording and goes to the advisor, as ADV-2026-12-20-14 item 6 says.

## 1. The constitution

The change keeps docs/01, on the form's own reading and on mine.

- **Principle 7, "Never block the canvas".** Kept.
  - In engine/src/stream.rs, `produce` runs its cancel check before `prepare_float_filter`, which is where the new SET runs.
  - Both `produce` and `prepare_float_filter` run on the producer thread that `stream_inner` spawns, not on the caller's thread.
  - An error from the case (c) SET goes through `classify`, so a cancel there still ends the stream `Cancelled`.
  - Nothing after `SQL_PREPARED` changed: batching, the channel and progress through data-plane batches are as before.
  - U4 (`a_cancelled_area_stream_never_returns_its_connection`) shows a stream with an area, cancelled after its first batch, ending `Cancelled` and discarding its connection.
- **Principle 8 (no black boxes) and principle 3 (reproducible at a declared level).** Kept.
  - The setting is an engine execution setting, not a transform of the data. ADR-021's new Note and KNOWN-LIMITATIONS item 90 say it in words.
  - The difference between bundles made by different app versions sits outside ADR-017 §12's guarantee, which covers one publisher binary only and is "Not claimed" across DuckDB versions. KNOWN-LIMITATIONS item 90 now says it.
- **CRS, "No JSON on data hot paths", plain text.** Untouched. The check of the viewport's CRS in `stream_inner` runs before `build_sql`, unchanged.
- **ADR-006.** The classes are unchanged.
  - A stream stays a pure read (ADR-021 Consequences, class 1). The pure path is `open_engine_stream` in kernel/src/lib.rs calling `stream_with_cancel` or `stream_projected_with_cancel`.
  - The export stays an approval-gated side effect. `run_inner` in kernel/src/publish/mod.rs and `PublishScope::to_query` in frontends/shell/src-tauri/src/publish.rs are not in the diff (numstat: 8 files, none under kernel/src or frontends/).
- **docs/02 and docs/10.** Product code changed only in engine/src/stream.rs: the private const `AREA_SETTING_SET`, the private const `AREA_SETTING_PHASE`, the private field `FloatFilter::area`, a one-line change in `Dataset::float_filter`, and the body of `prepare_float_filter`. engine/src/trace.rs changed in five `///` lines only.
  - No change under protocol/, renderer/ or frontends/. No frame, ticket or field. MCP untouched.
- **Pooled lease state.** The undo is unchanged in code. In `stream_inner`'s producer closure, the `Ok(())` arm runs `FLOAT_FILTER_RESET` when `setting_live` is set and drops the lease if that fails; the `Err(_)` arm drops the lease.
  - Case (c) sets `setting_live` only after its SET has succeeded.
  - U3 (`the_next_lease_after_an_area_stream_does_not_carry_the_setting`) shows the same physical connection coming back with an empty `disabled_optimizers`.
  - M5 and M8 show that the tests see the undo (worker report 2, R4).
- **Caller rule.** Each new item is private, and each has a product caller: `prepare_float_filter`, called from `produce`, called from `stream_inner`, which `open_engine_stream` and `run_inner` reach. No `pub` item was added.
- **Seams.**
  - K1 and K4 build the real `ViewportQueryRequest` for `SkpHost::viewport_query` and redeem the ticket through `EngineSourceFactory::ticket_only`. Both compiled and were green at R3.
  - K2 and K5 build the `ViewportQuery` in exactly the shape I read in `PublishScope::to_query`'s `ViewportBbox` arm (bbox Some, no bbox CRS, no limit, no filter) and call `publish_unguarded`.

## 2. ADR-021 and ADR-017

- **ADR-021 decisions 3, 4 and 6 are unchanged.**
  - No diff hunk lies in `Dataset::build_sql`; the hunks are at `stream_inner`'s `Ok` comment, `float_filter`, the constants, `FloatFilter`, `prepare_float_filter`, three comments in `produce`, and the tests.
  - The predicate text, the composed WHERE and engine/src/predicate.rs are untouched.
  - Admission's statements do not reach `prepare_float_filter`.
- **The Note of 2026-12-19, item 2, holds as the new Note scopes it (Amendment 1 item 2).**
  - With no area, cases (a) and (b) of `prepare_float_filter` are line for line what main does. The no-area branch at step 4 still RESETs and clears `setting_live`.
  - So "keeps its plan" holds for a statement with no area, and the new Note limits the sentence to exactly that.
- **ADR-017 takes no Note (§3, change 3).** §12 guarantees byte-identity only for "same publisher binary on the same machine", and its "Not claimed" names DuckDB versions. Two app versions are two binaries, so the change breaks nothing §12 promises.

## 3. The advisor's words (ADV-2026-12-20-14), sentence by sentence at HEAD

### Fence A (item 90's body line)

**The sentences carried over unchanged** are the first five (the GeoParquet box, the map's areas, the box not checked, a missing box, a box the wrong way round) and the rest from "A feature whose stored box does not enclose it" on. They hold.
- For stored values that are numbers or missing, the four comparisons give the same rows with or without the setting. Evidence: H4, R6's equal counts, and every existing test green at R3 (worker report 2).
- The change does not touch their mechanism.

**The new sentences:**

- **A1** "On `main`, a feature whose stored smallest x or smallest y is not a number is left out of every such area." Holds on the files tested.
  - Code: `Dataset::float_filter` sets `area` from `q.bbox.is_some()`, the same `q` that `build_sql` and `produce` use. `prepare_float_filter` case (c), or case (d) under both names, runs before every area statement.
  - Tests at R3: E1, E2, E6, E7 and E9 (engine/tests/nan_box_area_rows.rs), and K1, K2, K4 and K5 (kernel/tests/nan_box_area_rows_skp.rs).
  - The sentence's limit is the item's later sentence "What is said here … files written by other programs were not tried." That elision drops no condition.
- **A2** "The engine has DuckDB make every query that has an area … so such a row fails the comparison of its smallest value." Holds.
  - Every stream statement with an area runs with `statistics_propagation` off, by case (c), case (d) after the check, or both names.
  - "stayed in the query for every area tried" rests on the trial run's section 5: every PLAN line with `setting=statistics_propagation` reads "filter in scan=yes", over 11 areas.
  - Under DuckDB's ordering, NaN `<=` a number is false.
- **A3** "A feature whose stored largest x or largest y is not a number passes … which no run has shown." Holds.
  - E3 (`a_row_whose_stored_largest_value_is_nan_is_read_as_today`) is green on main and at HEAD. Its areas "beyond C, reached by a sound row" and "beyond C2, reached by a sound row" deliver a row its area does not meet.
  - That such a feature is left out of an area it lies in has not been run, as the sentence says.
- **A4** "Under a filter that item 105 says is decided row by row … as the engine's tests show for one area." Holds.
  - E5 (`an_area_with_a_filter_on_a_float_column_holding_nan_keeps_both_names`): row A is in no area, and row C is delivered for "beyond C, not reached by its group".
  - Note (no change asked): the "left out without that filter" part rests on E3's matching area in another file and on D-12. The smallest y and largest y under a filter rest on `build_sql`'s four comparisons being symmetric, not on a test. "for one area" stays true.
- **A5** The clause "the only such files exported were ones with a value that is not a number as a stored smallest x, through the kernel and not the app." Holds on the evidence named: K2, K3 and K5 (the fixture with NaN stored smallest x at ids 3 and 15), and the trial run's way 5 on file K, the same fixture. I did not search other test files in the repository.
- **A6** "Before this change on `main`, a feature whose stored smallest x or smallest y is not a number was read for an area only when … also where it lies in the area." Holds on the files tested.
  - The trial run's rule W held in 38 of 38 cases (`w_rule` matches the sentence's "no limit on its side").
  - On main, E1's "holding A" left row A out (R2: E1 green).
- **A7** "So an export of the Current view made before the change can carry such a feature where one made after it … name the same operation and the same extent." Holds.
  - K5 on main carried 16 features (worker report 2, R2); at HEAD it carries 14 with ids 3 and 15 absent.
  - K2 and K5 assert `operation.filter.kind` `covering-bbox-intersects` and the four extent values, from code this diff does not touch.
- **A8** "What is said here of a value that is not a number rests on tests … files written by other programs were not tried." Holds.
  - Every NaN-box file has 4 row groups: the E files (`smallest_groups`, E3, E5), the K fixture (`row_group_rows: 4`, 16 rows) and the trial's X, Y and K.
  - The E files come from the test's own arrow-rs writer, and K from `write_geoparquet`.
  - "v1.5.5": the diff does not change Cargo.lock, and the Note of 2026-12-19 gives the same pin. I did not open Cargo.lock in this gate.
- **A9** "The v0.2 branch does not have this change, and the change is in no release." Holds. The piece is unmerged, and the form names no change to release/v0.2 (sight 1; worker report 2, sight 1).

### Fence B (item 90's new comment)

- **B1** The opening, which names the advisor's sentences: three after the wrong-way sentence, the filter sentence, the exported-files clause, and four from "Before this change" to "in no release". Holds; I counted each against Fence A.
- **B2** "The comment above stands for …". Holds.
- **B3** The evidence sentence: holds except one clause.
  - The clause "K3 with the Whole dataset's, each bundle's manifest read for its operation and extent" is **untrue for K3**. `a_whole_dataset_export_still_carries_a_row_whose_stored_smallest_x_is_nan` reads only `operation.filter.kind` (`whole-file`); there is no extent to read. This is D2, with words in part 8.
  - The rest holds: E3 has no filter, E5 holds both kinds of NaN row, K1 and K4 go through `viewport_query`, and the trial run's section 5 prints plans with and without the setting.
- **B4** "Where the code does it …". Holds: `AREA_SETTING_SET`, `FloatFilter::area`, `Dataset::float_filter` and `prepare_float_filter`.
- **B5** "The change … was put to the human as … ADV-2026-12-20-11 … does not merge without the human's approval". Holds; ADV-2026-12-20-12 item 2 says it was put at 10:20Z.
- **B6** "Not covered: …". Holds.
  - The step-4 failure: `let _ = conn.execute_batch(AREA_SETTING_SET);` leaves `setting_live` set from `FLOAT_FILTER_SET`, so the statement runs under both names, with no message and no test (Amendment 3 item 2).

### Fence C (item 105's body)

Only one sentence changed: "A filter whose floating-point columns all hold no NaN in the open file is not decided row by row: its query with no area is made as before, and its query with an area is made as item 90 says every query with an area is, with `statistics_propagation` turned off." Holds.
- No area: cases (a) and (b) are unchanged.
- With an area: case (c) when the fact is known, and case (d) at step 4 after the check.
- Evidence: U2 (`the_setting_follows_the_area_and_the_float_filter`) cases "(d) area, NaN-free, unknown" and "(c) area, NaN-free, learned", which hold `statistics_propagation` alone; E8 (`such_an_area_under_a_filter_on_a_nan_free_float_column_leaves_out_a_nan_box_row`), which is red on main and green after; M3 and M4.
- The step-4 failure is the declared case apart (Fence D).

The other sentences of the item are unchanged and the code under them is unchanged. They hold.

### Fence D (item 105's new comment)

- **D-a** The attribution, and "It replaces the sentence … which ended "is decided as before"". Holds. The quoted words match main's sentence end byte for byte.
- **D-b** The evidence sentence: holds. Note (no change asked): E4 was green on main as well (Amendments 4 and 6 item 6), so the setting is told apart by E8 and U2, not by E4. The clause names evidence and does not claim that E4 discriminates, so it is not untrue.
- **D-c** "Where the code does it … its cases (c) and (d)". Holds; these are the case labels in `prepare_float_filter`'s doc.
- **D-d** "Not covered …". Holds, as in B6.

### Fence E (ADR-021's new Note)

- **Item 1, sentence 1:** "Every stream statement that carries an area runs with … `statistics_propagation` … undone or the connection discarded". Holds.
  - Every stream statement goes through `stream_inner`, which calls `float_filter(q)` (grep: `build_sql` is called only there and in tests).
  - If case (c)'s SET fails, the stream ends and no statement runs (U5, `an_area_setting_that_fails_returns_its_phase_word_and_owes_no_undo`).
- **Item 1, sentence 2:** "A statement that the Note 2026-12-19, item 1, puts under both names stays under both." Holds: U2's two "(d) area, NaN column" cases, E5, and M7.
- **Item 1, sentence 3** ("The reason is the area …"). Holds on the files tested, as A6 and A1 do; the phrase "on the files tested" is in the sentence.
- **Item 1, sentence 4** ("An upgrade of DuckDB reads the name again."). Holds; U1 is the check.
- **Item 2.** The quoted sentence matches the Note of 2026-12-19, item 2, byte for byte. "holds … for a statement with no area" holds, as in part 2. The "whether it finds … or makes the check" sentence holds: E8 streams 1 and 2, and U2. "Decisions 3, 4 and 6 are unchanged" holds, as in part 2.
- **Item 3.** "one more statement … before its prepare … and one more after it where it ends without error, the undo" holds. The SET runs in `prepare_float_filter` before `conn.prepare`; the RESET runs in the `Ok(())` arm. The R6 pointer and "no `docs/08` claim" hold.

**The Note's form.** It is appended: the hunk adds lines only after the last line of the Note of 2026-12-19. Nothing above it changed, and the Status line is untouched. Its heading, its italic "Appended under … The text above is unchanged, the Status line and the earlier Notes included. Implementation: …" line, and its numbered bold items match the Notes of 2026-11-23 and 2026-12-19.

## 4. Draft ADV-2026-12-20-11, sentence by sentence against HEAD

- **1.1** "I take the change … as its Amendments 2, 5 and 6 correct it". Holds.
- **1.2** "It concerns a file …". Holds.
- **1.3** "Today an export … only when the view meets the stored box of every feature …". Holds: the trial run's way 5 (k1 carried 16; k3 and k4 carried no NaN row), K5 on main with 16 rows (R2), and W at 38 of 38.
- **1.4** "It then carries every feature of the file …". Holds: way 5 k1 carried ALL, and K5 on main carried 16.
- **1.5** "For every other view it leaves the feature out, even when the view holds it." Holds. Evidence: E1's "holding A" on main and the trial's a6. Both are engine streams; the export reaches the same `build_sql` through `stream_for_publish` and `stream_inner`.
- **1.6** "After the fix an export of the Current view does not carry such a feature, whatever the view." Holds on the files tested. `PublishScope::to_query` gives `filter: None` and bbox Some, so the export runs case (c). K2 and K5 are green at R3.
- **1.7** "So an export that carries such a feature today, of a view that holds it, does not carry it after the fix." Holds; it follows from 1.3, 1.4 and 1.6. E6's 0–650 area holds row A: red on main, green at HEAD.
- **1.8** "Both rest on small files of at most four row groups …". Holds, as A8.
- **1.9** "Files written by other programs are not tested." Holds.
- **1.10** "A feature whose stored box has such a value as its largest x or its largest y is carried and left out as today." Holds. E3 is green before and after. The evidence is the engine's stream, which the export shares.
- **1.11** "That part belongs to a later piece." Holds: the form's Out of scope names node `covering-value-fault-rows-left-out-of-a-query-with-an-area`.
- **1.12** "An export of the Whole dataset carries every such feature, before and after." Holds: K3 green at R2 and R3; `ViewportQuery::all()` gives `area` false.
- **1.13** "`publish-bundle` with `--bbox` does as the Current view, and without it as the Whole dataset." Holds by D-7; this diff touches no line of kernel/src.
- **1.14** The `--limit` sentence. Holds as the form gates read it (Amendment 2 item 10). This diff changes no line of `build_sql`, `StreamPlan` or kernel/src, so that reading carries; I did not re-read it here.
- **2.1** "Nothing in the app says …". Holds; no shell file changed.
- **2.2** "KNOWN-LIMITATIONS item 90 takes new words … they say what item 3 below says." Holds; that is A7.
- **3.1** "Two bundles … can hold different features under the same record." Holds when "record" is read as the manifest's operation record, the kind and the extent that K2 and K5 assert. Other members of the manifest differ: the row count, and across versions the `software` member that ADR-017 §12 names.
- **4.1** "What an export does today was run on 2026-12-20, on today's code." Holds; ADV-2026-12-20-12 item 3 closed this.
- **4.2** "One such file was exported through the kernel for three views." Holds (way 5).
- **4.3** "The other cases went through … since the fix is not yet built." Holds as dated: it describes the trial run at cb861719. At HEAD the tree is authoritative: the fix is built (63f8b9f3), and U1–U5, E1–E9 and K1–K5 run the setting through the engine's stream. Nothing to change; the draft is put as dated.
- **4.4** "The app itself was not run." Holds.
- **4.5** "The piece's form had predicted … found that it does not …". Holds (Amendment 4: K2 green on main).
- **4.6** "The piece's tests run the export again, before and after the fix." Holds: R2 again (K2 and K3 green, K5 red with 16) and R3 (all green).
- **4.7** "If they show otherwise, the build stops and it comes back to me before the piece merges." Holds; the condition did not arise (ADV-2026-12-20-12 item 4).

## 5. The form's sights an architect reads

- **Sight 3: clear.** `build_sql` is untouched, and the WHERE string and filter text are unchanged.
- **Sight 4: clear.**
  - `AREA_SETTING_SET` is used outside tests only inside `prepare_float_filter`, in the case (c) branch and at step 4.
  - `CONFIGURE_SQL` and engine/src/pool.rs are not in the diff.
- **Sight 5: clear.**
  - The one flag is still `setting_live`; `area` is a read-only bool set once in `float_filter`.
  - The undo in `stream_inner`'s `Ok(())` arm changed in its comment only.
- **Sight 8: clear.** No change under protocol/ or kernel/src.
- **Sight 10 (Amendment 1 item 1): clear.**
  - `AREA_SETTING_PHASE` is "area setting", and U5 asserts the prefix `area setting: `.
  - No deleted line touches a containment phase word; `FLOAT_FILTER_SETTING_PHASE` and `FLOAT_FILTER_CHECK_PHASE` appear as unchanged context.
- **Sight 11 (Amendment 1 item 2): clear.**
  - KNOWN-LIMITATIONS has 4 lines added and 2 removed: fences A to D in their places.
  - ADR-021 has 8 appended lines (Fence E), and nothing else changed.
  - The byte comparison is the reviewer's scripted check; by eye the lines match the ruling's fences.
- **Sight 12: clear.**
  - The code adds no cost words.
  - kernel/RESULTS.md says "Nothing is claimed: no docs/08 budget is met or missed by this entry".
  - Fence E item 3 says "no `docs/08` claim is made for it", and Fences A to D carry no cost sentence.

## 6. R6 and docs/08

- The entry "Item 90, R6" in kernel/RESULTS.md claims nothing for or against the first-pixels budget. It sets the figures beside docs/08's line, as §6 orders, and says "no docs/08 budget is met or missed by this entry, and no cost or speed is claimed for the setting".
- The advisor's words claim nothing either: Fence E item 3 says "no `docs/08` claim", and Fences A to D say nothing on cost.
- The advisor's own reading in ADV-2026-12-20-14 item 2, third bullet, is marked as entering no document.
- A separate record point about this entry is D1.

## 7. Posture and the form's statements

- **Posture (a): changes nothing.**
  - `AREA_SETTING_SET` and `FLOAT_FILTER_RESET` are constant engine texts that no caller text reaches.
  - Admission (engine/src/predicate.rs, ADR-021 decision 6) is untouched.
  - `CONFIGURE_SQL` is untouched, so extension autoload and autoinstall stay off. `RESET disabled_optimizers` resets that one option only.
- **Posture (b): changes nothing.** No ticket, frame or field, and no file under protocol/ or kernel/src (ADR-019, ADR-020).
- **Posture (c): changes nothing.** No file under frontends/. `viewport_query`, the export command and capabilities/ keep their shapes; only the rows differ.
- **Posture (d): as the form reads it.**
  - The shell app takes the path through `viewport_query` for each tile and through a Current view export. I verified `PublishScope::to_query`'s `ViewportBbox` arm sets bbox Some.
  - `slice-host` takes it on its raw path with a bbox and a bbox CRS.
  - `publish-bundle` takes it with `--bbox`.
  - The examples link the code without taking the path; every engine, kernel and src-tauri test binary links it.
  - I verified the two kernel call sites, `open_engine_stream` calling `stream_with_cancel` or `stream_projected_with_cancel` and `run_inner` calling `stream_for_publish`. The slice-host and publish-bundle routes are the form's D-6 and D-7; that code is unchanged.
- **ADRs:** ADR-006's classes are unchanged. ADR-021 decisions 3, 4 and 6 are unchanged, and the Note of 2026-12-19, item 2, holds for no area as the new Note scopes it. ADR-017 takes no Note.
- **Three rules:** the form's §10 holds. No file of frontends/shell/ changed; only the rows an area delivers and the features a Current view export carries differ.

## 8. Findings

None blocks. None needs a new ADR or an amendment. In every replacement below, the words are mine and the custodian applies them.

### D1 — Documentation, must fix before merge, not blocking

**Place:** kernel/RESULTS.md, entry "Item 90, R6", the lines that begin "The form's section 2.4, second sentence, the form's words:" and the blockquote under them.

**(a) Superseded sentence.** The quote is byte-true to §2.4 as first written, but Amendment 2 item 8 changed the reading of its opening words. As quoted, it says `AREA_SETTING_SET` falls in the span "For every stream with an area". That is untrue for a stream with an area whose filter names a float column holding NaN: case (d) does not run `AREA_SETTING_SET`. The quote is shown as current with no word of the amendment.

**(b) Unpinned reproductions.** Both reproduced passages, docs/08's bullet and §2.4's sentence, are marked as copied but carry no commit or span sha256 (round 12 (b), round 14).

These are the tester's words, not the human's. The worker applies them with no re-gate, and the PR body lists them.

**Replacement for (a).** Replace the lead-in line and its blockquote with:

> The form's section 2.4, its second sentence as its Amendment 2 item 8 reads it (paraphrase): the area's SET runs after the `PRODUCER_STARTED` mark and before `SQL_PREPARED`, inside `SPAN_STATEMENT_PREPARE`, for every stream with an area under which `AREA_SETTING_SET` runs, case (c) and case (d) at step 4; both R6 measures carry an area and no filter, case (c).

Clause check:
- The order in `produce` is the `PRODUCER_STARTED` mark, the cancel check, `prepare_float_filter`, `conn.prepare`, then the `SQL_PREPARED` mark. The `SPAN_STATEMENT_PREPARE` doc in trace.rs defines the span as producer_started to sql_prepared.
- `AREA_SETTING_SET` runs only in `prepare_float_filter`'s first branch when `area` is set (case (c)) and at step 4 when `area` is set (case (d)).
- The harness's `q` in `cost_series` and `export_query` both have bbox Some and filter None. So `float_filter` gives empty `columns` and `area` true, which is case (c), for the stream and, through `stream_for_publish` and `stream_inner`, for the export.

**Replacement for (b).** Pin the docs/08 bullet in the round-14 form: the path, the line, `@` a commit on main, and the sha256 of that one line, written on one line. Or replace "(line 6 of docs/08_Testing.md), docs/08's words:" and its blockquote with "(docs/08_Testing.md, section "Performance budgets", its first-pixels bullet)".

### D2 — Documentation (advisor's wording), must fix before merge, not blocking

**Place:** KNOWN-LIMITATIONS.md, item 90, the new comment (Fence B). The clause "K3 with the Whole dataset's, each bundle's manifest read for its operation and extent" is untrue for K3, which reads only the operation's kind. This is the advisor's wording, not the human's, and goes to the advisor (ADV-2026-12-20-14 item 6).

**Replacement for that span:**

> K3 with the Whole dataset's; K2's and K5's manifests read for their operation and extent, K3's for its operation

Clause check:
- `a_current_view_export_does_not_carry_a_row_whose_stored_smallest_x_is_nan` and `a_current_view_export_of_an_extent_that_every_other_stored_box_meets_does_not_carry_a_nan_smallest_x_row` assert `filter.kind` `covering-bbox-intersects` and xmin, ymin, xmax and ymax.
- `a_whole_dataset_export_still_carries_a_row_whose_stored_smallest_x_is_nan` asserts `kind` `whole-file` only.

### D3 — Documentation (worker's comment), must fix before merge, not blocking

**Place:** engine/src/stream.rs, `produce`, the comment above its call of `prepare_float_filter`. It says `AREA_SETTING_SET` runs "when the statement carries an area and that setting is not made". That leaves out case (d), where the two-name setting is made and `AREA_SETTING_SET` then runs in place of the RESET. Amendment 2 item 8 ordered this comment made true for a statement with an area. The worker applies the words with no re-gate, and the PR body lists them. This is a comment-only change.

**Replacement for the three comment lines:**

```
    // The float-filter setting and, where they are made, the NaN check and the RESET, when the
    // filter names a float column not known to hold no NaN (section 2.4), with `AREA_SETTING_SET`
    // in place of the RESET when the statement carries an area; `AREA_SETTING_SET` alone when the
    // statement carries an area and no such column is named; nothing at all otherwise.
```

Clause check against `prepare_float_filter`:
- "when the filter names a float column not known to hold no NaN": `FLOAT_FILTER_SET` runs when not every fact is `Some(false)`.
- "the NaN check": `check_nan` runs for each column whose fact is `None`.
- "and the RESET": runs when every fact is then `Some(false)` and there is no area.
- "`AREA_SETTING_SET` in place of the RESET when the statement carries an area": the `if float.area` branch at step 4.
- "`AREA_SETTING_SET` alone when … no such column is named": the first branch with `float.area`.
- "nothing at all otherwise": the first branch with no area.

stream.rs stays inside its §7 ceiling of 450 (389 + 1).

### Notes (no change asked)

- The cost harness kernel/tests/nan_box_area_cost.rs has no SPDX header line; the other two new files do. Whether a check requires one is for the reviewer.
- The brief places `PublishScope::to_query` in kernel/src/publish/mod.rs. It is in frontends/shell/src-tauri/src/publish.rs, as the form's D-7 says, and I read it there.
- §7: every line ceiling held. Measured against each ceiling: stream.rs 389 of 450, trace.rs 5 of 12, nan_box_area_rows.rs 760 of 800, nan_box_area_rows_skp.rs 431 of 600, nan_box_area_cost.rs 248 of 500, kernel/RESULTS.md 43 of 120, KNOWN-LIMITATIONS.md 6 of 12, ADR-021 8 of 10. R6's second machine turn is recorded by Amendment 7 with §7 not edited, so the Round 25 class-8 rule is met.

## Files read

- D:/wt-data/i90-gate-1220/a: diff.txt (whole), numstat.txt and log.txt.
- D:/wt/i90-build-1220, at HEAD:
  - engine/src/stream.rs: `stream_inner`, `prepare_float_filter`, `check_nan`, `produce`, and greps for the stream entry points, `build_sql` callers and the area comparisons.
  - frontends/shell/src-tauri/src/publish.rs: `PublishScope` and `to_query`.
  - kernel/src/lib.rs: `open_engine_stream`.
  - kernel/src/publish/mod.rs: `run_inner`.
  - docs/adr/ADR-021-row-filter-on-viewport-query.md: lines 1–168, then 186 to its end, and a grep of its headings. Lines 169–185 ("What this ADR does not decide") were not read.
  - KNOWN-LIMITATIONS items 90 and 105 and the three new test files, read whole in the diff.
- D:/wt/read-main-87b8b16e:
  - The form, whole, with Amendments 1–7.
  - The rulings ADV-2026-12-20-12, -13 and -14, whole. The files for -01 and -10 were found by name and not opened; the form's amendments carry what they ruled.
  - The draft ADV-2026-12-20-11, whole.
  - Build worker report 2: by grep, then its R2 to R4 section through to its end.
  - R6 tester report 2: by grep.
  - The trial run report: its first part, sections 3 to 5, and a grep.
  - docs/01, derived rules; the heading of docs/08's "Performance budgets" and its first-pixels line; docs/09, "Predicate admission"; ADR-017 §12 and the paragraph above it on one publisher binary.
  - Not read: docs/02, docs/10, ADR-006, ADR-019, ADR-020 and the human's design direction. My statements on them rest on the diff touching no file they govern.

No call was refused.

---

*Custodian's filing note (2026-12-20): the architect's build-gate hand-back, attempt 1, whole as it arrived, its lines without the two-space indent the message frame adds (29855 bytes, sha256 12fad54975b252a5aac86a1a0c5f11ea1006aedb2e3687a4d18db87903db1b03). Architect a02130a89ea428c76, claude-opus-5-5 alone by the facts script, its calls from 2026-12-20T13:49:13Z to 2026-12-20T13:57:38Z, with the Read, Grep and Glob tools only and no call in the main checkout. Its verdict is PASS WITH NOTES at e70f4ef32307f608c7cefd01faa2b5e866ac35e0. The one clause it finds untrue, D2, is the advisor's wording and goes to the advisor with the gate's reason, as ADV-2026-12-20-14 item 6 orders; nobody else rewords it. D1 and D3 are put to the advisor with it, and with the reviewer's report, before any correction is made. The brief placed `PublishScope::to_query` in kernel/src/publish/mod.rs; it is in frontends/shell/src-tauri/src/publish.rs, where the architect read it: the brief's fault, the custodian's.*
