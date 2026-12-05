# kernel: the `docs/08` cancellation verdict on the slice-budgets run of record, both cases, recorded as a new dated section of `kernel/RESULTS.md`; full form, both gates; no run and no code change

*File: `governance/forms/kernel/SLICE-BUDGETS-VERDICT-SECTION-PREREGISTRATION.md`. PLAN node `slice-budgets-verdict-section`, lane `kernel-protocol`.*
*Drafted by lead-data (claude-opus-5-5) on the custodian's brief. It was drafted by reading only, in a detached checkout at main 81e75924f56ef1c7df5a3a1daa647a4d86f59947. The advisor reads the draft before it is committed and before any gate (ADV-2026-12-05-20 item 3). The custodian then commits it as its own commit on main, before any change to `kernel/RESULTS.md`, and sets the node's `gate` to this path.*
*Append-only once committed. Self-references are by section, amendment and item, never by line. An amendment made after any outcome has been seen says so in its first line.*
*Revision 1, before the commit, by ADV-2026-12-05-24 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-24-the-verdict-section-form-committed-with-five-changes-and-one-addition-op1-op2-as-drafted-op5-one-derived-figure.md`), which read the draft whole. Item 2 (a): the contract sentence of §2's block, so that the slice-budgets form's Amendments 4 and 5 read as written after the run. Items 2 (b) and (c): the word "alone" taken out of the block twice. Item 2 (d): "on the producer's clock" replaced by "in one process"; the architect's form gate says whether ADR-018 item 2's clause on the clock is met by that. Item 2 (e): the dropped-records cell is the largest per-trial count, derived by the script and named as derived in §2 item 3. Item 3: §6's script checks and the runs the pull request triggers. Item 6: the custodian's facts, as §0 D6. Each Old of item 2 was found once and replaced by its New by script. The block's sentence that the run's figures were copied by script is unchanged; §2 item 3 names the one derived figure. Lead-data's draft is filed at `state/drafts/2026-12-05-slice-budgets-verdict-section-form-lead-data-draft.md`.*

**Authority.** These advisor's rulings were made under the human's delegation of 2026-11-13 and are not the human's words:
- ADV-2026-12-05-20 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-20-the-slice-budgets-verdict-a-piece-of-its-own-a-new-results-section-full-form-both-gates-no-run-no-code.md`), items 3 to 7, sets the piece and what its section holds.
- ADV-2026-12-05-22 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-22-the-owners-index-piece-waits-for-the-four-held-branches-that-change-the-kernel-readme-no-form-no-worker.md`), item 3, covers the owed index line. Its item 5 puts this piece first in the order.
- ADV-2026-12-05-12 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-12-the-slice-budgets-run-at-a-not-void-under-i8-the-run-of-record-the-affinity-named-as-it-fell-each-build-gate-reads-i8.md`) covers the run of record and its affinity as it fell.
- ADV-2026-12-05-24 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-24-the-verdict-section-form-committed-with-five-changes-and-one-addition-op1-op2-as-drafted-op5-one-derived-figure.md`) reads the draft and orders Revision 1. Its item 5 sets two gate rounds: on the form, then at the head.

**Kind, grade and class.** This is kind (c) of the human's order of 2026-11-23, a measurement, at grade S3 (ADV-2026-12-05-20 item 3). It takes the full form and both gates, because it states a budget verdict under ADR-018. That puts it in §21a's cancellation-guarantee category (`governance/AUTONOMY.md` §21a), and ADV-2026-12-05-20 item 3 says the same. No five-line form is committed. The piece makes no run and changes no code.

**Reuse index.** No code is written, so no implementation is planned. If the custodian's rule asks for a reuse line on a records piece, the custodian carries it here.

## §0. Disclosure

- **D1. The figures have been seen.** Before drafting, the drafter read the run of record's artifact, its log, the hold, environment and affinity files, and the slice-budgets form's Amendments 4 to 6. ADV-2026-12-05-20 item 1 had already applied ADR-018 item 3 to those figures. So the verdict written in §2 is not a prediction. It is a rule applied to figures that are already recorded, and §5 registers no prediction.
- **D2. What was read** (the full list is at the end of the report the custodian files with this draft):
  - the three rulings named under Authority;
  - in the slice-budgets form: its header, §1, §5 to §9, and Amendments 4, 5 and 6;
  - in `kernel/RESULTS.md`: the file's head, the three dated notes of 2026-12-05, the head of the sixth section and its C1 row, and the head of the ninth (last) top-level section;
  - in `docs/08_Testing.md`: the Performance budgets part;
  - in ADR-018: items 3 to 6, the acceptance clarification and the Consequences;
  - the template's full form and its Round 25 additions;
  - `.claude/agents/architect.md`;
  - §21a to §21c of `governance/AUTONOMY.md`;
  - the two PLAN nodes;
  - five files of the evidence folder.
- **D3. Not read:**
  - the rest of `kernel/RESULTS.md`, its tail among it (see §2 item 4's precondition);
  - `kernel/tests/slice_budgets.rs` and its percentile function;
  - the slice-budgets form's other sections;
  - its gate reports;
  - the human's order of 2026-11-23;
  - the evidence folder's two subfolders;
  - any branch.
- **D4. Branch facts.** The drafter ran no command and holds no branch map. ADV-2026-12-05-20 item 5 makes the piece depend on that fact, so the custodian states it (§5 I4).
- **D5. Fixture and drive.** This piece measures nothing, and the run of record did not use the 5 GB hero-slice fixture. By the slice-budgets form's Amendment 4 item 2 and Amendment 6 item 3, the run's target, artifact and fixture were on drive D:.
- **D6. The custodian's facts** (ADV-2026-12-05-24 item 6), read by script at main `906ff4b51c410f8a1f472bf6016be96614fde7c6` before this form's commit. `kernel/RESULTS.md` ends in one LF, its last line is neither empty nor `---`, and the last of its top-level headings that name a section by its ordinal is the ninth section's (OP3). §2 item 4, step 2 checks this again at the branch's base. Of the 47 remote branches not merged into main, none changes `kernel/RESULTS.md`, by the three-dot diff from main and by the branch's own commits (OP4, §5 I4). The custodian states this again before the cut (§2 item 6).

## §1. May and may not claim

- **The question.** Under `docs/08`'s cancellation budget, scored as ADR-018 defines it, what is the verdict for each of the two cases of the slice-budgets run of record? The answer is taken from figures already recorded in that form's Amendment 4 and in the artifact it hashes.
- **May claim:**
  1. each case's verdict under ADR-018 item 3, from its p50 and p95, with its max reported;
  2. the figures of §2's two rows, as filled by script from their mapped sources;
  3. that the slice-budgets form's P4 was not held before the first batch, as its Amendment 4 item 6 records.
- **May not claim** (ADV-2026-12-05-20 item 4's list, item by item; paraphrase):
  1. any comparison with an earlier section of `kernel/RESULTS.md`, or with the six rows that the dated notes of 2026-12-05 cover;
  2. anything about an operation other than the viewport stream through the data plane on this harness's fixture;
  3. any figure for macOS or Linux;
  4. that the machine is a reference hardware profile;
  5. any figure at the session pin's affinity (0xFF in the ruling's words), at which the run was not made;
  6. a budget for the quiescent interval, or for the client-to-adapter interval.
- **Also not claimed** (the drafter's additions, for the gates):
  - a verdict on any other `docs/08` row, or on any other cancellable operation;
  - that `docs/08`'s CI enforcement now operates;
  - ADR-018 item 6's sentence for either case;
  - a verdict from the max alone;
  - any new measurement;
  - any change to how the earlier cancellation rows read, which stays as their dated notes give it.
- **Posture, listed so that the gates can read it.** The three posture sentences are each gate's own, not this form's. Untouched:
  - every existing line of `kernel/RESULTS.md`;
  - `kernel/README.md`;
  - `docs/08_Testing.md`, ADR-018 and every ADR;
  - `KNOWN-LIMITATIONS.md`;
  - the slice-budgets form;
  - `engine/**`, `kernel/src/**`, `kernel/tests/**` and `protocol/**`;
  - every dependency, `Cargo.toml`, `Cargo.lock`, build flag and workflow;
  - the wire and every SKP message.

  No operation is added, and no ADR-006 class changes.
- **Seams:** none. **Operator-visible text:** none changes.

## §2. The change, declared before it is applied

1. **Where.** One new dated section is appended after the last byte of `kernel/RESULTS.md` at the branch's base on main.
   - No line above it changes.
   - `docs/08` and ADR-018 are not edited, and nor is any other file.
2. **The section, whole.**
   - The appended bytes are one LF, which gives an empty line, followed by the block below. Each line of the block ends in LF, and the section ends in one LF.
   - Counting that first empty line, the section is 51 lines.
   - Every `{{NAME}}` is filled by the custodian's script (item 4) from the source item 3 names.
   - Names that are not figures are typed: ruling ids, item, section and amendment numbers, the ordinal "Tenth", and the notes' own date label.

```markdown
---

# Tenth section — {{RUN_DATE}} — the slice-budgets run of record: `docs/08`'s cancellation budget on ADR-018's pair, a verdict for both cases

**Contract:** `governance/forms/kernel/SLICE-BUDGETS-CANCEL-CELLS-ON-TRACE-PAIR-PREREGISTRATION.md`, committed before the harness change and before the run. Its Amendments 4 and 5, written after the run, record it. The run of record was made at that form's commit A, `{{COMMIT_A}}`. **This section's form:** `governance/forms/kernel/SLICE-BUDGETS-VERDICT-SECTION-PREREGISTRATION.md`, committed before this section was written; this section applies ADR-018's rule to figures already recorded and decides nothing else. **The verdict matter:** the advisor's ruling ADV-2026-12-05-20 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-20-the-slice-budgets-verdict-a-piece-of-its-own-a-new-results-section-full-form-both-gates-no-run-no-code.md`), made under the human's delegation of 2026-11-13 and not the human's words. **Nothing above this line is edited.**

**Evidence, outside the tree.** The run's log, {{LOG_BYTES}} bytes, sha256 `{{LOG_SHA256}}`, and its artifact `slice-budgets.json`, {{ARTIFACT_BYTES}} bytes, sha256 `{{ARTIFACT_SHA256}}`, as that form's Amendment 4 item 2 gives them. Neither file is in this repository: both are kept outside it, in the local evidence folder the same item names, and are cited here as evidence of what the run printed and wrote, not as Authority. The run's figures, lines and strings below were copied by script from those copies, after each copy's sha256 was found equal to Amendment 4's; the commit id, the sizes, the hashes and the run's times are Amendment 4's. The per-trial samples behind each p50 and p95 are the artifact's `cancellation.mid_stream.pair_samples_ms` and `cancellation.before_first_batch.pair_samples_ms`.

## What this section may not claim, stated before any figure

- No comparison, ratio or difference between a figure here and any figure of an earlier section of this file, the rows the dated notes of 2026-12-05 cover among them. Those were other trees and other sessions, and those rows measured another interval; ADR-018's Consequences rule out rescoring existing measurements.
- Nothing for an operation other than the viewport stream, cancelled through the data plane, on the fixture the harness writes at each run from its declared spec (the artifact's `dataset_class`).
- No figure for macOS or Linux.
- Not that this machine is a reference hardware profile. `docs/08` asks for fixed reference hardware profiles and names none, and this section names none.
- No figure at the session pin's affinity that the slice-budgets form's §6 names: the run was not made at it (ADV-2026-12-05-12 item 4).
- No budget and no verdict for the quiescent interval, `cancel_requested` to `cancel_quiescent`, or for the client-to-adapter interval. `docs/08`'s budget line reports `cancel_quiescent` with no budget, and the client-to-adapter interval is not ADR-018's pair; both are recorded, with no budget, in that form's Amendment 4.

## Scope

- **Run:** one run of record, the custodian's own call, at commit A from a clean tree, from {{RUN_START}} to {{RUN_END}} (`date -u`, Amendment 4 item 2). No other timed run was made, and none is reported here.
- **Hardware:** {{HARDWARE_PROFILE}} (the artifact's `hardware_profile`).
- **Hold:** the custodian's exclusive hold, taken after the machine script's quiet check. The quiet check's line: `{{QUIET_LINE}}`. The hold's line, process ids masked: `{{HOLD_LINE}}`.
- **Cores:** all the machine's logical cores, as the hold's line gives them; the affinity read inside the hold, just before the command, was {{AFFINITY_IN_HOLD}} (Amendment 4 item 5). The affinity is named as it fell, by ADV-2026-12-05-12 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-12-the-slice-budgets-run-at-a-not-void-under-i8-the-run-of-record-the-affinity-named-as-it-fell-each-build-gate-reads-i8.md`), which rules that the run is not void under that form's I8 and is the run of record.
- **Build:** the release build, `debug_assertions` off as the artifact's `build_profile` records it, with one environment override of the release profile, `{{ENV_OVERRIDE}}` (that form's §6; Amendment 4 item 2).
- **Operation:** the viewport stream through the data plane, both ends in one release process, cancelled in two cases: mid-stream, and before the first batch with no credit granted.
- **Budget:** the artifact's `cancellation.budget`, `{{BUDGET_LINE}}`. As `docs/08`'s budget line states, p50 and p95 carry the verdict and the max is always reported.

## The verdict for each case, under ADR-018 item 3

In both rows the pair is ADR-018's: `cancel_requested`, the trace's `CANCELLATION_REQUESTED`, stamped inside `CancelToken::cancel` when the adapter cancels the source, to `cancel_observed`, the trace's `PRODUCER_CANCELLED`, stamped by the producer. Both are offsets from one engine trace's single `Instant` origin, in one process, one trace per trial. p50 and p95 are taken over each case's sorted samples as the artifact's `cancellation.percentile_method` states.

| Case | Pair | n | p50 | p95 | max | Trials whose pair is not derivable | Trace dropped records, max over trials | Batches after cancel, max over trials | Verdict under ADR-018 item 3 |
|---|---|---|---|---|---|---|---|---|---|
| Mid-stream | `cancel_requested` → `cancel_observed` | {{MS_N}} | {{MS_P50}} ms | {{MS_P95}} ms | {{MS_MAX}} ms | {{MS_UNDERIVABLE}} | {{MS_DROPPED}} | {{MS_BATCHES_AFTER}} | **met** |
| Before the first batch, no credit granted | `cancel_requested` → `cancel_observed` | {{BF_N}} | {{BF_P50}} ms | {{BF_P95}} ms | {{BF_MAX}} ms | {{BF_UNDERIVABLE}} | {{BF_DROPPED}} | {{BF_BATCHES_AFTER}} | **met** |

Each verdict is ADR-018 item 3 applied to its row. p50 and p95 carry it, and in each row both are below the budget. The max is reported; in each row it is below the budget too, so no excursion arises, no class-(b) attribution is needed, and item 6's sentence is not used. Each case was scored: in every trial its pair was derivable and its trace dropped no record. This verdict is on ADR-018's pair, for these two cases of this one run; it says nothing of the rows the dated notes of 2026-12-05 cover, whose verdicts were taken on another interval.

## The slice-budgets form's prediction P4, not held before the first batch

P4, as that form's §5 registered it, verbatim, byte-copied by script from that form:

> {{P4_TEXT}}

Mid-stream, P4 held. Before the first batch it was not held: that case's p95, in its row above, is not below the bound P4 names. That form's Amendment 4 item 6 records the miss, and its §5 says such a miss is recorded and changes no budget, sample count, percentile rule or verdict rule. P4 is a prediction of that form, not the budget: the budget is `docs/08`'s, scored as ADR-018 defines it, and P4's miss changes neither verdict above.

## What this verdict rests on

- One run, on the machine above, in the custodian's exclusive hold after the quiet check, whose line reads `others=none`. ADV-2026-12-05-20 item 2 reads it as a run a section of this file may take a verdict from, and does not rule this machine the project's reference profile. That reading is the advisor's, under the delegation, and rests on ADV-2026-12-05-12; both are the human's to overturn. If either is overturned, this section is withdrawn by an appended correction, and no line of it is edited (ADV-2026-12-05-20 item 7).
- `docs/08`'s note of 2026-08-06 records that its budgets do not yet run in CI. This section is not a CI result and does not change that.
```

3. **The placeholder map.** The evidence folder is the one the slice-budgets form's Amendment 4 item 2 names. Every JSON value is located by its path, but what is written is the value's source text as it stands in the file:
   - a number as its own token, so a trailing zero is kept and no number is re-serialised;
   - a string without its enclosing quotes;
   - an array as its text from `[` to `]`.

   Log and hold lines are the whole line without its line end. The leading words in the list below are byte-copied, verbatim.
   - `{{RUN_DATE}}`: the first ten characters of `{{RUN_START}}`'s value.
   - `{{COMMIT_A}}`: the slice-budgets form, Amendment 4 item 1, the 40-hex id in the code span after the words "Commit A:".
   - `{{LOG_BYTES}}`, `{{LOG_SHA256}}`: Amendment 4 item 2, the sentence that begins "The log:", the size and the sha256 given there. Each is checked equal to the size and sha256 of `r-01-run.log` in the evidence folder.
   - `{{ARTIFACT_BYTES}}`, `{{ARTIFACT_SHA256}}`: the same sentence, the size and the sha256 given for the artifact. Each is checked equal to the size and sha256 of `slice-budgets.json` in the evidence folder.
   - `{{RUN_START}}`, `{{RUN_END}}`: Amendment 4 item 2, the two timestamps after "with a clean tree, from" and after "to", in that order.
   - `{{HARDWARE_PROFILE}}`: `slice-budgets.json`, `$.hardware_profile`. It is cross-checked against the text after "hardware: " on the `r-01-run.log` line that begins `hardware:`.
   - `{{QUIET_LINE}}`: `r-01-hold.txt`, the line that begins `MACHINE_QUIET`.
   - `{{HOLD_LINE}}`: `r-01-hold.txt`, the line that begins `MACHINE_HOLD`. Each `bash.exe:` followed by digits is replaced by `bash.exe:<pid>`, as Amendment 4 item 5 masks it.
   - `{{AFFINITY_IN_HOLD}}`: `r-01-affinity.txt`, its one line.
   - `{{ENV_OVERRIDE}}`: `r-01-env.txt`, the line that begins `CARGO_PROFILE_RELEASE_DEBUG=`.
   - `{{BUDGET_LINE}}`: `slice-budgets.json`, `$.cancellation.budget`.
   - Mid-stream:
     - `{{MS_N}}`: `r-01-run.log`, the line whose leading words are `cancel mid-stream   pair` (three spaces before "pair"), the digits after `(n=` up to the comma.
     - `{{MS_P50}}`: `$.cancellation.mid_stream.pair_p50_ms`. It is cross-checked against the token after `pair p50 ` on the same log line.
     - `{{MS_P95}}`: `$.cancellation.mid_stream.pair_p95_ms`, cross-checked against the token after `p95 ` on that line.
     - `{{MS_MAX}}`: `$.cancellation.mid_stream.pair_max_ms`, cross-checked against the token after `max ` on that line.
     - `{{MS_UNDERIVABLE}}`: `$.cancellation.mid_stream.pair_underivable_trials`.
     - `{{MS_DROPPED}}`: the largest entry of `$.cancellation.mid_stream.trace_dropped_records`, written as that entry's own token. It is derived by the script, not copied, and the reviewer recomputes it (ADV-2026-12-05-24 item 2 (e)). It is the one exception to the byte copy that ADV-2026-12-05-20 item 4 asks for.
     - `{{MS_BATCHES_AFTER}}`: `$.cancellation.mid_stream.batches_generated_after_cancel_max`. It is cross-checked against the token after `max batches after cancel ` on the same log line.
   - Before the first batch: `{{BF_N}}`, `{{BF_P50}}`, `{{BF_P95}}`, `{{BF_MAX}}`, `{{BF_UNDERIVABLE}}`, `{{BF_DROPPED}}` and `{{BF_BATCHES_AFTER}}` are read in the same way, and `{{BF_DROPPED}}` is derived as `{{MS_DROPPED}}` is.
     - The JSON values come from the same keys under `$.cancellation.before_first_batch`.
     - The log line is the one whose leading words are `cancel before first pair`.
   - `{{P4_TEXT}}`: `governance/forms/kernel/SLICE-BUDGETS-CANCEL-CELLS-ON-TRACE-PAIR-PREREGISTRATION.md` at the branch's base, §5. It is the list item indented by two spaces whose text after `- ` begins with the bold label for P4. The value is its bytes after `- ` up to the line end.
   - **The samples for the reviewer's recomputation:** `$.cancellation.mid_stream.pair_samples_ms` and `$.cancellation.before_first_batch.pair_samples_ms`, with the method in `$.cancellation.percentile_method`. Amendment 4 item 4 holds the same fields.
4. **The fill.** The custodian writes a fill script fresh for this piece. Its path, and the commit it is committed at, go in the pull request's body. The script:
   1. stops unless both evidence copies' size and sha256 equal Amendment 4 item 2's;
   2. stops unless the base's `kernel/RESULTS.md` meets three conditions: it ends in one LF; its last line is neither empty nor `---`; and its last heading line of the form "# <Ordinal> section — " is the ninth section's;
   3. fills each placeholder from item 3, then stops if any `{{` or `}}` remains;
   4. stops unless the filled rows meet what the section's sentences state: each case's not-derivable count and every per-trial dropped count is nil, each case's `batches_after_cancel` array has the filled max as its largest entry, and p50, p95 and max in each row are each below the figure that `{{BUDGET_LINE}}` names;
   5. appends the bytes, as UTF-8 with LF line ends;
   6. prints the appended bytes' size and sha256.

   A stop goes to the advisor (§5).
5. **The owner's index.** This piece's owner's-index line is owed and waits, by ADV-2026-12-05-22 item 3, and joins the node `slice-budgets-owners-index`. The pull request does not change `kernel/README.md`.
6. **Where and in what order** (ADV-2026-12-05-22 item 5 puts this piece first):
   1. The advisor reads this draft.
   2. The custodian commits this form on main.
   3. The form gates run (§9).
   4. The custodian states the branch map (I4). It then cuts `cut/slice-budgets-verdict-section` from main, runs item 4's script, and makes one commit that changes only `kernel/RESULTS.md`.
   5. The custodian pushes in a call of its own and opens a draft pull request. Its body names the form, the script, the appended bytes' sha256, the branch-map fact and the owed index line, and it asks for a merge commit.
   6. Both gates run at the head.
   7. The advisor's merge check runs.
   8. After the merge, the custodian adds the closing records as a class 1 amendment, references only. The node's record says that the index line is owed, not done (ADV-2026-12-05-22 item 3).

## §3. Fixtures

None. No fixture is written, read or run.

## §4. Tests and their mutation

There is no test and no mutation, because no code changes. In their place, the gates check the following:
- the appended bytes against §2 item 2's block, with each placeholder filled from its item 3 source, byte for byte;
- from the diff `origin/main...HEAD`, that only `kernel/RESULTS.md` changes, by insertions only, after its base's last byte, and that no line above the section changed;
- each filled value against its place in the slice-budgets form's Amendment 4 (items 1 to 5), and against the evidence copy whose sha256 equals Amendment 4's;
- the reviewer's recomputation of each case's p50 and p95, from item 3's sample arrays, by the nearest-rank rule that the harness's percentile function at commit A applies (read at A). It also checks that n equals each array's length, that each max equals the largest sample, and that each per-trial dropped array is all nil;
- `{{P4_TEXT}}` against the slice-budgets form's §5, byte for byte;
- each verdict word against ADR-018 item 3 and its acceptance clarification, applied to the filled row.

## §5. Predictions, declared unchanged, invalidators, falsification

- **Predictions:** none. The verdict follows from ADR-018 item 3 applied to the recorded figures (§0 D1).
- **Declared unchanged:** every existing byte of `kernel/RESULTS.md`, and every other file in the tree. §1's posture lists them.
- **Invalidators.** Each one stops the work, and the stop goes to the advisor.
  - **I1:** an evidence copy's size or sha256 differs from Amendment 4's.
  - **I2:** a stop of the fill script under §2 item 4, steps 3 and 4.
  - **I3:** the base precondition of §2 item 4, step 2, fails.
  - **I4:** the custodian's branch map names an unmerged branch that changes `kernel/RESULTS.md` (ADV-2026-12-05-20 item 5).
  - **I5:** the reviewer's recomputation differs from the artifact's p50 or p95, or a filled value differs from Amendment 4.
  - **I6:** before the merge, the human overturns ADV-2026-12-05-20 item 2 or ADV-2026-12-05-12. After the merge, ADV-2026-12-05-20 item 7's appended correction applies.
- **Falsification:**
  - a value in the section that differs from its mapped source;
  - a recomputed percentile that differs from the artifact's;
  - a verdict word that does not follow from ADR-018 item 3 applied to its row.

## §6. Instruments and runs

- **No run.** No build, harness run, timed run or test run is made, and the harness is not run again.
- **Instruments:**
  - The custodian's fill script (§2 item 4). Its path and commit are named in the pull request's body.
  - The reviewer's recomputation (§4), from the evidence copy of the artifact.
  - The sha256 and byte size of each evidence copy, read by the custodian before the fill and by the reviewer.
- **Checks:** the checks that the pull request triggers are read at the head. Whether a hold is asked for the script is the machine rule's to say, not this form's.
- **Script checks at the head, on this machine** (ADV-2026-12-05-24 item 3). The custodian runs `scripts/verify-cites.mjs`, `scripts/verify-quotes.mjs` and `scripts/verify-test-claims.mjs` at the head, each in a shared hold, and logs each one's bound and exit code. The bound is 900 seconds for `verify-quotes` and 600 seconds for each of the others. A run that reaches its bound, or exits other than 0, is a stop: nothing is pushed until the advisor has it.
- **The runs the pull request triggers** (the custodian's fact, from the triggers in `.github/workflows/` at main `906ff4b51c410f8a1f472bf6016be96614fde7c6`; ADV-2026-12-05-24 item 3). A change to `kernel/RESULTS.md` alone matches `kernel/**` in the pull-request paths of `product-ci-rust.yml` and of `product-ci-shell.yml`, whose `tauri-build` job calls `tauri-build.yml`. `dco.yml`, `exposure-scan.yml` and `ported-notices.yml` run on every pull request. It matches no pull-request path of `governance-ci.yml`, `rust-fmt.yml`, `product-ci-viewer.yml` or the two `adr-003-spike-ci` workflows. `pages.yml` runs only on a push to main, and `release-artifacts.yml` only on a tag or by hand. `governance-ci.yml` is the only workflow that names the three script checks above, so the pull request runs none of them in CI.

## §7. Declared values and ceilings

- **Constants:** none.
- **Size budget:** at most 60 added lines and no deleted line, over one file (`kernel/RESULTS.md`).
  - Counting: `git diff --numstat <merge-base>...<head> -- . ':!governance/forms/kernel/SLICE-BUDGETS-VERDICT-SECTION-PREREGISTRATION.md' ':!governance/PLAN.yaml' ':!governance/CUSTODIAN-QUEUE.*' ':!site/**' ':!state/**'`, at a named commit, with the merge base read as `git merge-base origin/main <head>`.
  - An overrun is class 8, and this line is never edited to match.
- **Estimate:** 51 added lines, 0 deleted.
- **§21c:** its bounds count code and tests, and they decide whether a piece takes full gating. This piece takes full gating anyway, by §21a and ADV-2026-12-05-20 item 3, so §21c's limits decide nothing here (paraphrase).

## §8. Block-on-sight

1. Any figure, hash, count, time, hardware string, hold line or quiet-check line in the section that was typed rather than filled by §2 item 4's script, or that differs from its §2 item 3 source.
2. Any line of `kernel/RESULTS.md` above the section changed, or any appended byte that is not §2 item 2's block as filled.
3. Any claim from §1's may-not list, in the section, the pull request body or any record.
4. A change in the pull request to any file other than `kernel/RESULTS.md`. That includes `docs/08_Testing.md`, ADR-018 or any ADR, `kernel/README.md`, `KNOWN-LIMITATIONS.md`, the slice-budgets form, code and tests.
5. A verdict word not given by ADR-018 item 3 applied to its row. That covers a verdict from the max alone, ADR-018 item 6's sentence used, and a verdict on a case with a not-derivable trial.
6. A quote marked verbatim (`{{P4_TEXT}}`) that differs from its source.
7. A figure filled from an evidence copy whose sha256 differs from Amendment 4's.
8. A run of the harness, timed or not, made for this piece.
9. Record form:
   - a line cite;
   - a bare self-line;
   - a hash reference at a branch commit;
   - a pin read as current;
   - quotation marks around text that is not byte-identical to its named source;
   - a post-result amendment whose first line does not say so;
   - a correction round without its superseded index.
10. A merge while I4 holds, or a squash or rebase merge.

## §9. Gates

- **Architect,** on the form at its commit on main before the fill, and again on the pull request at its head:
  - §1 and the block against ADR-018 items 1 to 3 and 6, the acceptance clarification and the Consequences;
  - the block against `docs/08`'s budget line and its paragraph of 2026-08-06;
  - the may-not list against ADV-2026-12-05-20 item 4;
  - the readings that are the advisor's (ADV-2026-12-05-20 item 2, ADV-2026-12-05-12), stated as the advisor's and not as the human's;
  - `{{P4_TEXT}}`'s source against §5;
  - the owed index line against ADV-2026-12-05-22 item 3;
  - docs/01's rule of no numbers, no claim;
  - the posture, with the gate's three sentences;
  - §8, item by item.
- **Reviewer,** on the form, and then on the pull request at its head:
  - the diff `origin/main...HEAD`;
  - the appended bytes against §2 item 2 as filled;
  - each value against its source and against Amendment 4;
  - the evidence copies' sizes and sha256s;
  - the fill script's text and its printed output;
  - the recomputation of §4;
  - §7 recounted;
  - the checks at the head.
- **Suites, green before either gate at the head:** the checks the pull request triggers.
- **Operator:** none.
- **The merge check** (ADV-2026-12-05-20 item 6, paraphrase). The advisor reads:
  - the section's bytes against this form;
  - each figure against the slice-budgets form's Amendment 4;
  - that no line above the section changed;
  - both gates' reports, whole;
  - the posture's three sentences.

## §10. Amendments (opens empty, append-only; classes 1 to 9; each correction round ends with a superseded index)

*The custodian, by ADV-2026-12-05-25 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-25-the-verdict-form-amendments-1-and-2-the-clock-read-as-the-clock-domain-the-quiescent-interval-in-each-row-a-narrow-architect-re-read.md`), the advisor's ruling under the delegation of 2026-11-13, before any fill and before any outcome of this piece. Amendment 1 is the architect's form-gate amendment (`state/consults/gates/2026-12-05-slice-budgets-verdict-section-form-gate-architect.md`, gate-log row 1016), byte-copied from its report, with its item 1's New replaced by the ruling's item 2 and its items 5 to 7 byte-copied from the ruling's item 5; the last bullet of its superseded index is the custodian's. Amendment 2 is the reviewer's (`state/consults/gates/2026-12-05-slice-budgets-verdict-section-form-gate-reviewer.md`, gate-log row 1017), whole, numbered 2, with one line of the custodian's under its heading (the ruling's item 6). By the ruling's item 1, F1's words do not land under AUTONOMY §31 (d) without the architect's narrow second read (its item 9); no fill is made before that read closes the form gate.*

### Amendment 1 — the architect's form gate, attempt 1, at aeede095; before the fill: no section is appended and no outcome of this piece exists; the run of record's figures were seen before this form was drafted (§0 D1)

The architect's form gate report (`state/consults/gates/2026-12-05-slice-budgets-verdict-section-form-gate-architect.md`) gives these words; the custodian applies them. Nothing above is edited, and no line of §2 item 2's block is added or removed.

1. (Class 5, on a gate: it narrows what the section claims.) §2 item 2's block, the Evidence paragraph. Old, found once:
   ```text
   The run's figures, lines and strings below were copied by script from those copies, after each copy's sha256 was found equal to Amendment 4's; the commit id, the sizes, the hashes and the run's times are Amendment 4's.
   ```
   New:
   ```text
   The run's figures and strings below were copied by script from those copies, after each copy's sha256 was found equal to Amendment 4's; each case's dropped-records cell and its three quiescent figures are entries of that case's per-trial arrays, taken by the script. The quiet check's line, the hold's line, the affinity and the environment override were copied by script from the hold, affinity and environment files in the same folder. Amendment 4 gives no sha256 for those three files; the script found each of the four equal to what Amendment 4's items 2 and 5 hold. The commit id, the sizes, the hashes and the run's times are Amendment 4's.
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

Superseded index:
- §2 item 2's copy sentence (item 1), and the header's Revision 1 words that the sentence is unchanged, as they apply after this amendment;
- in §2 item 3, "the same sentence", "the token after `max `", "the token after `max batches after cancel `" and "the bold label for P4" (item 2);
- §6's three script paths (item 4).
- added by the custodian, by ADV-2026-12-05-25 item 5: the sentence on the two stamps as Revision 1 left it (item 5); the table's four lines as Revision 1 left them, and the last clause of the block's may-not list (item 6); and §5 I6 as first written (item 7).

### Amendment 2 — the reviewer's form gate, attempt 1, at aeede095; before the fill; the run's figures had been seen before this form was drafted (§0 D1); no figure, verdict, prediction, invalidator or bound changes

*The custodian, by ADV-2026-12-05-25 item 6: where Amendments 1 and 2 speak of one place (the three script paths, the first `max `, the label of P4, the stop on `others=none`), they say the same, and the fill script follows Amendment 1's words.*


1. §6: the three script checks are `scripts/plan/verify-cites.mjs`, `scripts/plan/verify-quotes.mjs` and `scripts/plan/verify-test-claims.mjs`; the paths without `plan/` do not exist at this form's commit. The holds, bounds, logging and stop are unchanged. In the next bullet, "the three script checks above" means these paths, and `pages.yml` also runs by hand (`workflow_dispatch`); a pull request triggers neither it nor `release-artifacts.yml`.
2. Revision 1 also added the Authority list's fourth bullet, ADV-2026-12-05-24.
3. §2 item 3: on each pair line of the log, `max ` occurs twice; the cross-check token for `{{MS_MAX}}` and `{{BF_MAX}}` is the one after the first. The bold label for `{{P4_TEXT}}` is `**P4.**`.
4. §2 item 3: a line end is LF or CR LF (`r-01-hold.txt` and `r-01-affinity.txt` use CR LF), and every log, hold, env and affinity value is taken without it. §2 item 4 step 3 also stops if a filled value holds a CR.
5. §2 item 4 step 4 and §4: "nil" means the number 0. Step 4 also stops unless `{{QUIET_LINE}}` holds `others=none`, the words the block's last part states.

Superseded index: §6's three script paths (item 1); §6's words "`pages.yml` runs only on a push to main" (item 1); §2 item 3's locator "the token after `max `" for the two max cells (item 3); "nil" in §2 item 4 step 4 and §4 (item 5).

*The custodian, by ADV-2026-12-05-27 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-27-the-verdict-form-n1-to-n3-as-amendment-3-n4-whole-as-amendment-4-no-further-read.md`), the advisor's ruling under the delegation of 2026-11-13, before any fill and before any outcome of this piece. Amendment 3 is the custodian's frame for N1, N2 and N3 of the architect's narrow second read (`state/consults/gates/2026-12-05-slice-budgets-verdict-section-form-gate-architect-attempt-2.md`, gate-log row 1018), each Old and New byte-copied by script from that report (the ruling's item 4). Amendment 4 is that report's N4 amendment, whole, its heading's number set to 4 by the custodian (the ruling's item 5). Both land under AUTONOMY §31 (d), with no further read (the ruling's item 6).*

### Amendment 3 — the architect's narrow second read, attempt 2, at 3117a173, its N1 to N3; before the fill: no section is appended and no outcome of this piece exists; the run of record's figures were seen before this form was drafted (§0 D1)

The architect's form gate report, attempt 2 (`state/consults/gates/2026-12-05-slice-budgets-verdict-section-form-gate-architect-attempt-2.md`), gives these words, and ADV-2026-12-05-27 items 1 to 3 take each one; the custodian applies them. Nothing above is edited, and no line of §2 item 2's block is added or removed.

1. (Class 5, on a gate and on ADV-2026-12-05-27 item 1: N1.) Amendment 1 item 7, its first bullet, the stop on the three unhashed lines. Old, found once:
   ```text
   are each found as a whole line in the slice-budgets form's Amendment 4,
   ```
   New:
   ```text
   are each equal to a whole line of the slice-budgets form's Amendment 4 once that line's three leading spaces, the indent of its fenced block, are removed,
   ```
2. (Class 5, on a gate and on ADV-2026-12-05-27 item 2: N2.) Amendment 1 item 6, its may-not New. Old, found once:
   ```text
   ; the quiescent interval is reported in each row below,
   ```
   New:
   ```text
   ; the quiescent interval, from the trace's `CANCELLATION_REQUESTED` to its `PRODUCER_FINISHED`, which the producer stamps once its lease is resolved and its work is over, is reported in each row below,
   ```
3. (Class 5, on a gate and on ADV-2026-12-05-27 item 3: N3.) Amendment 1 item 5, the sentence on ADR-018 item 2 that ADV-2026-12-05-25 item 5 gave. Old, found once:
   ```text
   ADR-018 item 2 asks for the producer's clock; the advisor's ruling ADV-2026-12-05-25 reads that as the clock domain
   ```
   New:
   ```text
   ADR-018 item 2 asks for the producer's clock, which it glosses as the thread that owns the operation; the advisor's ruling ADV-2026-12-05-25 reads that clause as the clock domain
   ```

Superseded index: Amendment 1 item 7's words on a whole line of the slice-budgets form's Amendment 4 (item 1); Amendment 1 item 6's may-not words on the quiescent interval, as that item gave them (item 2); Amendment 1 item 5's sentence on ADR-018 item 2, as ADV-2026-12-05-25 worded it (item 3).

### Amendment 4 — the architect's form gate, attempt 2, at 3117a173; before the fill: no section is appended and no outcome of this piece exists; the run of record's figures were seen before this form was drafted (§0 D1)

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
