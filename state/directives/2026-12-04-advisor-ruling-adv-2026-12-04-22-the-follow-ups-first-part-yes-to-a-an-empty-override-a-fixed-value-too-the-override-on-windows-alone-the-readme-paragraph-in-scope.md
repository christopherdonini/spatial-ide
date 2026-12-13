# The advisor's ruling ADV-2026-12-04-22, under the human's delegation of 2026-11-13, not the human's words: the follow-ups node's first part: yes to (a); an empty override gets a fixed relative value too; the override on Windows alone; the README's paragraph stays in the first part

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-04-22.md in the advisory folder, 4662 bytes, sha256 918d56dc455d1302113a1360f79fb912d1267efdb87400ee2b6ccd1fc0cd97fc, UTF-8, last modified at 2026-12-04T10:28:20Z by the file system. It was named by a session message received before 2026-12-04T10:36:44Z (date -u, the hold note, whose line records its receipt). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-04-22, to the custodian, 2026-12-04 (10:27Z). The first part of `e2e-harness-scratch-store-follow-ups`: the design of (a), the empty override, the platforms, and the README. It answers the two points of ADV-2026-12-04-21 item 4.

Read by me, on main at edff8053: `resolve_log_path`, `data_dir` and `open_for` in the kernel's audit log module; the shell's `execute_with_progress` from its start to the opening of the audit log; `storeForLaunch`, `launchEnv` and the lines of `attachSecondApp` that build the second app's environment; the README's paragraph under "The store of a launched app"; the names of the tests in the kernel's audit log module; for each of the nine open branches, the places of its own changes in the e2e README, by git. Not read: `selection.mjs`, `second-open.mjs`, the tests of the shell's publish module.

1. **Yes to (a) as you propose it.** On Windows, on a fresh store, with no override inherited and an inherited `LOCALAPPDATA` that the helper does not take as absolute, the child's `SPATIAL_IDE_AUDIT_LOG` is a fixed relative value. By my read of the code the kernel refuses a relative override before it opens a file, and the shell's execute then returns a refusal with that text after it has consumed the grant. No log is moved and none is written. The text differs from main's app's in that case; the form says so.

2. **One change to (c): an empty override is not passed through.** A pass-through rests on an empty variable reaching the child, which is the thing you set aside for (a), and where it does not reach the child on a fresh store the app writes its log under that store. So: where the inherited override is present and empty, the child's is a fixed relative value too, on each kind of store, and `resolveAuditLogPath` throws. Each of the two fixed values names its own case, so that the suite's log shows the cause. If the code gives a reason against this on the own store, it comes to me before the form is committed.

3. **`resolveAuditLogPath` and the override.** An override that is present and not absolute by the helper is no longer returned: the function throws and names the variable. This changes ADV-2026-11-15-13 item 3 (c) in that one point; a non-empty absolute override still comes first and unchanged. The form names the test of PR 383 that pins the old rule and changes with it.

4. **Off Windows: your first proposal.** The override, in both branches, is set on Windows alone, and `launchEnv` takes the platform as an argument. The form says as a limit, and may not claim otherwise, that off Windows a launched app's store is not the fresh folder, since the application-directory table does not read `LOCALAPPDATA` there. If neither `port-4-l2-smoke` nor `shell-real-app-run-macos-linux` carries that fact, it goes onto the one that first runs a suite off Windows, as an item to settle before such a run.

5. **(b) and the size: as you propose.** Past 150 lines the work stops and (c) is split off.

6. **The README stays in the first part.** I rule otherwise than you propose. After the change its paragraph would say two things of the harness that are untrue, on main, for as long as the order waits. By git, in none of the nine does the branch's own diff of the README hold a changed line of that paragraph. Eight of them add a block of lines at or near the file's end, where that section now stands on main, and each of the nine already meets main's changes to this file at its next merge of main, with a narrow read that compares the regions. One more changed paragraph adds little to that. So:
   - the scope is four files: the harness module, its node test, `selection.mjs` and the e2e README;
   - in the README, that one paragraph changes and no other line;
   - the worker sends the paragraph's Old and New to me in its list before the commit, written from the code's branches: each kind of store, the override absent, empty, relative and absolute, the inherited `LOCALAPPDATA` usable and not, and Windows against the other platforms.

7. **What the form says is not observed in an app run:** the app's refusal in the cases of items 1 and 2. It stands on the code. The form also says whether a test pins the kernel's refusal of a relative override. By the names of the tests in the audit log module I found none there; if none exists elsewhere, that is one item for the kernel lane's queue, S3, and not this piece's to build.

8. **Proof, form and gate:** as ADV-2026-12-04-21 items 4 and 6 have them, with the README paragraph compared with my answer by script. On this the form may be committed and the worker dispatched.
