*The architect's form gate for the PLAN node `slice-budgets-verdict-section`, attempt 1, at main `aeede09551c24f18ad39c2eb0e0ed027d30d703d` (node:slice-budgets-verdict-section@form-gate-architect), read only in the detached read checkout D:/wt/read-1205o, on the form as committed with its Revision 1 by ADV-2026-12-05-24 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-24-the-verdict-section-form-committed-with-five-changes-and-one-addition-op1-op2-as-drafted-op5-one-derived-figure.md`), the advisor's ruling under the delegation of 2026-11-13. Its dispatch noted at 2026-12-05T12:59:49Z (the hold note). Filed by the custodian from the agent's final message, received at or before 2026-12-05T13:09:44Z (date -u, the hold note), with the harness's two-space indent removed; the agent wrote no file. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-05T12:59:40.310Z to 2026-12-05T13:07:36.121Z, 72 on claude-opus-5-5; Read 58, Grep 40, Glob 4 only; no call naming the custodian's live checkout. The amendment text in this report is not applied: the two form gates give differing words for the same places of the form, and by ADV-2026-11-27-10 item 2 both go to the advisor before any amendment is committed.*

---

VERDICT: FAIL — main @ aeede09551c24f18ad39c2eb0e0ed027d30d703d (the form `governance/forms/kernel/SLICE-BUDGETS-VERDICT-SECTION-PREREGISTRATION.md` as committed). There is one blocking Evidence finding, and it is words only. The block's copy sentence says four strings were hash-checked, but they come from files that have no sha256. Replacement words are given below. They are not the human's wording, so under §31 they go in as a §10 amendment with no re-gate. Two points go to the advisor: the clock clause, and the quiescent interval reported beside the pair. Everything else is met or is a must-fix Documentation item.

## Checks

**1. Class: met.** The work is kind (c), grade S3, with the full form and both gates. That matches ADV-2026-12-05-20 item 3. AUTONOMY §21a's cancellation-guarantee category (ADR-018) puts it under full gating on its own, so §21c decides nothing here, as §7 says. ADV-2026-11-16-06 item 2 (a) also puts cancellation under full gating. That ruling was made "for the week" from 2026-11-16, and whether it is still in force cannot be said from the read list; §21a is enough either way. There is no five-line form (round 25 (e)). The full form has every part from the header to §10. §7 names class 8 for an overrun and says its line is never edited.

**2. The rulings.**
- **ADV-2026-12-05-20:**
  - Item 3: met. A new appended section; no line above it changes; `docs/08` and ADR-018 are not edited; the form writes the section whole; the draft went to the advisor before the commit.
  - Item 4: met, except for the provenance sentence (F1). The contract names the form, its Amendments 4 and 5, commit A and both sha256s, and says the files are outside the tree. The may-not list comes before any measured figure and has all six items. Both rows name both instants, n, p50, p95, max, the trials not derivable, the dropped records, batches after cancel and the verdict. Scope has every element, ADV-12 is named, and no core count is typed. P4 is in its own words. The reviewer's recomputation is in §4.
  - Item 5: met (D6, I4, §2 item 6). Its last sentence and its order are replaced by ADV-22, which the form follows.
  - Item 6: met (§9's merge check).
  - Item 7: met (the block's "What this verdict rests on", and I6).
- **ADV-2026-12-05-22:**
  - Item 3: met. §2 item 5 is one line that names the ruling, and §2 item 6 step 8 records the line as owed, not done. Whether the node id `slice-budgets-owners-index` is the node of item 2 cannot be said, because PLAN.yaml was not in the read list.
  - Item 5: met.
- **ADV-2026-12-05-24:**
  - Item 1: met (the header's Revision 1).
  - Item 2: each New is present byte for byte and each Old is absent from the block.
    - (a) The contract sentence: met.
    - (b) The Hold bullet: met.
    - (c) "whose line reads `others=none`": met, and true of the MACHINE_QUIET line in the slice-budgets form's Amendment 4 item 5.
    - (d) "in one process": met as words; see check 4.
    - (e) The heading cell: met. §2 item 3 names `{{MS_DROPPED}}` and `{{BF_DROPPED}}` as derived, not copied, and recomputed by the reviewer. The nil check stays in step 4.
  - Item 3: met as to content. The three script paths are wrong (F4).
  - Items 4 and 5: met.
  - Item 6: met (D6). The heading facts in D6 agree with the file at this commit: the last ordinal heading is "# Ninth section — 2026-08-13 — …", the last line is the 2026-09-19 correction paragraph, and the file ends in a single LF.

**3. ADR-018 against the block.**
- The pair is ADR-018's pair. `CANCELLATION_REQUESTED` is stamped inside `CancelToken::cancel` (`engine/src/cancel.rs`, `cancel_inner`, before the publish). That is the note of 2026-11-22's reading of item 1. `PRODUCER_CANCELLED` is stamped on the producer thread when it reads the flag (`engine/src/stream.rs`, `produce`/`classify`). That is item 1's `cancel_observed`.
- Both verdict words follow from item 3. p50 and p95 carry the verdict, and step 4 stops unless both are under the budget. The max is reported, and step 4 also stops unless it is under the budget. So no excursion arises, and the acceptance clarification is not engaged.
  - As a cross-check I recomputed from the arrays as Amendment 4 item 4 copies them (not from the evidence copy), using `pct` (rank = ceil(p·n)):
    - mid-stream: p50 0.003, p95 0.080, max 0.182;
    - before the first batch: p50 4.147, p95 6.082, max 6.239.
  - These agree with Amendment 4.
- Item 6's sentence is not used. It is excluded in §1 and §8 item 5.
- Nothing rescores an earlier measurement. The block's first may-not item and the verdict paragraph's last sentence say so.
- The section quotes no derived bound, so item 4's path classification is not engaged.

**4. ADV-2026-12-05-24 item 2 (d): the clock.**
- ADR-018 item 2, verbatim: "**Measured on the producer's clock** — the thread that owns the operation — never across a clock domain." `docs/08`'s budget line repeats "on the producer's clock".
- What the code does:
  - `Trace::new` takes one `Instant::now()` as the origin.
  - `Trace::push` stores `origin.elapsed()`, read on whichever thread calls `trace::mark`.
  - `CANCELLATION_REQUESTED` is read on the thread that calls `CancelToken::cancel`; by the harness's comment at `kernel/tests/slice_budgets.rs`, that is the adapter. `PRODUCER_CANCELLED` is read on the producer thread (`produce`).
  - `Trace::segment_ms` refuses a pair that runs backwards, so such a trial is counted as not derivable.
- **"Never across a clock domain": met.** Both stamps are reads of one monotonic `Instant` clock against one origin, in one process.
- **"On the producer's clock — the thread that owns the operation": depends on the reading.**
  - Reading R1: the clause names the clock domain. Then it is met.
  - Reading R2: the clause names the producer thread as where both stamps are taken. Then it is not met.
  - Under R2, no operation cancelled through `CancelToken` could meet it, because ADR-018's own note of 2026-11-22 puts the stamp inside the cancel call. That note also assumes, and says it does not prove, that two reads ordered by happens-before are ordered on the monotonic clock.
- Which reading governs is the advisor's to say. If the answer needs new text on ADR-018, that is an ADR amendment and a red line, so it is the human's.
- **The section should say more**, because "in one process" states neither the threads nor the assumption. Words for the advisor:
  - Old: `Both are offsets from one engine trace's single `Instant` origin, in one process, one trace per trial.`
  - New: `Both are offsets from one engine trace's single `Instant` origin, in one process, one trace per trial: `CANCELLATION_REQUESTED` is read on the thread that calls `CancelToken::cancel`, and `PRODUCER_CANCELLED` on the producer's thread, each as the time elapsed since that origin on the platform's monotonic clock. ADR-018's note of 2026-11-22 puts the first stamp inside the cancellation call, and assumes, without proving, that two such reads ordered by happens-before are ordered on that clock; a trial whose pair ran backwards is not derivable and is counted in its row's not-derivable column.`
  - Clause check against the code:
    - The first read is on the caller's thread: `cancel_inner` calls `trace::mark` → `mark_cold` → `push` → `origin.elapsed()`.
    - The second read is on the producer thread: `produce`'s body runs there, as its comment says.
    - "Monotonic": `std::time::Instant`.
    - "Assumed, not proven": the note's own words.
    - A backwards pair is not derivable: `segment_ms` returns `None`, so `TracedCancel::scored` is `None`, so `case_scores` counts the trial.
  - The new words stay on one line, so the line count is unchanged.

**5. docs/08 and the advisor's readings.**
- The block matches `docs/08`'s budget line: p50 and p95 carry the verdict, and the max is always reported. It also matches the note of 2026-08-06: the block says the section is not a CI result, and claims no reference profile.
- §1's may-not list and the block's list each match ADV-2026-12-05-20 item 4's six items.
- No line claims a reference hardware profile.
- ADV-2026-12-05-20 item 2 and ADV-2026-12-05-12 are stated as the advisor's and the human's to overturn (the Authority block, and the block's "What this verdict rests on").
- Not met, and needing a ruling (F6): ADR-018 item 2 and `docs/08` say `cancel_quiescent` is "reported beside it", and item 2 makes that mandatory. The section reports it only as "recorded … in that form's Amendment 4".

**6. P4.**
- `{{P4_TEXT}}`'s source is §5's `**P4.**` item. Amendment 4 item 6 records it held mid-stream and not held before the first batch, and §5's "P4 false otherwise: recorded" plus "No budget, sample count, percentile rule or verdict rule changes" back the block's sentences.
- The miss is kept apart from the verdict, in the P4 paragraph's last sentence.
- The locator is ambiguous: two more two-space items in §5 begin with `**P4` (the "P4 false" cases). See F3.

**7. The placeholder map and the fill.**
- Every source is a single place, with these exceptions (F3):
  - "the same sentence" for the artifact: the artifact's size and hash are in the next sentence of the bullet, not the same one.
  - "the token after `max `": `max ` occurs twice on the log line.
  - "the token after `max batches after cancel `": the token includes the `)`.
  - P4's label, as in check 6.
- Step 4's stops do not cover every asserted fact (F2). Uncovered:
  - "Mid-stream, P4 held" and "not below the bound P4 names";
  - `others=none`;
  - "all the machine's logical cores" (`cores=all`);
  - "release build, `debug_assertions` off";
  - the budget figure is not given as an exact token to extract.
- The copy sentence (F1):
  - As to the one derived figure, it stays true in bytes: the written token is one entry of the array, unaltered. The section itself never says the cell is a selection, though.
  - It is not true of `{{QUIET_LINE}}`, `{{HOLD_LINE}}`, `{{AFFINITY_IN_HOLD}}` and `{{ENV_OVERRIDE}}`. These are read from `r-01-hold.txt`, `r-01-affinity.txt` and `r-01-env.txt`, for which Amendment 4 gives no sha256, and step 1 checks only the log and the artifact.

**8. docs/01, no numbers, no claim: met.** The block types no figure. Every figure is a placeholder. The typed words are ids, ordinals, a date label, and the advisor-ordered `others=none` fragment. No claim goes beyond the recorded figures, apart from F1's provenance clause.

**9. §1 and §4 to §8.**
- The claims are within the records: Amendment 4 items 1 to 6 and Amendment 5 items 1 and 2.
- The invalidators are incomplete (F5). Nothing stops the fill if:
  - the advisor's answer to item 2 (d), or to F6, takes the section's words away; or
  - ADR-018, its note of 2026-11-22, or `docs/08`'s budget line changes on main before the fill.
- The line budget is credible. The block is 50 lines plus the leading empty line, so 51 against a cap of 60, and no proposed words add a line.
- §8 is enforceable item by item, from the diff, the records and the merge's parents. §8 item 1, read as whole lines, does not reach the typed `others=none` fragment; F2's stop covers it.
- §6 agrees with ADV-24 item 3: a shared hold for each check, bounds of 900 and 600 seconds, the exit code logged, and a stop on a bound or a non-zero exit. That fits THE MACHINE (2026-10-06 item 2) and the hard timeout in §37. Leaving the fill script's hold to the machine rule is correct.

**10. Scope: met.** Only `kernel/RESULTS.md` changes, by append. The index line waits under ADV-22 item 3. No operation and no ADR-006 class changes. Nothing on the ADR-004 data plane or wire changes, and the instrument figures go only into a results file (ADR-004 Amendment 4).

**11. Posture.**
- (a) docs/09's capability grants, local sockets, predicate admission and telemetry: the change, as the form declares it, changes nothing.
- (b) ADR-019 and ADR-020's ticket minting, `TAG_START` handling and origin admission: changes nothing.
- (c) What the page may call, the app's commands and the files under `capabilities/`: changes nothing.

## Findings

- **F1, Evidence, blocking. Must be fixed before the fill. Words only.**
  - What is wrong: §2 item 2's Evidence paragraph says the run's "lines and strings" were copied from copies whose sha256 matched Amendment 4's. Four strings come from files with no sha256 (§2 item 3; §2 item 4 step 1). Lead-data wrote the sentence and ADV-24 kept it unchanged; it is not the human's wording, so §31 applies.
  - Each clause of the New in item 1 below, checked:
    - (i) The figures and strings from the log and the artifact are hash-gated: step 1.
    - (ii) The dropped cell is the largest entry, taken by the script: item 3.
    - (iii) The four strings come from the hold, affinity and environment files, and Amendment 4 item 2 gives sha256s only for the log and the artifact.
    - (iv) The commit, sizes, hashes and times come from Amendment 4 items 1 and 2.
- **F2, Documentation. Must be fixed before the fill.** Step 4's stops omit facts the block asserts. The stops to add are in item 3 below.
- **F3, Documentation. Must be fixed before the fill. Words only.** The four locators are ambiguous (check 7). Fixes are in item 2 below.
- **F4, Documentation. Must be fixed before the checks at the head. Words only.** §6 names `scripts/verify-*.mjs`. The files are under `scripts/plan/`. Fix in item 4 below.
- **F5, Documentation. Goes to the advisor.** The invalidators are incomplete (check 9). Proposed:
  - I7: the advisor's answer to item 2 (d) or to F6 changes the block's words.
  - I8: ADR-018, its note of 2026-11-22, or `docs/08`'s budget line changes on main before the fill.
- **F6, Architecture. Needs a ruling; not blocking under the proportional gates.**
  - ADR-018 item 2 requires `cancel_quiescent` to be reported beside the scored pair, and the section points to Amendment 4 without naming where it is. I do not choose between two readings: either a pointer in the same record is "beside", or it is not.
  - Words for the advisor, adding no figure:
    - Old: `; both are recorded, with no budget, in that form's Amendment 4.`
    - New: `; both are recorded, with no budget, in that form's Amendment 4: the quiescent interval, `CANCELLATION_REQUESTED` to the trace's `PRODUCER_FINISHED`, as each case's per-trial array `requested_to_finished_samples_ms` in its item 4, and the client-to-adapter interval as its item 3's lines and item 4's arrays.`
  - Clause check: Amendment 4 item 3 holds the client-to-adapter lines, and item 4 holds both kinds of array. `PRODUCER_FINISHED` is the quiescent instant in `engine/src/trace.rs`'s table and in the harness.
- **Check 4: to the advisor.** The clock reading, and the words given there.

**The §10 amendment for F1 to F4, whole:**

### Amendment 1 — the architect's form gate, attempt 1, at aeede095; before the fill: no section is appended and no outcome of this piece exists; the run of record's figures were seen before this form was drafted (§0 D1)

The architect's form gate report (`state/consults/gates/2026-12-05-slice-budgets-verdict-section-form-gate-architect.md`) gives these words; the custodian applies them. Nothing above is edited, and no line of §2 item 2's block is added or removed.

1. (Class 5, on a gate: it narrows what the section claims.) §2 item 2's block, the Evidence paragraph. Old, found once:
   ```text
   The run's figures, lines and strings below were copied by script from those copies, after each copy's sha256 was found equal to Amendment 4's; the commit id, the sizes, the hashes and the run's times are Amendment 4's.
   ```
   New:
   ```text
   The run's figures and strings below were copied by script from those copies, after each copy's sha256 was found equal to Amendment 4's; each case's dropped-records cell is the largest entry of that case's per-trial array, taken by the script. The quiet check's line, the hold's line, the affinity and the environment override were copied by script from the hold, affinity and environment files in the same folder, for which Amendment 4 gives no sha256. The commit id, the sizes, the hashes and the run's times are Amendment 4's.
   ```
2. (Class 3: where a source points.) §2 item 3 and §2 item 4, step 4:
   - `{{ARTIFACT_BYTES}}`, `{{ARTIFACT_SHA256}}`: "the same sentence" is read as the sentence after it in the same bullet, which begins "The artifact,".
   - `{{MS_MAX}}` and `{{BF_MAX}}`: the token after the first `max ` on the line.
   - `{{MS_BATCHES_AFTER}}` and `{{BF_BATCHES_AFTER}}`: the cross-check is against the digits after `max batches after cancel `, up to `)`.
   - `{{P4_TEXT}}`: the label is `**P4.**`, byte for byte. The script stops unless exactly one line of §5 at the branch's base begins with two spaces, `- ` and `**P4.**`.
   - Step 4's budget figure is the digits between `< ` and ` ms` in `{{BUDGET_LINE}}`. The script stops unless there is exactly one such span.
3. (Class 5, on a gate.) §2 item 4, step 4 also stops unless:
   - the mid-stream p95 is below the number between `its p95 is below ` and ` ms` in `{{P4_TEXT}}`, and the mid-stream max is below the number between `its max below ` and ` ms`;
   - the before-the-first-batch p95 is not below the first of those numbers;
   - `{{QUIET_LINE}}` contains `others=none` and `{{HOLD_LINE}}` contains `cores=all`;
   - `$.build_profile.profile` is `release` and `$.build_profile.debug_assertions` is `false`;
   - each case's n equals the length of its `pair_samples_ms` array.

   §5 I2 covers these stops.
4. (Class 3.) §6, "Script checks at the head": the paths are `scripts/plan/verify-cites.mjs`, `scripts/plan/verify-quotes.mjs` and `scripts/plan/verify-test-claims.mjs`. Each one's log names the tool's last-change commit at the head (round 15 (c)).

Superseded index:
- §2 item 2's copy sentence (item 1), and the header's Revision 1 words that the sentence is unchanged, as they apply after this amendment;
- in §2 item 3, "the same sentence", "the token after `max `", "the token after `max batches after cancel `" and "the bold label for P4" (item 2);
- §6's three script paths (item 4).

## Files read
- The form, whole.
- ADV-2026-12-05-24, -20 and -12, each whole. ADV-2026-12-05-22, whole; its items 3 and 5 were the ones used.
- `governance/AUTONOMY.md`: §21 to §21c, and §37.
- ADV-2026-11-16-06: its head and items 0 to 6.
- `docs/PREREGISTRATION-TEMPLATE.md`: the full form, the short form and the Round 25 additions.
- The slice-budgets form: the header and Revision 1 (to line 26, which leaves out its Authority and Class paragraphs), §5, §6, and Amendments 4, 5 and 6 whole. The section headings were found by search.
- `kernel/RESULTS.md`: the head; every top-level heading, by search; the sixth section's head and its C1 row; the three dated notes; the file's last 15 lines.
- `kernel/tests/slice_budgets.rs`: `pct`, `sorted`, the `TracedCancel` block, the cancellation trials, the artifact writer, and the printed lines.
- `engine/src/trace.rs`: lines 1 to 459.
- `engine/src/cancel.rs`: `cancel`, `cancel_for_drop` and `cancel_inner`.
- `engine/src/stream.rs`: `produce`'s opening lines, and the stamp sites, by search.
- `docs/README.md`: the index headings, by search.
- `docs/01_Principles.md`, whole.
- `docs/08_Testing.md`: the Performance budgets part, with the note of 2026-08-06.
- ADR-018, whole.
- ADR-004 and ADR-006: headings only, by search. Their content is not engaged, because nothing on the data plane and no operation changes.
- `state/directives/2026-10-06-machine-script-adopted.md`, whole.
- By Glob: the `scripts/plan/verify-*.mjs` paths.
- Not read: PLAN.yaml, which was not named; that is why the owner's-index node id is "cannot say". No evidence file and no other D:/wt folder were read.

REPORT PATH: state/consults/gates/2026-12-05-slice-budgets-verdict-section-form-gate-architect.md

No call was refused.
