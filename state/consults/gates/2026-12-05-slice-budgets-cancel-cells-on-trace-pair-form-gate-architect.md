*The architect's form gate for the PLAN node `slice-budgets-cancel-cells-on-trace-pair`, attempt 1, at main `56ed178fc13a76a36632436499a14351d45e2d84`, the form's commit (node:slice-budgets-cancel-cells-on-trace-pair@form-gate-architect), read only in a detached read checkout. Its dispatch noted at 2026-12-05T07:26:54Z (the hold note). Filed by the custodian from the agent's final message, received at 2026-12-05T07:36:46Z (date -u, the hold note), with the harness's two-space indent removed (17392 bytes, sha256 5a20c9be0d16da1fae6f096d7e1fab9ac69f441e22e622eec3ed616f6a4052e9); the agent wrote no file. It was held in scratch while main was frozen for PR 392's merge. Its amendment is the form's Amendment 1; by ADV-2026-12-05-11 item 5 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-11-pr-392-merge-doc-1-one-class-3-row-after-the-merge-n2-no-refusal-the-slice-budgets-form-a-narrow-architect-re-read.md`), the advisor's ruling under the delegation of 2026-11-13, the architect reads once more, narrowly, the items that answer C1 and E1, and this report's words that under AUTONOMY §31 its replacements need no re-gate are not followed. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-05T07:26:42.773Z to 2026-12-05T07:35:44.248Z, 70 on claude-opus-5-5; Read, Grep, Glob only, and no call naming the custodian's live checkout.*

---

VERDICT: FAIL — form at 56ed178fc13a76a36632436499a14351d45e2d84 (detached checkout read-1205l). The only blocking findings are wording. The code text R1 to R12 is sound against the engine trace and ADR-018. Replacement words are given below. None of them are the human's wording, so under AUTONOMY §31 they are applied with no re-gate, as one §10 amendment before dispatch.

Reviewed: detached @ 56ed178fc13a76a36632436499a14351d45e2d84

## Checks 1 to 11

**1. The class: met.**
- ADV-2026-12-05-07 item 6 rules "Grade S3, full form, both gates".
- ADV-2026-11-16-06 item 2(a) puts cancellation, and a piece over 260 changed lines, under the full form. The form estimates about 384 lines.
- AUTONOMY §21a covers a cancellation guarantee (ADR-018). The Header's reading is right.

**2. The rulings, item by item.**
- ADV-10 item 1: met. The header's Revision 1 records each change. Both gates come before any build.
- Item 2: met.
  - `TracedCancel::scored` returns `None` when a pair is absent or runs backwards, or when the trace dropped records.
  - R6 gives `None` summaries and n stays 30. R7 records the per-trial samples and `pair_underivable_trials`.
  - R8 routes `None` to `not_scored` and never to `misses`. R11 writes NOT SCORED apart from REGRESSION. R10 asserts only scored cases.
  - R12 fails the run by name after the resident `assert!`, the test's last statement.
- Item 3: met.
  - §6 makes the timed run the custodian's, in its exclusive hold. The affinity is 0xFF, read back. `CARGO_BUILD_JOBS` and `RUST_TEST_THREADS` are dropped. `CARGO_PROFILE_RELEASE_DEBUG=false` is set.
  - §6 says where the rule is written: (0), and its source, item 2.
  - The release build and the script checks run in shared holds. D: is read against the 30 GB floor before the build.
  - The second-run case falls away, and P4 and I8 follow.
- Item 4: met (F5; §2 items 3 and 4).
- Item 5: met.
  - N1's differencing clause now ends as N2's and N3's do.
  - The ruling's sentence appears in each note in the named place: in N1 before "The harness's cells were re-aimed", in N2 and N3 before the last sentence. In all three it equals the ruling's fenced line by reading.
- Item 6: met on all three points (F11; F8 with §9 Q-A1 and R3-alt; §2 item 4's run facts).
- Item 7, and ADV-07 item 6's sub-points: met (Authority; §2 items 4 and 6; F9 and §6; F3 and §8 item 1; §2 item 3).

**3. §0's facts.**
- F1: true against `slice_budgets.rs`. The verbatim span "REGRESSION - hard gates missed" is equal to its source.
- F2: true. Both verbatim spans are equal to ADR-018 item 2's first line and to its Consequences.
- F3: true against `trace.rs`, `cancel.rs` (`cancel_inner`), `stream.rs` (the producer closure; `PRODUCER_FINISHED` is its last statement) and `EngineCancel::cancel`. I did not read the unstamped `tx.send` arm, or the STREAM-CANCEL-RETURNS form, in full: cannot say on those.
- F4: true by reading `drive` and the comments on `EngineSource`'s drop. The Phase R consult was not on my read list: cannot say.
- F5: true except one sentence. "The section's tree pin is a combined hash, not a git commit." The third section's Tree row names commit `15db779` on its cut branch. Only its source pin is a combined hash. See D2.
- F6: consistent with the CANCEL-RESCORE form (C1 to C6, n = 7, "vacuous").
- F7: one sentence is false. "The shell and viewer workflows do not run." `product-ci-shell.yml`'s `pull_request` paths include `kernel/**`, so its `shell` and `tauri-build` jobs run on this pull request. The viewer workflow does not run. See D3.
- F8: the three (0) spans, the two §37 spans, Fable's note (a) and the D: floor sentence are each equal to their sources by reading. THE MACHINE paragraph is item 3's, as F8 says.
- F9 and F11: true. The verbatim spans are equal (docs/08's reference-hardware line; `write_artifact`'s `build_profile` note). `Cargo.toml`'s release profile and its package override are as stated.

**4. ADR-018: met.**
- The pair that each cell scores, `segment_ms(CANCELLATION_REQUESTED, PRODUCER_CANCELLED)`, is item 2's pair. It is read from one trace's single `Instant` origin, which is the clock that ADR-018's Note of 2026-11-22 names for a `CancelToken` cancellation.
- Client-to-adapter: it ends at `observe_cancel`, just before `source_cancel.cancel()` stamps `cancel_requested`. So it is a delivery interval, not one of item 1's three instants.
  - My reading of item 1: it is admitted as a reported figure, because it names its own two instants, carries no budget and is labelled "not ADR-018's pair" (R1, R7, R9).
  - It is never scored: R8 and R10 read only `mid_sum` and `early_sum`.
- Not scored: the rule is the advisor's addition (OP1), not ADR-018's text. It is consistent with the Note ("an interval opening on `cancel_requested` is then not derivable") and with item 6's clarification, which makes MISSED attach to a failed p95, and a not-scored case has none. The advisor has already seen it.
  - The records attribute it correctly: R6 says "OP1 of this harness's form, as ruled".
  - Item 3's "max always reported": the per-trial `pair_samples_ms` carry every derivable value, so nothing is suppressed when `pair_max_ms` is null. That is my reading, not a finding.
- N1 to N3 rescore nothing, and each says the rows "give no verdict on the budget as ADR-018 scores it". §1 and §8 item 4 bar differencing.

**5. The trace reading (concurrency): sound.**
- A trial cannot read another trial's events.
  - The trace starts before `connect`. The guard drops only after this trial's `PRODUCER_FINISHED`, the producer closure's last statement.
  - Nothing stamps after it. `drive`'s closing `source_cancel.cancel()` and the drop's `cancel_for_drop` find the flag set or do not stamp. The re-interrupter thread stamps nothing. No kernel or adapter site marks on this path.
- A trial can miss its own stamps only in ways that fail safe, as not derivable:
  - the unstamped `tx.send` exit (F4);
  - a cancel that finds the flag already set;
  - `ENABLED`'s `Relaxed` load in a tokio worker.
- The wait is bounded at about `RECV_DEADLINE` plus one `TRACE_POLL`, and I9 covers it.
- The buffer holds few records (a few `BATCH_FULL` within the pump and queue bounds, against 4096). The drop count rides each trial, and a scored figure implies zero drops by construction.
- R3 to R5 change nothing that the engine records or when, beyond enabling the trace's existing cold path.

**6. Q-A1: §37 does not reach a wait loop inside a harness's own code.**
- Evidence 1, the rule's addressee. Verbatim from the directive's line: "Standing, for every agent's briefs:".
- Evidence 2, the occasion. In paraphrase: a background shell's busy loop with no sleep, which ran for 31 hours.
- Evidence 3, §37's own instantiation. Its two bullets are a closing checklist for background shells and processes, and a clause carried in briefs. Neither speaks of code under test.
- A harness's waits are governed instead by ADR-010 rule 6 and by the harness's own rule at `RECV_DEADLINE` that an instrument may never hang.
- So R3-alt is to be taken by an amendment before dispatch. Its drafted words carry an unsupported claim (C1), and corrected words are below.

**7. ADR-010 rule 6 for `TRACE_POLL`.**
- The ceiling on the wait is `RECV_DEADLINE`, which is already declared.
- `TRACE_POLL` is a cadence. Its doc must state what it bounds, in its units: overshoot past `PRODUCER_FINISHED` of at most about a second per trial. R3 as drafted does not state this. R3-alt does, and my words below keep it.

**8. docs/08.**
- §1 claims no verdict, no reference profile and no comparison. F9 leaves to the verdict matter whether a shared machine counts as a reference profile.
- Nothing in the form makes a docs/08 verdict. R11's all-met string says none is given. A p95 ≥ 100 ms stays the harness's REGRESSION and goes to the advisor (§5).
- The notes re-describe existing "met" cells by the advisor's sentence, and change none.

**9. docs/01, docs/02, the caller rule, ADR-006 and ADR-004: met.**
- Only `kernel/tests/slice_budgets.rs` and `kernel/RESULTS.md` change.
- Every new item is private to the test.
- The kernel test reads the engine's existing `pub` trace API, which I read and which matches F3, through the real data plane end to end.
- No operation and no class is added. Nothing on the data plane or the wire changes.

**10. §1 and §4 to §8.**
- The claims are within the instrument's reach, except §1's last "may not claim" bullet (E1).
- The invalidators are complete; I8 is present.
- §5's first falsifier cannot be observed with this instrument (E1).
- The budget estimate is credible. rustfmt will likely reflow about four long `format!` argument lines in R7, adding about 20 lines, and the margin to 450 holds.
- §8 can be enforced. Item 6 must read N3 as amended.
- §6's holds and bounds are consistent with (0).

**11. Posture, on the change as declared.**
- (a) docs/09's capability grants, local sockets, predicate admission and telemetry: this changes nothing.
- (b) ADR-019 and ADR-020's ticket minting, `TAG_START` handling and origin admission: this changes nothing.
- (c) what the page may call, the app's commands and the files under capabilities/: this changes nothing.

## Findings

**C1 — Correctness, words only, must be fixed before dispatch. Not the human's wording.**
- R3-alt's doc says, verbatim: "so the poll's period moves no figure".
- The period sets the idle gap before the next trial, between about zero and about a second. The harness's own module and artifact record that the CPU's frequency-transition window moves short timings on this machine.
- The words are an unsupported claim of a limit. Replacement in Amendment item 1.

**E1 — Evidence, words only, must be fixed before dispatch. Not the human's wording.**
- §1's last "may not claim" bullet says, verbatim: "It shows only that the producer left through an exit that does not stamp, or that the trace dropped records."
- A trial can also be not derivable when `CANCELLATION_REQUESTED` is absent (ADR-018's Note) or when the pair runs backwards.
- §5's first falsifier ("a trial whose `PRODUCER_CANCELLED` precedes its `CANCELLATION_REQUESTED`") cannot be observed. `scored()` records it as `None`, the same as an absent end, and no artifact field tells the two apart.
- Replacements in Amendment items 2 and 3.

**D1 — Documentation, words only, before dispatch.** Q-A1 means R3's doc line, which cites §37, cites a rule that does not reach the poll. Fixed by taking R3-alt (Amendment item 1).

**D2 — Documentation, words only, before dispatch: N3 is frozen text.** N3's sentence "This section's tree pin is not a git commit, …" contradicts the Tree row, which names `15db779`. Fixed in Amendment item 4.

**D3 — Documentation, words only, must be fixed before the merge.** F7's shell sentence is false, and §9's suites line omits Product CI — shell. Fixed in Amendment item 5.

### The amendment, whole (Old spans byte-copied from the form; numbered by the custodian)

````
### Amendment <n> — the architect's form gate, attempt 1, at 56ed178f; before dispatch, no build, no run, no outcome seen

Words only. No code text of R1 to R12 changes except the doc lines on `TRACE_POLL`.

1. Q-A1, answered by the architect: `governance/AUTONOMY.md` §37 does not reach a wait loop inside a harness's own code. R3-alt is taken, in these words, which replace R3's three doc lines above `const TRACE_POLL` and R3-alt's four lines alike:
   ```rust
   /// The wait for a trial's `PRODUCER_FINISHED` checks once, then once a second, until
   /// `RECV_DEADLINE` has passed. The wait enters no figure: the pair and the quiescent interval are
   /// read from the trace's own stamps, and the trial's other figures are taken before the wait. It
   /// adds at most about a second per trial after the producer finishes, and so sets the idle time
   /// before the next trial; that effect is not measured. Past `RECV_DEADLINE` the run fails and
   /// names the wait.
   ```
   §7's estimate reads "Taking R3-alt adds 3"; §7's budget line is not edited.
2. §1, "May not claim", last bullet: its second sentence, "It shows only that the producer left through an exit that does not stamp, or that the trace dropped records.", is replaced by: "It shows only that an end of the pair is absent from that trial's trace, or that the pair runs backwards, or that the trace dropped records; the artifact does not tell an absent `PRODUCER_CANCELLED` from a pair that runs backwards. F4 names one cause by reading, the producer leaving through an exit that does not stamp; the run does not show which cause it was."
3. §5, Falsification, first bullet ("a trial whose `PRODUCER_CANCELLED` precedes its `CANCELLATION_REQUESTED` (a negative pair `segment_ms` would refuse);") is withdrawn: `segment_ms` returns `None` for it, the harness records the trial as not derivable, and the artifact does not tell it from an absent end, so this piece cannot observe it. The other three bullets stand.
4. N3: its sentence "This section's tree pin is not a git commit, so that its run computed the same interval is read from the harness and is not proven here." is replaced by: "This section names its tree as commit `15db779` on its cut branch, beside a source pin that is a combined hash; the harness was not read at that commit for this note, so that its run computed the same interval is read from the harness at main and is not proven here." §8 item 6 and I1 read N3 as amended here. F5's sentence "The section's tree pin is a combined hash, not a git commit." is superseded by the same fact.
5. F7's sentence "The shell and viewer workflows do not run." is superseded: Product CI — shell runs on the pull request (its `pull_request` paths include `kernel/**`; jobs `shell` and `tauri-build`); the viewer workflow does not run. §9's "Suites, green before either gate" adds Product CI — shell at the head.

Superseded index: R3's doc lines on `TRACE_POLL` and R3-alt's four lines (item 1); §1's last "may not claim" bullet, second sentence (item 2); §5 Falsification, first bullet (item 3); N3's tree-pin sentence and F5's tree-pin sentence (item 4); F7's shell sentence and §9's suites line (item 5).
````

Clause check of the new words against the code:
- **Item 1.**
  - `read_traced_cancel` checks before its first sleep and sleeps `TRACE_POLL` after each failed check. It asserts against `deadline = now + RECV_DEADLINE`, so it fails after the deadline has passed.
  - `segment_ms` reads stored offsets. In R4 and R5, `client_to_adapter`, `to_terminal` and `batches_after_cancel` are pushed before `c.close` and the wait.
  - The overshoot past `PRODUCER_FINISHED` is at most one poll.
  - The next trial starts after `drop(guard)`, and nothing measures the effect of the gap.
  - The assert message names the wait.
  - Every doc line is 100 columns or fewer.
- **Item 2.** `scored()` is `None` for an absent end, a backwards pair or `dropped > 0`. R7 records `pair_samples_ms` as null and `trace_dropped_records` per trial, and has no field for which end is absent.
- **Item 3.** As item 2.
- **Item 4.** The third section's Tree row (branch `cut/scanonly-reuse-cancellation` at `15db779`, source pin over 57 files). §0 says that lead-data read at d96e5406 and ae22a9e8.
- **Item 5.** `product-ci-shell.yml`'s `on.pull_request.paths` and its jobs. `product-ci-viewer.yml`'s paths do not include this branch's files.

## Files read
- The form, whole.
- ADV-2026-12-05-10, whole.
- ADV-2026-12-05-07, item 6 (by search).
- ADV-2026-11-16-06, item 2.
- `governance/AUTONOMY.md`: §21 to §21d, §33 Part B items 1 to 4, §37 whole.
- `state/directives/2026-10-06-machine-script-adopted.md`, whole.
- `state/directives/2026-10-29-wait-loops-sleep-and-time-out-background-shells-killed-at-closing.md`, whole.
- The 2026-11-29 D: directive, item 4 (by search).
- ADV-2026-12-05-05, item 5 (by search).
- `kernel/tests/slice_budgets.rs`, whole.
- `engine/src/trace.rs`, whole.
- `engine/src/cancel.rs`: `cancel`, `cancel_for_drop`, `cancel_inner`.
- `engine/src/stream.rs`: the stream setup and producer closure, and the mark sites (by search).
- `kernel/src/lib.rs`: `EngineSource`'s drop, `next_into`, `EngineCancel`.
- `protocol/data-plane/src/adapter_ws.rs`: `drive`.
- `kernel/tests/indexed_budgets.rs`: the cancel cells (by search).
- The test names in `skp_admission.rs` and `first_batch_factorial.rs` (by search).
- `Cargo.toml`, whole.
- `kernel/RESULTS.md`: the first section's top through Results; the second section's Results; the third section's scope and Results.
- The CANCEL-RESCORE form (by search).
- `docs/08_Testing.md`, Performance budgets.
- `.github/workflows`: `governance-ci`, `product-ci-rust`, `rust-fmt`, `product-ci-shell` (triggers and jobs), `product-ci-viewer` (triggers).
- `docs/README.md` index (by search).
- `docs/01` principles headings.
- `docs/02` module map.
- ADR-018, whole.
- ADR-010, rule 6.

Named but not read in full:
- ADR-006 and ADR-004: found by number only. The change touches no operation, class or wire, which the scope shows.
- The STREAM-CANCEL-RETURNS form and the Phase R consult: not on my read list.

REPORT PATH: state/consults/gates/2026-12-05-slice-budgets-cancel-cells-on-trace-pair-form-gate-architect.md

No background shells were left running. No call was refused.
