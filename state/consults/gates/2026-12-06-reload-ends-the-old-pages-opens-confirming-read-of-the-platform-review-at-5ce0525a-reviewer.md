*The reviewer's confirming read 1 of ADV-2026-12-06-09 item 4 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-09-the-humans-six-platform-reports-of-2026-12-06-five-read-and-placed-the-sixth-read-later.md`), reading only, on the leads E-1, D-1 and N-3 of the independent review filed as `state/drafts/2026-12-06-platform-independent-review-reload-and-reload-keys.md`, at the reload piece head 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 in its own checkout. Its report goes to the advisor, who rules what becomes a correction; it proposes no fix. Its dispatch is noted at 2026-12-06T02:01:18Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T02:06:34Z (date -u, the hold note), with the harness's two-space indent removed (15435 bytes, sha256 28fb100912c367b9523d6d2eaa71508ed2e2e71acc9dde9d1da097105e0d24a8); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T02:01:09.517Z to 2026-12-06T02:05:36.906Z, the model claude-opus-5-5 only (71 records); tool_use items Bash 70, Read 12 as the script counts them over the records (the completion notice gave 41 tool uses; the counts here are twice that, the report lists 35 commands); 35 Bash calls ran with the main checkout as their working folder, the shell default, each beginning with a cd out of it by the report; no call refused. It is a read for the advisor, not a gate verdict.*

---

CONFIRMING READ 5ce0525a: TRUE E-1, D-1, N-3; FALSE none; NOT ESTABLISHED none
Reviewed: cut/reload-ends-the-old-pages-opens @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 (D:/wt/reload; HEAD checked equal, porcelain empty). The ref/ copies matched ref/SIZES.txt in size and sha256 (all three).

## Check 1: the leads

### E-1
Lead (paraphrase): no test runs the `open_project` command's step that turns an `Opened` reply into the name `settle` records. The 14 unit tests call `Pages::settle` directly, and project.mjs E-1 reloads only after an `open_dataset` open. If that name were always `None`, everything would stay green, and open project, then reload, then open project would be refused `skp.project_open_elsewhere`.

**E-1: TRUE at 5ce0525a.**

- **The command's step.** `frontends/shell/src-tauri/src/commands.rs`, `open_project`, verbatim:
  ```text
      let name = match &result {
          Ok(OpenProjectResponse::Opened(opened)) => Some(opened.dataset.as_str().to_string()),
          _ => None,
      };
      let settled = pages.settle(ticket, name.as_deref(), host.inner(), Some(projects));
  ```
- **No unit test runs the command.**
  - The `mod tests` in `commands.rs` holds no reference to `Pages`, `settle` or `open_project` (script count 0, rc-01).
  - `page.rs` has 14 `#[test]` functions. Each calls `Pages::settle` itself: through `Rig::open` (an `open_dataset` stand-in), or directly in `an_open_settled_after_its_page_ended_is_closed` and `a_reopen_behind_an_earlier_pages_reopen_waits_then_opens`.
  - The second of those copies the command's `match` into the test body. It is the test's own text, not the command's.
- **No e2e suite reloads after an `open_project` reply that entered the current page.**
  - `page.reload(` is called only in `pan-anchor.mjs` `setup`, `recentre-crossing.mjs` `openFixture` and `project.mjs` `stepReloadReopen` (rc-01). The first two open by `openPath` alone.
  - In `stepReloadReopen`, the opens before the reload are `openPath` (which goes through `admitDataset` to `openDataset`, then `"open_dataset"` in `src/skp/client.ts`) and the hook save.
  - The `e2eOpenProjectFolder` reopen comes after the reload and is the step's last act. Nothing reloads after it.
- **Under the mutation:**
  - `settle`'s `(None, true)` arm returns `Settled::Current` and records nothing, so the next `page_started` takes a set without the name, and `run_end` does not close it.
  - `Projects::release_ended` keeps every entry whose dataset is still open: `kernel/src/project/mod.rs`, `release_ended`, ``saved.retain(|s| open(&s.dataset));``.
  - The reopen path pushes a `SavedProject` holding `_lock: lock` (`Projects::open_project` in the same file). The next reopen runs `release_ended`, then `ProjectLock::try_lock`, and `LockRefused::Held` maps to `OpenFailure::OpenElsewhere`, which becomes `SkpError::project_open_elsewhere`.
  - E-1 would stay green: its final `open_project` still answers `admitted`. Only a later end would miss the name.
- **The lead's sub-bullet ("also unexecuted"),** partly not as stated:
  - `Pages::forget` in `close_dataset` does run in the dev build under `reopen.mjs`, which waits for `close_dataset` rows at `ok` (its R5, R8, R9 and E-CHANGED). It is run there, but no suite asserts what it does; U-4 asserts that at the function level.
  - The two `Settled::Current` conditions run on every e2e open in a dev build, including E-1's `openPath`. Only their `Ended` arm (no poll started) is never reached.
  - Whether any suite drives the `cancel` command through `Pages::cancel` I did not trace.
  - These do not change E-1's verdict.
- **Does the form declare it?** No.
  - Form §4, closing paragraph, says the U tests run against `page.rs`'s functions, and names U-6 and E-1 as the seam's real-shape proof. Neither runs `open_project`'s name step in front of a later end.
  - Form §1, May claim, first bullet, claims the previous page's opens are closed and their locks freed, with no exception for a reopened project.
  - Form §0.1, second bullet, names the project "saved or reopened" as the fault.
  - No amendment (1 to 17) and no OPEN item narrows this.

### D-1
Lead (paraphrase): the README's Project entry now describes E-1 but still ends by saying the recorded mutations are in the file's header. `project.mjs` has no M-E1 entry.

**D-1: TRUE at 5ce0525a.**

- `frontends/shell/e2e/README.md`, the Project entry's "What it proves not." paragraph:
  - It now begins its E-1 text with ``One reopen is driven (`E-1`)`` and quotes M-E1's premise (that the old page's still-held lock would refuse the reopen).
  - It still ends, verbatim: "The recorded mutations are in the file's header, each with its commit and run." (byte-matched by grep at the head)
- `frontends/shell/e2e/project.mjs`, its header's RECORDED MUTATIONS block:
  - It holds m-filter, m-view, m-hook and m-s18 and no other entry.
  - `grep "M-E1\|m-e1"` over `project.mjs` and the README returned no match (rc 1).
  - The file's only E-1 text is `stepReloadReopen`'s doc comment and the `runStep("E-1", …)` call in `main`.
  - The header's own rule reads, verbatim: "Entries are added by the commit that observes them."
- **M-E1 was observed:** form Amendment 13 item 1 says "M-E1 failing E-1 as predicted, reverted with its sha256 equal" (the head series). No commit adds it to the header.
- **Does the form declare it?** No.
  - Form §2 item 10 orders only that "Reopen is not driven." change to say what is driven.
  - §4's preamble records mutations as patch files outside the repository. It does not say M-E1 stays out of the header.
  - No amendment mentions the README's closing sentence or the header.
- **Class:** Documentation. Must be fixed before the merge (it does not block).

### N-3
Lead (paraphrase): the command starts the pool poll after `settle`, with nothing tying the two together. A `Started` in between can let the end's `stop_poll` run first and leave a poll for a closed dataset. The reviewer did not confirm how that task ends.

**N-3: TRUE at 5ce0525a.** A poll can be left for a closed dataset. It is reached only by thread timing, and by reading it ends on its own.

- **The two steps.** `open_dataset` in `commands.rs`, verbatim:
  ```text
      let settled = pages.settle(ticket, name.as_deref(), &host, projects_of(&app));
      #[cfg(any(debug_assertions, feature = "measure-build"))]
      if let (Ok(response), crate::page::Settled::Current) = (&result, &settled) {
          if let Some(tasks) = app.try_state::<crate::pool_poll::PoolPollTasks>() {
              tasks.start(app.clone(), response.dataset.as_str().to_string());
  ```
  `open_project` has the same shape after its own `settle`. The lead cites `open_dataset` only, but both commands have the window.
- **How the interleaving happens.**
  - `settle`'s `(Some(name), true)` arm inserts the name and returns `Current`, then releases the `Pages` mutex.
  - A main-window `Started` on the event-loop thread can then run `Pages::page_started`, which takes the set (the name included) by `mem::take`.
  - The end thread's `run_end` runs `close_one` and then `(parts.stop_poll)(name)`. `PoolPollTasks::stop` removes nothing, because no entry exists yet.
  - The command then reaches `tasks.start`, and `PoolPollTasks::record` inserts a live entry for a dataset that is already closed.
  - Nothing in `page.rs` or `commands.rs` orders `tasks.start` before the end's `stop_poll`.
- **How the stray task ends** (the question the lead left open). By reading `frontends/shell/src-tauri/src/pool_poll.rs`:
  - `SkpHost::close_dataset` removes the name from the catalog under the catalog write guard (`kernel/src/skp.rs`, `close_dataset`). `run_end` calls `close_one` before `stop_poll`, so by the time `start` runs, the catalog lacks the name.
  - `poll_loop`'s first tick (`tokio::time::interval`) reaches, verbatim:
    ```text
            let Some(ds) = host.catalog().get(&dataset) else {
    ```
    and then returns `"catalog-miss"`.
  - `supervise` writes one session-log line, `producer-pool-poll` with `stopped reason=catalog-miss`, and `forget_if_current` removes the map entry.
  - So the leftover is one task living until its first tick, plus one session-log line. That the interval's first tick completes at once is tokio's behaviour, which I did not read in the tree; in any case the task ends within one 1,000 ms period.
  - Ordinary use cannot steer this: it needs the end thread to win the gap between two consecutive statements in one command.
- **Which builds (check 2).**
  - **Dev:** yes. The block is under `#[cfg(any(debug_assertions, feature = "measure-build"))]` in both commands, and `lib.rs` declares `mod pool_poll` and manages `PoolPollTasks` under the same `cfg`. A dev build has `debug_assertions`.
  - **Measure:** yes. `frontends/shell/package.json` `build:measure` passes `--features measure-build`.
  - **Installed:** no, by the code. A release build has no `debug_assertions`, `Cargo.toml`'s `[features]` gives `measure-build = []` with no `default`, and the plain `tauri build` path passes no feature. So the block and `pool_poll` are not compiled.
  - I did not read the release recipe in `governance/` to confirm the installer's build command. That read would close the last step.
- **Does the form declare it?** No.
  - Form §2 item 3 says "The command starts the dev pool poll only for a current-page name." It is true when `settle` returns, but not at `start` in this window.
  - ADR-037 at the head, §4, says no poll is started for a name in no page's opens (the reverse case), and §3 (ii) puts the poll stop into the end.
  - Neither names this ordering. The ADR's "Residual, named" (a command the host begins after `Started`) is a different case.
  - `commands.rs`'s doc on `open_project` says the poll starts "for a name of the current page only", which is untrue of this window. That case needs timing inside one command, in dev and measure builds only.

## Check 2: N-3's builds
Given under N-3 above: dev and measure builds run the path; the installed build does not compile it.

## Check 3: the review's "Checked, no finding"
- **(a) Races, the last bullet** ("The named residuals (a command begun after `Started`; the (d) window) are as the form states them"). It is accurate for the two it names, but N-3 is a third ordering the form does not name. So (a) as a whole does not show "no race beyond the named residuals".
- **(e) Changed tests, U-1 to U-12.** "Each would fail under its named mutation" stands. E-1's truth is the gap they leave, as the review itself says.
- Nothing else in the section is put in doubt by E-1, D-1 or N-3.

## Findings beyond the leads
- **Documentation** (`frontends/shell/e2e/project.mjs`, the header comment block before the RECORDED MUTATIONS block). The piece did not change the header, but E-1 makes it untrue at the head:
  - Its "Not proved here" sentence still begins, verbatim:
    ```text
    // **Not proved here:** the native folder picker (OP1); reopen; that the machine store holds what the form says (the kernel's tests do); and any timing. Every
    ```
    E-1 now drives a reopen.
  - Its store paragraph still says "The three project folders are made with `mkdtempSync`" and "All four are removed at the end". `FOLDER_FOUR` makes four project folders, and `dropFolders` removes five paths.
  - The README entry was updated for both. Must be fixed before the merge (it does not block).

## Files read
- `D:/wt-data/reload-confirm-1206/ref/SIZES.txt`: whole.
- `ref/ADV-2026-12-06-09.md`: whole.
- `ref/platform-review-reload-and-reload-keys-as-filed.md`: whole (its head; section 1 is the part used).
- `ref/reload-form-at-main.md`, by section:
  - §0.1; §1; §2 (items 1 to 11); §4 (whole); §5; OPEN questions;
  - Amendments 5, 6, 7, 8, 9 and 17 whole;
  - Amendments 10 to 16 scanned by grep for E-1, README, poll and open_project; Amendment 11 item 2 and Amendment 13 items 1 and 6 read in full.
- **At the head:**
  - `frontends/shell/src-tauri/src/page.rs`: whole above the tests; in the tests, `Rig`, `rig`, the U-1, U-1b and U-2 bodies, and the U-11b tail and U-12 body.
  - `frontends/shell/src-tauri/src/pool_poll.rs`: the module and every fn above its tests.
  - `commands.rs` and `lib.rs`: the piece's diff, plus the poll blocks of `open_dataset` and `open_project`.
  - `kernel/src/project/mod.rs`: `release_ended`, the reopen's `SavedProject` push, and the lock grep.
  - `kernel/src/skp.rs`: `close_dataset`, scanned.
  - `frontends/shell/e2e/project.mjs`: header and diff.
  - `frontends/shell/e2e/README.md`: diff and the Project entry's last paragraph.
  - `frontends/shell/e2e/pan-anchor.mjs`: `setup`.
  - `frontends/shell/e2e/recentre-crossing.mjs`: `openFixture`.
  - `frontends/shell/e2e/reopen.mjs`: grep for its close_dataset rows.
  - `frontends/shell/src/e2e-test-surface.ts`: diff.
  - `frontends/shell/src/skp/client.ts`, `admission/admitDataset.ts`, `App.tsx`, `admission/AdmissionPanel.tsx`: greps.
  - `docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md`: §3, §4 and the "Residual, named" bullet.
  - `frontends/shell/src-tauri/Cargo.toml`: `[features]` and its comments.
  - `frontends/shell/package.json`: scripts.
  - `.github/workflows/product-ci-shell.yml`: the measure-build lines.

## Commands run
Every command began `cd D:/wt/reload &&` or `cd D:/wt-data/reload-confirm-1206 &&`. Git was used read-only, with `--no-optional-locks`.
1. rev-parse HEAD, status --porcelain, abbrev-ref, ls of my folder: rc 0.
2. stat and sha256sum of the three ref files: rc 0.
3. git diff --stat ca576852...HEAD; wc -l: rc 0.
4. git diff ca576852...HEAD of commands.rs, lib.rs, README.md, project.mjs and e2e-test-surface.ts: rc 0.
5. grep outline of page.rs: rc 0.
6. grep for tests in commands.rs, `reload(` in e2e, and e2eOpenProjectFolder callers: rc 0.
7. grep for other reload forms; sed of pan-anchor.mjs and recentre-crossing.mjs: rc 0.
8. grep and sed of kernel/src/project/mod.rs (reopen push): rc 0.
9. sed of `release_ended`: rc 0.
10. grep for the lock in mod.rs: rc 0.
11. grep for close_dataset callers in the shell and e2e: rc 0.
12. grep of reopen.mjs, second-open.mjs and selection.mjs for closes: rc 0.
13. grep of `cancel` in client.ts: rc 0.
14. grep of `cancel(` in shell src: rc 0.
15. Form headings: rc 0.
16. Form §0 and §4–§5: rc 0.
17. Form grep: rc 0.
18. Form §2: rc 0.
19. Form §1 and OPEN: rc 0.
20. Form Amendments 5–9: rc 0.
21. Form Amendments 10+ scan: rc 0.
22. Form Amendment 17: rc 0.
23. wc and the amendment list: rc 0.
24. project.mjs grep and header: rc 0.
25. README line check: rc 0. The M-E1 grep: rc 1 (no match, the result reported).
26. pool_poll.rs outline: rc 0.
27. measure-build grep in lib.rs, Cargo.toml, package.json and CI: rc 0.
28. package.json build scripts and the CI line: rc 0.
29. ADR-037 grep: rc 0.
30. ADR-037 §3–§4 sed: rc 0.
31. commands.rs and project.mjs cited lines: rc 0.
32. client.ts, App.tsx and admitDataset.ts grep: rc 0.
33. skp.rs close_dataset scan: rc 0.
34. Wrote `D:/wt-data/reload-confirm-1206/rc-01-evidence.txt` (3464 bytes; refuses to overwrite): rc 0.
35. cat of parts of rc-01: rc 0.

No cargo, npm, node, app, e2e suite or port was used. Nothing in the checkout was changed.

REPORT PATH: state/consults/gates/2026-12-06-reload-ends-the-old-pages-opens-confirming-read-of-the-platform-review-at-5ce0525a-reviewer.md

No call was refused.
