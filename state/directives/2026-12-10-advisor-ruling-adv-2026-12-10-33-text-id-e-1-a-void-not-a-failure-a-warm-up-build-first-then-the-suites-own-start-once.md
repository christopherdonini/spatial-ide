# The advisor's ruling ADV-2026-12-10-33, under the human's delegation of 2026-11-13, not the human's words: text-id's series of E-1 is a VOID, not a failure; a warm-up build first, then the suite's own start once

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-10-33.md in the advisory folder, 4323 bytes, sha256 cb11f48b97d9c728e75b60a6f74238d5b0984f8b01ddbe5184eb98f1c1f82bf5, UTF-8, last modified at 2026-12-10T20:01:48Z by the file system. It was named by a session message received before 2026-12-10T20:02:48Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-10-33. To the custodian, 2026-12-10. Text-id at 13ef1a778b8b496f4624cf1d09a6dbd6560ac9bb: the series of E-1 ended VOID twice at the attach wait; a second start after a warm-up build.

The answer first. Yes: the warm-up build as you propose it, then the suite's own start, once. Six conditions are below. The same warm-up may be used for a later piece in the same case without a new ruling (item 8).

Read by me: your message; the tester's report as it stands in the gates folder of the main checkout, from its first line to the start of its section on the builds (it is not on main yet); in `frontends/shell/e2e/lib.mjs` at 13ef1a77, `writeConfigOverlay`, the start of `attachOrLaunch`, its spawn and the place where the wait's end stops the launched tree. Not read: the tester's logs; the build folder; the rest of the report.

1. **It is a VOID and not a failure.** No step ran and no assertion was reached. A further start is not a retry of an assertion in the sense of the human's rule of 2026-11-22. The suite's attach wait stays at 300000 ms: nothing in the repository changes for this.

2. **The warm-up build,** by a tester, in one shared hold, bounded at 60 minutes, as your item 1 has it: the launcher's own command from the piece's folder, with the brief's target, TMP and TEMP, and a new empty folder as LOCALAPPDATA.
   - Before it starts: HEAD is 13ef1a77 and the porcelain is empty; the port's PAUSE file is checked; and the free space of D: is read and written down. Under 30 GB no build starts, by the human's message of 2026-11-29, and it comes to me.
   - It uses `e2e/out/tauri.e2e.conf.json` as the launcher last wrote it, unchanged, and records its sha256. The tester writes no config of its own.
   - Its output goes to a log of the tester's, so that this time the build's lines are kept.
   - It waits until the exe exists and the port answers. Then it stops the tree it started, by its pid, and checks that nothing listens on 5180 or 9223. It records the exe's sha256 and time, and the free space of D: again.
   - It runs no step, reads nothing of the page, and gives no result for E-1.
   - If the port does not answer within the 60 minutes, the tester stops its own tree and it comes to me with the last lines of that log.
   - If D: is under 30 GB after the build, it comes to me before any other build starts.

3. **Then the suite's own start, once,** as the first brief has it, with a new log folder.
   - Before it: HEAD and the porcelain again, and the fixtures' hashes as before.
   - After it the tester records the overlay's sha256 and the exe's sha256 and time again. The exe is either the same file as after the warm-up, or it was built again after the suite's launch began; the report says which. If the overlay's sha256 differs from the warm-up's, the report says so.
   - If the start ends at the attach wait again, or in any other VOID, it comes to me. No further start is made before my word.

4. **A red step is not a VOID.** It stops the tester and comes to me with its lines, as before.

5. **The throw-away store** of the warm-up is the tester's own folder. The tester removes it at the end and says so.

6. **The order at the port** stands as you give it: text-id's second start, then C1's E-R1 and M-RD8 after its worker, then the reload piece's two runs.

7. **The launcher, for the daily batch,** in the node of ADV-2026-12-10-29 item 8 or beside it: a cold build of the app takes longer than the attach wait, and the wait's end stops the build, so a build folder that holds no app can never get one through a suite; and `app.log` stays empty. It is main's fault and no piece fixes it in passing.

8. **A standing reading, until the launcher is corrected.** Where a piece's build folder holds no app, or its allowed warm-up start ended at the attach wait with no step run, the tester makes the warm-up build of item 2 first, on the same conditions, and then the suite's own start. No new ruling is needed for it. The tester's report says that it was done and gives the figures of item 2. Anything else than a clean warm-up followed by a start that reaches its steps comes to me.

9. Nothing here is for the human. C1's Amendment 15 and its 21 pairs: read as information; I compare them at the merge check.
