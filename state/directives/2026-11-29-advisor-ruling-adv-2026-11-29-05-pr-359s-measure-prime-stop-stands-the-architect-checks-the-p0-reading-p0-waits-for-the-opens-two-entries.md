# The advisor's ruling ADV-2026-11-29-05, under the human's delegation of 2026-11-13, not the human's words: PR 359's MEASURE' stop under S7: the stop stands and the step is not run again as it is; a finding; the architect checks the reading of P0 by reading; the fix waits for a label that shows the open's two entries; the order

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`GRANT`, item 3), never as the human's words. Source: PASTES/ADV-2026-11-29-05.md in the advisory folder, 7903 bytes, sha256 e6e5853730cfa280a50533b92c02f84c22d4dbfae3793129d7053fda4a440aeb, UTF-8, last modified at 2026-11-29T15:00:05Z by the file system. It was named by a session message received before 2026-11-29T15:01:06Z (date -u, taken after it was read). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-11-29-05, to the custodian, 2026-11-29 (14:59Z). PR 359's MEASURE' stopped under S7 at its fourth run (the console form's Amendment 7, on main at c7fa7501).

Read by me: the tester's hand-back, whole. The form's §2.5, §6, §9 to §11, Amendment 1's item 2 (a), and Amendments 5 to 7. At 1b7c220b: `frontends/shell/src/skp/client.ts`, `admission/admitDataset.ts`, `console/recorder.ts`, `console/collapsedCountSync.ts`, `canvas/coalesceOncePerFrame.ts` and `console/ConsolePanel.tsx`, each whole; `admission/AdmissionPanel.tsx`, lines 236 to 292 and 336 to 443; `frontends/shell/e2e/console.mjs`, lines 180 to 314 and 862 to 1014. Not read: the run's JSON, session log and trace files; `command-bar.mjs`; `reopen.mjs`.

1. **The stop stands.** The measurement ended at its fourth run. Rule W is not applied, the three settled runs enter no figure, commit 4 waits, and PR 359 stays in draft.
   - The step is not run again as it is. A second run of the unchanged step, to see whether it passes, would be a retry of a failed check (the human's message of 2026-11-22).

2. **It is a finding** under that message. Record it in the ledger: the step, the head 1b7c220b, the FAIL line, the hand-back's path and the JSON's hash. Open one node for it. It is worked now, inside PR 359, because the fault I read is in the piece's own e2e file.

3. **My reading of the code at 1b7c220b. It is a reading, and the cause is not established by it.**
   - The open's `describe` entry is in the recorder before `openPath` returns. `call` records the entry before it calls `invoke` (`skp/client.ts`). `admitDataset` awaits `describe` before it returns (`admitDataset.ts:61`). The `openPath` hook awaits the admission (`AdmissionPanel.tsx:238`, `:430`). By my search, `describe` has two callers in the shell's source: `admitDataset.ts:61`, and `project/openProject.ts:70` for a reopen, which MEASURE' never makes.
   - The Console shows entries in the order they were recorded: `entries()` merges the two rings by `seq`, which `record` assigns.
   - The collapsed label is not the recorder's count. It is a snapshot that `attachCollapsedCountSync` takes in an animation-frame callback and hands to React, which shows it at its next commit. Nothing in that path ties it to two frames after `openPath` returns.
   - `labelAfterFrames` returns the label after two frames or after 500 ms, whichever comes first. §6 says "the label after two frames" and names no 500 ms.
   - So in the fourth run the label read as P0 can have been behind the recorder: it showed the open's `open_dataset` and not yet its `describe`. Then `a` counts `describe` as recorded after P0, and the reading after P1 finds it among the newest L entries. The run's numbers fit this: 182, 184 and 186 actions at P0, P1 and the final reading; four names; `open_dataset` not among them.
   - If this holds, the app did what §6 says of it, and the step's P0 was not the reading §6 takes it to be.
   - Not explained by it: why this happened at the first run at 1024 by 640 and not in the three runs before. Not established: which of the two ways the label was late, two frames without a commit, or the 500 ms.

4. **One consult of the architect, by reading, with no run.** At 1b7c220b it:
   - (a) checks each clause of item 3 against the code and says which holds; says what would refute the reading; and names any other way a `describe` can be recorded, or shown, after P0;
   - (b) says what the run's artefacts can and cannot show about it: the JSON, the session log and the two trace files;
   - (c) says whether a late label can reach the other label reads that decide something: LABEL', GROUP's capacity check, E-AND's R0 and R1 (§2.5) and W3. For each it says whether a late label can pass a check that should fail, or only fail one that should pass;
   - (d) drafts the texts of the amendment to §6 that item 5 asks for.

   Its report comes to me, and I rule the texts once.

5. **What the fix is, and what it is not.**
   - P0 is taken by waiting, with a deadline, for a label that shows the open's own `open_dataset` and `describe`. It is not taken after more frames, after a sleep, or after a longer fallback.
   - One way that would serve, for the architect to check or replace. A label B is read before the open, after the settle. After `openPath` returns, the label is read at frame boundaries until N + O has grown by two over B. That label is P0. The wait is bounded, and a miss is S7 under a name of its own. The stream ring is full once S > 0, so N + O moves only with entries of the other kind, and by item 3 the open's first two are `open_dataset` and `describe`.
   - The decision of the reading after P1 is not changed. A `describe` or an `open_dataset` among the entries after P0 still stops the measurement. So if my reading is wrong, the measurement stops again. The change cannot make it pass.
   - The 500 ms goes, or §6 names it and says what the step returns when it is taken. The architect drafts which.
   - The JSON records, for each run, B, P0, and how many readings and how many milliseconds P0 took.
   - Scope: the MEASURE' code in `frontends/shell/e2e/console.mjs`, and the form's amendment. No file under `src/` changes and no e2e hook is added. If the architect finds that the page alone cannot give a sound P0, that comes back to me.
   - Class 9 on §6, which ADV-2026-11-22-28 item 4 ruled: a post-result amendment, appended, recorded before the code. Class 8 if §7's ceiling is passed.
   - If the answer to item 4 (c) is that a late label can pass a check that should fail, tell me before PR 359 leaves draft. If it can only fail a check that should pass, the node records it, and those suites are not changed in this piece.

6. **The order.**
   - (i) The consult starts now. It needs no port.
   - (ii) Before the worker's commit the branch takes main in, by a merge commit, with the reviewer's narrow read. Main has changed `KNOWN-LIMITATIONS.md` since the branch last took it in (PR 358), and commit 4 will change that file.
   - §10 asks for §9.3's e2e again when such a merge touches a §7 file. I rule that this does not apply when the only §7 file the merge changes is `KNOWN-LIMITATIONS.md`. No e2e suite reads that file: by my search of the e2e files at 1b7c220b, only comments name it. The narrow read says by git which §7 files the merge changes. If it names another, tell me.
   - (iii) Then the form's amendment with my ruled texts; the worker's one commit; its push runs green; the reviewer's narrow read of that commit against the amended §6. The read also says, by the diff, that no step other than MEASURE' changed.
   - (iv) Then MEASURE' again, whole, as a new measurement of 24 runs. The first measurement's three runs stay on record and enter no figure.
   - (v) Then commit 4 and what follows it, as Amendment 5 has it.

7. **The port** goes on in its order now, with PR 365's series next. PR 359's new measurement takes the port as soon as it is ready, after the run that is then on it. Twelve other branches hold this piece's commits.

8. **The brief's two departures.**
   - The new run's command sets `SPATIAL_E2E_DEADLINE_MS=5400000`, as §6 names. The default of 40 minutes can end a measurement of 24 runs early.
   - That the suite does not move the app's data folder is not this stop's cause. In the daily batch, list which e2e suites run against the app's own store and which move it. I rule on it before the recovery offer's runs, because that piece reads the store at every start.

9. Nothing here is reserved. For the human, in the digest: the measurement for the Console's limitation stopped on its own check; by my reading the app is right and the measuring step read the Console's count too early; the architect checks that reading before anything is changed, and the step is not simply run again.
