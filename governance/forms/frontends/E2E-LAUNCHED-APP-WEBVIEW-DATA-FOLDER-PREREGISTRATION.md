# Where a launched app's webview data lives in the e2e harness (e2e-launched-app-webview-data-folder) — five-line short form (`AUTONOMY.md` §21d)

Committed before any change, per the short-form discipline; append-only once committed. The shell lane's piece the advisor placed in ADV-2026-12-01-06 item 5 and started in ADV-2026-12-04-04 item 8 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-04-the-daily-batch-answered-a-reading-near-a-floor-at-once-two-fixture-rules-the-webview-node-starts.md`), under the human's delegation of 2026-11-13. Drafted by the custodian. Below the rule, from "## 1. Facts to confirm" to the end of the fenced block, is the custodian's draft revision b byte for byte (13033 bytes, sha256 4642603f66d3012dd6b74b24cdd4ae8ede315e0be63c884e52cc4572e8802777, drafted on 2026-12-03 under ADV-2026-12-03-05 item 2 and ADV-2026-12-03-06 items 4 and 5). Its own title and its italic note, which said that it was not yet committed, are left out. The first revision is filed at `state/drafts/2026-12-03-e2e-launched-app-webview-data-folder-short-form-custodian-draft.md`. Amendment 1 carries the start.

---

## 1. Facts to confirm

- **F1, the launches.** In `frontends/shell/e2e/lib.mjs`, `storeForLaunch` picks one of three kinds of store:
  - own: `SPATIAL_E2E_OWN_STORE=1` and no starter store;
  - kept: a `LOCALAPPDATA` whose folder name starts `spatial-`;
  - fresh: a new `spatial-store-` folder under the temp folder.

  `launchEnv` copies the environment and sets `LOCALAPPDATA` to the chosen store. It never sets `WEBVIEW2_USER_DATA_FOLDER`. `attachOrLaunch` calls it only when it spawns app A through `npx tauri dev`, after the attach path has returned. `attachOrLaunchExe` calls it the same way.
- **F2, the app.** The app sets no WebView2 data folder. No `data_directory`, `WebContext` or `WEBVIEW2` appears in `frontends/shell/src-tauri/src`, in `tauri.conf.json` or in `kernel/src`. So app A's webview data today is Tauri's default under the user's own local app-data folder, `dev.spatialide.shell\EBWebView`, for every kind of store. It is one folder, shared by every launch, and it is on C:. On 2026-12-03 it held 120 MB on this machine, by du, read only. Tauri finds that folder by the known-folder API, not by `LOCALAPPDATA`, the same way it finds the session log.
- **F3, app B.** second-open starts app B, the same exe, directly, with `WEBVIEW2_USER_DATA_FOLDER` set to a folder of its own under the temp folder. second-open removes that folder at its end. So the variable takes effect for the exe. Whether it takes effect for an app that `npx tauri dev` starts is what the runs show.
- **F4, what the folder holds.** The shell keeps no state in webview storage. frontends/shell/src has no use of `localStorage`, `sessionStorage` or `indexedDB`, and comments in `PublishDialog.tsx` and `style/document.ts` say so. So the app keeps nothing in the webview's folder. The folder itself holds more than caches (ADV-2026-12-03-06 item 5).
- **F5, removal (ADV-2026-12-03-05 item 2).** No code removes the `spatial-store-` folders. The only `mkdtemp` of one is in `storeForLaunch`, and `lib.mjs` removes nothing. A series' closing removal takes them by hand. Suites that make `spatial-` folders of their own remove those themselves: colour, project, recording, reopen and second-open.
- **F6, the out folder.** `lib.mjs` has `e2e/out` under the shell's folder as its out folder (`OUT_DIR`). The overlay config and `app.log` are written there. `frontends/shell/.gitignore` ignores it. The folder follows the drive of the checkout the suite runs from.
- **F7, the README.** The section `## The store of a launched app (scratch store)` is the file's last section, at line 908 of 914 at main. It names neither EBWebView nor `WEBVIEW2_USER_DATA_FOLDER`. No open pull request, and none of the no-PR branches 50a6b0f5, 5ce0525a, c903e6b3, 24c8d76b and aac98c7a, changes that section. Most of them predate it. PR 370 holds it byte for byte as main does. No open pull request touches `lib.mjs` or `scratchStore.test.mjs`. The custodian checked this on 2026-12-03 by gh and git, and checks it again at the form's commit.
- **F8, the suites that read a time.** These are by the Explore read at 48f4889a:
  - `exportElapsed`, in publish and selection: readings for triage, not bounds that fail a step;
  - second-open's `pollOpen`, 40 tries of 250 ms: app B, which this node does not change;
  - open-fills-fit-view's settle, 3 s with no change, within 180 s;
  - the waits of 30 s or less on a first state: debug-session's `waitForHook`, 10 s, and publish's, 20 s.

  With one folder kept between launches, a kept or fresh store's launch finds the caches an earlier launch left, as the shared folder gives them today. Only the first launch in a checkout starts with an empty folder. The runs show whether any of these then fails. A failure is a finding, and no bound is raised for it.
- **F9, today's cost on C:.** The green recovery series' report (`state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-port-at-8a6ab2d3-green-tester-report.md`) records C: free at each suite: 41473 MB after the build, down to 41413 MB at its end.
- **F10, a folder in use.** A suite leaves its app running (ADV-2026-12-03-06 item 4). Whether a later launch that uses `e2e/out/webview` while an earlier app still holds it starts normally is for the runs to show. A launch that fails on it is a finding for the advisor, and the folder's place does not change without the advisor's word.

## 2. The form's answers (ADV-2026-12-03-06 item 4)

- **Where:**
  - **On the user's own store, nothing changes.** The harness sets no variable, and an inherited value passes through as it does today.
  - **On a kept or a fresh store, every launch uses one folder,** `e2e/out/webview`, under the suite's own out folder, in the checkout the suite runs from (ADV-2026-12-01-16 item 9). Each such launch uses it again.
  - It is set as `WEBVIEW2_USER_DATA_FOLDER` in the launched app's environment only, never in `process.env`. So a started suite and app B are not touched.
- **Why one folder for the checkout (ADV-2026-12-03-06 item 4, paraphrased):** a folder for each launch that the harness never removes would grow without bound for anyone who runs the suites outside a series, and the harness cannot remove a launch's folder at the suite's end, because the suite leaves its app running. One folder behaves as today's shared folder does, with its caches kept between launches, so no suite's timing changes; it only leaves the user's profile.
- **When it is removed:** the harness removes nothing. A series' closing removal takes the folder with the worktree's other output, by its literal path. A run outside a series leaves it in the gitignored `e2e/out` of its own checkout.
- **What a series then costs on C::**
  - A series runs in a worktree on D:. There, app A's webview data goes to D:, and kept-store and fresh-store launches stop writing the shared folder on C:. A series then costs C: what it costs today, less the shared folder's growth.
  - A run from the main checkout on C: would put the folder on C:, but no series runs there.
  - The runs record:
    - C: free, before and after each suite;
    - the shared folder's size and last-write time, before and after, read only;
    - `e2e/out/webview`'s size at each suite's end.

## 3. The README words (ADV-2026-12-03-06 item 5, the advisor's, byte for byte)

To be appended at the end of the section `## The store of a launched app (scratch store)`, as one paragraph:

````text
**The launched app's webview data.** When a suite launches the app on a kept or a fresh store, the harness points the app's WebView2 at a data folder in the checkout the suite runs from, `e2e/out/webview`, through `WEBVIEW2_USER_DATA_FOLDER`. Each such launch uses that one folder again. On the user's own store the harness sets no such folder, and the webview's data stays where Tauri puts it, in `dev.spatialide.shell\EBWebView` under the user's own local app-data folder. Nothing the app keeps is in the webview's folder: the shell uses no webview storage. The harness removes neither this folder nor the store folders; a series' closing removal takes them by their paths. The session log is the app's own and stays in `dev.spatialide.shell\logs` under the user's own local app-data folder, whatever the store.
````

## 4. The form

- **The node:** the PLAN node e2e-launched-app-webview-data-folder. ADV-2026-12-01-06 item 5 placed it. ADV-2026-12-01-16 items 8 and 9 give its way, ADV-2026-12-03-05 item 2 allows its draft, and ADV-2026-12-03-06 items 4 to 6 set its folder, its README words and its start. All are under the human's delegation of 2026-11-13.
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
  - that `e2e/out/webview` holds the webview's data at the suite's end, and its size;
  - that the shared folder's last-write time did not move;
  - C: free, before and after;
  - any launch that failed while an earlier app held the folder (F10).

  If the variable does not take effect for an app that `tauri dev` starts, the node ends with that finding, and no product code changes (ADV-2026-12-01-06 item 5).
- **Merge:** test code only, on main as its base. Its merge request goes to the advisor after the gate and the runs at the port.
- **The records:** the custodian keeps the PLAN node on main. The branch carries no PLAN file and no generated file.

```
Authority: PLAN node e2e-launched-app-webview-data-folder; the advisor's rulings ADV-2026-12-01-06 item 5, ADV-2026-12-01-16 items 8 and 9, ADV-2026-12-03-05 item 2, and ADV-2026-12-03-06 items 4 to 6, under the human's delegation of 2026-11-13; reuse index: No prior art recorded for "webview2 user data folder per launch e2e". Research it before planning an implementation. (tools/reuse.mjs in the read-only reuse clone at 89bbac37, exit 1, run by the custodian on 2026-12-03).
Scope: at most 8 files: frontends/shell/e2e/lib.mjs, launchEnv and the comment above it only; frontends/shell/e2e/README.md, its scratch-store section only; frontends/shell/e2e/scratchStore.test.mjs, or one new node test file under frontends/shell/e2e/; and frontends/shell/package.json's scripts block, at most two lines, only if a new test file must run in npm run verify. No suite file changes; attachSecondApp and second-open.mjs do not change. Declared line budget <= 150 changed lines in the merged diff by §21c's counting (insertions plus deletions; tests and comments count).
Change: (1) For a kept or a fresh store, the launched app's environment carries WEBVIEW2_USER_DATA_FOLDER set to one folder, e2e/out/webview in the checkout the suite runs from, made if it is absent and used again by every such launch; the line that prints the store also prints that folder. (2) For the user's own store the harness sets no such folder, and an inherited value passes through as today. (3) process.env is not changed, so a started suite and app B are not touched. (4) The harness removes no webview folder. (5) The README's scratch-store section ends with the paragraph the advisor gave (ADV-2026-12-03-06 item 5), byte for byte. How is the worker's.
Tests+mutation: node tests named for the rule (for example a_fresh_store_launch_uses_the_checkouts_webview_folder, a_kept_store_launch_uses_the_same_webview_folder, the_own_store_launch_sets_no_webview_folder, the_launch_leaves_process_env_unchanged), run by node --test and by npm run verify; each calls launchEnv with an out folder and a temp folder the test makes and removes, with no app launched. One mutation is observed by the worker: the variable is no longer set for a fresh store, and the first of those tests fails at its own assertion; the worker reverts it to a clean tree. At the port (class 9): the runs of The port above, after the advisor says so. Also node --check of each changed .mjs file and npm run verify, green.
Out-of-scope: ADR none; security none -- test code only, the standard library, no dependency, no workflow; wire none; guarantee none touched -- no product line changes, and none if the variable does not take effect under tauri dev, where the node ends with that finding (ADV-2026-12-01-06 item 5); the session log's place, the app's own (ADV-2026-12-01-06 item 5); app B's folder and second-open's removal of it; any removal of store or webview folders by the harness; the shared webview folder on C:, which no run removes and which the runs only measure.
```

## Amendment 1 — 2026-12-04 — the custodian's, at the first commit: ADV-2026-12-04-04 and the overlap at this commit

1. **The start** (ADV-2026-12-04-04 item 8): the advisor's word is given, and the node starts now. Its items govern; in short:
   - The class stands: the five-line form and the reviewer alone. The worktree is on D:.
   - It takes the free place beside the filter-panel piece. At the port, the filter-panel piece's series goes first when both are ready together.
   - F10: a launch that does not start normally while an earlier app holds the folder goes to the advisor, and the folder's place does not change without the advisor's word.
   - Its merge request says which suites start or attach to another app, and whether its runs covered them.
   - A piece that takes main in after this one meets the harness's changed launch code, and its narrow read says so.
2. **The port runs' testers** read each suite's README entry first (ADV-2026-12-04-04 item 6). Each run's bound is named when the advisor says the runs may go (§4, The port).
3. **F7 checked again at this commit** (0190828aea23deb4d50dcf66192b804a1010d564), by gh over every open pull request and by git over the no-PR branches F7 names: the scope's three code paths changed against each one's own base, and the README's scratch-store section (from its heading to the end of the file) at its head against its base. 10 touch them; the rows say which.

| Head | Commit | Scope paths changed | Scratch-store section |
|---|---|---|---|
| PR 363 | ae751e7e | none | absent at its head |
| PR 364 | a30f5fe8 | none | absent at its head |
| PR 365 | 129fe697 | none | absent at its head |
| PR 366 | 79f4380b | `frontends/shell/package.json` | absent at its head |
| PR 367 | 74178ea9 | none | absent at its head |
| PR 368 | 56897cb4 | `frontends/shell/package.json` | absent at its head |
| PR 369 | f7770e1a | `frontends/shell/package.json` | absent at its head |
| PR 370 | 9bb5f557 | `frontends/shell/package.json` | unchanged against its base |
| PR 371 | 73f95dd8 | `frontends/shell/package.json` | absent at its head |
| PR 372 | 260d81f1 | `frontends/shell/package.json` | absent at its head |
| PR 373 | 478d2222 | `frontends/shell/package.json` | absent at its head |
| branch 50a6b0f5 | 50a6b0f5 | `frontends/shell/package.json` | absent at its head |
| branch 5ce0525a | 5ce0525a | none | absent at its head |
| branch c903e6b3 | c903e6b3 | `frontends/shell/package.json` | absent at its head |
| branch 24c8d76b | 24c8d76b | none | absent at its head |
| branch aac98c7a | aac98c7a | `frontends/shell/package.json` | absent at its head |

## Amendment 2 — 2026-12-04 — the custodian's: the build gate's D1, N1 and N2, and the runs at the port, by ADV-2026-12-04-06

The build gate, the reviewer alone, attempt 1, is PASS WITH NOTES at 23b3c973 (`state/consults/gates/2026-12-04-e2e-launched-app-webview-data-folder-build-gate-at-23b3c973-reviewer.md`, gate-log row 984). ADV-2026-12-04-06 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-06-the-webview-readme-sentence-lands-n1-and-n2-both-one-branch-commit-and-a-narrow-read-the-port-runs-go-with-their-bounds.md`) rules on its notes and on the runs at the port. Its items govern; in short:

1. **The README paragraph** (ADV-2026-12-04-06 item 1). The reviewer's sentence goes after the third sentence. The paragraph below replaces §3's fence and the fence of ADV-2026-12-03-06 item 5. It is copied by script from the ruling's fence: 951 bytes without the final line feed, sha256 c034c2bbe3484b6ab0dee832f5e3b7ffeb8be2568aefaea3626b0ad0c1938d0f. The old paragraph, 813 bytes and sha256 30f5d030…, stands once in the README at 23b3c973, as its end.

````text
**The launched app's webview data.** When a suite launches the app on a kept or a fresh store, the harness points the app's WebView2 at a data folder in the checkout the suite runs from, `e2e/out/webview`, through `WEBVIEW2_USER_DATA_FOLDER`. Each such launch uses that one folder again. On the user's own store the harness sets no such folder, and the webview's data stays where Tauri puts it, in `dev.spatialide.shell\EBWebView` under the user's own local app-data folder. A `WEBVIEW2_USER_DATA_FOLDER` that the command itself sets passes through on that store, and the webview's data then goes to that folder. Nothing the app keeps is in the webview's folder: the shell uses no webview storage. The harness removes neither this folder nor the store folders; a series' closing removal takes them by their paths. The session log is the app's own and stays in `dev.spatialide.shell\logs` under the user's own local app-data folder, whatever the store.
````

2. **One commit on the branch** (ADV-2026-12-04-06 items 2 and 3), with these three changes and no other:
   - In `frontends/shell/e2e/README.md`, the last paragraph becomes the paragraph above. The one sentence goes in after the third sentence, and no other byte changes.
   - N1, in `frontends/shell/e2e/scratchStore.test.mjs`, the test a_kept_store_launch_uses_the_same_webview_folder. The line `  assert.equal(kept[WEB], fresh[WEB]);`, which stands once at 23b3c973, becomes two lines: `  assert.equal(kept[WEB], join(OUT, "webview"));`, then the old line.
   - N2, in the same file, the test the_own_store_launch_sets_no_webview_folder. The two literals `"X:\mine"`, both on one line at 23b3c973, each become `"X:\\mine"`.
3. **The narrow read** of that commit, by the reviewer (ADV-2026-12-04-06 item 3):
   - the README's last paragraph against the fence above, by script;
   - the node test file run once, by `node --test`;
   - one mutant for N1, observed once and reverted: the variable is set for no store, and the kept-store test fails at the new line;
   - the posture's three sentences, if the commit changes any of them.
4. **N3** (the doc comment above `attachOrLaunchExe`) goes onto the S3 follow-up node, `e2e-harness-scratch-store-follow-ups` (ADV-2026-11-30-23 item 5). **N4** is corrected: `open-fills-fit-view` launches through `attachOrLaunchExe`, on the measure build (ADV-2026-12-04-06 item 4).
5. **The runs at the port** go at the head the narrow read leaves, before the filter-panel's series, as §4 says, in its order (ADV-2026-12-04-06 item 5).
   - The debug build goes first, bound 45 minutes; then the measure build that `open-fills-fit-view` needs, bound 60 minutes. Each runs by hand in one hold, with D: read before each.
   - The suites' bounds: 20 minutes each for `open-fills-fit-view`, `debug-session`, `publish` and `second-open`; 40 minutes for `console`.
   - The report files each build's and each run's start and end, and what §4 lists. A bound reached, a red, or an F10 launch goes to the advisor. No run starts a second time without the advisor's word.
6. **Not run for this piece:** `recentre-crossing` and `residency-harness`. The merge request says so (ADV-2026-12-04-06 item 6).
7. **Room on D:** after the series' report is filed, its two builds go by their paths if the filter-panel piece's build needs the room. The worktree and `e2e/out/webview` go at the closing records (ADV-2026-12-04-06 item 7).

## Amendment 3 — 2026-12-04 — the custodian's closing amendment: the node ended unmerged, by ADV-2026-12-04-10

1. **The series:** `state/consults/2026-12-04-e2e-launched-app-webview-data-folder-port-series-at-211ca157-tester-report.md` (VOID at debug-session); ADV-2026-12-04-09, `state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-09-the-webview-series-stop-stands-a-finding-one-deciding-run-of-debug-session-the-filing-and-the-filter-panel-build-go-ahead.md`.
2. **The deciding run:** `state/consults/2026-12-04-e2e-launched-app-webview-data-folder-deciding-run-at-211ca157-tester-report.md` (the hand-back, 16554 bytes, sha256 f70a8730b710b89f1813f626f884ac14a1f80657fb73553112c1408f08bae918).
3. **The ruling:** ADV-2026-12-04-10, `state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-10-the-webview-node-ends-unmerged-the-outcome-by-one-run-a-a-finding-of-its-own-the-closing-records-the-investigation-node-open-at-s4.md` (its source, 3416 bytes, sha256 187e3862f7c461b3bfefb5679b526a4d13e4029bd9da0f7bf4bb2410f8a57fc0). The node ends; the branch is not merged.
4. **The branch:** cut/e2e-launched-app-webview-data-folder at 211ca1576c2dfc4733a8f65294b0beea34f07c82, on the remote as it is (git ls-remote at filing); nothing of it is on main. No pull request was open for it (gh, at filing), and none is opened.
5. **The builds:** D:/wt-targets/webview-target removed by its path, as logged at 2026-12-04T04:01:33Z (D: 50527 MB before, 60574 MB after).
6. **The worktree:** D:/wt/webview removed by git worktree remove, as logged at 2026-12-04T04:08:04Z (D: 60574 MB before, 60920 MB after). Before it, its two webview folders were moved to D:/wt-data/webview-evidence-1204, as logged at 2026-12-04T04:01:39Z: webview (192 files, 13060761 bytes) and webview-dev-1204 (399 files, 40085866 bytes), the evidence of the node `webview-series-debug-session-no-page-at-211ca157`. The runs' own files stay in D:/wt-data/webview/port.
7. **Lapsed** (ADV-2026-12-04-10 item 4): N3 leaves the node `e2e-harness-scratch-store-follow-ups`; the rules of ADV-2026-12-04-04 item 8 and ADV-2026-12-04-06 that speak of this piece's merge request.
