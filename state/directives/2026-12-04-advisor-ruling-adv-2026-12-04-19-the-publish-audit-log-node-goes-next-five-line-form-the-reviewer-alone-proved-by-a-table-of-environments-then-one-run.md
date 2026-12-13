# The advisor's ruling ADV-2026-12-04-19, under the human's delegation of 2026-11-13, not the human's words: the publish audit-log node goes next, with the five-line form and the reviewer alone; the function proved by a table of environments, then one run at the port

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-04-19.md in the advisory folder, 3926 bytes, sha256 16daa2de7f3ff3726596eb9bd8ab93b9d372deddf7cf140d4d2acb5f7555f3a2, UTF-8, last modified at 2026-12-04T08:12:21Z by the file system. It was named by a session message received before 2026-12-04T08:21:47Z (date -u, the hold note, whose line records its receipt). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-04-19, to the custodian, 2026-12-04 (08:11Z). What goes next: the node `shell-e2e-publish-audit-log-follows-app-dirs`, its form, and my answer to its open item.

Read by me, on main at 3de4e4d0: the node's fields; ADV-2026-11-15-13 again, whole; `resolveAuditLogPath` and its callers in `frontends/shell/e2e/publish.mjs`; the rule table and `data_dir_for` in `engine/src/app_dirs.rs`; `launchEnv`'s line on the audit log in `lib.mjs`; each line of the e2e suites that names the audit log; by git, that no commit on any ref of the checkout outside main touches `publish.mjs`. Main's push runs at a29fe2ad (four) and at 3de4e4d0 (four) ended in success, read by me: my pace allows the next merge.

1. **Yes: this node goes next.** Your reading of the queue stands: each piece in the merge order reaches back to a pull request that waits for the human's word. ADV-2026-11-15-13 still describes the node rightly; both files are unchanged since.

2. **The clause on PR B is not met.** It spoke of the pull request of 2026-11-15. By git no commit on any ref of the checkout outside main touches `publish.mjs` today.

3. **Its form: the five-line form and the reviewer alone** (ADV-2026-11-16-06 item 2 (b): test code, one module). ADV-2026-11-15-13 item 4 said the ordinary rules, and these are they. The gate gives the posture's three sentences.

4. **Two facts the form adds, which are newer than the node:**
   - Since PR 374 the launched app's audit log on a fresh store is set by `launchEnv`, to the file under the inherited `LOCALAPPDATA` when that value is non-empty and absolute. The suite resolves from its own environment. The form says, for Windows, case by case (a set override; the own store; a fresh store; a kept store), that the function's answer is the file the launched app writes.
   - Where the inherited `LOCALAPPDATA` is empty or relative, `launchEnv` sets no override and, by its comment, the app writes under the fresh store, while the function, as this node makes it, throws. That case belongs to the node `e2e-harness-scratch-store-follow-ups`. This form names it and does not change it.

5. **The open item of ADV-2026-11-15-13 item 4 (a), answered now.** The function is proved by a table of environments, and not by a run on Windows alone.
   - It takes the platform and the environment as arguments, with the process's own as defaults, so that a test can call it for each row without launching anything.
   - A node test calls it for each row of the table and for an empty and a relative value in each variable, and for the override. It runs in `npm run verify`. If an existing node test file under `frontends/shell/e2e` can hold it without a line of `package.json`, the form takes that; ten open heads change that file, by the table of your check of 2026-12-04. The form says where the function lives so that the test can import it without starting the suite, and adds each file to the scope.
   - One mutation at least is observed by the worker: without the check for an absolute path, the rows with a relative value fail.
   - Then `e2e:publish` runs once at the port, on a fresh store, after the frontend build and the debug build by hand. Bounds: the debug build 45 minutes, the suite 20 minutes. That run proves the Windows row and no other.
   - If the drafter finds that the function cannot be imported without the suite starting, and the way round it costs more than one small module, it comes to me before the form is committed.

6. **Left as it is, and named:** `selection.mjs` resolves the audit log in a line of its own. It is outside this node (ADV-2026-11-15-13 item 3) and goes onto `e2e-harness-scratch-store-follow-ups` as one item.

7. **May not claim,** as before: that the publish suite runs or passes off Windows.

8. **Its merge request** comes to me after the gate and the run, with the suite's wall time filed.
