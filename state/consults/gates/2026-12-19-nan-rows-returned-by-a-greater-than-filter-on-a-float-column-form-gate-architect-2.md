VERDICT: FAIL — the NaN containment form at 38f05f84 with Amendments 1 and 2, attempt 2; own findings closed 9 of 10; other gate's items true and buildable 6 of 9; own items as proposed; no leak between holders holds; hook test only; form not; amendments proposed 1; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) list complete; check's statement changes nothing; decision 3 yes — reviewed: detached checkout of main @ 38f05f84f445e6a2dfa88cb509b0a105f4e13be3 (D:/wt/read-main-38f05f84)

The FAIL rests on two Evidence findings, E1 and E2. Both are in the test plan, not in the planned product code, and one appended Amendment 3 (below) fixes both. There is no Correctness finding. The wording-block route does not apply because both findings change what test code does. None of the sentences involved is the human's wording.

## Check 1. My own attempt-1 findings

- **E1 (T12 could not fail on the harmful store): closed** by Amendment 2 item 1. Part (ii) and M10 are deterministic (see check 2).
- **E2 (the column label and "read only the area's rows"): closed** by item 8, which takes the reviewer's words and my last sentence, and redefines the column of §0 D-17.
- **D1 (posture (d)): closed** by item 9.
- **D2 (falsification 2 and sight 4 against Amendment 1 item 1): closed** by item 5, which also covers the sentences the reviewer named.
- **D3 (step 4's RESET not declared): closed** by item 4.
- **D4 (R2 procedure): closed in part, and still blocks (E1 below).** Item 6 is my words, taken as proposed. Item 2 then adds to T10 an assertion that does not compile on main, so item 6's procedure no longer holds for T10.
- **D5 (the undo's trigger, the lock, the drain): closed** by item 3.
- **D6 (the trace docs): closed** by item 10. I confirmed by symbol that the docs of `PRODUCER_STARTED` and `SQL_PREPARED` in engine/src/trace.rs each present the span as the cost of `conn.prepare()`.
- **D7 (the stream.rs ceiling): closed** by item 15 (360).
- **D8 (section order): closed with no action**, per ADV-2026-12-19-24 item 5.

## Check 2. The reviewer's items and item 15

**T12 part (i): true, buildable, but its terminal is not deterministic (E2).**
- *Can its cancel reach the check?* Yes, but only by timing. The cancel can land:
  - before `produce`'s check for a cancel before prepare, so the fact stays absent;
  - during the SET, so the SET fails, `classify` returns `Cancelled`, and the fact stays absent;
  - inside the guarded check, so nothing is stored;
  - after the check, so the fact is stored true (NaN is in the last group).
- In every one of those orders a correct build gives "absent or true", so part (i) is a sound guard. It cannot force the cancel into the check, so M10's catch rests on part (ii) alone, as item 1 says ("by part (ii)").
- *What discard means for the setting:* each pooled connection is its own `Connection::open_in_memory` (`ConnectionPool::configure_new`). `Lease`'s `Drop` calls `discard` and drops the `Physical`, so the setting dies with that database.
- *The gap:* `next_into` never reads the token, `flush` checks the token before its `tx.send` and not after, and `produce` returns `Ok(())` after its last flush. So a producer blocked sending its last batch ends `Ok` after the cancel. Part (i) names no batch count, so "the terminal is `Cancelled`" and "the connection is discarded" are not guaranteed.

**Item 2 (T10's added assertion, M11): true; M11 is caught.**
- Under M11 the check finds NaN, nothing is stored, there is no step-4 RESET, the statement runs under the setting and the undo follows. Rows are unchanged; the fact is absent, so T10 turns red.
- *The conflict (E1):* the assertion reads the new map through the new `pub(crate)` accessor (§2.3), which main does not have. T10 then cannot compile on main. That contradicts §4's "Main: green" for T10, §5's prediction that T10 is green on both, and item 6.

**Item 7: true.** The cost run's TABLE gives:
- B at p50 130342 and p95 157358;
- C at p50 128841 and p95 162596;
- min to max of 111954–163749 for B and 113694–168488 for C.
The report's own reading says the SET and the RESET add little.

**Item 8, the reviewer's words: true** against the report's MEASUREMENT 3:
- A's scan carries `Filters:` with the area and the filter, and 12,494 rows.
- B, C, E and E′ carry no `Filters:` block, and 100,000 rows.
- B shows a separate FILTER operator above the scan.
- The report says: Row groups read: **not shown**.
Since every row came out of the scan, every row was read, so §3 change 2 ("reads the whole file") stands.

**Item 11: true.** `impl ViewportQuery { pub fn all() }` and `Dataset::stream_for_publish` are in engine/src/stream.rs.

**Item 12: true.** The shell's `commands::viewport_query` calls `host.viewport_query`, and §8 sight 2 forbids any frontends/ change.

**Item 13: buildable.** It is a reading rule against CI.

**Item 14: T2 true; T9 off by one (E2).**
- *T2:* `build_sql` appends ` LIMIT {n}` with no ordering, so "a subset of the expected ids, with min(limit, size) members" is the right assertion.
- *T9:* the cancel comes after the consumer has taken batch 1. At that point the queue can hold batches 2 and 3 (`sync_channel(MAX_QUEUED_BATCHES)`, which is 2), with the producer blocked sending batch 4 after passing `flush`'s cancel check. If batch 4 is the last (N = 4, which "more than `MAX_QUEUED_BATCHES` plus one" allows), the producer ends `Ok`, `release_healthy` runs, and the terminal is not `Cancelled`. N must exceed `MAX_QUEUED_BATCHES` plus two.

**Item 15: true.** 360 + 40 + 1,000 + 450 + 260 + 60 + 12 + 8 + 12 = 2,202 over 9 files.

The lines that decide E2, verbatim, whole lines, from engine/src/stream.rs `MAX_QUEUED_BATCHES`:
```
pub const MAX_QUEUED_BATCHES: usize = 2;
```
and from the end of `produce`:
```
    if !pending.ids.is_empty() {
        let target = policy.target_for(emitted);
        flush(
            &mut pending,
            envelope,
            cancel,
            stats,
            tx,
            emitted,
            target,
            report_bounds,
            compact_attribute_retention,
            BatchCut::StreamEnd,
        )?;
    }
    Ok(())
```

**Part (ii), my item read as code: deterministic.**
- `test_support::install_scan_hook` and `run_scan_hook` exist, `pub(crate)` and `#[cfg(test)]`, in engine/src/cancel.rs. No cancel.rs change is needed, so §7 and §8 hold.
- In both precedents the prepare sits inside the guarded closure (`run_identity_scan` inside `execute_guarded` in `admit_identity`'s path; `SpatialIndex::scan` inside `execute_guarded` in `build_observed`'s path).
- If the hook fires inside the guard, the query is either interrupted (then `classify` returns `Cancelled`) or completes, after which step 4 returns `Guarded::Cancelled`.
- If it fires before the guard, step 2 returns `Guarded::Cancelled`.
- Either way the call ends `Cancelled`, and M10 then stores false, so part (ii) turns red.

## Check 3. My own items as taken

| Item | Difference from my words | Changes what it says? |
|---|---|---|
| 1, part (ii) and M10 | "The part asserts that" became "; the call ends"; M10 adds "by part (ii)" | No |
| 3 | "The map's lock" became "The lock of the fact's map (§2.3)" | No |
| 4 | "step 4" became "§2.4 step 4"; "item 2's undo" became "item 3's undo" (renumbering) | No |
| 5 | Adds §1's and §2.3's sentences (the reviewer's) and "which no test reaches"; both are true | No |
| 6 | Identical | No (but see E1) |
| 9 | "is read as:" became "reads:" | No |
| 10 | Identical | No |
| 8, last sentence | "the unset statement" became "the statement without the setting" | No |

## Check 4. The change read with Amendment 2

**No leak between holders: holds.** In `stream_inner`'s closure, path by path:

| Path | What happens |
|---|---|
| `Ok`, no SET | `release_healthy` |
| `Ok`, SET, step-4 RESET succeeded | `release_healthy` |
| `Ok`, SET, no step-4 RESET (a NaN column) | undo, then `release_healthy`, or drop if the undo fails |
| `Ok`, step-4 RESET failed (item 5) | the undo runs again, then the same |
| Any `Err` (SET, check, cancel, lost consumer) | `drop(lease)`, which discards |
| Unwind, or the spawn's closure dropped | `Lease`'s `Drop` discards |

- The undo runs after `thread_cancel.detach()`, so no late cancel interrupts it.
- `verify` failing after the undo also discards.

**Item 3's lock: no new wait.** It is held only to read or insert a fact, never across a statement. It is never nested with the pool's `state` lock, because no pool call happens under it. Contention is a map access only, consistent with §3's accepted risk that up to 4 first streams each check.

**The hook: test only.** `#[cfg(test)]` compiles it out of every non-test build of the engine library, including the library as linked by engine/tests, the kernel and the shell. `SCAN_HOOK` is thread-local, and product checks run on producer threads.

**ADR-006: a stream stays a pure read.** That is the "Pure transformations" row. The SET and the RESET are connection-local engine state that never reaches another lease, and the map is an in-memory memo of a file fact. The class is unchanged.

## Check 5. The form read whole with Amendment 2

- **Untrue in combination (E1):** §4's T10 "Main: green", §5's "T5, T7, T8, T9 and T10 are green on both", and Amendment 2 item 6, each read against Amendment 2 item 2.
- **Untrue (E2):** Amendment 2 item 14's "so the cancel lands before the producer ends" at N = 4.
- **No other conflict found.** The declared list's "a test-only seam would have no product caller" concerns the failing RESET and stays true, since no hook reaches the RESET.
- **The order is unchanged.**
- **Item 15 fits §2 and §4 as amended.** stream.rs at 360 holds the production change, six unit tests (T12 in two parts) and the hook call; it is tight, and an overrun is class 8.

## Check 6. Posture and the two readings

Posture (a): changes nothing — docs/09's section governs caller-authored predicate text reaching the statically linked admission parser, and admission's no-runtime-fetch property. The SET and the RESET are engine constants that no caller text reaches. Admission, the allowlist and `CONFIGURE_SQL` are untouched.
Posture (b): changes nothing — no ticket, frame, field or origin rule of ADR-019 (Proposed) or ADR-020 (Accepted) is touched.
Posture (c): changes nothing — §8 sight 2 forbids any frontends/ change, so no command and no capabilities/ file changes, and `viewport_query` keeps its shape and dialect.
Posture (d): the integration binaries the change reaches:
- **Takes the path:** the shell app (`commands::viewport_query`, then `SkpHost::viewport_query`, then `open_engine_stream` with a filter).
- **Runs `stream_inner` with no filter:** slice-host. `StreamParams` in kernel/src/params.rs has no filter, and kernel/src/lib.rs builds `ViewportQuery::viewport` or `ViewportQuery::all`.
- **Link the code without taking it:**
  - publish-bundle, where `filter: None` is literal and `preflight_pinless_parts` refuses any filter;
  - kernel/examples/time-open.rs and kernel/examples/verify-bundle.rs;
  - engine/examples/make-fixture.rs.
- **Integration-test binaries:** every one of the engine, the kernel and frontends/shell/src-tauri.

Item 9's list is complete for product and integration binaries. There are no benches, the protocol crates do not depend on the engine, and the renderer explicitly does not. The crates' own unit-test binaries are not named (D1).

The check's statement: changes nothing. The section bounds two things: caller SQL text reaching `json_serialize_sql`, and runtime extension fetch at admission. The check:
- runs outside admission, on the stream's own lease;
- carries no caller text, only a name admission matched byte-equal to `file_schema`, wrapped by `quote_ident`;
- runs where `CONFIGURE_SQL` keeps autoinstall and autoload off, so a missing `isnan` fails at bind and is never fetched.

**ADR-021 decision 3: yes.** Decision 3 guards against a silent change of what `duckdb-expr/0` means. The text, the parse and decision 4's WHERE string are untouched. The piece makes DuckDB's own ordering of the same expression hold, and the change is declared (§3 change 1, the Note, item 105).

## Findings (AUTONOMY §22)

**Correctness:** none.

**Evidence (blocking):**
- **E1. T10 cannot be observed green on main as amended.** Amendment 2 item 2's assertion needs the new accessor. This contradicts §4's T10 row, §5's predictions and Amendment 2 item 6. Evidence: engine/src/dataset.rs `Dataset` has no such field on main; form §2.3, §4 and §5. Fixed by Amendment 3 item 1.
- **E2. Two batch-count bounds.**
  - T9's bound in Amendment 2 item 14 is one short.
  - T12 part (i) names none.
  - Either test can end `Ok`, and so be red on a correct build.
  - Evidence: engine/src/stream.rs `flush` (the cancel check before `tx.send`), the end of `produce`, `MAX_QUEUED_BATCHES`, and `BatchStream::next_into` (which does not read the token).
  - Fixed by Amendment 3 item 2.

**Documentation (must-fix before the merge, no re-gate):**
- **D1.** §9 posture (d), as Amendment 2 item 9 reads it, names "every cargo integration-test binary" but not the crates' unit-test binaries, which link the code; the engine's runs T1, T6 and T9 to T12. Fixed by Amendment 3 item 3.

**Architecture:** none new.

## Amendment proposed (append after Amendment 2, exact text; it goes to the advisor first)

```

### Amendment 3

Made after the architect's form gate of 2026-12-19, attempt 2, and before any code; no build, run or mutation outcome has been seen. A declaration before any code; no class of the template's list is claimed. The findings are the gate's; none is a ruling.

1. T10 on main. Amendment 2 item 2's assertion reads the dataset's fact through the accessor of §2.3, which main does not have, so T10 with that assertion does not compile on main. For R2 that one assertion is left out, with T1, T6, T11 and T12 (Amendment 2 item 6), and T10 without it is observed green on main; §4's "Main: green" for T10, §5's prediction for T10 and Amendment 2 item 6 are read of T10 without that assertion. M11 turns T10 red by that assertion, in R4.

2. The batch counts. `flush` checks the token before its send and not after, and `produce` returns `Ok` after its last flush, so a producer blocked sending its last batch ends its stream `Ok` after a cancel. T9's file therefore gives more batches under its filter than `MAX_QUEUED_BATCHES` plus two, the one batch its consumer takes before the cancel counted; Amendment 2 item 14's "plus one" reads "plus two". T12 part (i)'s file gives more batches under its filter than `MAX_QUEUED_BATCHES` plus one, so its terminal is `Cancelled` and its connection discarded in every order of the cancel and the producer.

3. §9 posture (d), as Amendment 2 item 9 reads it, also names the unit-test binaries of the engine, the kernel and frontends/shell/src-tauri, which link the code; the engine's runs T1, T6 and T9 to T12.
```

## Files read (all under D:/wt/read-main-38f05f84)

- **Whole:**
  - governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md
  - state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-24-the-nan-containments-form-gates-attempt-1-both-fail-one-amendment-2-three-ceilings-a-sentence-corrected.md
  - state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-gate-architect.md
- **In part:**
  - state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-gate-reviewer.md: its headings, findings and proposed items by search; steps 4 to 8 read.
  - state/consults/2026-12-19-nan-containment-cost-run-tester-report.md: sections "S AND S′" through "MY READING OF THE TABLE".
- **Code, by symbol:**
  - engine/src/stream.rs: `ViewportQuery` and `all`; `ConnectionFacts`; `BatchStream` and `next_into`; `stream_inner` up to the lease decision; `quote_ident`; `produce`, whole; `flush` to its send; `MAX_QUEUED_BATCHES`; the `LIMIT` sites by search.
  - engine/src/cancel.rs: `Inner`, `Guarded`, `cancel_inner`, `execute_guarded`, `attach`, `detach`, `test_support`.
  - engine/src/pool.rs: `acquire`, `configure_new`, `return_healthy`, `discard`, `Lease`, `release_healthy`, `Drop`, `verify`.
  - engine/src/dataset.rs: the `Dataset` struct, `read_kv_metadata`, `probe_schema`, `run_identity_scan`, and the `execute_guarded` call sites by search.
  - engine/src/index.rs: `scan`, and the `build_observed` guard site by search.
  - engine/src/trace.rs: the docs of `PRODUCER_STARTED`, `SQL_PREPARED` and `SPAN_STATEMENT_PREPARE`.
  - kernel/src/params.rs: `StreamParams`.
  - kernel/src/main.rs, kernel/src/lib.rs and kernel/src/skp.rs: by search.
  - kernel/src/bin/publish-bundle.rs: the `ViewportQuery` construction.
  - kernel/examples and engine/examples: by search.
  - frontends/shell/src-tauri/src/commands.rs: `viewport_query`, by search.
  - The root Cargo.toml, whole; the other Cargo.toml files by search.
- **Constitution:**
  - docs/09_Security_and_Privacy.md, the section "Predicate admission (control-plane filter parsing)".
  - docs/adr/ADR-021-row-filter-on-viewport-query.md: Decision, items 1 to 6's start.
  - docs/adr/ADR-006-lineage-undo-side-effects.md: by search.
  - ADR-019 and ADR-020: Status and the start of Context.

Budget: all six checks were made whole.

REPORT PATH: state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-gate-architect-2.md

No call was refused.
