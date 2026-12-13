*The architect's form gate for the PLAN node `slice-budgets-verdict-section`, attempt 2: the narrow second read by ADV-2026-12-05-25 item 9 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-25-the-verdict-form-amendments-1-and-2-the-clock-read-as-the-clock-domain-the-quiescent-interval-in-each-row-a-narrow-architect-re-read.md`, the advisor's ruling under the delegation of 2026-11-13), at main `3117a1737ef4849d9554db53579f8c3e099f67b9` (node:slice-budgets-verdict-section@form-gate-architect), read only in the detached read checkout D:/wt/read-1205p, on the form with its Amendments 1 and 2. Its dispatch noted at 2026-12-05T13:59:01Z (the hold note). Filed by the custodian from the agent's final message, received at or before 2026-12-05T14:00:52Z (date -u, the hold note), with the harness's two-space indent removed; the agent wrote no file. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-05T13:54:28.971Z to 2026-12-05T13:59:31.590Z, 31 on claude-opus-5-5; Read 28, Grep 16 only; no call naming the custodian's live checkout. Nothing in this report is applied: N1 to N3 give words for Amendment 1 items 5 to 7, which go to the advisor by ADV-2026-12-05-25 item 9, and the Amendment 3 of N4 waits for the advisor's answer, which sets its number.*

---

VERDICT: PASS WITH NOTES — main @ 3117a1737ef4849d9554db53579f8c3e099f67b9 (read-only checkout D:/wt/read-1205p, detached). F1 is closed: Amendment 1 item 1 as it landed is the ruling's text, and each of its clauses holds. Items 5 to 7 claim nothing that the code, ADR-018 or Amendment 4 does not carry. There is no Correctness or Evidence finding. Four Documentation findings are words only: N1 to N3 go to the advisor as Old and New, and N4 is a §10 amendment given whole below. N1 to N3 must be settled before the fill, and N4 before the merge.

## Checks

**1. Amendment 1 item 1, as it landed: met.**
- The New in Amendment 1 item 1 is the same text as the New in ADV-2026-12-05-25 item 2. I compared them by reading, character by character. No byte tool was run, because the brief allows no command.
- Each clause, checked:
  - "copied by script from those copies, after each copy's sha256 was found equal": the copies are the log and the artifact, and step 1 checks them.
  - The dropped cell and the three quiescent figures are entries of per-trial arrays: §2 item 3's dropped entries, and Amendment 1 item 6's six entries.
  - The four strings come from the hold, affinity and environment files: §2 item 3's entries for `{{QUIET_LINE}}`, `{{HOLD_LINE}}`, `{{AFFINITY_IN_HOLD}}` and `{{ENV_OVERRIDE}}`.
  - "Amendment 4 gives no sha256 for those three files": true. Amendment 4 item 2 gives sizes and sha256s only for the log and the artifact.
  - "found each of the four equal to what Amendment 4's items 2 and 5 hold": item 7's stop is the proof.
    - The env line is in Amendment 4 item 2. The MACHINE_QUIET line and the masked MACHINE_HOLD line are in item 5, masked as `bash.exe:<pid>`, which is the same mask the fill uses. Item 5 also gives the in-hold affinity, 65535 (FFFF).
    - The stop searches all of Amendment 4, not only items 2 and 5. Those lines occur nowhere else in Amendment 4, so the claim holds.
    - Read literally, the stop can never succeed (N1). So the claim is proved only once N1's words land. Under either reading no false sentence can be appended, because a literal stop halts the fill.
  - The commit id, sizes, hashes and times come from Amendment 4 items 1 and 2, by §2 item 3.

**2. Item 5.**
- The architect's sentence, checked against the code:
  - One origin: `Trace::new` sets `origin: Instant::now()`, and `Trace::push` stores `origin.elapsed()`.
  - The first read is on the caller's thread: `cancel_inner` calls `trace::mark(CANCELLATION_REQUESTED)`, which goes through `mark_cold` to `push`, under `transition` and before the publish.
  - The second read is on the producer thread. Every product site that stamps `PRODUCER_CANCELLED` is in `produce`, or in `flush`, `classify` or `classify_fetch_panic`, which only `produce` calls. `produce` runs in the closure that `stream_inner` spawns with `std::thread::Builder`.
  - One trace per trial: `start_trace` and the guard is dropped once per trial in both loops.
  - "Monotonic": `std::time::Instant`.
  - The note's placement of the stamp and its assumption match the note of 2026-11-22 (paraphrase).
  - A pair that runs backwards gives `None` from `segment_ms`, so `TracedCancel::scored` is `None`, and `case_scores` counts the trial in `pair_underivable_trials`.
- The advisor's sentence is true to ruling item 3, which reads the clause as the clock domain and not the thread that takes each stamp, and to item 11, which says the reading is the human's to overturn. It claims nothing beyond them.
  - It leaves out ADR-018 item 2's own gloss, "the thread that owns the operation". That gloss is the ground of the other reading (N3).
  - I do not choose between the readings.

**3. Item 6.**
- `requested_to_finished_samples_ms` is written per trial for each case. It is filled from `json_opt_f64s` over `quiescent_ms` for `mid_traced` and for `early_traced`, each with 30 pushes (`CANCEL_TRIALS`).
  - `read_traced_cancel` sets `quiescent_ms` from `segment_ms(CANCELLATION_REQUESTED, PRODUCER_FINISHED)`.
  - It reads only after `PRODUCER_FINISHED` is in the trace. `PRODUCER_FINISHED` is the trial's last stamp, made in the spawned closure below the lease's fate.
  - engine/src/trace.rs's instants table maps the producer side's quiescent instant, `cancel_acknowledged`, to `PRODUCER_FINISHED`. So the array is ADR-018's `cancel_requested → cancel_quiescent` as the engine stamps it for the producer.
  - The section never names that stamp (N2).
- The percentile rule works on these arrays. `pct` returns `sorted[clamp(ceil(p·n),1,n) − 1]`, so its pick is always an entry of the array. For n = 30, p50 is rank 15 and p95 is rank 29.
  - As a cross-check I used the arrays as Amendment 4 item 4 copies them, not the evidence copy.
  - Mid-stream: 6.438 / 6.877 / 6.962.
  - Before the first batch: 6.079 / 8.199 / 8.923.
  - Each value is an entry, as written in the array.
  - `pct` was read at this commit, not at A; §4 has the reviewer read it at A.
- The may-not New is true against Amendment 4:
  - item 3 holds both `reported, no budget: client to adapter` lines;
  - item 4 holds the `client_to_adapter_*` fields and arrays for both cases;
  - ADR-018 item 2 makes reporting the quiescent interval mandatory, with no budget.
- The new stop in step 4 can be checked. Both arrays are JSON arrays in the hash-gated artifact. Their length can be compared with `{{MS_N}}` and `{{BF_N}}`, and a `null` token can be found. Such a null is what `json_opt` writes for a missing value.
- The heading cell names ADR-018 item 1's instants and says "no budget". The retired word "acknowledged" is not used.
- The cell counts agree: the heading, the separator and both rows have 11 cells each.
- The line count is unchanged. Four table lines are replaced by four, and the other replacements stay within their lines. §7's estimate of 51 still holds.

**4. Item 7.**
- The whole-line stop cannot be checked as worded (N1). In Amendment 4, the env line (item 2) and the MACHINE_QUIET and MACHINE_HOLD lines (item 5) sit in fenced blocks whose lines begin with three spaces. A value taken from the evidence file never equals a whole line of the form.
- The affinity stop can be checked. "read inside the hold" picks out exactly one sentence of Amendment 4 item 5, which gives one number in two notations, 65535 and FFFF. The script must compare numbers in the file's notation. This is a note, not a finding.
- I6 and I7 are complete for what items 5 and 6 add:
  - I6 covers an overturn of the reading in ruling item 3;
  - I7 covers a change to ADR-018, its note, or `docs/08`'s budget line;
  - a null or a short array stops step 4, which falls under I2;
  - a wrong quiescent figure is caught by §8 item 1 and the first falsification bullet. I5's words cover only the artifact's own p50 and p95.
  - The block's withdrawal sentence does not yet match I6 as amended (N4 item 2).
- Item 7's reading of §8 item 1 is agreed. §8 item 1 counts whole lines and figures, so it does not reach the typed fragment `others=none`. That fragment is checked by Amendment 1 item 3's stop and Amendment 2 item 5's stop.

**5. Posture.**
- (a) docs/09's capability grants, local sockets, predicate admission and telemetry: changes nothing.
- (b) ADR-019 and ADR-020's ticket minting, `TAG_START` handling and origin admission: changes nothing.
- (c) What the page may call, the app's commands and `capabilities/`: changes nothing.

## Findings

**N1. Documentation. Words only. Must be fixed before the fill. To the advisor; it is in item 7.**
- The whole-line stop cannot succeed as worded, because Amendment 4's lines carry three leading spaces. Evidence: Amendment 4 items 2 and 5, and Amendment 1 item 7's first bullet.
- Old (byte-copied from Amendment 1 item 7, verbatim): `are each found as a whole line in the slice-budgets form's Amendment 4,`
- New: `are each equal to a whole line of the slice-budgets form's Amendment 4 once that line's three leading spaces, the indent of its fenced block, are removed,`
- Clause check:
  - Each target line in Amendment 4 is inside a ```text fence indented by three spaces.
  - Values are taken without their line end (Amendment 2 item 4).
  - `{{HOLD_LINE}}` is masked as Amendment 4 masks it (§2 item 3).

**N2. Documentation. Words only. Must be fixed before the fill. To the advisor; it is in item 6's may-not New.**
- The section names the trace stamps for the pair but not for the quiescent figures. A reader cannot tell which stamp stands for `cancel_quiescent`.
  - Evidence: the block's pair sentence and item 6.
  - The code is in engine/src/trace.rs (`PRODUCER_FINISHED` and its instants table), engine/src/stream.rs (the stamp in `stream_inner`'s closure) and kernel/tests/slice_budgets.rs (`read_traced_cancel`).
- Old (byte-copied from Amendment 1 item 6, verbatim): `; the quiescent interval is reported in each row below,`
- New: `; the quiescent interval, from the trace's `CANCELLATION_REQUESTED` to its `PRODUCER_FINISHED`, which the producer stamps once its lease is resolved and its work is over, is reported in each row below,`
- Clause check:
  - `quiescent_ms` is `segment_ms(CANCELLATION_REQUESTED, PRODUCER_FINISHED)`.
  - The doc of `PRODUCER_FINISHED` says the producer's lease was resolved and its work is over (paraphrase).
  - The stamp is made on the producer thread, below the lease's fate.
- The new words stay on the same line.

**N3. Documentation. Words only. To the advisor, who takes or declines it before the fill; it is the advisor's sentence in item 5.**
- The sentence reads ADR-018 item 2 without that item's own gloss, which is the ground of the other reading. The words are true, but they understate what is being read.
- Old (byte-copied from Amendment 1 item 5, verbatim): `ADR-018 item 2 asks for the producer's clock; the advisor's ruling ADV-2026-12-05-25 reads that as the clock domain`
- New: `ADR-018 item 2 asks for the producer's clock, which it glosses as the thread that owns the operation; the advisor's ruling ADV-2026-12-05-25 reads that clause as the clock domain`
- Clause check: ADR-018 item 2 reads, verbatim, "**Measured on the producer's clock** — the thread that owns the operation — never across a clock domain."
- I do not choose between R1 and R2. This is not the human's wording.

**N4. Documentation. Words only. A §10 amendment, given whole below.**
- Item 1 must be fixed before the merge, and item 2 before the fill.
- Item 1: the record still says that the dropped cell is the only derived figure, which is no longer true after item 6. Evidence: §2 item 3's `{{MS_DROPPED}}` entry and the header's Revision 1.
- Item 2: the block's withdrawal sentence names two readings, but I6 as amended names three.

The text, whole:

### Amendment 3 — the architect's form gate, attempt 2, at 3117a173; before the fill: no section is appended and no outcome of this piece exists; the run of record's figures were seen before this form was drafted (§0 D1)

The architect's form gate report, attempt 2 (`state/consults/gates/2026-12-05-slice-budgets-verdict-section-form-gate-architect-attempt-2.md`), gives these words; the custodian applies them. Nothing above is edited, and no line of §2 item 2's block is added or removed.

1. (Class 3.) After Amendment 1 item 6, the derived figures are each case's dropped-records cell and its three quiescent figures, eight in all, each taken by the script as an entry of a per-trial array of the hash-checked artifact (ADV-2026-12-05-25 item 4). §2 item 3's sentence "It is the one exception to the byte copy that ADV-2026-12-05-20 item 4 asks for." and the header's Revision 1 words "§2 item 3 names the one derived figure." are read as naming these eight.
2. (Class 5, on a gate and on ADV-2026-12-05-25 item 5's I6.) §2 item 2's block, the first bullet of its last part. Old, found once:
   ```text
   both are the human's to overturn. If either is overturned, this section is withdrawn
   ```
   New:
   ```text
   both are the human's to overturn, as is ADV-2026-12-05-25's reading of ADR-018 item 2's clock clause, stated above the table. If any of the three is overturned, this section is withdrawn
   ```

Superseded index: §2 item 3's sentence on "the one exception", and the header's Revision 1 words "the one derived figure" (item 1); the block's sentence "If either is overturned" (item 2).

Notes on Amendment 3:
- Item 2's clause check: I6, as Amendment 1 item 7 gives it, names all three readings, and says ADV-2026-12-05-20 item 7's correction applies to each. The sentence on the two stamps is in the paragraph above the table.
- The amendment's number is the custodian's to set, after the advisor's answer on N1 to N3.

## Files read
- `governance/forms/kernel/SLICE-BUDGETS-VERDICT-SECTION-PREREGISTRATION.md`, whole.
- The ADV-2026-12-05-25 ruling file, whole.
- `state/consults/gates/2026-12-05-slice-budgets-verdict-section-form-gate-architect.md`, whole.
- `docs/adr/ADR-018-what-cancellation-acknowledged-means.md`, whole.
- `governance/forms/kernel/SLICE-BUDGETS-CANCEL-CELLS-ON-TRACE-PAIR-PREREGISTRATION.md`: §5's prediction list and its consequences, and Amendment 4 whole. The other headings were found by search.
- `engine/src/cancel.rs`: `cancel`, `cancel_for_drop`, `cancel_inner` up to the interrupt.
- `engine/src/trace.rs`: `Event`, `Trace`, `new`, `push`, `events`, `first`, `segment_ms`, `spans`, `to_jsonl`, `mark`, `mark_cold`, `start`, and the constants from `CANCELLATION_REQUESTED` to `PRODUCER_FINISHED`.
- `engine/src/stream.rs`: the stamp sites, the `fn` list and the callers, by search; the `PRODUCER_FINISHED` stamp and its comment.
- `kernel/tests/slice_budgets.rs`: `pct`, `sorted`, the JSON helpers, the `TracedCancel` block through `summary` and `json_opt_f64s`, both cancellation loops, and the artifact's format arguments.
- Named in the brief and not read: nothing.
- Not read, by the limits: the evidence folder, PLAN.yaml, ADV-2026-12-05-24 and `kernel/RESULTS.md`. The reading of ADV-24 item 2 (c) rests on attempt 1, which read it whole.

REPORT PATH: state/consults/gates/2026-12-05-slice-budgets-verdict-section-form-gate-architect-attempt-2.md

No call was refused.
