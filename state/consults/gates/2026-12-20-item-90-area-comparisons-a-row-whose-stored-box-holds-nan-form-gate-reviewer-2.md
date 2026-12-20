VERDICT: PASS WITH NOTES — item 90's form at e5b7a081 with Amendments 1 and 2, attempt 2: amendment 2 bytes equal; steps carried over 1 (its six attempt-1 quotations), 2, 9, 13; test rows decidable 13 of 13; mutations caught 9 of 9; red-first holds; gaps declared; ceilings fit; amendment 2 fits; cites clean; draft -05 sentences holds 18 of 18; A-1 advisor's words suffice; amendments proposed 1; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) list complete — reviewed at main (detached read checkout D:/wt/read-main-ea0b0aab) @ ea0b0aab35a632305aa4c32ae52c150d3fdb3dcc

Mapped onto AUTONOMY §22. **Correctness:** closed. **Evidence:** closed for blocking. There is one non-blocking note (Ev-1), on the reason one declared gap gives. **Documentation:** one must-fix finding before the merge (Doc-1). The proposed Amendment 3 below clears both Ev-1 and Doc-1. Amendment 2 clears my attempt-1 E-1 and E-2, and my attempt-1 step-8 conflict.

## Step 1. The amendment's bytes

Script: D:/wt-data/i90form-gate-1220/r2/r2-01-amend.mjs. Output: r2-02-amend-out.txt, exit 0. What it does:
- slices the one fence of ADV-2026-12-20-04 (between its two ``` markers, final newline forced);
- compares that slice by Buffer.compare with the form's tail from `### Amendment 2`;
- builds `git show 348d1fe9:<form>` + "\n" + fence and compares it with the form at HEAD;
- lists the commits that touch the form after 348d1fe9;
- runs a tampered control.

Output, whole lines:
```
fence markers at (0-based) 10,38
EQUAL ruling holds exactly one fence (2 markers) :: 2
fence: lines 27 bytes 5743 sha256 0278f711feff4e4e1e1d095d29042bfc2a4a45854014321841f85a9d5649b14a
EQUAL fence lines == 27 :: 27
EQUAL fence bytes == 5743 :: 5743
EQUAL fence sha256 == brief/ruling :: 0278f711feff4e4e1e1d095d29042bfc2a4a45854014321841f85a9d5649b14a
EQUAL form from its line "### Amendment 2" to its end == fence :: tail bytes 5743 sha256 0278f711feff4e4e1e1d095d29042bfc2a4a45854014321841f85a9d5649b14a
EQUAL form at HEAD == form at 348d1fe9 + "\n" + fence :: base bytes 45340 last byte 10 head bytes 51084
commits touching the form after 348d1fe9: ea0b0aab35a632305aa4c32ae52c150d3fdb3dcc
EQUAL one commit, ea0b0aab, touches the form after 348d1fe9
files in ea0b0aab: governance/CUSTODIAN-QUEUE.json | governance/CUSTODIAN-QUEUE.md | governance/PLAN.yaml | governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md | site/data/plan.json | site/index.html | state/CUT-STATE.md
CONTROL-OK tampered fence differs
RESULT fails=0
```
- The amendment's bytes are **equal**, and nothing else in the form changed.
- ea0b0aab also carries the custodian's bookkeeping files. The form's only change in it is the amendment, so it is the amendment's own commit as far as the form goes. A note only.

**Verbatim text Amendment 2 adds:** none from an outside source. It does quote the form's own phrases for substitution. r2-13-phrases.mjs (output r2-14-phrases-out.txt, exit 0) found each of them byte for byte in the section it names:
- "For every stream with an area" (§2.4);
- "every other feature's stored smallest x (or y) in the file", the `publish-bundle` bullet, and "After" (§3, change 2);
- "every existing test's outcome" (§5);
- "red on both" (E4);
- "Declared without a mutation or a test" (§4).

The run had `CONTROL-OK` and `RESULT fails=0`.

**Carried over:** attempt 1's six quotations (the SET and RESET texts, ADR-021's Note sentence, KNOWN-LIMITATIONS item 105's sentence, D-11's table, Amendment 1's fence), all equal. Amendment 2 changes none of those texts.

## Step 2. The figures: carried over (12 of 12 hold)

Amendment 2 touches no figure in §0 or §3:
- item 12 refers to S's size and sha256 only as values R6 records;
- `MAX_QUEUED_BATCHES` + 2 is a code constant, `pub const MAX_QUEUED_BATCHES: usize = 2` (r2-03).

## Step 3. The test rows (13 of 13 decidable)

**New names.** r2-06-names.sh (output r2-07-names-out.txt, exit 0) runs `git -C <checkout> grep -l -F` for all 13 test names, `AREA_SETTING_SET`, `AREA_SETTING_PHASE` and the three new file stems, with governance/ and state/ excluded:
- `CONTROL-OK existing T9 name found in 1 file(s)`;
- every name is `ABSENT outside governance/ and state/`;
- the three new paths are `PATH ABSENT (new)`;
- `RESULT fail=0`.

**Decidable, and the file shapes:**
- **U4** (stream.rs `nan_filter` module). Decidable: it asserts a `Cancelled` terminal, a physical id that differs, and `setting_of` == "", as T9 does. Its file is the property "more than `MAX_QUEUED_BATCHES` + 2 batches in the area" (more than 4). T9's own `nan_dataset` shape meets it: 10 groups of 20,000 rows, and an area holding every row passes more rows than T9's `f > 0`. If the file falls short, the assertion fails with T9's message, not silently. The CRS: `write_nan_file` writes `LV95_PROJJSON`, and `stream_inner` refuses a `bbox_crs` other than `self.crs().identifier()`. So U4 builds `ViewportQuery::viewport(bbox, ds.crs().identifier())`, or a bbox with no CRS.
- **U5.** Decidable. `classify` with a token that is not cancelled returns `EngineError::Query(format!("{phase}: {message}"))`, unless the text is out-of-range. So the test is "text begins `area setting: `", plus `setting_live.get() == false`.
  - The setup can be written with product functions: `ds.connections().acquire(LeaseClass::Admission)` (`#[doc(hidden)] pub`), `lease.connection()` (`pub(crate)`, in crate), `Dataset::float_filter` (a private fn of `Dataset`, reachable from the child test module), `prepare_float_filter`, and the module's `path_of`.
  - "Dropped, which discards it" is pool.rs `impl Drop for Lease` → `self.pool.discard(...)`, so the locked connection never returns to idle.
  - It compiles on main: every item it names exists there.
- **U2 and U3.** Item 5 now defines their shape as `write_nan_file` through `nan_dataset`. U2's per-case collect-then-assert is the pattern of `assert_no_mismatch` (r2-05: `assert!(mismatches.is_empty(), "{} disagreements…", …join("\n"))`). The helper lives in an integration-test crate and cannot be imported, so "as … does" reads as a pattern.
- **U1, E1 to E5, K1 to K3:** carried over from attempt 1, decidable. Amendment 2 does not change their text, apart from E4's per-stream naming (item 4), which makes it more decidable.

## Step 4. The mutations, M1 to M9 (9 of 9 caught, by reading)

| Mutation | Turns red | Notes |
|---|---|---|
| M1 | E1, E2, E4, K1, K2, U2 | Also U5, unnamed. |
| M2, on the constant's text (item 3) | U1, U2; E3 predicted | U1 reads both names and its "names no other optimizer" fails; U2 (c) reads both names. |
| M3 | E4's first stream; U2 (d) on the NaN-free column | |
| M4 | E4's second stream; U2 (c) on the float column known false | |
| M5 | U3, U2 (item 3) | `setting_live` clear means no RESET, so `release_healthy` returns the connection with the setting, and the owed flag reads false. |
| M6 | T11, U2 (a) | T11's `float_of(&nan, "id > 1")` would get `area` true, run case (c), and `clean` would fail. |
| M7 | E5, U2 (d) with NaN | |
| M8 | U4 | Same physical id after `return_healthy` → `idle.push`. |
| M9 | U5, where written | The text begins `float filter setting: `. |

**Every new test is named by a mutation or declared:** U1 by M2; U2 by many; U3 by M5; U4 by M8; U5 by M9; E1, E2, K1 and K2 by M1; E3 by M2; E4 by M1, M3 and M4; E5 by M7; K3 is declared (item 3). Item 3's reason for K3 holds: `ViewportQuery::all()` has no comparison, and H4 holds on a no-area statement even under M6.

**Planned behaviour that no row or mutation reaches, read against the declared list with both amendments:**
- What remains on the list: case (c)'s SET error (only if U5 is not written), the failed step-4 SET, and K3.
- None is unreached and undeclared.
- One reason on the list is weak (Ev-1 below).

**Risk note (not a finding):** M8 is caught only if, after the cancel, the RESET (when the worker's M8 makes release conditional on it) and `verify` both succeed. The containment's M5 ("`release_healthy` on the `Err` arm", turned red by T9) is the precedent that `verify` passes there. The worker should write M8's release as not conditional on the RESET's result.

## Step 5. Red first

- **U4:** green on main and after.
  - On main: no setting; the cancel gives `Err`, then `drop(lease)` (stream.rs `Err(_) => drop(lease)`), so the next lease is another id on a fresh connection.
  - After: case (c) SETs, the cancel gives `Err`, then a drop. Green.
- **U5:** red on main. On main `prepare_float_filter` returns `Ok(())` at its early return (`float.columns.iter().all(...)` over empty columns), so U5's assertion on `Err` fails. That is red by assertion, not by compile, and it is green after (Amendment 1 item 1).
- **E-2's three predictions are now observable.** Under item 4, U2 and E4 collect every case and stream and fail once, naming each. R2 records U2's per-case names and E4's "both". R4 records M3's first-stream and M4's second-stream attribution.
- **R2's runs:** item 6 adds U4 and U5 to R2, and both compile at the merge base.

Red-first **holds**.

## Step 6. Gaps and invalidators

Invalidators 1 to 7: carried over from attempt 1; each can be checked at the build gate as listed there.

**Invalidator 8** (K3 red, on main or after) and **invalidator 2's K2 case** can be checked from the R2 log (main) and the R3 log (after). Their route is: the build stops, the advisor is told, and the advisor brings it to the human before the merge. The build gate checks the route against the PR's record of the advisor's message. It is not a test outcome.

**Item 7's route exists:**
- .github/workflows/product-ci-shell.yml runs `cargo test --manifest-path frontends/shell/src-tauri/Cargo.toml --locked`;
- its trigger comment says the engine's `src/` tree is watched (r2-11, r2-12);
- so the branch's CI run is real evidence for the shell's Rust tests.

**Declared gaps:** unchanged apart from items 1 to 3. They are declared.

**Ev-1** (below) concerns the reason given for the step-4 failure on the declared list.

## Step 7. The ceilings (fit)

r2-09-ceilings.mjs (output r2-10-ceilings-out.txt, exit 0):
```
section 7 sum 2494 files 7; with ADR-021's 10: 2504 over 8
existing doc+comment lines named: 33; worst case all rewritten counted twice: 66
T1 …: 22 lines
T9 …: 58 lines
T10 …: 46 lines
T11 …: 48 lines
scale: tests 254 + product 40 + docs/comments worst case 66 = 360; ceiling 450; FITS with margin 90
```
- **stream.rs:** the scale is U1≈T1, U3≈T10, U4≈T9, U5≈T1+10, U2≈2×T11, the product change at 40, and every doc or comment line item 8 and §2.4 name rewritten. It totals 360 against 450.
- **trace.rs, 12:** holds, since item 8 orders new lines only, with no rewrap. Carried over: the containment used 11.
- **Other rows:** unchanged by Amendment 2.

## Step 8. Amendment 2, read with the form and Amendment 1

1. **U4 and M8.**
   - Settles: §4's unit tests, its mutations and the declared list's bullet 3.
   - Untrue or in conflict: nothing. §6 R4's "M1 to M7 … roughly an hour" is superseded by item 6 for the list; the hour estimate is stale (nit).
   - Order: unchanged.
2. **U5 and M9.**
   - Settles: the declared list's bullet 1, conditionally, and tests Amendment 1 item 1's phase word.
   - Untrue or in conflict: nothing. "It names no new item, so it compiles on main" is true (step 3).
   - Order: unchanged.
3. **M2 on the constant, M5's row, K3 declared.**
   - Settles: §4's mutations and the declared list.
   - Untrue or in conflict: nothing.
   - Order: unchanged.
4. **Per-case naming.**
   - Settles: §5's predictions for U2 and E4, and §4's M3 and M4 rows.
   - Untrue or in conflict: nothing.
   - Order: unchanged.
5. **File shapes for U2 and U3.**
   - Settles: §4's U2 and U3.
   - Untrue or in conflict: nothing.
   - Order: unchanged.
6. **New rows in §5 and §6.**
   - Settles: §5's predictions, and R2 and R4.
   - Untrue or in conflict: nothing.
   - Order: unchanged; the runs are the same runs.
7. **The shell's tests at R3.**
   - Settles: §6 R3 against §5's "every existing test's outcome".
   - Untrue or in conflict: nothing (CI covers them, step 6).
   - Order: unchanged.
8. **§2.4's scope and doc comments.**
   - Settles: §2.4.
   - Conflict, in reading only: §2.5 lists "`FLOAT_FILTER_SET`, `FLOAT_FILTER_RESET`" among what stays the same, and §8's sight 6 says "`FLOAT_FILTER_SET` or `FLOAT_FILTER_RESET` changed by one byte". Item 8 orders their doc comments changed. A build gate applying sight 6 to the item rather than to the text would block a change item 8 orders (Doc-1).
   - Order: unchanged.
9. **Invalidator 8 and the route.**
   - Settles: §5's invalidators.
   - Untrue or in conflict: nothing.
   - Order: **changes**. It adds a conditional step (the advisor to the human) before the merge.
10. **§3, change 2's wording.**
    - Settles: §3, change 2.
    - Untrue or in conflict: nothing. The `--limit` clause holds against build_sql: `ORDER BY {source_column} ASC` from `RowOrdering::ByIdentityAscending`, then ` LIMIT {n}`; publish-bundle builds `limit` into both of its queries.
    - Order: unchanged.
11. **When the draft goes to the human.**
    - Settles: §3, change 2's sentence on when the advisor brings the change, and §11's merge order.
    - Untrue or in conflict: nothing.
    - Order: **changes**. The human's draft now follows both attempt-2 reads marking every sentence as holding.
12. **R6's harness.**
    - Settles: §6, R6.
    - Untrue or in conflict: nothing. `FileId::S` → `evidence_dir().join("parcels-145mb.parquet")` and `ViewId::FarQuarter`'s `bbox(cols)` exist in kernel/tests/first_batch_factorial.rs. The test asserts `predicted_rows(FileId::S, ViewId::FarQuarter) == 25_108`, which matches D-11's Rows.
    - Order: unchanged.

**Item 11 clears my attempt-1 step-8 conflict.** Amendment 1 item 4 covered the header's Order item 1 and §9. Item 11 now names the other two places: §3, change 2's sentence and §11's merge order.

## Step 9. The span check: carried over

Amendment 2 adds no §7 file and no path the span check lists. Its run before the build gates is ordered apart (ADV-2026-12-20-03 item 3).

## Step 10. The cites (clean)

**Paths Amendment 2 names** (r2-15-amend2-paths.txt) all EXIST:
- the two attempt-1 gate reports;
- engine/tests/nan_filter_rows.rs;
- kernel/tests/first_batch_factorial.rs;
- frontends/shell/src-tauri;
- engine/src/stream.rs;
- engine/src/trace.rs.

**verify-cites:** `timeout 600 node D:/wt/read-main-ea0b0aab/scripts/plan/verify-cites.mjs`, tool timeout 600000. REPO_ROOT comes from the script's own path, and git runs with `cwd: repoRoot`. Output: r2-16-verify-cites-out.txt, ending:
```
verify:cites PASS — every rooted (in-tree) path:line reference across 6080 file(s) resolves. (310 loose reference(s) advised above.)
exit 0
```
A grep for `NAN-IN-A-STORED-BOX|item-90-area|adv-2026-12-20` counts 0; the control grep counts 3. Nothing is advised about the form.

**verify-quotes:** the same form, run as a background call and read after its notice. Output: r2-17-verify-quotes-out.txt, ending:
```
verify:quotes PASS — 461 checked, 429 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 988 ruling cites resolved, 0 ruling-cite errors.
exit 0
```
The same grep counts 0; the control `verify:quotes PASS` counts 1.

## Step 11. Draft ADV-2026-12-20-05 (18 of 18 hold)

**Item 1:**
- Lead ("I take the change … as its Amendment 2 corrects it"): holds.
- Bullet 1 (the file in question): holds.
- Bullet 2, sentence 1 (today: carried though not held, or left out though held): holds. `to_query` gives bbox Some with no filter, and today's statement has the four comparisons and no setting.
- Bullet 2, sentence 2 (depends on the view, the other stored values and the other features): holds (§3, change 2 Before, as item 10 corrects it).
- Bullet 3, sentence 1 ("After the fix … does not carry such a feature, whatever the view."): holds, read with sentence 2 (§2.3 case (c); E1, E2, K2).
- Bullet 3, sentence 2 (files written the way the tests write them; other programs not tested): holds. This is §1's bound and §5's declared gap; the E and K files both come from the arrow-rs writer.
- Bullet 4, sentence 1 (largest x or y as today): holds (H2, E3; a reading).
- Bullet 4, sentence 2 (a later piece): holds (the covering fix's tile half).
- Bullet 5 (the Whole dataset carries every such feature, before and after): holds. `ViewportQuery::all()` has no WHERE and no limit; K3 tests it.
- Bullet 6, sentence 1 (publish-bundle with and without `--bbox`): holds, read with sentence 2.
- Bullet 6, sentence 2 (`--limit`: at most that many, lowest ids first, room for the next id): holds. build_sql appends `ORDER BY {source_column} ASC` and then `LIMIT {n}`; publish-bundle passes `limit` with bbox Some/None.

**Item 2:**
- Sentence 1 (nothing in the app says so): holds; no shell change.
- Sentence 2 (KNOWN-LIMITATIONS, in the advisor's words at the merge): holds (§11).

**Item 3** (two bundles, same record, different features): holds (D-7; the manifest's `covering-bbox-intersects` with the extent either way).

**Item 4:**
- Sentence 1 (a reading, from the engine's code and trial runs of the engine's area query, not from an export): holds.
- Sentence 2 (no export run): holds.
- Sentence 3 (the tests run one): holds (K2 and K3 through `publish_unguarded`).
- Sentence 4 (the build stops and it comes back to me before the merge): holds (invalidator 2's K2 case and invalidator 8, Amendment 2 item 9).

No sentence is marked untrue or cannot say, so no words are proposed.

## Step 12. A-1

I no longer hold that the further Note to ADR-021 needs the human's typed words. The human's delegation of 2026-11-13 (state/directives/2026-11-13-the-humans-message-…, its item 2, read whole) names "ADR notes, amendments and statuses" among what the advisor now rules. The advisor's words suffice.

## Step 13. Posture, §9: carried over

Amendment 2 adds only tests, mutations, comment and doc-comment lines, wording and records. U5's `SET lock_configuration` is test-only text.
- (a) docs/09: changes nothing.
- (b) The data plane's admission of a consumer (ADR-019, ADR-020): changes nothing.
- (c) The page's calls (the app's commands and `capabilities/`): changes nothing.
- (d) The list is complete. Item 7's shell Rust tests are already in (d)'s "every cargo integration-test and unit-test binary of … frontends/shell/src-tauri".

## Findings

**Ev-1 (Evidence, not blocking).** The declared bullet on a failed step-4 `AREA_SETTING_SET` gives the reason "no seam reaches it". By my reading (not run), Amendment 2 item 2's own technique reaches it:
- `check_nan` already calls the thread-local `crate::cancel::test_support::run_scan_hook()` (cancel.rs `install_scan_hook(hook: impl FnOnce() + 'static)`);
- a hook holding a second connection to the lease's in-memory database (duckdb-rs `try_clone`, which I did not check in the vendored source) could set `lock_configuration` between the containment's SET and step 4.

It does not block, because the code holds the behaviour. stream.rs `float.setting_live.set(true)` is set before the check, so a failed step-4 SET leaves the two names live. The Ok arm's RESET then runs, and on failure the lease is dropped. Rests on r2-08-hook-grep.txt and the stream.rs lines read. The reason's words are corrected in Amendment 3, item 2.

**Doc-1 (Documentation, must-fix before the merge).** §2.5's "`FLOAT_FILTER_SET`, `FLOAT_FILTER_RESET`" and §8's sight 6 ("… changed by one byte") can be read over the items, doc comments included, while Amendment 2 item 8 orders those doc comments changed. Rests on step 8, item 8. Fixed by Amendment 3, item 1.

**Suggestions (not findings):**
- M8's mutation should release the connection whatever the RESET returns (step 4's risk note).
- Where the worker drops U5 under item 2's condition, the PR body should quote U5's failing line showing the SET accepted under `lock_configuration`, so the build gate can tell that case from a U5 failing for another reason.
- U5's name says "ends the stream" but it calls `prepare_float_filter` only (nit).
- §6 R4's "roughly an hour" predates M8 and M9 (nit).

## Amendment proposed (exact text, appended after Amendment 2; to the advisor before any commit)

```text
### Amendment 3

Made after the reviewer's form gate, attempt 2, and before any code; no build, run or mutation outcome has been seen. A declaration before any code; no class of the template's list is claimed. The words are the reviewer's, for the advisor's ruling; none is the human's.

1. §2.5's "`FLOAT_FILTER_SET`, `FLOAT_FILTER_RESET`" and §8's sight 6 read on the two constants' texts; their doc comments change as Amendment 2 item 8 has it, comment and doc-comment lines only.

2. §4's bullet under "Declared without a mutation or a test" on a step-4 `AREA_SETTING_SET` that fails reads: a step-4 `AREA_SETTING_SET` that fails: no product seam makes it fail, and this piece writes no test for it; the code holds it, since `setting_live` stays set from the containment's SET, so the statement runs under the two names and the undo after it runs as D-4 has it.
```
Clause check:
- "stays set from the containment's SET": stream.rs `prepare_float_filter`, `float.setting_live.set(true)` after `FLOAT_FILTER_SET`.
- "runs under the two names": step 4 replaces only the RESET (§2.3 (d)).
- "the undo … as D-4 has it": `stream_inner`'s `Ok(())` arm, the RESET, or a drop on failure.

No byte of the human's or the advisor's was found different.

## Files read (all under D:/wt/read-main-ea0b0aab unless named)

- **The form,** whole.
- **Rulings and drafts, whole:** ADV-2026-12-20-04; draft ADV-2026-12-20-05; the 2026-11-13 grant directive (for step 12).
- **ADV-2026-12-20-01:** not reopened. Amendment 1 is unchanged and was checked at attempt 1.
- **Attempt-1 reports:** mine and the architect's, whole.
- **engine/src/stream.rs:** `stream_inner`; `float_filter`; build_sql's ORDER BY and LIMIT and its tail; the constants and `FloatFilter`; `prepare_float_filter`; `check_nan`; `produce` up to `execute_guarded`; `classify`; the `nan_filter` module whole; the symbol list (r2-03).
- **engine/src/pool.rs:** `CONFIGURE_SQL`, `acquire`, `configure_new`, `return_healthy`, `discard`, `Lease`, `release_healthy`, `Drop`, `verify`.
- **By grep:** engine/src/cancel.rs (the scan hook); engine/tests/nan_filter_rows.rs (`assert_no_mismatch`); kernel/src/bin/publish-bundle.rs (`--limit`, `--bbox` and the query); kernel/tests/first_batch_factorial.rs (`FileId::S`, `ViewId::FarQuarter`); the containment form's mutation table and phase-word lines; .github/workflows (the shell's cargo test, plus lines 40 to 80 of product-ci-shell.yml); scripts/plan/verify-cites.mjs and verify-quotes.mjs (root and git cwd).
- **governance/AUTONOMY.md:** §21 to §21d and §31.
- **My attempt-1 folder:** listed only.
- **Not read:** engine/src/trace.rs (Amendment 2 item 8 orders only new doc lines there; the ceiling was carried over); docs/PREREGISTRATION-TEMPLATE.md (attempt 1's reading stands).

My folder: D:/wt-data/i90form-gate-1220/r2, files r2-01 to r2-18.

## Departures

- My first Bash call began `cd /d/wt/read-main-ea0b0aab 2>/dev/null;` before a read-only `ls`. The brief says no cd; it changed nothing.
- Several read-only greps printed only to the tool and were not kept in a file of my folder: the try_clone `git grep`, the verify scripts' root grep, the containment's mutation grep, the AUTONOMY §31 awk, the cat of the grant directive, and the count greps on the two verify logs.
- I listed my own folder once.
- I read the 2026-11-13 grant directive, which the brief did not name, for step 12.
- I did not read engine/src/trace.rs.

REPORT PATH: state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-reviewer-2.md

No call was refused.

---

*Custodian's filing note (2026-12-20): the reviewer's form gate, attempt 2, whole as it arrived, its lines without the two-space indent the message frame adds (24059 bytes, sha256 b5dea44b9db96d13f80f1dadb7f8d5310b4ebdc9120c8d31e025406513aa7d67). The reviewer a2b525eef95668a91, claude-opus-5-5 alone by the facts script, its calls from 2026-12-20T03:42:26Z to 2026-12-20T03:58:09Z; the main checkout appears only as the shell's working folder. The custodian's check: three of the four plain fenced outputs this report gives (r2-02-amend-out.txt, and the endings of r2-16-verify-cites-out.txt and r2-17-verify-quotes-out.txt) appear line for line in the reviewer's folder D:/wt-data/i90form-gate-1220/r2, and its names and phrases outputs there hold their RESULT lines. The fourth, from r2-10-ceilings-out.txt, is an excerpt, not whole lines as the brief asked: it leaves out nine of the file's lines and shortens four test names with an ellipsis; each shortened line matches a line of the file at both ends, and its figures are the file's. It marks every sentence of the advisor's draft ADV-2026-12-20-05 as holding, so nothing went to the advisor at once. Its own departures are in its report. Its proposed Amendment 3 differs from the architect's; both go to the advisor whole, side by side, before any commit (ADV-2026-11-27-10 item 2).*
