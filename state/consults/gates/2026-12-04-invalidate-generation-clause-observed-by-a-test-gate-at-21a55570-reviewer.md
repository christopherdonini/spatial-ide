# invalidate-generation-clause-observed-by-a-test: the reviewer's gate at 21a55570, the reviewer's report

*The reviewer's final message, filed by the custodian byte for byte with the two-space indent the harness adds removed (14212 bytes, sha256 2ee497ab1417243ab76a6f58e0001b4bc3738375c3a47bdccaac912587a4f7c9). It was dispatched before 2026-12-04T15:45:37Z and its message was received before 2026-12-04T15:52:44Z (date -u, the hold note). By the facts script (ADV-2026-11-26-02), its records from 2026-12-04T15:45:30.405Z to 2026-12-04T15:50:17.859Z, 50 on claude-opus-5-5; its calls: Bash 46, Read 10, Grep 2, SubagentHandback 1. The gate is the piece's only one, the reviewer alone on its five-line form (`governance/forms/kernel/INVALIDATE-GENERATION-CLAUSE-OBSERVED-BY-A-TEST-PREREGISTRATION.md`). Its notes N1 to N4 ask no change before the merge; N3 lies outside the piece and goes to the ledger.*

---

VERDICT: PASS — cut/invalidate-generation-clause-observed-by-a-test @ 21a55570239af301155d35bc5bfd68fa4186fd97 (base 9abd40b221bdab875b1d725225ef543bc281a16c). The test matches the form byte for byte, and it fails under the mutation that drops the generation clause. I re-observed that failure myself. Nothing blocks.

Pre-check: HEAD is 21a55570239af301155d35bc5bfd68fa4186fd97 and the porcelain was empty at the start, after the restore, and at the end.

**1. The form's facts, read against the code at 9abd40b2.** kernel/src/skp.rs has the same blob (ff68d894) at the base and at the head. `git diff --quiet 04fd30a8 9abd40b2 -- kernel/src/skp.rs kernel/tests/session_generation.rs` gave 0, so the form's drafting base holds.
- F1: confirmed, with one small correction. `TicketLiveness` derives Debug, Clone, Copy, PartialEq and Eq: more than the form lists, which changes nothing. `EndReport` derives nothing. `begin_close` is pub(crate) and `prune_locked` is private.
- F2: confirmed. `prune_locked` keeps an attribution only while it is within TICKET_TTL plus TERMINAL_ENTRY_MAX_AGE (30 s + 300 s) and its generation is the dataset's live one. It is the first step under the lock in `live_generation`, `attribute_ticket`, `attributed_ticket_count`, `ticket_liveness`, `dead_ticket_count` and `ended_reason`.
  - Once the second mint has made generation 2 live, any of those six would drop sh_a1, which sits under generation 1, by condition 2.
  - `forget_dataset` never calls `prune_locked`, but drops the dataset's attributions by its own retain. `begin_close` does not prune.
  - `invalidate` calls `prune_locked` in its no-live arm, and in its live arm only after it has collected `ended` and inserted into `dead_tickets`.
- F3: confirmed. `mint_for_open` prunes first, then increments `next` and inserts the live entry. At that prune generation 1 is still live, so sh_a1 survives.
- The test's calls between the second mint and `invalidate`: there are none. A `let report = g` binding is not a call on the registry. Nothing in the test can sweep the old attribution before `invalidate` runs. The age bound of 330 s cannot fire within an ordinary run (the test finishes in milliseconds).
- F4: confirmed by reading and by both runs (checks 7 and 8).
- F5: confirmed. The callers are listed by test name: five for `attributed_ticket_count`, two for `dead_ticket_count`.
- F6: confirmed. The comment is eight `///` lines with a blank line above them. It names 2a6adbb10d2ab8bc65e3a3ab8fb9ae057683afcf, says the mutation fails nothing, and its last line matches the form.
- F7: confirmed with one note. The imports are as stated. The file's older mutation notes (the "Mutation recorded in-source" ones) name the 7-hex `12ccbeb`. The later RECORDED MUTATION paragraphs name 40-hex commits. So the form's account of the convention is the later convention, not the whole file's. The verify-mutation header says what the form says it does (the name within 500 characters of "mutation" in the changed test file).
- F8: confirmed. product-ci-rust.yml runs on pull_request and push for `kernel/**`, with a matrix of windows-2022, ubuntu-24.04 and macos-latest, and runs `cargo test --workspace --locked`. rust-fmt.yml triggers on `**/*.rs`.

**2. Scope and size.** The whole diff is one file, kernel/tests/session_generation.rs, at 41 lines added and 0 deleted (numstat). That is inside the declared 60 and the ruling's limit of 150. There is one commit (21a55570) on top of the base. `git diff --quiet base HEAD -- Cargo.lock` gave 0, and the same for kernel/src/skp.rs gave 0.

**3. The text against the form.** I checked this by script, D:/wt-data/igc-gate/g-01-text.mjs. It does four things:
- It extracts the form's two rust blocks by regex and substitutes `<base>` (one occurrence, in block 2) with 9abd40b221bdab875b1d725225ef543bc281a16c.
- It builds the expected head from `git show 9abd40b2:kernel/tests/session_generation.rs`: block 1 goes directly before the anchor line pair (`#[test]` plus the `invalidate_returns_exactly_…` signature), and block 2 plus one blank line goes directly before the doc comment of `forget_dataset_removes_…`.
- It compares the result with `git show HEAD:kernel/tests/session_generation.rs`. They are equal byte for byte (32041 bytes each), with no CR.
- Separately: the eight lines, the sentence and the anchor are contiguous in the head; the test appears once and is preceded by the closing brace and a blank line, then followed by a blank line and the forget doc; the longest added line is 97 columns.

**4. The test's working.**
- Steps in order: `GenerationRegistry::new()`, mint ds_a, attribute sh_a1, mint ds_a again, then `invalidate`. There is no call on the registry between the second mint and `invalidate`.
- Assertions, as ADV-2026-12-04-30 item 5 names them: the `expect` on `invalidate` returns the report; the report's tickets are empty; `ticket_liveness("sh_a1")` is `Unknown`.
- It reaches the clause. With `*tg == g` dropped, the filter collects sh_a1 and assertion 2 fails (check 8).
- No helper, fixture, sleep, retry, skip or `#[ignore]` is added. The added text holds none of these words, case-insensitive: duration, rate, perform, sleep, retry, ignore, skip, fixture, Instant, thread.
- It calls neither `attributed_ticket_count` nor `dead_ticket_count`.

**5. The comments and the claims.**
- The added sentence and the new doc comment state only the registry's rule and how the test reaches it. Each clause is true against the code: which methods prune first, that the second mint prunes before it inserts, that the neighbouring test does not reach the clause (it passed under the mutation in my run), and that the test calls neither instrument. Nothing is said about the product's behaviour, and nothing goes past the form's "May claim".
- The RECORDED MUTATION paragraph names:
  - the change: `*tg == g` dropped, `d == dataset` kept;
  - the commit: 9abd40b2, whose skp.rs blob ff68d894 equals the head's, which is the blob the mutation was applied to;
  - the test by name;
  - the outcome by the assertion's message, with `left: ["sh_a1"]`.

  `node scripts/plan/verify-mutation.mjs --base 9abd40b2 --head HEAD` gives PASS: one new test, with a mutation recorded by name. That is the heuristic only, not an observation.

**6. Format.** `rustfmt --edition 2021 --check kernel/tests/session_generation.rs` exited 0.

**7. The run at the head, re-observed once in one shared hold** (log g-02-run.log). spatial-kernel was recompiled from the restored source, because the target held the worker's mutated build: "Finished … in 18.28s". The result, verbatim: `test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s`, then `rc=0`. The new test is ok.

**8. The mutation, re-observed.**
- cp of kernel/src/skp.rs to D:/wt-data/igc-gate/g-04-skp-orig.rs: sha256 fa5020d1a45ad58f0e873a1e7f2ba0cb2a3bec85cee616d0409b51d993a2aabc, the same as the head.
- I made the change with one anchored node one-liner (exactly one occurrence, or exit 1). It printed "applied" and rc 0, and the diff was the one line, line 798 in `invalidate`.
- The run in one hold (g-05-run.log) gave rc=101. The only failure was `invalidate_leaves_out_a_ticket_of_the_generation_a_second_mint_replaced`, panicking at kernel\tests\session_generation.rs:217:5 with, verbatim: `assertion `left == right` failed: the report holds no ticket of the replaced generation` / `  left: ["sh_a1"]` / ` right: []`. 12 passed, 1 failed. `invalidate_returns_exactly_the_tickets_of_the_generation_it_ended` passed.
- The build gave two unused-variable warnings (`tg`, `g`), which the mutation causes.
- Restore: cp back, sha256 fa5020d1… matches the head, `git diff --exit-code 9abd40b2 -- kernel/src/skp.rs` gave 0, and the porcelain is empty.
- This is identical to the worker's a-03-run.log: same test, line, message, left and right values, the same 12 passed / 1 failed and rc=101.

**9. The worker's runs and departures.**
- a-01-run.log ends with 13 passed, 0 failed, and rc=0.
- a-03-run.log ends with rc=101 and the one failure the form predicts.
- a-01's wall time is 2026-12-04T15:20:18Z to 15:29:10Z, which is 8 min 52 s. That was a cold build: cargo says 8m 51s.
- a-02-skp-orig.rs hashes to blob ff68d894 / sha256 fa5020d1…, the head's. a-02-m1.mjs is anchored and checks the occurrence count.
- `timeout 300 node scripts/plan/verify-cites.mjs` gave rc 0: PASS across 4504 files with 411 advisories, the same as a-04-cites.log.
- The departures:
  - The `{ …; }` group ran in the same shell. Both hold files show a matched MACHINE_HOLD / MACHINE_RELEASED pair.
  - Reading the hold file and grepping the log mid-run changed no output. Both logs are complete and end in rc lines.
  - I printed the diff the worker's report left out (above).

  None of them weakens the evidence. My own runs at the head and under the mutation stand in for the worker's in any case, and they agree with them.

**10. The posture (ADV-2026-11-29-06 item 2).**
Posture (a): changes nothing. The diff is test code in kernel/tests only. docs/09 covers local-first posture, grants, threats, the data plane's loopback socket, predicate admission and telemetry, and the diff touches none of them.
Posture (b): changes nothing. No line of kernel/src, protocol/ or the data plane changes. `ticket_liveness`, which the redemption path (ADR-019) calls, is only read by the new test through its existing public method, and ADR-020's origin admission is untouched.
Posture (c): changes nothing. No command and no file under frontends/shell/src-tauri/ changes. capabilities/default.json still grants core:default, opener:default and dialog:default.

**FINDINGS**

Correctness: none. Evidence: none. Architecture: none. Documentation (must-fix before the merge): none.

Notes (none must be fixed before the merge):
- N1 (Documentation, form fact; words only; the form is append-only, so no edit is asked). F1 under-lists `TicketLiveness`'s derives. F7 describes the later RECORDED MUTATION convention, while the file's three oldest notes name the 7-hex `12ccbeb`. Neither changes the work. They are recorded here.
- N2 (Evidence, shape; no change asked; the ruling fixed the three assertions). `attribute_ticket`'s answer is not asserted, as the form explains. A future regression that made that call return false would leave this test passing without reaching the clause. Today, the mutation's `left: ["sh_a1"]` shows the attribution landed.
- N3 (outside this piece's scope; for the ledger, not this PR). The module comment of kernel/tests/session_generation.rs says no duration word appears in the file. At the head, `touch_modification_time` uses `std::time::Duration::from_secs(120)`. This predates this diff and the new test adds no such word.
- N4 (record). The commit carries a Signed-off-by trailer that a-05-msg.txt does not hold, so it was added at commit time and not typed into the message file. 9abd40b2, 8012634e and da75bc49 on main carry one too. I copy no email here.

**Files read:**
- D:/wt-data/igc/ref/INVALIDATE-GENERATION-CLAUSE-OBSERVED-BY-A-TEST-PREREGISTRATION.md (14216 B, sha256 3d75d4b5…e83, as briefed)
- D:/wt-data/igc/ref/ADV-2026-12-04-30.md (6858 B, sha256 487b3657…31e, as briefed)
- D:/wt/igc/kernel/tests/session_generation.rs, whole
- D:/wt/igc/kernel/src/skp.rs: `GenerationRegistry`, `GenerationState`, `NotLive`, `TicketLiveness`, the whole impl, `EndReport`, the TICKET_TTL / TERMINAL_ENTRY_MAX_AGE constants
- D:/wt/igc/scripts/plan/verify-mutation.mjs, header
- D:/wt/igc/.github/workflows/product-ci-rust.yml (header, triggers, matrix, test steps); rust-fmt.yml (paths)
- D:/wt/igc/kernel/Cargo.toml (grep only)
- D:/wt/igc/docs/09_Security_and_Privacy.md, whole
- docs/adr/ADR-019 (Decision, Consequences); docs/adr/ADR-020 (Decision, Consequences)
- frontends/shell/src-tauri/capabilities/default.json; a count of tauri::command attributes (19)
- D:/wt-data/igc/: a-01-start.txt, a-01-end.txt, a-01-hold.txt, a-01-run.log, a-02-m1.mjs, a-02-skp-orig.rs (hash only), a-03-start.txt, a-03-end.txt, a-03-hold.txt, a-03-run.log, a-04-cites.log (head and tail), a-05-msg.txt
- my own g-01 to g-06 files

**Commands run (all from D:/wt/igc, with the brief's TMP/TEMP and target):**
1. rev-parse HEAD; status --porcelain; mkdir: 0, 0, 0
2. sha256sum/stat of the refs; git diff base HEAD; numstat; log base..HEAD: 0
3. grep constants; sed of the verify-mutation header; head of product-ci-rust.yml: 0
4. grep of workflow triggers and matrix: 0
5. grep Cargo.toml/cfg; sed of workflow sections: 0
6. wrote g-01-text.mjs by a quoted heredoc and ran it with node: 0
7. git diff --quiet for Cargo.lock / skp.rs / 04fd30a8..base: 0/0/0; merge-base; rev-parse of the blobs; rustfmt --check: 0
8. ls and cat of the worker's small files: 0
9. cat a-02-m1.mjs, sha256 of a-02-skp-orig.rs, cat a-03-run.log, grep a-01-run.log: 0
10. grep a-01; head and tail of a-04; df -m /c /d (C: 50026 MB, D: 58904 MB): 0
11. hold + `timeout 2700 cargo test -p spatial-kernel --test session_generation` > g-02-run.log, in the background: exit 0
12. wc/ls posture files; sed of ADR-019/020 and the capabilities file: 0
13. `timeout 300 node scripts/plan/verify-cites.mjs` > g-03-cites.log: rc 0
14. sed of g-02; cp skp.rs to g-04-skp-orig.rs; sha256; df (C: 50026 MB, D: 58904 MB): 0
15. node anchored one-liner (the mutation): rc 0; git diff showed one line
16. hold + the same cargo command > g-05-run.log, in the background: exit 101
17. read g-05: 0
18. cp restore; sha256; git diff --exit-code base -- kernel/src/skp.rs: 0; porcelain empty
19. `node scripts/plan/verify-mutation.mjs --base 9abd40b2 --head HEAD` > g-06: rc 0; trailer counts
20. git hash-object of a-02-skp-orig.rs; log -1 of HEAD: 0

**Hold lines, masked:**
- g-02-hold.txt: MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:<pid> also=bash.exe:<pid> (…); MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FF (cores 0-7)
- g-05-hold.txt: the same pair.

No exit codes from 96 to 99.

REPORT PATH: state/consults/gates/2026-12-04-invalidate-generation-clause-observed-by-a-test-gate-at-21a55570-reviewer.md

No call was refused.
