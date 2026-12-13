# The custodian's draft of the five-line form of e2e-launched-app-webview-data-folder

*Drafted by the custodian on 2026-12-03 under the advisor's ruling ADV-2026-12-03-05 item 2, and no more than drafted. Nothing in it is committed as a form. No worker starts and no run goes to the port for it until the advisor says so; that waits for room on C:. Its README words, in section 3, go to the advisor before any commit (ADV-2026-12-01-06 item 5). The facts in section 1 were read at main 0b4f4ace by the custodian and an Explore read at 48f4889a. Each is a fact for the worker and the runs to confirm.*

## 1. Facts to confirm

- **F1, the launches.** In `frontends/shell/e2e/lib.mjs`, `storeForLaunch` picks one of three kinds of store:
  - own: `SPATIAL_E2E_OWN_STORE=1` and no starter store;
  - kept: a `LOCALAPPDATA` whose folder name starts `spatial-`;
  - fresh: a new `spatial-store-` folder under the temp folder.

  `launchEnv` copies the environment and sets `LOCALAPPDATA` to the chosen store. It never sets `WEBVIEW2_USER_DATA_FOLDER`. `attachOrLaunch` calls it only when it spawns app A through `npx tauri dev`, after the attach path has returned. `attachOrLaunchExe` calls it the same way.
- **F2, the app.** The app sets no WebView2 data folder. No `data_directory`, `WebContext` or `WEBVIEW2` appears in `frontends/shell/src-tauri/src`, in `tauri.conf.json` or in `kernel/src`. So app A's webview data today is Tauri's default under the user's own local app-data folder, `dev.spatialide.shell\EBWebView`, for every kind of store. It is one folder, shared by every launch, and it is on C:. On 2026-12-03 it held 120 MB on this machine, by du, read only. Tauri finds that folder by the known-folder API, not by `LOCALAPPDATA`, the same way it finds the session log.
- **F3, app B.** second-open starts app B, the same exe, directly, with `WEBVIEW2_USER_DATA_FOLDER` set to a folder of its own under the temp folder. second-open removes that folder at its end. So the variable takes effect for the exe. Whether it takes effect for an app that `npx tauri dev` starts is what the runs show.
- **F4, what the folder holds.** The shell keeps no state in webview storage. frontends/shell/src has no use of `localStorage`, `sessionStorage` or `indexedDB`, and comments in `PublishDialog.tsx` and `style/document.ts` say so. So the folder holds caches only.
- **F5, removal (ADV-2026-12-03-05 item 2).** No code removes the `spatial-store-` folders. The only `mkdtemp` of one is in `storeForLaunch`, and `lib.mjs` removes nothing. A series' closing removal takes them by hand. Suites that make `spatial-` folders of their own remove those themselves: colour, project, recording, reopen and second-open.
- **F6, the out folder.** `lib.mjs` has `e2e/out` under the shell's folder as its out folder (`OUT_DIR`). The overlay config and `app.log` are written there. `frontends/shell/.gitignore` ignores it. The folder follows the drive of the checkout the suite runs from.
- **F7, the README.** The section `## The store of a launched app (scratch store)` is the file's last section, at line 908 of 914 at main. It names neither EBWebView nor `WEBVIEW2_USER_DATA_FOLDER`. No open pull request, and none of the no-PR branches 50a6b0f5, 5ce0525a, c903e6b3, 24c8d76b and aac98c7a, changes that section. Most of them predate it. PR 370 holds it byte for byte as main does. No open pull request touches `lib.mjs` or `scratchStore.test.mjs`. The custodian checked this on 2026-12-03 by gh and git.
- **F8, the suites that read a time.** These are by the Explore read at 48f4889a:
  - `exportElapsed`, in publish and selection: readings for triage, not bounds that fail a step;
  - second-open's `pollOpen`, 40 tries of 250 ms: app B, which this node does not change;
  - open-fills-fit-view's settle, 3 s with no change, within 180 s;
  - the waits of 30 s or less on a first state: debug-session's `waitForHook`, 10 s, and publish's, 20 s.

  An empty cache can slow only a first page load: there is no compiled-code cache, and the dev server's modules are fetched whole. The runs show whether any of these then fails. A failure is a finding, and no bound is raised for it.
- **F9, today's cost on C:.** The green recovery series' report (`state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-port-at-8a6ab2d3-green-tester-report.md`) records C: free at each suite: 41473 MB after the build, down to 41413 MB at its end.

## 2. The form's answers (the custodian's choice, for the advisor's read)

- **Where:**
  - **On the user's own store, nothing changes.** The harness sets no variable, and an inherited value passes through as it does today.
  - **On a kept or a fresh store, each launch gets a folder of its own.** It is made by `mkdtemp` under the suite's own out folder, `e2e/out`, in the checkout the suite runs from (ADV-2026-12-01-16 item 9). It is named `webview-` and a random part.
  - It is set as `WEBVIEW2_USER_DATA_FOLDER` in the launched app's environment only, never in `process.env`. So a started suite and app B are not touched.
- **Why one per launch:**
  - The folder holds caches only (F4).
  - A launch's own folder never meets the open files of an app that has not yet exited.
  - A kept store's relaunch starts with empty caches, as a fresh store does.
- **When it is removed:** the harness removes no webview folder. A series' closing removal takes each `webview-` folder under the worktree's `e2e/out`, by its literal path, with the store folders. A run outside a series leaves them in the gitignored `e2e/out` of its own checkout.
- **What a series then costs on C::**
  - A series runs in a worktree on D:. There, app A's webview data goes to D:, and kept-store and fresh-store launches stop writing the shared folder on C:. A series then costs C: what it costs today, less the shared folder's growth.
  - A run from the main checkout on C: would put the folders on C:, but no series runs there.
  - The runs record:
    - C: free, before and after each suite;
    - the shared folder's size and last-write time, before and after, read only;
    - each `webview-` folder's size at the suite's end.

## 3. The README words (for the advisor, before any commit)

To be appended to the section `## The store of a launched app (scratch store)`, as one paragraph:

> **The launched app's webview data.** When a suite launches the app on a kept or fresh store, the harness gives that launch a WebView2 data folder of its own, by `WEBVIEW2_USER_DATA_FOLDER`. The folder is `e2e/out/webview-` and a random part, in the checkout the suite runs from. On the user's own store the harness sets no such folder, and the webview's data stays where Tauri puts it, under the user's own local app-data folder, `dev.spatialide.shell\EBWebView`. The folder holds caches only: the shell keeps nothing in webview storage. The harness removes neither these folders nor the store folders. A series' closing removal takes them by their paths. The session log is the app's own, and stays under the user's own local app-data folder, `dev.spatialide.shell\logs`, whatever the store.

## 4. The form

- **The node:** the PLAN node e2e-launched-app-webview-data-folder. ADV-2026-12-01-06 item 5 placed it. ADV-2026-12-01-16 items 8 and 9 give its way, and ADV-2026-12-03-05 item 2 allows its draft. All three are under the human's delegation of 2026-11-13.
- **Its class:** the five-line form and the reviewer alone, with the standard worker. It is test code only, with no product line, so it has no wire, ADR, CRS, product concurrency, security, persistence or seam. It stays under 150 lines and 8 files (§21c). The gate says the posture's three sentences (ADV-2026-11-29-06; ADV-2026-12-01-06 item 5).
- **No retry, sleep, longer timeout or skip** is added, and none is used to make a test green (ADV-2026-11-22-01 item 2).
- **The port:** these runs are class 9. Each goes after the advisor says so, by a tester, one at a time, by the PAUSE and ACK files, on a fresh store, at the piece's head:
  - open-fills-fit-view;
  - debug-session;
  - publish;
  - second-open, which starts a second app;
  - console, whole, which starts other suites.

  For each, the report gives:
  - the store line and the webview folder line;
  - that the folder holds the webview's data at the suite's end, and its size;
  - that the shared folder's last-write time did not move;
  - C: free, before and after.

  If the variable does not take effect for an app that `tauri dev` starts, the node ends with that finding, and no product code changes (ADV-2026-12-01-06 item 5).
- **Merge:** test code only, on main as its base. Its merge request goes to the advisor after the gate and the runs at the port.
- **The records:** the custodian keeps the PLAN node on main. The branch carries no PLAN file and no generated file.

```
Authority: PLAN node e2e-launched-app-webview-data-folder; the advisor's rulings ADV-2026-12-01-06 item 5, ADV-2026-12-01-16 items 8 and 9, and ADV-2026-12-03-05 item 2, under the human's delegation of 2026-11-13; reuse index: No prior art recorded for "webview2 user data folder per launch e2e". Research it before planning an implementation. (tools/reuse.mjs in the read-only reuse clone at 89bbac37, exit 1, run by the custodian on 2026-12-03).
Scope: at most 8 files: frontends/shell/e2e/lib.mjs, launchEnv and the comment above it only; frontends/shell/e2e/README.md, its scratch-store section only; frontends/shell/e2e/scratchStore.test.mjs, or one new node test file under frontends/shell/e2e/; and frontends/shell/package.json's scripts block, at most two lines, only if a new test file must run in npm run verify. No suite file changes; attachSecondApp and second-open.mjs do not change. Declared line budget <= 150 changed lines in the merged diff by §21c's counting (insertions plus deletions; tests and comments count).
Change: (1) For a kept or a fresh store, the launched app's environment carries WEBVIEW2_USER_DATA_FOLDER: a new folder made for that launch under e2e/out in the checkout the suite runs from, named webview- and a random part; the line that prints the store also prints that folder. (2) For the user's own store the harness sets no such folder, and an inherited value passes through as today. (3) process.env is not changed, so a started suite and app B are not touched. (4) The harness removes no webview folder. (5) The README's scratch-store section says where the webview's data and the session log are, in the words the advisor gives. How is the worker's.
Tests+mutation: node tests named for the rule (for example a_fresh_store_launch_gets_a_webview_folder_of_its_own, a_kept_store_launch_gets_a_webview_folder_of_its_own, the_own_store_launch_sets_no_webview_folder, the_launch_leaves_process_env_unchanged), run by node --test and by npm run verify; each calls launchEnv with an out folder and a temp folder the test makes and removes, with no app launched. One mutation is observed by the worker: the variable is no longer set for a fresh store, and the first of those tests fails at its own assertion; the worker reverts it to a clean tree. At the port (class 9): the runs of The port above, after the advisor says so. Also node --check of each changed .mjs file and npm run verify, green.
Out-of-scope: ADR none; security none -- test code only, the standard library, no dependency, no workflow; wire none; guarantee none touched -- no product line changes, and none if the variable does not take effect under tauri dev, where the node ends with that finding (ADV-2026-12-01-06 item 5); the session log's place, the app's own (ADV-2026-12-01-06 item 5); app B's folder and second-open's removal of it; any removal of store folders by the harness; the shared webview folder on C:, which no run removes and which the runs only measure.
```
