# shell-filter-panel-says-applied-after-a-refused-reopen: the narrow read at e36c127f (ADV-2026-12-04-14 item 3), the reviewer's report

*The reviewer's final message, filed by the custodian byte for byte with the two-space indent the harness adds removed (14512 bytes, sha256 38b639c5306c8fa3dc09d850dbe4690d83b89aeb7be20868c314a917cfad8e1c). It was dispatched as logged at 2026-12-04T05:38:51Z and its message was received before 2026-12-04T05:45:39Z (date -u, the hold note). By the facts script, its records from 2026-12-04T05:38:43.926Z to 2026-12-04T05:44:38.522Z, 94 on claude-opus-5-5; its calls: Bash 96, Read 6, SubagentHandback 1; of the calls the script lists as naming the main checkout, all 48 are the Bash tool's starting folder. Its E-1 went to the advisor; ADV-2026-12-04-15 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-15-the-filter-panel-frontend-build-again-at-e36c127f-the-vitest-and-debug-build-stand-the-series-goes-on.md`) rules on it. Nothing is changed or masked.*

---

VERDICT: PASS WITH NOTES — cut/shell-filter-panel-says-applied-after-a-refused-reopen @ e36c127f8fd5e7fd3b668bffa10c2db2871f88ae. The two lines match the ruling, and with them `stepRefused` can reach every one of its assertions. One Evidence note goes to the advisor: item 5's sentence "none of the three reads e2e/reopen.mjs" cannot be given. The frontend build's notice step reads the file's first 16 KiB, and the commit does not change those bytes.

Pre-check: HEAD is e36c127f8fd5e7fd3b668bffa10c2db2871f88ae, its parent is a60788768eceab194742840113dcefc6c266f8e9, and the porcelain was empty. The three ref files match the sizes and sha256 values in the brief (3873 / b807df2c…, 63157 / a78e39f5…, 11667 / 8a8a625d…).

**1. Scope**
- The parent is a6078876. `git diff a6078876 HEAD` touches frontends/shell/e2e/reopen.mjs alone, with numstat 2 added and 0 removed.
- The two added lines are the first statements of `stepRefused`, in order: a `//` comment, then `await page.click("#inspector-tab-layer");`.
- The comment names the cause: R2 leaves the Style tab selected; the layout hides the Layer tab's panel, which holds the filter input, while another tab is selected; an open or a reopen does not change the tab.
- No wait, bound or retry changes, and no other line changes.
- By byte comparison (v-11): the parent's bytes up to offset 25074 and the head's bytes up to the same offset are equal. The suffixes are equal too. The 242 inserted bytes are exactly the two lines. Neither version has a CR, and both round-trip as UTF-8.

**2. The cause, by the code**
- `stepR2` fills and applies the filter while the default Layer tab is selected. It then clicks `#inspector-tab-style`.
- No later step selects the Layer tab. In reopen.mjs the only tab ids are the Style click in `stepR2` and the new Layer click in `stepRefused`. No step after R2 presses a key or uses the command bar; `sendCondition` runs only inside R2, before the Style click.
- StudioLayout.tsx renders `#inspector-panel-layer` with `hidden` whenever `state.inspector.tab !== "layer"`. The `section.filter` slot sits inside that panel. In App.tsx that slot holds `FilterPanel` (with `input.filter-predicate`, `button.filter-apply`, `button.filter-clear` and the `.filter-not-applied` / `.filter-active` lines) and `ClauseCards`.
- The selected tab changes only through the reducer's `selectTab` (layoutState.ts). That action is dispatched only from:
  - TabList's click and arrow keys;
  - `runAction`'s `layer.revealStyle` and `layer.revealExport` (the latter selects Layer);
  - Activity's own tabs.
- `<StudioLayout>` has no key and `<App/>` is mounted once (bootstrap.tsx), so an open or a reopen keeps the layout state. The e2e hooks (`openPath`, `e2eSaveProjectToFolder`, `e2eOpenProjectFolder`) and the Console disclosure clicks dispatch no layout action.
- The Filter section starts expanded (`initialLayoutState`), and no step toggles it. The Inspector starts open, and no step toggles it.
- The run's call log agrees: the locator resolved to the input, then "element is not visible" on every retry. Corroborating: `stepRefused` opened a file before its fill, and the input was still hidden, so the open did not reset the tab.
- The other suites use the same click for the same reason: e2e/command-bar.mjs and e2e/layout.mjs click `#inspector-tab-layer` with a comment that an earlier suite leaves the Style tab selected.

**3. The step's assertions, in order (with the Layer tab selected at the start)**
- Click `#inspector-tab-layer`: F4 is admitted from E-CHANGED, and the tab button is always rendered and visible in the open Inspector.
- `openFile` (copy into R): uses the hook and evaluate polls; it does not need the panel, and it does not change the tab.
- Fill `input.filter-predicate`, then click `button.filter-apply`: both need the panel visible, and it is visible. `FilterPanel` is remounted under the new dataset key, but still inside the Layer panel. Apply is disabled only while busy, and Playwright waits for enabled.
- `expectCards`: evaluate reads; does not need the panel.
- `hookSave(FOLDER_R)`: hook; does not need the panel.
- Opening another file and waiting for R's close (`readConsole`, `waitClosed`): evaluate and in-page `element.click()` calls on Console elements. These do not need visibility and do not touch the Inspector tab.
- Byte edit of project.spatial and the re-read: Node fs only.
- `hookOpen(FOLDER_R)`: hook; the tab is unchanged.
- The refusal strip's code: an evaluate read of `.canvas-refusal` in the map region.
- The not-applied and Applied lines: evaluate `textContent` reads.
- `readCards`: evaluate.
- Click `button.filter-clear`: needs the panel visible, and it is visible. Clear is always rendered and never disabled.
- The lines after Clear: evaluate.
- The pixels: the `capturePixels` hook.
- Between the click and the end of the step, no statement presses a key, uses the bar, clicks a tab or runs a reveal action. The global error banner, the only fixed overlay found, is raised only by unhandled errors or rejections (errorHandlers.ts), not by a refusal.

Item 3: Yes. With the Layer tab selected at its start, `stepRefused` as it now stands can reach each of its assertions. The fill, Apply and Clear need the Layer tab's panel visible, and nothing between the click and them can change the selected tab. Every other assertion reads through evaluate or a hook and does not need the panel.

**4. The item-5 sentence**
- **Frontend build:** it reads e2e/reopen.mjs. The chain:
  - The shell's `prebuild` and `build` both run `npm run generate:notice` (scripts/generateNotice.mjs).
  - That calls `portedPrebuildCheck` from renderer/bundle-viewer/portedNotices.mjs.
  - `listTrackedFiles` runs `git ls-files` over the repository. In this worktree that list includes frontends/shell/e2e/reopen.mjs (checked with the same git arguments, rc 0).
  - `checkPortedFiles` calls `readHeaderWindow` on every tracked `.mjs` file. That reads the file's first 16384 bytes and keeps 12 lines.
  - The tester's p-12-build.log shows generate:notice ran in this build, twice.
- **The bytes that read sees are unchanged by e36c127f:**
  - first 16384 bytes, sha256 22e1e91d8a092c90631339ade26f81f656ec5d939659f23841f4121d4ff6a7e7 at both commits;
  - first 12 lines, sha256 596c7f7c178e12c0a7f1fec5f2ce79bc11987072ab6defec392ad7cc7b679056 at both;
  - the insertion starts at byte 25074.
  - Paraphrase: the check only adds a finding (and throws) when a file has a port marker. So, by this read, the build's output does not depend on the changed bytes.
- Apart from that, no build input reads reopen.mjs:
  - `npm ci` runs no install scripts here;
  - vite builds from index.html into src;
  - tsc includes `src`;
  - the bundle-viewer build reads src/main.ts and its own dist.
- **Full vitest:** does not read it. The include is `src/**/*.test.ts(x)`. No test under src reads, imports or walks e2e/: the scan (v-02) found 0 non-comment hits, its positive control (v-08) found 18, and every test's directory walk is rooted in src. No vitest test calls `portedPrebuildCheck` or `listTrackedFiles`.
- **Debug build:** does not read it. src-tauri's build.rs only calls `tauri_build::build()`, and tauri.conf.json's `frontendDist` is `../dist`. No path crate (kernel, engine, protocol/data-plane, protocol/skp, renderer) has a build.rs, and no package root contains frontends/shell/e2e. The only reopen.mjs or shell/e2e mentions in those trees are comments.

Item 5: It cannot be said that none of the three reads e2e/reopen.mjs. The full vitest and the debug build do not read it. The frontend build does read it: generate:notice's ported-file check reads the first 16384 bytes of every tracked .mjs file, reopen.mjs among them. Those bytes are byte-identical at a6078876 and e36c127f, because the commit's insertion starts at byte 25074.

**5. The file, once**
- `node --check e2e/reopen.mjs` from frontends/shell: exit 0, no output (v-09).
- No node test file under frontends/shell/e2e reads reopen.mjs. The *.test.mjs files there are citationIntegrity, exportElapsed, residencyTrace, s5dVerdict and scratchStore. None names reopen. citationIntegrity's only walk of e2e/ keeps `residency*.mjs`. So nothing was run.

**6. The worker's runs**
- w3-01-apply.mjs checks before writing: refuses if a CR is present, if the anchor count is not 1, if the next line differs, or if the selector is already present. It inserts exactly the two lines after the `stepRefused` header.
- After writing, it re-reads the file and compares it as decoded UTF-8 text twice: with the intended text, and with the old text plus the insert. It does not compare Buffers. Since both blobs round-trip as UTF-8 and have no CR (v-11), that is equivalent to a byte comparison.
- w3-02-checks.txt shows `node --check` exit 0, numstat `2 0 frontends/shell/e2e/reopen.mjs`, the same diff as the commit, and status `M` on that file alone.
- w3-03-msg.txt is the commit's subject and Co-Authored-By line. The commit's Signed-off-by trailer is the branch's house form (`-s`): a6078876, e2873c29 and 192a8691 carry it too.
- The apply run's own stdout (sizes and sha256 before and after) is not in any w3 file. Independently, the parent blob is 32886 bytes (sha256 f5fa2531…) and the head blob is 33128 bytes (sha256 3600b47d…).
- I was not given the worker's report, so I compared against the brief's description of it. Not re-run.

**7. The posture**
Posture (a): changes nothing. The commit is one test-file statement and a comment; nothing about what docs/09 covers.
Posture (b): changes nothing. No data-plane or consumer-admission code (ADR-019, ADR-020) is touched.
Posture (c): changes nothing. The added statement is a DOM click on an existing tab button; no new hook or page call into the app.

**FINDINGS**

E-1 (Evidence; outside this commit's two lines; not a defect of the commit; not words only)
- Where: the frontend build's generate:notice step, through renderer/bundle-viewer/portedNotices.mjs `portedPrebuildCheck` → `listTrackedFiles` / `checkPortedFiles` / `readHeaderWindow`.
- What: ADV-2026-12-04-14 item 5 lets the a6078876 frontend build, full vitest and debug build stand only if this read says none of the three reads e2e/reopen.mjs. That sentence cannot be given: the frontend build reads the file's first 16384 bytes. The vitest and the debug build do not read it.
- Mitigating, by evidence: the bytes read are byte-identical at both commits (sha256 above), the change starts at byte 25074, and the file list is unchanged.
- Whether the frontend build still stands is the advisor's call. It must reach the advisor before the series goes on with the a6078876 frontend build counted. No Old/New.

No Correctness, Architecture or Documentation findings on the two lines. The comment's three clauses each match the code (check 2).

**Files read**
- In D:/wt-data/fpanel/ref: the ADV-2026-12-04-14 ruling (whole); the form copy at 20fd05e7 (heading list, and Amendments 6 to 8 whole); the attempt-2 tester report (whole).
- In D:/wt-data/fpanel/work: w3-01-apply.mjs, w3-02-checks.txt, w3-03-msg.txt; listing of the folder.
- Outside the brief's READ list: D:/wt-data/fpanel/port/p-12-build.log, grep only, to confirm generate:notice ran.
- frontends/shell/e2e/reopen.mjs: the helpers through `stepRefused` and `main`'s step list.
- Grep reads of other e2e suites: command-bar.mjs, layout.mjs, console.mjs and selection.mjs (Layer-tab clicks); citationIntegrity.test.mjs (its walk).
- frontends/shell/src:
  - layout: StudioLayout.tsx (`recordLayoutAction`, `apply`, `available`, `runAction`, the inspector render), layoutState.ts (`initialLayoutState`, `layoutReducer`), regionParts.tsx (`TabList`), contributions.ts (grep);
  - App.tsx: the StudioLayout props and the `section.filter` and `inspector.style` slots;
  - filter/FilterPanel.tsx (render); console/ConsolePanel.tsx (disclosure handlers); diagnostics/errorHandlers.ts and ErrorBanner.tsx (grep); styles.css (grep); e2e-test-surface.ts and publish/PublishPanel.tsx (grep); bootstrap.tsx (grep).
- frontends/shell config and scripts: package.json scripts; vitest.config.ts; tsconfig.json; vite.config.ts; scripts/buildViewerFirst.mjs and scripts/generateNotice.mjs (grep and imports); src-tauri/build.rs; src-tauri/tauri.conf.json `build`; src-tauri/Cargo.toml (grep).
- renderer/bundle-viewer: portedNotices.mjs (`readHeaderWindow`, `isMarked`, `checkPortedFiles`, `listTrackedFiles`, `portedPrebuildCheck`, and its constants); package.json scripts; build.mjs and scripts/scan-dist.mjs (grep).
- Root Cargo.toml (grep).

**Commands run** (all prefixed `cd D:/wt/fpanel &&` or run from the ref and work folders as shown; exit codes as captured)
1. `git rev-parse HEAD HEAD^`, `git status --porcelain`, `mkdir -p` of rev and tmp, `ls`: exit 0.
2. `git diff a6078876 HEAD`, `--numstat`, `git log -1`, `sha256sum` and `stat` of the three ref files: exit 0.
3. Text reads of the ruling, the report and the form (`cat`, `sed`, `grep`): exit 0.
4. Many grep/sed reads of src, e2e, scripts and the bundle-viewer: exit 0, except where a grep found nothing (grep-rc 1 recorded for `grep -ln reopen e2e/*.test.mjs`).
5. `node v-01-e2e-refs.mjs` → v-02-e2e-refs.log: rc 0, 277 files, 0 hits.
6. A `sed` copy attempt → v-03-pattern-refs.mjs. The substitution did not apply, so it is the same scan as v-01; its run → v-04-control.log, rc 0, 0 hits. Void as a control.
7. A `node -e` attempt to write v-05: exit 3 ("OLD NOT FOUND"), no file written. The following run of the absent v-05 → v-06-control.log, rc 1 (module not found).
8. `node v-07-pattern-refs.mjs` (pattern `protocol/skp/tests/data|e2e-test-surface`) → v-08-control.log: rc 0, 18 hits. This is the positive control for step 5.
9. `node --check e2e/reopen.mjs` → v-09-node-check.log: rc 0.
10. `git show <rev>:frontends/shell/e2e/reopen.mjs | head -c 16384 | sha256sum` and `| head -n 12 | sha256sum` at both revs, plus the byte counts: exit 0.
11. `node v-10-blobs.mjs` → v-11-blobs.log: rc 0.
12. `git --git-dir=.git --work-tree=. ls-files -- frontends/shell/e2e/reopen.mjs`: rc 0, listed.
13. `git log -4` trailer read: exit 0.

Every file I wrote is in D:/wt-data/fpanel/rev: v-01 to v-04 and v-06 to v-11 (there is no v-05). Nothing in the checkout was changed. No npm, npx, cargo, tauri, app, e2e suite or port was used.

REPORT PATH: state/consults/gates/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-narrow-read-at-e36c127f-reviewer.md
