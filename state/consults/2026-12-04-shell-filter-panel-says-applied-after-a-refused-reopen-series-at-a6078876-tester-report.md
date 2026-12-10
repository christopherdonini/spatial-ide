# shell-filter-panel-says-applied-after-a-refused-reopen: the series at a6078876, attempt 1, the tester's report (STOP at the full vitest)

*The tester's final message, filed by the custodian byte for byte with the two-space indent the harness adds removed (6855 bytes, sha256 ecfc8643a5063665e38f45b4c781ce54d7577491b8c537990b42642ebd068c2d). It was dispatched as logged at 2026-12-04T04:40:45Z and its message was received before 2026-12-04T04:44:53Z (date -u, the hold note). By the facts script, its records run from 2026-12-04T04:40:41.255Z to 2026-12-04T04:44:07.058Z, 36 on claude-sonnet-5-5; its calls: Bash 36, SubagentHandback 1. Of the calls the script lists as naming the main checkout, 18 are the Bash tool's starting folder and 10 name the shared fixtures folder the brief allows; none reads or writes there otherwise by that list. The stop came from the custodian's brief, which put the full vitest before the frontend build whose output the notice tests read; it went to the advisor before any restart. Nothing is changed or masked.*

---

STOP: step 2 (the full vitest). It ended exit 1 with 7 failed tests (4 files failed, 123 passed). Per the stops I started nothing further. The frontend build, the debug build, the five suites and M1 did not run. I did step 10's after-checks.

SERIES: not reached (no suite or build ran).
M1: not run
T-R: T-R1 to T-R6 each passed in step 2. T-8 passed too.

Model: Sonnet 5.5, as my definition gives. No override, no context handoff. I have no local token figures.

Four-failure-class statement. This run produced no measurement, only a vitest run that stopped the series. No harness or product interface was exercised beyond vitest. All claims below point to p-02-vitest.log, which exists in D:/wt-data/fpanel/port. I print no results-file lines. The T-R tests ran and passed, which was the assertion path.

**Likely cause: for the custodian and advisor to judge, not established by me.** All 7 failures are in `src/notices/*` tests. One test's trace shows ENOENT on `D:\wt\fpanel\frontends\shell\dist-metafile.json`. Two others fail with ENOENT on the same path, and two more print assertion diffs. That file is presumably made by the frontend build (step 3), which the brief's order puts after the vitest. I did not confirm the cause and ran nothing to test it. Whether the vitest should run after the build is the advisor's call. I did not rerun, because no run starts a second time without the advisor's word.

**Before state (step 1; files p-01-before.txt, p-01-fixtures-before.txt, p-01-sessions-before.txt, p-01-temp-before.txt)**
- HEAD a60788768eceab194742840113dcefc6c266f8e9. Porcelain empty.
- No spatial-ide-shell.exe running. LISTENING rows on 5180 and 9223: 0.
- PAUSE and ACK: the folder D:/wt-data/port-1130 was empty.
- All 42 fixture files are present. Every fixture the five README entries name is among them: 100k-happy-path, filter-zoned, attributes-multitype, line-l1, multipolygon-f1, point-p1, slow-filter-scan.
- Newest three session logs: session-1796356171.log, session-1796356203.log, session-1796356235.log.
- frontends/shell/e2e/out does not exist.
- 91 `spatial-` entries in the temp folder. Five `spatial-store-*` folders are dated 2026-12-04 03:23 to 03:50Z, before my start.

**The vitest (step 2)**
- Start 2026-12-04T04:41:37Z. The log was last read at 04:43:10Z after the notice. The runner reported 47.71 s duration, start 05:41:40 local.
- Exit code 1, not 124. Test Files: 4 failed, 123 passed (127). Tests: 7 failed, 1606 passed (1613).
- The command ran inside a shared hold. The hold and release lines went to the background task's output, which the brief forbids me to read. I cannot quote them.
- Departure: I added `echo "RC=$rc" > …/p-02-rc.txt` between `rc=$?` and the release call, so the exit code was recorded. The hold line itself followed the required shape.
- The 7 failures, verbatim (cut):
  - src/notices/noticeByteIdentity.test.ts: "has a viewer section byte-identical to renderer/bundle-viewer/dist/NOTICE.txt's own text"
  - the same file: "carries no provisional BOOTSTRAP sentinel"
  - the same file: "carries one anchored entry line per npm package this package's own Vite build compiled in"
  - the same file: "carries one anchored entry line per npm package the bundle viewer's own build compiled in"
  - src/notices/duckdbAmalgamation.test.ts: "has an installed header naming four sources, not three build manifests"
  - src/notices/portedNotices.test.ts: "reads the producer's own text: a kernel port yields no finding, and exactly one once its file line is deleted"
  - src/notices/noticeDeterminism.test.ts: "produces byte-identical output across two independent runs, including two real cargo calls"
- Error texts in the log: `Error: ENOENT: no such file or directory, open 'D:\wt\fpanel\frontends\shell\dist-metafile.json'` and `AssertionError: expected 381 to be 3 // Object.is equality`.
- Last lines of the log (verbatim):
  - ` Test Files  4 failed | 123 passed (127)`
  - `      Tests  7 failed | 1606 passed (1613)`
  - `   Start at  05:41:40`
  - `   Duration  47.71s (environment 59%, import 19%, tests 17%, transform 4%)`
  - plus a vitest note on jsdom environment creation (127 times, 174.35 s total).
- T-R lines (✓ = passed; all in src/App.reopenNotApplied.test.tsx, verbatim names cut at 300 characters):
  - T-R1 (baseline arm): a reopen whose first look is refused shows the not-applied line and no Applied line, with saved cards and with a sa… (passed; the time suffix was cut off by my 300-character cut)
  - T-R2 (candidate arm): the same, through the session's first look. 279ms
  - T-R3 (both arms): the not-applied line stands while the first look is in flight, and its issued outcome turns it into Applied. 567ms
  - T-R4 (candidate arm): after a refused first look, Clear, a valid Apply and a card change each leave no not-applied line. 801ms
  - T-R5 (both arms): a refused Apply's recovery re-issue of the saved filter, when issued, turns the line into Applied; when refused, the l… (passed)
  - T-R6 (both arms), the falsification's mirror: no filter whose map request was issued shows the not-applied line. 1237ms
  - T-8 (src/App.reopen.test.tsx): the saved filter and clauses apply in the admission's turn, so the first look runs under them. 141ms

**df -m (MB available)**

| Boundary | C: | D: |
|---|---|---|
| Before (step 1) | 47419 | 60919 |
| Before the vitest | 47418 | 60919 |
| After (step 10) | 47390 | 60911 |

Neither floor was crossed. C: is 6430 MB above its floor.

**Step 10 after-checks**
- Fixtures: the sorted lists before and after are identical (diff empty), in p-10-fixtures-after.txt.
- HEAD is still a60788768eceab194742840113dcefc6c266f8e9. Porcelain empty.
- Temp `spatial-` folders: the same 91 before and after (diff empty). Nothing was removed, because not all five suites ran green.
- No spatial-ide-shell.exe running. No LISTENING row on 5180 or 9223.
- No new session log. frontends/shell/e2e/out still does not exist.

**Processes stopped:** none. **Pauses:** none (no PAUSE file seen). **App logs:** none to report, since no app was launched.

**Departures:** the extra RC echo in the vitest command chain, and the hold lines not quoted (see above). Nothing else.

**Next decision for the advisor:** whether the vitest runs again after step 3's frontend build, so that `dist-metafile.json` exists. This is in line with the 7 failures being the build-output-dependent notice tests. Each of the T-R1 to T-R6 tests and T-8 passed at this head.

REPORT PATH: state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-series-at-a6078876-tester-report.md

Files are in D:/wt-data/fpanel/port: p-01-before.txt, p-01-fixtures-before.txt, p-01-sessions-before.txt, p-01-temp-before.txt, p-02-start.txt, p-02-rc.txt, p-02-vitest.log (7927879 bytes), p-10-fixtures-after.txt, p-10-temp-after.txt.
