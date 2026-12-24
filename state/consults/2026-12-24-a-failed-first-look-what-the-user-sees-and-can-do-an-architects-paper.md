A FAILED FIRST LOOK, A PAPER: cells 35, that can happen 29; sentences untrue 3; cells where the advice cannot help 6; states held in 3 places; smallest repair "Project sentence; planned tiles decide; a session's end clears line"; the human's words touched none; to run first 4

REPORT PATH: state/consults/2026-12-24-a-failed-first-look-what-the-user-sees-and-can-do-an-architects-paper.md

Base: main at bc570c408093884641ce6a2ace77aaa13efa44df. Everything is READ unless marked HYPOTHESIS. Nothing was run. Shell paths are under `frontends/shell/src/`. "The session" is `residency/candidateArmSession.ts`; "the look" is its untiled first request.

The sentences, copied from `residency/residencyStatus.ts`:
- **W1** (no tile grid yet): "The map couldn’t load data from this file. Reopen the file to try again."
- **W2** (a grid exists, no row came): "The map couldn’t load data for this view. Pan or zoom to try again."
- **P1** (a grid exists, some rows came, or tiles were planned): "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."

**1. The table of cases**

The session reads only whether the terminal is `Completed` and whether its code ends the session. Rows A to D therefore look the same on screen; they differ only in whether the advice helps.

| How it ends | Plain open | Open from a project | After Apply or Clear | After a move had brought tiles | Colour by change |
|---|---|---|---|---|---|
| **A** `ProducerFailed`, a row the engine refuses (`engine.wkb`) | no row: empty map, W1. Rows came: they stay, P1 | the same; **W1's second sentence is UNTRUE** | no row: W2. Rows: P1 | P1; **UNTRUE when every planned tile is whole** | no row: W2. Rows: P1 |
| **B** `ProducerFailed`, another cause (`engine.query`, memory included; `engine.feature_too_large`; `engine.ceiling_exceeded`; a refused ticket) | as A | as A | as A | as A | as A |
| **C** `TransportFailed` (connection lost, or no terminal frame) | as A | as A | as A | as A | as A |
| **D** `DecodeFailed`, `SinkPoisoned` | as A | as A | as A | as A | as A |
| **E** session ended (`engine.source_changed`, `engine.source_coverage_lost`) | map cleared, line blank; strip and Problems give code and guidance. True | the same | the same | the same | the same |
| **F** `Cancelled`, not by the app | cannot happen | cannot | cannot | cannot | cannot |
| **G** the request is refused, so no stream starts | empty map, line blank; strip and Problems give code and message. True | the same | the Filter section shows code and message. True | not counted | as plain open |

Notes on the cells:
- **Other places, rows A to D.** The strip, Problems and Jobs say nothing. The session log has one `candidate-untiled-terminal` line with kind and detail. The Console shows that log call as an entry. The Table speaks only if its own request meets the same fault (`RefusalBlock`, code and message).
- **F.** I found no ordinary cause. The app marks its own cancels and does not count them as failures.
- **G after tiles.** This needs a move inside one request round trip.
- **"After a move had brought tiles"** exists only after a filter change or a Colour by refill. At an open there is no grid until the look ends, so no tile can come first. Over the render budget the line gives the budget sentence and the failure is not told.
- **"Colour by change"** asks for a look only when the bar says attributes were not held. Otherwise nothing is requested.
- **After Apply in a session that never had a grid,** the sentence is W1 again. In a project session it is untrue again.
- **A Cancel before the grid exists** does not stop the look. If the look then fails, the line reads "Filling stopped — showing …" and the failure is never told.
- **Apply refused, then its recovery request refused too:** only the log has it (`filter-recovery-failed`). The map is empty and the line blank.

The three untrue sentences:
1. W1's "Reopen the file to try again." in a project session. Opening the same project again is refused with `skp.project_open_elsewhere`. The sentence ruled for this case in ADV-2026-12-06-19 item 2 is not in the code.
2. P1 where every planned tile is whole (the second node).
3. W2 or P1 left standing after the session ends (topic 4). Its "pan or zoom" can then do nothing.

**2. What the user can do**

| Case | Step | Does it help? |
|---|---|---|
| W1, plain open, cause C or D | open the file again | yes, if the fault was passing |
| W1, plain open, cause A | open the file again | **no** for a file of at most 10,000 rows: the look meets the row again. For larger files the order is not promised |
| W1, plain open, cause B | open the file again | **no** for `engine.feature_too_large`; perhaps for memory |
| W1, any cause | pan or zoom | no: without a grid nothing is asked |
| W1, project (A to D) | open the same project | **no**, refused |
| W2 or P1 | pan or zoom | yes for C and D. For A, only the areas without the bad row load |
| P1 with every tile whole | pan or zoom | it removes the sentence; nothing was missing |
| E | open the file or project again | yes: `Projects::release_ended` frees an ended session's lock |
| G | the strip gives no step | a new Apply or Clear asks again |

The six cells where the advice cannot help are the project column of A to D, and the plain open of A and of B (its fixed causes).

"Declare something" helps no cell: the file is already open.

**A way out the screen does not name.** The Filter section's Clear is never disabled. It asks for a new look in the same session, with no filter set as well (`filter/FilterPanel.tsx`, `applyFilter` in `App.tsx`). So the first node's title is too strong: a way to try again exists, but nothing tells the user. For cause A the only way out inside the app is a filter on another column that leaves the row out.

What each way out loses in a project session:

| Way out | Lost |
|---|---|
| Clear | the project's filter, on the map; one `filter.apply` step is recorded. The project file is unchanged |
| Apply a filter that leaves the row out | the filter cards become that one filter. The project stays open |
| Open the data file directly | the project's filter, style and view are not applied; changes not saved are lost |
| Open something else, then the project again | changes not saved |

**3. What the code knows and does not say**

In hand at the look's terminal:
- `terminal.kind`, and `terminal.detail` as code and message. `formatTerminalRefusal` already splits them.
- The row number or the feature's id, inside the engine's message. The number counts from the start of a query-result chunk (item 31), so it must not be presented as the file's row.
- `untiledRowsSeen`, `currentFilter`, and `heldProjectRef` in `App.tsx`.
- Not in hand: the SQL statement.

Only `frame: boolean` reaches the status line. `failedCoveringTerminals` keeps the kind and drops the detail.

**A place already exists.** The condition route `stream-terminal` (`conditions/conditions.ts`) carries this fact to the strip and Problems. Its one product raise is in the baseline arm, which is dev-only. In the shipped app a refused request is told with its cause and a failed stream is not.

Rules for telling it:
- docs/01 principle 8, and "Engine messages state engine facts; owners state consequences." The engine's message is a fact and can be shown beside the app's sentence.
- Precedents: the strip for G, the Filter section, the Table.

Rules that limit it:
- Item 77 of `KNOWN-LIMITATIONS.md` says the status bar's items are not listed in Problems. A raise would be a report of its own, so the item can stay true.
- Several engine messages still carry `[P6 placeholder]`; those words are for the human's sight.
- The Console is the place for detail, but it shows a log call, not a failure.

**4. One state or several**

Several. It is held in three places:
1. `residencyStatus` in `App.tsx`: the sentence.
2. `firstLookFailureStanding` in the session: whether the next plan clears it.
3. `failedCoveringTerminals`, under `INITIAL_TILE_KEY`, in the session: whether the view can be called complete.

Four more values decide which sentence is given: `manager.gridFrame`, `untiledRowsSeen`, `hasPlanned`, `lastEmittedRelinquishedUntiled`. No one owner holds "the look failed, for this reason".

- **Into it:** the untiled sink's `onTerminal`, for the current look only.
- **Out of it:** a new plan (`handleViewportChange`), a new look (`reissueUnrestricted`), a new open.

**The sentence outlives the failure:**
- The tiles came whole, then the look fails: P1 stays until the next move.
- The file watch ends the session while W2 or P1 stands. `endCandidateSession` clears the map and sends no status. `onCameraChange` then answers `session-ended`, and `handleViewportChange` returns before its clear. The sentence stays until the next open, beside the strip's report. By the same reading "Showing all features in view." can stand over a cleared map. That is wider than this paper but has the same repair.

**It vanishes or never shows while the failure holds:**
- The Cancel order in topic 1.
- Over the render budget after a plan.
- After the first pan from W2 or P1 the line is silent while tiles load. This is right: each tile then answers for itself.

**5. Ways to repair**

All three are full form with both gates. Each brings new user-visible behaviour, which `governance/AUTONOMY.md` §21c excludes from the short form, and A also changes behaviour that I expect is under test (§21a). None needs a protocol change. Line counts are estimates.

**A. Make every sentence true (the smallest).**
- *What:* (i) in a project session W1's place shows ADV-2026-12-06-19's sentence. (ii) Once a plan has run, the look's failure is not recorded under `INITIAL_TILE_KEY`; the planned tiles alone decide. (iii) The App clears the line when a session ends.
- *User gets:* no untrue sentence.
- *Modules:* the session, `residency/residencyStatus.ts`, `App.tsx`.
- *Size:* about 20 product lines, 120 of tests.
- *From the human:* nothing. W1, W2 and P1 stay as typed, and the project sentence is already ruled.
- *Tests can prove:* the sentence in each session kind, through the kernel's real open as the ruling asks; no P1 when all tiles are whole; P1 when one tile failed; a blank line after an end.
- *Must not claim:* that trying again will work, or that the cause is shown. Part (ii) must not claim that a row with a wrong or missing stored box is found (item 90).

**B. Say the cause.**
- *What:* the session hands kind and detail of a failed current look to the App, which raises `stream-terminal` with the code and the engine's message. The route gains an owner-cleared end, used at the next look. The raise also covers the Cancel and over-budget orders.
- *User gets:* the reason, on the strip and in Problems, so "reopen" can be judged.
- *Modules:* the session, `App.tsx`, `conditions/conditions.ts`.
- *Size:* about 30 product lines, 140 of tests.
- *From the human:* sight of the placeholder messages this makes more visible. No typed sentence changes.
- *Tests can prove:* one report per failed look, none for an earlier look or the app's own cancel, cleared at the next look.
- *Must not claim:* a row number in the file, or that the cause will last.

**C. A "Try again" button beside the sentence.**
- *What:* it calls the same request path with the filter in force.
- *User gets:* the way out that keeps project and filter. This closes the first node.
- *Modules:* `App.tsx`, one component, the command's registry row.
- *Size:* about 45 product lines, 120 of tests.
- *From the human:* the label, and W1's second sentence if the button makes it redundant.
- *Tests can prove:* one new look, the same filter, no recorded step, the project still open.
- *Must not claim:* that it helps with an unreadable row.

**What I would take: A, then B, then C if the human wants a button.**
- **With the piece now on the same line** (THE-LINE-READS-THE-VIEW-SHOWN): A follows its merge. Both change the session and the residency sentences, and its form says a failed look's own sentence stands.
- **With the covering form** that its §2.10 names: it also changes `isFillComplete` and the look's terminal. The later of the two takes main in and gets a narrow read.
- **With the empty-geometry node:** independent, since that is engine work. By lead-data's reading, a look with an unreadable row still fails after its piece P-B, so A and B are needed whichever way the human reads ADR-034.

**6. What to run first**

1. **A file of at most 10,000 rows whose first row has a null geometry, opened directly.** Read the line, strip, Problems, Table (Filtered) and session log; then open it again. Settles W1, the missing cause, the Table's words, and that reopening does not help.
2. **The same data in a project.** Save the project over a good file, then put the bad file in its place with the app closed. Open the project, open it again, then press Clear. Settles the refusal and whether Clear keeps the project. HYPOTHESIS: the open succeeds with a changed-file notice.
3. **The file of run 1, with a filter that leaves the row out, then Clear, then a pan.** Settles the way out by filter, W2, and what a pan then loads.
4. **A larger file with its bad row outside the shown area.** Change the filter and zoom in before the look ends. Settles P1 with every tile whole, which has been seen only in a model. If the moment is hard to meet, delay the look with an instrumented build, and say so.

**7. KNOWN-LIMITATIONS.md on main**

Described today:
- **Item 56:** a refused first look shows its code (row G). For a failed stream it says the bar reports the failure, in words matching W1, W2 and P1. It gives no cause and no advice.
- **Item 31:** rows that stop a stream. Its "stops the stream by name" can be read as if the user sees the name.
- **Item 77:** status bar items are not in Problems.
- **Item 107:** the same failure in one area of the map.
- **Items 69 to 76:** projects, but nothing on a failed load in one.

Not described: that no cause is shown; when reopening cannot help; the project session; P1 with nothing missing; the untold failure after a Cancel; the sentence that stays after a session ends.

My text is a new item. It **replaces** the T6 (c) text the new reading proposes for item 31; one pointer from item 31 is enough. The status line quotes in it are byte copies of the constants.

```
N. **When the map's first load fails, the status bar does not say why, and what it advises does not always help.**
    The map's first load runs when a file or a project is opened, and again after an Apply or a Clear. If it is started and then fails, the status bar says so, but it gives no cause, and neither the attention strip nor Problems lists the failure, unless the session has ended. The code and the message are written to the session log. The Table tab, with its scope on Filtered, shows a code and a message if its own reading fails too.
    - *"The map couldn’t load data from this file. Reopen the file to try again."* Opening the file again starts a new load. It helps when the cause has passed, such as a lost connection. It does not make a row readable that the app cannot read (item 31). A filter on another column that leaves such a row out can let the map load.
    - In a session opened from a project, opening the same project again is refused, because it is already open. Clear in the Filter section starts a new load and keeps the project open, but takes the project's filter off the map. Opening another file or project first, and then this project again, also starts a new load; changes that were not saved are lost.
    - After a filter was applied or cleared and the map was moved before the first load ended, the status bar can say *"Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."* although everything in view was loaded. The next pan or zoom takes the sentence away.
    - If you press Cancel during the first load after an open and that load then fails, the status bar says only that filling stopped.
    - If the file changes, or the watch on it is lost, while one of these sentences stands, the sentence stays, and a pan or zoom then loads nothing. The attention strip says that the session has ended.
    This is read from the code; the app was not run for it.
```

Repair A removes the second bullet's need for Clear as the only hint, and the third and fifth bullets. Repair B removes the first paragraph's second and third sentences and the fourth bullet.

**8. Posture**
- docs/09: changes nothing, by the file lists; not re-read.
- How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. Every retry mints an ordinary ticket through the same call. The two texts were not re-read.
- What the page may call: changes nothing. C reuses `viewport_query`.

**For the advisor**
1. **Order repair A,** after the piece now on the line. It builds your own ruled project sentence, which main still lacks. *Recommend yes; the advisor's decision.*
2. **Put the second node and the sentence left after a session's end into A.** They touch the same few lines and tests. *Recommend yes; the advisor's.*
3. **Order repair B as its own piece.** It does the most for the user: today a failed stream is the one failure of the map told without a cause. *Recommend yes; the piece is the advisor's, the sight of placeholder words the human's.*
4. **A "Try again" button (C).** *Recommend asking the human after B is seen; label and behaviour are the human's.*
5. **The limitation text of topic 7,** in place of the T6 (c) text. *Recommend placing it now, or after runs 1 to 3 if you want it seen first; the advisor's.*
6. **Correct the first node's title:** a way to try again exists (Clear), but nothing on screen says so. Keep the node open for C. *Recommend yes; the advisor's.*

**Files read**
- *Shell:* `residency/candidateArmSession.ts` and `App.tsx` (parts), `residency/residencyStatus.ts`, `filter/FilterPanel.tsx`, `conditions/conditions.ts` and its constants, `table/tableSource.ts`, `table/TableTab.tsx`, `streaming/adapterWs.ts`, `streaming/transport.ts`, `streaming/liveTicketSet.ts`, `formatTerminalRefusal.ts`, `admission/formatRefusal.ts` (part), `streaming/tileViewportStreamManager.ts` (part), `canvas/extent.ts` (part), `workspace/viewTransitions.ts` (by search).
- *Kernel, engine, protocol (parts):* `kernel/src/lib.rs`, `kernel/src/skp.rs`, `kernel/src/project/mod.rs`, `engine/src/stream.rs`, `protocol/data-plane/src/adapter_ws.rs`.
- *Records:* the three nodes in `governance/PLAN.yaml`; `governance/AUTONOMY.md` §21a to §21d; `KNOWN-LIMITATIONS.md` (items 31, 55, 56, 66 to 70, 74 to 78, 81 to 84, 86 to 88, 90, 105 to 108); ADV-2026-12-06-17 and ADV-2026-12-06-19; the architect's read of 2026-12-06; lead-data's reading of 2026-12-24 up to its section 5; the new reading from its section 6 on; the form THE-LINE-READS-THE-VIEW-SHOWN (parts).

**Not read:** docs/09, ADR-019 and ADR-020 in full; the rest of that form and its branch; the covering form; the first five sections of the new reading; most tests, so I did not check which ones pin today's late-failure behaviour that A (ii) changes.

**Departures**
- Several reads ran past about 200 lines (up to 290), and some limitation items are very long lines.
- One path I tried for the WebSocket adapter did not exist; I found the right file.
- Inside the read checkout I listed `frontends/shell/src`, `docs`, and names in `state/consults` and `state/directives`.
- My context was condensed once midway, so part of the code reading rests on my own notes from earlier in this task.
- I did not measure the time taken.

No call was refused.

---

*Filed whole by the custodian as it arrived, (19728 bytes, sha256 884c48ac732b0690bfc4df2d5bd98e1be99d8824b5a6258e09ac2988a4b27227). A paper by reading; nothing was run. It was ordered by the custodian to read three open nodes and the reading on Narrator together, before ADV-2026-12-24-14 came; it answers a part of what item 3 of that ruling asks of the architect.*
