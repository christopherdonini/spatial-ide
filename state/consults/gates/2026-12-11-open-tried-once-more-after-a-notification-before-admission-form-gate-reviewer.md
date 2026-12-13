# The retry form: the reviewer's form gate at 685bdbe9: FAIL on words (EV1 to EV4); A1 to the advisor; D1 to D5; the seven answers; an Amendment 2 proposed

*Filed by the custodian. The report of the reviewer (Opus), the form gate of the node, attempt 1, on the form with Amendment 1 at main 685bdbe9 (ADV-2026-12-11-04 item 6), read only, in a read worktree at that commit; by the facts script its first call was at 2026-12-11T02:10:39.056Z and its last at 2026-12-11T02:24:38.499Z, on claude-opus-5-5 alone, its calls Bash 150, Read 34, SubagentHandback 1; the 75 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-11T02:26:18Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (34377 bytes, sha256 0a5f12a67ee8b4ccfc8d8b2d25c7f20d5eb88edcbaead3e19f41031728170438). Nothing is changed. The report discloses one write outside the checkout, a scratch file under Git Bash's temporary folder, and read-only commands outside the brief's list.*

*Gate-log row 1069, FAIL, attempt 1. Its findings and its proposed words go to the advisor before any commit, with the architect's (row 1068): the two gates propose different words for one amendment.*

---

VERDICT: FAIL — `main @ 685bdbe9a51a3235ea7da616d539f5ed305e7d89` (the form with Amendment 1). There are no Correctness findings. Four Evidence findings must be fixed before any code, and all four are fixed by words in one more appended amendment:
- EV1: a test can pin `setup`'s wiring with no new dependency, so ADV-2026-12-11-04 item 5 requires a further amendment.
- EV2: §9's suites do not name the shell crate's `cargo test`.
- EV3: K-R3's mutation is predicted to fail at the wrong assertion.
- EV4: P-2 is silent on the shell tests, and K-T1's base failure point depends on assertion order.

One Architecture point goes to the advisor before code (A1: an engine refusal after a recorded `Change`).

**Check 1 — the form against the rulings**

Amendment 1 against the ruling's fence:
- I took the fence of ADV-2026-12-11-04 (between its `text` fence lines) and the form's Amendment 1 block (its 19 lines at the end of the file).
- Both hash to sha256 ad1d3787c5473ca2d8d1df5f2c5ca4fec187c98782d781996f75e7e89d82e2f4. It is byte for byte.
- `git diff --stat b84c7674 685bdbe9` on the form gives 20 insertions and 0 deletions, so nothing above it was edited.
- The block stands after "Files read", not under the §10 heading. The advisor agreed to that place, so it is not a finding.

ADV-2026-12-11-02:
- Item 1: met. The opening note and §9's Order carry it. I did not re-diff the draft against the form beyond the hunk list from `git diff -U0 83c90bd0:<draft> b84c7674:<form>`; the architect marks it met.
- Item 2: met (§2b, number 86, words not ruled, the two directions, the on-main condition).
- Item 3: met. The rule and the 8 branches are stated; G3 counts and PR 396 does not.
- Item 4: met (§9's Order, the base).
- Item 5: met (§9's Operator line, §1a).
- Item 6: met through Amendment 1, under ADV-2026-12-11-04.
- Item 7: met. Q-3, Q-4 and Q-7 are in the advisor's words (Amendment 1 items 11, 13, 14).
- Item 8: met.

ADV-2026-12-11-04:
- Item 1: met (Amendment 1 item 1).
- Item 2: met (item 2).
- Item 3: met. The first line says "scope addition" and cites the directive's path; item 1 is the shape, item 4 the test and mutation, item 6 what is unchanged, the invalidators, block-on-sight and §9, as the template's class 9 asks.
- Item 4: met (byte for byte, nothing above edited).
- Item 5: met. SOURCE-WATCHER's form still ends at Amendment 7, and `git diff --stat b84c7674 685bdbe9 -- governance/forms/` shows only this form.
- Item 6: this report answers (i) to (vii) in check 3.
- Item 7: NOT met on the form. D3's direction (item 86's words say what the session log holds for an open tried twice) is not among §2b's directions (finding D4). The operator's note needs nothing on the form.
- Item 8: met. §9 and Amendment 1 item 6 keep the three posture sentences for the build gates.

The approved draft ADV-2026-12-06-37:
- Item 1: cannot say for one case (finding A1). Coverage lost and a cancelled open are not tried again (K-R2, K-R3); that part is met. The form also excludes "an engine refusal" even when a `Change` was recorded before it (K-R2c). Item 1 read literally ("When a change signal arrives between arming and admission … The open is then made once more") includes that case. Everything else in item 1 is met (§2a; Amendment 8 with Amendment 1 item 13).
- Item 2: met with Amendment 1. The window says nothing (K-R1). The trace line goes to the session log in every build (item 1, with item 4's test). A second refusal shows as today (K6).
- Item 3: met.
- Item 4: met. §1a's block resolves byte for byte (check 4). The line above it is corrected by Amendment 1 item 12.

Other rulings named in the brief:
- ADV-2026-12-05-49 item 2: met; every text keeps to the phrase.
- ADV-2026-12-05-49 item 4: met in shape, except A1. The session-log sentence is met through Amendment 1 item 3 and D3.
- ADV-2026-12-05-53 item 1: met (§0 item 2 quotes rule 4 and case (e)). Item 3: met. Item 5: met.
- ADV-2026-12-10-36 item 3: met. "No wait and no timer" has no test and is gated by reading (§4, §8 item 3), which is declared.
- ADV-2026-12-10-39 item 2: met. Its "names every file it changes" now lacks the files Amendment 1 adds (finding D1).

**Check 2 — every test and mutation of §4 and of Amendment 1** (read against the code at 685bdbe9)

- **K6:** runnable from the real shape. At the base, with `fire_on_next_arms(…, 2)`, the code, detail, no-event and no-entry assertions all pass. The arm count, asserted before the later open (Amendment 1 item 9), fails at 1. At the head, both queued signals are consumed and the clean open admits. Mutations (a) and (b) hold.
- **GS1:** the same, through `InjectedArm`'s `ChecksOnly` branch, which pops the queue inside `arm()`. Holds.
- **K-R1 and K-R1b:** hold. `catalog().names()`, `coverage.state` and the 100 ms no-event check are all reachable. Mutation (2) holds whether the removal is skipped for this kind only or for every kind.
- **K-R1c:** holds once it has a fixture name and a second `features` value.
  - `fixture()` writes 40 features with identity `NativeUnique` by default.
  - `describe_dataset` gives `row_count.value` `Some(n)` only under `VerifiedAtOpenFullFile`, which that fixture gets, so the second fixture's count discriminates.
  - Under its mutation, the failure point can be either the `row_count` assertion or the rewrite (answer (vi)).
- **K-R2:** holds.
- **K-R2b:** holds, as the architect judged under the seam rule. Its local arm must count its own arms, because `arm_count` belongs to `InjectedArm`; the form does not say so (D3).
- **K-R2c:** holds. Code in answer (vii). It passes at base and at head. Its mutation is feasible only by reading the latch on the error path, which the mutation names.
- **K-R3:** runnable. `resolves_unchanged` is called under the latch guard. `SkpHost::cancel` takes only `OpenRegistry`'s map lock, so there is no deadlock, and a non-`sh_` handle routes to `opens.cancel`.
  - Its predicted mutation failure is wrong as ordered (EV3). With the condition dropped, the second attempt's `open_cancellable` runs on a cancelled token, and `read_file_names` goes through `cancellable`, which returns `EngineError::Cancelled`, mapped to `engine.cancelled`.
  - The form lists "Refused with `engine.source_changed`" before "`arm_count` is 1", so the mutation fails at the code assertion, not "at the arm count", unless the count is asserted first.
- **K-R4:** from the real shape (`open_project_command`, wire JSON).
  - Amendment 1 item 8's "rises by 2" is the right reading against `project_reopen_skp.rs`, and it is robust.
  - The rig's `saved()` opens `folder.join("data/parcels.parquet")`. For an `inside()` project, the reopen passes the `\\?\` canonical path, which is a different `PathBuf` key on Windows: 0 arms before the reopen, 2 after. For `outside()`, it is the same key: 1 before, 3 after. So E1's "3 at the end" is true for `outside()` only.
  - The rig drops its `session_end_channel` receiver (`session_end_channel().0`), so K-R4's "no event" needs the rig to keep it (D3).
  - At the base it fails at the reply's `expect`: `open_error_of` maps `OpenFailure::Open(e)` to `e`, `engine.source_changed`.
- **K-T1:**
  - Runnable as amended (both pipes drained, one channel wait).
  - The child's `eprintln!` reaches standard error under `--nocapture`.
  - P-2's "fails at its count (0)" holds only if the child does not `expect` its "added" open and the parent asserts the count before the exit status (EV4).
- **W-R1:**
  - Runnable from the real shape: `PlatformWatch::arm` returns after the first-read handshake, and the sink is called from the watch thread, which allows a channel forward.
  - The late-record risk stays §5's class-2 invalidator.
- **Amendment 1 item 4:**
  - Runnable as a `#[cfg(test)]` module inside the shell crate (answer (i)), with no new dependency. `spatial-engine` with `fixture` is already a dev-dependency, and `spatial-skp` and `spatial-kernel` are dependencies.
  - Its mutation holds.
  - §9 does not list the suite that runs it (EV2).
  - P-2 says nothing of it at the base, where it does not compile, because the builder does not exist (EV4).
- **Other tests that queue a pre-admission signal:** none outside K6 and GS1/GS2. `git grep fire_on_next_arm` finds only them. The other local arms (`FlagArm`, `CloseOnAdmissionArm`, `RacingCoverageLossArm` in `kernel/src/skp.rs`; `Recording` in `project_reopen.rs`) do not record a `Change` before admission. So "Unchanged, expected green" holds.

**Check 3 — the seven answers of ADV-2026-12-11-04 item 6**

(i) **Where item 4's test goes.**
- `SessionLog` is a `pub struct` in `frontends/shell/src-tauri/src/state.rs`. That module is private: `mod state;` in `lib.rs`, with no re-export.
- So an integration test under `frontends/shell/src-tauri/tests/` cannot name it. A `#[cfg(test)]` module inside the crate can, with no further `pub` item.
- The precedent is `commands.rs`'s test module, which does `use crate::state::SessionLog;` and `SessionLog::open(&dir)`.
- Everything else the test needs is already `pub`: `SkpHost::new`, the builder, `session_end_channel`, `OpenDatasetRequest`, and `spatial_engine`'s `SourceWatchArm`, `ArmedWatch`, `ArmOutcome`, `WatchSink` and `WatchSignal`.
- I recommend a `#[cfg(test)] mod` at the end of `frontends/shell/src-tauri/src/lib.rs`, beside `setup`'s closure. That keeps the piece at 7 files. The form does not name the file (D2).

(ii) **Can a test pin the wiring with no new dependency or feature? Yes for a text pin; no for a run of `setup`.**
- A run of `setup` needs a Tauri `App`. Tauri's mock runtime sits behind its `test` feature, and the crate's manifest has `tauri = { version = "2", features = [] }`. So running `setup` is excluded by the invalidator.
- A text pin has a precedent: `tests/sole_caller_scan.rs::the_shell_crates_own_publish_seam_calls_the_permission_boundary` reads `src/publish.rs` and asserts it contains `boundary::execute(`.
- The same shape can assert that `src/lib.rs`'s code lines hold `.with_open_retry_trace(` once, and hold the lookup `try_state::<SessionLog>()` on the closure's line.
- The closure's body becomes testable by running it if it is one crate-private function, `append_open_retry_trace(log: Option<&SessionLog>, line: &str)`. `State<'_, SessionLog>` derefs to `SessionLog`, so the closure passes `try_state::<SessionLog>().as_deref()`. Item 4's test then builds its own closure over the same function.
- What stays unpinned by a run is only the lookup and the builder call, which the text pin covers. Words are in the proposed amendment, items 1 and 2.

(iii) **Does anything in the window show a line the host appends to the session log? No.**
- No command reads the log back. `commands.rs`'s commands write it (`binding_log_session_event`) and none returns it.
- The Console records only the page's own calls to `binding_log_session_event`, by name only: `logSessionEvent` in `frontends/shell/src/diagnostics/log.ts` calls `recordNamed("binding-command", "binding_log_session_event")`.
- A line the host appends through `SessionLog::append` from a kernel callback never passes through the page. `consoleViewModel.ts` only says that details are in the session log.

(iv) **The exact path string K-R4's reopen passes in `OpenDatasetRequest.path`.**
- `Projects::open_project` builds `path` from `data_at`.
- For a project saved by the rig's `inside()` (`project-relative` locator `data/parcels.parquet`), `data_at` calls `check_inside` (`kernel/src/project/resolver.rs`). That starts from `std::fs::canonicalize(folder)` and pushes each `/`-separated segment. The string is that `PathBuf`'s `to_str()`.
  - On Windows: `\\?\C:\Users\<user>\AppData\Local\Temp\<rig dir>\<name>\project\data\parcels.parquet`, with 8.3 names expanded.
  - `kernel/tests/project_reopen.rs::on_windows_a_reopened_project_relative_open_is_watched` (K-O15) asserts that the engine's path after such a reopen starts with `\\?\` and equals the path the arm was given.
- For `outside()` (`machine-recorded` only), it is the path stored in `locations.json`: `std::path::absolute(ds.path())`, written at save by `Projects::save_project`, read back by `data_at`. On Windows that has backslashes and is component-equal to the rig's `data` path.
- `InjectedArm` keys a `HashMap<PathBuf, _>` on `Path::new(&req.path)` (the `self.arm.arm(Path::new(&req.path), sink)` call in `open_under`). So K-R4's key must be built as `check_inside` builds it: canonicalize, then push `data` and then `parcels.parquet`. A key built by `join("data/parcels.parquet")` on the rig's folder does not match on Windows.
- A wrong key fails loudly at the head (the count rises by 0), not silently.

(v) **The ADV-2026-12-05-49 item 2 quotation.**
- It stands in the form's Header bullet "The cause is not established", not in §0.
- `grep -cF '"fits the observation of the sitting of 2026-12-05"'` finds it once in each file, and the source's occurrence is inside item 2. It matches byte for byte, quotation marks included.
- It is the advisor's text, attributed as such.

(vi) **K-R1c's fixture name, and whether the engine still holds the first file open.**
- The form names no fixture. The existing names in `source_watch_ordering.rs` are `k1` to `k14` (no `k12` or `k15`) and `gs1`, `gs2`; I propose `kr1c`.
- After the first attempt's refusal, `open_under`'s `Watching` arm calls `self.catalog.remove(handle.as_str())`. The returned `Option<Arc<Dataset>>` is a temporary dropped at that statement.
- That `Arc` is the only reference: `Catalog::open_cancellable` inserted `Arc::new(ds)`, and nothing calls `get` on this path.
- Dropping the `Dataset` drops its `pool: Arc<ConnectionPool>`; no lease is in flight, because the open's maintenance lease is returned inside `open_inner`. The pool's connection is a per-pool `Connection::open_in_memory()` (`engine/src/pool.rs`), so it closes.
- `Dataset`'s fields hold no `std::fs::File`.
- So, by the code, the engine holds nothing open on the first file when the second `arm()` runs, and the rewrite (`File::create` in `engine/src/fixture.rs`'s `generate`) can proceed.
- Not established by my reads: whether an idle DuckDB connection holds an OS handle on a parquet file between queries. That matters only under K-R1c's mutation, where the first `Dataset` is kept: its failure may come at the rewrite rather than at `row_count` (amendment item 9).

(vii) **The code K-R2c expects.**
- `Dataset::open_inner` first calls `partitioned_source_detail(path)`, which returns `Some(format!("{} is a directory", path.display()))` when `path.is_dir()`.
- `open_inner` then returns `EngineError::IdentityOrdinalPartitionedUnsupported { detail }` before anything is read.
- `error_of` maps it to the name `identity_ordinal_partitioned_unsupported` with a `detail` field, prefixed `engine.`. The code is `engine.identity_ordinal_partitioned_unsupported`, the same constant `kernel/tests/partitioned_refusal_offers_no_declaration.rs` asserts.
- This comes through `open_cancellable`'s error arm, which drops the arm outcome without reading the latch, so it is `Other` and `arm_count` is 1.

**Check 4 — quotes and cites**

Each passage the form marks verbatim resolves to its source (`grep -cF` gives 1 in each):
- "approved ADV-2026-12-06-37": in the human's message, as "• approved ADV-2026-12-06-37".
- The P6 placeholder detail: `engine_error_of_pre_admission_signal`.
- Rule 4 after its bold label, and case (e): `state/briefs/source-change-watcher-brief.md`.
- "refused: the source file changed while it was open ({detail})": the start of `engine/src/error.rs`'s `Self::SourceChanged` arm, so "begins" is right.
- "re-arm, reload or a restored generation": ADR-035.
- §1a's block line: `grep -cxF` gives 1 in the approved draft.
- "shows as today": approved item 2.

Each Old Amendment 1 quotes (items 3, 12, 13) is found once in the form.

Paths:
- Every repo path the form names exists at 685bdbe9, except the three new test files (to be created) and `e2e/source-changed.mjs` and `e2e/source-watch-idle.mjs`. Those two are at `frontends/shell/e2e/` (D5).
- `SIZES.txt` and `own-commit-branches-per-file.txt` are untracked evidence under `D:/wt-data`. They are disclosed as evidence and are not cited as Authority.

**Check 5 — §5 to §8**

- **Predictions:** complete, except EV4 (the shell tests at the base, and K-T1's order) and EV3 (K-R3's failure point).
- **Invalidators:** complete with Amendment 1 item 6. None can be met after an outcome is seen, except the W-R1 late-record invalidator, which is declared as a post-result class 2 by design.
- **§7 ceilings:** consistent. Amendment 1 item 7's arithmetic checks: 585+10+10+30 = 635 and 840+20+20+50 = 930.
- **Files against §2:** 6 files, plus `lib.rs`, plus the shell test's file if separate, gives 7 or 8. "Outside the count" does not name the grandparent form's note (Amendment 1 item 14) (D1).
- **The base branch:** `cut/b2-piece-1c-step-3-recovery-offer` adds `pub(crate) fn write_host_line(app, level: &'static str, message: &'static str)` in `lib.rs`. That branch's form (`governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md`, I12 and §8 item 18) makes a non-literal text through that writer a stop. The trace line is a runtime `String`, so the closure must call `SessionLog::append` directly, as Amendment 1 item 1 says, and never `write_host_line` (note N1).

**Check 6 — posture** (on the change as declared with Amendment 1)

Posture (a): docs/09 (read whole) changes nothing. The added line is local, in the shell's own session-log file. It carries one fixed engine action label and no path, handle, secret or network access, and nothing is collected externally.
Posture (b): ADR-019 and ADR-020 (ADR-019's Decision read, ADR-020's Decision read) change nothing. No ticket, stream handle, `DataPlaneConfig` or origin is touched, and each attempt's `DatasetHandle` is minted by the kernel as ADR-019's minting rule says; the refused attempt's handle is never returned.
Posture (c): what the page may call, the app's commands and the files under capabilities/ change nothing. The builder's closure runs in the host process, no command or binding is added, no capabilities file changes, and the words below add one private function and tests only.

**Commands run**, all from `D:/wt/read-1211t`:
- `git rev-parse`, `git status --porcelain` (clean), `git log`, `git show`, `git grep`.
- `git diff --stat|--numstat|-U0` (b84c7674..685bdbe9; 83c90bd0 draft against b84c7674; 685bdbe9...origin/cut/<branch> on `lib.rs`).
- `git log --no-merges 685bdbe9..origin/cut/<b> -- <paths>` over the eight waiting branches.
- `git cat-file -e`, `git ls-tree`, `git for-each-ref` (a count of the `cut` refs).
- `grep`, `sed -n`, `awk`, `wc`, `sha256sum`, `tail -c 1 | od -c`, `ls`, `cat`.

Several of these (`git diff`, `git cat-file`, `git ls-tree`, `git for-each-ref`, `awk`, `od`, `ls`, `tail`) are outside the brief's list but read-only.

Disclosure: one command, `sed -n 99p <form> > /tmp/x1`, wrote a scratch file `/tmp/x1` (Git Bash's temp, outside the checkout) by mistake. Nothing in the checkout changed, and it was not used.

**FINDINGS**

**EV1 — Evidence. Must be fixed before code; words only.**
- ADV-2026-12-11-04 item 5 asks whether a test can pin the wiring with no new dependency and no new feature. A text pin can (answer (ii)), so by that item it is added by a further amendment before code.
- Evidence: `frontends/shell/src-tauri/Cargo.toml` (tauri, no `test` feature); `tests/sole_caller_scan.rs::the_shell_crates_own_publish_seam_calls_the_permission_boundary`.

**EV2 — Evidence. Must be fixed before code; words only.**
- §9's "Suites, green first" names only `cargo test` for `spatial-kernel`. Amendment 1 item 4's test lives in `spatial-ide-shell`, its own workspace, which the root's `--workspace` excludes.
- A gate following §9 does not run it. CI's `product-ci-shell.yml` step `cargo test --manifest-path frontends/shell/src-tauri/Cargo.toml --locked` (on windows-2022) does run it.

**EV3 — Evidence. Must be fixed before code; words only.**
- K-R3's mutation is predicted to fail "at the arm count". Its second attempt refuses `engine.cancelled` (`cancellable`, `EngineError::Cancelled`, `error_of`), and the code assertion is listed first. So it fails at the code assertion unless the count is asserted first.

**EV4 — Evidence. Must be fixed before code; words only.**
- P-2 does not say what Amendment 1 item 4's test does at the base: it does not compile there, because the builder is absent.
- K-T1's "fails at its count (0)" holds only with the child asserting nothing and the parent asserting the count first.

**A1 — Architecture, to the advisor before code; not mine to choose.**
- The form's C4 and K-R2c leave an open whose `open_cancellable` refuses unretried even when a `Change` was recorded in its latch first. Today's code returns before reading the latch on that path.
- Approved item 1 ("When a change signal arrives between arming and admission, that attempt is thrown away whole … The open is then made once more") and ADV-2026-12-05-49 item 4 ("One retry of the whole sequence … after a change recorded before admission") can be read to include it.
- Two readings, words for each:
  - **Reading A (the form as it stands; add to a further amendment):** "An open whose `open_cancellable` refuses is not tried again, whether or not a `Change` was recorded before the refusal: the latch is not read on that path. The approved draft's item 1 is read as narrowing rule 4's refusal on a signal at admission, and not the engine's own refusals. K-R2c pins this reading."
  - **Reading B (literal; add to a further amendment):** "On an `open_cancellable` error, `open_attempt` drops the arm outcome (which joins a watch), reads the latch once, and returns `ChangeBeforeAdmission` carrying the engine's `SkpError` when the recorded signal is a `Change`, and `Other` otherwise. §2a item 2's 'an `open_cancellable` error' is read as 'an `open_cancellable` error with no `Change` recorded'. K-R2c is withdrawn. New test K-R2d `an_open_the_engine_refuses_after_a_change_is_tried_once_more`: a `Change` queued on 1 arm for a directory path; refused with `engine.identity_ordinal_partitioned_unsupported`; `arm_count` is 2. Mutation: the latch not read on the error path; fails at the arm count (1). P-2: K-R2d fails at the base at its arm count (1). The trace line is written for it, as for any second attempt."

**D1 — Documentation. Must be fixed before code: the order and the base depend on it.**
- The "Files" table predates Amendment 1 and lacks `frontends/shell/src-tauri/src/lib.rs` and `governance/forms/kernel/WATCH-GRANDPARENT-SPAWN-SIGNAL-PREREGISTRATION.md`. The table still says the latter's held branches "are not read". This is under the human's rule of 2026-11-23 item 5 and ADV-2026-12-10-36 item 3.
- My `git log --no-merges 685bdbe9..origin/cut/<b>` over the eight finds own commits on `lib.rs`:
  - on `cut/b2-piece-1c-step-3-recovery-offer` (4);
  - on `cut/g3-export-of-a-new-local-folder` (1);
  - on `cut/reload-asking-first-or-off-in-the-installed-build` (6).
- I found none on the grandparent form, `state.rs` or `injected_watch/mod.rs`. All three branches are already among the eight. The custodian's listing script, not my check, is the record.

**D2 — Documentation. Must be fixed before code.** The file of Amendment 1 item 4's test is not named (answer (i)).

**D3 — Documentation. Must be fixed before code: the tests' words.**
- K-R1c's fixture name and second `features` value, and its after-hash.
- K-R2c's wire code (answer (vii)).
- K-R2b's and K-R3's local arms counting their own arms.
- K-R4's key (answer (iv)) and its kept receiver.

**D4 — Documentation. Must be fixed before the worker's head ruling.** §2b's directions for item 86's words omit ADV-2026-12-11-04 item 7 (D3: the words say what the session log holds for an open tried twice).

**D5 — Documentation. Must be fixed before the merge.** §4 names `e2e/source-changed.mjs` and `e2e/source-watch-idle.mjs`, which are at `frontends/shell/e2e/`.

**N1 — note.** On the base branch, `write_host_line`'s `&'static str` contract forbids the trace line passing through it. Amendment 1 item 1's direct `append` is the right shape, and the build gates should check it.

**Proposed text, whole, appended at the end of the form.** These are words for the advisor; the class is the advisor's. No Old is replaced in place: items 6 and 9 re-read sentences, and each Old is found once.

```
### Amendment 2 — <date>, declared before any code, after the reviewer's form gate (`state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-form-gate-reviewer.md`, gate-log row <n>): the wiring's pin; the tests' words; the files of the addition

<Class: the advisor's. Items 1 to 3 complete Amendment 1's scope addition under ADV-2026-12-11-04 item 5; items 4 to 11 are the tests' and the record's words.> Nothing above is edited, and §7 is not edited. No code of the piece exists.

1. **The closure's body, one function.** `frontends/shell/src-tauri/src/lib.rs` gains one private function, `fn append_open_retry_trace(log: Option<&SessionLog>, line: &str)`, which calls `append("info", line)` on the log when it is `Some` and does nothing otherwise. The closure `setup` passes to `with_open_retry_trace` calls it with the managed log looked up by `try_state::<SessionLog>()`, and does nothing else. Amendment 1 item 4's test builds its closure over the same function, with `Some` of its own `SessionLog`. No `pub` item is added.
2. **The wiring's pin (ADV-2026-12-11-04 item 5).** New test, in the module of item 3: `setup_passes_the_open_retry_trace_over_the_managed_session_log`. It reads `src/lib.rs` from `CARGO_MANIFEST_DIR`, as `tests/sole_caller_scan.rs::the_shell_crates_own_publish_seam_calls_the_permission_boundary` reads `src/publish.rs`, and asserts over the lines that do not start with `//` after leading spaces: exactly one line holds `.with_open_retry_trace(`; exactly one line holds both `append_open_retry_trace(` and `try_state::<SessionLog>()`. Mutation: the `.with_open_retry_trace(..)` call removed from `setup`; fails at the first count (0). It is a line-oriented text scan with the limits that file states for its own scan: it pins the text of `setup`, not a run of it. No run of `setup` is possible without tauri's `test` feature, which the crate does not enable, so the human's sighting of AD2 after the merge stays the only run of that wiring, and the closing amendment says so.
3. **The place of the shell tests.** Amendment 1 item 4's test and item 2's test are in one `#[cfg(test)] mod` at the end of `frontends/shell/src-tauri/src/lib.rs`, the crate where `SessionLog` (in the private module `state`) is in scope with no further `pub` item; a test under `tests/` could not name it. No other file under `frontends/` changes. Budget added, estimated: `frontends/shell/src-tauri/src/lib.rs` 25 to 45 more lines; about 660 to 975 lines across 7 files.
4. **§9 Suites, green first,** read with: `cargo test --manifest-path frontends/shell/src-tauri/Cargo.toml --locked` on Windows, as CI's `product-ci-shell.yml` runs it, with Amendment 1 item 4's test and item 2's test named in its output; and `verify-mutation` over both.
5. **§5 P-2, read with the shell tests:** at the base, Amendment 1 item 4's test and item 2's test are not run, since the builder they name does not exist there; their discriminator is their mutation, under P-1.
6. **K-R3:** its arm count is asserted before the refusal's code. Its mutation, "The `!cancel.is_cancelled()` condition is dropped: fails at the arm count, because the second attempt runs and refuses with `engine.cancelled`.", is read as: the condition dropped; fails at the arm count (2), asserted first; the second attempt's open refuses with `engine.cancelled`.
7. **K-T1:** the child asserts nothing about its four opens and prints each outcome on standard output; the parent asserts the count of trace lines before any other assertion, the child's exit status included. So "K-T1 fails at its count (0);" in §5 P-2 is where it fails.
8. **K-R4:** the project is saved by the rig's `inside()`. The key for `fire_on_next_arms` and `arm_count` is the path `check_inside` (`kernel/src/project/resolver.rs`) builds: `std::fs::canonicalize` of the project folder, with `data` and then `parcels.parquet` pushed as two segments; on Windows it begins `\\?\`, as `kernel/tests/project_reopen.rs::on_windows_a_reopened_project_relative_open_is_watched` asserts of the engine's path. The rig keeps its `session_end_channel` receiver for the no-event assertion.
9. **K-R1c, K-R2b, K-R2c and K-R3, their words.** K-R1c's fixture is `kr1c`, written first by `fixture("kr1c")` (40 features) and rewritten inside its second `arm()` with `features: 25` and the helper's other values; "Asserts `Ok`, and `describe.row_count` is the second fixture's." is read as: `describe.row_count.value` is 25, on the basis `identity-uniqueness-scan-full-file`; its after-hash is the second fixture's. Its mutation fails at the `row_count` assertion (40); if the kept first `Dataset` holds the file so that the rewrite fails, it fails at the rewrite instead, and the run records which. K-R2c's path is a directory `kr2c-dir` in the same folder; "Refused with the engine's own code for it (`EngineError::IdentityOrdinalPartitionedUnsupported` by `Dataset::open_inner`); `arm_count` is 1." is read as: refused with `engine.identity_ordinal_partitioned_unsupported`, its detail ending "is a directory"; `arm_count` is 1. K-R2b's and K-R3's local arms count their own `arm()` calls for the path, read as `arm_count`.
10. **Files.** The per-file listing of held branches is run again with `frontends/shell/src-tauri/src/lib.rs` and `governance/forms/kernel/WATCH-GRANDPARENT-SPAWN-SIGNAL-PREREGISTRATION.md` added, and its result is appended before code; §9's Order and the base are read with it. The grandparent form's note (Amendment 1 item 14) is outside the count, as SOURCE-WATCHER's amendment is.
11. **§2b's directions for item 86's words** gain ADV-2026-12-11-04 item 7: the words say what the session log holds for an open tried twice.
```

**Files read** (all at `D:/wt/read-1211t`, 685bdbe9)

Whole:
- the form;
- the architect's form gate;
- ADV-2026-12-11-04; ADV-2026-12-11-02; ADV-2026-12-05-49; ADV-2026-12-05-53;
- the human's approval directive of 2026-12-10, and the approved draft ADV-2026-12-06-37;
- `docs/09_Security_and_Privacy.md`;
- `frontends/shell/src-tauri/src/state.rs`, `frontends/shell/src-tauri/Cargo.toml`;
- `kernel/tests/injected_watch/mod.rs`;
- `frontends/shell/src/diagnostics/log.ts` (to its function's end).

In part:
- ADV-2026-12-10-36 items 3 and 4; ADV-2026-12-10-39 items 2 and 3.
- `docs/PREREGISTRATION-TEMPLATE.md`: the full form, §10's classes 1 to 7, and the Round 25 additions (classes 8 and 9, mutation wording).
- `kernel/src/skp.rs`:
  - `OpenRegistry`, `OpenGuard`, `CoverageOutcome`, `OpenRecord`, `LatchState`, `reason_of_signal`, `engine_error_of_pre_admission_signal`;
  - `SkpHost` (struct, `new`, `catalog`, `tickets`, `generations`, `open_dataset`, `begin_open`, `open_under`, `cancel`, `close_dataset`'s head);
  - `describe_dataset`'s head; `error_of`'s arms for `SourceChanged`, `IdentityOrdinalPartitionedUnsupported`, `Cancelled`; the code prefix;
  - the in-crate `FlagArm` and `CloseOnAdmissionArm`.
- `kernel/src/lib.rs`: `Catalog` from `with_connections` to `names`.
- `kernel/src/project/mod.rs`: `open_project`, `open_project_command`, `data_at`, and the save's `locations_to_bytes` call.
- `kernel/src/project/resolver.rs`: `check_inside`.
- `kernel/src/project/store.rs`: `locations_to_bytes`, `stored_path`.
- `engine/src/dataset.rs`: `Dataset`'s fields, `open_with_connections`, `open_cancellable`, `open_inner` (to the axis check), `partitioned_source_detail`'s head, `cancellable`.
- `engine/src/cancel.rs`: `attach`.
- `engine/src/pool.rs`: `ConnectionPool::new` and its connection creation, by search.
- `engine/src/watch.rs`: `WatchSignal`, `WatchSink`'s doc, `SourceWatch`'s `Drop`.
- `engine/src/fixture.rs`: `FixtureSpec`, `IdentityMode`, `write_geoparquet`, and `File::create` in `generate`.
- `engine/src/crs.rs` and `engine/src/identity.rs`: derives; `verified_rows`.
- `engine/src/error.rs`: the `SourceChanged` arm.
- `protocol/skp/src/v0/commands.rs`: `RowCount`, `DescribeResponse`'s head.
- `kernel/tests/source_watch_ordering.rs`: the head, K6, GS1, GS2.
- `kernel/tests/project_reopen_skp.rs`: the head through its rig.
- `kernel/tests/project_reopen.rs`: `Recording` and K-O15.
- `kernel/tests/session_history_crash.rs`: by search.
- `kernel/tests/single_file_bracket_name_open.rs`: its spec and test.
- `kernel/tests/partitioned_refusal_offers_no_declaration.rs`: by search.
- `frontends/shell/src-tauri/src/lib.rs`: imports and `setup` through its `manage` calls.
- `frontends/shell/src-tauri/src/commands.rs`: command list and test-module head, by search.
- `frontends/shell/src-tauri/tests/sole_caller_scan.rs`: to its second test.
- `frontends/shell/src`: by search for session-log readers.
- `frontends/shell/src/console/recorder.ts` and `surfaceRegistry.ts`: the named spans.
- `frontends/shell/e2e/lib.mjs`: by search.
- `.github/workflows/product-ci-shell.yml`: the head and the cargo steps.
- `state/briefs/source-change-watcher-brief.md`: rule 4 and the acceptance cases.
- `governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md`: by search (Watch lifetime, §7 rows, amendment headings).
- `governance/forms/kernel/WATCH-GRANDPARENT-SPAWN-SIGNAL-PREREGISTRATION.md`: headings and §1 (i).
- `governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md`: by search.
- `docs/adr/ADR-019-control-plane-admission-tickets.md`: Decision.
- `docs/adr/ADR-020-data-plane-origin-admission-for-an-embedded-consumer.md`: headings and Decision.
- `docs/adr/ADR-035`: by search for the quoted span.
- On the held branches: `lib.rs`'s diff on three branches, by search, and `write_host_line` on `cut/b2-piece-1c-step-3-recovery-offer` with its doc.

REPORT PATH: state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-form-gate-reviewer.md

No call was refused.
