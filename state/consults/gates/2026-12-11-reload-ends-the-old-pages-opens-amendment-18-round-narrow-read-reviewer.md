# The reload piece: the reviewer's narrow read of Amendment 18's round at 4ee64b5c: HOLDS, no finding

*Filed by the custodian. The report of the reviewer (Opus), the narrow read of the reload piece's round of Amendment 18 at 4ee64b5c and its runs (item 10); by the facts script its first call was at 2026-12-11T05:02:46.158Z and its last at 2026-12-11T05:08:44.770Z, on claude-opus-5-5 alone, its calls Bash 76, Read 16, SubagentHandback 1; the 38 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-11T05:09:40Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (17298 bytes, sha256 cf3fe5449c0ead1ce1517fa7d8ceb273edad7d1d9fc8e76fe937a44abfcd5028). Nothing is changed.* *Its two notes outside the round, O-1 and O-2, go to the advisor.*

---

NARROW READ OF 4ee64b5cf7737f1526d8c1fd6849f0686af73325: HOLDS; pairs 10 of 10 true; commands.rs comment lines alone: yes; the run as Amendment 18 items 3 and 4 declare: yes; the patch as run is item 3's mutation: yes; verdicts carry forward: yes; posture: changes nothing in (a), (b), (c); findings: 0, of which before the merge: 0 — cut/reload-ends-the-old-pages-opens @ 4ee64b5cf7737f1526d8c1fd6849f0686af73325

Preconditions, checked first: HEAD 4ee64b5c, its parent c166343b, whose parent is 5ce0525a; `ls-remote` printed 4ee64b5c for the branch; the porcelain was empty.

## 1. The round is the ten pairs and nothing else

Script n-01-pairs.mjs (its output is n-02-pairs-out.txt). For each file it takes the file at the commit before, applies that file's pairs in order (each Old counted first), and compares the result with the file at the commit after.
- **5ce0525a to c166343b:** the files changed are exactly README.md, project.mjs and commands.rs, the three the pairs name. Each Old is found once at 5ce0525a; this was also counted without applying earlier pairs, in n-04. For all three files, 5ce0525a plus the nine pairs equals c166343b byte for byte. No file has a CR.
- **c166343b to HEAD:** the only file changed is project.mjs. c166343b plus H-4 equals HEAD byte for byte.
- **At HEAD:** every New stands exactly once. No New stands twice.
- **Two Olds still stand:** H-3's and H-4's (each counted once). This is not a defect. Both are append pairs: each New begins with its Old, which is M-E1's observed line for H-4 and m-s18's for H-3. Every other Old is gone.
- **Agreement with the declared counts:** c166343b changes 32+/19-, which is Amendment 18 item 9's "about 51" exactly. 4ee64b5c changes 5+/0-. pairs.json's sha256 is cb9efcad…7fd, which is item 6's hash.

## 2. Each New clause against the code at HEAD

**C-1 (the doc of `open_project`):** HOLDS.
- "On `opened` it starts the pool-lease poll as `open_dataset` does, under the same `cfg`": the start is under `cfg(any(debug_assertions, feature = "measure-build"))`, which is the same cfg as in `open_dataset`.
- "when `Pages::settle` has noted the name on the current page": the start is gated on `(Ok(OpenProjectResponse::Opened(_)), Settled::Current)`. For that arm, `name` is `Some(opened.dataset…)`. `Pages::settle` returns `Current` with a `Some` name only through its `(Some(name), true)` arm, which inserts the name into `s.names` in the same critical section.
- "If that page's end has already run when the poll starts, the poll ends at its first tick, which finds no such dataset":
  - `Pages::page_started` takes the set that holds the name.
  - `run_end` then calls `close_one` for each name, and that reaches `SkpHost::close_dataset`. When the dataset is present, that call removes it from the catalog (`catalog.remove`). Its only `Err` cases are the version check, which cannot fail because the end sends `SKP_VERSION`, and `unknown_dataset`, which means the name was already absent.
  - `stop_poll` (the closure in lib.rs, which calls `PoolPollTasks::stop`) is a no-op on a poll that has not started.
  - The later `PoolPollTasks::start` spawns `poll_loop`. Its interval's first tick completes at once, and `host.catalog().get(&dataset)` is `None`, so it returns `"catalog-miss"`. `supervise` writes the one `stopped reason=catalog-miss` line.
- Dataset names are minted fresh per open (`DatasetHandle::mint` in `SkpHost`), so a later open cannot reuse the name.
- "passes the page gate after the `Projects` check and before the reopen, and notes the open on its page": `pages.admit(…).await?` comes after the `state.inner()` None check and before the `spawn_blocking` of `open_project_command`; then comes `settle`.

**C-2 (the doc of `open_dataset`):** HOLDS.
- `name` is `Some` exactly when `result` is `Ok`.
- The poll starts only on `(Ok(response), Settled::Current)`, which is the noted case.
- The first-tick clause holds by the same chain as in C-1.

**E1-a:** HOLDS against Amendment 18 item 2. In `stepReloadReopen`, the reload, the wait and the reopen are a loop over `["the reload", "the second reload"]`:
- Each pass runs `page.reload({ waitUntil: "load" })`.
- Each pass then waits on the same predicate (`.app-header`, `openPath`, `e2eOpenProjectFolder`) with `MOUNT_READY_TIMEOUT_MS` and 300.
- Each pass then calls `e2eOpenProjectFolder(FOLDER_FOUR)` under a 90 s `withTimeout` and throws unless the answer is `"admitted"`.
- Nothing sits between the end of the first pass and the second `page.reload`, so there is no close in the page.
- The first pass's wait label and failure text are byte-identical to the 5ce0525a text, so M-E1's recorded line stays reproducible. The step's PASS note changed; that change is inside pair E1-a, which item 6 declares.
- The bound is unchanged: `runStep("E-1", 300_000, …)` is not in the diff (item 8).

**E1-b:** HOLDS. The doc's new paragraph says what the second pass does. Its consequence ("the second reopen would meet the lock of the first") is what M-E1b produced.

**H-1:** HOLDS. `FOLDER_ONE` to `FOLDER_FOUR` are made by `mkdtempSync(join(TEMP_BASE, …))`, and `dropFolders` removes those four plus `SCRATCH`, which makes five, in `finally` and on each early return.

**H-2:** HOLDS. E-1 reopens only after a reload, never in the page that saved. `reopen.mjs`'s header says it reopens in the same window.

**H-3:** HOLDS.
- M-E1's name line matches the head-series mutation: a `return;` inserted before `start_page_end(webview)` inside `on_page_load`'s `Started` branch.
- Its commit (5ce0525a), run (bs-11) and exit 1 are as recorded.
- Its observed line is byte-equal to the line the head-series report gives as verbatim (n-08). I read that report as filed on main via `git show origin/main`; its sha256 is 199394475c…6fd, which is Amendment 17 item 3's hash.

**R-1 and R-2:** HOLD. "Two reopens are driven (`E-1`)" and "It then reloads once more and asks for the same folder again: the open that must end this time is a reopened project's, and the answer must be `admitted` again" are true of the step.

## 3. Comment lines alone in `commands.rs`

Script n-03-comments.mjs, output n-04-comments-out.txt, over 5ce0525a to HEAD (4ee64b5c does not touch the file; the blob is be429b43 at both c166343b and HEAD):
- 11 lines are added or removed, and every one matches `^[+-]\s*//`.
- The file's non-comment lines, in order, are identical at both ends.
- Its whitespace-split code tokens are 1526 and 1526, identical one for one.
- Answer: **yes.**

## 4. The run, against Amendment 18 items 3 and 4

**The corrected patch.** `m-e1b-2.patch` (sha256 606f0f5f…ee70) changes one line of `open_project`: `Ok(OpenProjectResponse::Opened(opened)) => Some(opened.dataset.as_str().to_string()),` becomes `Ok(OpenProjectResponse::Opened(_)) => None::<String>,`. Nothing else changes.
- Renaming the binding `opened` to `_` has no effect on behaviour.
- The Old line stands once at c166343b.
- Applying the patch to c166343b's blob gives blob d8d9c0c3, recomputed by `git hash-object --stdin` with no `-w` (n-06). That is the patch's index line.
- `m-e1b-diffH.txt` is that same single hunk with blob ids be429b43..d8d9c0c3, so it shows that patch alone. This matches item 3's words ("gives `None` in place of the name") and ADV-2026-12-11-07 item 3 (paraphrase).

**The first patch (by reading; no build proves it).** True as the custodian accounts it.
- With both arms a bare `None`, `name` is `Option<?T>`.
- `name.as_deref()` resolves to the inherent method of `impl<T: Deref> Option<T>`. Passing it as `Option<&str>` yields only the constraint `<?T as Deref>::Target == str`.
- rustc does not infer a type from a projection that many types satisfy (`String`, `Box<str>`, `&str`, `Cow<str>`), and no fallback applies. This is an E0282 "type annotations needed", by reading.
- `None::<String>` fixes `T = String`, and the other arm unifies with it. A `let name: Option<String>` annotation would fix it equally.
- The evidence agrees but does not prove the cause: both starts timed out at the attach wait with the exe untouched, and the first patch's blob (4e5d3956, recomputed) is the first patch's index line.

**The logs bear out the reports.**
- **Run A** (`run-a-project.log`): all 13 steps PASS. E-1's PASS note names both reopens. The fixture hash is unchanged. The exit code 0 is in the report's table, not in the log.
- **M-E1b** (`m-e1b-project.log`): OPEN to NOTICE-S18 PASS (12). E-1 FAILs with the note quoted below. That text can come only from the loop's second pass, so the reopen after the first reload was admitted. Exit 1 is per the report (t-07-rc.txt).

  `E-1: the reopen of the fourth folder after the second reload answered "skp.project_open_elsewhere", expected "admitted"`

- **No end of item 4 occurred:** without the mutation both reopens were admitted; with it, E-1 was red, at the second reopen, with the predicted answer.

**The builds.** I could not inspect the exes: the target is under another D:/wt/ folder, which the brief puts off limits. By the reports only:
- Run A's launch rebuilt the exe from c166343b's clean tree. Its sha256 went from 448f5dc8… to 69fef9ef…dbc818, at 2026-12-11 04:02:20Z, inside the run's window (03:58:14 to 04:03:04Z). HEAD was H and the porcelain was empty at step 1.
- M-E1b's warm-up built from the patched source. Its sha256 went from 69fef9ef… to 8ea633d0…ec2b, at 04:46:00Z, after the patch was applied (diffH was saved first). The compile showed 0 errors.
- The suite then reused that exe (hash, size and time unchanged), and the patch was reversed after it.

## 5. The entry of 4ee64b5c

- Its words are true of the patch: "the arm of an `opened` reply gives `None::<String>` in place of the name". They are also true of item 3's prediction and of the log.
- The observed line, without its `//   ` lead, is byte-equal to the log's FAIL line, once (n-08).
- "e1b2-t07" names the tester's folder and log number, as "bs-11" does for M-E1.
- Its form follows the header's rule and the earlier entries: a `//` separator, then the name line, Expected, and Observed with commit and exit.
- Its commit is separate and after the run, as Amendment 18 item 7 asks.
- **Run A and M-E1b stand for HEAD.** 4ee64b5c adds five comment lines to project.mjs only, all starting with `//`. No executable token of the suite changes, and the app's source is identical (commands.rs is blob be429b43 at both ends; no other file changed).

## 6. N-3 (Amendment 18 item 5)

- Named as the form says: a residual of both commands, between `settle` and `PoolPollTasks::start`, reachable only by thread timing inside one command, in dev or measure builds (the poll is cfg-gated). By the read, it ends at the first tick with one session-log line, which is `supervise`'s `stopped reason=catalog-miss`.
- The old sentences, "and for a name of the current page only" (`open_project`) and "the pool poll starts only for a name of the current page" (`open_dataset`), were untrue in that window. Their replacements are true of it (item 2).

## 7. The human's rule of 2026-10-05 (`autonomy-22.md`, §22's carry-forward paragraph)

The round changes a test (E-1 in project.mjs). §22 says a change to tests reopens the affected verdict. It therefore reopens the **Evidence** verdict of B's two build-gate run parts at 5ce0525a (rows 935 and 936), as far as it rests on the project suite's E-1. Run A and M-E1b re-establish that verdict at c166343b, and this read is the gate Amendment 18 item 10 names for it.

The **Correctness** verdicts of both build gates carry forward. The semantic check is item 3: no code token of `commands.rs` moved, and no other app source changed. The Evidence of every other suite in the head series also carries forward, because the app it ran against is token-identical.

The header, README and doc-comment words are Documentation and were read here, with no finding.

## 8. Posture, for 5ce0525a to HEAD

The diff is three files: e2e/README.md, e2e/project.mjs and commands.rs (comments only).
- **(a)** It **changes nothing** in what docs/09_Security_and_Privacy.md covers (read whole: posture, grants, threats, local listening sockets, predicate admission, telemetry). No grant, network path, log content, credential, socket or admission code is touched.
- **(b)** It **changes nothing** in how the data plane admits a consumer (ADR-019, ADR-020). No file under protocol/, no lib.rs, and no origin or attach code is in the diff.
- **(c)** It **changes nothing** in what the page may call. The command set and the `invoke_handler` registration are untouched (lib.rs is not in the diff), `capabilities/default.json` is untouched, and e2e-test-surface.ts is untouched. E-1 uses the DEV-only hook `e2eOpenProjectFolder`, which already exists.

## 9. The size

- `git diff --shortstat 5ce0525a 4ee64b5c`: 3 files changed, 37 insertions(+), 19 deletions(-).
- `git diff --shortstat origin/main...HEAD`: 9 files changed, 1725 insertions(+), 20 deletions(-), with git warning "multiple merge bases, using e9b61547". The two merge bases are e9b61547 and 44fe6e78. B's base ca576852, which merged main into PR 356's head, is not an ancestor of origin/main, so this count includes PR 356's part (publish.rs and part of commands.rs) and does not measure B.
- By the form §7's own counting command, at the merge base Amendment 17 item 4 names (ca576852): 8 files, 1702 added, 20 deleted, **1722 changed lines** at 4ee64b5c, against the declared 1250 (class 8, Amendment 3). This is the count Amendment 18 item 9 sends to the next closing amendment. §7 must not be edited.

## Findings

None: 0 Correctness, 0 Evidence, 0 Architecture, 0 Documentation.

Notes outside the round (not findings, not counted). Changing either is a scope addition under Amendment 18 item 8, so each goes to the custodian to route:
- **O-1.** project.mjs, `main`, the start-of-run `console.log`: "…the folders are ${FOLDER_ONE}, ${FOLDER_TWO} and ${FOLDER_THREE}". B's red commit added `FOLDER_FOUR` and left this line, so the run output names three of the four folders. Words only, operator-visible run output.
  - Old: `` the folders are ${FOLDER_ONE}, ${FOLDER_TWO} and ${FOLDER_THREE}` ``
  - New: `` the folders are ${FOLDER_ONE}, ${FOLDER_TWO}, ${FOLDER_THREE} and ${FOLDER_FOUR}` ``
- **O-2.** commands.rs, the doc of `open_dataset`, the "**Entry-40 pass:** on success, starts the … pool-lease poll" sentence (not in the round). Taken alone it is wider than the code: a success settled `Ended` starts no poll. The doc's last paragraph, which is the round's C-2, narrows it. No pair is proposed.

## Where my answers differ from the workers' reports

None in substance. I opened both reports after writing my answers to my data folder (n-09).
- The pairs worker's numstat (32/19 over three files), its "no clause untrue" of C-1 and C-2, and the custodian's byte-for-byte check all agree with items 1 to 3.
- The entry worker's "byte-equal after its first five characters" and "5 0 project.mjs" agree with item 5.
- The pairs worker read only part of what this read covers: it did not read the run, the posture or the size, so those parts are new here.

## Closing state, reads, departures

- **HEAD and porcelain at the end:** HEAD 4ee64b5cf7737f1526d8c1fd6849f0686af73325; the porcelain is empty.
- **My data folder** (D:/wt-data/reload-nr-1211/rv): n-01 to n-09.

**Read:**
- In ref/, whole: adv-06-12.md, adv-10-31.md, adv-11-07.md, autonomy-22.md, pairs.json, pairs-me1b.json, m-e1b.patch, m-e1b-2.patch, m-e1b-diffH.txt, run-a-project.log, m-e1b-project.log, run-a-tester-report.md, m-e1b-tester-report.md, last/pairs-worker-report.md and last/entry-worker-report.md (the last two after n-09).
- form.md: Amendment 18 whole, Amendment 17 whole, §7 whole, and its heading list.
- At HEAD in D:/wt/reload:
  - commands.rs, from `projects_of` through the end of `open_project`;
  - page.rs, from the end of `admit` through `run_end`;
  - pool_poll.rs, from `PoolPollTasks` through `supervise`;
  - lib.rs, the `EndParts` construction;
  - kernel/src/skp.rs, `cancel` and `close_dataset`;
  - project.mjs, the header through `dropFolders`, and `stepReloadReopen` to the end;
  - e2e/README.md, the Project entry;
  - e2e-test-surface.ts, the doc of the two hooks;
  - reopen.mjs, its header;
  - docs/09_Security_and_Privacy.md, whole.
- The head-series report at origin/main, via `git show` (whole, by grep and two ranges).

**Not read:** the rest of form.md; the rest of the source files named; any session log, console ledger, exe or build folder.

**Departures:**
1. I read the head-series tester report from origin/main (via `git show` in D:/wt/reload, saved as n-07) to check H-3's line; it is not among the brief's inputs.
2. Several read-only git commands ran as `cd D:/wt/reload; git …` rather than `git -C D:/wt/reload …`; none wrote anything.
3. n-08 was produced by an inline `node -e` with `tee`, not a script file.
4. The first line adds `<branch> @ <commit>` to the brief's form, as the reviewer definition's Round 25 rule asks.
5. Item 4's exe facts rest on the tester reports alone; the target folder is off limits.

REPORT PATH: state/consults/gates/2026-12-11-reload-ends-the-old-pages-opens-amendment-18-round-narrow-read-reviewer.md

No call was refused.
