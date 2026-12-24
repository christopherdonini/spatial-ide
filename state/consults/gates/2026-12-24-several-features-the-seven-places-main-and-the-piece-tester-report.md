SEVERAL FEATURES, SEVEN PLACES AT 2231d8dde: rows measured 7 of 7 on the piece, 7 of 7 on main; click over 200 ms at p95 at 3 (lines-cost-shuffled-100k pile of 25 at 233.3 ms and centre of the grid at 350.0 ms; lines-long-20k centre of the extent at 899.9 ms); click over its limit (100 ms) at 3 (the same three); look at rest over its limit at 1 (lines-long-20k centre of the extent, first look p95 100.1 ms vs 50); moving pointer over its limit against main at none (compared at 7); answers with every layer drawn equal 7, not made 0, differ 0; shape one hold; results published at a484029dbf00d54b7d7d52f82f40ec031638aec3; floors held yes

Model: I observed nothing beyond my definition (Sonnet 5.5 per the harness note); no override, no context handoff. Local token usage: not at hand.

Failure classes as they apply to this harness:
- Interface the product exposes: the harness is e2e/several-features.mjs, which starts the real app by `tauri dev` and drives it with real mouse events on WebView2. The piece's own dev hook (severalFeaturesCost) reads the looks. Main has no hook, so its rest and click figures end at the readout or at the release. They are not comparable with the piece's, and the results say so.
- Claims point to tables that exist: the tables are in t-11-tables.md and in the new part of frontends/shell/RESULTS.md, both from analyze.mjs. Every line below is printed from them or from the logs.
- Operator-facing lines describe this commit: the new RESULTS part names the two commits, the development build, the machine status (not quiet) and what it does not show.
- Measurement reaches its assertion: the script's answers-as-declared check and the rows-held check ran before each timing. Both runs ended rc=0 with no NOT MEASURED, DIFFERENT or "ENDS RED" line. The idle check printed 60 idle frames p95 16.80 ms at all three files, on both.

Results (ms, p50 / p95 / max; the full tables are in the RESULTS.md part). Where I give no value, the table has it.
Main, b5c0c7c9dab3 (rest is to the readout; passes, layers and the every-layer answer are "not reported"):
| place | answer (recorded) | moving | rest | click |
|---|---|---|---|---|
| lines-shuffled pile of 25 | refusal / below-resolution | 83.2 / 83.4 / 117.1 | 99.8 / 100.1 / 116.7 | 83.4 / 100.6 / 116.7 |
| lines-shuffled empty | nothing / nothing | 66.7 / 83.4 / 266.5 | 100.0 / 100.2 / 233.4 | 83.4 / 100.1 / 249.9 |
| lines-shuffled centre | refusal / below-resolution | 66.7 / 99.9 / 283.3 | 84.1 / 100.1 / 266.6 | 83.3 / 100.2 / 283.3 |
| points-shuffled pile of 25 | refusal / below-resolution | 33.4 / 50.1 / 50.7 | 33.3 / 33.5 / 50.0 | 33.2 / 33.5 / 150.0 |
| points-shuffled empty | nothing / nothing | 50.0 / 66.7 / 100.0 | 33.3 / 33.5 / 50.1 | 33.3 / 33.4 / 33.5 |
| points-shuffled centre | refusal / below-resolution | 50.0 / 50.1 / 51.4 | 33.3 / 33.5 / 66.8 | 33.2 / 33.4 / 50.3 |
| lines-long-20k centre | id 17015 / id | 66.7 / 83.4 / 249.9 | 83.4 / 100.1 / 100.2 | 83.3 / 100.1 / 116.6 |

Piece, 2231d8dde768 (passes; layers drawn of asked; batches; rows held 100%; every layer drawn equal at all):
| place | answer | moving | rest | click | passes | drawn/asked | batches |
|---|---|---|---|---|---|---|---|
| lines-shuffled pile of 25 | several / too-many | 16.7 / 16.8 / 16.9 | 16.8 / 16.9 / 18.1 | 200.1 / 233.3 / 266.5 | {"2":100} | 6/360 | 180 |
| lines-shuffled empty | nothing / nothing | 16.7 / 16.8 / 16.9 | 16.8 / 16.9 / 19.1 | 16.8 / 17.3 / 18.5 | {"1":100} | 2/180 | 180 |
| lines-shuffled centre | several / too-many | 16.7 / 16.8 / 18.0 | 16.8 / 16.9 / 33.3 | 316.6 / 350.0 / 483.3 | {"2":100} | 20/360 | 180 |
| points-shuffled pile of 25 | several / too-many | 16.7 / 16.8 / 17.0 | 16.8 / 17.2 / 50.0 | 33.3 / 50.1 / 166.7 | {"2":100} | 4/382 | 191 |
| points-shuffled empty | nothing / nothing | 16.7 / 16.8 / 17.7 | 16.8 / 17.3 / 18.2 | 16.9 / 17.7 / 18.8 | {"1":100} | 1/191 | 191 |
| points-shuffled centre | several / too-many | 16.7 / 16.8 / 16.9 | 16.8 / 17.5 / 18.4 | 83.3 / 100.0 / 183.6 | {"2":100} | 16/382 | 191 |
| lines-long-20k centre | several / list, 20 more | 33.3 / 50.1 / 50.2 | 83.3 / 100.1 / 266.7 | 700.0 / 899.9 / 999.9 | {"2":100} | 32/206 | 103 |

Limit marks, printed by analyze.mjs from its comparisons (marks, not stops):
- Moving pointer against main: met at all seven places (piece p95 16.8 at six and 50.1 at the long lines, against main's p95 from 50.1 to 99.9, plus 16.67).
- Look at rest, first look vs 50: met at six, over at lines-long-20k (p95 100.1). The second-look limit of 100 ms is not compared at any place, because no look needed a second look in the script's own classing. Every look took 2 passes at most.
- Click vs 100: over at lines-shuffled pile of 25 (233.3), lines-shuffled centre (350.0) and lines-long-20k centre (899.9); met at the other four. Points-shuffled centre is 100.0 ms, read as met.
- Item 6 tests: click over 200 ms at p95 is at those same three; a look at rest over its limit is at lines-long-20k; a moving pointer over its limit against main is at none.
- Rows not measured: none. G2 comparison made at all seven (180, 191 and 103 batches, under 255), equal at all seven. The 60 idle frames were p95 16.80 ms, within the limit of 33.33. Consequence of item 6 is the advisor's; nothing was tuned or run again.
- Observation, recorded and not judged: main's hover at the places where the piece says "several" is the "below pick resolution" refusal.

Runs (command, exit, times, log, bytes, sha256), all in D:/wt-data/sf-cost3-1224/t/ and inside the hold of step 4:
- Main: `node e2e/several-features.mjs --cost --dense --main --warmup 10 --trials 100`, rc=0, 2026-12-24T02:22:12Z to 02:53:19Z, t-08-run-main.log, 7642 bytes, e55eb472a03b0133586409e7ef3a7d69f23ca948fcad941a34517b828a09656e.
- Piece: same without --main, rc=0, 02:53:22Z to 03:24:02Z, t-09-run-piece.log, 9685 bytes, 34d2e489f4ac035d0ceb0b4dc8127b85a87c0583c94b2a19102be230044c21b6.
- The hold's wrapper log is t-08-timed.log, 317 bytes, sha256 9fb3868268b67d7cce0ba70640a36a3a16d0cf446e9b91c51925d3d56c128dfa. No log passed 20 MB.
- Shape: the machine's status just before (t-07-status-before.txt) showed one hold of this project (another agent's "own name: row 7 print", expected 30 minutes), no queued hold and no booking. It read "average 31.7% not under 10%; 41 samples above 25%", not quiet, so I took one hold. The status just after (t-10-status-after.txt) showed another hold of this project and one queued ("click answer build gate", queued since 02:39:37Z). That queued entry was waiting before my run ended but was absent from the status I took before it. The figures include whatever else ran.

Builds (each in its own hold, floor.sh first and last): main `npm run build` rc=0 (t-02), main `cargo build --locked` rc=0, 4m20s (t-03), piece `npm run build` rc=0 (t-04), piece `cargo build --locked` rc=0, 4m24s (t-05). Both porcelains stayed as before after each (main: only the e2e file untracked; piece: empty).
Warm-up launches (t-06, one hold, 2 warm-up and 3 trials; no figure used): both ended rc=0 and all piles lay 40.1 px from the grid. Rows were held at all seven places on both. Main gave rows within the wait. On the piece every place gave its declared answer.
Holds: m-02 to m-06 and m-08 hold files, shared, project SpatialIDE; no exit 94, 95 or 96 to 99.
Before (t-01-before.txt) and after (t-14-after.txt): HEADs, porcelains and the three fixtures and the e2e file were identical in both trees and unchanged (shas listed in the RESULTS part). Floor both above. No spatial-ide-shell.exe running and 0 rows on 5180 and 9223, before and after. The app's log folder holds the names audit, projects, sessions, tiers; I did not diff it against before.
Audit log: no line naming the audit-log path was printed anywhere in my logs (a grep of t-0*.log and m-0*.txt found none). The audit folder of mine is empty.
Processes I stopped: only my own app trees, by script (procs.ps1 with kill, taskkill //T //F on the tree root, every tree rooted at cmd.exe running `npx tauri dev` of sf-costmain-1223 or sf-build-1222): after the warm-ups (t-06-kill.txt, two trees) and after each timed run (t-08-kill.txt for main: cmd 6660, node 55696, cmd 40476, node 6232, node 67064, spatial-ide-shell 48056; t-09-kill.txt for the piece: cmd 81316, node 32880, cmd 60348, node 70404, node 55468, spatial-ide-shell 50700). The "process not found" lines in those logs are children already ended by the tree kill. A listing after the last kill found none.
Commit and publish: a484029dbf00d54b7d7d52f82f40ec031638aec3 on cut/several-features-under-the-pointer, one file (frontends/shell/RESULTS.md, 67 lines added, none changed), appended at the end of the file after the second run's section and its first-run part. ls-remote shows the same hash; the porcelain is empty.

Files I wrote (D:/wt-data/sf-cost3-1224/t/): pre.sh, before.sh, procs.ps1, killapp.sh, warm.sh, timed.sh, analyze.mjs (the script that makes the tables and marks, 4693 bytes), t-01-before.txt, t-06-* logs, t-07-status-before.txt, t-08-* and t-09-* logs, t-10-status-after.txt, t-11-tables.md, t-12-head.md, t-12-tail.md, t-12-part.md, t-12-results-before.md, t-13-msg.txt, t-14-after.txt, m-02 to m-08 hold files. Also the results part in D:/wt/sf-build-1222/frontends/shell/RESULTS.md. analyze.mjs is in that folder and not pasted here.

Departures from the brief (one line each):
1. `git commit -s` added a Signed-off-by line with the committer's email from git config. I typed none, as the brief said, but the brief's own `-s` produces it. The commit message therefore holds that line.
2. The brief says "the hold line", with a floor check as the first command after it. My timed hold ran one script (timed.sh) with the floors inside it, and floor.sh ran again after the script and before the release.
3. The brief's table puts passes, layers and the every-layer answer in each table; I put them in the main table as "not reported" and in the piece table in full.
4. Item 6 of section B says tests are on a limit "of part C"; I judged the second-look limit as "not compared" because the harness classes every look as first, so its second-look count is zero.
5. No `--only` or other options were used. I wrote no RESULTS text beyond the part and did not correct the second run's section.

REPORT PATH: state/consults/gates/2026-12-24-several-features-the-seven-places-main-and-the-piece-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed whole as it arrived (10454 bytes, sha256 9db103d765d15f461429200b76fcbbd7b124363c05186e4cfa7b3b108c02ad1c). The run is the one item 9 of ADV-2026-12-23-34 orders. Its results are on the branch at a484029dbf00d54b7d7d52f82f40ec031638aec3, one file, words only; the custodian compared that head with the worktree and the remote: equal, the tree clean.
