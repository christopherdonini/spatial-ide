THE TIMES BETWEEN TWO DRAWINGS at 68bc50e94 on f14569999: tests red before 4 of 4, green after 4 of 4; mutations red as named 4 of 4; short run on S ended, counts equal, on P ended, counts equal; clocks comparable yes; lines 122 of 150, files 3 of 3.

**Clocks:** all are `performance.now()` in the same page. Drawing stamps come from `recordResidencyRenderTick` (residencyInstrument.ts), trace-line times from the script's `console.debug` wrapper, span t0/t1 from `end()` in watchdog.ts.

**Red before** (stubs return empty lists; each fails at its own assertion): the view-line, batch-line and later-end tests got [] against the expected kinds; the shares test got '0.000000000' against '1.000000000'.

**Mutations** (gapKinds.mjs, each reverted, `git diff --stat` empty after each):
1. Move line: `events.includes("view-state") && ` removed. "view line alone is a move" fails, actual [ 'move', 'move' ], expected [ 'move', 'silent' ]. The later-end test also fails (its silent gap became move).
2. The `arrival` line moved below the `move` line. "batch line is an arrival" fails, actual [ 'move' ], expected [ 'arrival' ].
3. `l.at <= end` to `l.at < end`. "later end" fails, actual [ 'silent', 'silent' ], expected [ 'arrival', 'silent' ].
4. `gaps.reduce(` to `gaps.filter((g) => g.kind !== "silent").reduce(` in the total. "shares add up" fails, actual '2.500000000', expected '1.000000000'.

**Checks:** `node --test` on the new file: 4 pass, 0 fail (no existing e2e test imports what I touched). Typecheck exit 0. verify-test-claims PASS. verify-quotes on the three files PASS, 0 quotes checked.

**Build:** `npm run build:measure` exit 0; no DuckDB compile in the log. Exe sha256 656138821d6b14babcef836893522ce214ccfff4d6d4eb5020cb06506f985da7. Checked again before step 7, with HEAD, the empty porcelain and both files' sha256.

**Short runs** (once each, 2026-12-30; no figure of them is a result). Both cells ended, exit 0; the window stayed; no app was left open.

| | S | P |
|---|---|---|
| frames printed (two counted trials) | 211 | 201 |
| fit | 52 | 0 |
| arrival | 46 | 77 |
| move | 100 | 43 |
| other | 13 | 81 |
| silent | 0 | 0 |
| sum of kinds | 211, equal | 201, equal |

The covered lines carry the same counts per kind. On P, `fit` is 0 because each `fit` and `zoom-to-layer` step held one drawing, so no gap. The layer-count line printed; no stamp-ceiling line (no step hit it).

**q4-gaps.json** (in short/S and short/P): top `steps`; each step `trial, id, kind, drawings, truncated, lines, spans`; each line `event, data, at`; each span `t0, t1`. Spans are present. A text check found no backslash, drive letter, "parquet" or "sample" key.

**App output** (e2e/out/measure-app.log, appended across launches): in run P's launch, one panic, "Failed to fetch Arrow record batch: INTERRUPT Error: Interrupted!" (count 1, no stop). None in run S's launch; no other panic in either.

**Departures and readings of the form, please check:**
- The `move` predicate reads "no other line" as none of the kind `other`, so it lets arrival events through; `arrival` is asked first, so behaviour matches the table. Written as "view-state lines only", mutation 2 would leave its test green.
- `[stall-obs]` lines are not trace lines: they never decide a kind.
- Covered figures: count is every gap of the kind, zero parts included; share is of the summed time of all gaps.
- Figures and JSON cover counted trials only. The layer maximum uses every `layers` line since each open, warm-up included.
- The position `sample` is dropped from kept lines (rows of the file).
- The opening line is the form's words alone, without the old "Q4: " prefix.
- "NOT EQUAL" would be printed without changing the exit code.
- Commits also carry the Claude-Session trailer.

**Numstat:** gapKinds.mjs 43/0, gapKinds.test.mjs 31/0, unplaced-rows-timing.mjs 40/8.

**Holds** (2026-12-30): build, begun no later than 16:04:22Z (build log created), ended after 16:10:07Z (log's last write); its exact lines went only to the background task's output, which I did not read. Runs, 16:36:47Z to 16:45:32Z (logs/hold-runs.txt): floor exit 0 before and after, appfree exit 0 before and after each run, release exit 0.

**State:** commits 6b4a6e579 (red tests) and 68bc50e94, not published; `git status --porcelain` empty; nothing of mine is running. The script copied each run's session log into short/S and short/P; I did not open them.

**Self-check:** the interfaces used were read at this base; completion claims are those above; the new printed lines describe the code at this commit; all four tests reach their assertions. Model observed: Sonnet 5.6, no override; no context handoff.

**Not done:** no publish, no timed run of section 4.

REPORT PATH: state/consults/gates/2026-12-30-the-times-between-two-drawings-are-split-build-worker-report.md

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
