**Answer: refused and issued again, and the second issue was refused too.** The Apply was not still running when the suite's wait ended, and it was not a slow Apply. This log gives no ground for a slowness node.

REPORT PATH: state/consults/2026-12-31-the-recover-suites-second-red-run-the-log-read-reviewer.md

**The lines** (log of b638665dc, sha256 as briefed)

- `1798696157325 candidate-first-look-view-planned` (cut here): the plan asks for tiles -1:3, -1:4 and -1:5.
- `tile-stream-mint-abandoned` for -1:4 at …157501, -1:6 at …157507 and -1:7 at …157602.
- `1798696157567 producer-pool-poll active=4 live=5 idle=1`: all four stream connections are held.
- `1798696157607 filter-recovery-failed re-issuing the last successfully-issued query after a refused Apply also failed: refused: this dataset's stream connection capacity (4) is fully leased.` (cut here; it ends with `(engine.connections_exhausted)`)
- `1798696158589 producer-pool-poll active=0 live=1 idle=1`, then the same about once a second until the log ends at …188975, 31.4 s after the failure.

`applyFilter` in App.tsx is the only writer of `filter-recovery-failed`. It writes it only after its first request was refused and the re-issue failed; it then returns "refused" and records no step. That explains `saw []`. Clear and a card can reach the same function, but the suite pressed only Apply.

**Times.** The log has no line for the press or for a request sent, so neither request has its own duration. By reading, the clear came after the plan, so both requests together took at most 282 ms (…157325 to …157607).

**Not in the log:** the Apply's own refusal code. The same code as the re-issue's is likely, but that is my conclusion.

**New here, for the advisor to grade: by reading, the map stayed empty.** Nothing was delivered after the failure: no tile terminal, no second look. After two refusals no code asks again until the view moves; a pan or zoom should then plan tiles, unfiltered. PR 535's form, section 0, grades S3 on the map showing all features. That does not hold for this run. Nobody looked at the screen.

**1. Side by side** (ms after each log's plan line)

| | First log | This log |
|---|---|---|
| First look completed | -4 | -5 |
| Pool poll | +125, active=2 | +242, active=4 |
| -1:4 given up | no such line | +176 |
| -1:6 given up | +233 | +182 |
| -1:7 given up | +295 | +277 |
| -1:8 | refused, exhausted, +237 | never asked |
| Re-issue | completed, +715 | refused, +282 |
| Afterwards | all tiles completed, unfiltered | nothing, 31 s |
| Step line | none | none |

It is the same fault with one tile fewer. In the first log three tiles were running and three queued ones were started. Here -1:4 was still being minted. -1:3 and -1:5 have no line, which fits two running tiles cancelled by the clear, whose places started -1:6 and -1:7. The difference that matters is the re-issue: there a connection had come back in time, here none had.

**2. PR 535's cure, by reading: it takes this course away.** It empties the queue before the cancels, so -1:6 and -1:7 are never asked. At most three holders remain (-1:3, -1:4, -1:5), and the Apply is the fourth, which fits. It leaves two things:
- A refusal when something else holds a connection, as its section 5 lists: an earlier look still scanning, the unplaced-rows request, the Table, an export.
- What follows when both requests are refused: the empty map, with nothing asking again. The piece does not change that.

Its new line `candidate-look-refused` would also print the Apply's own code, which no run has shown yet.

**3. Turn 1's change: nothing in the log speaks for it as the cause.** `clearAll` and the pool explain the whole course. Against its base 088745ee7, turn 1 changes no file in the engine, kernel, protocol, src-tauri, filter, residency, streaming, workspace or skp folders. Its App.tsx change touches no line naming `applyFilter`, `clearAll` or `reissueUnrestricted`. From cdaef9060 to b638665dc only the e2e file and two CSS lines differ.

Against that: the log cannot exclude an effect on timing. Two failures in two runs give no rate without a run at the base, and none is in this evidence. The worker's report gives a machine load average of 62.5% before and 99.9% after, with the suite's own launch compiling for part of it. Whether turn 1 changes how often this happens is not measured.

**Limits.** I read the one log, the worker's report, the ruling, the form (all but the end of its section 9), the first log and the code. Statements about the code and the cure come from reading; I ran no test, build or app. I changed nothing in this task.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
