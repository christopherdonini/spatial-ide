*The worker's report on the four corrections, filed by the custodian as it came.*

P-B TIMING SCRIPT, PART ONE, CORRECTIONS: done; lines +132 -44; corrections made 4 of 4; dry answers 85 of 86

One dry check FAILS and is left as it is: `cell(): at its limit it ends, says so, no exit code`, got `["ended",1,0]`, wanted `["ended",1,1]`. Its third figure counts the line "made again 3", which was part of the p50/p95 line that correction 3 removes. The limit line still says "3 trials made again".

1. **No statement asked.** `lastStatementEnded` answers null where none was asked. `endSeen` then takes a standing sentence as rest, only where `rest` asks for one. Asked and not ended still waits. By reading the code I can name no case where this rests a trial too early.
2. **Apply's first look.** `failedFirstLook` takes any first look's `TransportFailed` line in the trial. One change follows: such a failure can now stop a Q5 trial after the Apply, so the in-flight floor is read also when that rest throws (`.finally`). Without it the next open could wait out the bound.
3. **Cell at its limit.** `cell` prints the limit line and returns: no p50, p95 or longest, and no Q4 frame-time line.
4. **Exit codes** are on the Usage header line.

**Dry script.** Before its first run I rewrote two old cases whose answer the corrections reverse (none asked is null; a later look's failure is seen), and added the new ones. That run gave 84 of 86 (`w/dry-first.log`). One failure was in the script: `endSeen` answered undefined, not false, with no sentence flag. I fixed the script, not the check. The other is the one above (`w/dry.log`).

**File:** D:\wt\pa-build-1222\frontends\shell\e2e\unplaced-rows-timing.mjs, sha256 3fa22ee4dc0fd761989da6d389268ce2327a095ea7d984f0eca2aec70ec23adb. Head f646f76c1, not committed.

**Commands** (scripts in D:\wt-data\pb-timing-1227\w)
- state, hash and source reads: 0
- `node correct.mjs`: 0
- `node cases.mjs`: 0
- `node dry.mjs`, first: 1
- `node bool.mjs` (the one-line fix): 0
- `node dry.mjs`, second: 1
- `node --check`, after each edit: 0
- `verify-cites.mjs --files` on the script: 0, PASS

No app start, hold, suite, build, commit or push. Nothing of mine runs.

No call was refused.
