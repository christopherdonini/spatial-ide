THE QUESTION AT AN OPEN, TURN 2, again at 7b8ccd352e792431bb71d668f47ba1b855ed6839: one file differs yes; own suite 10 of 10; mutated runs red as named 3 of 3, live at once red by its own condition yes; command-bar 15 of 15; a notice from outside none; windows lost none.

REPORT PATH: state/consults/gates/2027-01-01-the-question-at-an-open-turn-2-suites-again-tester-report.md

No notice came in this round that any command of mine was stopped from outside.

## The comparison (no hold)
`git diff --stat bcc429ce3f7fc41f92ac769d0c176b57beb76a54 HEAD`:
```
 frontends/shell/e2e/open-over-changes.mjs | 7 ++++---
 1 file changed, 4 insertions(+), 3 deletions(-)
```
`git diff --name-only`: frontends/shell/e2e/open-over-changes.mjs, and nothing else. One commit: "test: step E8 looks at the buttons before it asks whether the export had ended". The change splits the "ended" check around the check of the first reading, and rewrites the step's comment.

## Hold, program
- Hold asked 12:36:17Z, begin 12:36:20Z, end 12:53:10Z, work rc 0, release rc 0. The floor read above on both drives at the start, after the warm-up, after every run and last.
- Before starting: `dist` (4 files, 10:14:24Z, inside this morning's `npm run build`; no e2e hook name in it) was that of `npm run build`; the measure build's output is in `dist-measure` (11:43:23Z). Debug program 10:20:52.074Z, 92768256 bytes. So nothing was built by hand.
- Warm-up 12:36:21Z to 12:39:36Z, exit 0, "the window stayed: true", ended by its launch's process id.
- **The shell crate was compiled again:** its library and program were written during the warm-up; program time 12:39:23.901Z, 92768256 bytes, sha256 64c3e68d78346553ddd83a949d60e68c96a7ef15e858e07d4b5d65858bf9061d. libduckdb-sys is not among the files written. Why the crate was compiled again is not established.
- That program time held before and after every run below: no change at the first suite or later.

## Own suite
`node e2e/open-over-changes.mjs`, 12:41:23Z to 12:48:46Z, exit 0, 14 "window stayed: true" lines, as printed:
- [E9a] PASS: the buttons shown at 800, at the top at 480, and at the bottom at 800 again
- [E9b] PASS: after a press on the panel's ground the question came at the same end and height, and Keep opened nothing
- [E1] PASS: 26 cells
- [E2] PASS: the block stood over the spot, the second click met no button, and the block went when the pointer left it
- [E3] PASS: the second Recover asked, and Keep sent no recover_session
- [E4] PASS: going on, the outline width that the second session did not set stayed
- [E5] PASS: the open over an applied filter asked, and Keep sent no open_dataset
- [E6] PASS: Recover was disabled while the slow open ran, and enabled at its Cancel
- [E7] PASS: the saved file held the recovered filter, and the next open did not ask
- [E8] PASS: Open: the export's question came off and under the pointer, the second click did not answer it, and no button moved when it went live. Recover at 200 px: the following question was as high as the answered one and covered the pressed spot, and the second click did not answer it

Fixtures' sha256 unchanged. No step was inconclusive; none was run again. The E9a and E9b reading lines are identical to this morning's.

E8 readings:
- Open: answered block 310 px. Follower: both buttons off, spot covered, side bottom, 310 px (256 without the least height), buttons at [21,661] and [21,690]; same after the second click. Live: same places, block 256 px.
- Recover at 200 px: answered 364 px. Follower: both off, spot covered, side top, 364 px (361 without), buttons at [21,327] and [21,356]; same after the second click.

## E8's three mutated runs
Each changed one line of src/layout/PanelQuestion.tsx (numstat 1 1) by one anchored command; `git checkout` after each, head unchanged and status empty. Each ran step E8 alone and exited 1.

**Live at once**, 12:48:50Z to 12:49:25Z. `setOff(within(followed.spot, pointerRef.current) ? followed : null)` became `setOff(null)`.
- "FAIL (E8): E8 Open: straight after the first click: {"ended":false,"question":true,"off":[false,false],"under":true,"side":"bottom","height":256,"without":256,"buttons":[[21,661],[21,690]]}"
- **Red by the check of the first reading, both buttons live.** Answered block 310 px. After the second click: ended true, question false, so the live button was pressed. The Recover cell is not reached.

**No justifyContent**, 12:49:28Z to 12:50:02Z. `justifyContent: place.side === "bottom" ? "flex-end" : undefined` became `justifyContent: undefined`.
- "FAIL (E8): E8 Open: a button moved when it went live"
- Answered 310 px; follower 310 px, both off, covered; buttons at y 607 and 636 while off, 661 and 690 live. The Recover cell is not reached.

**No least height, top end only**, 12:50:05Z to 12:50:56Z, one "window stayed: true" line. `minHeight: off === null ? ...` became `minHeight: off === null || place.side === "top" ? ...`.
- "FAIL (E8): E8 Recover: the following block, 361 px high, is lower than the answered one, 364 px"
- Open passed (answered 310, follower 310, no button moved). Recover: answered **364 px**, follower **361 px**, side top, both off. **The pressed spot was covered** (under true), also after the second click. The answered block is 364 px as in the unmutated run (this morning's mutated run read 385).

## command-bar
`node e2e/command-bar.mjs`, 12:50:59Z to 12:53:04Z, exit 0: OPEN, E-CTRLK, E-SEARCH, E-HELP, E-BARFOCUS, E-REVEAL, E-SLASH, E-FIELD, E-AND, E-REFUSE, E-TOOLONG, E-ADV, E-PANEL, E-SEL, FIXTURES all PASS (14 steps and the fixtures row). It left its app open; ended by launch id 57204 with its children.

## Left running, departures
- At 12:53:28Z: nothing listens on 9223 or 5180, no spatial-ide-shell.exe, the hold released, checkout at the head with empty status.
- My scripts are this morning's copies, changed for the folder, the head, the temp folder and new log names; the hold's body is new. Logs are in D:/wt-data/ask-t2-1231/e8/logs, audit files in e8/audit; this morning's logs are untouched.
- D:/wt-data/ask-t2-1231/e8/tmp already held two files that are not mine, edit.py and msg.txt (written about 12:30Z). I did not open, change or run them.
- Within the time limit and the log bound. No commit, publish or install.

## What this does not show
- Nothing on a release build, and no pictures.
- The other 20 suites and the timing suite were not run at this head; their results stand at bcc429ce3.
- This morning's two open points are untouched: whether the question came in the timing suite, and the panic line in its app log.
- The least-height cell shows the height and not the covering, as the suite's new comment says. The 3 px difference is all that turns it red.
- Panic lines in these development launches: app.log stayed at 0 bytes, so nothing is said of them.

Harness classes: the suites drive the app's window, with opens through its e2e hook and real clicks on the question; every result above is in a log under e8/logs; I wrote no results file; each mutated run reached the assertion it names.

Model: Sonnet 5.6 (claude-sonnet-5-6), no override known to me; my context was compacted earlier in this task's history. No usage figures at hand.

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
