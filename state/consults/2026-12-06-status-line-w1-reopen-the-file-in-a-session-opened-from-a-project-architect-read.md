*The architect's read, reading only, of whether W1's second clause, the human's words for the status bar when the first look fails before any frame, holds in a session opened from a project (ADV-2026-12-06-13 item 7), at the read checkout D:/wt/read-1206d detached at cec27a45601bd9ffca411cc3ae3616a723ab0bc4. Its dispatch is noted at 2026-12-06T03:18:41Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T03:20:59Z (date -u, the hold note), with the harness's two-space indent removed (7696 bytes, sha256 8fcb55abf5908440b4dbef04415243b9a8571155227c0cfda6cc469524a7ae10); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T03:18:37.484Z to 2026-12-06T03:20:53.592Z, the model claude-opus-5-5 only (52 records); tool_use items Grep 34, Read 34 as the script counts them over the records (the completion notice gave 34 tool uses; the counts here are twice that); no call named the main checkout. No call refused. It is a read for the advisor, not a gate verdict.*

---

W1 PROJECT ROUTE: DOES NOT HOLD — in a session opened from a project, opening the same project again is refused (`skp.project_open_elsewhere`, shown with S9-own) and W1 stays up. Only opening the data file directly through Open GeoParquet… starts a new first look, and that open leaves the project.

Reviewed: detached checkout D:/wt/read-1206d @ cec27a45601bd9ffca411cc3ae3616a723ab0bc4. I only read; I changed nothing.

**Note on the wording.** At this commit, `FIRST_LOOK_FAILED_NO_FRAME_TEXT` in `frontends/shell/src/residency/residencyStatus.ts` still holds the advisor's S1 wording. Verbatim: `The data for the map failed to load. Open the file again to retry.` It is not the human's W1 yet. The clause under test means the same in both wordings: open the file again, and a new first look retries. I propose no words.

**Where W1 comes from**
- `candidateArmSession.ts`, in `onTerminal`: the current first look ends and it is not self-cancelled, not `Completed`, has no plan, and `manager.gridFrame` is null. The session then emits `{ kind: "candidate-first-look-failed", frame: false }` and sets `firstLookFailureStanding`.
- The session does **not** end. The dataset stays in the kernel's catalog and its generation stays live. That is the fact every route below turns on.

**Route 1: open the same project again (Open project…, or the command bar's Open project entry). No new first look.**
- Path: `AdmissionPanel.handleProjectPick` → `reopenPath` → `runAdmitPath`, then `openProject.admitProject` → kernel `Projects::open_project`. The button is enabled, because only an open in flight disables it (`isOpenInFlight`).
- In `Projects::open_project`, the folder is now known, so step 2 reaches `Place::Known` and asks no question. Step 3 then runs `self.release_ended()` before taking the lock.
- `release_ended` keeps an entry while its dataset is in the catalog and live. Verbatim: `saved.retain(|s| open(&s.dataset));`. This session's reopen entry is still open, so it keeps its `_lock`.
- `ProjectLock::try_lock` therefore returns `Held`, which maps to `OpenFailure::OpenElsewhere`, then to `SkpError::project_open_elsewhere`. Its message, verbatim: `format!("{project} is already open")`.
- The kernel test `kernel/tests/project_reopen_skp.rs`, case `"held"`, proves this: a second reopen of a folder already reopened in the same process is refused with `skp.project_open_elsewhere`.
- Shell side: `reopenRefusalPlace` compares the refusal's `project` with `heldProject()`. That is App's `heldProjectRef`, written by `handleReopened` and still current, so it picks `OPEN_ELSEWHERE_OWN_NOTICE`. Verbatim: `It is the project open in this window, which stays as it is.`
- `runAdmitPath` sets the panel to `refused`. It calls neither `onAdmitted` nor `onReopened`, so `handleAdmitted` does not run and the residency status is left alone.
- What the user sees: the refusal block in the admission panel (the refusal's message and the S9-own place), while the status bar keeps W1. The window's own text says the project "stays as it is", which contradicts W1's instruction on this route.

**Route 2: open the same data file directly (Open GeoParquet…, or `/open`). A new first look starts, and W1 clears. The project is left.**
- Path: `handlePick` → `admitPath` → `admitDataset` (`open_dataset`). The kernel's doc on `Projects::save` says a second open of the same file is allowed. Verbatim: `A second open of the same file through \`open_dataset\` is another open: its steps never go to the first open's record, and its own first save binds it to a project of its own.`
- On admission, `handleAdmitted` → `admitAndResetStaleUiState` → `setResidencyStatus(nextResidencyStatus({ kind: "dataset-changed" }))`, which clears W1.
- The close effect then closes the old handle, and the `[admitted]` effect starts a new session and first look. `App.selection.test.tsx` RB-S1 proves that order: stop the old session, close the old handle, then request the new one.
- What changes: `onReopened` is not called, so the project's saved clauses, filter, style and view are not applied and its notices go. `heldProject()` returns null because the dataset differs, and `projectSaver.adopt` is not called, so this open is no longer the project. Per `Projects::save`, its first save asks for a folder, and a folder that already holds `project.spatial` is refused.
- Read literally, "open the file again" holds here. But the retry is a plain open of the data, not of the session the user was in.

**Route 3: open another file or another project. A new first look starts for that data, and W1 clears.**
- This is the same `handleAdmitted` reset as Route 2. For a project it goes through `handleReopened`, which calls `handleAdmitted` first.
- The old handle's close starts `release_ended`, which frees the first project's lock. `open_project` also runs `release_ended` before it locks. After that, **Open project on the original folder succeeds** and starts a new first look with the saved workspace.
- So the original project can be retried only in two steps: open something else first, then the project. Nothing on screen tells the user this.

**Route 4: reload. None in the product.**
- The shell source has no reload control and no reload call (I grepped the non-test sources).
- `src-tauri/src/lib.rs`'s `on_page_load` only checks the origin and closes nothing. So I did not establish what a WebView2 Ctrl+R leaves in the kernel (the dataset and the lock), nor whether that key reaches the shipped build. It is not a route the app offers.

**Route 5, not named by W1: a filter Apply, a Clear, or a Colour by refill.**
- In the same session, `reissueUnrestricted` emits `query-issued`, which clears W1, resets `firstLookFailureStanding`, and issues a new untiled first look.
- W1's own source comment counts these as reissues that start a new look. I did not check that the filter panel can be reached from this state in the shipped app.

**Summary**
- The clause holds only through Routes 2 and 3. Both are reachable in ordinary use.
- The route a user opened the session by, Route 1, is refused, W1 stands, and the window says the project stays as it is.
- The S1 form's §8 ("The reopen's P4", its third point) asked P4's form to check this clause on any second path that admits a file. Its §9 check of the clause rests on RB-S1, which covers a file open, not `open_project`. This read finds the check fails on that path.
- Since W1 is the human's sentence, it goes back to the human through the advisor.

**Files read**
- frontends/shell/src/residency/residencyStatus.ts
- frontends/shell/src/residency/candidateArmSession.ts (`onTerminal`'s S1 block, `firstLookFailureStanding`, `reissueUnrestricted`)
- frontends/shell/src/App.tsx (`admitAndResetStaleUiState`, `handleAdmitted`, `handleReopened`, `heldProject`, `heldProjectRef`, the close effect)
- frontends/shell/src/admission/AdmissionPanel.tsx
- frontends/shell/src/project/openProject.ts
- frontends/shell/src/project/reopenNotices.ts (grep)
- frontends/shell/src/App.selection.test.tsx (RB-S1)
- frontends/shell/src-tauri/src/lib.rs (`on_page_load`)
- frontends/shell/MANUAL-WALKTHROUGH.md (the Ctrl+R mention, grep)
- kernel/src/project/mod.rs (`release_ended`, `save`'s doc, `open_project`)
- kernel/tests/project_reopen_skp.rs (case `"held"`)
- kernel/tests/source_watch_ordering.rs (the same-path open)
- protocol/skp/src/v0/error.rs (`project_open_elsewhere`)
- governance/forms/frontends/SHELL-TILED-ARM-STREAM-REFUSAL-SHOWN-TO-THE-USER-PREREGISTRATION.md §8, §9

REPORT PATH: state/consults/2026-12-06-status-line-w1-reopen-the-file-in-a-session-opened-from-a-project-architect-read.md

No call was refused.
