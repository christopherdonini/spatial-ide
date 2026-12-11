# b2-piece-1c-step-3-recovery-offer: the tester's report of the port's first attempt at ffef215f, VOID at `recover` (ADV-2026-12-01-19 item 4; Amendment 65)

*Filed by the custodian from the tester's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The tester (claude-sonnet-5-5) was dispatched as logged at 2026-12-01T15:34:58Z, and its message was received before 2026-12-01T15:49:42Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T15:34:31Z to 2026-12-01T15:47:11Z, 40 on claude-sonnet-5-5; its calls: Bash 24, Grep 6, Read 8, SubagentHandback 1, Write 8; 20 of its calls name the main checkout: 12 only as the shell's starting folder, and 8 in a command by the shared fixtures' folder the brief allows (`target/fixtures/manual-walkthrough` under it), and by no other path there. 4960 bytes, sha256 6618738c7fdae8142f4a46ee94a71a0e7b7041dc7f9902275eb0e81ee33e3248. Its words are the tester's.*

---

STOP: step 3. A second end at the attach wait, at `recover`'s repeat after the one warm-up. `recover` is VOID, so four runs were never started: the mutation, second-open, project, reopen and admission-remediation. Nothing was removed.

Model: Sonnet 5.5 as my definition gives, no override, no handoff. No usage figures are at hand.

Four failure classes for this harness:
- The harness is the suites' own command, `node e2e/recover.mjs`, with CARGO_TARGET_DIR=D:/wt-targets/recov and no store or `SPATIAL_E2E_` variable.
- Every result claim below points to a log in D:/wt-data/recov/port-1201.
- The report describes what was measured at ffef215f.
- No measurement reached an assertion: `recover` never got past the attach in either launch, so RUN-1's checks never ran.

**The six runs**
1. **recover, first launch (pt-03): warm-up, not `recover`'s run.**
   - Its log ended at `RUN-1 FAIL (300615ms)`, the attach wait, before any step. Exit 1.
   - Store (kept): `<temp>\spatial-recover-yvwQIw`.
   - Log: D:/wt-data/recov/port-1201/pt-03-recover.log.
2. **recover, repeat (pt-04): VOID.** A second end at the attach wait, so ADV-2026-12-01-19 item 4 makes it a VOID and a stop. Exit 1.
   - Store (kept): `<temp>\spatial-recover-CkApCB`.
   - Log: D:/wt-data/recov/port-1201/pt-04-recover.log.
3. **Mutation run:** not run. `recover` was not green, and step 4 needs it green. Expected: exit 1, with RECOVER failing at its read-back. Gave: nothing.
4. **second-open, project, reopen, admission-remediation:** not run, because of the stop.

**Step lines.** Both launches printed these two lines, verbatim:
- `[RUN-1] FAIL (300615ms): attachOrLaunch: http://127.0.0.1:9223/json/version never came up within 300000ms -- see e2e/out/app.log` (pt-04: `300546ms`)
- `RUN-1  FAIL    attachOrLaunch: http://127.0.0.1:9223/json/version never came up within 300000ms -- see e2e/out/app.log`

The Summary table holds only that RUN-1 row. Each log's last line names its kept store.

**Failure files.**
- app.log in frontends/shell/e2e/out is 0 bytes, with its time unchanged at 07:56. There is no app.err.log.
- No new session-*.log appeared in the app's log folder after either launch.
- Each launch wrote only a recover-results-*.json (199 bytes) and tauri.e2e.conf.json (305 bytes). Both are copied as pt-03-out-recover-warmup-* and pt-04-out-recover-*.
- A first launch compiling inside the wait could not be told apart from a launch that never started. The attach waits ended with no app output, and I read no further.
- Both hold lines were granted at once. The first reads `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:62400 also=bash.exe:82840 …`. Exit 0 from the script, and release lines were present.
- The last-40-lines request is moot: both files are empty or absent.

**Before state (pt-01-before.txt)**
- HEAD was ffef215faf2a6291701f5d2d16055fc099cb9d9c and the porcelain was empty.
- No spatial-ide-shell.exe ran, and there were 0 LISTENING rows on 5180 and 9223.
- Every required file and folder existed.
  - `debug/spatial-ide-shell.exe` was 92,506,624 bytes, dated 2026-12-01 08:58.
  - viewer-asset-hashes.json was 261 bytes and NOTICE.txt 3,506,979 bytes, both dated 15:36.
  - Both node_modules folders were present.
- The newest session logs were session-1796121097, session-1796117575 and session-1796117562. Full fixture and temp listings are in pt-01-before.txt.
- filter-zoned.parquet and 100k-happy-path.parquet were both in the fixtures folder.

**df -m, Available MB**

| Boundary | C: | D: |
|---|---|---|
| start | 41472 | 68006 |
| after warm-up pt-03 | 41469 | 68049 |
| after pt-04 (VOID) | 41468 | 66838 |
| end | 41468 | 66838 |

C: stayed 508 MB or more above the 40960 floor.

**Fixture sha256.** filter-zoned.parquet was 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46 before each `recover` launch, matching the expected value. There was no mutation run, so there is no pre-mutation check. The after-list diff showed only my own directory-error lines, no hash change.

**Mutation:** not run. App.tsx was never touched. The scripts are written but unused: pt-02-mutate.mjs and pt-02-restore.mjs. App.tsx sha256 and the restore were never exercised, and the porcelain at the end is empty. No kept mutation store.

**Processes and pauses.**
- I stopped no process. After each launch no spatial-ide-shell.exe ran, and there were 0 LISTENING rows on 5180 and 9223.
- No PAUSE file existed at either start, so no pause.

**Step 7**
- HEAD was still ffef215f and the porcelain empty.
- In the temp folder, two `spatial-` folders are new since step 1: `spatial-recover-yvwQIw` and `spatial-recover-CkApCB`.
- I removed nothing, per ADV-2026-11-29-23 item 7.

**Departures and stops**
- Numbering: pt-01 holds the before state and pt-02 my scripts. The warm-up is pt-03 and the repeat is pt-04. The after-fixture listing is pt-05.
- Stop: step 3 as above. The brief names no other stop.
