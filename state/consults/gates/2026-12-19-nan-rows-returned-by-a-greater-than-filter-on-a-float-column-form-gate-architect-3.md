VERDICT: PASS WITH NOTES — the NaN containment form at 6b1e309c with Amendments 1 to 3, attempt 3; own findings closed 3 of 3; other gate's items true and buildable 7 of 7; own items as proposed; R2 runs as written; bounds hold; form not (one sentence, D1, words only); amendments proposed 1; words-only findings 1; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) list complete; check's statement changes nothing; decision 3 yes — reviewed: detached checkout of main @ 6b1e309ccbc23ddcc6b0691da0a276c07fde6490 (D:/wt/read-main-6b1e309c)

There is no Correctness finding and no Evidence finding, so nothing blocks. I have one Documentation finding (D1). It changes only words, so under ADV-2026-12-19-26 item 4 it goes to the advisor as words, with no fourth attempt. I also have one Architecture note on the ceiling of 480, which does not block. Amendment 3 as committed (form section "Amendments", "Amendment 3") has the same words as the ruling's fence, read side by side. I checked this by reading, not by script.

## Check 1. My own attempt-2 findings

- **E1 (T10 could not be observed green on main): closed** by item 1. The assertion that needs the accessor is left out for R2 and recorded as not compiling on main. T10 without it is observed green. §4's T10 row, §5's prediction and Amendment 2 item 6 now read of that T10, and M11 is caught by the assertion in R4. Nothing of it is open.
- **E2 (the batch-count bounds): closed** by item 2. T9's bound is now "plus two" and T12 part (i) has a bound of "plus one". Check 4 shows that each makes the test's terminal the same in every order of the cancel and the producer.
- **D1 of attempt 2 (posture (d) missed the unit-test binaries): closed** by item 3.

## Check 2. The other gate's items and item 8

- **Item 1, the words "and is recorded as not compiling on main": true and buildable.** R2 already records T1, T6, T11 and T12 that way (Amendment 2 item 6). This adds one assertion to that record.
- **Item 3, the last words "and takes the path": true.** T9, T10 and T12 part (i) stream through `Dataset::stream_with_cancel`. In the engine's unit-test binary, a filter on a NaN column reaches the SET and the check in `produce`.
- **Item 4: true.** Of the comments in `produce` (engine/src/stream.rs), two name `SPAN_STATEMENT_PREPARE`:
  - the one above `crate::trace::mark(crate::trace::PRODUCER_STARTED, 0, 0)`;
  - the one beginning "**This is not "planning"**", which sits after the `conn.prepare(sql)` call and before the `SQL_PREPARED` mark.

  The comment between the pre-prepare check and the prepare does not name the span. "Between `conn.prepare` and the `SQL_PREPARED` mark" is the right place.
- **Item 5: true.** Without step 4, a stream whose named float columns the check has just found NaN-free runs its statement under the setting:
  - For the float filter, the rows are unchanged on the narrowing's own premise, which is H2, a declared gap beyond T5's values. The rest of the form rests on that premise too.
  - For the area comparisons, a row changes only where its stored box holds NaN. That is §2.10's item 90 fact.
  - Amendment 2 item 3's undo runs "whenever the SET of step 2 was made and no RESET of step 4 succeeded". With step 4 removed, that condition always holds, so no setting reaches a later lease.

  §1's "No promise about other wrong statistics" already covers files whose statistics are wrong in some other way.
- **Item 6: true.** Each of the three quoted spans is in the form as committed, with the same words:
  - "keeps today's plan" is in §3 under "After the narrowing:", first bullet;
  - "that columns with no NaN are untouched" is in §3's list "What the advisor's Note needs from this form";
  - "the rows of every stream outside §2.10's In list" is in §5's "Declared unchanged".

  Each is untrue in the failed-RESET case, so each is rightly excepted. One more sentence of the same kind is not named; see D1.
- **Item 7: true.** It brings §6's R4 count in line with M10 and M11, which Amendment 2 items 1 and 2 add.
- **Item 8: buildable, but tight (Architecture note A1, not blocking).**
  - The production change is the private float-column function, the two constants, the SET, the guarded and drained check with its store, the step-4 RESET, the new parameters, the undo in `stream_inner`'s `Ok` arm, the two comment clauses and the `#[cfg(test)]` `run_scan_hook` call. By reading I estimate it at roughly 130 to 180 lines in this file's comment density.
  - The six unit tests (T12 in two parts) are the next part. The test module's existing tests with their doc comments run about 40 to 100 lines each; `the_pre_prepare_cancel_exit_stamps_producer_cancelled` alone is about 40. I estimate the six at roughly 250 to 350 lines.
  - The test module's own GeoParquet writer is the last part. It is buildable without a manifest change: `parquet` is a non-optional dependency in engine/Cargo.toml, and `arrow` and `wkb` are in the crate. I estimate roughly 50 to 80 lines.
  - That gives roughly 430 to 610 in all. The ceiling of 480 fits only with terse tests and comments.
  - An overrun is class 8 and §7 is never edited to match, so this is a risk to record, not a fault in the form.

## Check 3. My own items as taken

| Item | Difference from my words | Changes what it says? |
|---|---|---|
| 1 | The reviewer's ", and is recorded as not compiling on main" is inserted, and my "; §4's" becomes ". §4's". Both are the ruled choice (ADV-2026-12-19-26 item 2). | No |
| 2 | Identical | No |
| 3 | The reviewer's " and takes the path" is appended, as ruled. | No |

## Check 4. The form read whole with Amendment 3

**The bounds hold.** The evidence is in engine/src/stream.rs:
- `MAX_QUEUED_BATCHES` is 2, and the channel is `sync_channel(MAX_QUEUED_BATCHES)` in `stream_inner`.
- `BatchStream::next_into` only calls `recv`.
- `flush` reads the token before its `tx.send` and not after it. The lines, given whole:
```
    if cancel.is_cancelled() {
        // A `cancel_observed` exit, stamped like the loop-top and per-row exits: without it a
        // cancel that lands while a batch is being assembled leaves the budgeted interval no end.
        crate::trace::mark(crate::trace::PRODUCER_CANCELLED, 0, 0);
```
- The end of `produce`, given whole:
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
}
```

What the bounds give:
- **T9** (the consumer takes one batch, then cancels): at the cancel, the producer can have passed `flush`'s check for at most 1 + 2 + 1 = 4 batches. The fifth flush's check, whether in the loop or at `StreamEnd`, cannot start until batch 4's send completes. That needs the consumer to take batch 2, which happens after the cancel. With more than 4 batches the producer reads the token at the loop top or in `flush`, and ends `Err(Cancelled)`.
- **T12 part (i)** (the cancel before any batch is taken): by the same reasoning at most 3 batches can pass the check, so more than 3 makes the terminal `Cancelled`.
- **A cancel before streaming starts** gives `Cancelled` too. That covers the cancel landing before the pre-prepare check, during the SET or the check (through `classify` or `execute_guarded`'s step 2), or before `stream_arrow` (through the guard).
- **An interrupted fetch panics.** `produce`'s comment says so, and `classify_fetch_panic` turns the panic into `Cancelled`, not into an end without one.

In every such end the `Err` arm drops the lease, so the connection is discarded.

**R2 runs as written on main.** T1, T6, T11, T12 and T10's one assertion are left out and recorded as not compiling. T9 and T10 without the assertion, with the test module's writer, use only main's items: `BatchStream::connection_facts`, `Dataset::connections` and `LeaseClass`. T10's "same physical id" holds on main for two reasons:
- `ConnectionPool::acquire` pops the idle `Vec` last in, first out;
- `release_healthy` runs before the `Ok` terminal, which is the drop of `tx` at the end of the producer closure.

**The order is unchanged.**

**One sentence is left untrue (D1).** §3's "Changes declared" item 4 says "For statements in scope only". Amendment 1 item 1 and Amendment 2 item 5 already make it untrue in the failed-RESET case, and neither Amendment 2 item 5 nor Amendment 3 item 6 names it. §2.10's "for those statements only" is covered by Amendment 2 item 5's "§2.10's item 90 fact holds for it too". No other conflict was found.

## Check 5. Posture and the two readings

Posture (a): changes nothing. The docs/09 section "Predicate admission (control-plane filter parsing)" covers two things: caller-authored predicate text reaching the statically linked `json_serialize_sql`, and the fact that admission fetches no extension at run time. The SET and the RESET are engine constants that no caller text reaches, and admission and `CONFIGURE_SQL` are untouched.
Posture (b): changes nothing. No ticket, frame, field or origin rule of ADR-019 (Proposed, binds nothing) or ADR-020 (Accepted) is touched.
Posture (c): changes nothing. §8 sight 2 forbids any change under frontends/, so no command and no file under capabilities/ changes, and `viewport_query` keeps its shape and dialect.
Posture (d): with Amendments 2 and 3 the list is complete:
- the shell app takes the path;
- slice-host runs `stream_inner` with no filter;
- publish-bundle, kernel/examples/time-open.rs, kernel/examples/verify-bundle.rs and engine/examples/make-fixture.rs link the code;
- every integration-test binary and every unit-test binary of the engine, the kernel and frontends/shell/src-tauri links it, and the engine's unit-test binary takes the path.

There are no benches. No doctest binary is compiled: every fenced doc block in engine/src and kernel/src is marked `text`, and frontends/shell/src-tauri/src has none. The renderer's manifest says it never depends on `spatial-engine`.
The check's statement: changes nothing. That section binds caller SQL text at admission and the absence of a run-time extension fetch. The check runs on the stream's own lease, outside admission. It carries no caller text, only a column name that admission matched exactly to `file_schema`, wrapped by `quote_ident`. Autoinstall and autoload stay off, so a missing `isnan` fails at bind and is never fetched.

**ADR-021 decision 3: yes.** Decision 3 says the dialect field exists so that a second dialect gets its own version string "rather than silently changing what `duckdb-expr/0` means". The piece leaves the text, its parse and decision 4's WHERE string as they are. It makes DuckDB's own evaluation of the same expression hold, and it declares the change in §3 change 1, the Note and item 105.

## Findings (AUTONOMY §22)

**Correctness:** none.
**Evidence:** none.
**Documentation (must be fixed before the merge; no re-gate; words only):**
- **D1.** §3's "Changes declared" item 4, "For statements in scope only, the area comparisons are decided row by row too", is untrue when a step-4 RESET fails. In that case a statement outside §2.10's In list runs under the setting (Amendment 1 item 1; Amendment 2 item 5). Amendment 2 item 5 and Amendment 3 item 6 list the sentences excepted for that case and do not name this one.
  - Evidence: the form's §3 item 4, Amendment 2 item 5 and Amendment 3 item 6.
  - It does not block, and it is words only. It is not the human's wording.

**Architecture (not blocking):**
- **A1.** The ceiling of 480 for `engine/src/stream.rs` is tight by my estimate of roughly 430 to 610 (check 2, item 8). Any overrun is class 8, as §7 says. I propose nothing.

## Amendment proposed (words only; to be appended after Amendment 3, exact text; it goes to the advisor first)

```

### Amendment 4

Made after the architect's form gate, attempt 3, and before any code; no build, run or mutation outcome has been seen. A declaration before any code; no class of the template's list is claimed. The finding and the words are the gate's; none is a ruling, and none is the human's.

1. The sentences Amendment 2 item 5 and Amendment 3 item 6 say hold except in the case of a failed step-4 RESET also include §3's change 4, "For statements in scope only"; in that case a statement outside §2.10's In list also has its area comparisons decided row by row, and §2.10's item 90 fact holds for it (Amendment 2 item 5).
```

## Files read (all under D:/wt/read-main-6b1e309c)

- **Whole:**
  - governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md
  - state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-26-the-nan-containments-form-gates-attempt-2-both-fail-one-amendment-3-the-stream-sources-ceiling-raised.md
  - state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-gate-architect-2.md
- **In part:**
  - state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-gate-reviewer-2.md: by search, its step 5 on the ceilings, and its proposed amendment.
- **Code, by symbol:**
  - engine/src/stream.rs: `MAX_QUEUED_BATCHES`; `BatchStream`, `next_into` and `next_into_timeout`; `connection_facts`; `stream_inner` up to the post-check; `produce` up to its loop and its end; `flush` up to its send; the test module's item list, `the_pre_prepare_cancel_exit_stamps_producer_cancelled`, and the start of `filter_composition`.
  - engine/src/dataset.rs: the `Dataset` struct, its fields through `pin`; `connections`; the start of `build_index_observed`.
  - engine/src/trace.rs: `PRODUCER_STARTED`, `SQL_PREPARED` and `SPAN_STATEMENT_PREPARE`, with their docs.
  - engine/src/pool.rs: `acquire` and the `idle` pop and push, by search; `LeaseClass`, by search.
  - engine/Cargo.toml, whole.
  - kernel/Cargo.toml and frontends/shell/src-tauri/Cargo.toml: their targets and engine dependencies, by search.
  - The examples and the src/bin folders, by glob.
  - Doc-comment code fences in engine/src, kernel/src and frontends/shell/src-tauri/src, by search.
- **Constitution:**
  - docs/09_Security_and_Privacy.md: the section "Predicate admission (control-plane filter parsing)".
  - docs/adr/ADR-021-row-filter-on-viewport-query.md: Decision items 3 and 4, and decision 3's lines by search.
  - ADR-019 and ADR-020: their Status.

Budget: checks 1 to 5 were all made whole.

REPORT PATH: state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-gate-architect-3.md

No call was refused.
