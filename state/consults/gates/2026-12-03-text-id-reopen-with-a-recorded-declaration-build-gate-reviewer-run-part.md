*Filed by the custodian: the hand-back of the reviewer's build gate of the node `text-id-reopen-with-a-recorded-declaration`, its run part (the form `governance/forms/frontends/TEXT-ID-REOPEN-WITH-A-RECORDED-DECLARATION-PREREGISTRATION.md`, Amendments 9 to 11), at f7770e1aa225b7902ea56a77c0d0dbd8321fb942, dispatched as logged at 2026-12-03T06:13:56Z and received before 2026-12-03T06:56:57Z (date -u, the hold note). Its read part is `state/consults/gates/2026-11-27-text-id-reopen-with-a-recorded-declaration-build-gate-reviewer-read-part.md`. By the facts script (ADV-2026-11-26-02), its records run from 2026-12-03T06:12:41Z to 2026-12-03T06:56:42Z, 110 on claude-opus-5-5; its calls: Bash 102, Read 30, SubagentHandback 1; 51 of its calls name the main checkout only as the shell's starting folder. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 20356 bytes, sha256 f728fca891d4a0cf9637b9d763025ab0163a9a66da370b85f3ec187df13547e8. Its words are the reviewer's.*

---

RUN PART: C1 at f7770e1a (reviewer): PASS WITH NOTES; mutations read part stands; checks 1 red (rp-03: the engine's unchanged `cancel` test, not this piece's code; the run with --no-fail-fast, rp-05, was green); run bears out; merge changes nothing; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 1

Reviewed: cut/text-id-reopen-with-a-recorded-declaration @ f7770e1aa225b7902ea56a77c0d0dbd8321fb942 (D:/wt/c1rd). HEAD, branch and an empty `git status --porcelain` were checked before the first command and after the last. Records were read at main 9325af2114f0f335522e18400acf33e44c2368d2 (D:/wt/read-1203a). Everything below is paraphrase unless it is marked verbatim. My logs are in D:/wt-data/c1rd/rp-1203 (rp-01 to rp-14), and my check script is D:/wt/c1rd-tmp/rp-ruled.mjs. No file in the worktree changed.

## 1. The correction and the merge, against ADV-2026-11-27-31 and Amendments 9 and 10

**The merge (b018f914; parents 97019e91 and b7a3dae6).** Its own diff against 97019e91 has the same content as text-id's correction, 2df8b4ae..b7a3dae6: 71 insertions and 4 deletions in the same two files. The two patches differ only in their index and hunk-offset lines. Diffing b7a3dae6 against b018f914 gives the same 39 files and 791/128 as 2df8b4ae..97019e91. So the merge carries nothing beyond the two sides.
- Code (not a comment): in `frontends/shell/e2e/admission-remediation.mjs`,
  - `CLOSE_ROW_TIMEOUT_MS` (line 202);
  - `readConsoleRows` (lines 208-221);
  - `openAnotherAndWaitForClose` (lines 232-263);
  - TEXTID' (d)'s new call, at the line after `"set_aside"`'s check in `stepTextid`;
  - TEXTID' 's return string.
- All of it is e2e test code. It bears on text-id's E-1 (d) and on this piece's E-R1, whose steps (3) and (4) call the function. It touches no §4 Rust or vitest row and no M-RD1 to M-RD7 file.
- Text only: TEXTID' 's doc comment and its README clause (d), which are text-id's words.

**The correction (f7770e1a; 4 files, 17 insertions and 13 deletions).** Each place against the ruling:
- **Item 3, step (3).** Line 788 calls `openAnotherAndWaitForClose(page, "TEXTID-C1 (3)", FIXTURE_NO_ID_COLUMN)` before the control, and the control (lines 789-795) is unchanged. This is the ruled act.
- **Item 3, step (4), with item 4.** Line 798 makes the same call with "TEXTID-C1 (4)", and line 799 removes the first folder after it.
  - The old inline `openPath` and its `admitted` check are now the function's line 244.
  - With stepId "TEXTID-C1 (4)", that check's message text is the same as the old one. No assertion was removed or loosened.
- **Steps (5) and M-RD8.** Lines 801-813 and the Mutation line (733) are unchanged. Nothing is retried.
- **The doc comment** (lines 726-730) and the return string (line 814) follow the acts. They are the worker's words. This matches item 3.
- **The wait** is the Console's `close_dataset` row at `ok` whose request is not among those read before the open. It has a 30 s harness bound that fails by name (lines 246-253). That is the signal item 2 names, so nothing goes back to the advisor.
- **Item 6, the README section.** By rp-ruled.mjs, the ruling's fenced section (3254 bytes) occurs once in `frontends/shell/e2e/README.md` and ends the file after one blank line. The file has no CR.
- **Item 5, S-R2's comment.** The Old span occurs 0 times and the New once. The new line stands once, directly after the line that ends "tells them apart." (`frontends/shell/src/skp/__tests__/fixtures.test.ts`, lines 528-530).
- **The F4 pair** (Amendment 7 item 3): the Old occurs 0 times and the New once in `protocol/skp/tests/conformance/README.md`.
- **Code against text.** The only changed code lines are lines 787-788 and 797-798 and the return string in the e2e file. The other three files change only text: two READMEs, and in the test file only `//` comment lines. These code lines bear on E-R1 (`TEXTID-C1`) and M-RD8. They bear on no other §4 row.
- **Item 6's clauses against the corrected step.** Each one holds:
  - the step's place: run list, lines 1214-1217;
  - the hooks;
  - the wait's signal (the function, and `reopen.mjs`'s `stepR5`, lines 266-271);
  - step (1): lines 766-775;
  - step (2): lines 778-785;
  - step (3): lines 788-795;
  - step (4): lines 798-799;
  - step (5): lines 802-813;
  - not in CI or `verify`: `package.json`, lines 17 and 28, and no `.github` reference;
  - "What it proves not": no form check in the step.
  - A note, not a finding: the suite also exits 2 on its deadline watchdog (line 1137), a hang and not a step's failure. The clause "0 when every step passes, 1 when one fails" is ruled text and does not say otherwise. I propose no words.

**The read parts' findings:**

| Finding | Status |
|---|---|
| C-1 (step (3) refused as open elsewhere) | Settled by ADV-2026-11-27-31 items 1 and 3 and line 788. Borne out at the port: step (3) passed. |
| C-2 (README clause (3) untrue) | Settled. The section was replaced whole by item 6, is byte-equal at the head, and is true at the code and at the port. |
| E-1 (S-R2's `file:id` fixture) | Settled by item 5: the comment changed, the file did not, and the reading is recorded in Amendment 9 item 5. The fixture's message was sent elsewhere, to the custodian's daily batch as a proposed node (item 5). |
| F1 | Settled, as C-1. |
| F2 (step (4)'s close not awaited) | Settled by item 4 and line 798. |
| F3 (TEXTID' (d)) | Sent elsewhere by item 2, to text-id's branch. Its correction b7a3dae6 came in by the merge, and TEXTID' passed in this series. Its verdict is for text-id's gates. |
| F4 | Settled; byte-equal at the head. |
| F5 | Settled by item 5. The real-app `file:id` half is E-R1 (3), which passed. |
| The architect's outside note on `e2e-test-surface.ts` (hook caller lines) | Sent elsewhere by item 9, as its own question. That file is untouched here. |

**Scope.** The correction's four files are all inside §7 as Amendment 7 item 2 resolved it. Nothing goes to the advisor under ADV-2026-11-27-30 item 1.

## 2. The mutations

Between 97019e91 and f7770e1a, none of M-RD1 to M-RD7's files has a changed code line:
- mutated files: `engine/src/dataset.rs`, `engine/src/identity.rs`, `kernel/src/skp.rs`, `protocol/skp/src/v0/mod.rs`, `frontends/shell/src/admission/AdmissionPanel.tsx`;
- test files: `engine/tests/identity_refusal_names_its_source.rs`, `kernel/tests/text_id_reopen_recorded_declaration.rs`, `protocol/skp/tests/fixtures.rs`, `AdmissionPanel.test.ts`, `fixtures.test.ts`.

The only change among them is in `fixtures.test.ts` (M-RD7's test file): lines 528-530, all `//` comment lines. The read part's observations stand, and I observed nothing. M-RD8 is read under item 6.

## 3. The suites that start no app, at f7770e1a

Each heavy command ran in its own shared hold. Disk before each was C: about 41590 MB and D: about 62130 MB.

| Log | Command | Exit | Result |
|---|---|---|---|
| rp-01 | `cargo fmt --all -- --check` | 0 | empty output |
| rp-02 | `cargo fmt --manifest-path frontends/shell/src-tauri/Cargo.toml -- --check` | 0 | empty output. This is CI's shell-side format check (`rust-fmt.yml`, line 81); the shell's `package.json` has no TS format script. |
| rp-03 | `cargo test --locked -p spatial-engine -p spatial-kernel -p spatial-skp` | **101** | `spatial-engine` lib: 224 passed, 1 failed. Cargo stopped there, so the other binaries did not run. See O-1. |
| rp-05 | the same with `--no-fail-fast` | 0 | 129 result lines: 1122 passed, 0 failed, 69 ignored |
| rp-06 | `node --check frontends/shell/e2e/admission-remediation.mjs` | 0 | empty output |
| rp-07 | `npm run typecheck` | 0 | |
| rp-08 | `npm test` | 0 | Test Files 132 passed (132), Tests 1699 passed (1699) |
| rp-09 | verify-cites | 0 | PASS over 3811 files, 240 loose references advised |
| rp-10 | verify-quotes | 0 | PASS: 161 checked, 130 verified, 30 baselined, 948 ruling cites resolved |
| rp-11 | verify-test-claims | 0 | PASS: 971 claimed tests |
| rp-12 | verify-plan (`verify.mjs`) | 0 | PASS |
| rp-13 | verify-mutation (base 2df8b4ae, head HEAD) | 0 | PASS: 8 new tests |
| rp-14 | `node --test` over scripts/plan, scripts/hooks and scripts/evidence | 0 | 623 tests, 623 pass, 0 fail |

- **rp-03, the failing test** is `cancel::tests::an_in_flight_query_is_interrupted_not_merely_flagged`.
- **rp-05, the piece's tests,** each ok:
  - N-R1 `the_type_refusal_says_whether_id_was_declared`;
  - N-R2 `the_scan_refusals_say_whether_id_was_declared`;
  - K-R1 `a_reopen_whose_project_file_records_a_declaration_of_id_names_it_mapped`;
  - K-R2 `a_direct_open_names_the_source_of_the_refused_column`;
  - W-R1 `identity_unusable_fixtures_carry_identity_source_at_skp_0_17`;
  - `skp_version_is_skp_0_17`;
  - and the `cancel` test, now ok.
- **verify-mutation** is a run of the mutation set's records and observes no mutation. It names no new test as unnamed by a recorded mutation: all 8 show `ok`. Seven are §4 rows (N-R1, N-R2, K-R1, K-R2, W-R1, S-R1, S-R2), and the eighth is the renamed `skp_version_is_skp_0_17`.
- No `node_modules` folder was missing.

## 4. §7's count, at f7770e1a

I ran §7's own command, by ranges.

| Range | Insertions | Deletions | Lines | Files |
|---|---|---|---|---|
| b7a3dae6..f7770e1a (the merge counted out) | 795 | 128 | **923** | **39** |
| 2df8b4ae..f7770e1a (the whole) | 866 | 132 | 998 | 39 |
| 2df8b4ae..b7a3dae6 (the merge's own range) | 71 | 4 | 75 | 2 |
| b018f914..f7770e1a (the correction) | 17 | 13 | 30 | 4 |

- **Against the form:**
  - against §7's ceilings: 923 is over 900 (class 8, recorded in Amendment 10 item 4, with §7 not edited); 39 files is within 50;
  - against Amendment 10 item 4: every figure equals mine.
- **Per row,** by Amendment 6's file mapping, at the head against 97019e91:
  - e2e step: 107 (was 105);
  - tests, shell: 33 (was 32);
  - the literal and its fixtures: 212 (was 211; the conformance README's F4 pair);
  - every other row is unchanged.
- **The listing:** rp-04 holds the numstat of b7a3dae6..f7770e1a with only `state/**` excluded. It is not §7's command and is a locator only. §7's command was not saved to a log; its totals above are as printed.

## 5. The branch's CI (ADV-2026-11-28-10)

`gh run list` at f7770e1a: all ten runs completed with success.
- Push runs: Ported notices 46067076698, Product CI (Rust workspace) 46067076762, Product CI (shell) 46067076804.
- Pull-request runs: Ported notices 46067082531, DCO sign-off 46067082458, Exposure scan 46067082385, Rust fmt 46067082467, Governance CI 46067082345, Product CI (shell) 46067082578, Product CI (Rust workspace) 46067082503.

`gh pr checks 369`: rc 0, and every check passes. That covers:
- cargo test on windows-latest, ubuntu-24.04 and macos-latest, in both Rust runs;
- the shell's typecheck, build, vitest and cargo test, and the Tauri NSIS build;
- fmt, the cfg boundary, verify:plan with queue/site drift, DCO, exposure and ported notices.

PR 369 is OPEN and a draft, with head f7770e1aa225b7902ea56a77c0d0dbd8321fb942.

## 6. The run (E-R1 at f7770e1a)

**The logs** are in D:/wt-data/c1rd/er1-1201.
- er-38 rc=0 for E-R1b; er-47 rc=1 for M-RD8; er-22 rc=1 for the warm-up start.
- er-37 gives 14 of 14 PASS.
- `TEXTID-C1`'s line (er-40, verbatim): `[TEXTID-C1] PASS (2166ms): (1) text-id-no-integer-refused.parquet chosen and saved; (3) another file opened and the close of (1)'s open seen, the control's reopen refused with identity_source file:id and the choice offered, and opened by a click; (4) another file opened and the close of the control's open seen; (5) P2, the same folder with its identity recorded as {"column":"id"}, refused as engine.identity_unusable with identity_source mapped:id, R-ENG beside it and no choice offered`
- TEXTID' passed in the same run, with (d) and its new wait.
- The session logs er-43 and er-51 hold no warn or error lines by my grep.

**Against §4's E-R1 row and §5's predictions.**
- P2 through Open project is refused, with the field row `identity_source` `mapped:id`, R-ENG and no S-1.
- E-1 (d)'s reopen still shows S-1: TEXTID' (d), "refused with only the choice".
- §5's "no S-1 at P2 and S-1 at E-1 (d)" is borne out.
- Steps (3) and (4) waited as ADV-2026-11-27-31 items 3 and 4 rule; the step line names each close as seen.
- Row AH8's premise in E-R1 (5) is borne out, and so is KNOWN-LIMITATIONS item 3's through-app premise in ADV-2026-11-27-31 item 8. Neither goes back to the advisor.

**Each assertion of `TEXTID-C1`, what it reads and whether it can fail in its state** (lines in `frontends/shell/e2e/admission-remediation.mjs`):
- **Line 767:** the `openPath` hook's `kind` and `code`. It can fail on any other answer.
- **Lines 755-758 (`choose`):** `.admission-row-position-choose` present and enabled within 10 s, with the label `ROW_POSITION_LABEL`. It fails when the choice is not offered.
- **Lines 761-762:** `.describe-summary` contains S-3 within 120 s. This can fail.
  - At (1), the dataset before is TEXTID' (c)'s `no-id-column`, which TEXTID' line 716 asserts carries no S-3.
  - At (3), the dataset before is the function's `no-id-column`.
  - So the S-3 seen is the new open's.
- **Line 775:** the save hook's answer is `asked`.
- **Lines 780-782:** exactly one `"identity": null` line.
- **Lines 241, 244 and 252 (the function, at (3) and (4)):**
  - the Console expanded;
  - `openPath` admitted;
  - a new `close_dataset` row at `ok` within 30 s.
  - Each throws by name.
- **Line 790:** the control's hook answer is `engine.identity_unusable`. Without the wait it would be `skp.project_open_elsewhere` (C-1), so it can fail.
- **Line 792:** `.admission-refusal-fields dt` `identity_source` is `file:id`. Before the control the window holds an admitted `no-id-column` with no refusal block. A stale read gives no field and fails; it never passes falsely.
- **Line 795:** `choose("(3)")`, as above.
- **Lines 803-806:** P2's hook answer, with `question` and `skp.project_open_elsewhere` named.
- **Lines 808, 809 and 812:** the field rows `column` `id` and `identity_source` `mapped:id`, and `.admission-refusal-owner` equal to R-ENG. A stale DOM (admitted `no-id-column`) has no refusal block, so these fail and never pass falsely.
- **Line 813:** `.admission-row-position-choose` absent.
  - `RowPositionChoice` (`AdmissionPanel.tsx`, line 727) renders in the same render as `RefusalBlock` (line 685), from `rowPositionOffer(state)` (line 605).
  - So once line 809 has read `mapped:id`, line 813 reads that commit.
  - M-RD8 shows it fails in that state.

**M-RD8.**
- The run order: er-44's diff is the one line `false && ...` at `AdmissionPanel.tsx`, line 229. The tester stopped the E-R1b app at 02:10:29 (er-42), the mutation's saved copy is stamped 02:10:40 (er-07), and the M-RD8 run launched the app fresh at about 02:10:46 (er-45, er-46).
- The result (er-46): 13 steps pass.
- `TEXTID-C1`'s line (verbatim): `[TEXTID-C1] FAIL (2089ms): TEXTID-C1 (5): the choice to open by row position was offered beside a recorded declaration of `id``
- That is line 813, at step (5), as §4 (as M-RD5), §5 and the Mutation line (733) say.
- Steps (1) and (3) passed under it, as they should: the `file:id` case is still offered.
- The revert sha256 matched HEAD (er-06's script), and the tree was clean.

**The warm-up start and the departures** (Amendment 11 items 1 and 2) change nothing any run shows.
- The warm-up ended at the attach wait with no step line (er-21).
- The warm start closed its window and left no process (er-29).
- E-R1b and M-RD8 each launched the app themselves.
- The early hand-back and the foreground waits ran nothing heavy.
- One masking note for the custodian: er-37 and er-46 carry the OS user name in ASSERT' 's summary line. The tester's report masks it as `<user>`.

## 7. The merge

The merge's code is e2e-only: the wait function and TEXTID' (d). It has no product, kernel, engine or wire line. The run at f7770e1a ran with it, and `TEXTID-C1`'s steps (3) and (4) depend on its function, which worked there. So the merge changes nothing that the run at f7770e1a shows for this head. TEXTID' 's own pass in the same series is evidence for text-id's gates, not this piece's.

## 8. The posture (ADV-2026-11-29-06)

**(a) docs/09: changes nothing.** One sentence that can be read alone: the C1 piece adds one engine-valued string field (`file:id` or `mapped:<column>`) to the SKP error `engine.identity_unusable` and a shell check that reads it; it adds no network access, grant, export or publish path, credential, log or redaction change, socket, predicate parsing or telemetry, and the column name it carries already rides in that error's `column` field, so nothing that `docs/09` covers changes.
- It rests on `engine/src/dataset.rs`, lines 2081, 2103, 2165 and 2178; `engine/src/identity.rs`, line 391; `kernel/src/skp.rs`, line 2252; and `AdmissionPanel.tsx`, line 229.
- `docs/` is not in the diff.

**(b) ADR-019 and ADR-020: changes nothing.** `protocol/data-plane/` and `frontends/shell/src-tauri/` are not in 2df8b4ae..f7770e1a (`git diff --name-only`). The field is control-plane only.

**(c) What the page may call: changes nothing.** No file under `src-tauri/` or `capabilities/` is in the diff. No hook is registered or changed: `e2e-test-surface.ts` and the hook registrations in `AdmissionPanel.tsx`, lines 540-583, are untouched. The step uses existing dev-only hooks.

**Since the read part,** the merge (e2e script and README) and the correction (e2e script, two READMEs, one test comment) also change nothing for (a), (b) and (c).

## 9. Verdict: PASS WITH NOTES

Correctness and Evidence for the piece are closed. C-1, C-2, E-1 and F1 to F5 are settled or routed by ruling. M-RD1 to M-RD7 stand, and M-RD8 is observed at its assertion. Every suite at the head and every CI check is green, with the rp-03 exception named below.

**O-1 (Evidence; outside this piece; its correction would change code, and none in this piece).**
- The first cargo run (rp-03, rc 101) failed `cancel::tests::an_in_flight_query_is_interrupted_not_merely_flagged`. The panic is at `engine/src/cancel.rs`, line 514. Verbatim: `called `Result::unwrap()` on an `Err` value: DuckDBFailure(Error { code: Unknown, extended_code: 1 }, Some("INTERRUPT Error: Interrupted!"))`
- Line 514 is the `.unwrap()` of `conn.prepare(...)`. The test's canceller sleeps 120 ms (line 503), so the interrupt landed while the statement was still being prepared, under shared-machine load.
- `engine/src/cancel.rs` is unchanged from 2df8b4ae to f7770e1a. The same test passed in rp-05 and in CI at this head.
- It does not bear on this piece. Under the human's message of 2026-11-22, a failure of a test that ran is a finding with its own node, so it goes to the custodian as a proposed node.
- I give no words. The fix is a code decision, such as preparing before attaching the canceller.

**Named, not blocking** (a timing case inside one request round trip, for the step's source comment; it can only fail by name):
- At step (4), the function reads the Console's known `close_dataset` requests after `choose("(3)")` returns.
- The close of (3)'s own `no-id-column` handle, replaced when the control was admitted, is fired from App's effect (`App.tsx`, lines 1689-1694) and not awaited.
- If its row had not yet appeared when `known` was read, the wait could match that row in place of the control's close. Step (5) would then answer `skp.project_open_elsewhere` and fail by name at line 803. It can never pass falsely.
- It did not occur at the port.

**Documentation:** none.

**Departures:**
- The verify scripts were dispatched as parallel calls. Each took its own shared hold, and the script serialized them; three moved to the background while waiting.
- rp-05 is a second cargo run, made because rp-03 stopped at the first failing binary. Both are reported.
- rp-04 is a git listing made outside a hold (git is free).

Files:
- D:/wt/c1rd/frontends/shell/e2e/admission-remediation.mjs
- D:/wt/c1rd/frontends/shell/e2e/README.md
- D:/wt/c1rd/frontends/shell/src/skp/__tests__/fixtures.test.ts
- D:/wt/c1rd/protocol/skp/tests/conformance/README.md
- D:/wt/c1rd/engine/src/cancel.rs
- D:/wt-data/c1rd/rp-1203/ (rp-01 to rp-14)
- D:/wt-data/c1rd/er1-1201/er-37-admission-ER1b.log
- D:/wt-data/c1rd/er1-1201/er-46-admission-MRD8.log
- D:/wt/c1rd-tmp/rp-ruled.mjs
