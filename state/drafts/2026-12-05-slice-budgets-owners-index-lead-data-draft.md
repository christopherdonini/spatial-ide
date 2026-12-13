# Lead-data draft: the owner's-index update of `kernel/README.md` for `slice-budgets-cancel-cells-on-trace-pair` (ADV-2026-12-05-18, ADV-2026-12-05-19)

*Filed by the custodian from lead-data's final message, byte for byte below the rule, with the harness's two-space indent removed; 9574 bytes, sha256 cfcdf90509b8e4b805281b2ce2527a2cfeca23f3ca4aa5f0be333bd989e9c7a7. Dispatched at 2026-12-05T11:43:20Z (date -u, the hold note), reading the detached read checkout D:/wt/read-1205n at 5f0d32ff. Its run facts, by the facts script: model claude-opus-5-5 only; tool calls Read 20, Grep 10, no other; no call named the main checkout; first and last records at 2026-12-05T11:43:13.907Z and 2026-12-05T11:44:36.673Z. A draft, not a ruling or a gate.*

---

SBC OWNER INDEX: CHANGES 2; SECTION LINES 46/60; OPEN POINTS: none

Section: `kernel/README.md`, "Owner's index (data-path lead; a current-state summary, edited in place)". Both changes edit an existing line where it stands. No line is added or removed.

**Change 1: Governed by, measurement passes.** The piece's form is added at the end of the list.

Old (verbatim, byte-copied):
```
  - measurement passes: `kernel/PROBE-PREREGISTRATION.md`, `kernel/FIRST-BATCH-AND-PRUNING-PREREGISTRATION.md`, `kernel/QUERY-WINDOW-ATTRIBUTION-PREREGISTRATION.md`, `kernel/CANCEL-RESCORE-PREREGISTRATION.md`, `kernel/IMPORT-LAYOUT-PREREGISTRATION.md`, `kernel/SCALE-PASS-PREREGISTRATION.md`
```
New:
```
  - measurement passes: `kernel/PROBE-PREREGISTRATION.md`, `kernel/FIRST-BATCH-AND-PRUNING-PREREGISTRATION.md`, `kernel/QUERY-WINDOW-ATTRIBUTION-PREREGISTRATION.md`, `kernel/CANCEL-RESCORE-PREREGISTRATION.md`, `kernel/IMPORT-LAYOUT-PREREGISTRATION.md`, `kernel/SCALE-PASS-PREREGISTRATION.md`, `governance/forms/kernel/SLICE-BUDGETS-CANCEL-CELLS-ON-TRACE-PAIR-PREREGISTRATION.md`
```

**Change 2: Last verified at.** One clause is added at the end of the line, in the form the line already uses.

Old (verbatim, byte-copied):
```
- **Last verified at:** d5863945 (every pointer checked at that commit); every pointer this piece adds or changes (the SKP host row, the session-history row, the `a_session_history_carries_no_generation_session_reference_handle_path_or_user_name` pointer, this piece's form in the preregistration list, limit 43 and the three session-history ceilings) at fa620916; every pointer the bundle redaction scan adds or changes (the publish row, the permission-boundary row, the bundle-viewer row under consumed-from, its form in the preregistration list and limit 47) at 979a7d5d; every pointer the hostname fallback adds or changes (this piece's form in the preregistration list) at b1d8d02c; every pointer piece 1c's step 1 adds or changes (the SKP host row, the session-history row, the lasting dataset reference row, the project save row, the machine store row, the accepted and Proposed ADR lists, limit 62 and the project ceilings) at 88a35355, the commit that merged main into the branch for those records; every pointer the pre-admission change detail braces adds or changes (this piece's form in the preregistration list) at 74fd4f1d; every pointer the three untested close-race tests piece adds or changes (this piece's form in the preregistration list) at b7133d0a; every pointer the build-dir layout piece adds or changes (this piece's form in the preregistration list) at 3fe9f97d; every pointer the cancel request's stamp-order piece adds or changes (its form in the list of kernel halves of pieces filed elsewhere) at b33e496d
```
New:
```
- **Last verified at:** d5863945 (every pointer checked at that commit); every pointer this piece adds or changes (the SKP host row, the session-history row, the `a_session_history_carries_no_generation_session_reference_handle_path_or_user_name` pointer, this piece's form in the preregistration list, limit 43 and the three session-history ceilings) at fa620916; every pointer the bundle redaction scan adds or changes (the publish row, the permission-boundary row, the bundle-viewer row under consumed-from, its form in the preregistration list and limit 47) at 979a7d5d; every pointer the hostname fallback adds or changes (this piece's form in the preregistration list) at b1d8d02c; every pointer piece 1c's step 1 adds or changes (the SKP host row, the session-history row, the lasting dataset reference row, the project save row, the machine store row, the accepted and Proposed ADR lists, limit 62 and the project ceilings) at 88a35355, the commit that merged main into the branch for those records; every pointer the pre-admission change detail braces adds or changes (this piece's form in the preregistration list) at 74fd4f1d; every pointer the three untested close-race tests piece adds or changes (this piece's form in the preregistration list) at b7133d0a; every pointer the build-dir layout piece adds or changes (this piece's form in the preregistration list) at 3fe9f97d; every pointer the cancel request's stamp-order piece adds or changes (its form in the list of kernel halves of pieces filed elsewhere) at b33e496d; every pointer the slice-budgets cancellation cells piece adds or changes (this piece's form in the measurement passes list) at 5f0d32ff
```

**Lists left unchanged, one line each (paraphrase):**
- Interfaces this module owns, and their pinning tests: no change. The piece adds no product interface. Form §1 "Seams" says no product interface, option, callback, export or accessor is added. The harness is the ignored measurement test `measure_the_slice_against_docs_08` and pins no interface row. Like the advisor's read, I found no pointer in the section that names `kernel/tests/slice_budgets.rs`, and none is added.
- Consumed from other modules: no change. The harness uses only `spatial_engine::trace` items (`trace`, `Trace`, `TraceKey`), through the existing public API (form §1 "Seams"). `kernel/tests/skp_admission.rs` already imports `trace` and `TraceKey`. The list does not name test-only imports such as `spatial_engine::fixture`, which both test files import. That the list covers product code only is my inference, and the reviewer may weigh it.
- Accepted ADRs: no change. ADR-018, which the piece scores against, is already in the list, and the piece changes no ADR (form §1 posture).
- Preregistrations in this module, and kernel halves of pieces filed elsewhere: no change. The form is a measurement pass (form Class: it re-aims a `docs/08` measurement), so it goes in Change 1 only.
- Design notes: no change. `kernel/CANCELLATION-AND-TRACING.md` is not touched (form §2 item 5 Scope).
- Proposed ADRs: no change. The piece touches no ADR.
- Declared limits: no change. `KNOWN-LIMITATIONS.md` is untouched (form §1 posture).
- Ceilings: no change. No `kernel/src` constant changes (form §1 posture and §8 item 1). The harness's new `TRACE_POLL` is a test constant, not a product ceiling.
- `kernel/RESULTS.md` (notes N1 to N3): no pointer. The section names no results file today, and pointers only rules out restating the notes.

**"Last verified at" clause** (the text added by Change 2): every pointer the slice-budgets cancellation cells piece adds or changes (this piece's form in the measurement passes list) at 5f0d32ff

**Section line count:** 46 lines before and after, from the section heading to its last Ceilings line, both included. The change adds 0 lines (limit 60).

**Item 4 checks, one line per pointer added or changed:**
- `governance/forms/kernel/SLICE-BUDGETS-CANCEL-CELLS-ON-TRACE-PAIR-PREREGISTRATION.md`: the file exists at the read checkout (5f0d32ff), and I read §1, §2 items 3 to 5 and Amendment 6 there. My own search found its §6 item 1 naming the test `measure_the_slice_against_docs_08`. My search of `kernel/tests/slice_budgets.rs` found `async fn measure_the_slice_against_docs_08` in that file, along with the `not_scored` handling and the "NOT SCORED" verdict text the form's OP1 asks for.
- The Last verified at line changes only by Change 2's clause, which names the one pointer above. No other pointer is added or changed.

**Files read** (all under the read checkout D:/wt/read-1205n at 5f0d32ff):
- `kernel/README.md`: only the Owner's index section, whole, with its rules line. I also searched the file's headings to find the section.
- `kernel/tests/slice_budgets.rs`: the module doc comment at the top of the file (to just after "Scope carried by every figure below"); the `TRACE_POLL` doc and constant, `TracedCancel` and `TracedCancel::scored`, `start_trace`, `read_traced_cancel`, `case_scores`, `summary`, `json_opt` and the start of `json_opt_f64s`; and the end of `measure_the_slice_against_docs_08`, from the `misses` and `not_scored` lists through the final NOT SCORED assertion. I also searched the whole file for function names, the trace constants, `verdict_note`, `not_scored` and its imports from `spatial_engine`.
- `kernel/RESULTS.md`: only the three notes beginning "Dated note, 2026-12-05", each read whole, found by search.
- `governance/forms/kernel/SLICE-BUDGETS-CANCEL-CELLS-ON-TRACE-PAIR-PREREGISTRATION.md`: §1, whole; §2 items 3 to 5; Amendment 6, whole. I also searched the file for its headings and numbered items to find these parts, so the search output showed some lines outside them, including the header lines, the Class line, §6 item 1 and §8 item 1.
- `kernel/tests/skp_admission.rs`: no read. A search showed only its imports from `spatial_engine`.
- `engine/README.md`: not read. My definition says to read both Owner's index sections first, but the brief's READ list and read limits name only the kernel section. I followed the brief, and nothing above depends on the engine index.

What harness behavior the index cites (paraphrase, given only so the reviewer can check that no pointer is needed): each cancellation case is scored on ADR-018's pair, read from one engine trace per trial. A trial with no derivable pair, or whose trace dropped records, is not scored. A case with such a trial gets no p50 or p95 and is named under "NOT SCORED", apart from "REGRESSION". The client-to-adapter interval is reported with no budget.

REPORT PATH: state/drafts/2026-12-05-slice-budgets-owners-index-lead-data-draft.md
No file was written, as the brief asks, so this report has no sha256. The custodian files the report from this message.

No call was refused.
