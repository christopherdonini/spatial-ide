*Filed by the custodian as the tester gave it, unchanged.*

PROBE P-B, REST ON P: P base <in flight 0, queued 10, status "Showing 2000000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom.">; P head <in flight 0, queued 10, status the same sentence>; windows lost none; floors held yes

The 10 requests stay queued. The status line does not name them or give their number; it says parts of the view are not drawn and filling is paused. It does not say that all is shown.

Model claude-sonnet-5-6; no override, no handoff. Under ADV-2026-12-27-57; one launch each, warm cache not controlled, no figure of time is a result. Nothing of mine runs.

PER RUN
Seconds of status and trace are counted from the open being asked; "s" readings are counted from the open's answer, so the two differ by a little.

Base (4667f654b)
- Status changes: one. No text until 24 s, then the sentence above, unchanged to the end.
- Sentence on the render budget at the end: yes. On tiles still waiting, as such: no.
- Features loaded, from the status line: 2000000. residentCounts: 2000000 vertices, 2000000 features.
- In flight/queued, last ten readings to the last change (s 15 to 24): 2/14, 3/14, 3/14, 2/13, 1/12, 2/11, 2/10, 3/10, 2/10, 0/10.
- Stood: 0/10 from s 24; ended at reading 54 (30 s with nothing changed). 512 trace lines.
- Counts: 47 viewport_query, 47 replies, 43 candidate-tile-terminal lines, 1 candidate-untiled-terminal.
- Last trace events (23 to 24 s): batch, candidate-residency-status with overBudget true and residentFeatureCount 2000000, then tile-ingest of 10:6 and 10:5 with rowsAdmitted 0 and overBudget true, each followed by its status.

Head (f646f76c1)
- Status changes: one. No text until 26 s, then the same sentence, unchanged.
- Sentence on the render budget: yes. On tiles still waiting, as such: no.
- Features loaded: 2000000. residentCounts: 2000000 / 2000000.
- Last ten readings (s 17 to 26): 2/14, 3/14, 2/13, 2/12, 2/12, 2/11, 1/10, 2/10, 3/10, 0/10.
- Stood: 0/10 from s 26; ended at reading 56. 508 trace lines.
- Counts: 47 viewport_query, 47 replies, 43 tile terminals, 1 untiled terminal.
- Last trace events (25 to 27 s): the same kinds; tile-ingest of 10:4 and 10:6 with rowsAdmitted 0 and overBudget true.

Both pictures show the sentence in the status bar and a partly drawn view.

WHAT THIS SHOWS, AND NOT
- In these two runs the render budget was full and 10 stood in the queue with none in flight, at base and head.
- From reading the script, not from this probe: its rest() needs in flight plus queued at 0, so it would not be reached in this state with any time bound.
- The stopped trial gave 10 and 512 lines at the base, the same as the base here. Its status line was not read, so this is no reading of that trial and closes nothing.
- No pan or zoom was made: what the queue does after one is not seen.
- Which other cells on which files meet this state is not seen.

FILES, in D:/wt-data/pb-runs-1227/probe
rest-probe.mjs, runs.sh, runs.log, hold.txt, probe-base.log, probe-head.log, app-base.log, app-head.log, rest-probe-base.png, rest-probe-head.png.

CHECKS
Hold granted without a wait, about 17:56Z, then released; both probe runs rc=0; floors held before and after. Both worktrees at their commits with empty status; no own process left; no LISTENING row on 9223.

DEPARTURE
The launch helper in lib.mjs writes the app's output to the head worktree's ignored e2e/out/measure-app.log. I copied each run's part into the probe folder. No tracked file changed.

No call was refused.
