# G3 (cut/g3-export-of-a-new-local-folder): the page-check round, e42549bd to fb0be2f8, worker report

*Filed by the custodian. The report of the worker (Sonnet, at high effort), the one round of ADV-2026-12-12-02 item 7 that builds G3's Amendment 13: an export runs only for the page that asked for it. Its report has no REPORT PATH line of its own; it names this path in its departure 6; by the facts script its first call was at 2026-12-12T01:38:03.730Z and its last at 2026-12-12T01:53:29.737Z, on claude-sonnet-5-5 alone, its calls Read 40, Bash 80, Edit 14, SubagentHandback 1; the 40 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T01:54:47Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (8899 bytes, sha256 cc03bc191bb4f8d836b59b4b4f49dfded4ec09a5992edb792077f7cdb7a94a2e). Nothing is changed.*

---

G3 PAGE CHECK PUSHED fb0be2f84e100c2f6e529fd4c83f36738b909976; red d49be29245acb0d1a4e05b22078798c4f07b5231, PE-1 failed at its destination assertion; green; M-PE red; M-PE2 red; shell suite 115 passed of 115; lines 181 (180 inserted + 1 deleted)

All files named below are in D:/wt-data/g3-pe-1212/w. The data folder was the only place I wrote outside D:/wt/g3.

**Checks (step 1).**
- HEAD was N (e42549bd056d4179c0435b47256a460435ec203f).
- Porcelain was empty (w-01.txt, 0 bytes).
- ls-remote printed N.

**Runs.** Every cargo run was in its own shared hold, with the hold log m-NN-hold.txt. No hold gave exit 96 to 99, and each run ended with MACHINE_RELEASED. The fmt check ran outside a hold.

| Run | Log | Result |
|---|---|---|
| Red PE-1 | w-05-red-pe1.log | FAILED at publish.rs line 3673 with "an export wrote its destination for a page that had ended". This is the destination assertion, the first one after the run. |
| Red PE-2 | w-06-red-pe2.log | passed |
| Green PE-1 | w-09-green-pe1.log | passed |
| Green PE-2 | w-10-green-pe2.log | passed |
| M-PE, PE-1 | w-14-mpe-pe1.log | FAILED at the destination assertion, as predicted |
| M-PE2, PE-2 | w-17-mpe2-pe2.log | FAILED at "a page line was written: [\"info an export did not run: its page ended before its Save picker answered\"]", as predicted |
| Whole shell suite | w-19-suite.log, w-20-suite-summary.txt | lib 113 passed, main 0, sole_caller_scan 2 passed, doc-tests 0; no failures and no warnings |

- The fmt check printed nothing before each commit (rc 0).
- The first fmt check on the red tree showed layout differences in my own lines. I took them by `cargo fmt --manifest-path`, then checked that `git diff --stat` named only my four files.
- The red-state log has no warnings.

**Mutations.** The script is w-12-mutate.mjs. It counts Old as exactly 1 and New as 0 before each change.
- M-PE: apply w-13-mpe-apply.txt (old 1, new 0), reverse w-15-mpe-reverse.txt (old 1, new 0). The `if !page_current() { log(...); return Ok(Cancelled); }` block is replaced by `let _ = (&page_current, &log);`.
- M-PE2: apply w-16-mpe2-apply.txt (old 1, new 0), reverse w-18-mpe2-reverse.txt (old 1, new 0). The log call is moved before the `if`.
- Porcelain was empty after each reverse.

**Where PE-1 sits.** It is in the test module of publish.rs.
- The fixtures it needs are all private to that module: `logged_workspace`, `unpinned_fixture`, `inputs_for`, `digest_of`, the viewer fixtures and the env lock.
- The only extra it needs there is a host for `EndParts`: `SkpHost::new` with `Catalog::new()`, `StreamRegistry::new()`, `PlatformWatch::new()` and `session_end_channel().0`. That is about 15 lines in the `end_page` helper.
- In page.rs the rig is shared, but I would have copied those fixtures into its test module, which is far more lines.

**The unused-warning silencing.** In the red commit, `run_export` has the line `let _ = (&page_current, &log); // RED STATE: removed by the commit that adds the comparison.` The green commit removes it (script w-08-green.mjs). The `PAGE_ENDED_BEFORE_PICKER_LINE` const is added only in green, so red has no dead-code warning either.

**What changed in each file.**
- page.rs, +6: `pub fn current_page(&self) -> u64`, which reads `self.lock().page`. Nothing else changed.
- lib.rs, +9: `fn log_fixed_line(app: &tauri::AppHandle, level: &'static str, message: &'static str)`. It calls `try_state::<SessionLog>()` and then `append`. I put it at the end of the file so that no line number in the file shifts, because ADR-037 and other forms cite lib.rs lines.
- commands.rs, +13:
  - Both commands take `pages: State<'_, Arc<Pages>>`. `let page = pages.current_page();` is the first statement, before `export_inputs` and before the picker.
  - Both pass `run_export` the check `move || pages.current_page() == page` and the log `move |level, message| crate::log_fixed_line(&log_app, level, message)`.
  - Three doc lines were added on `binding_publish_export`.
  - There is no `.append(` in commands.rs, and its scan test is unchanged and passes.
- publish.rs, +152/-1:
  - `run_export` is generic over `C: FnOnce() -> bool + Send + 'static` and `L: FnOnce(&'static str, &'static str) + Send + 'static`, with `page_current` and `log` taken before `emit`.
  - Its first statement inside the `run_exclusive` body is `if !page_current() { log("info", PAGE_ENDED_BEFORE_PICKER_LINE); return Ok(ExportOutcome::Cancelled); }`.
  - The const holds the words byte for byte: `an export did not run: its page ended before its Save picker answered`. PE-1 asserts them as a literal of its own.
  - There is a doc paragraph on `run_export`.
  - Test additions: the `Lines` type and the helpers `recording_log`, `end_page` and `run_for_page`, then PE-1 and PE-2.
  - The two existing `run_export` call sites (the pin-events test and the second-export test) gained only `|| true` and `recording_log().0`. Every assertion is unchanged.
  - `run_exclusive`, `try_insert`, `page_started`, `run_end`, `on_exit_requested`, `EXIT_DRAIN_CEILING` and `cancel_all` are untouched. There is no manifest, lockfile, dependency, capability, conf or window-string change.

**Numstat.** w-22-numstat.txt (`git diff --numstat` from N to HEAD): 180 inserted and 1 deleted, so 181 lines against the ceiling of 200.
```
13  0  commands.rs
9   0  lib.rs
6   0  page.rs
152 1  publish.rs
```
The red commit is 164 inserted and 1 deleted in four files. The green commit is 17 inserted and 1 deleted in publish.rs only. The full diff is w-23-diff.txt (331 lines).

**The end (w-21-end.txt).**
- HEAD is fb0be2f8, with parent d49be292, whose parent is N. That is two commits.
- ls-remote of the branch prints fb0be2f84e100c2f6e529fd4c83f36738b909976.
- Porcelain is empty.
- The push was one plain `git push`, not forced: e42549bd..fb0be2f8.
- Commits were made with `git commit -s -F`, with the trailer `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>` from the brief. I typed no email.

**Declared gap.** The comparison only sees a page end that has already raised the number. A call of the old page that the host receives after that counts as the new page's, as Amendment 13 item 5 says. The order of the comparison against `try_insert` is read in the code, not by a test.

**Files read.**
- The binding texts: D:/wt-data/g3-pe-1212/ref/am13.md and D:/wt-data/g3-pe-1212/ref/adv-2026-12-12-02.md.
- Definitions: .claude/agents/worker-high.md and .claude/agents/worker.md.
- Sources, in part: page.rs, publish.rs, commands.rs and lib.rs (all under frontends/shell/src-tauri/src).
- Neighbouring sources: engine/src/watch.rs and kernel/src/skp.rs, for `SourceWatchArm`, `PlatformWatch` and `SkpHost::new`.
- The shell's state.rs, for `SessionLog::append`'s signature.
- A grep over the repository for line cites into lib.rs.
- No transcript and no task output file.

**Paths needed and not given:** none.

**Departures from the brief.**
1. `run_export` now has 9 parameters, so I added `#[allow(clippy::too_many_arguments)]` on it. Clippy was not run, as the brief forbids it. The commands already carry the same allow.
2. `run_for_page` is a free helper in the test module. PE-1 also asserts, in its setup before the run, that the page's number changed. This does not touch the ordered assertions.
3. The existing call sites use `|| true` and `recording_log().0`. Nothing reads the recorded lines there.
4. A mid-edit slip: one of my Edit calls on publish.rs briefly left the uncommitted file malformed. I repaired it in the same session, before any build, test or commit. The commits contain only the intended text, and fmt and the full suite were clean.
5. I called `git checkout --help` once by mistake. It only printed help and changed no state. No checkout, stash, reset or other forbidden git action was run.
6. I did not write the REPORT PATH file, because subagent report-file Writes have been refused since 2026-10-05, so this message is the report. REPORT PATH: state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-page-check-round-worker-report.md (not written).
7. The mutation M-PE replaces the block with `let _ = (&page_current, &log);` rather than leaving the text empty. This is so the reverse script can count a non-empty Old.

**Pre-gate self-check.** I observed myself running as Sonnet 5.5, with no model override and no context handoff.
- The only cross-module interfaces used are the ones read in code: `SkpHost::new`, `EndParts`, `Pages::page_started`, `SessionLog::append` through `try_state`.
- Each completion claim above points to a log in the w folder.
- No user-facing message was added or changed.
- Each required test reaches its intended assertion, shown by the red PE-1 and by M-PE and M-PE2 failing at the named assertions.
- Caller rule: `current_page` is called by both commands. `log_fixed_line` is called by both commands.

**Refusals:** No call was refused.
