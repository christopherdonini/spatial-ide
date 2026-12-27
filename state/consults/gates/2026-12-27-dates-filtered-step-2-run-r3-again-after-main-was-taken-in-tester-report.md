DATES FILTERED, STEP 2, RUN R3 AGAIN at 90238bb03: steps 6 of 6 as predicted; every text and every row as in the first run yes; the dropped condition ignored without a message yes; the window stayed to the end yes; warm-ups 0; tree held yes; processes stopped yes; floors held yes

Model observed: Claude Sonnet 5.6 (claude-sonnet-5-6). No override known to me. No context handoff. Head: 90238bb03fc025412d512ab7766905e6c13ac8e3.

## Steps

Messages are the page's own text. "Count" is `aria-rowcount - 1` of the Table's grid. The grid was scrolled through, and the rows read equal that count.

| Step | Typed | Message, whole (verbatim) or none | Ids in the Table | Count | As predicted | Same as first run |
|---|---|---|---|---|---|---|
| a | `d >= DATE '2024-03-15' AND zone = 'a'` | none | 9, 11, 13, 15 | 4 | yes | yes |
| b | `d >= DATE '2024-3-15'` | `refused: a date is written like DATE '2024-03-15': four digits, two and two, a day that exists, years 0001 to 9999` | 9, 11, 13, 15 | 4 | yes | yes |
| c | `d >= '2024-03-15'` | ``refused: `>=` over DATE and VARCHAR literal: plain text beside a date; write the date as in DATE '2024-03-15' (docs/01 principle 8)`` | 9, 11, 13, 15 | 4 | yes | yes |
| d | `year(d) = 2024` | ``refused: a function call (`year`) is not on the admitted construct list — the no-subquery, no-function-call rules are a docs/09 security boundary, not taste`` | 9, 11, 13, 15 | 4 | yes | yes |
| e | `d >= date('2024-03-15') FILTER (WHERE zone = 'a')` | none | 9, 10, 11, 12, 13, 14, 15 | 7 | yes | yes |
| f | (Clear button) | none | 1 to 16 | 16 | yes | yes |

**Refusal blocks, other values (verbatim).**
- b: code `skp.filter_construct_not_admitted`; `construct` = `a date that is not written like DATE '2024-03-15' (four digits, two and two, a day that exists, years 0001 to 9999)`
- c: code `skp.filter_type_not_admitted`; `construct` = `>=`, `operand_types` = `DATE; VARCHAR literal`, `reason` = `text_with_non_text`
- d: code `skp.filter_construct_not_admitted`; `construct` = ``a function call (`year`)``

**The mark on the card, whole** (steps a to e): `[P6 placeholder] Expression, used on its own`. In f there was no card.

**Applied line.** Steps a to d: `Applied: d >= DATE '2024-03-15' AND zone = 'a'`. Step e: `Applied: d >= date('2024-03-15') FILTER (WHERE zone = 'a')`. Step f: none.

**No message in a, e and f.** No filter refusal, no card foot line, no element with role alert. The status texts in e hold no word on the dropped part.

**Table line.** a to d: `[P6 placeholder] Showing all 4 features that pass the filter.` e: the same with 7. f: `[P6 placeholder] Showing all 16 features.`

**Status bar.** `Showing all features in view. N features loaded, including any outside the view.` with N = 4 (a to d), 7 (e), 16 (f), then `[P6 placeholder] source watch: watching`, then the scale bar `1,000 m (CRS)` (a to e) or `5,000 m (CRS)` (f).

**Dates.** No `d` cell differed from the driver's prediction in any step (`wrongDays` empty in all six). No stored day showed as a wrong date.

**Window.** After every step the page was open, the debugging port answered and one `spatial-ide-shell.exe` was listed.

## Comparison with the first run

Made by D:/wt-data/dates2-r3-1226/t/t-18-compare.mjs over t-06-run1-result.json and t-16-run2-result.json; its output is t-18-compare.txt.
- 356 values compared, **0 differ**. These include every row of every step.
- Set apart: the `tasklist` rows, which hold the process id (35680 first, 14428 now) and a memory column. Only their image names and row count were compared, and they match.

## Driver, file, pictures

All in D:/wt-data/dates2-r3-1226/t unless a full path is given.
- **Driver, unchanged:** t-05-driver.mjs, 10865 bytes, sha256 `c8611a9b49a982204a61e9d24fda3265a812d8d07acb2031a1008e6b85fcc32a`.
- **File:** D:/wt/dates2-build-1224/target/fixtures/manual-walkthrough/date-column.parquet, 6911 bytes, sha256 `8cfdbf456e1b8dcf5bf1bdf9a3d157a9c3240c6106cfad1b5a648da95c543b0e`, written by this run's generator. The same as the first run, before and after the app run.
- **Pictures:** t-16-run2-open.png, t-16-run2-step-a.png, t-16-run2-step-b.png, t-16-run2-step-e.png. I did not open them.
- **Logs:** t-16-run2-driver.log, t-16-run2-result.json, t-16-run2-out-app.log (0 bytes), t-16-run2-out-tauri.e2e.conf.json.

## What surprised me

- The app's `app.log` is 0 bytes, as in the first run. So there is no app stderr for this run. I did not look for why.
- The page's console held one error, `Failed to load resource: the server responded with a status of 404 (Not Found)`, as the first report also records. No cause looked for.
- The app's log folder held 2537 files at the first run's end and 2543 before this run. Those six are not from this run; I opened none.

## What the runs do not show

- The `CAST(... AS DATE)` and `::DATE` spellings, operators other than `>=`, and `IN` and `BETWEEN`.
- The file was opened through the e2e hook `openPath`, not the native file dialog.
- One start per run, on Windows and WebView2 only.
- No speed, picking, cancellation or memory figure, so the docs/08 metrics are not covered.
- Nothing about the two map changes taken in from main (pull requests 500 and 502) beyond these six steps. No map content was asserted, and no Cancel was pressed.
- The engine's scan and plan were not inspected.

## Harness failure classes

1. **Interface:** filters were typed by keyboard into the Filter field and applied by its buttons, and all values are page text. The open is the exception, by the `openPath` hook.
2. **Claims point to files:** the step values are in t-16-run2-driver.log and t-16-run2-result.json; the comparison is in t-18-compare.txt.
3. **Commit:** run at 90238bb03fc025412d512ab7766905e6c13ac8e3. I wrote no results-file line.
4. **Assertions reached:** all six steps printed their checks, and all were true.

## Builds and runs

| What | Log | Exit |
|---|---|---|
| `npm ci` | not run, both node_modules folders existed | - |
| `npm run build` | t-12-npm-build.log | 0 |
| generator (no feature flag) | t-13-generator.log, 1 passed | 0 |
| `cargo build` of the shell; shows `Compiling spatial-ide-shell v0.1.0 (D:\wt\dates2-build-1224\frontends\shell\src-tauri)` | t-14-cargo-build.log | 0 |
| driver run | t-16-run2-driver.log | 0 |

## Hold lines

Four shared holds, m-11-hold.txt to m-14-hold.txt (build, generator, cargo build, app run). Each holds a `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF` line, `/c above floor` and `/d above floor` at the start and again before the release, and `MACHINE_RELEASED project=SpatialIDE`. m-14 also holds `app free after 0 s`.

## Opening and closing checks

| Check | Opening (t-11-before.txt) | Closing (t-19-after.txt) |
|---|---|---|
| HEAD | 90238bb03fc025412d512ab7766905e6c13ac8e3 | the same |
| porcelain | empty | empty |
| floors | held | held |
| `spatial-ide-shell.exe` | none | none |
| LISTENING on 5180 or 9223 | none | none |
| app log folder | 2543, newest `session-1798319394.log` | 2544, newest `session-1798327998.log` |
| driver and file hashes | as above | the same |

**Processes stopped:** none by `taskkill`. The driver ended its own app through the launch's `stop()`. The command-line search afterwards (t-15-procs.ps1, output t-17-procs.txt) printed `no process of mine found`.

## Choices where the brief left one

- "Status line" is reported as both the Table's line and the status bar.
- The app's store was the fresh one the launch chose, under my tmp folder.
- The comparison reduces `tasklist` rows to image name and row count.
- The before and after checks are one script, t-11-state.sh.
- I also ran the floor script before the release of the build holds and the app hold.

Departures from the brief: none.

REPORT PATH: state/consults/gates/2026-12-27-dates-filtered-step-2-run-r3-again-after-main-was-taken-in-tester-report.md

No call was refused.

---

**Filed by the custodian as the tester gave it.**
