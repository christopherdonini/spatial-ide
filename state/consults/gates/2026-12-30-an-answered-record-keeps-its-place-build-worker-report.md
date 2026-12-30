THE RECOVERY LIST at fb33084df on 822beb6e7: red before 4 of 4, U4 green at the base yes; green after 5 of 5, the two old tests green; mutations red as named 7 of 7; the suite at the head 5 of 5 steps passed; with the change out A1 NOT red as named (red, but the suite read no discard row), A2 red as named; lines 257 of 260, files 3 of 3.

This is the whole report and replaces the interim one.

**STOP for the custodian: A1.** The order names a second `discard_recoverable` row. With the change out A1 failed with `[A1] FAIL (46440ms): expected one discard_recoverable row, ok; saw []`. The second click did reach the second record: no entry was left and the store held 0 record folders (1 at the head). A1 was not green. No rerun, no edit of the test.
Likely cause, from reading ConsolePanel.tsx, not from a run: two like commands in a row are drawn as one collapsed "x2" group, and the Console redraws once per animation frame. My helper `commandRows` expands the group and reads in the same page call, before its rows are drawn. A2's two recover rows are not adjacent, so they were counted. No false green follows (an empty list also fails the assertion). Possible cure, not made: one more read in `commandRows` (1 line, within the ceiling), then the change-out run again.

**Red at the base** (unit file, 4 of 16 failed; U4 and the old tests green)
- U1, U2: `both entries stand, the first with no button: expected [ 2 ] to deeply equal [ +0, 2 ]`
- U3: `while one entry has a button, the answered line stands: expected [ 1 ] to deeply equal [ +0, 1 ]` (an in-between assertion: its end state already holds at the base)
- U5: `after a Discard: expected '' to be '84px'`

**After:** unit file 16/16; with App.recover and App.layout `Tests 45 passed (45)`; typecheck exit 0; verify-test-claims PASS; verify-cites PASS (advised loose references, none in my files); npm run build and the app build exit 0, no DuckDB compile in the cargo log.

**Mutations** (each on the committed tree, taken back, diff empty)
- U1: discard's `answer(..)` line became a filter removing the entry. U1, U3, U5 red; U1: `expected [ 2 ] to deeply equal [ +0, 2 ]`
- U2: the same on the start offer's recover line. U2, U3, U5 red; U2: same message
- U3: `entries.every(answered)` became `entries.length === 0`. U3: `no line is left: expected …(4) to have a length of +0 but got 4`
- U4 discard: `answer` moved outside `if (refusal === null)`. U4: `both buttons stand after a refused Discard: expected [ +0, 2 ] to deeply equal [ 2, 2 ]`
- U4 recover: `if (outcome?.kind === "admitted")` removed. U4: `both buttons stand after a cancelled Recover:` with the same values
- U5: the `style=` least height became a ref that reads after the buttons go. U5: `after a Discard: expected '10px' to be '84px'`
- S7: the two `entry.answered === undefined` conditions on the buttons removed. Both old tests red (`to have a length of 1 but got 2`), also U1, U2, U3, U5
The project offer's recover branch has no mutation of its own.

**Step 6, the suite** (window 1366x768; boxes are x, y, width x height)
Head: RUN-1 PASS, RECOVER PASS, DISCARD PASS, A1 PASS, A2 PASS.
Change out (product file with no diff against base): RUN-1 PASS, RECOVER PASS, DISCARD PASS, A1 FAIL, A2 FAIL.

A1, Layers 260 px. Pressed Discard 20, 325, 161.2x21; click point 100.6, 335.5. Second record before: Recover 20, 425, 165.7x21; Discard 20, 454, 161.2x21.
- Head: the same two boxes after the answer and after the second click. Console: discard 1 (ok), recover 0. Second record's folder still there (1). First click to answer on the page 38 ms.
- Change out: after the answer the one entry left stood at 20, 296 and 20, 325, where the first had been; after the second click no entry. Console as read: discard 0 (see above), recover 0. Folder gone (0). 33 ms.

A2, Layers 200 px, Save project there. Pressed Recover 20, 375, 160x36; point 100, 393. Second record before: Recover 20, 555, 160x36; Discard 20, 599, 160x36.
- Head: the same boxes after the answer and after the second click. Console: recover 1 (ok), discard 0. 162 ms.
- Change out: the second entry moved to 20, 375 and 20, 419; after the second click no entry. Console: recover 2 (ok, ok), discard 0. 130 ms. `[A2] FAIL (46462ms): expected one recover_session row, ok; saw ["ok","ok"]`

**App:** the window stayed in both runs (no call answered that the page or browser had been closed). e2e/out/app.log was 0 bytes before and after each series and is only appended to, so 0 after each launch: nothing said on panics. No app left running (appfree 0 after each).

**Departures from the form or brief:** recover.mjs default watchdog raised from 1,200,000 to 2,400,000 ms (more launches) and its header comment updated; 1366x768 set by `page.setViewportSize`; A1 and A2 each top the store up to two records and each runs whatever the other did. My interim hand-back went out while the build hold and verify-cites still ran, against your rule.

**State:** final head fb33084df; `git status --porcelain` empty (read after the last run). Commits signed with -s, not published: b5c199000 (test), fb33084df (fix). Numstat: recover.mjs 119+6, RecoveryOffer.test.tsx 85+3, RecoveryOffer.tsx 31+13. Nothing of mine runs.
**Self-check:** the two sentences match the form; `DISCARDED_TEXT` and `RECOVERED_TEXT` have product callers inside RecoveryOffer.tsx (lines 208, 227, 236); no cross-module interface changed; A1's change-out proof is the open gap. Model: claude-sonnet-5-6, no override, no context handoff.
**Holds (UTC, 2026-12-30):** build 16:45:34 to 16:49:41; suite at head 16:50:15 to 16:54:55; change out 16:55:04 to 16:57:25.
**Not done:** no A1 repair or second change-out run, no publish, no e2e README, walkthrough or limitation text. Logs under D:/wt-data/dsc-build-1230 (logs, base, head).

REPORT PATH: state/consults/gates/2026-12-30-an-answered-record-keeps-its-place-build-worker-report.md

No call was refused by a hook or check. The harness did decline one send, my second SubagentHandback, quoted whole: "Nothing was sent: an earlier report of yours was already delivered (SubagentHandback delivers one report), so this one did not reach your caller. Stop now."

---

*Filed by the custodian as the worker gave it, unchanged.*
