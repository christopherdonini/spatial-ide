DATES FILTERED, STEP 2, TESTS AFTER THE GATES: PUBLISHED fb9ff2a744e09170c3a5744728bcd07e872a893f; changes 4 of 4; tests part 1532 of 1650, product part 239; engine 0, fmt 0, clippy 0 (exit codes); the two SELECTs refused, `NotASingleExpression { statements: 2 }`; X1 red X2 green; verify-mutation 0, cites 0, quotes 0

One commit, with `commit -s`. ls-remote for cut/dates-filtered-step-2 equals HEAD, the status is empty, and no pull request is opened. No run showed any text admitted beyond the table's own admitted rows. Model: Sonnet 5.6, no override. No context handoff, but see departure 1.

**Departures**
1. **Gap in my record.** Some of my early calls are not in the context I can see: the scripts w-02-edit.js and w-04-kernel-move.js (which made the first edits), hold m-01, and a probe that ended rc=127 (w-05-probe.log: "w-03-probe.sh: No such file or directory"). Their completion notice reached me. I do not know why the script was missing, and I saw no refusal. I read the two scripts and the whole diff, found only the ordered changes, and ran the probe under new names (w-06).
2. **Four files differ from e2478df18, not two.** T2 and T4 are in engine/src/predicate.rs (test module) and T7 is in kernel/tests/skp_projection.rs. The brief says "in the same file" and "two test files". ADV-2026-12-26-31 item 3 orders the comment moves for the five tests, so the ruling wins. Only comment lines changed in those two files. The kernel's suite and clippy were not run (not ordered); `fmt --all --check` covers the file.
3. **X1 undone by copying the saved file back,** not by checkout, which would have dropped the uncommitted comment moves. All four files hashed OK after X1 and after X2.
4. `cargo fmt --all` in writing mode ran once outside a hold. It touched no file that was not already changed.
5. verify-quotes passed with "0 checked" for the four .rs files, so it proves nothing about them.
6. The commit message also carries the `Claude-Session:` line from the harness's attribution note.
7. The count script prints product 245: it includes the 6 lines of engine/src/fixture.rs (a doc comment), which the gates and the 1504 figure count in neither part. Without them: product 239 (226 + 13), tests 1532. With them in tests it would be 1538.

**(a) T11, at the end of the test, in engine/tests/date_filter.rs**
```rust
    let two = "1=1); SELECT 1 WHERE (1=1";
    match AdmittedPredicate::admit(two, &ds) {
        Err(PredicateAdmitError::Filter(e @ FilterError::NotASingleExpression { .. })) => {
            println!("ANSWER `{two}`: {e:?}")
        }
        other => panic!("`{two}`: expected a refusal of two statements, got {other:?}"),
    }
```
The answer, byte-copied from w-06-probe.log: ``ANSWER `1=1); SELECT 1 WHERE (1=1`: NotASingleExpression { statements: 2 }``

**(b) `is_written_date`**
```diff
-    back.as_deref() == Some(text) && text.len() == 10 && !text.starts_with("0000")
+    back.as_deref() == Some(text)
+        && text.len() == 10
+        && !text.starts_with("0000")
+        && !text.starts_with('-')
```

**(c) Six rows of T1.** Old assertion, for all six: `got.starts_with("construct: ") && got != cast && got != s1`. New: each whole answer, through `assert_answers`. In form section 4, the first five fall under the row on a passing date inside `CASE`, `COALESCE`, an array, a window, a lambda or a function's argument (refused as today); COLLATE falls under the `DATE '…' COLLATE …` row (its own class, last arm). Below, U(X) stands for ``construct: an unrecognized node class `X` — refused, never admitted, because this module cannot name what it would be admitting``.

| Text | New answer |
|---|---|
| `d = CASE WHEN zone = 'a' THEN DATE '2024-03-15' END` | U(CASE) |
| `d = COALESCE(DATE '2024-03-15', d)` | `construct: OPERATOR::OPERATOR_COALESCE` |
| `d = [DATE '2024-03-15'][1]` | `construct: OPERATOR::ARRAY_EXTRACT` |
| `d = max(DATE '2024-03-15') OVER ()` | U(WINDOW) |
| `d > DATE '2024-03-15' COLLATE nocase` | U(COLLATE) |
| `d = list_transform([1], x -> DATE '2024-03-15')[1]` | `construct: OPERATOR::ARRAY_EXTRACT` |

`d > CAST(? AS DATE)` answers as the test already had it: `construct: a bind parameter (the statement's named_param_map is non-empty)`. The form's row is yours to correct.

**(d) T1 table**
```diff
+        // A text that is no date, beside a date column.
+        ("d > 'abc'", "type: >"),
```

**Comment lines:** in the blocks of T1, T2, T4, T6 and T7, each OBSERVED line now stands directly under its RECORDED MUTATION line. Lines were reordered only; no word changed. The script is unchanged. It reads files at HEAD: before the commit it showed 5 MISS (rc=1), after it "PASS — all 12" (rc=0).

**Runs** (logs in D:/wt-data/dates2-build-1224/w2; cargo with the full PREFIX and `--locked`)

| Run | rc | Log | Summary |
|---|---|---|---|
| `test -p spatial-engine --test date_filter -- --nocapture`, first run, placeholders for (c) | 0 | w-06-probe.log | 5 passed |
| `test -p spatial-engine` | 0 | w-09-engine.log | no failure; lib 256, date_filter 5, campaign 4 passed; some tests ignored |
| `fmt --all -- --check` | 0 | w-10-fmt.log | clean |
| `clippy -p spatial-engine --all-targets` | 0 | w-11-clippy.log | warnings only, none on my lines (app_dirs.rs, dataset.rs, lod_tier_builder.rs, nan_filter_cost.rs) |
| verify-mutation | 0 | w-25-verify-mutation.log | PASS, 12 of 12 |
| verify-cites | 0 | w-22-cites.log | PASS, 328 loose references advised |
| verify-quotes, the four files | 0 | w-23-quotes.log | PASS, 0 checked |

**X1** (w-15-x1.diff, w-16-x1.log; `--no-fail-fast --lib --test date_filter`, rc=101). Changed line in `parse_and_children`: `if statements.len() != 1 {` to `if statements.is_empty() {`. Lib 256 passed; date_filter 4 passed, 1 failed: `what_is_dropped_beside_a_date_never_reaches_the_rows_and_a_second_statement_is_refused`. The assertion's message:
``` `1=1); SELECT 1 WHERE (1=1`: expected a refusal of two statements, got Err(Filter(ConstructNotAdmitted { construct: "the predicate does not compose with this module's own AND-sentinel the way real composition, `(<predicate>) AND <bbox>`, would — the caller's text re-associated across the paren this module added" })) ```
So the new row goes red, but the text is still refused: the two-sentinel comparison catches it, with a different error from the count check.

**X2** (w-17-x2.diff, w-18-x2.log; `--test admission_property_campaign`, rc=0). The line `&& !text.starts_with('-')` removed. 4 passed; no test goes red. Only that test file was run, as `is_written_date` is local to it.

**Hold lines:** each of m-01 to m-04 holds `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF ...`, then the floor lines, then `MACHINE_RELEASED project=SpatialIDE ... affinity=FFFF (cores 0-15)`. None ended with a code from 96 to 99.

**Floor:** `/c above floor`, `/d above floor` in every hold that ran a build (start and end of m-02, m-03, m-04), in m-01, and in my first and last checks.

**Pre-gate self-check**
- Interfaces: no new cross-module code; `NotASingleExpression` is the engine's variant, and its run confirms the shape.
- Claims: each points to a log above.
- User-facing messages: none changed.
- Required tests: each new row reached its assertion (the printed answers, and X1 for row (a)).

Amendment 4 was on main per in/amendment-is-on-main.txt (main at 5e327a02b0e6b65af1738d2c0528e66eb7c42da5) before the commit.

REPORT PATH: state/consults/gates/2026-12-26-dates-filtered-step-2-tests-after-the-gates-worker-report.md

No call was refused, as far as my visible record shows (departure 1).

---

The custodian's note, not the worker's words: filed as handed back, unchanged. The custodian compared by command the head, the published branch, the empty status, the four files changed, the exit codes of eight of its runs in their logs, and the printed answer of the new row: each as the report says. Lines of product code: none changed; in two of the four files only comment lines moved.


