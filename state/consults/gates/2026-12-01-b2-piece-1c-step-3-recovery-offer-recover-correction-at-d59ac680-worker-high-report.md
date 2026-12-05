# b2-piece-1c-step-3-recovery-offer: the worker-high's report of recover's correction, at d59ac680 (Amendment 56)

*Filed by the custodian from the worker-high's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The worker-high (claude-sonnet-5-5) was dispatched as logged at 2026-12-01T12:12:14Z, and its report was received before 2026-12-01T12:44:11Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T12:12:06Z to 2026-12-01T12:43:14Z, 159 on claude-sonnet-5-5; its calls: Bash 94, Edit 48, Grep 6, Read 44, SubagentHandback 1, Write 8; 47 of its calls name the main checkout only as the shell's starting folder. 13326 bytes, sha256 f4a9fe380ac9f8d3ec04d755fd2c18f818ba4d57b66938be477d630f9d61f33b. Its words are the worker-high's.*

*The custodian's check, by git: the branch's head on origin is d59ac680200dafb23ac1cfdb1288831163ea31a7, whose parent is 5a00f4c01d718657e4fa2354f316c995ac2fb1f7, whose parent is 2b18cdad1a41a6836a17be44982c51cfdb17447f; the two commits change the six files the brief names and no other, 240 lines in and 9 out by numstat.*

---

PUSHED: d59ac680200dafb23ac1cfdb1288831163ea31a7

One departure needs a ruling: in `recover_session` and `discard_recoverable` the gate is taken before `reserve`, not "from the probe" (departure 1). SKP-V0 did not seem to ask for a version line (departure 2). Both are for the advisor.

**Checks before (WHERE)**
- HEAD was 2b18cdad1a41a6836a17be44982c51cfdb17447f, and porcelain was empty.
- The six files' sizes and sha256 all matched the brief.
- `where clang-cl` printed `C:\Program Files\LLVM\bin\clang-cl.exe`.
- The brief said `$'\r'` counts; Bash collapsed them. `git ls-files --eol` shows the index and the working copies as LF.

**Commits and push**
- Red: 5a00f4c01d718657e4fa2354f316c995ac2fb1f7, `test: the recovery offer: the gate's proofs, red with the gate declared and not taken (K-C44a, K-C44b, K-C45, K-C46, S-12; Amendment 56)`.
- Green: d59ac680200dafb23ac1cfdb1288831163ea31a7, `fix: the recovery offer: one gate for the process, so this run's listings, Recover and Discard never read each other's lock (Amendment 56; ADV-2026-12-01-10, -11)`.
- Both were made with `git commit -s -F`. Each message file holds only the subject, a blank line and the Co-Authored-By line.
- Push output: `2b18cdad..d59ac680  cut/b2-piece-1c-step-3-recovery-offer -> cut/b2-piece-1c-step-3-recovery-offer`.

**Final checks**

| Check | Result |
|---|---|
| `cargo fmt -p spatial-kernel -- --check` | exit 0 (after `cargo fmt`, see departure 3) |
| `node scripts/plan/verify-cites.mjs` | exit 0, "verify:cites PASS" (log c-10-verify-cites.log) |
| `git diff --numstat 2b18cdad HEAD` | six files only |

Numstat:
```
19 1 frontends/shell/e2e/recover.mjs
17 1 frontends/shell/src/project/RecoveryOffer.test.tsx
1 1 frontends/shell/src/project/RecoveryOffer.tsx
161 4 kernel/src/recovery.rs
41 1 kernel/tests/recovery.rs
1 1 protocol/skp/SKP-V0.md
```

**The design and the departures**
- **The gate:** one `static GATE: Mutex<()>` in `kernel/src/recovery.rs`, taken with the file's `lock` helper in the three entry points only, never inside `walk` or `dedupe`. K-C27 is untouched and green.
  - `list_recoverable`: after the catalog check and before the state lock, dropped just before "Every lock is released". That covers both arms.
  - `recover_session`: dropped right after the twin check, before the open.
  - `discard_recoverable`: dropped right after `drop(file)`.
- **Departure 1.** In `recover_session` and `discard_recoverable` the gate is taken before `reserve`, not from the probe.
  - Why: the only blockable point inside the three entry points is the state lock. In both, `reserve` is the first state-lock use. With the gate after `reserve`, the gated section holds nothing a test can stop on without a pause hook, and then K-C45 and K-C46 could not be proven by a red that is certain.
  - Order stays gate then state lock on every path. Nothing takes the gate while holding the state lock. The gate is not held across the open, and `Reservation::drop` runs after the gate is released.
  - It is one line each to move if the advisor wants the gate after `reserve`, but K-C45 and K-C46 would then lose their shape.
- **Departure 2, SKP-V0 version line.** I judged that SKP-V0's practice does not ask for one, and added none.
  - §8 says earlier entries are never rewritten, and its "Note … (no literal change)" entries cover merged versions.
  - `skp/0.18` is not on origin/main (grep count 0). The `skp/0.18` entry itself was already corrected in place by 66c94986 with no note.
  - The `skp/0.18` entry carries no row-level "when" words.
  - If the advisor reads the practice otherwise, the line would be a `### Note: …` entry for the §14.4 row (2026-12-01; no literal change). I did not write it.
- **Departure 3.** The red commit's test text was not rustfmt-clean. `cargo fmt` then reformatted two `assert!` calls in the test module, and that formatting is in the green commit.
- **Departure 4.** K-C44b has no `#[ignore]` and no timing. Its Barrier is a release point, not a sleep.
- **Departure 5.** The mutation script and the words script wrote size and sha256 before running, but in the same Bash call as the run, not in an earlier call.

**Caller grep.** `GATE` and `lock(&GATE)` have product callers in `list_recoverable`, `recover_session` and `discard_recoverable`. No new `pub` item, option or callback. The tests use only `GATE`, `recorder.state` and `rig`, all private to the file's own test module. The test seam is the state lock, which each entry point already takes after the gate.

**Pre-gate self-check (the four failure classes)**
- Cross-module code uses real interfaces: no module boundary is crossed beyond the existing ones.
- Completion claims point to evidence: the logs named below.
- User-facing messages: none changed. Only the e2e failure print was added.
- Required tests reach their intended assertion: each proof is red at the `seen` assertion, or at the equality assertion for K-C44b and S-12.
- I ran as Sonnet 5.5, with no override and no handoff.

**Red commit**

Logs are in D:/wt-data/recov/corr-1201.

c-01-red-lib.log (`--lib recovery`, exit 101; 3 passed, 3 failed, 30.38 s). Failing assertions, verbatim from the log:
- K-C44a: `thread 'recovery::tests::a_listing_takes_the_gate_before_it_probes_a_record' panicked at kernel\src\recovery.rs:1301:9: a start's listing takes the gate before the state lock, and so before any probe`
- K-C45: `thread 'recovery::tests::recover_takes_the_gate_before_it_probes_the_record' panicked at kernel\src\recovery.rs:1345:9: Recover takes the gate before its reservation, and so before its probe`
- K-C46: `thread 'recovery::tests::discard_takes_the_gate_before_it_probes_the_record' panicked at kernel\src\recovery.rs:1368:9: Discard takes the gate before its reservation, and so before its probe`
- The source lines are the `assert!(seen, "…")` calls in the diff above. K-C27 and K-C42 and the session_history unit test passed.

c-03-red-test.log (`--test recovery`, exit 101; 27 passed, 1 failed). K-C44b was red at its first round:
```
thread 'two_listings_of_one_run_released_together_each_offer_the_record' (48848) panicked at kernel\tests\recovery.rs:1035:13:
assertion `left == right` failed: round 1 of 200, listing 1: the record is offered
  left: Ok(([], false))
 right: Ok((["unsaved-2ed558d07c72f8b842aa21a8930e0d6b"], false))
```
All 27 other tests in that file were green, as before.

c-04-red-vitest.log (exit 1; 8 passed, 1 failed):
```
AssertionError: one refused list writes one line: expected [ { …(2) }, { …(2) } ] to deeply equal [ { …(2) } ]
 ❯ src/project/RecoveryOffer.test.tsx:252:60
```
The line there is `expect(mocks.logs, "one refused list writes one line").toEqual([…])`. The precondition `expect(mocks.listed…).toEqual([null, null])` passed first. The `recover-list-refused` line was written twice.

**Why each red under its mutation does not depend on timing**
- **K-C44a, K-C45, K-C46:**
  - The test holds the recorder's state lock, runs the call on a second thread, and polls `GATE.try_lock()` until it sees it taken. Every entry point takes the gate immediately before the state lock, so in the green build the call stops at the state lock already holding the gate.
  - When the gate is not taken, the gate is never seen taken, and the assertion fails after the 10 s bound at every run.
  - Nothing in the red depends on how threads fall. The 10 s bound only decides how long the red takes.
  - The only wait that could fail the green is the call getting scheduled within 10 s.
  - The three tests share the process gate, so they take a test-only `ONE_AT_A_TIME` mutex.
  - The shape is not the ruling's "records held, gate cannot be taken, then dropped". No product point can be stopped on after the probes. This shape proves the gate is held before the first probe and free at return. It does not prove the gate is released only after the records drop. That would need a mutation outside the row's four.
- **S-12:** the strict-mode double effect and the microtask order in the mocked client are deterministic. Without the `current` read, both rejections log, so the line count is two every time.
- **K-C44b:** not the row's proof, as ruled.

**Green runs**
- **Whole crate** `cargo test -p spatial-kernel` (c-06-green-kernel.log): exit 0. Every `test result:` line is `ok`, with 0 failed. The lib line is `201 passed; 0 failed; 1 ignored`. The `--test recovery` binary line is `28 passed; 0 failed`. The three unit proofs, `two_listings_of_one_run_released_together_each_offer_the_record`, K-C27 and K-C6 all passed.
- **`npm run verify`** (c-08-green-verify.log): exit 0, `Test Files 134 passed (134)`, `Tests 1712 passed (1712)`.
- **The `--lib recovery` and vitest runs** were run only red and under mutation, plus inside the two runs above.
- `git status --porcelain` was clean after the green commit.

**Mutations**
- **Script:** c-07-mutate.mjs, 3081 bytes, sha256 b3903d184de0b2a22a607589014f2f1bf1b3eb4637668f45cde72347843cb57a. It checks the working file against `git show HEAD:<path>`, saves a copy named `c-07-<M>.orig`, and requires each Old to occur once. `restore` writes the saved bytes back and compares sha256. Each mutant was run once.
- **kernel/src/recovery.rs** is 67633b1c5f0f933a9e180da62b3be7e3f3a54eafd9c8d10b7e6bd65553653c4f before and after each of the three kernel mutations (restore printed MATCH each time).
- **RecoveryOffer.tsx** is 8b8a2aaf66cc53d8b0575367782de85336c0232aff06c1788b7c5d1fb22eeb54 before and after M-S12.
- **After each restore** `git status --porcelain` printed nothing.

| Mutant | Change | Mutant sha256 | Result |
|---|---|---|---|
| M-K44 | `let gate = lock(&GATE);` and `drop(gate);` removed in `list_recoverable` | 56336d3f789a1ab48d135b5bfdc11231dd0ac2886c2611b3e8c09b870078bacb | `--lib recovery` (c-11-mk44-lib.log, exit 101): K-C44a red at `recovery.rs:1309:9: a start's listing takes the gate before the state lock, and so before any probe`; the other 5 green. |
| M-K45 | the same two lines removed in `recover_session` | 53cc53883de0fe119ca1408e52e3f16cc3e605cc3030439bbf8e15a337eee589 | `--lib recovery` (c-13-mk45-lib.log, exit 101): K-C45 red at `recovery.rs:1359:9: Recover takes the gate before its reservation, and so before its probe`; the other 5 green. |
| M-K46 | the same two lines removed in `discard_recoverable` | 6bc3a3eb2c683a8d0e7080f3454aaa1fe1c25d5d01552c0af3aadf3859aeb6e1 | `--lib recovery` (c-14-mk46-lib.log, exit 101): K-C46 red at `recovery.rs:1382:9: Discard takes the gate before its reservation, and so before its probe`; the other 5 green. |
| M-S12 | `!current \|\|` removed from the refused branch | 587ea959aae44de43ed8c5a0c2e96584e2b32c5281236d2ef73e572251797957 | vitest (c-15-ms12-vitest.log, exit 1): S-12 red at `RecoveryOffer.test.tsx:252:60`, "one refused list writes one line" with two lines received; 8 passed, 1 failed. |

- **M-K44, `--test recovery`** (c-12-mk44-test.log, exit 101): K-C44b was red, at round 1 of 200, listing 0 (`left: Ok(([], false))`, record missing). The other 27 were green. This is recorded as it fell and is not the row's proof.
- No proof stayed green under its mutation.

**The words** (byte-copied by c-02-words.mjs from the filed ADV-2026-12-01-11, no hand edit)

| Place | Old count before | New count after | Old bytes sha256 | New bytes sha256 |
|---|---|---|---|---|
| Header of `recovery.rs` (item 2) | 1 | 1 | dc6411c1…acd7 | 1f91a0bc…d023 |
| Comment above `twin_check` (item 3) | 1 | 1 | 668f4cc3…c651 | 48fcc849…46d7 |
| SKP-V0 row for `skp.recoverable_record_locked` (item 4) | 1 | 1 | 3f14b93d…8c82 | cbbe5858…bf2e or the full 64 hex in c-02-words.mjs output |

- After the script, Old occurred 0 times and New once in each place.
- Item 2: two whole lines went and seven came. Item 3: two whole lines went and two came.
- SKP-V0's other three "another run" lines were not touched.
- `error.rs` and `formatRefusal.ts` were not touched.
- Full hashes: the item 2 New is 1f91a0bc3200aa9dcd5b1671742b0f9aa996874dd1cb1e2eb94823c8f771d023; the item 3 Old is 668f4cc30f36ce96a2e66608d6f27edb82adcaf5277a8e134fa53f911d96c651; the item 4 New is cbbe5858870927165269bce0bd3ee998d52190f16cde502cb8a19be55af3661f.

**Shell and e2e**
- `RecoveryOffer.tsx`: only `if (!current || !(e instanceof SkpCallError)) return;`.
- `recover.mjs`: a new `listRecoverableRows(page)` and a failure branch in `readOffer` that prints the Console's `list_recoverable` rows with their outcomes before the same throw. No assertion changed.
- `node --check` passed. I did not start the suite.

**df, in MB free (C: / D:)**
- Before the first hold: C 41139 / D 42358.
- After the whole-crate build and test run (c-06): C 41123 / D 32038. That run used about 9.5 GB on D:.
- Before and after the later holds (verify, the four mutation runs): C 41086 to 41085 / D 32050 to 32037. D: stayed above 30720.
- Remaining free space on D: is close to the floor. Sweep merged worktrees before the next heavy run.

**Stops:** none. No other test changed. K-C27 and K-C6 were not touched and stayed green.

**Not done, off-scope:**
- The twin-check node (`recovery-candidate-check-reads-this-runs-record-as-locked`) and the P6 words in `error.rs` and `formatRefusal.ts`.
- The e2e suites that read an offer, which the port reruns.
- The reviewer's narrow read.
