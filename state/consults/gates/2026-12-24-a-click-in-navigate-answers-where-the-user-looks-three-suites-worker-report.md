THE CLICK'S ANSWER, THREE SUITES AT 235b8ce85: selection exit 0, 18 of 18 steps; layout exit 0, 13 of 13 steps; command-bar exit 0, 15 of 15 steps; E-STATUS-HEIGHT green; E-FOCUS green; E-SCALE green; tree clean yes; floors held yes

## Before
- HEAD of D:/wt/click-build-1223 was 235b8ce857d95c5789af21638542698eda1365b3 and the status was empty. Both held again after the last run.
- `test -f` found all seven fixtures:
  - manual-walkthrough: 100k-happy-path.parquet, filter-zoned.parquet, multipolygon-f1.parquet, point-p1.parquet, line-l1.parquet.
  - compat-corpus: MANIFEST.json and gdal/ogr2ogr-epsg4326-default.parquet.
- Head comments and README entries read:
  - Commands: `npm run e2e:selection`, `npm run e2e:layout`, `npm run e2e:command-bar`.
  - No suite takes an input from the environment. Only selection's optional `SELECTION_EXPORT_TODAY=1` exists, and it was not set. Its EXPORT-TODAY step is skipped by design.
  - The README says to run the next suite on a fresh launch, since the layout is session state. Each run started its own fresh app (a fresh store under D:/wt-data/click-build-1223/tmp), and I ended that tree after each run.
- The suites write only under the worktree's gitignored `e2e/out` and `target/e2e-selection-out`, and under my D: tmp. The suites and the app only read files in `C:/dev/spatial-ide/target/fixtures`. I ran nothing and wrote nothing in `C:/dev/spatial-ide`. No suite file was edited.

## The runs
Each ran once, in its own shared hold, by `w-50-suite.sh`: appfree first, then the suite with `timeout 3600`, then the cleanup of this checkout's own app tree. Each log ends with `rc=<exit code>`.

| Suite | Command | Exit | Log in `D:/wt-data/click-build-1223/w/` | Bytes | sha256 |
|---|---|---|---|---|---|
| selection | `npm run e2e:selection` | 0 | w-51-selection.log | 15284 | 27fc83393de14776072f897934b736f6723e483402aab19d0885e4c3a3267886 |
| layout | `npm run e2e:layout` | 0 | w-52-layout.log | 5738 | c44cd647d9127180d0716635976823e37a0d82208e5dcda9b81a3508a822a63b |
| command-bar | `npm run e2e:command-bar` | 0 | w-53-command-bar.log | 6786 | 9fbfc114be2668bbc0ead7b87c993fe3ca577e892574da284faa693a1c803a0d |

No run met the attach wait, so there was no warm-up and no second start. No log is near 50 MB.

### Selection summary line (verbatim from the log)
`[selection] 18 PASS, 0 FAIL: E-SCENE=PASS E-CLICK=PASS E-CLICK-FAST=PASS E-SELECT=PASS E-NODRAG=PASS E-ZOOMSEL=PASS E-SEL-PAN=PASS E-SEL-FILTER=PASS E-REFUSED=PASS E-GEN=PASS E-KINDS=PASS E-EXPORT=PASS E-SCOPE=PASS E-ASK=PASS E-ASK-STATEMENT=PASS E-ASK-TWO=PASS E-STATUS-HEIGHT=PASS E-DBLCLICK=PAS...` (the log line continues; the last name is E-DBLCLICK).

Steps, all PASS:
- E-SCENE: camera at zoom-in notch 1; features 836, 333.
- E-CLICK: Navigate click inspected id 836, equal to the oracle; selection 0.
- E-CLICK-FAST: a click at 333 inspected 333. The hover readout had moved off 836, so the stale read was not reproduced.
- E-SELECT: Selected 1; alpha-255 pixels 129 to 206.
- E-NODRAG: the drag kept Selected 1; 1 pan moved the box.
- E-ZOOMSEL: outside 1 to 0; alpha-255 pixels 129 to 3968.
- E-SEL-PAN: Selected 1 after the pan away and after the pan back.
- E-SEL-FILTER: Selected 6; hidden 4 under the filter and 0 after Clear.
- E-REFUSED: the named state is shown, Selected 6 to 6.
- E-GEN: reopen dropped 6; the source change dropped 1.
- E-KINDS: multipolygon, point and line each pass.
- E-EXPORT: row scope "the whole file — every row the dataset contains" and 2000 rows with a selection and without.
- E-SCOPE: export refused after the filter changed; no bundle directory and no staging debris.
- E-ASK, E-ASK-STATEMENT and E-ASK-TWO: pass. Their bundles were written under `D:\wt\click-build-1223\target\e2e-selection-out\...`.
- E-STATUS-HEIGHT: the canvas stayed 388 x 712 (A, B, C) and the bar 48 px. Recorded, not asserted: in B the bar's scrollHeight is 61 against its clientHeight 47, and the residency item is present.
- E-DBLCLICK: a double-click zoomed and a single click inspected id 836.
- EXPORT-TODAY printed its by-design SKIP line.

### Layout steps, all PASS (13 rows of the log's Summary)
- OPEN.
- E-KEYS.
- E-FIELD.
- E-LANDMARKS.
- E-FOCUS: the Tab walk visited top > layers > map > inspector > activity.
- E-FIT: native inner 1280x800, map 668x506; 1366x768 inner, map 754x474 (both recorded).
- E-FLOOR: at 1024x640 with Activity open and both bars filled past their caps (attention strip 128px, status bar 48px), map 480x320.
- RESIZEQ.
- E-REOPEN.
- FILL.
- BURST: recorded, not asserted.
- E-SCALE: Z1 100 m 100.00px; Z2 500 m 62.50px; Z3 20 m 113.13px; Z4 100,000 m 97.66px; Z5 0.1 m 102.39px; Z6 S-4; W zoom 0.930 50 m (CRS) 95.25px; D S-3, no bar; devicePixelRatio 1.
- FIXTURES: the sha256 of filter-zoned.parquet (92ed800c...) and of 100k-happy-path.parquet (fd0c74ab...) were the same before and after.

### Command-bar steps, all PASS (15 rows of the Summary)
OPEN, E-CTRLK, E-SEARCH, E-HELP (all 16 registry entries), E-BARFOCUS, E-REVEAL, E-SLASH, E-FIELD, E-AND, E-REFUSE, E-TOOLONG, E-ADV, E-PANEL, E-SEL, and FIXTURES (filter-zoned.parquet sha256 92ed800c... unchanged).

### Console entries
No console entry lines appear in any of the three logs (`grep -c console` gave 0 in each). The only extra output was Node's DEP0190 deprecation warning and `[hover-barrier]` lines.

### Red steps
None, so there is no message and no diff cause to report.

## Hold lines, floors, app checks
- Holds: m-14-hold.txt (selection), m-15-hold.txt (layout), m-16-hold.txt (command-bar), all in `D:/wt-data/click-build-1223/w/`. Each shows the `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF` line, then `/c above floor` and `/d above floor`, the script's `rc=0`, `/c above floor` and `/d above floor` again, and `MACHINE_RELEASED project=SpatialIDE ... affinity=FFFF (cores 0-15)`.
- `appfree.sh` printed `app free after 0 s`, rc 0, before each run. No hold gave exit 94 to 99.
- A last floor check printed `/c above floor` and `/d above floor`.
- Before each run, tasklist showed no spatial-ide-shell.exe and no rows on 9223 or 5180.
- New app session logs (names only, nothing opened, copied or removed): selection `session-1798083121.log`, layout `session-1798084658.log`, command-bar `session-1798084946.log`. The names-before and names-after lists are `logs-<tag>-before.txt` and `logs-<tag>-after.txt` in `w`.
- The audit log stayed `D:/wt-data/click-build-1223/audit/publish.jsonl`. No output named it.

## Processes ended
By `w-26-killapp.ps1`, which ends only the root of this checkout's own `npx tauri dev` launch with its tree:
- selection: root pid 30456.
- layout: root pid 66788.
- command-bar: root pid 71728.

After each run the app was still up on 9223 and 5180, as the suites say. After each cleanup, tasklist showed no spatial-ide-shell.exe and no rows on 9223 or 5180. A last listing of processes holding `click-build-1223` showed none apart from bash.

## Departures
- None new.
- Earlier departures stand in the first report.
- Per your correction, I read the fixtures under `C:/dev/spatial-ide/target/fixtures`, and the suites and the app did too. I opened no other folder there.
- I committed and published nothing. HEAD is still 235b8ce857d95c5789af21638542698eda1365b3 and the status is empty.
- No suite ran a second time.

REPORT PATH: state/consults/gates/2026-12-24-a-click-in-navigate-answers-where-the-user-looks-three-suites-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed whole as it arrived (7484 bytes, sha256 032dcefa568a0c69327f94830bdf48a0704d6cc3385075d99ff5c4af0628e185). The worker's first report says these suites were not run, because the custodian's brief closed the folder their fixtures lie in; the custodian corrected that line and resumed the worker (ADV-2026-12-18-19 item 4). Checked by the custodian: the exit code and sha256 of each of the three logs, the head and the empty status.
