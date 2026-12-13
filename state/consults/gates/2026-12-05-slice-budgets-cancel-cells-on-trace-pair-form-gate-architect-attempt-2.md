*The architect's form gate for the PLAN node `slice-budgets-cancel-cells-on-trace-pair`, attempt 2, a narrow re-read at main `c4da908c38f308c54c3f4e47374133be0a1e3ab0` (node:slice-budgets-cancel-cells-on-trace-pair@form-gate-architect), read only in a detached read checkout, by ADV-2026-12-05-11 item 5 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-11-pr-392-merge-doc-1-one-class-3-row-after-the-merge-n2-no-refusal-the-slice-budgets-form-a-narrow-architect-re-read.md`), the advisor's ruling under the delegation of 2026-11-13: the items that answer attempt 1's C1 and E1, with no run. Its dispatch noted at 2026-12-05T08:16:29Z (the hold note). Filed by the custodian from the agent's final message, received at 2026-12-05T08:20:48Z (date -u, the hold note), with the harness's two-space indent removed (9907 bytes, sha256 ce3cffc24d749d95c6b9c0fba067e1fc5677fa64f9c11ec42ba63f595a0c79f7); the agent wrote no file. Its verdict closes the form gate. Its DA-1 amendment is the form's Amendment 3. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-05T08:16:25.941Z to 2026-12-05T08:20:04.429Z, 28 on claude-opus-5-5; Grep, Read only, and no call naming the custodian's live checkout.*

---

VERDICT: PASS WITH NOTES — form gate attempt 2 at main c4da908c38f308c54c3f4e47374133be0a1e3ab0 (detached checkout D:/wt/read-1205m). C1 and E1 are closed. One Documentation finding (DA-1): it is words only, does not hold the build, and must be fixed before the merge. Its words are below.

Reviewed: detached @ c4da908c38f308c54c3f4e47374133be0a1e3ab0

## Checks

**1. Amendment 1 as it landed: equal.**
- I compared it line by line with the amendment block in my attempt-1 report (the filed report, section "The amendment, whole").
- The only difference is the heading's `<n>`, numbered 1, which is what the custodian's preface says.
- I found no other difference. This is a comparison by reading. I computed no hash, because this read allows no runs.

**2. C1: closed.**
- R3-alt's sentence "the poll's period moves no figure" is gone. Each clause of the new six lines, checked against R3 to R5 as the form writes them:
  - "checks once, then once a second, until `RECV_DEADLINE` has passed": true. In `read_traced_cancel`, `first(PRODUCER_FINISHED)` is checked before the first sleep and after each `TRACE_POLL` sleep. The `assert!` is against `deadline = Instant::now() + RECV_DEADLINE`.
  - "the pair and the quiescent interval are read from the trace's own stamps": true. `segment_ms` differences stored `offset_nanos` (engine/src/trace.rs, `Trace::segment_ms` and `Trace::first`). It does not read the clock at read time.
  - "the trial's other figures are taken before the wait": true for client-to-adapter, `to_terminal` and `batches_after_cancel`. R4 and R5 push these before `c.close` and before `read_traced_cancel`. It does not cover the drop count (DA-1). The drop count does not make "the wait enters no figure" untrue: R3's own doc on `read_traced_cancel` reads `PRODUCER_FINISHED` as the trial's last stamp. So the defect is in the words, not the code.
  - "at most about a second per trial after the producer finishes": true. It is one `TRACE_POLL` plus scheduling, and zero if the producer finished before the wait began.
  - "that effect is not measured": true. Nothing records the gap between `drop(guard)` and the next trial's `start_trace`.
  - "Past `RECV_DEADLINE` the run fails and names the wait": true. The `assert!` message names the missing `PRODUCER_FINISHED`, and I9 covers it.
- Columns: the longest line is 98 columns (the second), so all six lines are 100 or fewer.
- ADR-010 rule 6 and ADR-018 item 4(a) are met for `TRACE_POLL`:
  - it is declared at its site, with its ceiling (`RECV_DEADLINE`, already declared);
  - the quantity it bounds is stated in its own unit (about a second per trial of idle time after the producer finishes);
  - its reason is stated (the wait enters no figure);
  - it is not presented as a latency bound.
- §7: six lines replace three, so "Taking R3-alt adds 3" agrees with the text. That gives an estimate of about 387 against a budget of 450, and the budget line is not edited.

**3. E1: closed.**
- Item 2's sentence is true:
  - `scored()` is `None` when `dropped > 0` or when `observed_ms` is `None`.
  - `observed_ms` is `None` when either end is absent or `b.offset_nanos < a.offset_nanos` (`Trace::segment_ms`).
  - Among R7's fields, a backwards pair and an absent `PRODUCER_CANCELLED` both give a null `pair_samples_ms`, zero `trace_dropped_records` and a non-null `requested_to_finished_samples_ms`. No field tells them apart.
  - F4's second bullet names the unstamped `tx.send` arm as a possible cause and says reading does not establish it. "the run does not show which cause it was" keeps that.
  - The absent-`CANCELLATION_REQUESTED` case is ADR-018's Note's case. "an end of the pair is absent" covers it.
- After item 3's withdrawal, each of the three remaining Falsification bullets can be observed:
  - a non-null `pair_samples_ms` beside a non-zero `trace_dropped_records`;
  - a pair p95 printed by R9's `Some` arm, or written by R7, while `pair_underivable_trials` > 0;
  - a NOT SCORED case named in R8's `misses` text under REGRESSION in `verdict_note`.
- Nothing else in §1, §4, §5 or §8 relies on the withdrawn bullet or the replaced sentence:
  - R3's `observed_ms` doc and R7's `"underivable_rule"` already say "absent or runs backwards";
  - P6, §8 items 2 and 3, and §4's mutation candidate stand on their own fields.

**4. Amendment 2 against items 1 to 3.**
- No sentence is changed by both amendments.
  - Amendment 2 item 2 narrows how §5's third and fourth bullets and §8 item 3 are read.
  - Amendment 1 item 3 withdraws only the first bullet, and item 2 changes only §1.
- Amendment 2 item 2 strengthens E1's closure. Without it, R9's always-printed client-to-adapter p95 would falsify bullet 3 by design.
- Amendment 2's heading says "No text of §2 item 2 … changes". That covers its own items only and does not conflict with Amendment 1 item 1.
- Amendment 1's items 4 and 5, and Amendment 2's items 1 and 3, do not reopen C1 or E1.

**5. Posture: unchanged.** The new words change no data-plane path, capability, ticket, origin, command or capability file.

## Findings

**DA-1: Documentation. Words only, not the human's wording. Must be fixed before the merge; it does not hold the build.**
- Amendment 1 item 1's third doc line says verbatim: "and the trial's other figures are taken before the wait."
- The drop count is one of the trial's reported figures (§2 item 1: "each trial's drop count"; R7's `trace_dropped_records`). `read_traced_cancel` reads it with `tr.dropped()` after the wait.
- The words should say why the wait does not enter it.
- Separately, "sets the idle time" claims more than the code does. The wait is one part of the gap between trials. "lengthens" is accurate.
- When to apply: the best time is before dispatch, so that commit A carries the text the reviewer compares byte for byte. Applied after the run, it is a words-only correction and does not void the run (§2 item 4).
- Text, whole (Old byte-copied from the form, §10, Amendment 1 item 1). Class: as Amendment 1 item 1.

````
### Amendment <n> — the architect's form gate, attempt 2, at c4da908c; before dispatch, no build, no run, no outcome seen

Words only. No code text of R1 to R12 changes except the doc lines on `TRACE_POLL`.

1. The doc lines Amendment 1 item 1 gives above `const TRACE_POLL` are replaced. Old:
   ```rust
   /// The wait for a trial's `PRODUCER_FINISHED` checks once, then once a second, until
   /// `RECV_DEADLINE` has passed. The wait enters no figure: the pair and the quiescent interval are
   /// read from the trace's own stamps, and the trial's other figures are taken before the wait. It
   /// adds at most about a second per trial after the producer finishes, and so sets the idle time
   /// before the next trial; that effect is not measured. Past `RECV_DEADLINE` the run fails and
   /// names the wait.
   ```
   New:
   ```rust
   /// The wait for a trial's `PRODUCER_FINISHED` checks once, then once a second, until
   /// `RECV_DEADLINE` has passed. The wait enters no figure: the pair, the quiescent interval and the
   /// drop count are read from the trace once `PRODUCER_FINISHED`, the trial's last stamp, is in
   /// it, and the trial's other figures are taken before the wait. It adds at most about a second per
   /// trial after the producer finishes, and so lengthens the idle time before the next trial; that
   /// effect is not measured. Past `RECV_DEADLINE` the run fails and names the wait.
   ```
   The line count is unchanged (six), so §7's "Taking R3-alt adds 3" stands.

Superseded index: Amendment 1 item 1's six doc lines on `TRACE_POLL` (item 1).
````

Clause check of the New words:
- "the pair, the quiescent interval and the drop count are read from the trace": in `read_traced_cancel`, `segment_ms` is called twice and `tr.dropped()` is read in the one `TracedCancel` literal after the loop.
- "once `PRODUCER_FINISHED`, the trial's last stamp, is in it": the loop exits only when `first(PRODUCER_FINISHED)` is `Some`. "last stamp" is R3's own doc on `read_traced_cancel`, and my attempt-1 check 5 found nothing stamps after it on this path.
- "the trial's other figures are taken before the wait": R4 and R5 push client-to-adapter, `to_terminal` and `batches_after_cancel` before `c.close` and the wait.
- "lengthens the idle time": the wait runs between the trial's terminal and `drop(guard)`, before the next `start_trace`.
- The remaining clauses are as in check 2.
- Columns: 85, 99, 94, 99, 97 and 75. All are 100 or fewer.

Not a finding, outside this narrow read: R3's `assert!` message says "within {RECV_DEADLINE:?} of the terminal", but the deadline starts after `c.close`. The difference is one close round trip, which ordinary use cannot see.

## Files read
- governance/forms/kernel/SLICE-BUDGETS-CANCEL-CELLS-ON-TRACE-PAIR-PREREGISTRATION.md, in parts:
  - §0's F3 stamps through F4;
  - §1 whole;
  - §2 item 1 and R1 to R12, items 3 to 6;
  - §3 to §9;
  - §10 whole.
- state/consults/gates/2026-12-05-slice-budgets-cancel-cells-on-trace-pair-form-gate-architect.md, whole.
- The ADV-2026-12-05-11 directive file named in the brief: item 5 and the head of item 6.
- engine/src/trace.rs, whole.
- docs/adr/ADR-018-what-cancellation-acknowledged-means.md, whole.
- docs/adr/ADR-010-render-frames-origins-boundaries.md: rule 6.
- kernel/tests/slice_budgets.rs, by search only:
  - the imports, `RECV_DEADLINE`, `json_u64s`, the "Harness plumbing" divider and the frame-receive timeout.
  - I did not read the existing cancellation blocks, because R4 and R5 replace them whole and the form writes them out.

Named in the brief but not read: none. The reviewer's form-gate report was not named and was not read. I read Amendment 2 only as it landed in §10.

REPORT PATH: state/consults/gates/2026-12-05-slice-budgets-cancel-cells-on-trace-pair-form-gate-architect-attempt-2.md

No call was refused.
