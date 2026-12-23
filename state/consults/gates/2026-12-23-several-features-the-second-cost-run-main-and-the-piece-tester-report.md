SEVERAL FEATURES, SECOND COST RUN AT 310d1cf22: rows measured 22 of 22 on the piece, 22 of 22 on main; moving pointer held (0 rows over, compared at all 22); look at rest held; second look held (3 rows have one); click over at 1 row (lines-cost-100k / whole / centre of the grid, p95 100.1 ms against 100, answer "too-many", so no list opens there); answers with every layer drawn equal (compared at all 22, 194 to 211 batches held, all at most 255); shape two holds; results published at 2fe54649896ad26a4d18b0f813111ca0a40fb762; floors held yes

Part G item 4 applies: a click over its limit where the answer is a refusal stops the piece, and it is not merged. I recorded it, tuned nothing and ran nothing again.

Model and handoff: I run as Sonnet 5.5 (the harness states it, and I opened no file to confirm). No override and no context handoff. No token figures at hand.

The four failure classes for this harness:
- **Interface:** the harness is the e2e file's own `tauri dev` launch on real WebView2. It reads the page's frames and the app's development hook.
- **Result claims:** each points to a file that exists. That is the published section of /d/wt/sf-build-1222/frontends/shell/RESULTS.md at 2fe54649896a, or one of my t- files in D:/wt-data/sf-cost2-1223/t.
- **Operator lines:** each line of the results section describes what was measured at this commit. The figures are development-build figures, not the installed app's.
- **Assertion reached:** all 22 places on both trees reached their last measurement. The piece's run ended red (rc 1) on exactly the one row above. Main's run ended rc 0.

**Steps**
1. **Before** (t-01-before.txt): the piece's HEAD was 310d1cf22a5f310fcb3bf29e8b4c45ac91c18957 and its porcelain empty. Main's HEAD was b5c0c7c9dab386e415b81835494516b2bfee50f4, with only the untracked e2e/several-features.mjs. The three cost files and the e2e file had equal sha256 in both trees. Floors were above, no app was running, and 5180 and 9223 each had 0 LISTENING rows. clang-cl was on PATH.
2. **Builds**, each in its own hold, all exit 0:
   - main npm run build: t-03-main-npm-build.log, 3161 B, sha256 21f66891ac525a16249961790f1a53c3044581b44335144ef7e20c9fc08dd4fe.
   - main cargo build --locked: t-04-main-cargo-build.log, 12951 B, sha256 c9248ec93c50d7fc2bafd974d323ea16327766b280a8327440f2edfc4a3472d7.
   - piece npm run build: t-05-piece-npm-build.log, 2910 B, sha256 ab9b12bd4f86c4b21a649d1ff270ac1410b0a049008b39fa6b9ec86e749bc846.
   - piece cargo build --locked: t-06-piece-cargo-build.log, 164 B, sha256 ed733bb39cbf279f4f2e21c9ca5f61a9d1260c92310e9b824a2a631d6c337f5a.
   Holds are m-03-hold.txt and m-05-hold.txt. Each shows MACHINE_HOLD, the floors above before and after, "builds r1=0 r2=0" and MACHINE_RELEASED. Porcelains were unchanged.
3. **Warm-up launches** (`--warmup 2 --trials 3`, one hold, m-06-hold.txt):
   - main: t-07-main-warm.log, 18307 B, sha256 dac18ff9c1444994109d47b710fdb9899fb7f9e9ad2cefb107c77a9ec821ab3f, rc 0, 16:27:22Z to 16:40:09Z.
   - piece: t-08-piece-warm.log, 23048 B, sha256 f8c6511ac0a29e58702c6542786ca4265e428c0a95b784cefda5cd7650c89efe, rc 0, 16:40:12Z to 16:51:14Z.
   - Both printed "every place gave its declared answer". There were 0 NOT MEASURED lines, and the piles lay 40.1 px from the grid (at least 20). No figure of either run is used.
4. **Shape:** the status just before (t-09-status-before-timed.txt) showed a queued hold of this project, so I used two holds on one day.
   - **Hold one** (m-10-hold.txt, driver runA.sh): main, `--cost --main --warmup 10 --trials 100`. Log t-10-main-timed.log, 18381 B, sha256 b8778f8e27b26c895a2636ebcd2554b92083936efcf46d9e2254ad79d3a93111, rc 0, 2026-12-23T16:54:26Z to 18:27:00Z.
   - **Hold two** (m-14-hold.txt, driver runB.sh), in this order:
     - Main's moving series again, `--cost --main --warmup 0 --trials 1`. Log t-11-main-moves-again.log, 18322 B, sha256 8ba9d873f5cde1d94cd8cc55eaf0c926f6dc6557bb4a28f6602d958acd51fc44, rc 0, 18:29:07Z to 18:36:43Z.
     - The piece, `--cost --warmup 10 --trials 100`. Log t-12-piece-timed.log, 23723 B, sha256 29c065a7db7efdfb72de492862fafb1cefcf3cfea01ea5e0b76fe864864ec5cf, rc 1, 18:36:46Z to 20:08:58Z.
   - Each run was under `timeout 7200`. The status before hold two is in t-13-status-before-B.txt. It showed another project's hold from this project and one queued, no bookings, CPU average 42.4% and not quiet.
   - Status after (taken last): one hold by this project and one queued, no bookings, average 16.2%, quiet=False.
5. **Tables and limit lines:** the script is /d/wt-data/sf-cost2-1223/t/t-15-tables.mjs. It reads the three logs and prints t-16-tables.md, which holds both tables whole and one limit line per place. The sources are the t-10, t-11 and t-12 logs. The tables are in the published section of RESULTS.md, so I do not paste them here.
   - **Moving pointer** is judged against main's repeated series in hold two. The comparison was made at all 22 rows.
     - The piece's p50 is 16.7 ms and its p95 is 16.8 ms at every row.
     - Main's repeated series ran from p50 33.4 to 83.3 ms and p95 50.0 to 116.6 ms. Every row is met.
   - **Look at rest, first look:** p95 stays at or below 50 ms (about 16.9 to 17.8 ms) wherever there is a first look.
   - **Second look:** three rows have one, and each is under 100 ms. The highest is lines / whole / feature of 25 parts at p95 50.1 ms.
   - **Click:** met at 21 rows. The one miss is lines-cost-100k / whole / centre of the grid: p50 83.3, p95 100.1, max 116.7 ms, with the answer "too-many".
   - **Other click p95 values:** points / whole / centre of the grid is 83.4 ms, points / whole / pile of 20 is 66.7 ms, and lines / whole / feature of 25 parts is 66.7 ms. The rest are 50.1 ms or lower.
   - **Counts printed by the script:** missed at moving 0, first 0, second 0, click 1 (of which a list opens: 0); rows not measured: none.
   - **G2:** the comparison with every layer drawn was made at all 22 rows and every answer is equal.
   - **Idle frames:** every camera's 60 idle frames gave p95 16.80 ms (the limit is 33.33 ms) on both trees.
   - **Main:** it reports passes, layers and the every-layer-drawn answer as "not reported", and batches too.
6. **Published:**
   - **Commit:** 2fe54649896ad26a4d18b0f813111ca0a40fb762 on cut/several-features-under-the-pointer. Subject "docs: shell: the cost of the hover and the click beside main, the second run". Only frontends/shell/RESULTS.md changed, with 181 lines added and none removed.
   - **Push and check:** pushed in its own call. `ls-remote` shows refs/heads/cut/several-features-under-the-pointer at the same hash, and the porcelain is empty.
   - **Added to RESULTS.md:** the new section, and under it "The first run of 2026-12-22". That one has the nine rows taken by script from the first tester's report, with place names marked void, the six marked "not every row", one sentence on why, and H2 false by the three that held every row. The heading was not there before.
   - **Why sentence:** it says the app held fewer rows than the file when the row was timed, and that the report gives no cause. I did not claim a cause.
7. **After** (t-20-after.txt):
   - **Trees:** the piece is at 2fe5464 with an empty porcelain, and main is unchanged. The cost files and the e2e file have the same sha256 as before. Floors are above.
   - **App and ports:** no spatial-ide-shell.exe is running, and 5180 and 9223 have 0 rows.
   - **Processes stopped:** I stopped processes by command line at the end of each run, using kill-app.ps1.
     - Main: t-07b-kill-main.txt, t-10b-kill-main.txt and t-11b-kill-main.txt.
     - Piece: t-08b-kill-piece.txt and t-12b-kill-piece.txt.
     - Each stop was a tauri dev tree of cmd.exe, node.exe and spatial-ide-shell.exe whose command line held sf-costmain-1223 or sf-build-1222. Each pid and command line is in those files. The final sweep found 0 left.
   - **Floors:** held in every hold, before the run and again at the end, with no exit 95 or 94.
   - **Log bound:** the largest log is 23723 B, far under 20 MB.
   - **Hold codes:** no code 96 to 99. The holds waited briefly for another turn of this project, as the MACHINE_WAITING lines show.
   - **Log folder:** I did not list it, and the profile folder was not read.
   - **Audit log:** none printed. No output of mine names the audit log. The audit folder D:/wt-data/sf-cost2-1223/t/audit is empty.

**Files I wrote**, all in D:/wt-data/sf-cost2-1223/t:
- pre.sh
- kill-app.ps1
- warm.sh
- runA.sh
- runB.sh
- t-15-tables.mjs
- t-16-tables.md
- t-17-section.mjs
- t-18-section.md
- t-19-msg.txt
- t-01, t-09, t-13 and t-20 text files
- the m-*-hold.txt files
- the logs above

I also wrote the RESULTS.md section in the piece.

**Departures from the brief**
1. **Main's moving series again** was run as `--warmup 0 --trials 1`, because the script has no option for a moving-only run. Only its moving figure is used, and the table says so. Rests and clicks come from hold one.
2. **The builds** ran inside a bash subshell in the hold rather than as a bare `&&` chain. The effect is the same.
3. **The warm-ups of both apps** shared one hold.
4. **`git commit -s`** added a Signed-off-by line carrying the git identity's email. I did not type it, but it is in the commit message.
5. **The commit** carries only the trailer from the brief, not the session trailer from the harness reminder, because the brief fixed the message.
6. **My own limit lines** were printed by t-15-tables.mjs from its comparisons. I did not use the script's "limits: within" lines.

SEVERAL FEATURES, SECOND COST RUN AT 310d1cf22: rows measured 22 of 22 on the piece, 22 of 22 on main; moving pointer held; look at rest held; second look held; click over at 1 row (of which a list opens: 0); answers with every layer drawn equal; shape two holds; results published at 2fe54649896ad26a4d18b0f813111ca0a40fb762; floors held yes

REPORT PATH: state/consults/gates/2026-12-23-several-features-the-second-cost-run-main-and-the-piece-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed whole, as it arrived (10061 bytes, sha256 348e03bbc609771fb1ab560fac89dab00a7d78d9e33cff36c49b91ea23f29464). The custodian checked after it: the remote branch equals 2fe546498, the tree is clean, one file changed, the sha256 of the three timed logs are the ones given, and the missed row stands in the log of the piece as the report has it. The stop went to the advisor on 2026-12-23.
