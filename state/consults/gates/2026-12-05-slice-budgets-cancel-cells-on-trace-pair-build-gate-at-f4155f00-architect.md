*The architect's build gate for the PLAN node `slice-budgets-cancel-cells-on-trace-pair`, attempt 1, at the branch head `f4155f0027268f41276606d691bf7d07e3e773d6` (PR 393, a draft; node:slice-budgets-cancel-cells-on-trace-pair@build-gate-architect): read only, no run; the form and records read in a detached read checkout at main `261e9b529072bb8390db32c80e24837c10e43165`. Its dispatch noted at 2026-12-05T09:59:29Z (the hold note). Filed by the custodian from the agent's final message, received before 2026-12-05T10:08:01Z (date -u, the hold note), with the harness's two-space indent removed (17002 bytes, sha256 cec5a39f1b10831fd4b539855788482a248727586fa7e7dc727298156aec67a9); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-05T09:59:25.465Z to 2026-12-05T10:07:03.215Z, 97 on claude-opus-5-5, Read, Grep, Glob; no call naming the main checkout. Both build gates were briefed under ADV-2026-12-05-12 item 6.*

VERDICT: PASS WITH NOTES — cut/slice-budgets-cancel-cells-on-trace-pair @ f4155f0027268f41276606d691bf7d07e3e773d6 (A), read in D:/wt/sbc against its merge base read at main 261e9b52 in D:/wt/read-1205m. I do not hold the run void under I8. There are no Correctness, Evidence or Architecture findings. Three Documentation findings are words only and must be fixed before the merge request. Two points go to the advisor.

## Checks

**1. §0's facts, read against the merge base: hold.**
- F1: holds. The base harness has `measure_the_slice_against_docs_08`, `#[ignore]`, `refuse_debug`, and multi_thread with 4 workers. Each case scores `observed_at() - sent_at`. `CANCEL_TRIALS` is 30 and `RECV_DEADLINE` is 60 s. The verbatim span "REGRESSION - hard gates missed" is the base's `format!`. The base's `clock_note` and the module doc's fourth bullet call the two ends one clock, and the base's `"measured"` label says "producer-side".
- F2: holds. Both ADR-018 spans match its item 2 and its Consequences, and docs/08's cancellation line is as F2 states it.
- F3: holds. In `engine/src/trace.rs`, the API is `start`, `TraceGuard::trace`, `first`, `segment_ms` (`None` when an end is absent or the pair runs backwards) and `dropped`, with `TRACE_BUFFER_RECORDS` = 4096. `CancelToken::cancel` stamps `CANCELLATION_REQUESTED` before it publishes the flag (`cancel_inner`), and `EngineCancel::cancel` calls it. `PRODUCER_CANCELLED` is stamped at the named sites in `engine/src/stream.rs`. The `map_err(|_| EngineError::Cancelled)` arm stamps nothing. Every `trace::start` call under engine/src, kernel/src and protocol sits inside stream.rs's `#[cfg(test)] mod tests`, so no product code starts a trace.
- F4: consistent with `drive` in `protocol/data-plane/src/adapter_ws.rs` (`observe_cancel`, then `source_cancel.cancel()`). I did not re-read the drop comment.
- F5: holds. All six rows and their `**met**` cells are present, and the first section's scope cell says "Producer-side". Its tree-pin sentence is superseded by Amendment 1 item 4: the third section's Tree row names `15db779`.
- F8: the (0) block and the direction's items 2 and 3, with Fable's notes (a) and (c), read as F8 gives them.
- F9: docs/08's line is equal to its source. The first section's Hardware row names the i9-9980HK, 8 cores / 16 threads, 63.7 GiB and build 19045.
- F11: holds. `Cargo.toml` sets `debug = true` under `[profile.release]` and `debug = false` for `package."*"`. The artifact's build note names the override.

**2. ADR-018 against the code at the head, the artifact and N1 to N3: met.**
- Item 2's pair. `read_traced_cancel` reads `segment_ms(CANCELLATION_REQUESTED, PRODUCER_CANCELLED)` once `PRODUCER_FINISHED` is present. Both ends are offsets from one trace `Instant` origin, which is the clock ADR-018's Note of 2026-11-22 names for a `CancelToken` cancel.
- The quiescent figure is reported per trial with no budget (`requested_to_finished_samples_ms`).
- Item 3. p50 and p95 carry the gates (R8's push to `misses`, R10's `assert!`). The max is written (`pair_max_ms`) and printed. Per-trial samples are kept.
- The clarification under item 6. A p95 of 100 ms or more goes to `misses`, under REGRESSION, and fails R10.
- A case with no p95 is not scored, in all three places:
  - in the code, `TracedCancel::scored` is `None` when `dropped > 0` or the pair is `None`; `*_sum` is `None` when any trial is underivable; R8 sends `None` only to `not_scored`; R9 prints no pair p50 or p95 for it; R11 keeps NOT SCORED apart from REGRESSION; R12 fails the run by name last;
  - in the artifact, `"underivable_rule"` says the same;
  - in the notes, N1 to N3 speak only of the old rows, so they need no such rule.
- Item 1 and the reported figure (§1's note). My reading: it is admitted as a reported figure. It names its own two instants and carries no budget, and R1, R7 and R9 label it "not ADR-018's". It is never read by a gate.
- Consequences. N1 to N3 rescore nothing and difference nothing. Each says the rows give no verdict on the budget as ADR-018 scores it.
- Two artifact strings carried from the form need words in the PR body (D3).

**3. docs/08 and F9: met.**
- The run scores the cancellation line's pair, with p50 and p95, the max always reported, and the quiescent instant reported with no budget.
- The artifact's `hardware_profile` is the i9-9980HK, cores 8/16, 63.7 GiB, Windows 10 Pro 19045, which matches the first section's Hardware row.
- The Results claim no reference profile, and F9 leaves that question to the verdict matter. P9 "held" reads as string agreement only, which F9 already bounds.

**4. ADR-010 rule 6 for `TRACE_POLL`: met.** The six doc lines above `const TRACE_POLL` at the head are Amendment 3's New lines, by reading. The constant is declared at its site, with:
- its cadence: once a second;
- its ceiling: `RECV_DEADLINE`, already declared;
- the quantity it bounds: about a second per trial of idle time after the producer finishes, said to be unmeasured.

Each clause holds against `read_traced_cancel`, and against R4 and R5, which push their figures before `c.close` and the wait.

**5. docs/01, docs/02 and the caller rule: met.**
- The head changes `kernel/tests/slice_budgets.rs` and `kernel/RESULTS.md` only. That is from the worker's stat and Amendment 4 item 1; I ran no git.
- Every new item is private to the test.
- The seam is the engine's existing public trace API, which I read. The run of record is its end-to-end proof from the real shape.
- No product interface, option or accessor is added.

**6. ADR-006 and ADR-004: met.** No operation and no class is added. "zero-copy" occurs nowhere in the harness or the form, and not in N1 to N3 by reading.

**7. Amendment 4 against §1's may-not-claim list and §8 items 4 and 5: met.**
- No docs/08 row and no verdict (its items 7 and 8).
- No comparison with another section or session. P6's margins are within-trial differences in this run, and P9 compares a hardware string, not a figure.
- No performance claim beyond §1's may-claim items 1 to 3.
- Item 7 leaves P4's miss before the first batch (p95 6.082 ms against the 5 ms prediction) as recorded, which is what §5's "P4 false otherwise: recorded" says. It sends the verdict matter to the advisor (ADV-2026-12-05-07 item 6).
- Three record words need fixing (D1, D2).

**8. My own reading of I8 and of §8 item 9 (ADV-2026-12-05-12 item 6). I8: not void. §8 item 9: met.**

Reasons for I8, my own:
- (i) §6's affinity bullet was written, at ADV-2026-12-05-10 item 3's request, to state the affinity *the standing rule gives* ("names where the rule for it is written"). §6 says it adds nothing to the machine's rules. Its words "which (0) keeps" describe (0), and the description is false of the adopted script's exclusive hold. The hold's own line reads cores=all, affinity FFFF. Where the form misdescribes the rule it adopts, the adopted rule is what the form declared.
- (ii) I8 names the facts it reads: the hold's lines, "the affinity read back" and the environment. §6 defines the read-back as "before the call". That reading was 255, at 09:03:59Z. The hold's lines show the custodian's exclusive hold, and the environment file shows only `CARGO_PROFILE_RELEASE_DEBUG=false` among the build settings.
- (iii) Reading 2 voids every run §6 allows. Any further run at A in the adopted exclusive hold would again read FFFF. An invalidator that voids the declared procedure itself does not guard against a departure from it, which is what an invalidator is for.
- (iv) No claim in §1 or §5 rests on 0xFF. The artifact states a core count, 8/16, and no affinity. Amendment 4 item 5 names FFFF and states no figure for 0xFF.

What my reading does not cover: whether the figures at 0xFF would equal those at FFFF. That was not measured, and no record may say it was.

A disclosure: this role's form gate, attempt 1, recorded verbatim "The affinity is 0xFF, read back." and found §6 consistent with (0). It missed this contradiction.

§8 item 9:
- Not void under I4: at A; release (`debug_assertions` false, and `refuse_debug` would panic otherwise); no `Compiling` line, since the log is 22 lines and opens with a `Finished` line at 0.38 s; the executable name matches the worker's build at A. The clean-tree and rev-parse output is not among the run files I was given. It is the custodian's fact, corroborated by the no-rebuild line.
- Not void under I6: 99 s against a 30-minute bound.
- Not void under I8: as above.
- One timed run.

**9. §8, item by item.**
1. Met: two files changed (as in check 5).
2. Met. `CANCEL_TRIALS` 30, `pct`, nearest rank, 100 ms, and the after-cancel and resident `if`s and `assert!`s are unchanged against the base. Scored figures come from the pair only, with zero drops.
3. Met in code (check 2). It was not exercised, because both cases were scored (30 of 30 derivable each).
4. Met.
5. Met in the code, the notes and Amendment 4. I did not read the PR body, so I cannot say there.
6. Met by reading. The three notes are inserted after the last row of each table, before `---`, and equal N1 to N3 with the date 2026-12-05 and Amendment 1 item 4's sentence in N3. The byte comparison and the check that no existing line changed are the reviewer's.
7. Met.
8. Round 25, item 2:
   - §7: 339 changed lines against 450, and §7 is not edited;
   - no scope addition;
   - no record calls the `verify-mutation` run an observation;
   - Amendment 4 item 1 names the files at A in words, with no hash, as ADV-2026-12-05-11 item 2 asks. On the worker's filed report, see P-1.
9. Met (check 8).
10. Met.
    - The worker's build and script checks ran in shared holds at cores 0-7, by its report.
    - fmt ran outside a hold, as Amendment 2 item 3 allows.
    - The timed run was in the custodian's exclusive hold.
    - Each run was within its bound: the build took 11 m 32 s against 90 minutes; verify-quotes 378 s against 900 s; the other checks under 600 s.
11. Met except D1. No DECISIONS-PENDING line cite. Self-references go by section. The log and artifact hashes are of files that are not in the tree. The first line says post-result, and there is a superseded index.
12. Cannot say: I did not read the PR body's merge request.

Also cannot say: whether CI at the head (Governance, Product CI — Rust and Product CI — shell, §9's "Suites") is green. It was not given to this gate. The merge check reads it.

**10. Posture**, on the whole diff (a test file and three notes).
Posture (a): changes nothing — no capability grant, socket, admission, predicate path or telemetry; the trace runs only in an ignored test binary.
Posture (b): changes nothing — `connect`, the token and origin headers and `DataPlaneConfig` (`expected_origin: None`) are unchanged lines; no ticket, `TAG_START` or origin handling is touched.
Posture (c): changes nothing — no app command and no file under capabilities/ is touched.

## Findings

**D1 — Documentation. Record words only. Must be fixed before the merge request.** It goes in as one appended §10 row; its first line says post-result, and it is at most three sentences.
- Amendment 4 item 4 says its blocks are verbatim "each byte-copied by script from the artifact, unchanged, in the artifact's order of these four". Two things in it are not so:
  - the artifact holds `canary` (its line 16) before `cancellation` (its line 38), but the amendment sets `cancellation` first;
  - the amendment's `canary` block ends with a bare closing brace, where the artifact's closing line carries a trailing comma.
- Item 2's copied first log line omits the four leading spaces that the log's line has.

Proposed row, not the human's wording:

> Amendment 4 item 4 calls its four fields copied unchanged in the artifact's order, but it sets `cancellation` before `canary`, which the artifact holds the other way round, and it ends `canary`'s block without the comma that follows that object's closing brace in the artifact; item 2 copies the log's first line without its four leading spaces. The other bytes of those blocks are as the artifact and the log hold them, whose sha256s item 2 gives. The proof is the build-gate reviewer's byte comparison of each block with those two files.

Its second sentence stands only if the reviewer's byte comparison confirms it. I compared by reading.

**D2 — Documentation. Words only. Must be fixed before the merge request.**
- Amendment 4 item 6 marks P1 "held", but P1 also predicts Product CI — Rust's three entries, and the same item says that CI is read later.
- The closing records must carry P1's CI half by reference (the run ids at the head, and the ignored list naming `measure_the_slice_against_docs_08`), or mark P1 "held for the build and the run; CI read at" a named run.

**D3 — Documentation, ADR-018 item 1. Words only, in the PR body. Must be fixed before the merge request.** This is not a code change: changing the artifact strings after the run would void it under §2 item 4.
- The republished `cancel_to_terminal_*` figures do not name their two instants anywhere in the artifact.
- `"reported_no_budget"` says verbatim "the interval of kernel/RESULTS.md's earlier cancellation rows". Read alone, that covers rows F5 shows were measured on other intervals.

Proposed PR-body words, not the human's wording:

> The artifact's `cancel_to_terminal_p50_ms` and `cancel_to_terminal_p95_ms` span the client's `Instant` taken immediately before the CANCEL send to the client's return from reading the terminal frame; they are reported with no budget and are not an ADR-018 interval. The artifact's phrase "the interval of kernel/RESULTS.md's earlier cancellation rows" means the six rows the notes N1 to N3 name; the other earlier cancellation rows measured other intervals (the form's F5).

Clause check against the code:
- `sent_at = Instant::now()` is taken before `cancel(&mut c)`.
- `to_terminal = sent_at.elapsed()` is taken right after `drain(..., None)` returns. `drain` breaks after it stores `TAG_TERMINAL`.
- No `misses` push or `assert!` reads `*_to_terminal`.
- The quoted phrase is byte-equal to the artifact's string.
- N1, N2 and N3 each name two rows.

**P-1 — for the advisor (a ruling; not a finding of mine).**
- The filed worker report (`state/consults/2026-12-05-slice-budgets-cancel-cells-on-trace-pair-build-worker-report-at-f4155f00.md`) gives whole-file sha256s of both changed files at branch commit A.
- Does round 15 (e) reach a filed worker report, which is an agent's output and evidence? If it does, the cure is ADV-2026-12-05-11 item 2's: one class-3 row after a merge commit puts A on main.

**P-2 — for the advisor's verdict matter (ADV-2026-12-05-07), not a finding.** I do not hold that a docs/08 row or verdict follows from this gate. Two facts bear on that matter: F9's open question whether a shared machine is a fixed reference profile, and that the run had all 16 logical cores (FFFF).

## Files read
- D:/wt/sbc/kernel/tests/slice_budgets.rs, whole.
- D:/wt/sbc/kernel/RESULTS.md: the first section's Results table and N1; the second section's Results and N2; the third section's Results and N3.
- D:/wt/sbc/target/slice-evidence/slice-budgets.json, whole.
- D:/wt-data/sbc: r-01-run.log, r-01-env.txt, r-01-hold.txt and r-01-affinity.txt, each whole.
- In D:/wt/read-1205m:
  - governance/forms/kernel/SLICE-BUDGETS-CANCEL-CELLS-ON-TRACE-PAIR-PREREGISTRATION.md, whole;
  - state/directives: ADV-2026-12-05-10, -11 and -12, whole; -07 by search, for item 6 and the verdict lines; ADV-2026-11-29-06, whole; 2026-10-06-machine-script-adopted.md, whole;
  - governance/AUTONOMY.md: Part B items 1 and 2 (the (0) block) and §37 whole;
  - the three form-gate reports, whole;
  - the worker's report, whole;
  - docs/PREREGISTRATION-TEMPLATE.md: round 25 item 2 (d), one line;
  - kernel/tests/slice_budgets.rs at the base, by search and its cancellation artifact block;
  - engine/src/trace.rs, whole; engine/src/cancel.rs, `cancel` and the stamp in `cancel_inner`; engine/src/stream.rs, by search (stamp sites, the cfg(test) boundary); kernel/src/lib.rs, `EngineCancel::cancel`; protocol/data-plane/src/adapter_ws.rs, by search (`drive`'s cancel arms); kernel/tests/indexed_budgets.rs, by search; Cargo.toml, by search (profiles); kernel/RESULTS.md, by search (Hardware rows, `15db779`); a search for `trace::start` under engine/src, kernel/src and protocol;
  - docs/08_Testing.md, lines 1 to 30; docs/01_Principles.md, the principles and derived rules; docs/02_Architecture.md, headings and the ADR list; docs/09_Security_and_Privacy.md, whole; docs/adr/ADR-018, whole; ADR-010, rule 6; ADR-019, its Decision; ADR-020, its Decision (proposed) section.
- Not read: docs/README.md's index, ADR-006 and ADR-004 in their text (the diff touches no operation, class or wire), the PR body, and the CI runs.

REPORT PATH: state/consults/gates/2026-12-05-slice-budgets-cancel-cells-on-trace-pair-build-gate-at-f4155f00-architect.md

No call was refused.
