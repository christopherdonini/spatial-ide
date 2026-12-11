*The reviewer's form gate for the PLAN node `slice-budgets-cancel-cells-on-trace-pair`, attempt 1, at main `56ed178fc13a76a36632436499a14351d45e2d84`, the form's commit (node:slice-budgets-cancel-cells-on-trace-pair@form-gate-reviewer), read in a detached read checkout, its scripts and their outputs in its own data folder. Its dispatch noted at 2026-12-05T07:26:54Z (the hold note, one line with the architect's). Filed by the custodian from the agent's final message, received at 2026-12-05T07:38:24Z (date -u, the hold note), with the harness's two-space indent removed (17479 bytes, sha256 3020ad062d4019c7e65a261ce2cbf19d7ec4cb49a1012561f36fd9c2333aace9); the agent wrote no file in the repository. It was held in scratch while main was frozen for PR 392's merge. Its amendment is the form's Amendment 2; by ADV-2026-12-05-11 item 5, its D1 to D3 land with no second read. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-05T07:26:42.828Z to 2026-12-05T07:37:28.146Z, 81 on claude-opus-5-5, Bash and Read; 40 Bash calls began in the main checkout's folder, the harness's start folder, matched by working folder alone, and the main checkout's tracked files were unchanged after.*

---

VERDICT: PASS WITH NOTES — main @ 56ed178fc13a76a36632436499a14351d45e2d84 (the form's commit, a detached checkout at D:/wt/read-1205l). There are no Correctness or Evidence findings. There are three Documentation findings. All three are words only and must be fixed by one §10 amendment before the build. The amendment's text is given whole below.

## Check 1 — Quotes (by script: D:/wt-data/sbc-fg/quotes.mjs, rc=0; output in quotes.out)

Each span was compared byte for byte with its named source at 56ed178f, by substring count:
- **Authority, ADV-2026-12-05-07 item 6.** The block reproduced with its 3-space indent is EQUAL, count 1 in the source. The comparison only matches with the indent kept: with the leading spaces trimmed it is not equal, because the source carries the same indent. **But item 6 has five sub-points, not four** (see finding D1).
- **F1:** "REGRESSION - hard gates missed" is EQUAL to the `format!` in the `write_artifact` call in kernel/tests/slice_budgets.rs.
- **F2, ADR-018:** the item 2 sub-line span ("**Measured on the producer's clock** — …never across a clock") is EQUAL. "**Existing measurements are not retroactively rescored.**" is EQUAL.
- **F8:**
  - The three sub-line spans of AUTONOMY Part B item 2, block (0), are each EQUAL, count 1 each, all inside the (0) line.
  - Fable's note (a), "Drop the two job settings there.", is EQUAL. It sits under "FROM FABLE:" as item a, so the attribution to Fable as advice is correct.
  - The D: floor sentence is EQUAL and is item 4 of the 2026-11-29 directive.
  - The opening of the §37 heading is EQUAL.
  - The §37 rule block is EQUAL.
- **F9:** the docs/08 Performance budgets sentence is EQUAL.
- **F11:** the artifact note is EQUAL to the `build_profile.note` text in `write_artifact`'s format string.
- **N1 to N3:** the ruling's sentence (Their "met" is a verdict…ADR-018 scores it.) is EQUAL to ADV-2026-12-05-10 item 5's fenced block, and is present in each of N1, N2 and N3. It sits where item 5 places it:
  - N1: before "The harness's cells were re-aimed";
  - N2 and N3: before each note's last sentence.
  - N1's clause "and its Consequences rule out rescoring existing measurements." is EQUAL to item 5.
- **Row labels and `**met**` cells, scoped to each table:** D:/wt-data/sbc-fg/results.mjs, rc=0.
  - N1, first section "## Results": both "Cancellation acknowledged < 100 ms" rows are found once each, verdict cell `**met**`.
  - N2, second section "## Results": "Cancellation < 100 ms — mid-stream, index in path" and "Cancellation < 100 ms — before the first batch" are found once each, `**met**`.
  - N3, third section "## Results against `docs/08`": "Cancellation < 100 ms — mid-stream" and "Cancellation < 100 ms — before the first batch" are found once each, `**met**`.
  - N3's quoted "— before the first batch" is a byte-equal sub-span of the label.
  - F5's quoted "Producer-side" is EQUAL; it is in the first section's mid-stream scope cell.
  - F5's three section headings are EQUAL, once each.
- **Reuse index line ("carried byte for byte"):** no source in the tree. The string occurs only in this form and the two lead-data drafts, because its source is the custodian's brief. Other forms carry the same convention. I record this as an observation, not a finding.

## Check 2 — Anchors (by script: D:/wt-data/sbc-fg/anchors.mjs rc=0, fmtcheck.mjs rc=0; outputs anchors.out, fmtcheck.out)

Each anchor was counted in kernel/tests/slice_budgets.rs at 56ed178f. Every anchor occurs **exactly once**:

| Replacement | Anchor | Where |
|---|---|---|
| R1 | start "Both ends run in **one process**"; end "rather than in the browser." | the module doc's fourth bullet |
| R2 | `use spatial_engine::fixture::` | — |
| R3 | `fn json_u64s(` and "Harness plumbing" | `json_u64s`'s closing brace, one blank line, then the divider |
| R4 | "Cancellation, case 1: mid-stream" | the range to the end of its `for` holds one loop |
| R5 | "Cancellation, case 2: before the first batch" | same |
| R6 | `let mid_sorted = sorted(&mid_latency);` and `let early_sorted = sorted(&early_latency);` | adjacent |
| R7 | `"clock_note":`, `"cancellation": {{` (closing `  }},` found), `trials = CANCEL_TRIALS,` and `early_after_samples = json_u64s(&early_after),` | the argument range is contiguous |
| R8 | `if pct(&mid_sorted, 0.95) >= 100.0 {` and `if pct(&early_sorted, 0.95) >= 100.0 {` | the after-cancel `if` follows untouched |
| R9 | `"cancel mid-stream` and `"cancel before first` | — |
| R10 | the comment "docs/08: cancellation acknowledged < 100 ms, any operation." | its two p95 asserts are in range |
| R11 | `write_artifact(&if misses.is_empty() {` | — |
| R12 | `worst_resident <= resident_bound,` | the assert is followed directly by the function's closing `}` |

R3-alt: R3 has exactly three `///` lines directly above its one `const TRACE_POLL`.

**Order:** I applied R1 to R12 in numeric order (§2 item 4: "Commit A carries R1 to R12") to a copy, D:/wt-data/sbc-fg/slice_budgets.applied.rs. Every later anchor was still present exactly once when its turn came. After application:
- each re-created anchor (both cancellation dividers, `"clock_note"`, the `"cancellation"` object, `use spatial_engine::trace`, `TRACE_POLL`, "Harness plumbing", `let mut not_scored`) counts 1;
- the removed names (`mid_sorted`, `early_sorted`, `mid_latency`, `early_latency`, `mid_samples`, `early_samples`, the "producer-side" label, "same clock") count 0.

No replacement consumes or duplicates another's anchor.

**N1 to N3:** each named table is found once inside its own section. In each, the last row is followed by a blank line and `---` (true ×3).

## Check 3 — The new code against the names it uses (by reading, plus fmtcheck.mjs and jsoncheck.mjs, rc=0)

**`spatial_engine::trace`** (`pub mod trace` in engine/src/lib.rs, not behind a feature), read in engine/src/trace.rs:
- `start(TraceKey) -> Option<TraceGuard>`.
- `TraceGuard::trace() -> Arc<Trace>`. The guard's `Drop` clears CURRENT.
- `Trace::first(&self, &str) -> Option<Event>`.
- `Trace::segment_ms(&self, &str, &str) -> Option<f64>`, which is None when an end is absent or the pair runs backwards.
- `Trace::dropped(&self) -> u64`.
- `TraceKey` is `Default`, with pub fields `dataset` and `label`.
- `CANCELLATION_REQUESTED`, `PRODUCER_CANCELLED` and `PRODUCER_FINISHED` are `pub const &str`. `Trace` and `TraceGuard` are pub.

These shapes match every use in R3 to R7:
- `&guard.trace()` coerces `&Arc<Trace>` to `&Trace`, and the temporary lives through the `.await` in the same statement.
- `filter_map(TracedCancel::scored)` and `map(TracedCancel::scored)` take `&TracedCancel` items.
- `json_u64s` gets the `Vec<u64>` that `map(|t| t.dropped)` collects.
- `PRODUCER_FINISHED` is stamped unconditionally as the last statement of the producer closure (engine/src/stream.rs, the `spawn(move || …)` body), so the wait has an end on every path that does not panic.
- The stream and its producer are opened at START through `create_from_raw_params` → `open_engine_stream` (kernel/src/lib.rs). `EngineCancel::cancel` calls `CancelToken::cancel`, which stamps `CANCELLATION_REQUESTED` (engine/src/cancel.rs).
- The test crate has no other item named `trace`. The harness's own `start` and `cancel` fns do not collide with the path-qualified `trace::start`.

**Harness names:**
- `pct(&[f64], f64) -> f64` and `sorted(&[f64]) -> Vec<f64>`.
- `json_f64s` and `json_u64s` take slices.
- `RECV_DEADLINE: Duration` and `CANCEL_TRIALS: usize`.
- `observed_at() -> Option<Instant>` and `batches_after_cancel() -> u64` (protocol/data-plane/src/transport.rs).
- R4 and R5 fill `*_traced: Vec<TracedCancel>`, `*_client_to_adapter: Vec<f64>`, `*_after: Vec<u64>` and `*_to_terminal: Vec<f64>`. Every later use matches these types.
- `write_artifact` is a non-move closure defined after R6. It captures `mid_sum` and `early_sum` (`Option<[f64;4]>`, Copy) and the vectors by shared reference. `not_scored` is declared after it (R8) and is not captured, so the R8, R10 and R12 uses after the closure compile.
- `summary` is reached only when underivable == 0, so its slice has 30 samples. `bool::then` is lazy.

**R7 format string (by script):**
- After `{{` and `}}` are removed, the braces are balanced.
- There are 75 placeholders and 72 named args. No arg is unused. The one name without an arg is `verdict`, the closure parameter captured inline, as in the original.
- No positional placeholders, and no `"#` inside the raw string.
- Filled and parsed, the template is valid JSON both with numeric values and with `null` pair figures.

**Where reading cannot settle it:** rustfmt's output for four R7 argument lines of 111 to 118 columns (`mid_`/`early_pair_samples` and `mid_`/`early_quiescent_samples`). §2 item 2 allows that change, and the PR body must list it. Line count by construction (`git diff --no-index --numstat`, rc=1 meaning only that the files differ): 244 added and 71 removed in the test file, plus 6 in kernel/RESULTS.md, is 321 before rustfmt. That is well under §7's 450. I found nothing that would fail to compile or would compile with another meaning.

## Check 4 — The not-scored rule (by reading)

- **Where a case goes.** `TracedCancel::scored` gives `None` when `dropped > 0` or `observed_ms` is `None`, which covers an absent end or a pair that runs backwards. `case_scores` counts these as underivable. R6 gives `*_sum = None` for any underivable > 0. R8 sends `None` only to `not_scored`; only `Some(s)` with `s[1] >= 100.0` reaches `misses`.
- **R10** asserts inside `if let Some(s)` only, so a case not scored is never asserted there.
- **R11** builds separate parts: "REGRESSION - hard gates missed: …" from `misses`, and "NOT SCORED - no p50 or p95, …" from `not_scored`, joined by " | ".
- **R9** prints no pair p50 or p95 for a case not scored, and R7 writes `null` for its pair figures.
- **R12** is the last statement and fails by name: "NOT SCORED - not a missed budget: …".
- **No path lets a case not scored pass silently.** R12 is reached only when every other assert has passed. When an earlier gate fails first, the panic names that gate, and NOT SCORED is still in the artifact's `verdict_note` (written before every assert) and in the R9 print.
- **No path puts a case not scored under REGRESSION by its pair.** The after-cancel and resident gates are case-agnostic and unchanged, so a run can show both REGRESSION (more than one batch after cancel) and NOT SCORED. That is correct code, but §8 item 3 and §5's Falsification read literally would block it (finding D2).
- **§4's predicted failure text** matches what R8 and R12 would produce under its named mutation.
- **Observation, not a finding:** R7's `underivable_rule` string carries the word "REGRESSION" in every artifact, so a reader must look for the verdict in `verdict_note` only, as §4 does.

## Check 5 — Mechanics

- **§7's count.** `git diff --numstat 56ed178f~1...56ed178f -- . <§7's five exclusions>` gives rc=0 and empty output. The same range unfiltered lists only the form, PLAN, the queue, `site/` and `state/`. The pathspecs parse, and they leave only the two files of §2 item 5.
- **Both files exist.** `git cat-file -e 56ed178f:<path>` gives rc=0 for kernel/tests/slice_budgets.rs and for kernel/RESULTS.md.
- **The test as §4 says.** `#[ignore = "measurement harness: …"]`, `#[tokio::test(flavor = "multi_thread", worker_threads = 4)]` and `async fn measure_the_slice_against_docs_08` are as §4 states, and R1 to R12 leave them untouched.
- **verify-mutation.** Its header (scripts/plan/verify-mutation.mjs, last changed at 7d24ed155a120556d6e726eea68237409270d975, read at 56ed178f) flags only tests whose `fn` line falls in an added range behind a test attribute. No test is added, the test's declaration is unchanged, and R3's fns carry no test attribute. So a run should find no new test, which agrees with §4 writing no RECORDED MUTATION comment.
- **Bounds in §6.** Bounds are named for:
  - the release build (90 min);
  - the timed run (30 min, `-Minutes 30`);
  - verify-cites, verify-test-claims and verify-mutation (600 s each);
  - verify-quotes (900 s);
  - each trial's wait (`RECV_DEADLINE`).

  **`cargo fmt --all -- --check` has no bound** and is run outside a hold, against §6's own rule and §8 item 10 (finding D3).

## Findings (sorted by AUTONOMY §22's three verdicts)

**Correctness:** none. **Evidence:** none. **Architecture:** none of mine; Q-A1 is the architect's.

**Documentation.** All three must be fixed before the build, are words only, and need no re-gate. None is the human's wording.
- **D1.** The Authority block says "Item 6's four sub-points, verbatim". ADV-2026-12-05-07 item 6 has five; the fifth ("Its merge follows the first piece's, at my pace.") is omitted without a mark. The four it reproduces are each byte-equal, and §2 item 4 carries the fifth in paraphrase. These are the advisor's words, not the human's, so this is Documentation.
- **D2.** §8 item 3 ("a p50 or p95 printed or written for it"; "the case placed in `misses` or under REGRESSION") and §5's third and fourth Falsification bullets, read literally, are met by the form's own code in a run with a case not scored:
  - R7 writes, and R9 prints, the client-to-adapter and cancel-to-terminal p50 and p95 for every case.
  - The unchanged after-cancel gate's miss goes under REGRESSION without naming a case.

  A build gate would face a block-on-sight item against the preregistered text.
- **D3.** §6 lists `cargo fmt --all -- --check` as "free under the rule", with no bound. But §6 also says "Every agent run listed here is inside a shared hold", and §8 item 10's second bullet blocks any §6 run other than the timed run outside a shared hold.

**The amendment, whole (for §10; the class is the custodian's to file, and I do not choose it):**

> **Amendment 1 — before dispatch, from the reviewer's form gate (attempt 1); words only. No text of §2 item 2 or §2 item 3 changes, and no prediction, invalidator, bound or budget changes.**
> 1. **The Authority block.** ADV-2026-12-05-07 item 6 has five sub-points, not four. The block reproduces the first four, each byte-equal to its source. The fifth, verbatim, byte-copied from that file: "Its merge follows the first piece's, at my pace." §2 item 4 carries it.
> 2. **§8 item 3 and §5's Falsification, read narrowly.** "a p50 or p95 printed or written for it" (§8 item 3) and "a p95 printed for a case whose pair could not be derived in some trial" (§5) mean a percentile of ADR-018's pair. The client-to-adapter and cancel-to-terminal percentiles, which R7 writes and R9 prints for every case, a case not scored among them, are reported figures with no budget (§2 item 1), and neither item reaches them. "the case placed in `misses` or under REGRESSION" (§8 item 3) and "a case not scored written into `misses` or under REGRESSION" (§5) mean a miss on the cancellation budget, which is R8's push for a named case. The after-cancel and producer-resident gates are unchanged (§1's posture) and name no case. Their miss under REGRESSION, in a run that also has a case not scored, is outside both items.
> 3. **`cargo fmt --all -- --check` (§6, the worker at A).** It is a lint, free under THE MACHINE paragraph (F8), and it runs outside a hold. Its bound is 300 seconds; its start and end are taken by `date -u` and its exit code is logged. §6's sentence "Every agent run listed here is inside a shared hold" and §8 item 10's second bullet do not reach it.

No point needs a ruling.

## Files read (at 56ed178f, in D:/wt/read-1205l)
- governance/forms/kernel/SLICE-BUDGETS-CANCEL-CELLS-ON-TRACE-PAIR-PREREGISTRATION.md (whole)
- kernel/tests/slice_budgets.rs (whole)
- engine/src/trace.rs (whole)
- kernel/RESULTS.md (the first, second and third sections' Results tables and headings)
- the ADV-2026-12-05-10 ruling file (whole), and the ADV-2026-12-05-07 file (item 6)
- docs/adr/ADR-018-what-cancellation-acknowledged-means.md (Status, item 2, Consequences)
- governance/AUTONOMY.md (Part B item 2's block (0), §37)
- state/directives/2026-10-06-machine-script-adopted.md (items 1 to 3 and Fable's notes)
- the 2026-11-29 D: floor directive (items 1 to 5)
- docs/08_Testing.md (by search)
- scripts/plan/verify-mutation.mjs (header and scan logic)
- Cargo.toml (release profiles) and kernel/Cargo.toml (by search)
- engine/src/stream.rs (the producer spawn closure; stamp sites by search)
- engine/src/lib.rs (module list), engine/src/cancel.rs (the stamp in `cancel`)
- kernel/src/lib.rs (`EngineCancel`)
- protocol/data-plane/src/adapter_ws.rs (the CANCEL arm) and transport.rs (accessors)
- kernel/tests/indexed_budgets.rs and kernel/tests/skp_admission.rs (by search)
- docs/PREREGISTRATION-TEMPLATE.md (the amendment classes)
- .github/workflows/product-ci-rust.yml and rust-fmt.yml (by search)

## Scripts and outputs (D:/wt-data/sbc-fg)
- quotes.mjs → quotes.out
- anchors.mjs → anchors.out, new-blocks.json, slice_budgets.applied.rs, old-R4.txt, old-R5.txt, old-R8.txt, old-R9.txt, old-R10.txt, old-R11.txt
- fmtcheck.mjs → fmtcheck.out
- results.mjs → results.out
- jsoncheck.mjs → jsoncheck.out
- orig_slice_budgets.rs (a copy, for the numstat)
- tmp/ (TMP and TEMP)

REPORT PATH: state/consults/gates/2026-12-05-slice-budgets-cancel-cells-on-trace-pair-form-gate-reviewer.md

Background shells left: none. No call was refused.
