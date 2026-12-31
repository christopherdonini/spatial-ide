BUILT, a reopened project starts from its saved filter, head 3f65d5aa0: tests 9 of 9 as predicted, mutations red 9 of 9, lines 366 of 400 in 5 of 5 files
REPORT PATH: state/consults/gates/2026-12-31-a-reopened-project-starts-from-its-saved-filter-build-worker-report.md

**State.** Worktree `D:/wt/mk-build-1231`, clean, branch not published. Commits:
- 838fac5f3: T1 alone.
- d145311a2: T2 to T9.
- 264617ddb: the change.
- 3f65d5aa0: the documents.

**Size** (added plus removed, against ceiling):

| File | Lines | Ceiling |
|---|---|---|
| `kernel/src/session_history.rs` | 32 | 40 |
| `kernel/src/project/mod.rs` | 34 | 35 |
| `kernel/tests/recovery.rs` | 288 | 300 |
| `protocol/skp/SKP-V0.md` | 8 | 20 |
| `KNOWN-LIMITATIONS.md` | 4 | 5 |

**What already did part of the job**
- Code: `differs` with `Reached::filter`, `StepRecorder::reopened`, the lock in `mark_saved_here`, and `file.workspace` in `open_project`. No new dependency.
- Tests: the `Run` harness (`reopen`, `reopened`, `list`), `listed`, `lines` and `saved`, plus `read_project` for the workspace in `mark`. `project_save.rs` has similar helpers in another test binary, so I wrote small ones here.
- Helpers touched: `Run::step` now goes through a new `record`, `Run::save` through the new `save_with`, and `saved` through `hex_of`. No existing test body changed.

**Predictions before the change: all held**
- T1 alone was red at its own assertion (own folder: left Withheld, right Written). A second run with a temporary `eprintln` in `Projects::history` printed `differs in filter`. The print was removed and `mod.rs` shown clean.
- Whole recovery binary with T2 to T9: 44 passed, 6 failed.
  - T1 to T6 were red, T6 at its first save ("saved with none").
  - T7 to T9 were green.
  - The 41 earlier tests were green.
- After the change all nine are green.

**The change**
- `Open::started_filter` is new, and `State::open` sets it to `None`.
- `StepRecorder::reopened` takes `filter` and stores it, whether or not the record is held.
- `mark_saved_here` takes `open`, reads the base under the lock and passes it to `differs`.
- `open_project` passes `file.workspace.filter`.
- `differs` compares the last step's filter, else the base. The style local is renamed `styled`.
- The doc comments follow section 3. On `Withheld::WorkspaceDiffers` the statement is a second sentence under the unchanged first line, which keeps `mod.rs` under its ceiling.
- Callers: `mark_saved_here` has one, `Projects::history`. `reopened` has one, `Projects::open_project`. No new `pub` item.

**Mutations** (each alone, one command, diff shown, tree clean after; run over the `recovery` and `project_save` binaries)
1. `file.workspace.filter.as_deref(),` became `None,`. T1 to T6 red.
   - T1 (own), T4 (recover) and T5: left Withheld, right Written.
   - T2: all three Withheld. T3: both Withheld.
   - T6 (saved with none): Written for `Withheld(WorkspaceDiffers("filter"))`.
2. `.started_filter.clone()` became `.take()`. Only T2 red: [Withheld, Withheld, Withheld] for [Withheld, Written, Written].
3. The store was wrapped in `if !holds { .. }`. Only T3 red: [Written, Withheld] for [Written, Written].
4. `open.started_filter = None;` added after `open.bound = bind;` in `push` (`recovery.rs`, temporary). Only T4 red (recover): Withheld for Written.
5. The base was taken from the file that `save` reads before `replace` (a `before` local passed through `history` into `differs`). Only T5 red: Withheld for Written.
6. `if reached.filter.is_some() && reaches != ..`. Two tests red, each Written for `Withheld(WorkspaceDiffers("filter"))`:
   - T6 (saved with none).
   - `a_workspace_the_steps_do_not_reach_is_saved_and_the_mark_is_withheld`.
7. `|set| started.or(set.as_deref())`. T7, T8 and T9 red: Written for Withheld for the filter.
8. `|set| set.as_deref().or(started)`. Only T8 red (saved with the filter): Written for Withheld.
9. `reopened` resets the held record's `reached` to default. Only T9 red: Written for Withheld.

**The two joins: both read against the code, both found true, both entered**
- **Dated note in section 8.**
  - `differs` takes the base only where `reached.filter` is `None`.
  - `Open::started_filter` is set only by `reopened`, from the file that was read.
  - `written` still needs a step (`NoStep` otherwise), matching style values (`differs`) and a successful `History::append`.
  - A file with a filter, saved with none and no clearing step, now compares the base with `None` and is withheld.
- **"never sent because the queue was full, or was refused because the history is full".**
  - `createStepQueue`'s `enqueue` (`frontends/shell/src/workspace/stepRecorder.ts`) reports `not-sent` and drops the step at `MAX_PENDING_STEP_RECORDS`.
  - `History::append` returns `session_history_full`.
  - In both cases `differs` still sees the earlier filter and answers before any mark is appended, so the line shows.
  - "Still on its way" holds because `StepQueue` offers only `enqueue`, so a save cannot wait for it.
  - I read these cases and did not run them.

**Documents.** Entered by `D:/wt-data/mk-build-1231/logs/docs.mjs` from the form's bytes. Its compare step found all ten parts the wanted number of times, exit 0. The note is dated 2026-12-31. No row of `kernel/README.md` looks stale.

**Checks at 3f65d5aa0**
- `cargo test --locked -p spatial-kernel`: exit 0, 670 passed, 0 failed, 60 ignored.
- Clippy with `--all-targets`: exit 0. No warning is in the three changed Rust files; there are older ones elsewhere in kernel, engine and renderer.
- Exit 0 as well:
  - `cargo fmt --check`
  - `git diff --check`
  - `verify-cites` on each of the two documents
  - `verify-test-claims`
  - `verify-quotes --show-cites` on the five files
  - `verify-mutation`, which checks only that each new test names a mutation
- The first build log says `CXX_x86_64-pc-windows-msvc = Some(clang-cl)`.
- Toolchain: the local stable 1.97.1. CI pins 1.100.0, which is installed here without clippy; I installed nothing.

**Holds** (UTC, 2026-12-31; the floor held in each)

| Hold | Begin | End | Work |
|---|---|---|---|
| 1 | 15:55:49 | 16:17:35 | first build, T1 |
| 2 | 16:18:55 | 16:20:01 | nine tests before the change |
| 3 | 16:23:10 | 16:54:37 | kernel tests and clippy with the change |
| 4 | 17:01:33 | 17:11:03 | mutations |
| 5 | 17:11:46 | 17:33:07 | final head |

Holds 3 to 5 each waited for another hold of this project.

**For a later piece**
- `mod.rs` is one line under its ceiling and `recovery.rs` twelve, so a gate fix there has little room.
- The row-8 cure will have to change T9, item 70's new sentence and clause (9) of its comment.
- The new tests name their mutation in the doc comment but carry no "OBSERVED AT" line; the observations are in this report and the `mut1` to `mut9` logs and diffs.

**Gate self-check**
- Cross-module: the signature change stays inside the kernel, and T1 to T5 save and reopen with the real wire requests. The shell is unchanged.
- Claims: each completion claim above rests on a run or on a symbol named.
- Messages: no app string changed.
- Tests: each reached its intended assertion, both before the change and under its mutation.
- Model: Claude Sonnet 5.6 (`claude-sonnet-5-6`), no override, no context handoff.

**Not looked at:** the app (not started), the e2e suites, the shell's tests, other packages' tests, macOS and Linux, a whole-tree `verify-cites`, and rulings other than ADV-2026-12-31-25 and -30.

While hold 1 built, I made one sleep call and a few reads of its log just to pass the time. No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
