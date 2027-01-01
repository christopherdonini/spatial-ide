TURN 1 OF THE QUESTION AT AN OPEN at 46ce22a26: open-over passed; mutated E1 red as named, E2 red as named; recover passed 5 of 5; selection passed 18 of 18 (1 skip); reopen passed 12 of 12; windows lost none
REPORT PATH: state/consults/gates/2026-12-31-the-question-at-an-open-turn-1-the-evidence-at-46ce22a26-worker-report.md

## Head and status
- **Before:** 46ce22a26f04aefc63e15c9b6a09eecfab3e7784, status empty. The six scripts and four helpers matched my last report's hashes. No run folder was there, and the floor held.
- **After:** the same head, status empty. Nothing was changed or committed.

## Holds
Each script ran once and ended 0. The floor held in each.

| Hold | Load reading taken and passed | Begin | End |
|---|---|---|---|
| hold2 | 20:54:35Z | 20:54:39Z | 21:17:13Z |
| hold3 | 21:18:33Z | 21:18:36Z | 21:21:07Z |
| hold4 | 21:22:21Z | 21:22:24Z | 21:39:22Z |

## Runs

| Run | Start | End | Exit | App launches |
|---|---|---|---|---|
| open-over, whole | 20:54:41Z | 21:14:03Z | 0 | 13 |
| E1 mutated | 21:14:27Z | 21:15:10Z | 1 (expected) | 2 |
| E2 mutated | 21:15:33Z | 21:16:48Z | 1 (expected) | 4 |
| recover | 21:18:37Z | 21:20:43Z | 0 | 8 |
| selection | 21:22:26Z | 21:36:44Z | 0 | 1 |
| reopen | 21:37:05Z | 21:39:00Z | 0 | 1 |

## What each run is evidence for
- **Open-over, step by step as printed**
  - `[E1] PASS: 26 cells`. The 26 cells' measured lines equal order 8's at b638665dc, compared by script.
  - `[E2] PASS: the block stood over the spot, the second click met no button, and the block went when the pointer left it`. It read 0 answers and 0 recoveries before Keep, 1 and 0 after Keep, and 1 and 0 after the second click.
  - The fixtures' sha256 were unchanged.
- **E1 mutated** (P2, `StudioLayout.tsx`, 1 line added and 1 removed): `FAIL (E1): E1 entries=1, 200 px, 1366x420, Open: a button of the question is not inside the window`
- **E2 mutated** (P3, `PanelQuestion.tsx`, 1 line added and 1 removed): `FAIL (E2): E2: after Keep the block does not stand over the spot with its buttons off: {"block":false,"working":false,"question":false}`
  - Each mutation was shown, then taken out. The status was empty after each.
- **Recover:** RUN-1, RECOVER, DISCARD, A1 and A2 each PASS.
- **Selection:** `18 PASS, 0 FAIL`, from E-SCENE through E-DBLCLICK. `EXPORT-TODAY` is SKIP by its own line.
- **Reopen:** R1 to R10, E-CHANGED and E-REFUSED each PASS.

## Did a start build the program again?
No. The executable's time was 2026-12-31T14:16:31Z before and after every run, and when each app process was first seen.

## Windows, launch by launch
- **Open-over:** each of the 10 measured sessions printed `window stayed: true`. Its 3 RECORD launches print no such line.
- **The other five runs (16 launches):** the suites print no window line.
- **All runs:** no call answered that the page or browser had been closed. Each app process ended with exit code 1, the code a forced end gives, except selection's.
- **Selection's app:** it was still running, with port 9223 answering, when the suite ended. The suite leaves it open by design.
- **Failed starts:** none. So the suite's new failure lines have still not met a real page, and no picture was kept.

## app.log
0 bytes in all six runs, so nothing can be said of panic lines.

## Left running
Nothing. The script ended selection's app and its launch tree by process id. At the end there were 0 app processes, ports 9223 and 5180 did not answer, and no hold of mine stood.

## Departures
None.

## Before a gate
- **Interfaces:** this order wrote no code.
- **Evidence:** each claim above comes from the hold logs and run folders listed below.
- **Messages:** no product message changed.
- **Required tests:** E1 and E2 reached their ends, and both mutations went red at the named check.
- **Unit tests:** not run again here. They passed 52 of 52 at this head under order 10.
- **Model:** claude-sonnet-5-6, no override seen. No context compaction during orders 10 and 11.

## Not looked at
- The walkthrough steps by hand.
- macOS and Linux.
- The audit logs' contents, beyond what the suites printed. None of them is quoted here.

## Files
All under `D:/wt-data/ask-t1-1231/m10`:
- `hold2.log`, `hold3.log`, `hold4.log`
- `run-open-over`, `run-E1-mutated`, `run-E2-mutated`, `run-recover`, `run-selection`, `run-reopen`
- `mut-E1.diff`, `mut-E2.diff`, `cells-ten.txt`

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
