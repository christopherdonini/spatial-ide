This is the custodian's filing note, 2026-11-29: milestone 5's PR A, the branch cut/shell-migration-milestone-5-pr-a: the worker-high's report on its one commit under the form's Amendment 26, f1a32558196209a0e276726501a261fcd5c94cde, in D:/wt/m5a with its logs in D:/wt/m5a-logs. Dispatched at 2026-11-29T19:35:11Z (the same dispatch line names it) and received at 2026-11-29T19:47:13Z; its run from the facts script only (ADV-2026-11-26-02): 2026-11-29T19:35:03Z to 2026-11-29T19:46:05Z, 128 records on claude-sonnet-5-5; Read 28, Bash 64, Grep 10, Edit 66, Write 6, SubagentHandback 1; main-checkout calls: 32 as the shell's starting folder, 1 in the hand-back's own text, which names the main checkout as a place it did not use. The commit's sign-off line is a known record note. It takes no gate-log row.

Below the rule, the report as handed back (saved by Write with the harness's indent removed; 10106 bytes, sha256 c969cd8bf807f2b0201dcf2a0ccf04fe8674d8c7a06de34cc32bfe8c0c27b009), byte for byte.

---

COMMIT f1a32558196209a0e276726501a261fcd5c94cde pushed
numstat: conditions.mjs 28 added / 16 removed; conditions-baseline.mjs 51 / 20; e2e/README.md 2 / 2; MANUAL-WALKTHROUGH.md 2 / 2 (total 83 insertions, 40 deletions). No product file changed.

BEFORE CHECKS (D:/wt/m5a)
- HEAD d6c2daf69eb500027197945f5a4302f0508e0f69; branch cut/shell-migration-milestone-5-pr-a.
- After `git fetch -q origin cut/shell-migration-milestone-5-pr-a`, origin/ is the same hash.
- `git status --porcelain` was empty.
- Read checkout D:/wt/read-1129k is at 9973f0196fff455c41c1d449ee964941f648c80e.
- I read .claude/agents/worker.md from D:/wt/m5a, not the main checkout, because the brief forbids C:/dev/spatial-ide.

CHANGES BY FILE (lines at the new head f1a32558)
1. e2e/conditions.mjs (C-E2-2, F4, F7, C-E-K).
   - Header, lines 12-15: each changed line cites Amendment 26 (F7).
   - `savedNoticeText()` became `noticeText(name)`. It reads any exported notice from saveProject.ts by name and returns the same text for SAVED_NOTICE. I ran the regex against saveProject.ts and it returns both texts.
   - Step 1: saveNotices must equal [SAVED, MARK_WITHHELD] in DOM order, and S-3 must read `1 more in Problems`.
   - Step 2: S-3 reads 2.
   - Step 3: rows.length is 3. Row 0 is the top placeholder with S-10's text. Rows 1 and 2 each hold one `.save-notice`, and their text includes SAVED and WITHHELD respectively. saveNotices must equal the two texts exactly.
   - `finally` of `main`: writes `out/conditions-render-trace-<ms>.json` with `{renderTrace}`. A write failure is logged, not thrown, as console.mjs does.
   - Kept line: F4's words (`...is kept: ${SCRATCH}; this suite reads no session log`).
   - The checks at :132-134, :143-144, :146, :151, :153 and step 4 are unchanged.
2. e2e/conditions-baseline.mjs (C-E1-2, C-E1-4, F4, F7, C-E-K).
   - Header: steps 2 and 3 are rewritten, and every changed line cites Amendment 26.
   - Inherited LOCALAPPDATA is captured before the override. APP_LOG_DIR is `<inherited>/dev.spatialide.shell/logs`, as residency-harness.mjs:106-107 does. SESSION_STORE is `<SCRATCH>/spatial-ide/sessions`.
   - `launchAtMs = Date.now()` is taken before `attachOrLaunch`.
   - `sessionLogLines()` picks the file with `newestSessionLogSinceLaunch` from ./residencyTrace.mjs, which has no imports. It returns the non-empty lines, or null.
   - Step 2: `page.click("button.filter-clear")` replaces the pan. The check is `occurrencesLine === RAISED_TIMES(2)`. The old checks "one condition..." and "Problems shows 1 row" are kept.
   - After the Problems check, the suite waits within WAIT_TIMEOUT_MS for the SESSION_STORE folder (`waitFor` throws Void at the bound), then settles. A new check reads `.record-notice` and requires 0.
   - Step 3: the line baseline is taken at the write. A null log at the write is VOID. After session ended and a settle, the log is read. The run is VOID with no file or no `canvas-refusal` line. The `engine.source_changed` count covers only `lines.slice(baseline)`.
   - `finally`: writes `out/conditions-baseline-render-trace-<ms>.json`. Kept line: F4's words with `${sessionLogPath ?? "none found"}`.
3. e2e/README.md (F6): :929 and :931 edited in F6's words, with the VOID sentence appended.
4. MANUAL-WALKTHROUGH.md (F5): rows AF2 and AF3a edited in F5's words.
   - The MARK_WITHHELD_NOTICE text was byte-copied from saveProject.ts by a node script (JSON.parse of the constant). Each replacement was asserted to match exactly once.
   - AF3a: "with no Dismiss button" became "neither with a Dismiss button". Both the Step and Expected button numbers are now 2.
   - The S3 case is recorded as an HTML source comment at the end of AF3a's Expected cell. I took "the row's source comment" to mean that, because the Part has no other comment.

WHERE CODE AND DRAFT DIFFER
- Every named line was where the draft put it, at the line or by its text. Differences, all small:
  - conditions.mjs: the draft names :135 and :136, step 1's save-notice check and its S-3 check, "S-3 is absent". I changed the S-3 record's name to "S-3 reads 1 more in Problems". Step 2's record is renamed "S-3 reads 2 more in Problems".
  - baseline: the record-notice check is placed after the session-store wait and settle, not beside the S-5 checks. A late record notice would otherwise be missed. It is still before step 3's write.
  - baseline: `ended` is now read once more after the settle, with the log, so a late condition lands in both the DOM and the log or in neither. The draft only said the log is read after that settle.
  - Early exits (fixture missing, an app already listening) happen before the console handle exists, so they write no trace.
  - F5: I read "insert 'and then the line of MARK_WITHHELD_NOTICE'" as the byte-copied text plus the constant name in parentheses.
- The draft's Clause 12 says the suite only launches. The code agrees.

CHECKS (logs in D:/wt/m5a-logs)
- `node --check` on both suites: rc 0 each.
- `node --test e2e/residencyTrace.test.mjs` from frontends/shell: rc 0, `== 76 passed, 0 failed ==`, 1 test file pass, 0 fail (wk-01.log).
- `npm run verify` from frontends/shell inside a shared hold ("PR A Am 26 worker"): rc 0 (wk-02.log).
  - vitest: 132 files and 1669 tests passed.
  - Also in the log: residency-trace `76 passed, 0 failed`, citation-integrity `30 passed, 0 failed`, and the s5d-verdict, export-elapsed and ADR-index scripts.
  - Disk before the run: C: 41509 MB (floor 40960) and D: 58373 MB (floor 30720).
- Worktree root: `node --test "scripts/plan/*.test.mjs" "scripts/hooks/*.test.mjs" "scripts/evidence/*.test.mjs"`: rc 0, tests 623, pass 623, fail 0 (wk-03.log).
- `node scripts/plan/verify-test-claims.mjs`: rc 0, "PASS — all 901 claimed test(s) across 293 file(s)..." (wk-04.log).
- Extra, from worker.md: `node scripts/plan/verify-quotes.mjs --show-cites` on the four files: rc 1, 21 quotes not found (wk-05.log).
  - All 21 are at MANUAL-WALKTHROUGH.md lines below 2070, human-quoted lines I did not touch.
  - None is on a line I changed.
  - I did not run it on a clean base for comparison, so I cannot say whether it fails there too.

§7 COUNT (class 8, recorded; not shrunk; no record edited)
- conditions.mjs: 28 added and 16 removed (44 changed, net +12) against "about 15 to 20".
- conditions-baseline.mjs: 51 added and 20 removed (71 changed, net +31) against "about 30 to 40".
- By added lines both overrun. By net lines neither does. §7 does not say which reading it uses. The commit message states the added/removed counts and class 8 by the added-lines reading.

COMMIT MESSAGE (whole; git -s appended the Signed-off-by after the trailers)
test: PR A rows C-E2 and C-E1 as Amendment 26 and ADV-2026-11-29-18 item 8 set them (class 9 code, F4 to F7)

Test code and documentation only; no product file changes. Nothing was started or
run: the rows run later, at the port.

- frontends/shell/e2e/conditions.mjs (C-E2-2, F4, F7, C-E-K): the save notices are
  exactly SAVED_NOTICE then MARK_WITHHELD_NOTICE (the latter read from saveProject.ts
  by its exported name); S-3 reads 1 after the save and 2 after the write and pan;
  Problems lists three rows (the top placeholder, SAVED, WITHHELD); the render trace
  is written to e2e/out in the finally of main; the kept line and the header follow.
- frontends/shell/e2e/conditions-baseline.mjs (C-E1-2, C-E1-4, F4, F7, C-E-K): step 2
  is one click on button.filter-clear with S-5 exactly 2 and no .record-notice, then a
  wait for the session store's folder and a settle (VOID at the bound); step 3 reads
  this launch's session log from the app's own log folder (inherited LOCALAPPDATA,
  newestSessionLogSinceLaunch), is VOID without the file or a canvas-refusal line, and
  counts only lines after the write; the render trace is kept; the kept line and the
  header follow.
- frontends/shell/e2e/README.md (F6): the two suite paragraphs.
- frontends/shell/MANUAL-WALKTHROUGH.md (F5): rows AF2 and AF3a; the withheld-mark
  line is byte-copied by script from saveProject.ts; the S3 case is in AF3a's source
  comment.

Section 7 count: conditions.mjs 28 added and 16 removed (line 20 predicted at most),
conditions-baseline.mjs 51 added and 20 removed (line 40 predicted at most). Class 8
at the count by the added-lines reading; the section 7 lines are not edited.

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01JeU7h98xrTorztiep3Zgmg
Signed-off-by: <name> <email>

PUSH
- `git push origin cut/shell-migration-milestone-5-pr-a` ran in its own Bash call: d6c2daf6..f1a32558.
- After fetch, origin/cut/shell-migration-milestone-5-pr-a is f1a32558196209a0e276726501a261fcd5c94cde, my commit.
- `git status --porcelain` is empty.

DEPARTURES AND STOPS
- No stop. No Guardian refusal. No app, e2e, cargo or npm ci was started.
- The only heavy command was `npm run verify`, inside a shared hold, released afterwards.
- I added the `Claude-Session:` trailer from the system attribution reminder beside the `Co-Authored-By` trailer the brief names. The brief neither asks for nor forbids it.
- I read worker.md and every other file only inside D:/wt/m5a, D:/wt/read-1129k and D:/wt/m5a-logs.
- I created one empty throwaway file in D:/wt/m5a-logs by mistake (edit-baseline.mjs) and deleted it at once.
- I left small scratch files under my scratchpad (rx.mjs, mw-edit.mjs). They are outside the repository.
- Observed model: Sonnet 5.5, no override, no context handoff received or produced.
- The four pre-gate classes:
  - No cross-module interface was written. The suites use the existing `newestSessionLogSinceLaunch`, `attachConsole().renderTrace()` and the app's DOM, read at d6c2daf6.
  - Every completion claim above points to a log or to the diff. The rows themselves have not run.
  - The one user-facing text change is in the walkthrough rows. They state the behaviour that Amendment 26 predicts from reading, which no run has confirmed.
  - Reach of assertions: the new checks run only when the rows run at the port. They are syntax-checked and covered by the unit suites only.
