*The architect's form gate for the PLAN node `lines-class-budget-measurement`, attempt 1, at main `f4b1f09cb8a3aa4cc52945b50a1cbc2a0acf7dc6` (node:lines-class-budget-measurement@form-gate-architect), read only in the detached read checkout D:/wt/read-1205q, on the form as committed with its Revision 1 by ADV-2026-12-05-26 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-26-the-lines-form-may-be-committed-with-changes-op1-the-data-paths-half-op2-a-the-results-amendment-alone.md`), the advisor's ruling under the delegation of 2026-11-13. Its dispatch noted at 2026-12-05T14:30:44Z (the hold note). Filed by the custodian from the agent's final message, received at or before 2026-12-05T14:39:52Z (date -u, the hold note), with the harness's two-space indent removed; the agent wrote no file. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-05T14:30:36.603Z to 2026-12-05T14:38:43.066Z, 110 on claude-opus-5-5; Read 82, Glob 12, Grep 58 only; no call naming the custodian's live checkout. The amendment text in this report is not applied: the two form gates give differing words for one place of the form (§8 item 5), and parts of both turn on the copy question of ADV-2026-12-05-26 item 5; by ADV-2026-11-27-10 item 2 both go to the advisor before any amendment is committed.*

---

VERDICT: PASS WITH NOTES — main (detached) @ f4b1f09cb8a3aa4cc52945b50a1cbc2a0acf7dc6. The form gate for lines-class-budget-measurement, attempt 1. There is no Correctness or Evidence failure. Every finding below is must-fix by one §10 amendment before dispatch. Check 9's copy question goes to the advisor, because the reason the form gives for the copy is untrue: `kernel/tests/support/mod.rs` exists.

## The checks, 1 to 13

**1. Class. Met.** Full form and both gates holds three ways:
- ADV-2026-12-05-21 item 1 places it there.
- AUTONOMY §21a's size clause applies: about 1,150 lines is well over §21c's 150.
- ADV-2026-11-16-06 item 2 (a) names cancellation and a piece over 260 lines.

That ruling ran "for a week from 2026-11-16" (paraphrase of its item 0). The outcome does not depend on whether it still stands. Round 25 (e) does not apply, since no five-line form was ever committed.

**2. The rulings, clause by clause.**

ADV-2026-12-05-21 item 1:
- Prepared only: met (header).
- The Lines class and "for the working canvas": met (F1, F3).
- The budgets, the instrument and what it cannot measure: met, with finding D2.
- The fixture's spec, size, place, and D: against the floor: met as a procedure (§3). The D: reading itself is owed before any build.
- The runs, their durations and holds, and the affinity: met. All cores, no session pin (§6, I8).
- The hardware: met (F9).
- The files: met. `kernel/RESULTS.md` is not among them, so the cut-after-merge clause does not arise.
- No verdict: met (§1, §2 item 6).
- The last sub-point, replaced by ADV-2026-12-05-22 item 3: met. §2 item 7 says the line is owed, names the ruling, and joins `slice-budgets-owners-index`.

ADV-2026-12-05-26:
- Item 1: met (the header's Revision 1).
- Item 2: met. See F3's last bullet, F7, and §1's last may-not-claim bullet. In PLAN.yaml, node `lines-class-budget-measurement` says it in one line, and node `lines-class-canvas-measurement` is proposed with no slot and carries F3 by reference.
- Item 3: met. No "Under OP2 (b)" clause is left, §7 counts one file, F10 names only `lines_budgets.rs`, §2 item 6 excludes `kernel/RESULTS.md`, and §8 item 7 blocks any change to it. Two leftovers are in finding D6.
- Item 4: met. All three §6 additions are present. "The environment file" is not defined anywhere (D7).
- Item 5: met (§9).
- Item 6: met. I can neither confirm nor refute the reuse line or F10, because both rest on tool runs I could not make.

**3. §0 against the code at f4b1f09c.** Every fact I could check is confirmed. Nothing is corrected, except that §2 item 1's reason for the copy is untrue (finding A1).
- F1: confirmed (`docs/08_Testing.md`, Benchmark matrix, the row and the sentence).
- F2: confirmed (PLAN.yaml `lines-class-budget-measurement`: the title, `depends_on`, `budget_minutes` 240).
- F3: confirmed. `frontends/shell/src/canvas/limits.ts` has `MAX_RESIDENT_VERTICES` and the candidate arm's partial view in its doc. The publishing row comes from the table row "K2 already refuses any encoding but polygon" in `governance/forms/engine/GEOMETRY-LINES-PREREGISTRATION.md`. I did not read the lines form's Amendment 4 or its Viewer section.
- F4: confirmed in `kernel/tests/slice_budgets.rs`, `measure_the_slice_against_docs_08`: the constants, `host`, `rows_in`, `evidence_dir`, `free_bytes_on_c`, `hardware_profile`, the hard gates, and the fixture path under `CARGO_MANIFEST_DIR/../target`. `viewport_query` exists in `kernel/src/skp.rs`.
- F5: confirmed in `engine/src/fixture.rs`. `GeometryMode::RowsWithBounds` and its doc; `DeclaredTypes::Json`; `generate`'s refusal of `Rows` with a covering; `chunk` 4_096; SNAPPY; `row_group_rows` 1_048_576; `encode_linestring` with type 2; `E_LO` and `N_LO`; `SplitMix64` not pub; the default seed 0x5EED_2056_0000_0002. `kernel/Cargo.toml` enables `fixture` among its dev-dependencies.
- F6: confirmed. `engine/src/geoarrow.rs` has `GeometryEncoding::LineString`, and it is re-exported from `engine/src/lib.rs`. `Dataset::geometry_encoding` is in `engine/src/dataset.rs`.
- F7: confirmed for the heads of `engine/tests/line_corpus.rs`, `engine/tests/line_stream.rs`, `frontends/shell/e2e/residency-harness.mjs` ("MEASURES. It does not SCORE") and `kernel/scripts/run-slice-probe.mjs` ("No frame-time figure").
- F8: confirmed against AUTONOMY Part B item 2, the item numbered (0). The all-cores reading is the slice form's Amendment 4 item 5 (ADV-2026-12-05-12).
- F9: confirmed, including the byte-copy (below).
- F10: the custodian's fact. Not verifiable by reading.
- F11: no fact to check.
- **Omitted from §0:** `kernel/tests/support/mod.rs` and the shared test modules (A1).

**4. F3 and §1 against `docs/08`.**
- F3's reading of "for the working canvas" holds.
- §1's list of what the instrument cannot measure misses one item of the Measured list: arbitrary-CRS coordinate and picking accuracy (D2).
- For OP1 as ruled, the line on the working canvas's half and the new node are enough.
- Note N1 for the advisor: the canvas node's title holds four canvas-side items (frame time, first pixels, VRAM, the partial view). Input latency, picking latency, selection latency and time to stable view, which §1 names as not measurable here, are held by neither node.

**5. ADR-018 against H7 and H12.** Inside the ADR.
- The scored figure is item 2's pair, `CANCELLATION_REQUESTED` to `PRODUCER_CANCELLED`, read from one trace per trial (`read_traced_cancel`, `TracedCancel::scored`). The quiescent figure is reported with no budget.
- No line claims "acknowledged" as a verdict. §1 keeps the harness's p95-only hard gates apart from item 3's verdict, and §2 item 6 excludes the verdict.
- One reported cancellation figure, the CANCEL send to the terminal frame (`cancel_to_terminal_*`), is copied into the Results amendment without its pair being named in §1. That is an item 1 wording gap (D4).

**6. ADR-010 rule 6.** Met in the template's sense. Each §7 constant is declared at its site. They are workload parameters, not capacity ceilings, and no ceiling is added or approached.

**7. F9.** Met. Each line names the machine and claims no reference profile (F9's last bullet, and §1's bullet "that the machine is a fixed reference hardware profile"). The quote of ADV-2026-12-05-20 item 2's third bullet is byte-identical to its file.

**8. docs/01, docs/02 and the caller rule.** Met.
- One new file in `kernel/tests` (docs/02: kernel module). No `pub` item, export, option or callback.
- The seams match real interfaces: `RowsWithBounds`, `DeclaredTypes::Json`, `encode_linestring`, `spatial_engine::GeometryEncoding`, `Dataset::geometry_encoding`, `serve`, and the registry accessors.
- The harness is itself the end-to-end test from the real shape: a real file streamed through the real data plane.

**9. The copy of the slice harness (ADV-2026-12-05-26 item 5).**
- **By docs/01 and docs/02, a copy is permitted.** Neither document speaks to duplicated test code, and module boundaries hold either way.
- **The form's reason does not hold** (A1). `kernel/tests/support/mod.rs` already exists as the crate's shared measurement module, with the canary, `procmem`, `hardware_profile`, `pct`, `sorted`, `json_f64s`, `json_escape`, `refuse_debug(harness)` and `file_facts`.
  - Its header says the three existing harnesses, `slice_budgets.rs` among them, are frozen and deliberately not migrated. Using `support` therefore changes no line of `slice_budgets.rs`.
  - `file_facts`'s doc calls a new harness re-copying the same logic "exactly the drift this module's own header warns about" (verbatim, byte-copied from that doc).
  - About 40 kernel test files already use shared modules (`mod support;`, `mod watch_support;`, and others).
- **Two readings, for a ruling. I do not choose between them.**
  - (A) The whole copy, as drafted. Only §2 item 1's reason is corrected.
  - (B) `mod support;` for the machine instruments it already holds. The rest is copied: the trace and client plumbing, `Collected`/`drain`, `host`, the slice harness's `MemorySampler` (support's records no working-set peak), and the artifact. Under (B), §2 H13, §7's estimate, §8 item 2 and I1 change by amendment before dispatch, and the canary JSON and `sorted`'s NaN handling (`total_cmp`) differ from the slice harness's. Since §1 already forbids any comparison with the slice harness, byte-identity with it buys no claim.
- **Under either reading**, the client and trace plumbing stays duplicated with `slice_budgets.rs`. So one proposed node with no slot must record that the two harnesses carry the same plumbing, and, under (A), the machine instruments `support` already holds.

**10. ADR-006 and ADR-004.** Met. No operation and no undo class change. No wire or SKP field: the trace is read in process (ADR-004 Amendment 4). No "zero-copy" claim.

**11. §4 to §8.**
- **Predictions:** all declared before any outcome.
  - P2's vertex range of ±10,000 is about ±2σ. The total over 1M uniform draws of 2 to 18 has σ ≈ 4,900. Being seeded and deterministic, it may miss by chance; a miss is a result.
  - **Routing gaps (E2):**
    - P3's second sentence is routed to I12, whose text covers only a refused open or a wrong encoding.
    - P1 has no route.
    - The run of record is the harness's first-ever execution, and only I4 routes a harness defect to the advisor.
- **The line budget:** credible but tight. `slice_budgets.rs` is 1,153 lines, against an estimate of about 1,150 and a cap of 1,300.
- **§6:** agrees with item (0).
  - Shared holds carry the job settings.
  - The exclusive hold is the custodian's alone, and the affinity is all cores as the adopted script gives it, with no pin named.
  - 30 minutes does not need a booking ("over 30 minutes" is the threshold).
  - D:'s floor is in §3 and I11. AUTONOMY §37 is met by the copied `TRACE_POLL`/`RECV_DEADLINE`.
- **§8, item by item.** All enforceable by a gate except:
  - item 5 conflicts with H11 and H12 (D1);
  - item 9 omits round 25's "named without its commit id" (D3);
  - item 2 has no rustfmt allowance (D5).

**12. No numbers, no claim.** Met.
- The figures outside `docs/08` (P6, P9, P11, §3's sizes and durations) are each labelled a prediction or an estimate.
- §3's 12% SNAPPY ratio from the Polygons fixture is used only for an estimate. It must not reach the Results amendment as a comparison (§8 item 6).

**13. Posture.**
Posture (a): changes nothing. The test's own loopback `serve` is the existing harness pattern, and there is no grant, predicate or telemetry change.
Posture (b): changes nothing. There is no ticket minting, `TAG_START` handling or origin-admission change, and `expected_origin: None` is copied from the slice harness's test host.
Posture (c): changes nothing. Nothing touches the page, the commands, or the files under capabilities/.

## Findings

All are words only, to be fixed by one §10 amendment before dispatch. None blocks. None is the human's wording: they are lead-data's and the custodian's sentences.

- **A1, Architecture and Documentation.** §2 item 1's reason is untrue, and §0 omits `kernel/tests/support/mod.rs`. See check 9. The words below apply under either reading; the (A) or (B) choice goes to the advisor.
- **D1, Documentation.** §8 item 5 blocks "A `docs/08` row … in the code, the artifact" (paraphrase), but H11 requires `"docs_08_row"` and H12 copies REGRESSION strings that name the `docs/08` budget. A gate reading the item literally would block the declared code.
- **D2, Documentation.** §1, and through it H11's `"not_measured"`, omits arbitrary-CRS coordinate and picking accuracy from the Measured list.
- **D3, Documentation.** §8 item 9 omits round 25 item 2's "or named without its commit id".
- **D4, Documentation.** §1 May-claim item 2 does not name the CANCEL send to terminal figure, which the Results amendment will byte-copy (ADR-018 item 1).
- **E1, Evidence, a note that does not block.** The rows, about 0.25 GB of small allocations, and the writer's one buffered row group are freed before the baseline. Freed heap need not return to the OS, so the baseline and peak figures must not be claimed to exclude the fixture build.
- **E2, Evidence, a note that does not block.** The routes for P1 and for P3's second half (check 11).
- **D5, D6 and D7, Documentation.**
  - D5: §8 item 2 has no rustfmt allowance.
  - D6: §1's posture "every existing line of `kernel/RESULTS.md`" is left over from OP2 (b).
  - D7: `{{TARGET_GB_EST}}` has no named place to be recorded, and "the environment file" is undefined.
- **N1, to the advisor.** See check 4.

**The proposed amendment, whole.** Each Old was checked by reading to occur once in the form.

```text
### Amendment 1 — the architect's form gate, attempt 1, before any code (class 5: a gate narrows what the piece claims and blocks). No outcome has been seen.

Gate report: state/consults/gates/2026-12-05-lines-class-budget-measurement-form-gate-architect.md. Each Old below is superseded by its New; no line above is edited.

1. §2 item 1. Old: "Integration-test files in this crate each carry their own plumbing." New: "A shared module exists: `kernel/tests/support/mod.rs` carries the canary, `procmem`, `hardware_profile`, `pct`, `sorted`, `json_f64s`, `json_escape` and `file_facts`, and its header leaves `kernel/tests/slice_budgets.rs` unmigrated as a frozen instrument, so using it changes no line of that file. Whether this harness uses it, or copies as declared, is the advisor's ruling on the architect's form gate (ADV-2026-12-05-26 item 5)." The same item's Old "a shared module would change `kernel/tests/slice_budgets.rs`, the instrument whose run of record the verdict section is about to cite (`slice-budgets-verdict-section`)." is withdrawn.
2. §8 item 5. Old: "5. A `docs/08` row, a verdict on one, or a performance claim, in the code, the artifact, the Results amendment, `kernel/RESULTS.md` or the PR body." New: "5. A verdict on a `docs/08` row, or a performance claim, in the code, the artifact, the Results amendment or the PR body. The Lines row named in `"dataset_class"` (H11), and the budget and REGRESSION strings copied unchanged (H11, H12), are not a verdict."
3. §1. Old: "from the Measured list: input latency, picking latency, selection latency, time to stable view, and cross-platform deltas." New: "from the Measured list: input latency, picking latency, selection latency, time to stable view, cross-platform deltas, and arbitrary-CRS coordinate and picking accuracy (the fixture is LV95 only, and nothing is picked)." H11's `"not_measured"` follows.
4. §8 item 9. Old: "a test-text span on an unmerged branch pinned by hash at a branch commit." New: "a test-text span on an unmerged branch pinned by hash at a branch commit, or named without its commit id."
5. §1 May claim. Old: "2. The reported figures, each named by its own two instants: client to adapter; requested to `PRODUCER_FINISHED`; START to the first BATCH frame; START to the terminal; and the open times." New: "2. The reported figures, each named by its own two instants: client to adapter; requested to `PRODUCER_FINISHED`; the client's instant before the CANCEL send to the terminal frame; START to the first BATCH frame; START to the terminal; and each open, from the call to its return."
6. §3. Old: "They are dropped before any measured cell." New: "They are dropped before any measured cell. Whether the heap returns their pages, and the writer's one buffered row group, to the operating system before the memory baseline is not measured; the memory figures are recorded as read and are not claimed to exclude the fixture build."
7. §5. Old: "**P3 false:** I12." New: "**P3 false:** a refused open or an encoding not `LineString` is I12; a full stream that ends other than COMPLETED, or delivers other than 1,000,000 rows, fails the run at H8's assertions before the artifact is written, is recorded from the log, and goes to the advisor; no run is made again without the advisor." Old: "**P2, P8 to P11 false, or P6 false otherwise:** recorded, and taken to the advisor with the Results amendment." New: "**P1, P2, P8 to P11 false, or P6 false otherwise:** recorded, and taken to the advisor: P1 before any run, the others with the Results amendment."
8. §8 item 2. Old: "2. A copied piece (§2 item 1) that differs from its source other than as listed." New: "2. A copied piece (§2 item 1) that differs from its source other than as listed, or as rustfmt requires with each such change listed in the PR body."
9. §1 posture. Old: "every existing line of `kernel/RESULTS.md`, `kernel/README.md` and `KNOWN-LIMITATIONS.md`;" New: "`kernel/RESULTS.md`, `kernel/README.md` and `KNOWN-LIMITATIONS.md`: no line added or changed;"
10. §3 and §6. Old: "The release target's own size is the custodian's figure (`{{TARGET_GB_EST}}`), and this form does not estimate it." New: "The release target's own size is the custodian's figure (`{{TARGET_GB_EST}}`), recorded in the run facts; this form does not estimate it." Old: "The call that writes the environment file is kept beside that file." New: "The environment file records the command's environment (§2 item 6), and the call that writes it is kept beside it."
```

How each clause was checked against the code:
- Item 1: `kernel/tests/support/mod.rs`, its header and its `pub fn`s.
- Item 2: H11's `"docs_08_row"`, and `write_artifact`'s `"budget"` string and the REGRESSION `assert!` in `slice_budgets.rs`.
- Item 3: `FixtureSpec`'s default `crs_mode`.
- Item 5: `sent_at`/`to_terminal`, and the open loop's `Instant`.
- Item 6: `FixtureSpec::row_group_rows`'s doc. 1,000,000 is below 1,048,576.
- Item 7: in the stream-run loop, the `assert_eq!`s on rows and terminal come before `write_artifact`.

No case needs timing inside a round trip, a dev switch or an instrumented build.

## Files read

Under D:/wt/read-1205q.

Read whole:
- governance/forms/kernel/LINES-CLASS-BUDGET-MEASUREMENT-PREREGISTRATION.md
- the directive files of ADV-2026-12-05-26, -21, -22 and -20, and ADV-2026-11-16-06
- docs/PREREGISTRATION-TEMPLATE.md
- docs/adr/ADR-018-what-cancellation-acknowledged-means.md
- docs/adr/ADR-006-lineage-undo-side-effects.md
- frontends/shell/src/canvas/limits.ts

Read in part:
- governance/AUTONOMY.md: §21 to §21d, §22's head, Part B items 1 to 3, §37.
- governance/forms/kernel/SLICE-BUDGETS-CANCEL-CELLS-ON-TRACE-PAIR-PREREGISTRATION.md: header, §0, §1, §2's start, §6, §7, and a search of its Amendment 4.
- kernel/tests/slice_budgets.rs: lines 1 to 280 by search, then 280 to 1153.
- engine/src/fixture.rs: `FixtureSpec`, `GeometryMode`, `DeclaredTypes`, `Default`, `generate`'s loop and close, `grid_bounds`, `encode_linestring`.
- kernel/Cargo.toml, by search.
- engine/src/geoarrow.rs and engine/src/lib.rs, by search.
- engine/src/dataset.rs: `geometry_encoding`.
- The heads of engine/tests/line_corpus.rs, engine/tests/line_stream.rs, frontends/shell/e2e/residency-harness.mjs and kernel/scripts/run-slice-probe.mjs.
- docs/08_Testing.md, lines 1 to 37.
- docs/adr/ADR-010: rule 6.
- docs/adr/ADR-004: the Decision line and the head of Amendment 4.
- docs/01_Principles.md and docs/02_Architecture.md: the principles, derived rules and module map.
- docs/README.md's index.
- docs/09_Security_and_Privacy.md: headings only.
- ADR-019 and ADR-020: Status, and Context's first lines.

Read beyond the brief:
- kernel/tests/support/mod.rs: header, canary, MemorySampler, helpers. Needed for check 9.
- governance/PLAN.yaml: the nodes `lines-class-budget-measurement` and `lines-class-canvas-measurement`, and a search for `slice-budgets-owners-index`.
- governance/forms/engine/GEOMETRY-LINES-PREREGISTRATION.md, by search, for F3 and the Origin quote.
- state/directives/2026-10-07-round-63-and-64-rulings.md, by search.
- kernel/src/skp.rs, by search for `viewport_query`.

Named by the brief and not read in full: docs/09 and the Context sections of ADR-019 and ADR-020 beyond their opening lines. The posture is unaffected by any line of either, because the change adds only a test file. No hash was recomputed, since no command was run; the form carries no hash pins.

REPORT PATH: state/consults/gates/2026-12-05-lines-class-budget-measurement-form-gate-architect.md

No call was refused.
