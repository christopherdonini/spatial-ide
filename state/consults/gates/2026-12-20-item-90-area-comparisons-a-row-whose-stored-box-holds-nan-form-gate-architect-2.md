VERDICT: PASS WITH NOTES — item 90's Amendment 2 at ea0b0aab, the architect's read; items hold 12 of 12; conflicts 1; order changed; attempt-1 findings cleared 10 of 10; boundary kept; A-1 advisor's words suffice; draft -05 sentences holds 18 of 18; amendments proposed 1; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) list complete — reviewed: main (detached read checkout D:/wt/read-main-ea0b0aab) @ ea0b0aab35a632305aa4c32ae52c150d3fdb3dcc

How this maps onto AUTONOMY §22:
- **Correctness:** closed. Nothing blocks.
- **Evidence:** closed. One point cannot be said by reading: whether the bundled DuckDB refuses a SET after `lock_configuration`. Amendment 2 item 2 already provides the stop for that case.
- **Documentation:** two findings to fix before the merge (Doc-A and Doc-B). Amendment 3 below fixes both.
- **Notes:** two.

Amendment 2 in the form (the Amendment 2 section) matches the ruling's fence when I read them side by side. I did not hash it.

## 1. Amendment 2, item by item

**Item 1 (U4, M8).**
- Changes: §4's engine unit tests, the Mutations table, and the third bullet of §4's "Declared without a mutation or a test".
- Holds. U4 is T9 (`a_cancelled_stream_under_the_setting_never_returns_its_connection`, in `nan_filter`) with an area in place of the filter. On main it is green: the filter's columns are empty, so `prepare_float_filter` returns at once; the cancel gives `Err`; `Err(_) => drop(lease)`; `Lease`'s `Drop` calls `pool.discard`.
- After the piece, case (c) sets `setting_live`. M8 then runs the RESET and `release_healthy` on the `Err` arm, so the connection goes back to `idle` and U4's physical-id assertion fails. `disabled_optimizers` reads empty under M8, so only the id catches M8, and U4 asserts the id.
- The containment's M5 (`release_healthy` on the `Err` arm, caught by T9) shows that `verify` passes after a cancel. U4 can be built and M8 is caught.
- No conflict. Order unchanged.

**Item 2 (U5, M9).**
- Changes: §4's tests and mutations, and, conditionally, the first declared bullet.
- Holds, against the real interface: `prepare_float_filter(conn, path, cancel, float)`, `Dataset::float_filter(&self, q)`, and `classify`, which builds `EngineError::Query(format!("{phase}: {message}"))`.
- U5 reaches case (c)'s error with no test-only path in product code. The test locks its own leased connection, calls the product function, and drops the lease, which `Lease`'s `Drop` discards.
- It compiles on main: it uses the literal text `area setting: `, not the new constant. It is red on main, because the early return gives `Ok`.
- M9 changes the prefix to `float filter setting: `, so U5 turns red.
- I cannot say by reading whether DuckDB refuses the SET after `lock_configuration`. If it does not, the stop leaves the form whole: Amendment 1 item 1's bullet stands and the PR body records it. One leftover: item 6's "R2 runs U4 and U5" and "R4 runs M1 to M9" do not say "where written" (Doc-B).
- The test name says "ends the stream", but the test reaches only `prepare_float_filter` (Doc-A).
- Order unchanged.

**Item 3 (the M2, M5 and K3 rows).**
- Holds.
- M2 makes the text of `AREA_SETTING_SET` equal to `FLOAT_FILTER_SET`'s two names. U1 then reads `filter_pushdown,statistics_propagation`, which breaks "names no other optimizer", so U1 is red.
- U2's case (c) rows and its (d) row with no NaN are red.
- E3 is red by D-12's reading: with `filter_pushdown` off there is no skip at the scan, and NaN >= edge is true.
- So M2 reaches U1 as well as U2 and E3.
- M5 adds U2, because U2 reads `setting_live`.
- K3's declaration is true: `ViewportQuery::all()` gives no WHERE, so M6 changes only the setting, not K3's rows.
- No conflict. Order unchanged.

**Item 4 (U2 and E4 report every mismatch).**
- Holds. `assert_no_mismatch` (engine/tests/nan_filter_rows.rs) collects first and fails once.
- It sits in another test crate, so U2 and E4 must re-implement it. "As … does" allows that.
- Order unchanged.

**Item 5 (U2 and U3 use `write_nan_file`).**
- Holds. `write_nan_file` writes a covering, point boxes with numeric bounds, and a column `f` with or without NaN, which is enough for cases (a) to (d).
- U3's area can hold every row.

**Item 6 (§5 and §6 take the new rows).**
- Holds, apart from the conditional wording in Doc-B.

**Item 7 (the shell crate's tests).**
- Holds. product-ci-shell.yml runs `cargo test --manifest-path frontends/shell/src-tauri/Cargo.toml --locked`, and its `push` paths include `engine/**` and `kernel/**`.

**Item 8 (§2.4).**
- Holds. `prepare_float_filter` sits between the `PRODUCER_STARTED` mark and `conn.prepare` in `produce`.
- The comments it adds are all the ones in the product that go untrue: a search of engine/src, kernel/src and src-tauri finds `disabled_optimizers` and `statistics_propagation` in engine/src/stream.rs only.
- Adding the clauses to trace.rs as new lines keeps it inside §7's 12.

**Item 9 (invalidator 8, and the route to the human).**
- Holds, and it can be kept. K3 runs at R2 and at R3.
- It agrees with invalidator 2's class-2 record and with invalidator 4.

**Item 10 (§3, change 2).**
- Holds.
- "That is a number" is right: the arrow-rs writer leaves a second NaN out of the statistics.
- The `--limit` clause holds by the code: publish-bundle passes `limit` into both shapes of `ViewportQuery` with `filter: None`. `StreamPlan::for_publish` is `ByIdentityAscending`. `build_sql` appends `ORDER BY <source column> ASC` and then `LIMIT n` in every area path and in the plain tail.
- So the bundle holds the n lowest admitted ids. A smallest-value NaN row that the piece removes frees its place for the next admitted id. The piece adds no row through the Current view, so the effect only goes that one way.

**Item 11 (when the draft goes to the human).**
- Holds.
- **This changes the order**: the draft now goes to the human after both reads have marked every sentence of it as holding, where Order item 1 had it before the form gates. The build-to-merge sequence is unchanged.

**Item 12 (R6's file and area).**
- Holds. `FileId` and `ViewId` are private enums in kernel/tests/first_batch_factorial.rs. `FileId::S.path()` and `ViewId::FarQuarter`'s bbox can be rebuilt in the harness.

## 2. My attempt-1 findings

| Finding | Cleared by |
|---|---|
| E-1 | item 1 |
| E-2 | item 2 (or its stop) |
| E-3 | item 3 |
| Doc-1 | item 8 |
| Doc-2 | item 10 |
| Doc-3 | item 3 |
| Doc-4 | item 9 |
| Doc-5 | item 7 |
| N2 | item 12 |
| N3 | item 10 |

Cleared: 10 of 10.

## 3. Boundary and ADR-021

Kept, as attempt 1 found them:
- Amendment 2 adds tests, mutations, wording and evidence only.
- No product file, wire, SKP, data-plane, concurrency or ADR change.
- U4 tests the pool's existing return path.
- ADR-021 decisions 3, 4 and 6 are unchanged. The one further Note (Amendment 1 item 2) is unchanged.

## 4. A-1

The advisor's words suffice. The grant of 2026-11-13, item 2, names "ADR notes, amendments and statuses" among what is delegated, and item 4 does not name them. The grant postdates AI_DEVELOPMENT §B and §31(f). ADR-021's Notes of 2026-11-23 and 2026-12-19 were made the same way.

## 5. Draft ADV-2026-12-20-05

- 1, lead: holds.
- 1, bullet 1: holds.
- 1, bullet 2, sentence 1: holds (by reading; D-10).
- 1, bullet 2, sentence 2: holds (the other values are other features', with item 10's "that is a number").
- 1, bullet 3, sentence 1: holds as planned (H1; E1, E2 and K2 test it).
- 1, bullet 3, sentence 2: holds (§1's bound; §5's declared gap).
- 1, bullet 4, sentence 1: holds (D-12, H2; the plan-time drop of the largest-value comparisons gives the same rows as row-by-row NaN >= edge, and the skip at the scan is unchanged; E3 guards it).
- 1, bullet 4, sentence 2: holds.
- 1, bullet 5: holds (`ViewportQuery::all()` has no bbox and no limit).
- 1, bullet 6, sentence 1: holds (publish-bundle builds `bbox_crs: None` and `filter: None`, the same as `PublishScope::to_query`).
- 1, bullet 6, sentence 2: holds (ORDER BY ASC, then LIMIT, in `build_sql`).
- 2, sentence 1: holds (no shell change).
- 2, sentence 2: holds (§11).
- 3: holds (D-7; ADR-017 §12).
- 4, sentence 1: holds (the deciding probe composed the statements following `build_sql` and checked them against `Dataset::stream_with_cancel`).
- 4, sentence 2: holds.
- 4, sentence 3: holds (K2 and K3 use `publish_unguarded`).
- 4, sentence 4: holds (invalidator 2's K2 case and invalidator 8, routed by item 9).

## 6. Posture

Posture (a) changes nothing: the only new SQL text is the engine constants, which no caller text reaches. U5's `lock_configuration` is set on a test's own lease, which is then discarded. `CONFIGURE_SQL` and admission are untouched.
Posture (b) changes nothing: no ticket, frame or field; ADR-019 and ADR-020 are untouched.
Posture (c) changes nothing: no shell file and nothing under capabilities/; `viewport_query` and the export command keep their shapes.
Posture (d) §9's list is still complete: Amendment 2 adds no binary, and R6's harness is covered by "every cargo integration-test … binary".

## Findings

- **Doc-A (Documentation, must fix before the merge, does not block).** U5's name says "ends the stream". The test reaches `prepare_float_filter` only. What ends the stream is the `?` on `produce`'s call of `prepare_float_filter`, and the discard is the `Err(_) => drop(lease)` arm of `stream_inner`'s producer closure. Amendment 3 item 1 fixes it.
- **Doc-B (Documentation, must fix before the merge, does not block).** Item 6's "R2 runs U4 and U5" and "R4 runs M1 to M9" go untrue if item 2's stop is taken. Amendment 3 item 2 fixes it.
- **N-1 (note).** Amendment 2 claims no class, and the template says "Use one of the pre-declared classes". The advisor ruled this (ADV-2026-12-20-04 item 3), following the containment's precedent, and the first line says the amendment was made after the gates were read. Nothing is ordered.
- **N-2 (note).** Whether DuckDB refuses the SET after `lock_configuration` is read, not run. Item 2's stop covers it.

## Amendment proposed (exact text, appended after Amendment 2; goes to the advisor before any commit)

```text
### Amendment 3

Made after the architect's read of Amendment 2 and before any code; no build, run or mutation outcome has been seen. A declaration before any code; no class of the template's list is claimed. The words are the architect's, for the advisor's ruling; none is the human's.

1. U5 (Amendment 2 item 2) reaches `prepare_float_filter`, not a stream. Its doc comment names the `?` on `produce`'s call of `prepare_float_filter`, and the `Err` arm of `stream_inner`'s producer closure, as what ends the stream and discards its connection; read for truth by the build gates.

2. Where Amendment 2 item 2's stop is taken, Amendment 2 item 6 reads without U5 and M9: R2 runs U4 with U2 and U3, and R4 runs M1 to M8.
```

## Files read (all under D:/wt/read-main-ea0b0aab)

- The form, governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md (whole).
- The ruling ADV-2026-12-20-04 (whole).
- The draft ADV-2026-12-20-05 (whole).
- My attempt-1 report (whole); the reviewer's attempt-1 report (its first line, the findings, the proposed amendment).
- engine/src/stream.rs (parts):
  - `stream_inner`, `float_filter` and `build_sql`'s tail and area arms;
  - the constants, `FloatFilter`, `prepare_float_filter`, `check_nan`, `produce` up to its call of `prepare_float_filter`, `classify`;
  - `ViewportQuery::all`, `StreamPlan::for_publish`;
  - the `nan_filter` module: `write_nan_file` through T11.
- engine/src/pool.rs: `configure_new`, `return_healthy`, `discard`, `release_healthy`, `Drop`, `verify` (part).
- engine/src/trace.rs: the docs of `PRODUCER_STARTED`, `SQL_PREPARED` and `SPAN_STATEMENT_PREPARE` (part).
- engine/tests/nan_filter_rows.rs: `assert_no_mismatch` (part).
- kernel/src/bin/publish-bundle.rs: the usage lines and the query (part).
- kernel/src/publish/mod.rs: the manifest's limit (part).
- kernel/tests/first_batch_factorial.rs: `FileId` and `ViewId` (by search).
- frontends/shell/src-tauri/src/publish.rs: `to_query` (part).
- .github/workflows/product-ci-shell.yml: its paths and test step (part); the other workflows by search.
- The containment's form: T9 and M5 (by search).
- The deciding probe's report (by search).
- docs/adr/ADR-021: Status, and the Notes from 2026-11-06 to 2026-12-19.
- governance/AUTONOMY.md: §21a and §31.
- governance/AI_DEVELOPMENT.md: §B (the delegation matrix).
- The 2026-11-13 grant directive (whole).
- docs/PREREGISTRATION-TEMPLATE.md: §10's amendment classes (part).

REPORT PATH: state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-architect-2.md

No call was refused.

---

*Custodian's filing note (2026-12-20): the architect's read of Amendment 2, whole as it arrived, its lines without the two-space indent the message frame adds (12805 bytes, sha256 7026ff65391f2c648338e3e96787b86b3a64ba4650d213fc9967fdc08fd91d55). The architect a9b8b31fea6c381cf, claude-opus-5-5 alone by the facts script, its calls from 2026-12-20T03:42:26Z to 2026-12-20T03:47:47Z; no call names the main checkout. It read main at ea0b0aab35a632305aa4c32ae52c150d3fdb3dcc in a read checkout: the form as committed at e5b7a081e6bcf6ee42bf2c3be866a1c50174f2a8, Amendment 1 at 348d1fe9c85f83de3ed0bad0c799c4f72f2000a1 and Amendment 2 at ea0b0aab35a632305aa4c32ae52c150d3fdb3dcc (ADV-2026-12-20-04 item 6). It marks every sentence of the advisor's draft ADV-2026-12-20-05 as holding, so nothing went to the advisor at once. Its proposed Amendment 3 (two items) differs from the reviewer's (two other items); both go to the advisor whole, side by side, before any commit (ADV-2026-11-27-10 item 2).*
