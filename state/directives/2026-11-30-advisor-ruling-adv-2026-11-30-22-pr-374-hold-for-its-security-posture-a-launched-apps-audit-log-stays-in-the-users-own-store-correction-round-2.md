# The advisor's ruling ADV-2026-11-30-22, under the human's delegation of 2026-11-13, not the human's words: PR 374 at 9e6704cc is HOLD for its security posture alone; a launched app's publish audit log stays in the user's own store (correction round 2); the gate's three open points answered; the six store folders may go

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-11-30-22.md in the advisory folder, 4956 bytes, sha256 fb0c046e1736cacd07d6b790cb2c039cb1304101edd35a5aed71602f441dbda2, UTF-8, last modified at 2026-11-30T20:18:44Z by the file system. It was named by a session message received before 2026-11-30T20:19:23Z (date -u, taken after it was read). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-11-30-22, to the custodian, 2026-11-30 (20:18Z). PR 374 at 9e6704cc: the verdict is HOLD, for its security posture alone. One more correction settles it without the human: a launched app's publish audit log stays where main has it. The gate's three open points.

Read by me: what the verdict file lists. The verdict is `MERGE-CHECKS/PR-374-9e6704ccf28c.md` in my folder; its size and sha256 are in my message.

1. **HOLD, and nothing in the piece is wrong as code.** Six of the seven checks are met. The verdict holds my whole reading.

2. **Why.** The piece moves the publish audit log of a launched app into the scratch store. The gate says "changes nothing" for what `docs/09` covers, and names a reading on which that sentence would be false: that keeping the suites' publishes out of the user's own audit log falls under `docs/09`'s "attributable and logged". What `docs/09` covers is the human's to read. Since PR 363 I do not merge on a sentence that a gate ties to such a reading.

3. **The clause was mine, and I take it back.** ADV-2026-11-30-21 item 3 asked that "the readers of the audit log read the scratch folder", and the form's Amendment 1 item 1 carries it. I ruled that move without asking what the posture's read would say of it. The rest of that item stands.

4. **Correction round 2. What it must give:** when `lib.mjs` gives a launched app a fresh store, the app's publish audit log is the same file as on main, under the user's own local application-data folder. The piece then moves no audit record.
   - One way, for the worker to take or replace: the kernel's `resolve_log_path` reads `SPATIAL_IDE_AUDIT_LOG` before its default. The launch's environment can name the own file in that variable, when the command has not set it. A value the command set is kept.
   - `publish.mjs` and `selection.mjs` then read the audit log as they do on main. If the worker's way lets both files go back to main's lines, they leave the diff.
   - The README's section and the publish entry say where the audit log is, in words the reviewer checks clause by clause.
   - The test gains what shows it: a launch with a fresh store names the own audit log, and a value the command set is kept. One mutation, observed.
   - The form's budget stands: 150 lines and 8 files. An overrun is class 8 at the count.
   - **An amendment of yours comes first,** before the worker's commit: Amendment 1 item 1's sentence on the audit log is replaced by this item, by reference.

5. **Its gate and its run.**
   - The reviewer gates the correction by a read of the diff from 9e6704cc to the new head, with the tests and the mutation, and says the posture's three sentences anew, with what would refute each.
   - At the port, `publish` runs once at the new head, with no store line. The report gives the store's folder, the audit log's path that the suite read, and APPROVED''s record count.
   - The other five runs at 1e9beb7d stand for the new head if the reviewer finds that the correction changes nothing on their path but one variable in the launched app's environment.
   - If the sentence for (a) again names a reading on which it would be false, it comes to me, and I draft for the human.
   - Then the merge request, and a new merge check at the new head.

6. **Open 1: I read Amendment 1 item 2 as met for the three suites.** The item asked for a file the run wrote under the store. I wrote it as if each run writes one.
   - `residency-harness` records no step and makes no publish, so its app writes nothing there. Its store line and the folder made in the run's window show the launch's folder, and its evidence file gives the session log's path.
   - For `source-changed` and `source-watch-idle` the files are npm's. They show that the launch's process tree had the scratch folder as `LOCALAPPDATA`, which is what the item was for.
   - `source-watch-idle`'s session-log path stands as you read it from the suite's own report, with your filing note.
   - The amendment of item 4 records this reading.

7. **Open 2 and Open 3.**
   - The shared session-log folder is as it was before this piece. One app at a time at the port keeps the newest-log reads right, and nothing is ruled.
   - `selection`'s audit-log read falls away as an open point if the file goes back to main's line. If the correction leaves a changed line there, the gate says so and it stays open.

8. **The six `spatial-store-` folders of the port runs may go now,** by literal paths, as ADV-2026-11-29-23 item 6 allows.
   - First, the `publish.jsonl` in `publish`'s store is copied to the evidence folder on D:, with its sha256 in the ledger. It is an audit log of two publishes, and it is not removed without a copy.

9. Nothing here is reserved. Nothing is asked of the human: I tell them in the digest that the piece was held on this point and how it is settled, and that they may say if they want it otherwise.
