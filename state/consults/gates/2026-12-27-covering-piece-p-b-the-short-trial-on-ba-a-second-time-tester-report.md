P-B, THE SHORT TRIAL ON BA AT THE HEAD, A SECOND TIME: ended, rc=0; first connection failed no; sentence at rest "Showing 19097 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling has finished for this view — the render budget is full; pan or zoom to see other areas."; statement's end as logged: cut; panic lines 0, others 0; window lost no; floors held yes
REPORT PATH: state/consults/gates/2026-12-27-covering-piece-p-b-the-short-trial-on-ba-a-second-time-tester-report.md

This is a new run under an open finding. It is not a second run of the trial that stopped, it closes nothing, and no figure of it is a result.

**Run.** Once, in one hold, the command of `short-q2-BA-head` with `--out` added. Head worktree at 5448f47b039726bc2f545e1bff4ae296d1d19b54, empty status; `git diff --stat` from f646f76c1 shows `frontends/shell/e2e/unplaced-rows-timing.mjs` alone. Same exe and same BA file by sha256.

**Trials** (`ba-short-q2-head.log`): warm-up and trials 1 and 2 each ended with the sentence on the first line, the same all three. No `A FIRST CONNECTION FAILED` line, no `REFUSED` line, `made again 0`.

**From the session log copy** (`session-1798414381.log`, copied by the timing script, which said so), three of each, one per trial:
- First look's connection, verbatim, first trial: "candidate-untiled-terminal initial-untiled-look sh_3343eb91c88884f15b993a45a596a6b2: Completed — ". The other two also read `Completed`. The first connection did not fail.
- Plan, verbatim, the same all three: "candidate-first-look-view-planned {xmin:2599850.60462713,ymin:1199199.834307994,xmax:2601389.5003360356,ymax:1200840.0944049114}"
- Statement, verbatim, first trial: "candidate-unplaced-rows-cut sh_d17f0382dc7079f21315543ba86bc247: cut at the render budget; the stream is cancelled". The other two trials read the same after their ids. There is no statement terminal line and no gave-way line.

**To report loudly: the head's sentence differs from base's.** In the probe 2 short trial at base (`probe-2/short-q2-BA-base.log`), all three rests read "Showing all features in view. 10000 features loaded, including any outside the view." The head here rests on the render-budget sentence with 19097 features, with the statement cut at the budget. I did not judge whether that is what the form intends for BA. The base trial is an earlier run at f646f76c1's session, not a paired one.

The earlier head trial did not reach its end. This one did. That does not explain the earlier one.

**Harness, the four classes.** Interface: the head measure exe, with the file opened by the `openPath` test hook rather than the dialog. Claims: each points to a file in `D:/wt-data/pb-runs-1227/ba-short`, or the named probe 2 log. Results-file lines: I wrote no tracked file. Reaching the readings: the cell ended and all three trials printed their rest.

**Checks**
- `check-before.log` and `check-after.log`: 4 ` equal ` lines each (head, status, exe, BA). This is a new check file in the run's folder, because the probe 2 one expects the old head.
- Floors "above floor" for C and D before and after; the hold was released (`hold.txt`, machine hash first).
- Status before the hold: no hold and no booking.
- The app's output (`app-ba-short-q2-head.log`) has three startup lines only: no INTERRUPT line, no panic.
- Afterwards: no own process left, nothing listening on 9223.
- I did not open or list the app's log folder. The script listed it by name and copied its own log.

**Also:** the launch helper appended to the gitignored `frontends/shell/e2e/out/measure-app.log`, as before.

**Model:** claude-sonnet-5-6, no override, no new handoff since the last report.

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged. The custodian's note on the sentence at rest: the form as amended wants of BA in its line P3 that it ends on the over-budget reading, and so it does; the sentence at the base, that all features are shown, is the untrue one that the piece takes away.*
