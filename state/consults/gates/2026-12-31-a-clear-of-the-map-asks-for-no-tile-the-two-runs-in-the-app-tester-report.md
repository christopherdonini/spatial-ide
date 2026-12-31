THE REFUSED APPLY, TWO RUNS IN THE APP at 764ee54a4: E3 as the form has it; recover suite 5 of 5 steps passed, exit 0.

**E3** (one run, exit 0, no VOID, no second run; the app came up on the first launch, so no warm-up). Form section 6 (b), each expectation:
- Refusal holds `engine.connections_exhausted`: yes. `.filter-refusal` text whole, as the suite read it:
  `engine.connections_exhaustedrefused: this dataset's stream connection capacity (4) is fully leased. The engine refuses rather than queueing; queueing would decide an admission policy that is reserved elsewherecapacity4classstream`
- Applied line: `Applied: id >= 0`. Field: `id >= 1`. Status line (recorded, not predicted): null, so no `.residency-status` element was read.
- Connections as the suite recorded them: four, each `{"toSuitePort":true,"events":[]}`. None opened, errored or closed by the time of the read. No fifth.
- `candidate-look-refused` lines, two, whole (stamps removed); neither holds `id >=`:
  `candidate-look-refused initial-untiled-look: engine.connections_exhausted {"class":"stream","capacity":"4"} filter=set area=none`
  `candidate-look-refused initial-untiled-look: engine.connections_exhausted {"class":"stream","capacity":"4"} filter=set area=none`
- The same log also has one `filter-recovery-failed` line with the same code. The Console rows show two refused `viewport_query`.
- Fifth press: the suite prints only "within 25000ms of the open: yes". From the picture's name (the open's second) and the first refused line's stamp, the press came no later than about 2.2 s after the open. This is my derivation, not a printed figure.
- Picture `D:/wt-data/ap-1231/run/e3/E3-filter-panel-1798698924.png`: the field reads `id >= 1`; under it Apply, Clear and Cancel; then "Applied: id >= 0" in italics; then a red-edged box with `engine.connections_exhausted` and the refusal sentence up to "reserved elsewhere". The box has a scrollbar, and the capacity and class rows are not in view.
- The window stayed: true. Page errors: 0.
- Log copy: `D:/wt-data/ap-1231/run/e3/session-1798698913.log`.
- What it does not show: the map of the found case (the form's own limit).

**Recover suite** (once, exit 0, `SPATIAL_E2E_DEADLINE_MS` at its default of 2400000). Summary as printed, with the A1 and A2 notes cut to their outcome fields:
- `RUN-1 PASS unsaved-ca64849484f5a95c4d4c7f19abb2385a: two steps recorded (filter.apply, style.set), the process tree killed`
- `RECOVER PASS offered "[P6 placeholder] filter-zoned.parquet, last change Dec 31, 2026, 7:37 AM"; the filter and fill colour came back; the next step's parent is the last kept id`
- `DISCARD PASS unsaved-ca64849484f5a95c4d4c7f19abb2385a is removed from the store`
- `A1 PASS` window 1366x768, Layers 260; `discard_recoverable rows ["ok"]; recover_session rows []; record folders 1`
- `A2 PASS` window 1366x768, Layers 200; `recover_session rows ["ok"]; discard_recoverable rows []; record folders 2`

Whole text: `D:/wt-data/ap-1231/run/logs/recover.log`. The suite also wrote its results JSON into the worktree's ignored `frontends/shell/e2e/out`. A pass shows the suite passes, not that the fault is gone.

**Conditions**
- Head 764ee54a48a48a724a3c22284f4ff169d602b920, tree clean before and after holds 2 and 3, and clean after all runs.
- Builds: `npm run build` ok; `cargo build --no-default-features --locked` ok; compiler line `CXX_x86_64-pc-windows-msvc = Some(clang-cl)` 367 times, never `None` (read from the build scripts' output files in my target folder).
- Exe file time: 06:29:38Z after hold 1. `tauri dev` rebuilt it in hold 2, giving 06:34:57Z, unchanged in hold 3.
- Hold 1: about 06:04:27Z to 06:30:23Z (times of its take and release logs). Release done.
- Hold 2: 06:31:18Z to 06:35:58Z. Floor above on C and D. E3 ran 06:31:43Z to 06:35:32Z.
  - Before 06:31:40Z: other heavy runs 0, queued 0, average load 100.0%.
  - After 06:35:54Z: 0, 0, 92.6%.
- Hold 3: 06:36:17Z to 06:40:20Z. Floor above on C and D. Suite ran 06:36:33Z to 06:39:56Z.
  - Before 06:36:32Z: 0, 0, 93.8%.
  - After 06:40:16Z: 0, 0, 91.9%.
- Load averages are over 10 one-second samples.
- After E3, after the suite, after hold 3's release and again ten seconds later (06:40:35Z): no app process, nothing listening on 9223 or 5180, no answer on the debugging port, 0 processes naming `tauri.e2e.conf`.
- Windows: E3's stayed. The recover suite prints no window line; its five steps passed. No closed-page or closed-browser answer appears in the lines read.
- `e2e/out/app.log`: 0 bytes before and after each run, so it holds no app output and I say nothing about panic lines.

**Not done or not seen**
- Hold 1's status lines and floor lines went only to the background task's output, which the order puts off limits, so I did not open it. Its script ended 0, which means the first floor check passed; the second floor reading and both status lines are not seen. Holds 2 and 3 wrote theirs into my folder.
- The suite's app processes are stopped by the suites themselves; no exit code of the app is printed.
- No time or speed figure is claimed, and no docs/08 metric was measured.

**Harness, four classes:** interface, the app's own fields and buttons, plus the `openPath` e2e hook and E3's page-side socket replacement (no product hook); claims rest on the logs under `D:/wt-data/ap-1231/run/logs` and the E3 folder, and no results table exists for these assertion runs; I wrote no results file, so no operator-facing line; both runs reached their assertions (E3's verdict line, five recover steps).

**Model:** claude-sonnet-5-6; no override known to me; no context handoff. Scripts are in `D:/wt-data/ap-1231/run`. No file of the project was changed.

REPORT PATH: state/consults/gates/2026-12-31-a-clear-of-the-map-asks-for-no-tile-the-two-runs-in-the-app-tester-report.md

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
