# The advisor's ruling ADV-2026-11-29-12, under the human's delegation of 2026-11-13, not the human's words: PR 359's MEASURE' after the architect's consult; the cause; the texts of the amendment to section 6; the consult's two questions

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`GRANT`, item 3), never as the human's words. Source: PASTES/ADV-2026-11-29-12.md in the advisory folder, 9054 bytes, sha256 4c69cbf029c82f4dd41b5e3e84d09c95a34c762830bf553dad21406b90977801, UTF-8, last modified at 2026-11-29T16:21:03Z by the file system. It was named by a session message received before 2026-11-29T16:21:31Z (date -u, taken after it was read). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-11-29-12, to the custodian, 2026-11-29 (16:20Z). PR 359's MEASURE' after the architect's consult: the cause, the texts of the amendment to §6, and the consult's two questions. This is the one ruling on the texts that ADV-2026-11-29-05 item 4 names.

Read by me: the consult, whole (`state/consults/2026-11-29-console-stream-lane-measure-prime-p0-label-architect-consult.md`, on main at 6b1c1e7c; I read it in your working tree before it was filed, and the filed file has the same sha256, 48ee9a1473f918581b30f55f87f70b1d385a453128c222ed9ff24fb2f9a190a0). The form on main: §6, §11, Amendment 1's item 2 (a) and Amendment 2. At 1b7c220b: `frontends/shell/e2e/console.mjs`, lines 690 to 810 and 862 to 1014; the piece's diff of that file, its hunks in and around `stepGroup`; and the unit tests' names for the Console's two toggles, by a search. Not read: the run's JSON, session log and trace, which the consult read.

1. **The cause is established, by the consult's item 1 (a), clause 5.** The run's own counts fix it, as the consult reads them from the JSON. Run 3 ended at 180 entries, and the drawer's close made 181. The open then recorded `open_dataset`, `describe` and `close_dataset`, and P1 showed 184. So P0's 182 is the recorder with `open_dataset` in and `describe` not yet in. The code records `describe` before `openPath` returns. The label read as P0 was therefore behind the recorder.
   - The ledger entry and the node take that as the cause.
   - Not established, and the amendment does not claim it: which way the label was late, and why at the first run at 1024 by 640.
   - The fix addresses the cause whichever way it was: P0 is no longer read at a fixed number of frames or on a timer. It is the first label that shows the open's two entries.

2. **The amendment is the architect's draft, items 1 to 4, with the New texts as fenced below.** Its Old texts are the two the draft names, each standing once in the form, and item (d) below adds a third. Your script copies each Old from the form and each New from this file, and hashes them. The heading and item 1 name ADV-2026-11-29-05 items 4 (d) and 5 and this ruling.

   (a) §6, One run, steps 3 and 4. New:

````text
  3. B, the label at the second animation frame after the settle (see P0's wait, below), then `openPath`, which must be `admitted`;
  4. P0, taken by P0's wait;
````

   (b) Added to §6, after One run:

````text
- **P0's wait.** With S > 0 at B the stream ring is full, so the label's N + O grows by one for each entry of the other kind recorded, and by nothing else (`push`, `count` and `droppedCount` in `frontends/shell/src/console/recorder.ts`). After `openPath` returns, the label is read at each animation frame, in one `page.evaluate`, until it parses and its N + O is at least B's N + O plus 2. That reading is P0. The open's first two entries of the other kind are its `open_dataset` and its `describe` (the open's own entries of the other kind). So when B was current and no other entry of the other kind came between, P0 shows both; it may show the open's `close_dataset` too. If B is behind the recorder, or an entry of the other kind that is not the open's is recorded after B and before the open's `describe`, P0 can come before that `describe`, and the reading after P1 then stops MEASURE'.
- **Its bound:** 30000 ms from the start of the wait, the bound of the readings after P1; a harness bound and not a latency claim. A timer ends the wait and never gives a reading. A miss is S7: `MEASURE': cannot tell the open's own entries from any other: P0 not reached: within 30000ms the label did not show the open's open_dataset and describe (<k> readings; B: <text>; last: <text>)`.
- **B** is read the same way, at the second animation frame, under the same bound, with no condition but that it parses. A miss is S7: `MEASURE': cannot tell the open's own entries from any other: B not read: no parsed label at an animation frame within 30000ms of the settle (<last text>)`. A B that shows S = 0 stops MEASURE' with the warm-up's text.
- **The decision after P1 is unchanged.** A `describe` or an `open_dataset` among the entries recorded after P0 still stops MEASURE' (the reading after P1, its step 4). As before, an entry recorded before P0 is not read by it; the JSON's B and P0 show how many entries of the other kind came between them.
- **The 500 ms.** B and P0 are never read on a timer. P1, the warm-up's readings and each reading after P1 still wait for two animation frames or 500 ms, whichever comes first. A reading taken at 500 ms is the label, or the open drawer, as the page shows it then: the recorder's state at an earlier instant, never ahead of it. At P1 it can only lower stream-added and other-added, or fail the check that Δtotal > 0. In the warm-up it can only add a warm-up open, or stop MEASURE' under the warm-up's S7. A reading after P1 taken at 500 ms is kept or discarded by that reading's own rules.
````

   (c) Amendment 1, item 2 (a), §6, The reading after P1, its last paragraph. New:

````text
  The JSON records, per run, how many readings P0's wait made and its milliseconds, a₁, a, L, the names found and the four labels: B, P0, P1 and the final reading's. A run that stops is recorded apart from the runs, with what it read before the stop and the stop's text, and enters no figure. A stop ends MEASURE' at that run; it is not retried.
````

   (d) §11, S7, as Amendment 1 words it. Old, standing once in the form:

````text
(§6, the warm-up and the reading after P1)
````

   New:

````text
(§6, the warm-up, P0's wait and the reading after P1)
````

3. **Where I changed the draft, and why.**
   - The bound is 30000 ms, not 5000 ms. §6 already bounds MEASURE's readings to 30 s, and the code has that bound as `MEASURE_READ_BOUND_MS`. One bound serves, and no constant is added. The length of the wait changes nothing that passes: the wait ends at the first label that shows the two entries. A miss ends a measurement of 24 runs, and on a shared machine 5 s is a short time for that.
   - The draft said that P0 "shows both" and, two sentences on, that it may not. The text now says when it shows both.
   - The draft's sentence "The wait cannot make a run pass that the reading after P1 would stop" is out. An entry recorded before P0 is not read by the reading after P1, with the old P0 as with the new, so the sentence said more than the step gives. The text now says so, and the JSON's B and P0 show the count.
   - B is checked for S > 0, since the first sentence of P0's wait rests on it.
   - §11's S7 names P0's wait, so that the stop's list is true.

4. **The consult's question 1: GROUP's toggle check.** It does not block PR 359's leaving draft, and it is not changed in this piece.
   - The case needs a page that commits nothing for more than 1.5 s after two frames were seen, while the trace is quiet, and it needs the very defect the check guards: a click on a group header that records nothing.
   - The check's own lines are older than this piece and are not in its diff. The piece changes the label's parser, which the check reads through, and the step's closing line.
   - It is recorded in the finding's node as its second item, S3. By my search no unit test asserts that a click on a group header records `console.toggleGroupExpanded`, so GROUP' is that defect's only guard. The node says that. The piece that next changes GROUP' takes the count before the click from a label known to be current.
   - The node also records the consult's other answers of (c): for LABEL', GROUP's capacity check, E-AND's R0 and R1 and W3 a late label can only fail a check that should pass. Those suites are not changed in this piece.

5. **Question 2:** answered by items 2 (d) and 3.

6. **Scope, class and count.**
   - In `frontends/shell/e2e/console.mjs`: `measureRun`, `stepMeasure` and one new helper in the MEASURE' section. `labelAfterFrames`, `readConsoleAfterP1`, `measureReadAfterP1`, `parseConsoleLabel` and every other step are unchanged. No file under `src/`, no hook.
   - Class 9 on §6 and §11, recorded by this amendment before the code. If §7's count at the worker's commit passes 850, that is class 8, recorded before the commit; nothing is cut to fit.

7. **The order is ADV-2026-11-29-05 item 6, from its (ii):** the branch takes main in at main's tip, with the narrow read; the amendment; the worker's one commit; its push runs green; the reviewer's narrow read of that commit against the amended §6; MEASURE' whole, with `SPATIAL_E2E_DEADLINE_MS=5400000`; then commit 4.
   - The reviewer's recompute of the JSON (§9.2) also says, for each run, how many entries of the other kind P0 shows over B.

8. Nothing here is reserved. For the human, in the digest: the architect confirmed from the run's own numbers that the measuring step read the Console's count too early and that the app was right; the step now waits until the count shows the open's two entries; the measurement is made again, whole.
