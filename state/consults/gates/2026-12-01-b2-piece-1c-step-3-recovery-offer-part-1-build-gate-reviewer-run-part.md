*Filed by the custodian: the hand-back of the reviewer's build gate of the node `b2-piece-1c-step-3-recovery-offer`, its run part (the form `governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md`, Amendment 25 item 2; Amendment 54 item 6, step 7), at 8a6ab2d355acccc4eec32f17adf024d7b7667918, run in D:/wt/recov with main's records at d4118f7f in D:/wt/read-1201n. Its read part is `state/consults/gates/2026-11-28-b2-piece-1c-step-3-recovery-offer-part-1-build-gate-reviewer-read-part.md`, with no verdict. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-12-01T16:34:57Z. It stopped at the API's spend limit; the stop was logged at 2026-12-03T05:41:27Z, after the custodian found D:/wt/recov at 8a6ab2d3 with an empty porcelain, and the same agent was resumed by one message after that (ADV-2026-12-03-01 item 3). Its report was received before 2026-12-03T05:55:40Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T16:34:47Z to 2026-12-03T05:54:10Z, 306 on claude-opus-5-5 and 1 synthetic record (the API error that stopped it); its calls: Bash 330, Read 64, SubagentHandback 1; 162 of its calls name the main checkout only as the shell's starting folder. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 20872 bytes, sha256 c5ef32152cbaec6055c3304f3fc7ca75a353e7094037b187d0e85702ce87059d. Its words are the reviewer's.*

*The custodian's check: the reviewer's log folder D:/wt-data/recov/rp-1201 holds logs named rp-01 to rp-38 and none past them, by a listing of names; D:/wt/recov is at 8a6ab2d3 with an empty porcelain after the report. Its first line counts 7 earlier-table mutations re-observed; its section 3 names six logs for them, rp-17 to rp-22, the sixth reading T-7 and T-6.*

---

RUN PART: recovery Part 1 at 8a6ab2d3 (reviewer): PASS WITH NOTES (cut/b2-piece-1c-step-3-recovery-offer @ 8a6ab2d355acccc4eec32f17adf024d7b7667918); mutations 10 observed as declared (M-K43, M-K43-A, M-S11, M-K44, M-K45, M-K46, M-K47, M-K48, M-S12a, M-S12b), K-C44b under M-K44 red at round 1 of 200, listing 1 (recorded, not a proof), 7 earlier-table mutations re-observed, same tests red; checks all green (verify-mutation is a checklist: its 5 MISS are not the piece's new rows); counts over: e2e (316 of 300, no class 8 record), everything else within; port meets the form; posture (a) changes nothing (b) changes nothing (c) changes for the piece (three commands), changes nothing for the corrections; findings 3

Everything below is paraphrase unless marked verbatim. My logs are D:/wt-data/recov/rp-1201/rp-01 to rp-38.

**Start and end checks**
- Start (2026-12-01): HEAD 8a6ab2d3…7918, on the right branch, porcelain empty. C: 41388 MB, D: 66723 MB.
- The run stopped on the API spend limit after rp-33 and resumed 2026-12-03T05:41Z. Before resuming I checked again: same HEAD, same branch, porcelain empty. rp-33 ends with its totals and exit 0, so it was not cut short and nothing was run again.
- End (2026-12-03T05:52Z): same HEAD, same branch, porcelain empty. C: 41639 MB, D: 62259 MB.
- Every mutation was reverted by `git checkout -- <file>`, and porcelain was empty after each revert. No build output showed in porcelain. Every heavy command ran in its own shared hold. No hold exit code was in 96 to 99.

**1. The corrections since ffef5945** (`git log --first-parent ffef5945..8a6ab2d3`; diffs in rp-01 to rp-03)
- **Code lines and the rows they bear on:**
  - e8bee5ba: K-C43's code (`folder_names` returns io::Result; `walk` sets `unreadable`; `unreadable_store`) and S-11's refused branch.
  - 66c94986:
    - C-1: the reply is built before `guard.handle = None`.
    - The rename (`read_kept_intents`, `KeptIntents`, `kept_intents`).
    - The cut string, the discard rule string, `session_store_unusable` at the three commands, and `CANCEL_LABEL` used in the JSX.
    - Rows: K-C2, K-C42, the strings, R-S13.
  - d59ac680: the gate lines (K-C44a, K-C45, K-C46); the shell's refused branch; `recover.mjs`'s failure print (E-RECOVER, report only).
  - ea908c70: way 1's `retain` in `dedupe` and `twin_check`, and `dedupe`'s new signature (K-C47, K-C48; also K-C7, K-C26, K-C27, K-C37). K-C27's call text.
  - ffef215f: the shell's `logged` ref (S-12a, S-12b).
- **Test code:** a62e72d7, d54f74f9 (the helpers), 5a00f4c0, e6dc1628, 170bb0f9.
- **Comments and docs only:** 409f0c1a, cc33d793, 8a6ab2d3, and the comment parts of 66c94986.
- **Unchanged blobs:** `kernel/src/recovery.rs`, `kernel/tests/recovery.rs`, `RecoveryOffer.tsx` and `RecoveryOffer.test.tsx` are the same from ffef215f to the head. `session_history.rs`, `App.tsx` and `recovery_crash.rs` are unchanged since ffef5945.
- **My read-part findings:**
  - A (lib.rs), B (rename), C (T-7's name), D (Cancel), G (README), H (mutation notes): settled at 66c94986. The words script confirms each. verify-mutation no longer lists the six src-tauri tests it listed at ffef5945.
  - E: settled by the class 9 rows K-C43 and S-11, both observed red under their mutations (section 3).
  - J: sent elsewhere by ADV-2026-11-28-17 item 4. The comments are in place, at `RecoveryOffer.tsx` lines 179 and 209.
  - F: sent by ADV-2026-11-28-17 item 5 (the harness stays). Read in section 7: every exit code matches its printed cause.
  - I: settled by Amendment 29 item 2.
  - M: settled at the port (section 7).
  - K: still open, for the merge check. Amendment 62 item 2 also records a class 8 after the fact.
  - The nit: superseded by ADV-2026-11-28-15 item 3.
- **The narrow reads:**
  - d54f74f9, D-1: settled at 409f0c1a (checked by script).
  - e164b31a: F1 to F3 sent to the fix piece, PR 375 (ADV-2026-11-30-25). F4 is known under that ruling, item 5.
  - 2b18cdad: F1 to F3 sent to the S3 node (ADV-2026-12-01-01 item 6; ADV-2026-12-01-03 item 7).
  - d59ac680: F1 to F3 settled at ea908c70. F4 ruled by ADV-2026-12-01-15 item 3 (M-K44L). F5 answered by item 7.
  - ffef215f: F1 settled at 8a6ab2d3 (section 2). F2 stands by ADV-2026-12-01-19 item 2 (section 8).

**2. The words**
- Script: D:/wt-data/recov/rp-1201/rp-04-words.mjs, 6415 bytes, sha256 8afb2c694a1419ea05089016efa42f7f746b1d876288230869174cb1c7e64a29, printed before it ran.
- Output: rp-05-words-out.txt. 20 rows are OK: the New is found once at the head, absent at ffef5945, and the Old is gone. The script exited 1 because 2 rows read BAD, and both are errors in my script, checked by hand:
  - ADV-2026-11-28-15 item 2, third string: the New is once in commands.rs. The Old I used as a stand-in was a call name, and it still occurs once, at `record_step` (commands.rs, line 200). The ruling says `record_step` is not changed, so that is correct.
  - D-4 (§15.4): my extraction kept a trailing space before the closing double backticks. The New is at `protocol/skp/SKP-V0.md`, line 1639 (found by grep).
- No `replay` (any case) is left in recovery.rs.
- **Checked by the script:**
  - ADV-2026-11-28-15 items 2 and 3 (all five fences and §10.3);
  - ADV-2026-11-28-17 item 2 (both fences) and item 3 (R-S13);
  - ADV-2026-11-29-01 item 7;
  - ADV-2026-12-01-19 item 1 (the comment line);
  - the architect's C-2, D-1 (three places), D-2, D-3 and D-4;
  - my A and G;
  - the narrow read's D-1.
- **Placement of F1's comment:** it is at SKP-V0 line 1562, after §13.3's last bullet. That is ADV-2026-12-01-19 item 1's fallback placement, which the commit message states.
- **Skipped, already checked:** ADV-2026-12-01-15 item 7's three fences, ADV-2026-12-01-18 item 4's two fences, and d59ac680's F1 to F3. The ffef215f narrow read checked them (WORDS-EQUAL). recovery.rs and tests/recovery.rs have the same blobs at the head. SKP-V0's only change since is 8a6ab2d3's two inserted lines.
- **Amendment 27 item 4, each string against the code:**
  1. First string (`error.rs`, line 312): `record` is bounded (`recovery.rs`, line 113), `file` is HISTORY or LOCATIONS, and every `rule` is a whole statement (lines 119 to 133, 652, 663, 697, 711). It names no act and is used by Recover and Discard. Holds.
  2. The rule (`recovery.rs`, line 663): reached only for a `remove_file` error that is not NotFound. `{e}` is the OS error text. Holds.
  3. The cut (line 858): set_len, seek or sync_all failed, so "did not complete" is true. adopt_new returns Err before `push` and the guard closes the open; adopt_bound returns before `push`. So "the record was not recovered" holds.
  4. Third string (commands.rs, lines 278 to 285): used at lines 303, 330 and 403, only when no recorder exists, so "cannot be used" holds. `record_step` keeps its old refusal.
  5. Fourth string (recovery.rs, line 414): returned only in the start arm, when `walk` set `unreadable`, before any record. The detail is `read_dir: ` plus the OS text, which names no path (K-C43 asserts this). Holds.

**3. Mutations at 8a6ab2d3**
- Means: rp-06-mutate.mjs, 3323 bytes, sha256 8d841593541e73aed6c121b383e7f312b8b949e658bf90c2a4d9a5af7ca06ca4. It checks that every anchor occurs exactly once before it writes anything.

| Mutation | Log | Narrowest test | Red where |
|---|---|---|---|
| M-K43 | rp-07 | K-C43 | tests/recovery.rs:979, step (3)'s refusal, as declared |
| M-K43-A | rp-08 | K-C43 | :967, step (1)'s assert_eq, as declared |
| M-S11 | rp-09 | RecoveryOffer.test.tsx | S-11 at 220:41, case 1's line, as declared; S-12a (252:60) and S-12b (266:86) also red |
| M-K44 | rp-10 | K-C44a + K-C44b | K-C44a at recovery.rs:1317, its first assertion, as declared. K-C44b red at round 1 of 200, listing 1 (`left: Ok(([], false))`), recorded as it fell, not a proof |
| M-K45 | rp-11 | K-C45 | recovery.rs:1367, first assertion, as declared |
| M-K46 | rp-12 | K-C46 | recovery.rs:1390, first assertion, as declared |
| M-K47 | rp-13 | K-C47 | tests/recovery.rs:1102, `Err("skp.recoverable_record_locked")`, as declared |
| M-K48 | rp-14 | K-C48 | :1126, `([], true)`, as declared |
| M-S12a | rp-15 | RecoveryOffer.test.tsx | S-12a alone, at 252:60, as declared |
| M-S12b | rp-16 | RecoveryOffer.test.tsx | S-12b alone, at 266:86, as declared |

- **Re-observed from my read part's table.** I chose these because the code under test or the test text changed since ffef5945. Each ran across the kernel's lib, recovery and recovery_crash binaries (src-tauri `--lib` for T-7):
  - K-C2 (the discard loop's rule string changed): rp-17. K-C2 at :309 as before. K-C46 at :1397 is also red, which is new and expected, since it discards.
  - K-C7 (way 1): rp-18. K-C7 at :376. K-C26 (:750) and K-C23 (:702) are also red. My form changes the product call, so the unit test K-C27 is not among them.
  - K-C26 (way 1): rp-19. :750, with K-C27 (:1193) and K-C37 (:298), the same set as before.
  - K-C37 (way 1, `twin_check`): rp-20. :298 (helper), as before.
  - K-C42 (C-1 reorder; the test's text renamed): rp-21. recovery.rs:1242, "nothing is left open". It was :1180 before; the line moved when tests were inserted above it.
  - T-7 (the test renamed): rp-22. T-7 at commands.rs:1089 and T-6 at page.rs:1513, as before.
- **Not re-run:** the other kernel, T and S rows. Their mutated lines and their tests did not change. RecoveryOffer.tsx's changes touch only the refused branch and the Cancel label; page.rs and lib.rs changed in comments only.

**4. The suites that start no app**
| Command | Log | rc | Summary |
|---|---|---|---|
| `cargo fmt --all -- --check` | rp-28 | 0 | empty |
| `cargo fmt --manifest-path frontends/shell/src-tauri/Cargo.toml -- --check` | rp-29 | 0 | empty |
| `cargo test --locked -p spatial-kernel -p spatial-skp --no-fail-fast` | rp-30 | 0 | 72 binaries, 642 passed, 0 failed, 49 ignored. The piece's binaries: spatial_kernel lib 201 passed / 1 ignored; tests/recovery.rs 30; tests/recovery_crash.rs 3; spatial-skp tests/fixtures.rs 32 |
| src-tauri `cargo test --locked` | rp-31 | 0 | lib 102 passed; main 0; sole_caller_scan 2 |
| shell `npm run verify` | rp-32 | 0 | typecheck, build, and the dev-origin, origin-event, adr-index, dist-clean and dist-notice checks PASS; vitest 134 files, 1713 tests passed; residency-trace 76/0; citation-integrity 30/0; export-elapsed 5/0; s5d-verdict 7/0; scratch-store 12/0 |
| node --test, scripts/plan, hooks, evidence | rp-33 | 0 | 623 pass, 0 fail |
| verify-cites | rp-34 | 0 | PASS (4328 files) |
| verify-quotes | rp-35 | 0 | PASS: 184 checked, 0 errors |
| verify-test-claims | rp-36 | 0 | PASS: 1069 claims |
| verify:plan (`scripts/plan/verify.mjs`) | rp-37 | 0 | PASS |
| verify-mutation `--base 97e2156d --head 8a6ab2d3` | rp-38 | 1 | read as a check that mutations are recorded, not as having run any |

- **verify-mutation:** 69 of 74 new tests have a recorded mutation. The 5 MISS lines:
  - four tests in `e2e/scratchStore.test.mjs`, which reached the branch through the merges of main (no first-parent piece commit touches the file);
  - the retitled `surfaceCompleteness.test.ts` test at line 205, the same MISS my read part saw.
  - None is a row of this piece.
- **The shell has no format-check script** in package.json and none in CI. I report its absence and ran nothing for it.

**5. §2.11's count** (`git diff --numstat 97e2156d...8a6ab2d3`, rp-23; groups in rp-24)
- kernel product 1,605 of 1,620. `store.rs`'s 2 lines are outside Amendment 62 item 2's three-file list; with them it is 1,607, still within.
- kernel tests 1,454 of 1,510.
- protocol 327 of 335.
- src-tauri 452 of 460.
- shell product 399 of 528.
- shell tests 503 by §2.11's list, or 521 with the three files, against 550. The two shell groups grew 3 + 13 = 16 since ea908c70, against 60; the tests group grew 13, against 42.
- conformance 138; literal 240.
- records 23 of 25.
- **e2e: over.** `recover.mjs` is 306 (288, plus d59ac680's net 18). The README is 10 lines of the piece's own; the command counts it as 30, because 20 lines came from main's merges. So 316 by the piece's own lines, 336 by the command, against 300. No amendment records it (finding N1).
- **The whole:** 5,497 lines over 46 files by the command on Part 1's files (5,477 without main's 20 README lines), against Amendment 21 item 2's 5,200 lines and 47 files. Files are within. The lines are past 5,200. Every group overrun but e2e is recorded (Amendment 22 item 2, Amendment 32 item 5, Amendment 62 items 2 and 3), and ADV-2026-12-01-18 item 2 moves the totals with them.

**6. CI**
- `gh run list` (rp-25) and `gh pr checks 370` (rp-26). At 8a6ab2d3, the pull_request runs are all success: Governance CI, Product CI shell (vitest, cargo test and the NSIS tauri build), DCO, Exposure scan, Rust fmt, Ported notices, and Product CI Rust workspace (windows, ubuntu and macOS each pass).
- The push runs: Ported notices success; Product CI Rust workspace "failure". Its windows and ubuntu jobs passed. Its macOS job was cancelled because no runner picked it up (check-run annotation, rp-27). Under ADV-2026-12-01-19 item 5 that is no result, and the macOS job of the PR run passed.

**7. The port and the series**
- **E-RECOVER meets §4's row (pu-03, rc 0):**
  - offered "[P6 placeholder] filter-zoned.parquet, last change Dec 1, 2026, 4:59 PM" (verbatim);
  - the filter and fill colour came back;
  - the next step's parent is the last kept id;
  - Discard: the folder is gone (`recover.mjs` checks `existsSync`, line 237).
- **The mutation (pu-06, App.tsx `steps: []`)** is the row's "the shell applies no returned steps". It was red at the RECOVER read-back, pu-08 rc 1. Its line begins, verbatim: `[RECOVER] FAIL (71394ms): the recovered workspace is not the filter and fill colour of the killed run`. That is where Amendment 65 declares it. App.tsx was restored, and its sha matches the blob.
- **M:** the Discard run's session log `pu-03-session-recover-1796140784.log`, line 5, verbatim: `1796140786639 info recovery-discarded kind=unsaved`. It is at `info`, after the Discard. That log's first four lines hold no `recovery-` line, and neither do sessions 1796140755 (RUN-1) or 1796140770 (RECOVER).
- **F:** each exit code matches its cause.
  - recover rc 0, with three PASS lines;
  - the mutation rc 1, with RECOVER FAIL, which is a step failure: not 2 (deadline) and not a setup failure;
  - second-open, project, reopen and admission rc 0, with no FAIL line;
  - the build rc 0.
- **F1's commit (8a6ab2d3)** changes only SKP-V0.md, by two added lines: the comment and a blank line. No e2e suite reads SKP-V0.md. The no-app `citationIntegrity.test.mjs` resolves cites into it, and it passed in rp-32.
- **The 22 suites not run again** (attributes, colour, command-bar, console, debug-session, export-view, filter, filter-panel, layout, open-fills-fit-view, pan-anchor, publish, recentre-crossing, recording, refusal-contract-baseline, regression, residency-harness, selection, source-changed, source-watch-idle, style, table): none of the corrections since 2b18cdad can change what they show.
  - Each launch's start list is on an empty store of its own, so the reply is empty with or without the gate.
  - The gate only orders this run's probes.
  - Way 1 changes a verdict only for an `unsaved-` record that this run does not hold, with a `<hex>` twin this run holds. A single-run suite has none, short of a failed removal.
  - The `logged` ref changes only a refused listing's log line, and none of these suites reads it.
  - The dev build still asks for the list twice, so `console`'s row counts are as before.
  - `recover.mjs`'s print runs only in `recover`.
  - SKP-V0 and the records are not run.

**8. The order (F2)**
- The ffef215f narrow read, section 2, proves "folder names, then this run's names" by the code: `recovery.rs`, lines 454 to 458 and 744 to 746, and `session_history.rs`'s moves under the state lock.
- Nothing since changes what it rests on. recovery.rs is the same blob (e015aef5) at ffef215f and at the head, and session_history.rs has not changed since ffef5945.

**9. The waits** (Amendment 56 item 3, against docs/01 at main d4118f7f)
- **Line 20 ("Never block the canvas"):** holds. The gate is waited on only inside `spawn_blocking`: `commands.rs`, line 308 (list), lines 361 and 383 (recover) and line 408 (discard).
- **Line 13 (principle 7, all operations cancellable):**
  - The list and Discard were already declared not cancellable (SKP-V0 lines 1560 and 1635).
  - For a null-dataset Recover, a cancel that arrives during the gate wait meets no key, because `begin_open` comes later (recovery.rs, line 902). That window existed before for the probe and the read; the gate makes it longer.
  - It is stated in the form by ruling (ADV-2026-12-01-11 item 6), not in SKP-V0. SKP-V0 §14.3 (line 1598) says "A cancel the call sees …" (a verbatim fragment), which stays literally true.
- **"Each can wait for one listing":** incomplete; see N2.

**10. The posture** (ADV-2026-11-29-06)
- **(a), the piece:** changes nothing.
  - It adds no grant, network, socket, credential, telemetry or predicate path.
  - A listing, a Recover and a Discard each leave a Console row (class A, `surfaceRegistry.ts`, lines 94 to 96). Discard also writes one session line, and a refused Recover or listing writes one line.
  - Text read from a record is bounded before it is shown or logged.
  - What would refute this: a reading of docs/09 line 5 under which a Recover must leave more than its Console row.
- **(a), the corrections:** changes nothing. One more log line in a refused case, and no line removed.
- **(a) as one sentence:** "The recovery offer adds no grant, network path, socket, credential, telemetry or predicate path; every list, Recover and Discard leaves its Console row and Discard also a session line, so it changes nothing that docs/09 covers, unless docs/09 line 5 is read to require more than the Console row for a Recover."
- **(b), the piece and the corrections:** changes nothing.
  - SKP-V0 §13.5, §14.5 and §15.5 (lines 1570, 1616 and 1643) say each command opens no stream and mints no ticket. ADR-019 line 44 is untouched.
  - No `protocol/data-plane` file and no origin code is in the diff (ADR-020 line 57).
- **(c), the piece:** changes. Three commands the page may call are added: `list_recoverable`, `recover_session` and `discard_recoverable`, in `generate_handler!` at `frontends/shell/src-tauri/src/lib.rs`, lines 635 to 637.
  - `capabilities/` (default.json) and tauri.conf.json are not in the diff.
  - These are the piece's three commands, for the human's word (ADV-2026-12-01-19 item 6).
- **(c), the corrections since my read part:** changes nothing. `session_store_unusable` (commands.rs, lines 278 to 285) changes only the refusal's message.

**11. Verdict: PASS WITH NOTES.** There is no Correctness or Evidence finding. These three Documentation findings must be fixed before the merge:
- **N1 (Documentation; record only, no code change):**
  - The e2e group is 316 by the piece's own lines (336 by §2.11's command) against its figure of 300.
  - It went over at d59ac680 (`recover.mjs`, net +18), and no amendment records class 8 for it.
  - Under round 25 item 2 a full-form §7 overrun has to be recorded as class 8. §2.11 and §7 must not be edited to fit.
  - Fix: one amendment line recording class 8 for e2e. The closing amendment gives the count at the final head, says whether main's 20 merged README lines are counted, and names `store.rs`'s group.
- **N2 (Documentation; ruled text, no words proposed; no code change):**
  - ADV-2026-12-01-11 item 6, as restated in Amendment 56 item 3, says a listing, a Recover and a Discard "can each wait for one listing".
  - In the code, a caller waits for whichever entry point holds `GATE`. That can be a listing, a Recover from its probe through its twin check, or a Discard from its probe through its removals (`recovery.rs`, lines 563 to 611, 644 to 669 and 685 to 706).
  - `std::sync::Mutex` grants no order, so a caller can wait for more than one holder in turn.
  - The clause is incomplete, not untrue. No product text claims a bound: GATE's doc, lines 62 to 67, states none.
- **N3 (Documentation; ruled text, no words proposed; no code change):**
  - The F1 comment (SKP-V0 line 1562) begins "The bullet's first sentence…" (verbatim fragment).
  - In the fallback place, after §13.3's last bullet, the nearest bullet is "Not cancellable, no progress", so a reader of the source cannot tell which bullet is meant.
  - It is the advisor's words and placement, so I report it only.

**Notes, not findings:**
- The `recover_session` doc line at `kernel/src/recovery.rs`, line 677 (C-2's words) runs past 100 columns. rustfmt passes.
- The `recover.mjs` failure print uses `JSON.stringify` in a harness report, not on a data path (ADR-004 is not touched).
