*Filed by the custodian: the hand-back of the architect's consult by reading on PR 359's P0 (ADV-2026-11-29-05 item 4; the console form's Amendment 8 item 4), at 1b7c220b, with no run. The architect (claude-opus-5-5) was dispatched as logged at 2026-11-29T15:29:10Z (date -u). By the facts script its records run from 2026-11-29T15:29:03.810Z to 2026-11-29T15:44:28.926Z, every one on claude-opus-5-5; it made 66 Read calls, 60 Grep calls and its hand-back, and none of its calls touches the main checkout. Its hand-back is below as received, with the harness indent removed; nothing is masked. 22764 bytes, sha256 efe535598d0d9dda08f6fa4211572f1397c28028abf619183ea9ef0e5f0017e0. Its readings, drafts and questions are the architect's, for the advisor to rule; nothing in it is a ruling.*

---

cut/console-stream-lane @ 1b7c220b9f102088132ced998cfaaa32f1d04610 (the code). The records were read at main @ 1e2f7f983e3626ac9ee8fe6d44279b6ed6d1af8b. This is a consult by reading. No verdict was asked for, and nothing here is a ruling.

SUMMARY
1. Every clause of ADV-2026-11-29-05 item 3 holds at 1b7c220b. Item 3's fifth clause also holds, more strongly. The JSON's counts show that P0's snapshot was taken after the open's `open_dataset` was recorded and before its `describe` was. The code records `describe` before `openPath` returns, so the label read as P0 was behind the recorder. This is established, not just possible.
2. Only two places call `describe`: admitDataset.ts:61 and openProject.ts:70. MEASURE' reaches only the first. The open recorded exactly its own three entries, and there was no second `describe`.
3. The artefacts cannot tell which way the label was late (frames without a commit, or the 500 ms timer). The session log and the console trace show that run 4's post-open commit came tens of ms later than in runs 1 to 3. That fits a commit lag of a few frames. It weighs against a main thread blocked for 500 ms, but it does not exclude frames being held back. Only the console trace covers MEASURE'.
4. In (c), a late label can only fail a check that should pass. That holds for LABEL', GROUP's capacity check, E-AND's R0 and R1, and W3. One finding is outside (c)'s list: GROUP's toggle check (console.mjs:790-807) can pass falsely under a late `beforeClick`, if the page's main thread is starved for more than 1.5 s. Ordinary use does not reach it. I am reporting it to you before draft ends, as item 5 asks.
5. Item 5's sketch serves, kept, with five refinements: at least two over B; B read with no timer; a miss text that carries S7's clause; a timer that only ends the wait; and the stopping run recorded apart from the runs.
6. Scope: `measureRun` and `stepMeasure` change, and one new helper is added in console.mjs's MEASURE' section. No file under src/ changes and no hook is added, because the page alone gives a sound P0. I estimate about 30 to 40 numstat lines. Class 8 is needed only if the head's §7 count is above about 810.

---

1. ADV-2026-11-29-05 ITEM 4

(a) Item 3, clause by clause, at 1b7c220b.

- **Clause 1** (the open's `describe` is in the recorder before `openPath` returns). It holds.
  - `call` records the entry at frontends/shell/src/skp/client.ts:59, before `invoke` at :61. `describe` goes through `call` at :97-98.
  - `admitDataset` awaits `describe` at admitDataset.ts:61, after `open_dataset` at :57. It returns `admitted` only after that, at :65.
  - The single `openPath` hook is at AdmissionPanel.tsx:421. It awaits `admitPath` at :430, and `admitPath`'s `admit` is `admitDataset` (:353). `runAdmitPath` awaits it at :238.
  - MEASURE' calls only that hook (console.mjs:312-313, :958, :988), and it checks for `admitted` (:959).
  - Every caller of `describe` in src (excluding tests):
    - admitDataset.ts:61;
    - project/openProject.ts:70, reached only through `reopenPath` (AdmissionPanel.tsx:363-375, :366). Its callers are `handleProjectPick` (:386-389), `handleRelink` (:393-401) and the reopen hooks registered from :445. MEASURE' makes none of these calls.
  - Every other `describe` hit in src is a read of `admitted.describe`, a comment, or the registry row (surfaceRegistry.ts:87).
- **Clause 2** (entries are shown in the order they were recorded). It holds.
  - `seq` comes from one counter (recorder.ts:239), assigned at :251, :283 and :309.
  - `entries()` merges the two rings by `seq` (:363-373).
  - The expanded drawer renders that order (ConsolePanel.tsx:49-51, :67, :97).
- **Clause 3** (the collapsed label is a snapshot taken in an animation frame and committed by React). It holds.
  - The wiring is ConsolePanel.tsx:46-47, `attachCollapsedCountSync(consoleRecorder, setSnapshot)`.
  - The snapshot is read inside the coalesced callback (collapsedCountSync.ts:60-65), scheduled on every notify (:68). That callback is a `requestFrame` callback (coalesceOncePerFrame.ts:51-56).
  - The label is rendered from React state (ConsolePanel.tsx:42, :69, :85).
  - Refinement: the coalesced callback was registered before `labelAfterFrames`' first frame request, so it runs in that frame or an earlier one. A two-frame read therefore always comes after the snapshot is taken. What nothing ties down is React's commit of `setSnapshot`, plus the timer.
    - My reading of React 18.3 with `createRoot` (package.json:63-64, bootstrap.tsx:25), not of this repo: a `setState` inside an animation-frame callback is scheduled and is not committed synchronously.
  - Also, a snapshot is taken synchronously when the drawer collapses (collapsedCountSync.ts:67).
- **Clause 4** (`labelAfterFrames` returns after two frames or 500 ms). It holds.
  - The race is at console.mjs:879-883. It is used at P0 (:960), at P1 (:964) and in the warm-up (:986, :991).
  - The same race sits in `readConsoleAfterP1` (:894) and in command-bar.mjs:381 and :384.
  - §6 One run step 4 names no 500 ms.
- **Clause 5** (the P0 label was behind: it showed `open_dataset` and not `describe`). It holds, and it is established.
  - Run 3's final reading was 180. The drawer's close (console.mjs:970, clicked because the final reading's label shows the drawer open) then records one toggle, giving 181.
  - The open then records `open_dataset`, `describe` and `close_dataset`, in code order: admitDataset.ts:57 and :61, then App.tsx:1645-1647 after the commit.
  - P1 = 184 = 181 + 3, so nothing else of the other kind was recorded. O = 0 throughout, so there was no eviction.
  - P0 = 182 is therefore a recorder state with `open_dataset` recorded and `describe` not yet recorded. That state precedes `openPath`'s return (clause 1).
  - Runs 1 to 3 show the same four entries, with P0 = P1 (168→172, 174→178).
- **Clause 6** (if this holds, the app did what §6 says). It holds. The open's own entries of the other kind (Amendment 1, item 2 (a), §6) are exactly what the counts show.
- **Clause 7** (not explained, not established). Agreed. (b) adds only timing.

What would refute the reading:
- a path by which the hook returns `admitted` before `describe` is recorded (none found);
- a run-4 count with more than the four entries after 180 (the JSON shows four);
- under the new P0, a P0 at or above B + 2 and a reading after P1 that still finds `describe`.

Every path by which an entry can be recorded (all pass through recorder.ts:249, :281 or :307):
- `record`: only `call` (skp/client.ts:59), covering every SKP command in that file. Those I read: :88, :98, :119, :133, :137, :146.
- `recordNamed("binding-command")`: diagnostics/log.ts:21 (stream kind), streaming/dataPlaneClient.ts:26, publish/client.ts:37, :62, :97, :139, skp/crsCatalog.ts:32, skp/dialog.ts:12, :28.
- `recordNamed("gui-action")`:
  - App.tsx:1305, 2063, 2070, 2079, 2084, 2090, 2098, 2131, 2161, 2485, 2525, 2677, 2678;
  - ErrorBanner.tsx:39;
  - ConsolePanel.tsx:80, :124;
  - StudioLayout.tsx:101-103, 106-107, 110, 116;
  - NoticesPanel.tsx:37;
  - PublishPanel.tsx:375, 595;
  - StylePanel.tsx:197, 225, 244.

After P0, MEASURE' can reach only these:
- stream entries;
- `close_dataset` (App.tsx:1647);
- `binding_data_plane_attach` (dataPlaneClient.ts:26, once per process);
- the reading's toggles (ConsolePanel.tsx:80, :124);
- the drawer's close (console.mjs:970).

Every other path needs an operator action or a step MEASURE' does not take.

Every path by which an entry can be shown:
- the collapsed label (ConsolePanel.tsx:47, through collapsedCountSync.ts:65-68);
- the expanded drawer (ConsolePanel.tsx:49-60). Its label and rows come from one `sync`, and so from one recorder instant.

A `describe` recorded before P0 shows among the entries after P0 only through a P0 that lags, whether frame-taken or timer-taken. I found no other way.

(b) What the artefacts can and cannot show.

The console run wrote ms-07-out-console-render-trace-1795960348585.json (console.mjs:1266-1273, in `main`'s `finally`, so it spans the whole suite). The regression trace's first `at` is 1795959961798, and the admission-remediation trace's is 1795960307832. Both were written by REGRESS' child suites, and both begin after the MEASURE' JSON was written (1795959957793). They hold nothing of MEASURE'. I read only the console trace.

- **The JSON.**
  - It can show the counts in (a) clause 5. Those fix P0's instant between the two records, and they exclude a second `describe`.
  - Run 4's stream-added would have been 264 (1531 − 1267), against 223 in runs 1 to 3.
  - It cannot show when P0 was read, how many frames passed, or whether the timer fired. It has no record of run 4, because the stop is thrown before the push (console.mjs:997, :1001-1003).
- **The session log** (the app's own epoch-ms stamps).
  - From the open's `producer-pool-poll active` line to `producer-pool-poll stopped reason=closed`: 27, 18 and 24 ms in runs 1 to 3, and 62 ms in run 4 (log lines 390-391, 513-514, 636-637, 759-760).
  - From the same line to the initial untiled terminal: 208, 188 and 152 ms, against 388 ms (lines 392, 515, 638, 761).
  - By its text, the second line follows the close. I did not trace its source in the code. The close is sent from the effect after the admission's commit (App.tsx:1645-1650).
  - So run 4's commit and effects came tens of ms later than in runs 1 to 3. That fits "frames without a commit". It weighs against a main thread blocked for 500 ms, because the close reached the host 62 ms in. It does not exclude frames held back while tasks ran.
- **The console trace** (Node's receive clock). From `describe.extent` to the canvas unmount, which is the admission's commit: 5, 4 and 6 ms in runs 1 to 3, and 19 ms in run 4 (trace lines 7596-7603, 9960-9967, 12324-12331, 14688-14695). Same direction.
- **None of them** records frame times, the commit of the Console's snapshot, the label over time, or which branch of the race resolved. None explains why 1024×640.

(c) Can a late label reach the other label reads that decide something?

What all of these rest on: a label is a snapshot of the recorder at an earlier instant, never ahead of it. N, S, O and N + D never decrease (recorder.ts:339-348, :379-381).

- **LABEL'** (console.mjs:853-861, `readConsoleLabel` with no wait, after a 3 s settle). Only fail: S never decreases, so a late label can show S = 0 when the true S > 0, but never the reverse.
- **GROUP's capacity check** (:716, :733, :746-750). Only fail.
  - A late baseline makes R and the drops since larger, and `room` smaller.
  - The final label is read after `readItems`, in the same open drawer, where the label and rows come from one `sync` (ConsolePanel.tsx:49-57). So it is of the same instant as the rows read, or later.
- **E-AND R0** (command-bar.mjs:466-467, :381). Only fail.
  - `waitCommitted` (:463, :375, :354-364) saw card A's row at ok before R0, so R0 cannot come before that row.
  - What a late R0 misses is toggles and stream entries. They enlarge L and ΔO, which can reach F2′, but they add no `record_step`.
- **E-AND R1** (:384, :486-510). Only fail, by the lag.
  - Each reading is a consistent snapshot, and §2.5's arithmetic is exact for any consistent pair.
  - A pass needs card B's single row at ok at that instant.
  - The residual case: a second row from card B's commit recorded inside the lag, after a 3 s settle. Even a current reading leaves that sampling window open. Ordinary use does not reach it.
- **W3** (reopen.mjs:15). Only fail. The suite's reads (:139-153, :172-180) decide on rendered rows, and the label is printed only (:268, :283, :319, :346, :362). A late drawer lacks a row, and the poll runs to its 30 s bound.
- **Outside (c)'s list** (item 5 says to tell you before draft ends): GROUP's toggle check (console.mjs:790-807) can pass a check that should fail.
  - The case: `beforeClick` is late by exactly one `console.toggleGroupExpanded` entry, from `expandAllGroups`, and the click records nothing (the recorded mutation 2 case, :696-699). The label then catches up by 1, and the newest row is a toggle row.
  - This needs React not to commit an already-taken snapshot for more than the 1500 ms settle (:790), after `waitForNextConsoleFrame` saw two frames (:190-194, :208). Ordinary use does not reach it.
- **MEASURE's own reading after P1** (not asked about). With the timer, a reading only continues, discards or stops (console.mjs:899, :908, :934). Nothing after P1 enters a figure.

(d) Drafts below, in item 2.

2. THE AMENDMENT'S TEXTS (my drafts, for the advisor to rule)

Item 5's sketch serves as it stands, kept with these refinements:
1. "At least two over B", because snapshots coalesce and runs 1 to 3 had P0 = B + 3.
2. B is itself read on frames, with no timer. A B behind the recorder, or an unrelated other-kind entry between B and `describe`, can only end the wait early, and the reading after P1 then stops. By code, B is current in this sequence: the collapse snapshots synchronously (collapsedCountSync.ts:67), and there are 3.5 s or more before B.
3. The miss text begins with S7's existing clause, so §11 needs no edit. If you prefer, §11's S7 parenthetical can gain "P0's wait" by one more Old/New.
4. The timer only ends the wait and never gives a reading.
5. The stopping run is recorded apart from `runs`, so rule W's script is unchanged.

On the 500 ms: it goes from B and P0. §6 names it for P1, the warm-up and the readings after P1, where a timer-taken reading can only lower a figure, add an open or stop the run.

The Old texts below are copied from my Read of the form at 1e2f7f98. The custodian's script re-copies and hashes them before filing.

### Amendment N — DATE — post-result amendment (class 9, ADV-2026-11-22-28 item 4): MEASURE's P0, taken by a wait for the open's two entries (ADV-2026-11-29-05 item 5)

*Appended, and recorded before the code it declares. Nothing above is edited.*

1. **Authority.** ADV-2026-11-29-05 items 4 (d) and 5, ruled on the architect's consult `state/consults/2026-11-29-console-stream-lane-measure-prime-p0-label-architect-consult.md`.

2. **§6, One run, steps 3 and 4.** Old (verbatim, the form at 1e2f7f98, sha256:<by the custodian's script>):

````text
  3. `openPath`, which must be `admitted`;
  4. P0, the label after two frames;
````

New:

````text
  3. B, the label at the second animation frame after the settle (P0's wait), then `openPath`, which must be `admitted`;
  4. P0, taken by P0's wait;
````

3. **Added to §6, after One run:**

````text
- **P0's wait.** With S > 0 at B the stream ring is full, so the label's N + O grows by one for each entry of the other kind recorded, and by nothing else (`push`, `count` and `droppedCount` in `frontends/shell/src/console/recorder.ts`). After `openPath` returns, the label is read at each animation frame, in one `page.evaluate`, until it parses and its N + O is at least B's N + O plus 2. That reading is P0. The open's first two entries of the other kind are its `open_dataset` and its `describe` (the open's own entries of the other kind), so P0 shows both; it may show the open's `close_dataset` too. If B is behind the recorder, or an entry of the other kind that is not the open's is recorded after B and before the open's `describe`, P0 can come before that `describe`, and the reading after P1 then stops MEASURE'. The wait cannot make a run pass that the reading after P1 would stop.
- **Its bound:** 5000 ms from the start of the wait, a harness bound and not a latency claim. A timer ends the wait and never gives a reading. A miss is S7: `MEASURE': cannot tell the open's own entries from any other: P0 not reached: within 5000ms the label did not show the open's open_dataset and describe (<k> readings; B: <text>; last: <text>)`.
- **B** is read the same way, at the second animation frame, under the same bound, with no condition but that it parses. A miss is S7: `MEASURE': cannot tell the open's own entries from any other: B not read: no parsed label at an animation frame within 5000ms of the settle (<last text>)`.
- **The decision after P1 is unchanged.** A `describe` or an `open_dataset` among the entries recorded after P0 still stops MEASURE' (the reading after P1, its step 4).
- **The 500 ms.** B and P0 are never read on a timer. P1, the warm-up's readings and each reading after P1 still wait for two animation frames or 500 ms, whichever comes first. A reading taken at 500 ms is the label, or the open drawer, as the page shows it then: the recorder's state at an earlier instant, never ahead of it. At P1 it can only lower stream-added and other-added, or fail the check that Δtotal > 0. In the warm-up it can only add a warm-up open, or stop MEASURE' under the warm-up's S7. A reading after P1 taken at 500 ms is kept or discarded by that reading's own rules.
````

4. **Amendment 1, item 2 (a), §6, The reading after P1, its last paragraph.** Old (verbatim, the form at 1e2f7f98, sha256:<by the custodian's script>):

````text
  The JSON records, per run, a₁, a, L, the names found and the three labels. A stop ends MEASURE' at that run; it is not retried.
````

New:

````text
  The JSON records, per run, how many readings P0's wait made and its milliseconds, a₁, a, L, the names found and the four labels: B, P0, P1 and the final reading's. A run that stops is recorded apart from the runs, with what it read before the stop and the stop's text, and enters no figure. A stop ends MEASURE' at that run; it is not retried.
````

Each Old above occurs once in the form above this amendment, and the two do not overlap. I checked this by grep at 1e2f7f98.

Clause check of the new text against the code:
- "grows by one … nothing else": recorder.ts:339-348, with the stream ring at 128 once S > 0. N = 128 + other.length, and O = the other ring's drops.
- "first two entries … are open_dataset and describe": admitDataset.ts:57 and :61. Also the earlier ruling's D2 (Amendment 2): no gui-action without an export, and the attach is memoized.
- "P0 shows both": a snapshot is one recorder instant (collapsedCountSync.ts:60-64).
- "never ahead of it": snapshots are taken from the live recorder, and N, S, O and N + D never decrease.
- "P1 … lower … Δtotal": console.mjs:967-968.
- "warm-up … add an open or stop": console.mjs:987-993.
- "kept or discarded by that reading's own rules": console.mjs:908 and :934.

None of these sentences is the human's wording. The miss texts and the 5000 ms are my drafts.

Feasibility sketch, not the worker's code: one in-page loop. It starts with `requestAnimationFrame(tick)`. Each `tick` reads `.console-disclosure`, parses it with the same regular expression `readConsoleAfterP1` uses (:897), and either resolves `{ text, readings, ms }` or calls `requestAnimationFrame(tick)` again. A `setTimeout(boundMs)` resolves `{ miss: true, text, readings, ms }`. `measureRun` takes B with `{ minFrames: 2, atLeast: null }`. After `openPath` it takes P0 with `{ minFrames: 1, atLeast: B.count + B.droppedO + 2 }`. The existing P0 checks at :961-962 stay.

3. SCOPE AND COUNT

- **Functions in frontends/shell/e2e/console.mjs:**
  - `measureRun` changes: B, P0 by the wait, the run's new fields, and attaching what it read to a thrown stop.
  - `stepMeasure` changes: its catch records the stopping run apart from `runs`.
  - A new helper, and a bound constant beside `MEASURE_READ_BOUND_MS`, go in the MEASURE' section.
  - Unchanged: `labelAfterFrames`, `readConsoleAfterP1`, `measureReadAfterP1`, `parseConsoleLabel` and every other step.
- **src/ and hooks:** no file under src/ changes and no e2e hook is added. The page alone gives a sound P0. The label is a consistent, monotone snapshot, Δ(N + O) counts other-kind entries exactly once S > 0, and frames are visible to the page. Its only failure mode is a miss, which is a stop.
- **Count:** I estimate 25 to 35 lines added and 3 to 5 removed, about 30 to 40 numstat lines, against §7's 850. I could not run git, so I do not know the head's present count. Class 8 is needed only if the head's §7 count, by §7's commands at the commit named, plus this is over 850, which means a present count above about 810.

4. BLOCKING QUESTIONS

1. GROUP's toggle check (item 1 (c), the last bullet): a late label can pass it, under main-thread starvation of more than 1.5 s, which ordinary use does not reach. It is outside (c)'s list, and item 5 asks that such a case be raised before PR 359 leaves draft. Does the node record it, with no change in this piece? This blocks PR 359 leaving draft only. It does not block the amendment, the worker's commit or the new measurement.
2. Not blocking, for the ruling: §11 unchanged, with the miss text carrying S7's clause (my draft), or the S7 parenthetical amended. Also the 5000 ms value.

FILES READ
- D:/wt/read-1129g/state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-05-…-two-entries.md: 1-60 (whole).
- D:/wt/read-1129g/state/consults/gates/2026-11-29-console-stream-lane-measure-prime-tester-report.md: 1-143 (whole).
- D:/wt/read-1129g/governance/forms/frontends/CONSOLE-STREAM-LANE-PREREGISTRATION.md: 180-314, 405-594, 755-874, 915-954, 1193-1264, plus greps (headings; "two frames|P0"; "The JSON records, per run").
- C:/dev/wt/console67/frontends/shell/e2e/console.mjs: 60-99, 150-329, 680-1024, 1160-1284, plus grep.
- …/e2e/lib.mjs: 375-428, plus grep. …/e2e/command-bar.mjs: 340-510, plus grep. …/e2e/reopen.mjs: 136-181, plus grep.
- …/src/skp/client.ts: 45-144, plus grep. …/src/admission/admitDataset.ts: 1-76. …/src/console/recorder.ts: 1-444. …/src/console/collapsedCountSync.ts: 1-75. …/src/canvas/coalesceOncePerFrame.ts: 1-73.
- …/src/console/ConsolePanel.tsx: 28-107, plus grep. …/src/admission/AdmissionPanel.tsx: 200-299, 330-449. …/src/App.tsx: 1170-1204, 1636-1653, plus greps. …/src/layout/StudioLayout.tsx: 92-121.
- Greps only: src/ for `describe` and `recordNamed(`/`consoleRecorder.` (no tests); src/e2e-test-surface.ts; frontends/shell/package.json (react); src/bootstrap.tsx (createRoot).
- D:/wt-data/console67/ms-1129/ms-07-out-console-measure-1795959957793.json: 1-65 (whole). ms-07-console.log: 1-41 (whole). ms-07-session-session-1795959901.log: 1-12, plus greps (lines 390-395, 513-518, 636-643, 759-772).
- ms-07-out-console-render-trace-1795960348585.json: 7570-7629, 9958-9967, 12300-12379, 14640-14749, plus grep (describe.extent).
- ms-07-out-regression-render-trace-1795960305495.json and ms-07-out-admission-remediation-render-trace-1795960348498.json: greps only (first `at`; a count of earlier stamps).

REPORT PATH: state/consults/2026-11-29-console-stream-lane-measure-prime-p0-label-architect-consult.md
