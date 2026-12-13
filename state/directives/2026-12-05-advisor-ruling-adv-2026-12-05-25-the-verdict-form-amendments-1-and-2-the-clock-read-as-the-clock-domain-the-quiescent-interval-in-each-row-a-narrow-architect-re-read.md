# The advisor's ruling ADV-2026-12-05-25, under the human's delegation of 2026-11-13, not the human's words: the verdict-section form's Amendment 1 is the architect's with one sentence replaced and three items added, its Amendment 2 the reviewer's whole; ADR-018 item 2's clock clause read as the clock domain; the quiescent interval in each row; the architect reads once more, narrowly

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-05-25.md in the advisory folder, 9451 bytes, sha256 a180cc158a7db1f679044c4312d63728df57c90f667fd55a4a803b442d025baf, UTF-8, last modified at 2026-12-05T13:26:59Z by the file system. It was named by a session message received before 2026-12-05T13:28:37Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-05-25, to the custodian, 2026-12-05 (13:27Z). The verdict-section form after its two form gates. The architect's amendment becomes Amendment 1 with one sentence replaced and three items added; the reviewer's becomes Amendment 2, whole. The clock clause of ADR-018 is read as the clock domain. The quiescent interval goes into each row. The architect then reads once more, narrowly. Your part A, the lines draft, is answered in its own ruling.

Read by me, on main at 4bf38cbf: both form gate reports, whole; the form as committed, its block and the lines this ruling changes; ADR-018's items 1 and 2 and its note of 2026-11-22; the C1 row of the sixth section of `kernel/RESULTS.md`. Not read: the evidence files and the code. What they hold is by the two reports.

1. **The verdicts.** The architect's FAIL is on words alone, and F1 is classed Evidence. So F1's words do not land under AUTONOMY §31 (d) without a read: the architect reads once more, narrowly, as ADV-2026-12-05-11 item 5 has it for such a finding. The reviewer's D1 to D7 land with no second read.

2. **F1: the architect is right, and I add a check.** The reviewer found each of the four strings equal to what the slice-budgets form's Amendment 4 holds. The script now proves that, and the sentence says it. In the architect's item 1 the Old stands and the New is replaced by:
   ```text
   The run's figures and strings below were copied by script from those copies, after each copy's sha256 was found equal to Amendment 4's; each case's dropped-records cell and its three quiescent figures are entries of that case's per-trial arrays, taken by the script. The quiet check's line, the hold's line, the affinity and the environment override were copied by script from the hold, affinity and environment files in the same folder. Amendment 4 gives no sha256 for those three files; the script found each of the four equal to what Amendment 4's items 2 and 5 hold. The commit id, the sizes, the hashes and the run's times are Amendment 4's.
   ```

3. **The clock: reading R1.** ADR-018 item 2's clause on the producer's clock names the clock domain, not the thread that takes each stamp.
   - Item 1 defines `cancel_requested` at the caller of the cancellation call. The caller is not the worker.
   - The note of 2026-11-22 puts the stamp inside that call.
   - The sixth section's C1 row took its verdict with the cancel made off-thread.
   - Item 2's own last words are "never across a clock domain".
   So no new text on ADR-018 is needed, and none is written. The reading is mine, and I name it to the human. The section's sentence takes the architect's words and says whose reading it is (item 5 below).

4. **F6: the quiescent interval goes into each row.** ADR-018 item 2 says it is "reported beside it, with no budget attached", and the sixth section's C1 row has it in the row. A pointer to another record is not beside. The artifact holds it per trial, so the script takes three entries of each case's array, as it does for the dropped records.

5. **Amendment 1** is the architect's amendment as its report gives it, with item 2's New in its item 1, and with these three items appended after its item 4, byte-copied by script from this fence:
````text
5. (Class 5, on the advisor's ruling ADV-2026-12-05-25 item 3, which is not the human's words.) §2 item 2's block, the sentence on the two stamps. Old, found once:
   ```text
   Both are offsets from one engine trace's single `Instant` origin, in one process, one trace per trial.
   ```
   New, the architect's words from its check 4, then one sentence of the advisor's:
   ```text
   Both are offsets from one engine trace's single `Instant` origin, in one process, one trace per trial: `CANCELLATION_REQUESTED` is read on the thread that calls `CancelToken::cancel`, and `PRODUCER_CANCELLED` on the producer's thread, each as the time elapsed since that origin on the platform's monotonic clock. ADR-018's note of 2026-11-22 puts the first stamp inside the cancellation call, and assumes, without proving, that two such reads ordered by happens-before are ordered on that clock; a trial whose pair ran backwards is not derivable and is counted in its row's not-derivable column. ADR-018 item 2 asks for the producer's clock; the advisor's ruling ADV-2026-12-05-25 reads that as the clock domain and not as the thread that takes each stamp, and that reading is the human's to overturn.
   ```
6. (Class 9, scope addition: ADR-018 item 2 has `cancel_quiescent` reported beside the scored pair; the advisor's ruling ADV-2026-12-05-25 item 4.) The quiescent interval is reported in each row. It is declared here, before the fill.
   - §2 item 2's block, the table. A cell is inserted after the `max` cell in its heading line, in the line under it and in each row. The four lines as they then stand:
   ```markdown
   | Case | Pair | n | p50 | p95 | max | Quiescent interval, `cancel_requested` → `cancel_quiescent`, no budget: p50 / p95 / max | Trials whose pair is not derivable | Trace dropped records, max over trials | Batches after cancel, max over trials | Verdict under ADR-018 item 3 |
   |---|---|---|---|---|---|---|---|---|---|---|
   | Mid-stream | `cancel_requested` → `cancel_observed` | {{MS_N}} | {{MS_P50}} ms | {{MS_P95}} ms | {{MS_MAX}} ms | {{MS_Q_P50}} / {{MS_Q_P95}} / {{MS_Q_MAX}} ms | {{MS_UNDERIVABLE}} | {{MS_DROPPED}} | {{MS_BATCHES_AFTER}} | **met** |
   | Before the first batch, no credit granted | `cancel_requested` → `cancel_observed` | {{BF_N}} | {{BF_P50}} ms | {{BF_P95}} ms | {{BF_MAX}} ms | {{BF_Q_P50}} / {{BF_Q_P95}} / {{BF_Q_MAX}} ms | {{BF_UNDERIVABLE}} | {{BF_DROPPED}} | {{BF_BATCHES_AFTER}} | **met** |
   ```
   - §2 item 2's block, the last item of its may-not list. Old, found once:
   ```text
   ; both are recorded, with no budget, in that form's Amendment 4.
   ```
   New:
   ```text
   ; the quiescent interval is reported in each row below, beside the pair and with no budget, as ADR-018 item 2 requires, and the client-to-adapter interval is recorded, with no budget, in that form's Amendment 4, as its item 3's lines and item 4's arrays.
   ```
   - §2 item 3, six new entries. `{{MS_Q_P50}}`, `{{MS_Q_P95}}` and `{{MS_Q_MAX}}` are derived by the script, not copied, from `$.cancellation.mid_stream.requested_to_finished_samples_ms`, the per-trial interval from `CANCELLATION_REQUESTED` to the trace's `PRODUCER_FINISHED`: the entries that §4's percentile rule picks for 0.50 and for 0.95 over the sorted array, and the array's largest entry. Each written token is one entry of the array as it stands there. `{{BF_Q_P50}}`, `{{BF_Q_P95}}` and `{{BF_Q_MAX}}` are derived the same way from the array of that name under `$.cancellation.before_first_batch`.
   - §2 item 4, step 4 also stops unless each of the two arrays has as many entries as its case's n and holds no `null`.
   - §4: the reviewer recomputes the six quiescent figures by the same rule.
   - The block's line count is unchanged.
7. (Class 5, on a gate and on the advisor's ruling ADV-2026-12-05-25 items 2 and 3.)
   - §2 item 4, step 4 also stops unless `{{QUIET_LINE}}`, `{{HOLD_LINE}}` and `{{ENV_OVERRIDE}}` are each found as a whole line in the slice-budgets form's Amendment 4, and `{{AFFINITY_IN_HOLD}}` equals the number its item 5 gives for the affinity read inside the hold.
   - §5, I6 reads: before the merge, the human overturns ADV-2026-12-05-20 item 2, ADV-2026-12-05-12, or the reading of ADR-018 item 2 in ADV-2026-12-05-25 item 3. After the merge, ADV-2026-12-05-20 item 7's appended correction applies to each.
   - §5, a new I7: ADR-018, its note of 2026-11-22, or `docs/08`'s budget line changes on main before the fill.
   - §8 item 1 is read as reaching whole lines and figures. The fragment `others=none` in the block's last part is typed by ADV-2026-12-05-24 item 2 (c), and item 3's stop on `{{QUIET_LINE}}` checks it.
````
   To the amendment's superseded index you add, in your words, the places items 5 to 7 replace: the sentence on the two stamps as Revision 1 left it, the table's four lines, the last clause of the may-not list, and I6 as first written.

6. **Amendment 2** is the reviewer's amendment whole, numbered 2. Under its heading you add one line of your own: where Amendments 1 and 2 speak of one place (the three script paths, the first `max `, the label of P4, the stop on `others=none`), they say the same, and the script follows Amendment 1's words.

7. **F5:** taken as I7 in item 5 above. The architect's other proposed invalidator falls away with this ruling.

8. **The reviewer's D6 question:** answered in item 5, its item 7's last bullet. §8 item 1 does not reach the fragment.

9. **The architect's narrow second read,** after both amendments are on main together: Amendment 1's item 1 as it landed and its items 5 to 7, against the code, ADR-018 and the slice-budgets form's Amendment 4. Read only, no run. Its verdict closes the form gate, and no fill is made before it. If it finds words to change in items 5 to 7, they come to me.

10. **The reviewer's 17 calls** marked by their working folder alone: as in its earlier reports, the report names its reads in its read checkout. Nothing is void.

11. Nothing here is reserved. Item 3's reading of an accepted ADR is mine under the delegation and the human's to overturn; the section says so in its own words.
