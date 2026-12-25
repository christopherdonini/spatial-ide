VERDICT: PASS WITH NOTES — the notice tests at 0c59be0f9; files 2, lines added plus removed 47 of 60; bounds kept yes; whole suite 3 of 3 green, files 152, tests 1881; the determinism test 5,089 ms, 5,528 ms, 5,465 ms; notice files that start cargo overlap no; mutation red yes; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 4, blocking 0
Reviewed: `cut/the-notice-tests-one-after-another` @ 0c59be0f9f473ffdec0a841c693708eee53265aa, base b7b87f00c143c497d70ac8ab82d0ca9c7e04a91c.

REPORT PATH: state/consults/gates/2026-12-24-the-notice-tests-ask-cargo-once-and-run-one-after-another-gate-reviewer.md

**By class:** Correctness none. Evidence none. Documentation none that must be fixed before the merge. The four findings are notes.

**1. The bounds** (bounds.mjs)
- Test file 12 added, 5 removed; config 29 added, 1 removed.
- No changed line holds an `expect(`, an `it(` or `describe(`, a skip, only or todo, or a timeout.
- The 21 test titles, 61 expect lines and the one 30-second limit equal the base's. With the helper taken out and the five calls put back, the file equals the base byte for byte.
- The determinism test's file is the same blob: `generateOnce` runs twice, one `collectLinkedCrates()` each.
- package.json, lockfile, `.github`, the shell's scripts and `scripts/` are unchanged.

**2. The one collection**
- `linkedCratesOnce()` is called only inside five test bodies, and all five read its result.
- No use can change it for the next: `findLibduckdbSys` filters into a new array, the falsified crate is a spread copy, `buildAmalgamationSet` returns a new object, and the rest only read `crate.dir`.
- A throw leaves the variable unset, so each later test calls cargo again and fails by its own name (check 5).

**3. The order** (vitest 5.0.1, its own files)
- The type text says `fileParallelism` set to false overrides `maxWorkers` to 1 (paraphrase). The code in `chunks/index.DzobfTyw.js` does so.
- `groupSpecs` in that file puts isolated files of a one-worker project with the default `groupOrder` in a group of their own, added last. Groups are awaited one by one.
- So the five files run one at a time **after** all other files have ended. All three runs show it.
- The five names are exactly the files under `src` that import `child_process` or one of the two cargo scripts. The sixth notice test, metafileKey, does not and is not listed.
- **A cargo file added later is not taken.** It runs in the project "rest", in parallel with other files, and nothing warns. It is not lost, and by the group order it would not overlap the five.
- `exclude`: the runner's defaults are `**/node_modules/**` and `**/.git/**`. The new list keeps the first and drops the second. It could let in only a test file inside a `.git` folder under `src`; there is none. It leaves out only the five, which the other project takes.
- One command, one exit code: `npx vitest run` was run. By reading only, `npm run test` is `vitest run` after its build, and the workflow runs `npm run verify`, which calls `npm run test` in an `&&` chain. I did not run those two and read no CI run.
- In each run the file list equals the base's list of test files (same.mjs).

**4. Three whole runs**, each in its own hold; dist was already there. Times are ms from the run's start. No claim of speed is made.

| | Run 1 | Run 2 | Run 3 |
|---|---|---|---|
| Files, tests, passed | 152, 1881, 1881 | the same | the same |
| Exit code | 0 | 0 | 0 |
| **Determinism test** | 5,089, passed | 5,528, passed | 5,465, passed |
| Other 147 files end by | 81,367 | 78,984 | 84,528 |
| duckdbAmalgamation | 96,777 to 99,972 | 87,771 to 91,095 | 93,313 to 96,700 |
| noticeByteIdentity | 83,019 to 85,319 | 97,229 to 99,398 | 103,316 to 105,439 |
| noticeDeterminism | 86,928 to 92,017 | 80,685 to 86,213 | 86,250 to 91,715 |
| portedNotices | 101,495 to 104,422 | 92,643 to 95,692 | 98,476 to 101,589 |
| spdxTokenisation | 93,428 to 95,325 | 100,914 to 103,016 | 106,920 to 108,927 |
| Overlaps among the five | 0 | 0 | 0 |
| Other files during a cargo file | 0 | 0 | 0 |
| Run (UTC) | 19:44:00 to 19:45:49 | 19:48:08 to 19:49:54 | 19:52:14 to 19:54:06 |
| Processor average before, after | 21.4%, 25.7% | 25.4%, 29.7% | 37.2%, 27.7% |

- What else ran: each status shows one hold, this gate's own, and no bookings. The processor was not idle; the status names no source for that load.
- The JSON reporter printed no console lines, so these logs cannot say whether cargo waited for its lock.

**5. The mutation.** The changed line:
```
-  return (linkedCrates ??= collectLinkedCrates());
+  return (linkedCrates ??= collectLinkedCrates({ manifestPath: "no-such-folder/Cargo.toml" }));
```
The file alone: exit code 1, 21 tests, 16 passed, 5 failed, each with "Command failed: cargo metadata" (shortened). By name:
- matches the pinned crate tarball's own third_party/ listing
- refuses a linked libduckdb-sys whose version is not the one the manifest pins
- verifies the recorded crate_tarball sha256 and directory count against the archive on disk
- exposes a set shaped for notice(), with the counts the manifest records
- reads the crate tarball's directory listing non-vacuously

Set back with `git checkout --`; status empty. Control on the restored file: exit code 0, 21 of 21.

**6. Posture** (from the diff: one test file and the test runner's configuration, which the product build does not read)
- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call, or `capabilities/`: changes nothing.

**Findings, none blocking**
1. **For the advisor, on closing the node.** The five files run after the suite, not beside it. The worker's report reads it the other way ("while the other project runs beside it"). So the three times above are without the suite's own load, which is much of what the measurement's repair d was meant to remove. They say nothing about other load on the machine or another cargo process.
2. **That order rests on the runner's code, not its documentation.** The `groupOrder` type text says that without the option all projects run in parallel. A later vitest could follow that text; the five would still run one after another, but beside the suite. `sequence: { groupOrder: 1 }` in the cargo project would state the order. Suggestion only: the form does not ask for it.
3. **The list is kept by hand** (check 3). Suggestion: one line in the config comment telling the next author to add a new cargo test there. `configDefaults.exclude`, exported by `vitest/config`, would also keep both default excludes.
4. **The worker's typecheck does not cover the config.** `tsconfig.json` includes only `src`, so "typecheck 0" says nothing of `vitest.config.ts`. The same held at the base. The runs show that the configuration loads and works.

**Scripts, whole** (in D:/wt-data/notice-tests-1224/r)

run.sh
```
#!/bin/bash
# $1 = run number. The whole shell suite, once, with the machine's status before and after.
R=D:/wt-data/notice-tests-1224/r
export TMP=D:/wt-data/notice-tests-1224/r/tmp TEMP=D:/wt-data/notice-tests-1224/r/tmp CARGO_TARGET_DIR=D:/wt-targets/notice-tests-1224
cd D:/wt/notice-tests-1224/frontends/shell || exit 90
[ -e "$R/s-$1.json" ] && { echo "result file there already"; exit 91; }
[ -f dist/index.html ] || { echo "no dist"; exit 92; }
M=<profile>/<the machine script folder>/machine.ps1
echo "HEAD $(git rev-parse HEAD) status lines $(git status --porcelain | wc -l)"
echo "STATUS BEFORE $(date -u +%FT%TZ)"
timeout 90 powershell.exe -NoProfile -ExecutionPolicy Bypass -File $M status 2>&1
echo "RUN $1 START $(date -u +%FT%TZ)"
npx vitest run --reporter=json --outputFile="$R/s-$1.json"
rc=$?
echo "RUN $1 END $(date -u +%FT%TZ) rc=$rc"
timeout 90 powershell.exe -NoProfile -ExecutionPolicy Bypass -File $M status 2>&1
echo "STATUS AFTER $(date -u +%FT%TZ)"
exit $rc
```
mut.sh
```
#!/bin/bash
# One mutation: the file's one collection names a manifest that is not there, so cargo refuses. That file alone is run; then it is set back.
R=D:/wt-data/notice-tests-1224/r
export TMP=D:/wt-data/notice-tests-1224/r/tmp TEMP=D:/wt-data/notice-tests-1224/r/tmp CARGO_TARGET_DIR=D:/wt-targets/notice-tests-1224
cd D:/wt/notice-tests-1224/frontends/shell || exit 90
F=src/notices/duckdbAmalgamation.test.ts
[ -z "$(git status --porcelain)" ] || { echo "tree not clean"; exit 91; }
sed -i 's|return (linkedCrates ??= collectLinkedCrates());|return (linkedCrates ??= collectLinkedCrates({ manifestPath: "no-such-folder/Cargo.toml" }));|' $F
echo "changed lines:"; git diff --numstat -- $F; git diff -U0 -- $F | grep -E '^[+-] '
npx vitest run $F --reporter=json --outputFile="$R/s-mut.json" > "$R/l-mut-run.txt" 2>&1
echo "mutated run rc=$?"
git checkout -- $F
echo "set back; status lines: $(git status --porcelain | wc -l)"
npx vitest run $F --reporter=json --outputFile="$R/s-ctl.json" > "$R/l-ctl-run.txt" 2>&1
echo "control run rc=$?"
echo "status lines at the end: $(git status --porcelain | wc -l)"
```
The three reading scripts are not reprinted, to stay under the length limit (a departure). They stand in the folder, by size and sha256:
- bounds.mjs, 2,185 bytes, bc3da2e58c541d7d16380541f1dcc1a2e3e5f4a109c2da36dec829df1a1db73c
- sum.mjs, 2,212 bytes, 6f516dbec2f2816987a793cbc203be269e21b63188113b67df035ab8b0a0b5df
- same.mjs, 864 bytes, c733ba7c63131a312acd9f6bd34a6ab0ad19d707ea170df45745aceddde08ac9

Results, sha256
- s-1.json 51b9acea83c0bd581c1fd30284c5bb4768449674c6916fa07858dd95cfbe943f
- s-2.json 963f704e1bb380e6572dbb0e08ddce197a40b6b094cfea847f42c5ad464ea8c5
- s-3.json 0e16d48a5b1a5d609d26b6bb67531eb7e4f228911f5fdb0cac5b53245bad3e9e
- s-mut.json 5a19d3f843c0859213c4de545452342a64bcc486cc29cdaa9a8f774dd919a34c
- s-ctl.json fddc9600a81e87562a1cf23361f0ea3a041399f7d5b78af2204ae8780c1b2f25
- m-01-hold.txt e2f8e340db5520de22b01ae6df6af4e727cf252c19159b2614e4b7debdb9d3e5

**Read:** the diff; the form; the ruling; the measurement report; the worker's report; the amalgamation test, most of it; the determinism test from its helper on; the other notice tests by search; `duckdbAmalgamationNotices.mjs` and `rustCrateNotices.mjs` in part; the shell's package.json, tsconfig.json and vitest config, and the head of its vite config; parts of the shell workflow; floor.sh; vitest's `plugin.d.CN87HSxv.d.ts`, `index.DzobfTyw.js` and `defaults.D2ip7f-X.js` in part.
**Not read:** docs/09 and ADR-019/020 themselves; the worker's logs; any CI run.

**Holds:** four, each granted and released, both floors held each time. Nothing of mine runs now.

**Departures**
- Three scripts are given by hash, as said above.
- One control run of the restored file was added inside the mutation's hold.
- One status call of the machine script was made outside a hold, before the first run.

No call was refused.

---

*Filed by the custodian as it arrived, (10854 bytes, sha256 be88f63c1593009da9a906c4e4b82521916ed736f424301a80fccd38d8d90adc), but for one folder in a script's line, which is masked. Checked by script: the sizes and hashes of its scripts and result files are as it gives them, and the three result files hold its counts and its three times. The records gate of ledger 1225m was at work from about 19:50 UTC, so beside the end of the second run and the whole of the third.*
