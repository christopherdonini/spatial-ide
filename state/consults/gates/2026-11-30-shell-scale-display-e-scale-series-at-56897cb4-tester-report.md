Read: the checkout D:/wt/scale at 56897cb477be31fed65a898a38dde8a3b3936de1 (branch cut/shell-scale-display), with its target D:/wt-targets/scale and its logs in D:/wt-data/scale/es-1130, read only. This is the custodian's filing note, 2026-11-30: the scale piece's E-SCALE series at port 5180, three runs: the layout suite at the head; M6 at the head; E-SCALE's red at the P0 commit 1 f9604f29505105b36b563ae435456cf035b36e04. The form's Amendment 11 item 3 gives E-SCALE's red and M6 to the tester at the port, and its Amendment 18 item 5 puts the run parts after it. The series took the port in text-id's place (`state/directives/2026-11-27-advisor-ruling-adv-2026-11-27-11-text-id-takes-the-routes-head-after-its-read-part-corrections-its-gates-in-two-parts-class-8-the-port-order.md`, item 4). It takes no gate-log row: the two run parts read it. The run is from the facts script only (ADV-2026-11-26-02).

- **The run,** dispatched at 2026-11-30T10:57:47Z and received at 2026-11-30T11:47:13Z: 2026-11-30T10:57:30.044Z to 2026-11-30T11:38:10.914Z, on claude-sonnet-5-5 only. Main-checkout calls: 61 with the shell's starting folder, and 6 naming the fixtures folder; the brief allows listing that folder and taking the sha256 of its files, and the report's step 10 diff of those sha256 is empty.
- **The hand-back** is below byte for byte, with the harness indent removed; nothing is masked by the custodian. 10909 bytes, sha256 54550bfe0d9ecf20493081e4e75ead6f6729db5c9b695fc0e815f184959fae53.

---

SCALE SERIES: run 1 GREEN; run 2 (M6) fails at E-SCALE Z2; run 3 (P0 f9604f29) fails at E-SCALE Z1; devicePixelRatio 1

Model observed: Sonnet 5.5 (claude-sonnet-5-5), no override, no context handoff. All files are in D:/wt-data/scale/es-1130 (written es-NN-*).

**Result against expectation**
- Run 1, head 56897cb4: expected every step PASS. Result: all 13 steps PASS (OPEN through FIXTURES, E-SCALE included), rc 0. This run came after one warm-up and one warm start.
- Run 2, M6 at head: expected a fail at E-SCALE Z2. Result: E-SCALE FAIL, `E-SCALE Z2: .status-scale reads "100 m (CRS)" within 30000ms, expected "500 m (CRS)"`, rc 1. It is the step the form expects.
- Run 3, P0 commit 1 f9604f29: expected a fail at E-SCALE's first bar or statement assertion, with the commit id recorded. Result: E-SCALE FAIL at Z1, `E-SCALE Z1: .status-scale reads null within 30000ms, expected "[P6 placeholder] 100 m (CRS)"`, rc 1. Z1 is E-SCALE's first assertion. The commit id is not in the log line or in layout-results-*.json (grep for f9604f29 found nothing). The run's commit is the one I checked out, verified below.
- Run 3's step-line difference from run 1: on the 100k dataset FILL read 3877 rows against 3072 at the head, and its figures otherwise match.

**Before state (es-01-before.txt)**
- HEAD 56897cb477be31fed65a898a38dde8a3b3936de1, branch cut/shell-scale-display, porcelain empty.
- df: C: 42638 MB free, D: 41382 MB free.
- No spatial-ide-shell.exe, and nothing listening on 5180 or 9223.
- Newest session logs: session-1796034534.log, session-1796034312.log, session-1796034082.log.
- Fixtures: sizes and sha256 recorded in es-01-before.txt and es-03-fixtures-before.txt. The two compat-corpus files are ogr2ogr-epsg4326-default.parquet 79dabf9d… and MANIFEST.json 4b1fbca6….
- 76 `spatial-` temp folders, listed in es-02-temp-before.txt.

**Builds**
- renderer/bundle-viewer `npm run build`: rc 0 (es-04). viewer-asset-hashes.json exists.
- frontends/shell `npm run build`: rc 0 (es-05). src/generated/NOTICE.txt exists.

**Warm-up before run 1**
- The first attempt (es-06-run1-head.log, hold -Minutes 45) ended at the attach wait before any step line: `layout: could not attach to or launch the app: attachOrLaunch: http://127.0.0.1:9223/json/version never came up within 300000ms -- see e2e/out/app.log`, rc 1. That was a warm-up.
- Its app.log was 0 bytes and there was no app.err.log. Nothing was left running. The copies are es-07.
- D: free fell from 41382 to 38501 MB during it and later read 46370 MB.

**Warm start (es-08-warm.ps1)**
- Script: 4372 bytes, sha256 77f246b3a84345c43a1230630600f5519edc40ee5f8f2cbd39227093057507be, parse check 0 errors.
- The overlay e2e/out/tauri.e2e.conf.json was present before the start.
- Its log es-09-warm.log (1344 bytes, sha256 06bdece4…), timestamps UTC. It first shows the start, cmd pid 54364 and the wait lines. These three lines are verbatim, and the "waiting" lines are omitted:
  - `2026-11-30T11:17:18.851Z window found after 697.3 s, pid 9592`
  - `2026-11-30T11:17:28.893Z WindowPattern.Close sent`
  - `2026-11-30T11:17:30.475Z cmd.exe exited, code`
- It then logs `leftover spatial-ide-shell: 0; listeners on 5180/9223: 0; wt\scale processes: 0` and ends `WARM PASS`.
- The start line names LOCALAPPDATA as a new empty folder under es-1130, which I have not masked.
- The Tauri session log still went to the real app log folder, as session-1796037439.log (3 lines, no warn or error).

**Run 1 (es-13-run1-head.log; the warm-up was es-06)**
- Hold and release lines: I do not have them. They went to the background task's output file, which the brief says not to read.
- rc 0. Step lines verbatim:
  - `[OPEN] PASS (513ms): admitted; .working-canvas node stored for the identity checks`
  - `[E-KEYS] PASS (1608ms): … map sizes 934x712 668x712 1014x712 668x712 668x506 668x712`
  - `[E-FIELD] PASS (560ms)`
  - `[E-LANDMARKS] PASS (557ms)`
  - `[E-FOCUS] PASS (608ms)`
  - `[E-FIT] PASS (1464ms): native inner 1280x800: map 668x506 …; 1366x768 inner 1366x768: map 754x474 …`
  - `[E-FLOOR] PASS (1982ms): … (attention strip 128px, status bar 48px): map 480x320`
  - `[RESIZEQ] PASS (17044ms): … 72 new viewport_query lines within 3000ms (base: 0), reopening gave 0; predicted new cells 96 …`
  - `[E-REOPEN] PASS (199ms)`
  - `[FILL] PASS (17036ms): … zoom -4.169346624228335 -> -3.2394433553937008; qualifying cells 2 before the toggle … and 2 after …; closing the Inspector issued 5 streams carrying 3072 rows …`
  - `[BURST] PASS (10021ms): RECORDED, NOT ASSERTED: 24 moves of 4px; 0 viewport_query lines …`
  - `[E-SCALE] PASS (4417ms): Z1 100 m 100.00px; Z2 500 m 62.50px; Z3 20 m 113.13px; Z4 100,000 m 97.66px; Z5 0.1 m 102.39px; Z6 SHELL-SCALE-DISPLAY S-4; Z1 100 m 100.00px; W zoom 0.930 50 m (CRS) 95.25px (Z1 was 100 m (CRS)); D SHELL-SCALE-DISPLAY S-3, no bar; devicePixelRatio 1`
  - FIXTURES PASS: filter-zoned.parquet 92ed800c…6e46 -> 92ed800c…6e46, and 100k-happy-path.parquet fd0c74ab…fb49 -> fd0c74ab…fb49.
- The E-SCALE line's devicePixelRatio value is 1.
- D: free was 39574 MB mid-run and 46371 MB after. C: stayed at 42.5 to 42.6 GB.
- After the run the suite had left its app running. About 4 minutes after exit I stopped these by taskkill /T /F, and the log is es-16:
  - cmd 63104 (`npx tauri dev --config D:\wt\scale\frontends\shell\e2e\out\tauri.e2e.conf.json`) with its tree
  - cmd 80412 (`vite`) with its tree
  - spatial-ide-shell.exe 76104 (`D:/wt-targets/scale\debug\spatial-ide-shell.exe`)
  - The trees also took pids 24692, 48008, 50456, 57016, 72884 and the node and esbuild processes.
- Afterwards no shell exe and no listener remained on 5180 or 9223.
- Run 1's app.log was 0 bytes, with no app.err.log. Run 1's session log is session-1796037654.log, 702 lines, no ` warn ` or ` error ` lines.

**Run 2, M6 (es-19-run2-m6.log; no warm-up)**
- Hold and release lines: not available, as above.
- rc 1.
- Steps OPEN through BURST are PASS with the same figures as run 1 except the millisecond timings. FILL again reads 3072 rows. The E-SCALE line is the FAIL quoted above (31765ms). The suite prints no E-SCALE sub-lines.
- FIXTURES PASS, sha256 unchanged.
- Before the run, App.tsx sha256 was c8a9db319a8f6d3a24c8c2d30991c2713a868b175cf00800b56f5d8455857874 (es-17).
- The diff (es-18-m6.diff), whole:
```
diff --git a/frontends/shell/src/App.tsx b/frontends/shell/src/App.tsx
index fdcff022..f1b75d45 100644
--- a/frontends/shell/src/App.tsx
+++ b/frontends/shell/src/App.tsx
@@ -1007,7 +1007,7 @@ export default function App() {
   const lastViewportBboxRef = useRef<Bbox | null>(null);
   const canvasRef = useRef<WorkingCanvasHandle>(null);
   /** The zoom the canvas holds, for the status bar's scale item (`layout/regionParts.tsx`); `null` before the canvas's first camera write. */
-  const readZoom = useCallback(() => canvasRef.current?.currentView?.()?.zoom ?? null, []);
+  const readZoom = useCallback(() => 0, []);
   /** Milestone 4 PR C (section 2.4): the table's first scope for this open (`table/tableSource.ts`), one per admitted dataset; the ref is for the export handler, which cancels its stream. */
   const [tableSource, setTableSource] = useState<TableSource | null>(null);
   const tableSourceRef = useRef<TableSource | null>(null);
```
- `git diff --stat` before the run: 1 file changed, 1 insertion, 1 deletion.
- After the revert the sha256 was c8a9db31…7874 (es-22), equal to the one before, and the porcelain was empty.
- The app was left running. About 3 minutes after exit I stopped these, and the log is es-25:
  - cmd 77268 tree
  - vite node 33732 tree
  - spatial-ide-shell 25784 tree
- Afterwards nothing was left.
- Its session log is session-1796037967.log, 583 lines, no warn or error lines.
- app.log was 0 bytes. The run wrote layout-results-1796038054381.json, copied as es-20.

**Run 3, P0 f9604f29 (es-26-run3-p0.log; no warm-up)**
- Hold and release lines: not available, as above.
- HEAD before the checkout was 56897cb4 on cut/shell-scale-display. After `git checkout --detach f9604f29…` HEAD was f9604f29505105b36b563ae435456cf035b36e04, with an empty porcelain.
- The diff against the head holds no .rs file (10 files changed, 37 insertions, 87 deletions), so no cargo build was needed.
- rc 1. OPEN through BURST are PASS. FILL shows 3877 rows. The E-SCALE FAIL is the line quoted above (32611ms).
- FIXTURES PASS, sha256 unchanged.
- After the run I stopped these (es-30): cmd 44668 tree, vite node 11408 tree and spatial-ide-shell 79476.
- Back on the branch: HEAD 56897cb477be31fed65a898a38dde8a3b3936de1, branch cut/shell-scale-display, porcelain empty.
- Its session log is session-1796038287.log, 622 lines, no warn or error lines.
- app.log was 0 bytes. The run wrote layout-results-1796038374587.json, copied as es-27.

**App logs for the failed runs (runs 2 and 3)**
- app.log was 0 bytes in every run, so it has no last 40 lines.
- No app.err.log exists in e2e/out. The folder holds only app.log, tauri.e2e.conf.json and the three layout-results-*.json files.

**Pauses.** The PAUSE file did not exist at any check, so there were none, and I wrote no ACK.

**Disk**
- C: stayed at 42.5 to 42.6 GB free throughout.
- D: free was 41382 MB before the builds and 38501 MB after the warm-up attempt. It read 34352 MB after the warm start, 39574 MB mid run 1, and 46370 to 46371 MB after runs 1 to 3 and at the end.
- I read df at the points above, not before every command.

**Step 10**
- The fixtures' before and after lists are identical (es-03 against es-32, diff empty).
- HEAD 56897cb477be31fed65a898a38dde8a3b3936de1, branch cut/shell-scale-display, porcelain empty.
- The temp folder has 76 `spatial-` folders before and after, and none are new. Only the mtime of `spatial-ide-flush-refused` changed, from 07:55 to 12:21. I did not make that change and did not touch the folder.

**Departures and notes**
1. The brief's hold wrappers ran in the background. For waiting I ran short foreground `until grep …` loops on my own logs, and for the 3-minute rule an `until [ date ]` wait. They started no process and were bounded by the tool timeout. The brief's no-watcher rule could be read against them.
2. My first leftover search used a PowerShell regex whose quoting broke in Git Bash. Its listing was far too broad, though it only listed. It showed unrelated processes, which I did not touch. I then used the script es-23-leftovers.ps1.
3. Run 1's `taskkill /T` also took unlisted child pids of the tauri tree, which are my suite's own. My first taskkill used `/T`, which Git Bash mangled, and it did nothing. I re-ran it with `//T //F //PID`.
4. The spatial-ide-shell.exe command line reads `D:/wt-targets/scale\debug\…`, which does not literally contain `wt\scale` or `wt/scale`. I stopped it anyway as the suite's own app, since it descended from my launch.
5. No stop condition fired.
