*The reviewer's build gate for the PLAN node `slice-budgets-cancel-cells-on-trace-pair`, attempt 1, at the branch head `f4155f0027268f41276606d691bf7d07e3e773d6` (PR 393, a draft; node:slice-budgets-cancel-cells-on-trace-pair@build-gate-reviewer): read only, no run and no hold; its own node scripts, git and gh reads; the form and records read in a detached read checkout at main `261e9b529072bb8390db32c80e24837c10e43165`. Its dispatch noted at 2026-12-05T09:59:29Z (the hold note). Filed by the custodian from the agent's final message, received before 2026-12-05T10:10:00Z (date -u, the hold note), with the harness's two-space indent removed (20395 bytes, sha256 87f58929c80019e0db9bb9b24cfcf372c886fc37e7e1c8e2bf58526c613585c2); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-05T09:59:25.451Z to 2026-12-05T10:08:54.042Z, 98 on claude-opus-5-5, Bash, Read; 50 calls began in the main checkout's folder, the harness's start folder, matched by working folder alone. Both build gates were briefed under ADV-2026-12-05-12 item 6.*

VERDICT: PASS WITH NOTES — cut/slice-budgets-cancel-cells-on-trace-pair @ f4155f0027268f41276606d691bf7d07e3e773d6 (A). There are no Correctness or Evidence findings, and I hold that the run is not void. There are three Documentation findings, all words only and all must-fix before the merge request. One Evidence item is still open: the pull_request Product CI windows job was in progress when I read it.

Reviewed: cut/slice-budgets-cancel-cells-on-trace-pair @ f4155f0027268f41276606d691bf7d07e3e773d6; form and records read at main 261e9b529072bb8390db32c80e24837c10e43165 (D:/wt/read-1205m).

## Check 1. The commit and the diff
- `git log ede747ea..HEAD` shows one commit, f4155f00. Its parent is ede747ea338b86e22d75be04a0f0315c7e73dcbc. It touches two files: `kernel/tests/slice_budgets.rs` (262 added, 71 removed) and `kernel/RESULTS.md` (6 added, 0 removed).
- **The reconstruction (g-05, run in g-06).** My own node script rebuilt both files and compared them with the files at A, which matched exactly:
  - It started from both files at the base and took every text from the form at the base: R1 to R12 (R3's three doc lines replaced by Amendment 3's six New lines) and N1 to N3 (`<date>` set to 2026-12-05, and N3's tree-pin sentence replaced by Amendment 1 item 4's sentence).
  - It found each anchor exactly once, applied rustfmt's two layout changes and nothing else, then compared:
    - `slice_budgets.rs`: rebuilt == A is true, 53239 bytes each;
    - `RESULTS.md`: rebuilt == A is true.
  - So no line of the diff is outside what the form gives. The only lines it does not give word for word are rustfmt's two layout changes, which are the ones the worker's report names: R11's `verdict_parts.push(format!(...))` broken over five lines, and R9's two tuples broken one element per line. The worker's s-04 fmt log shows exactly those two hunks.
- **The notes' quotations, checked against the tables at the base:**
  - N3's label "Cancellation < 100 ms — mid-stream" is a whole bold label, and its cell is `**met**`.
  - N3's "— before the first batch" is a sub-span of the bold label "Cancellation < 100 ms — before the first batch". This is the form's own text, compared at the form gates.
  - ADV-10 item 5's sentence is in ADV-10's fenced block and in each of the three notes.
  - `15db779` appears in the third section.
- **The worker's ref copies against the files at the base** (`git show <base>:<path>`, then `cmp`): all three are byte-equal, cmp rc 0.
  - the form: sha256 8a3203eb…27f6;
  - ADV-2026-12-05-10.md: e13c00a3…1b;
  - ADV-2026-12-05-11.md: bfafa273…03862.

## Check 2. The run facts (I4, I8)
- **The run files agree with THE RUN FACTS:**
  - start `2026-12-05T09:05:32Z`, end `2026-12-05T09:07:11Z`, `rc=0`;
  - affinity file `65535`;
  - the hold file's five lines, with carriage returns removed and pids masked, end with the MACHINE_HOLD exclusive line (cores=all affinity=FFFF) and the MACHINE_RELEASED line (affinity=FF), as given.
- **The log** (I4):
  - Its first line is the `Finished` line: four leading spaces, then `release` profile, 0.38s.
  - No line holds `Compiling` (count 0).
  - The executable the run used, `slice_budgets-7e3a772fc00a9f6d.exe`, is the one the worker's s-11 build produced.
- **The environment file** holds exactly four variables: CARGO_TARGET_DIR, TEMP, CARGO_PROFILE_RELEASE_DEBUG=false and TMP. CARGO_BUILD_JOBS and RUST_TEST_THREADS are absent.
  - Note: the file does not say how it was made. Its unsorted order fits a filtered `env` listing, but I cannot confirm the filter. Either way neither setting bears on the fingerprint or on a one-test binary.
- **The copies.** Every copy in `D:/spatial-ide-local-evidence/2026-12-05-sbc-run-of-record` is byte-equal to its source: the seven r-01 files and `slice-budgets.json`, cmp rc 0 each.
  - Log: 1588 bytes, sha256 0377ab1e68dd36a1ac0cd4632b61a334fd09a2d3ffd9b61af420c09a4d55e676.
  - Artifact: 10890 bytes, sha256 ee7de2d2e48d96af0b1578d1de5df0f5c97868a00b3853567ad82ad80e95f9e2.
  - Both equal Amendment 4 item 2.
- **The branch now.**
  - HEAD and `origin/cut/slice-budgets-cancel-cells-on-trace-pair` are both f4155f00. That is the local tracking ref; I did not fetch, and the CI head SHAs below agree with it.
  - Commit time 08:39:22Z, before the run; no commit after it. Porcelain now: empty.
  - The artifact is under the ignored `target/`.
- The pre-run porcelain and rev-parse outputs §6 asks for are not among the run files; Amendment 4 item 2 states them in words. The absence of any `Compiling` line supports a source tree unchanged since the worker's build at A.

## Check 3. The Results amendment's byte-copies (g-10, run in g-11; g-12, run in g-13)
- **Item 2.**
  - The environment fence equals `r-01-env.txt` exactly.
  - The producer-resident line and the test result line are each exact single matches in the log.
  - The first line does not match exactly. The log's line begins with four spaces that the fence drops; it matches only after trimming (D2).
- **Item 3:** the four lines are exact and contiguous in the log.
- **Item 4:**
  - `verdict_note`, `hardware_profile` and `cancellation` are each found as whole lines in the artifact, once each.
  - `canary` differs in one byte: the artifact closes it with `},` and the fence with `}`.
  - The order is not the artifact's. The artifact's order is verdict_note, hardware_profile, canary, cancellation; the fence puts cancellation before canary. Item 4 says "unchanged, in the artifact's order of these four" (D1).
- **Item 5:**
  - The §6 sentence equals §6's Affinity line without its list marker.
  - The five hold lines equal `r-01-hold.txt` with carriage returns removed and pids masked.
- **P1 to P9, by my own computation** from the artifact and the log (nearest rank, as `pct`):
  - P1: held, as item 6 states it. See check 6 for CI.
  - P2 and P3: 30 of 30 trials derivable in each case; no nulls; `pair_underivable_trials` 0.
  - P4, mid-stream: p50 0.003, p95 0.080, min 0.001, max 0.182, equal to the fields.
  - P4, before the first batch: p50 4.147, p95 6.082, min 1.985, max 6.239. So P4 is not held there (p95 6.082 ≥ 5), as recorded.
  - P5: `trace_dropped_records` is 0 in 60 of 60 trials.
  - P6: requested-to-finished ≥ the pair in all 60 trials. The smallest margins are 5.015 ms mid-stream (trial 24) and 1.835 ms before the first batch (trial 8), equal to item 6.
  - P7: client-to-adapter p95 0.104 and 0.253 (p50 0.075 and 0.192), equal to the fields.
  - P8: batches after cancel are 0 in all 60 trials, and both maxima are 0. The producer-resident peak is 1727968 B, at or below the 83886080 B bound.
  - P9: `hardware_profile` names the i9-9980HK, cores 8/16.
- **Item 5 against ADV-12 item 5's six parts:**
  1. §6's sentence in its words: present.
  2. The hold's two lines, pids masked: present (all five lines).
  3. The affinity read before the call and inside the hold, each with its time: the read-back before the call has its time (09:03:59Z). The read inside the hold has no time, only "just before the command". The file's mtime is 09:05:32.596Z (D3).
  4. The lapsed pin and both times: present.
  5. I8 raised as a stop, sent to the advisor, and ADV-2026-12-05-12 by id: present.
  6. "which (0) keeps" does not hold inside an exclusive hold, with §6's sentence in the superseded index: present.

## Check 4. §7 recounted
- The merge base by `git merge-base origin/main A` is ede747ea.
- §7's numstat command with its pathspec (g-14) gives 2 files, 268 added and 71 removed: 339 changed lines against the ceiling of 450 over at most 2 files. Within budget; no class 8.
- Amendment 4 item 1's sizes and line counts at A are confirmed: 53239 bytes and 1153 lines; 362312 bytes and 4873 lines.

## Check 5. The script checks' and the build's logs
- **The build (s-11).** One shared hold (s-09: `MACHINE_HOLD shared ... cores=0-7 affinity=FF`), from 08:39:32Z to 08:51:04Z, under the 90-minute bound.
  - The log ends with `Finished` and `rc=0`; no warnings.
- **The four checks.** Each ran in its own shared hold (s-13, s-17, s-21, s-25; each an FF shared hold with its release), and each log ends with a PASS line and `rc=0`:
  - verify-cites: 08:51:20Z to 08:52:41Z.
  - verify-quotes: 08:52:51Z to 08:59:09Z, which is 378 s, within its 900 s bound.
  - verify-test-claims: 08:59:18Z to 08:59:23Z.
  - verify-mutation: 08:59:32Z to 08:59:32Z, "all 0 new test(s)". No test is added. No record calls this run an observation.
- **Tool last-change commits** (`git log -1 --format=%H -- scripts/plan/<tool>.mjs` at A) equal the report:
  - verify-cites: e0c84fe2566f6c21161dbe5f2bca2b4ff46bf7b9;
  - verify-quotes: e46167d52fee65ef2260e5a51e1856ac4946605c;
  - verify-test-claims: 494cea7b88cd0f157cb9b74d5bbf0cee3ed605a2;
  - verify-mutation: 7d24ed155a120556d6e726eea68237409270d975.

## Check 6. CI at the head (g-15 to g-32)
- **Product CI — Rust workspace, push run 47501891610:** completed, success, head A. All three jobs succeeded.
  - In the windows-latest job, `Build the workspace and every test target` ends with `Finished`.
  - `List the ignored tests (PORTABILITY R6)` names `measure_the_slice_against_docs_08: test`.
- **Product CI — Rust workspace, pull_request run 47506558550:** head A.
  - ubuntu: success at both reads. macos: in progress at the first read, success by the second.
  - **windows-latest: still in progress at 2026-12-05T10:07:39Z**, my last read. I record it and go on.
- **P1's counts unchanged.** I compared the push run's windows job with main's push run 47459741669 at 93fb358d (success).
  - Both have 135 `test result:` lines, and the sequences are identical line for line (g-28).
  - Both have the same multiset of 260 `Running` lines.
  - Totals: 1205 passed, 0 failed, 67 ignored in each.
  - Per-binary attribution differs at two positions only because the `Running` lines interleave differently in the logs (g-23); the counts and the binaries are the same.
  - `git diff --stat 93fb358d <base>` outside governance/, state/ and site/ shows four `frontends/shell` TypeScript files and no Rust file.
- **Rust fmt:** 47501891621 and 47506558620 both success, head A.
- **Governance CI:** 47501891657 and 47506558580 both success, head A.
  - The job `test · verify:plan · queue/site drift` passes in both.
  - In its log: verify:cites, verify:quotes, verify:test-claims and verify:plan each PASS; node --test 623 of 623 pass; no `##[error]`.
- **Not read:** Product CI — shell. Amendment 1 item 5 adds it to §9's suites, but this brief limits my GitHub reads to the runs above.

## Check 7. ADV-2026-12-05-12 item 6
- **My reading of I8: the run is not void.** My reasons:
  1. **Where §6's affinity sentence comes from.** §6's Affinity bullet was written to answer ADV-2026-12-05-10 item 3. That item asks the form to say with which affinity the run is made and where that rule is written, and it adds nothing to the machine's rules. So the sentence describes the adopted rule; it is not a separate condition chosen for the measurement. The rule, as (0) and its script work, widens the hold's shell to all cores. The run's own hold line shows that (FFFF), and so does Fable's note (c), which gives the pin a different purpose: a heavy command started without a hold. Where a description of a rule misstates the rule, the rule governs.
  2. **The three facts I8 names:**
     - the hold's lines show the custodian's exclusive hold;
     - the affinity read back is the act §6 puts "before the call", and it read 255 at 09:03:59Z;
     - the environment is §6's.
  3. **No choice was made after the FFFF reading.** The in-hold reading and the command ran in one Bash call: the env file at 09:05:32.44Z, the affinity file at .60, the start file at .64. No one could see FFFF before the command started.
  - What stays true, and I do not soften it: the process that measured ran at FFFF, not at the 0xFF that §6's words name. Read literally, Reading 2 is a coherent reading. My reasons reach Reading 1 on the sentence's origin in ADV-10 item 3, not on the ruling's own reasons. Whether the figures would differ at 0xFF was not measured, and no record may say otherwise. Amendment 4 item 5 says so.
- **My reading of §8 item 9: not triggered.** The run is not void under any of the three:
  - I4: at A; no `Compiling` line; release build; no code change after the run.
  - I6: 99 s against a 30-minute bound.
  - I8: as above.
  - One timed run was made, as §6 declares. Under Reading 2, Amendment 4 would be reporting a void run as valid, so item 9 follows the I8 reading.
- **What the artifact states.**
  - `hardware_profile` gives "cores 8/16". `hardware_profile()` reads that from Win32_Processor `NumberOfCores` and `NumberOfLogicalProcessors`: the machine's counts, not the process's.
  - No field of the artifact states an affinity or a thread count. I read every top-level field: kind, harness, command, verdict_note, build_profile, hardware_profile, free_disk_bytes, comparison_scope, throughput_claim, clock_note, canary, dataset_class, cancellation, streaming, memory, dataset_open, viewport_selectivity, explicitly_not_measured.
  - The run facts agree with it: FFFF is all 16 logical processors. But the artifact would say 8/16 at 0xFF as well, so it neither confirms nor contradicts the affinity.

## Check 8. The worker's departures
- **The first apply run:** s-02 shows `STOP (I1)` and `rc=3`, and it wrote nothing.
- **The two edits to the apply script:** the final script's sha256, 795adf60…cd22, equals the report.
- **The agent definition:** `.claude/` is unchanged between the base and A.
- **The `rc=$?` shape:** each s-log ends with the tool's own `rc=` line.
- None of these leaves the diff other than the form gives it. My reconstruction in check 1 is independent of the worker's script and matches A byte for byte.

## Check 9. Posture
Posture (a): changes nothing. The diff is one ignored test harness and three notes in `kernel/RESULTS.md`; nothing in docs/09's scope (grants, sockets, predicate admission, telemetry) is touched.
Posture (b): changes nothing. The harness uses the data plane's existing test connect path (the raw START path ADR-019's Consequences keep for the kernel suite), and no code under protocol/ or kernel/src/ changes.
Posture (c): changes nothing. No file under frontends/ and none under capabilities/ changes, and no app command changes.

## Findings

### Correctness
None.

### Evidence
- **E-open (not a finding against the piece):** the pull_request run 47506558550's `cargo test --workspace (windows-latest)` job was in progress at 10:07:39Z. Product CI — shell was not read by this gate, though Amendment 1 item 5 adds it to §9's suites. The custodian confirms both green at the head before the merge check. If either fails, it comes back as Evidence. This is not words only, but it is no change to the piece.

### Documentation (each must be fixed before the merge request; words only; none is the human's wording)
The form is append-only on main, so the fix is one appended §10 amendment (class 3, record correction of Amendment 4). There is no in-place Old/New. I propose this text, appended at the file's end:

```text
### Amendment 5 — class 3, record correction of Amendment 4 items 2, 4 and 5 (post-result; no figure, prediction, test, assertion or code line changes)

1. Amendment 4 item 4 says its four fields are "unchanged, in the artifact's order of these four"; in the artifact `"canary"` stands before `"cancellation"`, and the fence drops the comma that closes `"canary"` there. Each field is otherwise byte-equal to the artifact, in the fence's order verdict_note, hardware_profile, cancellation, canary.
2. Amendment 4 item 2's first log line is copied without the log's four leading spaces; every other byte equals the log's first line.
3. Amendment 4 item 5 gives no time for the affinity read inside the hold: `r-01-affinity.txt` was written at 2026-12-05T09:05:32Z (its mtime), before the run's start file.

Superseded index: Amendment 4 item 4's words "unchanged, in the artifact's order of these four" (item 1); item 2's claim that its first log line is verbatim (item 2).
```

- **D1.** Amendment 4 item 4: the order claim and the "unchanged" claim are both untrue for the `canary` field. The evidence is in g-11 and g-13. Each field's values are correct, so this is not a claim of a measurement the evidence fails to support.
- **D2.** Amendment 4 item 2: the first log line is called verbatim but its leading whitespace is trimmed (g-11). It is not the human's words.
- **D3.** Amendment 4 item 5: ADV-12 item 5's third part asks for each reading's time. The in-hold reading has none.
- **D4 (for the PR body; words only).** Amendment 2 item 3 asks that the `cargo fmt --all -- --check` runs have their start and end by `date -u`. s-04 and s-06 log only `rc=`. The PR body should disclose that the fmt runs' times were not logged. This cannot be re-made; it is a lint, free under the rule.
- **Point for the advisor (not decided here):** the filed worker report gives `kernel/tests/slice_budgets.rs at A` with its sha256 (f400ed3f…7ba7912). That is a test file pinned by hash at a branch commit, named with its commit id. ADV-11 item 2 rules this shape for Results amendments, which this report is not. Whether round 15 (e) or round 25 item 2 (d) reaches a filed worker report, and whether the same post-merge class-3 cure applies, is the advisor's to say.
- No docs/08 row or verdict follows from my reading; I raise none.

## Files read
- **In D:/wt/read-1205m at 261e9b52:**
  - the form, whole, with Amendments 1 to 4;
  - the ADV-2026-12-05-12 directive, whole;
  - ADV-2026-12-05-10, whole;
  - ADV-2026-12-05-11, the head of the file through item 8 (whole);
  - ADV-2026-12-05-07, item 6 and its neighbours;
  - ADV-2026-11-29-06, whole;
  - `state/directives/2026-10-06-machine-script-adopted.md`, the direction and Fable's notes;
  - `governance/AUTONOMY.md`, the item numbered (0) and its Part B header;
  - the worker's report, whole;
  - the architect's form gate attempt 2, its first 6000 bytes;
  - the reviewer's form gate, its headings and findings;
  - the architect's form gate attempt 1, a grep for affinity;
  - `docs/09_Security_and_Privacy.md`, whole;
  - ADR-019, Decision and Consequences;
  - ADR-020, Decision (proposed) and Consequences, with its headings.
- **In D:/wt/sbc:** the diff, whole (g-01); `kernel/tests/slice_budgets.rs` at A, `pct`, `sorted` and `hardware_profile`.
- **In D:/wt-data/sbc:** r-01-*, s-01 (hash only), s-02 to s-28 and ref/*.
- **Elsewhere:** the artifact; the evidence-folder copies (cmp and sha256).

## Commands (all exit 0 unless stated)
- `df -m /c /d` at the start: C: 50841 MB, D: 59537 MB. At the end: C: 50835 MB, D: 59534 MB.
- `mkdir -p D:/wt-data/sbc-gate/tmp`.
- `git -C D:/wt/sbc log`, `rev-parse` and `status --porcelain`; `git -C D:/wt/read-1205m rev-parse HEAD`.
- `git diff base...HEAD` written to g-01; `--stat`; `--name-only`.
- g-02: written, never run (left incomplete).
- g-03: rc 1 (the Bash tool collapsed a double backslash in a RegExp string).
- g-05: derived from g-03 by a node one-liner; ran rc 0 into g-06.
- g-07, g-08 and g-09 by `git show base:<path>`; 3 × `cmp` rc 0; `sha256sum`.
- Run files read by `cat -A`.
- `grep -c Compiling` (prints 0, rc 1 as grep's no-match code).
- `ls`; 8 × `cmp` rc 0; `stat`; `sha256sum` of the copies; `check-ignore`.
- g-10 into g-11 rc 0; g-12 into g-13 rc 0.
- `merge-base`; the §7 numstat into g-14 with awk.
- `git show HEAD:<file> | wc`, `sha256sum`; the log-message grep.
- s-file `cat`s and `tail`s; 4 × `git log -1 -- scripts/plan/<tool>.mjs`.
- 7 × `gh run view --json` into g-15.
- 2 × `gh run view --log --job` into g-16 and g-17.
- g-18 into g-19: rc 1 (a parse error).
- g-20 into g-21: rc 0 but mis-parsed; superseded by g-22 into g-23.
- g-24 into g-25; grep into g-26 (two files; the pattern matched nothing); g-27 into g-28.
- 2 × `gh run view --log --job` (Governance) into g-29 and g-30; greps.
- 2 × `gh run view 47506558550 --json` into g-31 and g-32.
- `wc`, `grep` and `sed` reads in read-1205m; `date -u`.
- No cargo, build, test, verify script, npm, npx, hold, fetch or git write.

REPORT PATH: state/consults/gates/2026-12-05-slice-budgets-cancel-cells-on-trace-pair-build-gate-at-f4155f00-reviewer.md

No call was refused.
