SEVERAL FEATURES, THE TIMED RUNS, SECOND START: STOPPED at step 4: no quiet reading outside a hold by 2026-12-27T23:30:00Z (nine readings, none quiet), so no hold was taken, nothing was timed, built, launched, committed or published, and the run waits for another night.

Model: Sonnet 5.6 (claude-sonnet-5-6), as my environment states it. No override and no context handoff. No usage figures at hand.

The readings were judged by the rule of ADV-2026-12-27-62. No run was made under it.

**Table, limit lines and sorting**
There are none. Rows measured: 0 of 31 on the piece and 0 of 31 on main. C12a and C13 are not judged. No sorting line of part I item 5 applies. No 60 idle frames were taken. `frontends/shell/RESULTS.md` is unchanged. No app was started, so there is no interrupted-fetch count and no panic count.

**Measurement failure classes**
No measurement is handed to a gate. The harness never ran, so no result claim or results-file line comes from this run, and no measurement assertion was reached.

**Every reading** (all outside a hold, all before the first hold's main run; full status readings; raw output in `D:/wt-data/sf-cost4-1224/t/t-17-status.txt`)

Every reading listed `holds none`, `bookings none` and `others=none`. Each had 60 samples.

| Reading | Begun (UTC, 2026-12-27) | Average CPU % (limit: under 10) | Samples above 25 % (limit 5) | Passed |
|---|---|---|---|---|
| 1 | 22:40:05 | 22.6 | 20 | no |
| 2 | 22:46:10 | 38.9 | 41 | no |
| 3 | 22:52:15 | 15.9 | 3 | no |
| 4 | 22:58:21 | 26.9 | 23 | no |
| 5 | 23:04:25 | 10.0 | 0 | no |
| 6 | 23:10:29 | 16.6 | 3 | no |
| 7 | 23:16:35 | 12.6 | 0 | no |
| 8 | 23:22:38 | 21.4 | 12 | no |
| 9 | 23:28:42 | 11.1 | 2 | no |

- The average was not under 10 % in any reading. In readings 3, 5, 6, 7 and 9 it was the only reason given.
- The nearest was reading 5, whose reason reads `average 10.0% not under 10%` (from `t-17-status.txt`).
- I did not observe what made the load, and no other program was stopped or slowed.

**Commands**
- One background call:
  - `cd D:/wt/sf-build-1222/frontends/shell`, then machinehash.sh.
  - Then `bash D:/wt-data/sf-cost4-1224/t/t-11-outside.sh hold1 2026-12-27T22:00:00Z 2026-12-27T23:30:00Z`, with its output in `m-10-hold.txt`.
  - The hold line, floor.sh, `t-16-hold.sh` and release came after it and were not reached.
- It ended with exit code 84, my script's "no quiet reading by the deadline".
- `m-10-hold.txt` holds `machine script as on record`, `projects.json as on record`, the nine result lines and `hold1: no quiet reading by the deadline`. It has no hold line.

**The script that ran, whole** (`t-11-outside.sh`)
```bash
#!/bin/bash
# The quiet reading outside any hold (ADV-2026-12-27-62). Arguments: label, not before (UTC), last begin no later than (UTC).
# A full reading each time, the next one 300 s after the last. Exit 0 quiet, 84 none by the deadline.
R=D:/wt-data/sf-cost4-1224/t/t-17-status.txt
label=$1; nb=$(date -u -d "$2" +%s); dl=$(date -u -d "$3" +%s)
now=$(date +%s); [ $now -lt $nb ] && sleep $((nb-now))
n=0
while [ $(date +%s) -le $dl ]; do
  n=$((n+1)); begun=$(date -u +%FT%TZ)
  out=$(powershell.exe -NoProfile -ExecutionPolicy Bypass -File <the machine folder>/machine.ps1 status | tr -d '\r')
  { echo "== $label outside reading $n begun $begun"; echo "$out"; } >> $R
  q=$(echo "$out" | grep -o 'quiet=[A-Za-z]*' | head -1 | cut -d= -f2)
  echo "$label outside reading $n begun $begun quiet=$q"
  [ "$q" = True ] && exit 0
  [ $(( $(date +%s)+300 )) -gt $dl ] && break
  sleep 300
done
echo "$label: no quiet reading by the deadline"; exit 84
```

**Ready for another night** (in `D:/wt-data/sf-cost4-1224/t/`; none has run against the app)
- `t-12-inhold.sh`: the four-condition reading inside a hold. I tried it only on made-up status text. It passed the passing case and failed on an average of 14.0 and on another pid. It assumes the status's line forms `hold ... pid=N ` and `bookings none`. It fails any other line listed before the reading, a queued hold among them.
- `t-16-hold.sh`: one hold, main then the piece. It copies each run's new app output and counts the interrupted-fetch and panic lines.
- `t-25-table.mjs`: makes the table, limit lines, C12a, C13 and the sorting from the logs. I tried it only on made-up log lines.
- The log names inside these calls carry this start's numbers, so another start needs new names.

**Before (22:38:39Z) and after (23:29:56Z)**

| Check | Before | After |
|---|---|---|
| Piece HEAD / porcelain | 73200b6b8573303b9a8db6743cd23e95c2af431c / empty | same |
| Main HEAD / porcelain | b5c0c7c9dab386e415b81835494516b2bfee50f4 / only `?? frontends/shell/e2e/several-features.mjs` | same |
| floor.sh | both above, exit 0 | both above, exit 0 |
| spatial-ide-shell.exe | none | none |
| LISTENING rows on 9223 / 5180 | 0 / 0 | 0 / 0 |
| machinehash.sh | as on record, exit 0 | as on record, exit 0 |

- `clang-cl` is on PATH.
- The seven cost files and the e2e file are equal between the two trees, equal to the first start's record, and unchanged after (16 lines compared by diff). Their sha256 values are those in my first report.
- The app's log folder, listed by name only, has no new names. I opened, searched and copied nothing there.
- Builds: none. Processes stopped: none. Commit and publish: none.

**Files written in this start** (bytes, sha256)
- `m-10-hold.txt`: 662, 593d2a1c1ae14fce94ea627377909ed18b6c86f5f3e1793b476f2620d52d4c65
- `t-10-before.txt`: 63176, 1e1c0ebf9cdb111c37bf472920fa12ba61232d9cce2a4086c88e33aeae444d99
- `t-11-outside.sh`: 957, 45f5f35ce851f38ba88131573919e10c00d3cfb38f910a6f0e65e2da7b147181
- `t-12-inhold.sh`: 1543, 984c6653c5a5e9d6e1ef19ecd0f56a4c6f7a5652cca288109b99e8f5bbf2cf91
- `t-13-procs.ps1`: 495, 66e89ec3c67ab32885f47b2883d75406def2532732a075b207a71e978d760ff8
- `t-14-close.sh`: 684, 6030423908aca2781b47499e3e663e8fffea67644240349fce1a845db0db0933
- `t-15-pre.sh`: 258, 4f4db39b7cbacf38e7b0d03ce61a3a11dc8d3aca1d497b4dc732781b7f149cee
- `t-16-hold.sh`: 3489, 1bdd3d2bcc82d8329122b5343ef200e3b45080017ea279e5a155b6b72dd300fb
- `t-17-status.txt`: 2028, aeadcafc007f6382c8842f4e1c9673b1b49b99d0fc933f3d9ee5d3605827c9a7
- `t-25-table.mjs`: 8794, eafe6c36bdb2611066817a04b0c64d086c038e77b6c2db4290d436562dc673b4
- `t-26-after.txt`: 2259, 1a9533d4d04bfe907c18a9aa17ca57ce3b9554ec882dc1c7568e9b8ef444221f
- Self-test files in `tmp/` (a copy of the in-hold script, its status text, two made-up logs).

**Departures from the brief**
- "Five minutes after the last one": I counted 300 s from the end of each reading, so readings began about 6 minutes apart. Counting from each reading's start would have given about one more reading before 23:30.
- The table script is not pasted whole, because it never ran on a run's output. It stands at `D:/wt-data/sf-cost4-1224/t/t-25-table.mjs`.
- The new scripts and logs are numbered from t-10, with some numbers left for logs that were never written (t-18 to t-24).
- I ran the close script once after the stop; it listed nothing of mine.

REPORT PATH: state/consults/gates/2026-12-27-several-features-the-timed-runs-after-the-repair-second-start-tester-report.md

No call was refused.

---

*Filed by the custodian as the tester gave it, but for the path of the machine folder in the script it prints, which is masked.*
