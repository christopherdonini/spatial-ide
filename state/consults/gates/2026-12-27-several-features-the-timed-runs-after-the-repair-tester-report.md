SEVERAL FEATURES, THE TIMED RUNS: STOPPED at step 4: none of ten status readings inside the first hold said quiet=True, so main's run never started, and nothing was timed, built, launched, committed or published.

Model: Sonnet 5.6 (claude-sonnet-5-6), as my environment states it. No override and no context handoff. No usage figures at hand.

**For the custodian and the advisor, before any second attempt**
- All ten in-hold readings gave `other heavy runs: SpatialIDE:shared` as one reason. The only hold listed in each was this run's own (pid 4904).
- My inference: the machine's rule counts the reader's own hold, so `quiet=True` may never be readable inside a hold. If so, step 4 of the brief and Amendment 5 part I item 4 ("A hold's timing starts only after the machine's status reads quiet by its own rule") cannot be met as written. I did not read the machine script, so this is not confirmed.
- That is not the only cause. All ten readings also had average CPU above the 10% limit (13.4% to 90.7%). Readings 7 and 8 had no samples above 25%, and were refused on the average and the own-hold line only. I did not observe what caused the load.

**Table, limit lines and sorting**
There are none. Rows measured: 0 of 31 on the piece and 0 of 31 on main. C12a and C13 are not judged. No sorting line of part I item 5 applies. The second hold was not asked for. No 60 idle frames were taken. `frontends/shell/RESULTS.md` is unchanged. I wrote no table script, since there was no output to tabulate.

**Measurement failure classes**
No measurement is handed to a gate. The harness never ran, so no result claim, results-file line or reached assertion exists from this run.

**The hold**
- One call, run in the background: `cd D:/wt/sf-build-1222/frontends/shell`, then machinehash.sh, then `machine.ps1 hold shared -Project SpatialIDE -What "several features: timed run 1, machine alone" -Minutes 240 -MaxWaitMinutes 240`, floor.sh, `bash D:/wt-data/sf-cost4-1224/t/t-05-hold.sh 1 "" 07 08 > .../t-06-hold1.log 2>&1`, floor.sh, then release.
- Exit code 80, which is my script's "no quiet reading".
- The hold started 2026-12-27T19:07:48Z. The last reading was at 19:28:05Z. The release line is recorded without a time.
- Hold lines, verbatim:
  - `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:4904 also=bash.exe:35808 (commands started from now on inherit it; release when done)`
  - `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:4904 affinity=FFFF (cores 0-15)`
- The script check read "machine script as on record" and "projects.json as on record". Floors held before and after.
- Inside the hold, pre.sh read floor exit=0, `app free after 0 s`, appfree exit=0.

**Machine readings** (`others=` values inside the hold masked; all `bookings none`; all `quiet=False`; 60 samples each)

| Reading | UTC | Average CPU % | Samples above 25% (limit 5) |
|---|---|---|---|
| 1 | 19:08:53 | 28.4 | 34 |
| 2 | 19:11:03 | 57.2 | 60 |
| 3 | 19:13:17 | 77.8 | 60 |
| 4 | 19:15:29 | 80.9 | 60 |
| 5 | 19:17:41 | 90.7 | 60 |
| 6 | 19:19:51 | 88.8 | 60 |
| 7 | 19:21:54 | 14.7 | 0 |
| 8 | 19:23:58 | 13.4 | 0 |
| 9 | 19:26:02 | 20.7 | 8 |
| 10 | 19:28:05 | 21.3 | 19 |

The status after the release: `holds none` / `bookings none` / `reading quiet=False average=22.9% peaks-over-25=22 samples=60 others=none since-last-end=66s because: average 22.9% not under 10%; 22 samples above 25% (at most 5); last heavy run ended 66 s ago (at least 120 s)`. There was no status reading before the hold was taken, apart from one of mine while reading the tools: `quiet=False average=60.7% peaks-over-25=45 samples=60 others=none`.

**The scripts, whole** (in `D:/wt-data/sf-cost4-1224/t/`)

`t-02-quiet.sh`
```bash
#!/bin/bash
# The quiet reading: at most ten status calls, each no sooner than 60 s after the last. Exit 0 quiet, 1 never.
for i in 1 2 3 4 5 6 7 8 9 10; do
  out=$(powershell.exe -NoProfile -ExecutionPolicy Bypass -File <the machine folder>/machine.ps1 status)
  { echo "== $1 reading $i $(date -u +%FT%TZ)"; echo "$out"; } >> D:/wt-data/sf-cost4-1224/t/t-quiet.txt
  q=$(echo "$out" | grep -o 'quiet=[A-Za-z]*' | head -1 | cut -d= -f2)
  echo "$1 reading $i quiet=$q"
  [ "$q" = True ] && exit 0
  [ $i -lt 10 ] && sleep 60
done
exit 1
```

`t-05-hold.sh` (only its first pre.sh and first quiet reading ran)
```bash
#!/bin/bash
# One hold: main (answer and moving pointer), close, pre, the piece (declared series), close. Arguments: hold number, "" or --dense.
T=D:/wt-data/sf-cost4-1224/t
H=$1; DENSE=$2
step() { echo "$(date -u +%FT%TZ) $*"; }
note_after() {
  step "after run: tasklist"; tasklist //FI "IMAGENAME eq spatial-ide-shell.exe"
  echo "port 9223 http code: $(curl -s -m 5 -o /dev/null -w '%{http_code}' http://127.0.0.1:9223/json/version)"
}
run_main() {
  cd D:/wt/sf-costmain2-1224/frontends/shell || exit 83
  echo "command: node e2e/several-features.mjs --cost $DENSE --main --warmup 0 --trials 1" > $1
  step "main start" | tee -a $1
  TMP=D:/wt-data/sf-cost4-1224/t/tmp TEMP=D:/wt-data/sf-cost4-1224/t/tmp CARGO_TARGET_DIR=D:/wt-targets/sf-costmain2-1224 CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 SPATIAL_IDE_AUDIT_LOG=D:/wt-data/sf-cost4-1224/t/audit/publish.jsonl timeout 7200 node e2e/several-features.mjs --cost $DENSE --main --warmup 0 --trials 1 >> $1 2>&1
  rc=$?; step "main end rc=$rc" | tee -a $1
}
run_piece() {
  cd D:/wt/sf-build-1222/frontends/shell || exit 83
  echo "command: node e2e/several-features.mjs --cost $DENSE --warmup 10 --trials 100" > $1
  step "piece start" | tee -a $1
  TMP=D:/wt-data/sf-cost4-1224/t/tmp TEMP=D:/wt-data/sf-cost4-1224/t/tmp CARGO_TARGET_DIR=D:/wt-targets/sf-build-1222 CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 SPATIAL_IDE_AUDIT_LOG=D:/wt-data/sf-cost4-1224/t/audit/publish.jsonl timeout 7200 node e2e/several-features.mjs --cost $DENSE --warmup 10 --trials 100 >> $1 2>&1
  rc=$?; step "piece end rc=$rc" | tee -a $1
}
# one build in one hold: quiet, run, and one repeat after an attach-wait end with no step made
build() {
  who=$1; log=$2
  bash $T/t-02-quiet.sh "hold$H-$who" || { step "no quiet reading for $who"; exit 80; }
  run_$who $log; note_after
  if grep -q "never came up within" $log && ! grep -q "open held" $log; then
    step "$who: the attach wait ran out before the first step (a warm-up); once more"
    bash $T/t-04-close.sh "hold$H-$who-warmup"
    bash $T/pre.sh || exit $?
    bash $T/t-02-quiet.sh "hold$H-$who-again" || { step "no quiet reading for $who"; exit 80; }
    run_$who ${log%.log}-again.log; note_after
    log=${log%.log}-again.log
    grep -q "never came up within" $log && { step "$who: second attach-wait end"; bash $T/t-04-close.sh "hold$H-$who"; exit 81; }
  fi
  if ! grep -q "\[several-features\] the cost run ended" $log || grep -q "harness failure" $log; then
    step "$who: the run did not reach its end"; bash $T/t-04-close.sh "hold$H-$who"; exit 82
  fi
  bash $T/t-04-close.sh "hold$H-$who"
}
bash $T/pre.sh || exit $?
build main $T/t-$3-main.log
bash $T/pre.sh || exit $?
build piece $T/t-$4-piece.log
step "hold $H: both builds ran to their end"
exit 0
```

`pre.sh` runs floor.sh and then appfree.sh and keeps their exit codes. `t-04-close.sh`, with `t-03-procs.ps1`, lists the named images whose command line holds either tree name and stops the tree roots.

**Runs and builds**
No run of the app, build or install took place.

**Before (19:03:38Z) and after (19:29:25Z)**

| Check | Before | After |
|---|---|---|
| Piece HEAD / porcelain | 73200b6b8573303b9a8db6743cd23e95c2af431c / empty | same |
| Main HEAD / porcelain | b5c0c7c9dab386e415b81835494516b2bfee50f4 / only `?? frontends/shell/e2e/several-features.mjs` | same |
| floor.sh | both above, exit 0 | both above, exit 0 |
| spatial-ide-shell.exe | none | none |
| LISTENING rows on 9223 / 5180 | 0 / 0 | 0 / 0 |
| machinehash.sh | as on record, exit 0 | as on record, exit 0 |

- `clang-cl` is on PATH.
- The seven cost files and the e2e file are equal between the two trees by size and sha256, and unchanged after (16 lines compared by diff).
  - lines-cost-100k: 7c016adeacca4b03cb36a49812ebda8779042a23066249c750747abee725f6ca
  - points-cost-1m: 822a7de2e31208661ffe4132845860fe74e79bdb41efc23432e0646d7253c238
  - polygons-cost-100k: 0982942751a17bb0f088d86298164e04d66157696131ccd9899ada4f35169fc3
  - lines-cost-shuffled-100k: 29507e463a2d4d9d2641fa9b57caf230705444e55b7f413745556a9e1cae5524
  - points-cost-shuffled-1m: b9dfd5307bbd067e0e93cf1e210e3900632b75e326d5e09c27df087d5a481a0d
  - lines-long-20k: 5c643c4a391663b10da0d0aacbe1819320bda242c46b98459d0771448f4cbf67
  - lines-nested-2k: d95f2236e26e54d20a1d50b5d7591ffd9eb7e97a4e7baa741335e8ab8f7dd1b5
  - e2e/several-features.mjs (71570 bytes): e62b96f97453742923bee6c5880a4ffc1b0864f3d35c4ee62e3930ad3650530f
- The app's log folder, listed by name only, has no new names.
- Processes stopped: none. The close script listed nothing of mine.
- Commit and publish: none.

**Files written** (all in `D:/wt-data/sf-cost4-1224/t/`; bytes, sha256)
- `t-01-before.txt`: 62432, 70f88bf7ee827a61b34f48cea038bf8b4c787ce534e6ed8fdbbf263cc72d762a
- `t-02-quiet.sh`: 546, 01e6094cd14ffd03b69719dc4dbcbe5b7fb7fd845492032b219564e441483e71
- `t-03-procs.ps1`: 495, 66e89ec3c67ab32885f47b2883d75406def2532732a075b207a71e978d760ff8
- `t-04-close.sh`: 684, 48073c6ff0fd67a49f42136d225e7cae5e65f40a501220bf40f51bf14828236f
- `t-05-hold.sh`: 2759, e23e0dba3f53a8fe2bbef32260fbc20ba2a918c43d1fd9051928afb59598ca9a
- `t-06-hold1.log`: 461, 727af978e75d8c783834d1dc40669f04a3d5af2fafecfd0566299d6dbc218e35
- `t-07-after.txt`: 2259, cf744c53948c04418f06f92327ad7b1af82af3c1119c01f08e4d0d405931da0c
- `t-quiet.txt`: 4409, 94ed5c042bb4e6865e312c33402141c2335e7f1c78c5983d7a56ddf60f8cb9c6
- `m-01-hold.txt`: 365, 5e9ff3f8947ae0d6cb2eccf49c9cd11f3817090b417bd7610e194d00893eaa9c
- `pre.sh`: 258, 4f4db39b7cbacf38e7b0d03ce61a3a11dc8d3aca1d497b4dc732781b7f149cee
- Empty folders `tmp` and `audit`.

**Departures from the brief**
- `t-quiet.txt`, `pre.sh` and `m-01-hold.txt` do not follow the `t-NN` naming.
- I ran the close script once before the hold as a self-test; it listed nothing and stopped nothing. I ran it again after the stop.
- floor.sh ran twice at the start of the hold, once from the hold line and once from pre.sh.
- My hold script would also have closed the piece's app at the end of each hold, so that the next hold's app-free check could pass. That was never reached.
- Two of my record commands printed more than the tool shows. I narrowed or rewrote the next command and did not open the saved copy.
- One after-check command ended with exit 1 only because its last loop entry was a folder.

REPORT PATH: state/consults/gates/2026-12-27-several-features-the-timed-runs-after-the-repair-tester-report.md

No call was refused.

---

*Filed by the custodian as the tester gave it, but for the path of the machine folder, which is masked, and one word: "verbatim" is taken out before the status after the release, because its raw output was kept in no file and nobody can compare it.*
