VERDICT: FAIL — item 90's form at e5b7a081 with Amendment 1: quotations equal 6 of 6; figures hold 12 of 12; test rows decidable 11 of 11; mutations caught 7 of 7; red-first holds; gaps declared; ceilings fit; amendment fits; span right; cites clean; draft sentences holds 13 of 15; amendments proposed 1; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) list complete — reviewed at main @ ae244b33082766f27f688eb519a6c933a646f452 (detached read checkout D:/wt/read-main-ae244b33)

The verdict is FAIL because of two Evidence findings. Both are in the test plan, not the design: two new tests (U1 and K3) are named by no mutation, and three registered red-first predictions cannot be observed as the rows are written. One appended amendment clears both before any code exists (proposed below). I found no Correctness defect in the planned change.

## Step 1. The quotations

Ran D:/wt-data/i90form-gate-1220/r/r-01-quotes.mjs. It crashed: the item-105 loop read past the end of KNOWN-LIMITATIONS.md. Output: r-02-quotes-out.txt, exit 1. I wrote the fix as a new file, r-03-quotes.mjs. It is r-01 with that loop bounded by the file length and its header comment changed. The diff is printed in my transcript and is these two lines only:
```
let hit105 = -1; for (let i = i105; i < Math.min(i105 + 6, kl.length); i++) if (q4 && kl[i].includes(q4[1])) hit105 = i;
```
r-03 output: r-04-quotes-out.txt, exit 0. Script logic (whole in r-03-quotes.mjs): a byte `includes` of each quoted text in its named source span, with a tampered control. Amendment 1 is checked by Buffer.compare of the form's tail from `\n## Amendments\n` against the ruling's text fence. The fence ends with a forced trailing newline, and its sha256 is compared with the brief's. The form at HEAD is checked as the form at e5b7a081 + "\n" + the fence. Output, whole lines:
```
CONTROL-OK tampered text not found
cost report: section line 723, bullet line 739, next section line 741
EQUAL setting text `SET disabled_optimizers = 'statistics_propagation'` :: in form true; in the bullet of section THE AREA AND THE STATEMENTS true
EQUAL setting text `RESET disabled_optimizers` :: in form true; in the bullet of section THE AREA AND THE STATEMENTS true
EQUAL ADR-021 Note 2026-12-19 item 2 sentence :: quote [A statement whose named float columns all hold no NaN in the open file keeps its plan.] in ADR-021 line 296 (Note header line 291)
EQUAL KNOWN-LIMITATIONS item 105 sentence :: quote [A filter whose floating-point columns all hold no NaN in the open file is decided as before.] in KL line 644 (item 105 header line 643)
fence: lines(newlines) 13 bytes 2698 sha256 637696ab4ffa49be174fc5b54cedce124656fcbc28a8f39337f707989aa5019e
EQUAL fence sha256 equals the brief's 637696ab... :: 637696ab4ffa49be174fc5b54cedce124656fcbc28a8f39337f707989aa5019e
EQUAL form from ## Amendments to its end == fence :: tail bytes 2698 sha256 637696ab4ffa49be174fc5b54cedce124656fcbc28a8f39337f707989aa5019e
EQUAL form at HEAD == form at e5b7a081 + one empty line + fence :: base bytes 42641 last byte 10; head bytes 45340
EQUAL form at 348d1fe9 == form at HEAD
EQUAL D-11 row D :: form [D ; S ; none ; 25108 ; 90578 ; 109835] source [D ; S ; none ; 25108 ; 90578 ; 109835]
EQUAL D-11 row F :: form [F ; S ; statistics_propagation ; 25108 ; 87059 ; 105846] source [F ; S ; statistics_propagation ; 25108 ; 87059 ; 105846]
EQUAL D-11 row D′ :: form [D′ ; S′ ; none ; 25108 ; 92288 ; 110997] source [D′ ; S′ ; none ; 25108 ; 92288 ; 110997]
EQUAL D-11 row F′ :: form [F′ ; S′ ; statistics_propagation ; 25108 ; 89534 ; 107897] source [F′ ; S′ ; statistics_propagation ; 25108 ; 89534 ; 107897]
RESULT fails=0
```
Each of the six is **equal**:
1. The SET text.
2. The RESET text.
3. ADR-021's Note sentence.
4. KNOWN-LIMITATIONS item 105's sentence.
5. D-11's table.
6. Amendment 1 against the fence.

No other text in §0 to §11 is marked verbatim (§9's drafter check lists these same ones).

## Step 2. The figures

Checked by r-03 (above) and by reading the reports. Each holds:
- **D-5:** the setting read empty after RESET. The deciding probe shows `CURRENT_SETTING after reset N: ""` in its section 7. The cost run shows `readings=186 non_empty=0` in its section "THE current_setting LINES AFTER RESET". Holds.
- **D-10:** the deciding probe's section 5. File N has one group and 2 rows; the NaN is in id 1's xmin. Its NANIDS lines read: none delivered [1]; only statistics_propagation delivered []. The area [2599950,…,2600350] does not meet id 1. Holds.
- **D-11:** rows D, F, D′ and F′ each hold (r-03 output).
- **D-11:** n=31 holds.
- **D-11:** the clock (SET before the clock, RESET after the drain) holds against the report's TABLE line.
- **D-11:** both S and S′ have 13 row groups (r-03: two lines). Holds.
- **D-11:** S′ is written with `AttributeMode::MultiType`. Holds.
- **D-11:** "F's scan the same filters and rows as D's": the report's MEASUREMENT 3 scan lines for F and D are equal (r-03 printed `true`). Holds.
- **D-12:** the arrow-rs stats leave NaN out (probe FILE N stats, is_nan=false); the rest is labelled reading. Holds.
- **§3, the cost in words:** matches the cost run's "MY READING" bullets on statistics_propagation and the scans. Holds.
- **§3 change 2 "Before":** rests on the second reading's section 1 (P, S and R), as it says. Holds.

12 of 12 hold.

## Step 3. The test rows

Ran r-11-names.sh. Output: r-12-names-out.txt, exit 0. The script greps each of the 11 test names, `AREA_SETTING_SET` and the three new file stems with `git grep -l -F`. It excludes governance/ and state/, lists the hits there separately, and has a control on T11's existing name. Result: `CONTROL-OK`; every name is `ABSENT outside governance/ and state/`. Inside those folders the hits are only the form, the architect's draft, ADV-2026-12-20-01 and the span check. `RESULT fail=0`.

New paths: `engine/tests/nan_box_area_rows.rs`, `kernel/tests/nan_box_area_rows_skp.rs` and `kernel/tests/nan_box_area_cost.rs` are all absent (r-08-paths.txt).

Each row is decidable, and its file shape is as follows:
- **U1** (stream.rs `nan_filter` module): decidable, an exact setting string. File: none; it runs on a configured connection, as T1 does with `fixture::configured_connection`.
- **U2** (nan_filter module): decidable. File shape is not named; it is implied to be `write_nan_file` and `nan_dataset`, as T11 uses (Documentation D-3). Its per-case prediction cannot be observed as written (Evidence E-2).
- **U3** (nan_filter module): decidable. It follows T10's pattern: same physical id, `setting_of` reads "". File shape is not named; it needs a covering, which `write_nan_file` writes (D-3).
- **E1 to E5** (engine/tests/nan_box_area_rows.rs): decidable, by the test's own rule. Shape: point rows, stored boxes given row by row, four or more groups, written by the arrow-rs writer as engine/tests/nan_filter_rows.rs writes them. E4 and E5 are defined from E1 and E3.
- **E4:** its "red on both" cannot be observed as written (E-2).
- **K1 to K3** (kernel/tests/nan_box_area_rows_skp.rs): decidable. Shape: `write_geoparquet` with `GeometryMode::RowsWithBounds`. engine/src/fixture.rs's `GeometryMode` doc says the bounds are "written as given; they are not checked". The covering probe wrote its file N this way with a NaN xmin. The form has a stop rule if the shape cannot be made.
- **K1's seam:** `SkpHost::viewport_query` → `EngineSourceFactory::ticket_only(...).create(&OpenRequest{..})`, the containment's real shape in kernel/tests/nan_filter_rows_skp.rs.
- **K2's seam:** the shell's private `PublishScope::to_query` is reproduced in shape: bbox Some, bbox_crs None, limit None, filter None. This matches frontends/shell/src-tauri/src/publish.rs `to_query`. `publish_unguarded` is `pub` in kernel/src/publish/mod.rs.

11 of 11 are decidable.

## Step 4. The mutations

Each was checked by reading prepare_float_filter, stream_inner's undo arm and T11:
- **M1:** E1, E2, E4, K1, K2 and U2 would fail. Caught.
- **M2:** U2 (it reads sp alone) and E3 would fail. E3 fails because, under both names, filter_pushdown is off, the group is not skipped, and the NaN-largest row passes `NaN >= c`. Caught.
- **M3:** caught. E4's first stream: step 4 RESETs, so the statement runs with no setting, giving today's plan. U2 (d) reads "".
- **M4:** E4's second stream and U2 (c) would fail. Caught.
- **M5:** U3 would fail. U2 would also fail, since it reads whether the undo is owed; the table omits U2 (D-4).
- **M6:** T11 would fail. Its `float_of(&nan, "id > 1")` goes through `float_filter`, so `area` is true, case (c) runs, and `clean` fails on `owed`. U2 (a) would also fail. Caught.
- **M7:** E5 would fail (its NaN-largest row's group is skipped under sp alone), and so would U2 (d). Caught.

7 of 7 are caught.

No mutation names U1 or K3 (Evidence E-1):
- U1 is reached by M2 only if M2 is applied to the constant's text. Applied in `prepare_float_filter`'s call, U1 stays green.
- No mutation inside the change reaches K3: the Whole-dataset path has no comparisons, so even M6 leaves its rows unchanged.

Planned behaviour that no row or mutation reaches, outside the "Declared without a mutation or a test" list read with Amendment 1 item 1: none found. Case (c)'s SET error (now `area setting`, setting_live not set, the Err discards), a failed step-4 SET and a cancel are each declared, with a reason.

## Step 5. Red first

By reading main's code:
- **U1:** `AREA_SETTING_SET` is absent on main, so it does not compile there. Holds.
- **U2:** it compiles on main; it names only `float_filter`, `prepare_float_filter` and `setting_live`, which exist.
  - (c) on main: the early return leaves the setting "", so it is red.
  - (d) with no-NaN on main: the step-4 RESET leaves "", so it is red.
  - (a), (b) and (d) with NaN are green, as T11's cases are.
  - Holds, but only as an outcome observable per case (E-2).
- **U3:** green on main; there is no setting, and T10's pattern holds.
- **E1, E2, K1, K2:** red on main by the reading. The plan-time drop needs the area's right edge to be at or beyond every other stored smallest x in the file, and E1's row states exactly that area. D-10 shows it for one group.
- **E4:** red on main. On its first stream, check, find no NaN, RESET, no setting. On its second, the fact is known, so the early return runs.
- **E3, E5, K3:** green on both by the reading.
- R2 leaves U1 out of the module, as the containment's Amendment 2 item 6 did.

Red-first holds.

## Step 6. The gaps and invalidators

**Declared gaps.** Each has a reason, and each points to its source:
- NaN as a stored largest value: ADV-2026-12-19-20 item 2 point 3.
- Infinite values and the app not run: the reading's section 6, items 10 and 7. These cite the reading, not a ruling.
- Files from other writers: ADV-2026-12-19-20 item 5.
- publish-bundle and slice-host not run: reason given.
- R6 on one file with a warm cache: reason given.

**Declared without a mutation or a test.** Three items, each with a reason. Item 1 is ruled by ADV-2026-12-20-01 through Amendment 1 item 1.

**Invalidators,** each checkable at the build gate:
1. E3 or E5 red: the R2/R3 logs.
2. E1, E2, E4, K1 or K2 green on main: the R2 log.
3. U1 refused or reading other: the R3 log.
4. An existing test changing outcome: compare test outcomes with main's CI at the merge base.
5. A file outside §7, a Cargo file, or a new `pub`: `git diff --name-only origin/main...HEAD` against §7's list; added lines matching `^\+\s*pub `.
6. A change to fixture.rs or kernel/src: the name diff.
7. R6 rows or the export: the R6 report.

**Block on sight,** each checkable:
1. Branch, Cargo.toml and Cargo.lock: name diff.
2. The listed paths: name diff.
3. `build_sql` changed: a function-range diff (`git diff -W`), plus filter_composition's outcomes.
4. Where the setting is made: grep for every use of `AREA_SETTING_SET` outside tests, one site only, in `prepare_float_filter`.
5. A second SET-and-undo path or flag: grep `execute_batch(` and new `Cell` fields.
6. The three constants' texts: a byte grep.
7. A new `pub`: added `pub` lines.
8. SKP: protocol/ untouched.
9. A new trace mark: added `pub const` lines in trace.rs.
10. (Amendment 1) The phase word: grep `"area setting"` and the containment's two phase words.
11. (Amendment 1) KNOWN-LIMITATIONS: byte compare with the advisor's words. The ADR: numstat shows deletions 0 and the hunk at the end of the file.
12. A cost or docs/08 claim: a reading of the RESULTS.md section (grep for p50 or budget words, then read). This one is not wholly mechanical.
13. Changed assertions: a diff of the existing test functions.
14. trace.rs: every changed line starts with `///`.

## Step 7. The ceilings

Ran r-15-ceilings.mjs: it parses §7's rows, sums them, compares with the stated total, then adds ADR-021's 10 and compares with Amendment 1. Output: r-16-ceilings-out.txt, exit 0.
```
section 7 sum 2494 files 7 ; stated 2,494 over 7 ; EQUAL
with ADR-021 10: 2504 files 8 ; Amendment 1 says 2,504 over 8 ; EQUAL
```
Each file against its change and its rows, using the containment's merge numstat (r-20-containment-numstat.txt) as a scale:
- **stream.rs, 450:** the product change is about 40 lines; the comments in four places about 40; U1, U2 and U3 about 150. Fits.
- **trace.rs, 12:** the containment used 8+3=11 for the same three docs. Fits only if each clause is added as new `///` lines, not by reflowing a paragraph; tight but not short.
- **engine tests, 800:** the containment's comparable file was 688. Fits.
- **kernel tests, 600:** the containment's K file was 158, plus K2 and K3 with partition reading. Fits.
- **Cost harness, 500:** fits.
- **RESULTS.md, 120:** fits.
- **KNOWN-LIMITATIONS, 12:** the containment used 5+5 for two items. Fits.
- **ADR, 10:** the containment's Note was 8. Fits.

## Step 8. Amendment 1, read with the form

1. **Settles §2.3's open point.** Consistent with the code: `classify` gives `Query("area setting: …")`, the flag is set after the SET, and Err drops the lease. It changes §5's "every message text" and §8's sight 10, as it says. No sentence is left untrue. The order is unchanged.
2. **Settles §3 change 4's first open point.** It reads §3's "ADRs" line and §11's ADR-021 line with it, and §7 gains a row (sum checked). Nothing is left in conflict. The order is unchanged: the Note's words come with §11's words, before the build gates.
3. **Settles item 105.** KNOWN-LIMITATIONS' 12 covers both items. Consistent; the order is unchanged.
4. **Header Order item 1 and §9.** This one **leaves two passages in conflict**:
   - §3 change 2's own sentence "The advisor brings it to the human once, as the advisor's draft, before the form gates (ADV-2026-12-19-20 item 4)". Amendment 1 item 4 does not name it.
   - §11's "Merge order", which lists "the advisor's bringing the export to the human" before "both form gates".

   It changes the order: the form gates now come before the human hears the change (D-1).

## Step 9. The span check

Ran r-09-span.mjs. Output: r-10-span-out.txt, exit 1. The exit is from one extra ref: the checkout's remote refs, no fetch, ancestry by exit code of `merge-base --is-ancestor`, with a self-test. Key lines:
```
self-test: HEAD anc HEAD = yes (expect yes); origin/main anc origin/main~1 = no (expect no)
checkout origin/main ae244b33082766f27f688eb519a6c933a646f452; origin/release/v0.2 514f9e11f640ec9a53b3dcfa6528020263ee4bed; HEAD ae244b33082766f27f688eb519a6c933a646f452
DIFFERS pr-413 @ 44bbdd5cc67f hits=engine/src/stream.rs,engine/src/trace.rs,KNOWN-LIMITATIONS.md anc-main=no anc-rel=yes class=3b NOT IN RECORD
AGREES release/v0.2 @ 514f9e11f640 hits=engine/src/stream.rs,engine/src/trace.rs,KNOWN-LIMITATIONS.md anc-main=no anc-rel=yes class=3a recorded=3a@514f9e11f640
RESULT agree=23 disagree=1
```
- All 23 recorded hits agree in sha, files and class: 2 in 3a and 21 in 3b, none an ancestor of main. Each 3b branch is an ancestor of release/v0.2.
- The one extra, `origin/pr-413`, is a local remote-tracking ref, not among the record's ls-remote live heads; I ran no ls-remote. It is in release/v0.2, so it would be 3b like the 21. It changes nothing.
- No branch of the covering fix exists. The four "covering" refs match the record.

The classification is **right**.

## Step 10. The cites

- **r-18-paths.mjs** (output r-19-paths-out.txt, exit 1): every path the form names exists or is marked "(new" on its line. The two "MISSING" entries are `release/v0.2`, a branch, and `origin/main...HEAD`, a git range; neither is a path. `FileId::S` and `ViewId::FarQuarter` exist in kernel/tests/first_batch_factorial.rs, as does `capabilities/default.json`.
- **verify-cites:** `timeout 600 node D:/wt/read-main-ae244b33/scripts/plan/verify-cites.mjs`, tool timeout 600000. Output r-13-verify-cites-out.txt, which ends `verify:cites PASS — every rooted (in-tree) path:line reference across 6075 file(s) resolves. (310 loose reference(s) advised above.)` and `exit 0`. A grep for the form's name and the node id in that output gives nothing: no advisory about the form.
- **verify-quotes:** `timeout 600 node …/verify-quotes.mjs`, tool timeout 600000; the tool moved it to the background after 180 s. Output r-14-verify-quotes-out.txt, which ends `verify:quotes PASS — 461 checked, 429 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 988 ruling cites resolved, 0 ruling-cite errors.` and `exit 0`. Nothing in it names the form, the node or ADV-2026-12-20.

The cites are **clean**.

## Step 11. The draft ADV-2026-12-20-02

Read against §3 change 2 and the code read:
- Item 1, sentence 1 ("I take the change … as the piece's form declares it (…section 3, change 2)"): holds.
- Item 1, bullet 1 ("It concerns a file … smallest x or its smallest y."): holds.
- Item 1, bullet 2, sentence 1 ("Today an export of the Current view can carry … or leave it out though the view holds it."): holds. The Current view's query from `to_query` has bbox Some, no CRS and no filter; `stream_for_publish` runs the four comparisons with no setting today; the covering probe's q4 and q3/q5 show both directions through the engine's stream.
- Item 1, bullet 2, sentence 2 ("Which of the two happens depends on the view, on the feature's other stored values and on the other features in the file."): holds, per §3 change 2's Before.
- Item 1, bullet 3 ("After the fix an export of the Current view never carries such a feature, whatever the view."): **cannot say** beyond the files the piece tests. The form's §1 says "The claim is no wider than those files", and files from other writers are a declared gap.
- Item 1, bullet 4, sentence 1 ("…largest x or its largest y is carried and left out as today."): holds, per H2 and E3 as declared.
- Item 1, bullet 4, sentence 2 ("That part belongs to a later piece."): holds (the covering fix's tile half).
- Item 1, bullet 5 ("An export of the Whole dataset carries every such feature, before and after."): holds. The query is `ViewportQuery::all()` with no comparisons; K3 tests it.
- Item 1, bullet 6 ("`publish-bundle` with `--bbox` does as the Current view, and without it as the Whole dataset."): holds. kernel/src/bin/publish-bundle.rs builds bbox Some with bbox_crs None, or `bbox: None`.
- Item 2, sentence 1 ("Nothing in the app says that a feature was added or left out, before or after."): holds; no message path exists.
- Item 2, sentence 2 ("KNOWN-LIMITATIONS says it, in the advisor's words at the merge."): holds (§11).
- Item 3 ("Two bundles … can hold different features under the same record."): holds. The manifest records `covering-bbox-intersects` with the extent either way (kernel/src/bundle/mod.rs).
- Item 4, sentence 1 ("What an export does today is read from the code; no export of such a file has been run."): **untrue** in its first clause. Today's behaviour rests on a reading of DuckDB's steps from probe runs; the second reading's section 1 lists "the DuckDB code that does P and S" as unknown. It is not read from code.
- Item 4, sentence 2 ("The piece's tests run one."): holds (K2 and K3, through `publish_unguarded`).
- Item 4, sentence 3 ("If they show otherwise, it comes back to me before the piece merges."): holds (invalidator 2 goes to the advisor).

13 of 15 hold.

Words for the two, to the advisor at once (ADV-2026-12-20-01 item 5). They are the advisor's draft's words, not the human's. Each clause is checked below.
- In place of item 1, bullet 3:
```
After the fix an export of the Current view does not carry such a feature, whatever the view, in files written the way the piece's tests write them; files written by other programs are not tested.
```
  Clause checks: "does not carry … whatever the view" rests on §2.3 case (c), E1/E2 (areas including a group whose statistics judge the comparison always true) and K2. "in files written the way the piece's tests write them" is §1's bound. "other programs are not tested" is §5's declared gap and ADV-2026-12-19-20 item 5.
- In place of item 4, sentence 1:
```
What an export does today is a reading, from the engine's code and from probes that ran the engine's area query, not from an export; no export of such a file has been run.
```
  Clause checks: "engine's code" is D-1 to D-7 (r). "probes that ran the engine's area query" is the deciding probe's file N (statements composed as build_sql composes them, with the engine check equal) and the covering probe's q4 through the engine's stream. "no export … run" is §3 change 2's last bullet.

## Step 12. Posture, as §9 plans it

(a) docs/09: **changes nothing.** The SET and RESET are engine constants that no caller text reaches. The section "Predicate admission (control-plane filter parsing)" and its admission code are untouched. `CONFIGURE_SQL` in engine/src/pool.rs is untouched, so autoinstall and autoload stay off.

(b) The data plane's admission of a consumer (ADR-019, ADR-020): **changes nothing.** There is no protocol/ change, and no ticket, frame or field.

(c) The page's calls (the app's commands and `capabilities/`): **changes nothing.** There is no frontends/ change.

(d) **The list is complete.** r-17-dependents.txt, exit 0, shows:
- Only engine, kernel, frontends/shell/src-tauri and renderer Cargo.toml files name the engine. In renderer's, the name is only a comment ("Never `spatial-engine`").
- The binaries are slice-host (kernel/src/main.rs), publish-bundle, the shell's main.rs, and the examples time-open, verify-bundle and make-fixture. A grep shows the examples do not stream with an area.
- There are no benches.

## Findings

**Evidence E-1, blocking.** No mutation names U1 or K3, and neither is on the "Declared without a mutation or a test" list. docs/PREREGISTRATION-TEMPLATE.md §4 asks one mutation per new test. Rests on step 4's lines for M2 and K3. Cleared by Amendment 2 item 1 below.

**Evidence E-2, blocking.** Three registered predictions cannot be observed if the tests stop at the first failing assertion:
- U2's "red on (c) and on (d)'s column with no NaN; green on the rest";
- E4's "red on both";
- M3's and M4's stream attribution.

Rests on step 5's U2 and E4 lines. Cleared by Amendment 2 item 2 (engine/tests/nan_filter_rows.rs already has `assert_no_mismatch`).

Documentation findings, not blocking. Each is a must-fix before the merge:
- **D-1:** §3 change 2's sentence on when the advisor brings the change, and §11's merge-order sequence, conflict with Amendment 1 item 4 (step 8). Amendment 2 item 4.
- **D-2:** §3 change 2's "After" ("never carried … whatever the extent") is wider than §1's bound (step 11, item 1 bullet 3). Amendment 2 item 5. The draft's matching sentence goes to the advisor with the words above.
- **D-3:** U2 and U3 name no file shape (step 3). Amendment 2 item 3.
- **D-4:** M5's row omits U2 (step 4). Amendment 2 item 1.
- **D-5:** §2.4's "For every stream with an area, `AREA_SETTING_SET` falls between…" is untrue for case (d) with a column holding NaN, which runs under the two names. Amendment 2 item 6.
- **D-6:** R6 names `FileId::S` and `ViewId::FarQuarter`, which are private to the test crate kernel/tests/first_batch_factorial.rs. The harness must re-derive S's spec and the area, and the sha256 compare already guards that. A note only; no amendment proposed.

**Architecture A-1, not blocking, cannot say.** Amendment 1 item 2 appends an ADR-021 Note in the advisor's words under the delegation. governance/AUTONOMY.md §21a names "an ADR amendment" as a §B red line. A Note of 2026-12-19 was appended the same way, as precedent. Whether a Note counts as an amendment is for the architect and the advisor; I name it only.

**Suggestion, not blocking.** trace.rs's ceiling of 12 fits only if each clause goes in as new `///` lines; the containment used 11.

## Amendment proposed (exact text, appended after Amendment 1)

```text
### Amendment 2

Made after the reviewer's form gate, attempt 1, and before any code; no build, run or mutation outcome has been seen. A declaration before any code; no class of the template's list is claimed. The rulings are the advisor's (ADV-<id>); none is the human's.

1. §4's mutations. M2 is applied to the text of `AREA_SETTING_SET`; its row reads: U1, U2; E3, predicted by D-12. M5's row reads: U3, U2. §4's list "Declared without a mutation or a test" gains: a mutation for K3, a guard of the Whole dataset's path, which carries no area comparison, so no mutation inside this piece's change reaches it.

2. U2 and E4 check every case and every stream and fail once, naming each that differs, as engine/tests/nan_filter_rows.rs's `assert_no_mismatch` does. R2 and R4 record the names; §5's per-case predictions for U2, E4's "red on both", and M3's and M4's streams are read from them.

3. U2 and U3 write their files with the `nan_filter` module's `write_nan_file`; U3's area holds every row.

4. §3, change 2's sentence on when the advisor brings the change, and §11's merge order, read with Amendment 1 item 4: the form gates run once draft ADV-2026-12-20-02 is filed, and the merge waits on the human's answer.

5. §3, change 2's "After" holds on the files §1 names; files from other writers are §5's declared gap.

6. §2.4's "For every stream with an area" reads: for every stream with an area under which `AREA_SETTING_SET` runs (§2.3, case (c), and case (d) at step 4).
```

No byte of the human's or the advisor's was found different.

## Files read

All under D:/wt/read-main-ae244b33:
- governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md (whole)
- state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-01-… (whole)
- state/consults/2026-12-20-advisor-draft-adv-2026-12-20-02-… (whole)
- state/consults/2026-12-20-item-90-…-span-check-after-the-form.md (whole)
- state/consults/2026-12-19-nan-containment-cost-run-tester-report.md (lines 715 to 834)
- state/consults/2026-12-19-nan-disabled-optimizers-deciding-probe-tester-report.md (greps, its sections 4 and 5 around file N)
- state/consults/2026-12-16-covering-value-fault-probe-tester-report.md (lines 30 to 109)
- state/consults/2026-12-19-nan-row-group-statistics-architect-reading.md (section 1)
- state/consults/2026-12-19-item-90-…-architect-reading.md (headings, section 6)
- governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md (Amendments 1 and 2, by grep and sed)
- engine/src/stream.rs (stream_inner, float_filter, build_sql's area arm by grep, the constants, FloatFilter, prepare_float_filter, check_nan, produce's head, classify, the nan_filter test module)
- engine/src/pool.rs (CONFIGURE_SQL, release_healthy, Drop, verify)
- engine/src/trace.rs (the three docs)
- engine/src/fixture.rs (FixtureSpec fields, GeometryMode, by grep)
- kernel/src/lib.rs, kernel/src/publish/mod.rs and kernel/src/bundle/mod.rs (by grep)
- kernel/src/bin/publish-bundle.rs (bbox lines)
- frontends/shell/src-tauri/src/publish.rs (`to_query`)
- kernel/tests/nan_filter_rows_skp.rs (lines 1 to 115)
- engine/tests/nan_filter_rows.rs (by grep)
- kernel/tests/first_batch_factorial.rs (by grep)
- kernel/examples (by grep)
- the Cargo.toml files (by grep)
- docs/adr/ADR-021-row-filter-on-viewport-query.md (headings, the 2026-12-19 Note, Consequences lines by grep)
- KNOWN-LIMITATIONS.md (items 90 and 105)
- docs/09 and docs/08 (headings)
- docs/PREREGISTRATION-TEMPLATE.md (the full form)
- governance/AUTONOMY.md §21 and §21a
- scripts/plan/verify-cites.mjs and verify-quotes.mjs (root lines, by grep)

My folder: D:/wt-data/i90form-gate-1220/r (r-01 to r-20).

## Departures

- My second command began with `cd /d/wt/read-main-ae244b33 2>/dev/null;` before a `cat` of the ruling. The brief says no cd; it changed nothing.
- r-01 crashed (exit 1, r-02). r-03 is its fix as a new file. In r-03's output, the first "EQUAL control" line is printed unconditionally; the real control is its `CONTROL-OK` line. A line beginning "NaN bytes" is a formatting slip in the script; the next line gives the right figures.
- The verify-quotes call shared its Bash call with a grep of the verify-cites log. The tool moved it to the background after 180 s; I read my own log after its completion notice.
- I listed my own folder once.
- r-09 exits 1 only because of the extra local ref `origin/pr-413`. r-18 exits 1 only because of the two non-path tokens.
- The checkout's git data was read only through `git -C` on the checkout.

REPORT PATH: state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-reviewer.md

No call was refused.

---

*Custodian's filing note (2026-12-20): the reviewer's form-gate hand-back, attempt 1, whole as it arrived, its lines without the two-space indent the message frame adds (29772 bytes, sha256 4ef7b92f54c5e9ec9f6659626f854568ec2c732ce2b81b168de7186f1d92f6da). The reviewer a8a3909f15bf5ac31, claude-opus-5-5 alone by the facts script, its calls from 2026-12-20T02:26:23Z to 2026-12-20T02:46:17Z; the main checkout appears only as the shell's working folder. The custodian's check: the four fenced outputs this report gives (the changed line of r-03-quotes.mjs, and lines of r-04-quotes-out.txt, r-16-ceilings-out.txt and r-10-span-out.txt) appear line for line in the reviewer's folder D:/wt-data/i90form-gate-1220/r, and its verify-cites and verify-quotes outputs there hold their PASS lines. The verdict FAIL rests on E-1 and E-2, both in the test plan. Its two marks on the draft ADV-2026-12-20-02 (item 1 bullet 3 cannot say, item 4 sentence 1 untrue) are not the architect's two, and the two gates' proposed Amendments 2 differ; the marks, both amendments and the differing words go to the advisor before any commit (ADV-2026-11-27-10 item 2; ADV-2026-12-20-01 item 5).*
