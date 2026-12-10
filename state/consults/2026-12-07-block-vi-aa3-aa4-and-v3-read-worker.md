# Block (vi): AA3, AA4 and V3 read from the code of the build the human sat (2e3cb4a0), reading only (the worker's read; findings, nothing changed)

*Filed by the custodian through a script from the final message of a worker (Sonnet), asked under ADV-2026-12-07-02 item 3 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-02-the-slower-pace-ends-by-the-humans-word-what-was-placed-after-the-reset-goes-ahead-the-aa3-aa4-and-v3-read-now.md`) and ADV-2026-12-07-05 item 4, dispatched at 2026-12-07T01:58:39Z and received before 2026-12-07T02:01:26Z (date -u, the hold note), saved by the Write tool with the harness indent removed (11304 bytes, sha256 948ddfa578cea1c248003be91ab0cca2859f8f736acb8e330dec3beb15cd5a64). Nothing is changed. It read the code through git at 2e3cb4a0 and opened nothing in the sitting folder or the human's app data. Its deck.gl and luma.gl lines were read from the main checkout's installed packages, not from 2e3cb4a0, as it says.*

---

Read-only read at 2e3cb4a0. Nothing written, built or run; no app folder, store or D:\wt\sit-v02 opened. Report path is not written, per the read-only rule: this message is the report. Paths are repo-relative, read through `git show 2e3cb4a0:<path>`.

Facts you gave: nothing I read contradicts them.

## 1. AA3 and AA4 (no folder from the sitting's days)

**What the code does**

- The recorder is built unconditionally at startup, with no debug/release gate. `frontends/shell/src-tauri/src/lib.rs` (lines 452-454): "`// name. `end_session` runs on the normal exit event (`run`, below).`" then "`default_root().map(|root| Arc::new(StepRecorder::new(root, host.clone())));`". So a debug exe writes recordings the same as a release one.
- The store path is `%LOCALAPPDATA%\spatial-ide\sessions`. `kernel/src/session_history.rs` `default_root` (line 255): "`data_dir().map(|d| d.join("spatial-ide").join("sessions"))`". `engine/src/app_dirs.rs` `data_dir_for` (Windows arm): "`Os::Windows => absolute_value(var, "LOCALAPPDATA"),`".
- AA3's path matches this code. There is no override variable, only `LOCALAPPDATA`, and only if it is non-empty and absolute.
- A folder is created only at a holder's first `record_step`. `session_history.rs` `record_step` (doc comment): "created at that holder's first step". The code is "`None => {`" followed by "`records.push(self.create(&reference, &ds, holder)?);`". The folder name is "`None => format!("unsaved-{}", hex32()),`" in `create`.
- Opening a dataset creates nothing. A step reaches the kernel only from the shell's step queue:
  - `App.tsx` `commitFilterChange` (line 1072): "`if (dataset !== null) stepQueue.enqueue(dataset, { action: "filter.apply", params: { filter } });`".
  - `App.tsx` `handleStyleCommit` (line 2134): "`for (const transition of transitions) stepQueue.enqueue(dataset, transition);`". It only sends a step for a property that differs from the last committed style.
  - `frontends/shell/src/skp/client.ts` `recordStep` (the call the queue sends) is the only caller of the `record_step` command.
- A normal end removes the folder. `lib.rs` (the `run` callback, comment above the handler): "`A crash or an end forced from outside never reaches it, which is what leaves the history.`" The handler is "`if matches!(event, tauri::RunEvent::Exit) {`" ... "`recorder.end_session();`". `session_history.rs` `end_session` runs "`let _ = std::fs::remove_file(dir.join(HISTORY));`" ... "`let _ = std::fs::remove_dir(&dir);`" over `state.records`, this run's records only.
- A save moves the record out of the `unsaved-` form: `adopt_project` renames it to `<project hex>/`, and "`The `unsaved-` record is removed last`". The row looks only for `unsaved-` folders.

**Causes the code supports** (any one alone predicts "no new folder")

- **(a) The close was graceful.** If the end went through Exit (a window close, or Task Manager's Apps-tab "End task", which I believe posts a close to the window first; that is Windows behaviour from my own knowledge, not from this code), `end_session` ran and removed the folder, so none can remain. The row says only "End the app from Task Manager", which does not tell the human to use Details, End process (TerminateProcess), the only path that skips `RunEvent::Exit`. This is the likeliest if steps were recorded.
- **(b) No step reached the kernel before the app ended.** AA1 needs the filter applied after the open is admitted. Opening alone, or a style drag released with no net change, enqueues nothing.
- **(c) record_step was refused or failed.** The queue reports it, and the shell shows "`The session history did not confirm keeping it: …`" and logs `step-record-not-confirmed` (`stepRecorder.ts` `noticeText`; `App.tsx` `report`). If the human saw that notice or console row, the refusal text names the cause (for example `session_history_unwritable`).
- **(d) A different `LOCALAPPDATA` in the process.** If the launcher or shell that started the exe set another `LOCALAPPDATA` (the e2e harness shares the parent's, `e2e/lib.mjs` line 317), the folder would be elsewhere. I cannot tell this from code.
- Not a cause: the dev-server origin (localhost:5180) and the debug build. `record_step` is a Tauri command (`commands.rs`) and does not use the data plane. `tauri.conf.json` sets `devUrl` to `http://localhost:5180` and `capabilities/default.json` lists only `core:default`, `opener:default` and `dialog:default`. The e2e harness drives the same exe, which is why `lib.rs` pins that origin. I read no sign that either prevents recording.

**What would show which holds, without opening the store**

- Console and notice at the time: a `record_step` row with no `step-record-not-confirmed` means the kernel accepted it, which points to (a) or (d). A notice or row means (c). No `record_step` row at all means (b).
- Which Task Manager action the human used: Apps "End task" supports (a), Details "End process" does not.
- The script by name: the row does not tell which. Ask what was clicked and whether `record_step` rows appeared.
- Your count of 553 folders, newest 2026-11-30T20:52:54Z, fits crash leftovers from forced ends (harness kills, e2e) rather than from the sitting. Nothing since then ended abnormally with a step recorded.

**Is the script's row right as written?** The path is right. The method is under-specified: AA3 does not name Details, End process, so a graceful end is possible and removes the evidence. AA1 and AA2 do record steps, so the row's premise holds only if the end is forced. `state/drafts/sitting-script-2026-11-24.md` Part AA rows are at lines 1137-1141 (grep-found; the "from line 1910" in the brief is the walkthrough's line, per the table in the script at line 337).

## 2. V3 (splitter resize does not fill by itself)

**What triggers what at 2e3cb4a0**

- The splitter changes the grid size, not the map directly. `StudioLayout.tsx` (line 338): "`onSet={(px) => dispatch({ kind: "resize", region, px })}`" and the grid variables "`"--inspector-split"`" (line 315). The canvas is 100% of its container (`styles.css` `.working-canvas`: "`width: 100%;`" "`height: 100%;`"), so it resizes during the drag.
- There is no ResizeObserver in the shell's map code. The notification comes from deck.gl 9.3.9 (`@deck.gl/core/dist/lib/deck.js`, `_updateCanvasSize`: "`this.props.onResize({ width: newWidth, height: newHeight }, canvasContext || undefined);`") driven by luma 9.3.6's `canvas-observer.js` ("`this._resizeObserver ||= new ResizeObserver(entries => this.props.onResize(entries));`"). I read the installed versions in `frontends/shell/node_modules`, not at 2e3cb4a0 (the lockfile pins deck core 9.3.9; I did not check luma's pin).
- The shell's handler is `WorkingCanvas.tsx` `onResize` (line 2116). It calls `viewportAfterResize(cameraRef.current, lastQueriedRef.current, canvas.clientWidth, canvas.clientHeight)` and branches:
  - **query** (the new view reaches past the area last asked for): `reportViewport(decision.bbox)` sets `lastQueriedRef` and calls `onViewportChanged`, which in `App.tsx` calls "`viewportDebounceRef.current?.call(toWireBbox(bbox), null);`". That is the only path that loads data.
  - **within** (the new view lies inside the last queried area): only `onViewportWithinLastQuery` runs, which updates `lastViewportBboxRef` and `showBox`. No query. A shrink always lands here.
  - **none** (`viewportAfterResize`: `if (camera === null || lastQueried === null) return { kind: "none" };`): nothing is asked. The auto-fit at open does not report: `fitToExtent` with `notifyViewport` false sets "`lastQueriedRef.current = null; // a write that does not report leaves no area "last asked for"`". `resetFitForNewGeneration` also clears it (line 1663). The `else if` in `onResize` then calls `onViewShown` only: no query.
- So a splitter drag does trigger a resize and, only on growth past the last queried area, a refill. It never refills when the new view is inside the last queried area, nor when no area was ever asked for.

**Why it may not fill**

1. `lastQueried` is null (no pan, zoom or fit that reported since the open or a new generation). V1's wheel notch sets it, so V3 is usually past this if V1 was done on the same open.
2. After V1 and V2 the last queried area may already cover the grown map, so the drag is "within" and no query goes, while the tiles for that region were not loaded (the area the strip shows is only as loaded as the earlier query made it). The script's own V2/V3 note ("V2's note applies here too") says the same. The window size decides it.
3. The query is debounced and supersedes the stream. A drag of repeated grow and shrink moves may leave the last query pointing at an earlier box; this is from code reading only, not measured.

**What would show which holds:** the console `viewport_query` rows after the drag (a growth past the queried area gives a row; no row means "within" or "none"), and whether the human panned or zoomed since open (V1 does that). Not measurable without a run.

## 3. What I could not settle

- Whether the human ended the app by Task Manager's Apps "End task" (graceful) or Details "End process" (forced): not in any file I may read.
- Whether `LOCALAPPDATA` in the sitting process differed from the one the human lists.
- Whether record_step was refused during the sitting (a console row or notice would say).
- Whether luma's ResizeObserver fired for the splitter on that build: I read the installed 9.3.6, not 2e3cb4a0's pin of luma.
- Whether the queried area after V1/V2 covered the grown map on the human's window size.

## 4. Commands run

- `git -C C:/dev/spatial-ide grep -n -i "recording" 2e3cb4a0 -- *.rs *.ts *.tsx *.json *.toml`
- `git grep -n -E "sessions|session_dir|recordings|create_dir_all" 2e3cb4a0 -- kernel/src frontends/shell/src-tauri/src`
- `git show 2e3cb4a0:kernel/src/session_history.rs` (lines 1-80, 240-270, 280-560)
- `git grep -n -E "StepRecorder|default_root|end_session|session_history" 2e3cb4a0 -- frontends/shell/src-tauri/src kernel/src/skp.rs kernel/src/lib.rs`
- `git show 2e3cb4a0:frontends/shell/src-tauri/src/lib.rs` (440-460, 575-600) and `commands.rs` (150-200)
- `git show 2e3cb4a0:kernel/src/permission/audit/log.rs` (365-420); `git show 2e3cb4a0:engine/src/app_dirs.rs` (20-105)
- `git show 2e3cb4a0:frontends/shell/src-tauri/tauri.conf.json`, `capabilities/default.json`, `build.rs`
- `git grep -n -E "5180|5173|devUrl" 2e3cb4a0 -- frontends/shell`; `git show 2e3cb4a0:frontends/shell/e2e/lib.mjs | grep -i LOCALAPPDATA|sessions`
- `git show 2e3cb4a0:frontends/shell/src/App.tsx` (860-890, 1055-1075, 2105-2136, 2375-2462), `skp/client.ts`, `workspace/stepRecorder.ts`
- `git grep -i -E "splitter|ResizeObserver"`, `... -E "resize|clientWidth|..."` over `frontends/shell/src` at 2e3cb4a0
- `git show 2e3cb4a0:frontends/shell/src/canvas/WorkingCanvas.tsx` (1100-1115, 1410-1470, 1650-1668, 2040-2160), `canvas/viewportBbox.ts` (40-130), `styles.css` (530-560), `layout/StudioLayout.tsx`
- Read `state/drafts/sitting-script-2026-11-24.md` (sed rows 1102-1104, 1133-1141) and the ruling file (grep item 3)
- Read-only reads of `frontends/shell/node_modules/@deck.gl/core/dist/lib/deck.js` (685-770) and `@luma.gl/core/dist/adapter/canvas-observer.js` (20-70), and their `package.json` versions

No call was refused.
