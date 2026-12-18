DRAFT 99-101: items 3 drafted; clauses signed 45 (code 41, record 4); not settled 10; item 9's sentence does not hold, one sentence drafted

(Counts: items 99 to 101 have 41 clauses, 37 signed by code and 4 by the record. The sentence for item 9 adds 4 code-signed clauses. Where the record agrees with a code-signed clause, the table says so, but the clause is counted once, under code.)

Piece checkout read: cut/docs-only-piece-after-the-sitting-on-release-v0-2 @ d6391b005213373f79e663491004fde634a715d9 (D:/wt/docsonly). Records read at D:/wt/read-main-1218zr. This is a read-only draft for the advisor, not a gate verdict.

---

## Item 99

```
99. **A second save of a project can show nothing: the line above the map that announced the first save does not change.**
    At the sitting of 2026-11-26 the operator saved a project twice; in their words, "the message appeared after the first save only" and "after the 2nd save nothing happens". The second save is made all the same. After an open's first save is confirmed, every later Save project or `/save` opens no folder picker and writes `project.spatial` in the project's folder again, whole, with the filter, the clauses, the style and the view as they are at that moment. When a save's lines are the same as the last save's, for example `The project was saved.` alone both times, the strip above the map does not change. It then gives no sign of the save, and a screen reader is given nothing new to read out. A save that is refused, or whose lines differ from the last save's, does change the strip. A click made while a save is still running is dropped and saves nothing. To see that a save happened, open the Console in the Activity region: its heading counts each save, and the Console lists each one as a `save_project` entry, whose outcome reads `ok` once the project file has been written. Opened in a text editor, `project.spatial` holds what the last save wrote.
```

| # | Clause | Signed by | Which |
|---|---|---|---|
| 1 | At the 2026-11-26 sitting the operator saved twice: "the message appeared after the first save only" | frontends/shell/MANUAL-WALKTHROUGH.md, Part AD result log, row AD1 (2026-11-26, block (i)), the human's answer | record |
| 2 | "after the 2nd save nothing happens" | same answer | record |
| 3 | After the first confirmed save, a later save opens no folder picker | frontends/shell/src/project/saveProject.ts `createProjectSaver` (the `saved` set; `pickFolder` is called only when `!saved.has(input.dataset)`). kernel/src/project/mod.rs `Projects::save` (a later save ignores `folder`) | code |
| 4 | It writes `project.spatial` again, whole | kernel/src/project/mod.rs `Projects::save` calls kernel/src/project/store.rs `replace` (`stage`, then `Staged::commit`'s rename) on every save that is not refused | code |
| 5 | It writes the filter, the clauses, the style and the view as they are then | saveProject.ts `workspaceOf`; frontends/shell/src/App.tsx `handleSaveProject` (reads the workspace and `currentView` at the click) | code |
| 6 | Same lines as the last save: the strip above the map does not change | App.tsx `handleSaveProject` (`setSaveNotices` with the same texts). The `"attention.canvasRefusal"` slot renders `shownSaveNotices.map` with `key={index}`, so the same key and the same text change no node. `saveNotices` is cleared only when the dataset changes (`shownSaveNotices`) | code |
| 7 | A screen reader is given nothing new | same slot: the line is a `role="alert"` element, and it is neither added nor changed | code |
| 8 | A refused save, or one with different lines, changes the strip | saveProject.ts `createProjectSaver` gives `notSavedNotice(...)` or `FOLDER_HOLDS_PROJECT_NOTICE` in place of `SAVED_NOTICE`; any change of text or count changes the mapped list | code |
| 9 | A click while a save is running is dropped and saves nothing | saveProject.ts `createProjectSaver` (`inFlight` gives `null`); App.tsx `handleSaveProject` sets nothing on `null` | code |
| 10 | The Console's heading counts each save, and the Console lists it as a `save_project` entry | frontends/shell/src/skp/client.ts `saveProject` goes through `call`, which runs `consoleRecorder.record`. frontends/shell/src/console/surfaceRegistry.ts has a class A row for `save_project`. frontends/shell/src/console/ConsolePanel.tsx: `ConsolePanel` gives the label `Console — N actions`, and `ConsoleRow` puts `commandLabel` as the header | code |
| 11 | The entry's outcome reads `ok` once the file is written | console/recorder.ts `resolveOk` sets `"ok"`, and `ConsoleRow` renders `vm.outcome`. `Projects::save` returns `Ok` only after `replace` has succeeded | code |
| 12 | `project.spatial` holds what the last save wrote | store.rs `replace` (whole or not at all) | code |

Not settled:
- Whether File Explorer's Date modified for `project.spatial` shows a later save. That is an operating-system and OneDrive fact; neither the head's code nor the record holds it.
- Whether a screen reader says anything else at the second click, for the button or for the Console's heading. It was not tried, and AD1's answer says nothing about a screen reader.

---

## Item 100

```
100. **After the window is reloaded, the project it held stays held, and opening it again in that window is refused.**
    On the build the operator sat on 2026-11-26, pressing Ctrl+R reloaded the window without closing the app: in their words, "i didn't restart the app but i just CTRL+R". A reload starts the window afresh. It shows no data, and it no longer knows which file was open or which project it held. Nothing in the app closes the earlier open at a reload, so the app still holds the file that was open. If the window had saved a project, or opened one with Open project, the app still holds that project too. Opening the same project again in the reloaded window is then refused. The Layers region shows a refusal with the code `skp.project_open_elsewhere`, whose message names the project and says it is already open, with the line `The project was not opened in this window. Close it where it is open, then try again.` The project is held by the app itself, and the reloaded window cannot close what the earlier window opened. Closing the app frees the project; after the app is started again, Open project can open it. Whatever the window had not saved is gone after the reload: the changes made since the last save to the filter, the style and the view, and any selection, which a save never keeps; if nothing had been saved, all of it. The project file in the folder keeps what the last save wrote.
```

| # | Clause | Signed by | Which |
|---|---|---|---|
| 1 | On the build sat on 2026-11-26, Ctrl+R reloaded the window without closing the app; "i didn't restart the app but i just CTRL+R" | MANUAL-WALKTHROUGH.md, Part AD result log, row AD2 (2026-11-26, block (i)), the human's answer | record |
| 2 | The reloaded window shows no data | App.tsx `App`: `useReducer(workspaceReducer, initialWorkspaceState)`. A search of frontends/shell/src for `beforeunload`, `pagehide`, `unload`, `localStorage`, `sessionStorage` and `indexedDB` finds only two comment lines (PublishDialog.tsx, style/document.ts) | code |
| 3 | It no longer knows which file was open or which project it held | App.tsx `heldProjectRef` (starts `null`) and `heldProject`; `admitted` is read from the new workspace | code |
| 4 | Nothing in the app closes the earlier open at a reload | frontends/shell/src-tauri/src/lib.rs `run`: the `on_page_load` hook acts only on `PageLoadEvent::Finished` and only runs the origin self-check. App.tsx: the close effect (`selectClosable(workspace)`, then `closeDataset`) is the only place that closes, and it reads this page's workspace alone | code |
| 5 | The app still holds the file that was open | kernel/src/project/mod.rs `Projects::release_ended` keeps entries whose catalog entry exists and whose session is live; the dataset stays in the catalog until `close_dataset` | code |
| 6 | It still holds the project, if the window had saved one or opened one | mod.rs `SavedProject._lock`; `Projects::save` pushes the entry at a first save; `Projects::open_project` enters its open with its lock | code |
| 7 | Opening the same project again is refused with `skp.project_open_elsewhere` | mod.rs `Projects::open_project`: `release_ended`, then `ProjectLock::try_lock`, where `LockRefused::Held` becomes `OpenFailure::OpenElsewhere`, mapped to protocol/skp/src/v0/error.rs `SkpError::project_open_elsewhere` | code |
| 8 | Its message names the project and says it is already open | error.rs `SkpError::project_open_elsewhere`, `format!("{project} is already open")`. Record agrees: the 2026-11-26 answer says "the project is already opened or something similar" | code |
| 9 | It shows in the Layers region with the line `The project was not opened in this window. Close it where it is open, then try again.` | frontends/shell/src/project/openProject.ts `admitProject` and `reopenRefusalPlace` (`heldProject` is `null` after a reload, so the line is `OPEN_ELSEWHERE_OTHER_NOTICE` in project/reopenNotices.ts). admission/AdmissionPanel.tsx renders `RefusalBlock` with `owner`, in App.tsx's `"region.layers"` slot | code |
| 10 | The reloaded window cannot close what the earlier window opened | App.tsx close effect: `selectClosable(workspace)` covers only this page's resources | code |
| 11 | Closing the app frees the project | kernel/src/project/store.rs `ProjectLock`, whose doc says the lock is freed when dropped and by the operating system when the process ends; its `Drop` | code |
| 12 | After the app is started again, Open project can open it | mod.rs `Projects::open_project` takes the lock when none holds it | code |
| 13 | What was not saved is gone: changes to the filter, the style and the view since the last save, and any selection, which a save never keeps | as clause 2; saveProject.ts `SELECTION_NOTICE` and `workspaceOf` (the workspace has no selection member) | code |
| 14 | The project file keeps what the last save wrote | only `Projects::save` (`replace`) and `open_project`'s copy path write `project.spatial`; nothing runs at a reload (clause 4) | code |

Not settled:
- Whether Ctrl+R reloads the window in the installed v0.2.0 build. The sitting's build is not recorded (Part AD log, "Build/commit: not recorded in the filed answers"). Nothing at the head turns the key on or off: tauri.conf.json, lib.rs and frontends/shell/src have no reload handling.
- Other ways to reload, such as F5 or the context menu. No record names them, so the item does not (ruling item 3).
- The line about changed data that the operator saw after Ctrl+R (same answer). The record does not settle which line it was or why, and the head's code does not settle it without a run.
- Whether a user can free the project without closing the app. `Projects::release_ended` drops the lock of an open whose session has ended, and a change to the data file can end a session; when that happens for a user after a reload was not traced.
- Whether the earlier open, which the app still holds, gets in the way of anything else a user does with the data file.

---

## Item 101

```
101. **A file whose `geo` metadata declares no `covering.bbox` opens and draws at most 10,000 of its rows; the map's requests for the tiles of a view are refused, and the refusal shows in the Console, not on the map.**
    A GeoParquet file whose `geo` metadata declares no `covering.bbox` opens. So does a file that declares one the app cannot use, such as one naming a column the file does not contain. The map's first request after the open asks for rows from anywhere in the file and is not refused. It brings at most 10,000 rows, and the map draws no others. Every request the map then makes for the tiles of a view is refused with the code `engine.no_covering_bbox`. The refusal shows in the Console, in the Activity region, with one entry for each tile asked for, and in the app's session log. It does not show on the map or in the strip above it. A pan or a zoom brings no more rows: it asks for the tiles of the new view, and each is refused the same way. Once the tiles of a view have all been refused, the status bar can say *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."*, though a pan or a zoom loads nothing more. At the sitting of 2026-12-06 the operator opened such a file and, in their words, "There's a line rendered. Error just in the Console: engine.no_covering_bbox". Applying a filter, clearing it, or opening the file again asks again for at most 10,000 rows from anywhere in the file, taken from the rows the filter matches; a filter that matches fewer than 10,000 rows brings all of them. A file written again with a usable `covering.bbox` is not refused this way.
```

| # | Clause | Signed by | Which |
|---|---|---|---|
| 1 | A file declaring no `covering.bbox` opens | engine/src/dataset.rs, the open's covering block ("The open itself still succeeds; only a bbox query is refused") and `Dataset::covering` | code |
| 2 | So does one with an unusable covering, such as one naming a missing column | dataset.rs `Dataset::covering` doc, and the open's `covering_unusable_reason` | code |
| 3 | The first request asks for rows from anywhere in the file and is not refused | App.tsx `[admitted]` effect: `session.reissueUnrestricted(null, …)`. residency/candidateArmSession.ts `issueUntiledQuery` (bbox `null`). residency/residencyArm.ts `DEFAULT_RESIDENCY_ARM` is `"candidate"`. engine/src/stream.rs `build_sql` refuses only in the `q.bbox` branch | code |
| 4 | It brings at most 10,000 rows, and the map draws no others | the constant `UNTILED_FIRST_LOOK_ROW_LIMIT = 10_000` (frontends/shell/src/canvas/tileGridConstants.ts), passed by `issueUntiledQuery`; every other request is refused (clause 5). Record agrees: P5, "There's a line rendered." | code |
| 5 | Every tile request is refused with `engine.no_covering_bbox` | streaming/tileViewportStreamManager.ts `mintAndStart` (`viewportQuery` with the tile's `wireBbox`); stream.rs `build_sql` raises `EngineError::NoCoveringBbox`; kernel/src/skp.rs maps it to `no_covering_bbox`. Record agrees: P5 | code |
| 6 | It shows in the Console, one entry for each tile asked for | skp/client.ts `call` (`consoleRecorder.record`, then `resolveRefused`); console/ConsolePanel.tsx `ConsoleRow` shows a class A refused entry with its `RefusalBlock`. Record agrees: P5, "Error just in the Console" | code |
| 7 | And in the session log | tileViewportStreamManager.ts `logMintRefused` (`tile-stream-mint-refused`, through `logSessionEvent`) | code |
| 8 | Not on the map or in the strip above it | `mintAndStart`'s catch only logs and drops the tile (`isSessionEndedRefusal` is false for this code; it is not in `isRetryableRefusal`). App.tsx `"attention.viewportRefusal"` is set only by `reportViewportOutcome`, which gets the first request's outcome. Record agrees: P5 | code |
| 9 | A pan or zoom brings no more rows; each new tile request is refused the same way | App.tsx `makeCandidateViewportDispatcher`, then `onViewportChanged`, then candidateArmSession.ts `handleViewportChange`, then `manager.onCameraChange` (tiles only). `reissueUnrestricted` is not called on a pan or a zoom | code |
| 10 | Once a view's tiles are all refused, the status bar can say `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` | candidateArmSession.ts: `onTileDropped` calls `emitResidencyStatus` when `trackedTileCount === 0`. `isFillComplete` is false because a refused tile is never resident. A mint refusal is never put in `failedCoveringTerminals`, so `settledState` gives `"settled-partial"`. residency/residencyStatus.ts `residencyStatusText` then returns `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` | code |
| 11 | Though a pan or zoom loads nothing more | as clause 9 | code |
| 12 | At the 2026-12-06 sitting: "There's a line rendered. Error just in the Console: engine.no_covering_bbox" | MANUAL-WALKTHROUGH.md, Part P result log, row P5 (2026-12-06), the human's answer | record |
| 13 | Applying or clearing a filter, or opening the file again, asks again for at most 10,000 rows from anywhere, taken from the rows the filter matches | App.tsx `applyFilter` (`deps.requestViewport(null, newFilter)`), then `issueQueryRef`, then candidateArmSession.ts `reissueUnrestricted`, then `issueUntiledQuery`. A new open goes through the `[admitted]` effect (clause 3) | code |
| 14 | A filter matching fewer than 10,000 rows brings all of them | `issueUntiledQuery`'s `onTerminal`: when `untiledRowsSeen` is below `UNTILED_FIRST_LOOK_ROW_LIMIT`, the stream ran to its own end | code |
| 15 | A file written again with a usable `covering.bbox` is not refused this way | stream.rs `build_sql` raises `NoCoveringBbox` only when `Dataset::covering()` is `None` | code |

Not settled:
- Whether the status bar says anything before the first pan or zoom. It depends on whether the plan that follows the first fit runs after the first request has ended, which is timing. The record says nothing of the status bar.
- Which rows the first request brings when the file holds more than 10,000. The item does not say, and I read no ordering at the head that it could state.
- What the operator's "line" was. The worker's read (a lead, made at 2e3cb4a0) reads it as the file's points, but that is not settled at the head.

---

## Item 9

**My reading: the sentence does not hold for a user.** Read literally, the clause is true of the map's requests for the tiles of a view. But a user who opens such a file sees the file open, sees rows drawn, and sees no refusal on the map. The refusal appears only in the Console. Row P5 expected "a refusal with the code `engine.no_covering_bbox`" on the canvas and "No point is drawn", and the operator's answer at that row showed the opposite.

| Clause of the sentence | At the head, as a user meets it | Signed by |
|---|---|---|
| "is refused" (the file) | The file opens. The refusal is of the map's tile requests, not of the file or of the first request | code: dataset.rs open covering block; App.tsx `[admitted]` effect; stream.rs `build_sql` |
| "when the view is queried" | The first request, with no bbox, draws up to 10,000 rows; only the tile requests are refused, and the refusal shows in the Console alone | code: `issueUntiledQuery`, `UNTILED_FIRST_LOOK_ROW_LIMIT`, `mintAndStart`, `reportViewportOutcome`. Record: P5's answer |
| "because there is nothing to index with" | Holds. The refusal's message says a covering bbox column is needed and that there is no spatial index | code: engine/src/error.rs `NoCoveringBbox` Display. Record: P5's answer quotes it |

Sentence for the end of item 9's paragraph that begins "In v0.2.0" (my words, not the human's; the paragraph is the advisor's wording):

```
A file whose `geo` metadata declares no `covering.bbox` opens all the same, and the map draws at most 10,000 of its rows; what is refused is each request the map makes for the tiles of a view, and that refusal shows in the Console, not on the map (item 101).
```

| Clause | Signed by | Which |
|---|---|---|
| opens all the same | dataset.rs open covering block | code |
| the map draws at most 10,000 of its rows | `UNTILED_FIRST_LOOK_ROW_LIMIT` (tileGridConstants.ts) via `issueUntiledQuery` | code |
| what is refused is each request for the tiles of a view | `mintAndStart`; stream.rs `build_sql` | code |
| the refusal shows in the Console, not on the map | skp/client.ts `call`; `mintAndStart`'s catch; App.tsx `reportViewportOutcome`. Record agrees: P5 | code |

A note for the advisor, not a proposal: item 9's next sentence ("A file whose `covering.bbox` names a column the file does not contain opens, and is refused the same way when the view is queried…") is the human's wording, by its comment. At the head it takes the same path (`Dataset::covering` is `None`), so it has the same gap for a user. Item 101 covers that case, but I give no words for it, because the sentence is the human's.

---

## Files read, departures, model

Piece checkout D:/wt/docsonly at d6391b00:
- KNOWN-LIMITATIONS.md: the opening, item 9, items 93 to 98, and the file's end.
- frontends/shell/MANUAL-WALKTHROUGH.md: Part AD's rows and result log; Part P's fixtures, rows and result log up to P6.
- frontends/shell/src: project/saveProject.ts (whole); project/openProject.ts (whole); project/reopenNotices.ts (whole); App.tsx (in parts); admission/AdmissionPanel.tsx (in part); admission/RefusalBlock.tsx (grep); skp/client.ts (in part); console/ConsolePanel.tsx, consoleViewModel.ts, recorder.ts and surfaceRegistry.ts (in part or grep); layout/contributions.ts, StudioLayout.tsx and actionRegistry.ts (in part or grep); residency/candidateArmSession.ts (in parts); residency/residencyStatus.ts (in part); residency/residencyArm.ts (grep); streaming/tileViewportStreamManager.ts (in parts); streaming/liveTicketSet.ts (grep); canvas/tileGridConstants.ts (grep); diagnostics/log.ts (in part); table/tableSource.ts (grep).
- frontends/shell/src-tauri: src/lib.rs (in parts) and tauri.conf.json (whole).
- kernel: src/project/mod.rs (in parts), src/project/store.rs (in part), src/skp.rs (grep).
- protocol: skp/src/v0/error.rs (in part).
- engine: src/dataset.rs, src/stream.rs and src/error.rs (in parts).

Records checkout D:/wt/read-main-1218zr: the ruling ADV-2026-12-18-28 (whole); the gate report (whole); ADV-2026-11-26-06 (whole); ADV-2026-12-07-06 (items 11 to 13); the two leads (whole). The leads were used only to know where to look. Nothing is signed by them.

Departures: none. I opened nothing of main's code, KNOWN-LIMITATIONS.md or walkthrough, and nothing under C:/dev/spatial-ide.

Two points for the advisor's check:
- The three quoted spans of the human's answers were copied from the Read output of the branch's walkthrough. Their straight apostrophes should be checked byte for byte by script before entry.
- The only figure in the items is 10,000, which is the head's constant `UNTILED_FIRST_LOOK_ROW_LIMIT`.

Model: Opus 5.5 (claude-opus-5-5), from the harness note.

REPORT PATH: state/consults/2026-12-18-docs-only-piece-after-the-sitting-on-release-v0-2-items-99-to-101-architect-draft.md

No call was refused.
