A MOVE AFTER A CANCEL DURING THE FIRST LOAD, BUILD: PUBLISHED bb7f2c6e788e2e3c5b845b43b6862849559c9333; base 875eae483; commits 2; files 3; lines added plus removed session 23, of them code 9, status words' file 6, tests 180; facts holding 10 of 10; R1 on polygons-100k.parquet, valid 2 of 2 in 4 starts, fault shown 2; tests red on the base as named yes; mutations red as named 7 of 7; vitest exit 0, tsc 0, verify 0; R2 valid 2 of 2 in 2 starts, filled 2; windows lost 0; cites 0, quotes 0, test-claims 0, verify-mutation 0 (the last four are exit codes)

Model observed: claude-sonnet-5-6. Worktree D:/wt/mc-build-1226, branch cut/a-move-after-a-cancel-during-the-first-load-is-filled. ls-remote shows the head above, and status is clean. No pull request. Logs and scripts are in D:/wt-data/mc-build-1226/w.

WHAT TO LOOK AT FIRST
1. The reopen condition that §2.8 proposes for ADR-028 is met, by reading, by the case declared in §2.2 item 5 (see WORDS, clause 6).
2. My driver differs from §5 in one act. It turns the real wheel over the Inspector before the press, because the button stands below the window.
3. In R2 the complete sentence says 10000 features, the same count as the base's stopped sentence at the look's end. I did not look into why the tile's answer added none to the count.

COMMITS
- a183fe25c1ca5f52f9a024d0639a637c166330b3 `fix: shell: a move after a Cancel during the first load is filled`
- bb7f2c6e788e2e3c5b845b43b6862849559c9333 `docs: shell: the recorded mutations of the tests on a move after a Cancel during the first load`

NUMSTAT 875eae48...HEAD, against §7
| File (under frontends/shell/src/residency/) | added / removed | total | ceiling |
|---|---|---|---|
| candidateArmSession.ts | 17 / 6 | 23, code 9 (8 added, 1 removed) | 44, code 9 |
| residencyStatus.ts, comments alone | 3 / 3 | 6 | 8 |
| candidateArmSession.fitAfterMove.test.tsx | 177 / 3 | 180 | 240, stop at 300 |
The term (vii) comment sits on a code line and counts as comment (§7). `git diff --check` exit 0.

FACTS OF §0 at 875eae48 (by reading, paraphrased): all 10 hold.
1 `relinquishFill` drops the wait, cancels the look only with a grid frame, sets `relinquishClearPending`, and sends the still-running variant, which sets `lastEmittedRelinquishedUntiled`.
2 `handleViewportChange` gets `no-frame` and returns.
3 `onTerminal` makes the frame, then re-sends the stopped sentence and clears that flag.
4 The plan block is refused by (iii)/(vii).
5 The flags are cleared at the look's end, by a fresh plan and by a reissue. One point: a session-ended terminal returns before the clear, so the flag may stay true. `onCameraChange` answers `session-ended` before the frame check, so the new block does not run then.
6 The stopped status is sticky, and `candidate-fill-progress` clears it.
7 `isFillComplete` needs `hasPlanned`.
8 The fit enters the wait only with `hasPlanned || pendingViewportChange`.
9 A reissue cancels the debounce and clears both flags.
10 No cancel of the look without a frame.
The worktree form's §10 is empty. Amendment 1 (the base line) I read with `git show` of 34c44d542826a9f7f791a81b61afccf65443cf92 from my worktree.

START
- npm ci (bundle-viewer and shell) and the shell build: rc=0, w-02.
- cargo debug build: rc=0, w-04.
- Warm-up launch: page ready, rc=0, w-08.

R1 (base, no product line changed). Stamps are page-clock ms from the press.
Series 1, w-09 (driver w-05-drive.mjs): base-P-s01..s06 and base-H-s01..s06, all `VOID|no press`, by a fault of the driver, window stayed. By your message they do not count toward the six.
- Start times P: 11:52:10, :21, :32, :43, :54 and 11:53:05Z.
- Start times H: 11:53:16, 11:56:28, 11:59:38, 12:02:48, 12:06:01, 12:09:13Z. Each H start ran to the cap.
- That driver threw away the stamps of a start with no press.

Cause (w-13-diag.log):
- Button box x 1069.2, y 807.8, w 57.5, h 21, so its centre is 1097.95, 818.3 in a window 1280x800, below the window.
- It sits in `aside#region-inspector` (overflowY auto, top 40, bottom 752, scrollTop 0, scrollHeight 824, clientHeight 712).
- `elementFromPoint` there is none, and the click landed on `html`.
- The box did not move from frame to frame. So it was neither a moving panel nor something lying over the point: the point was outside the window.

Series 2, w-17 (driver w-14). Both starts: try 1, point not hitting, wheel +200 over the Inspector; try 2, point 1098.0,706.3 hits `button.filter-cancel` and the listener heard it. Fit before the press. The driver wrote VALID, but the canvas size was never observed (its selector matched nothing), so I do NOT count them as valid. I count them among the six, since they began the case.
| start | "Tile filling stopped" | move line | "Filling stopped" | area requests after | gap |
|---|---|---|---|---|---|
| P-s01 | +5.7, 2649 | +593.2 | +2243.1, 10000 | 0 | 1649.9 |
| P-s02 | +4.2, 2151 | +533.0 | +2369.6, 10000 | 0 | 1836.6 |

Series 3, w-21 (driver w-18, starts numbered from 3). Both VALID, `no reason to void`, window stayed, canvas 668x712 unchanged, one off-map wheel, fit before the press.
| start | "Tile filling stopped" | move line | "Filling stopped" | area requests after | gap |
|---|---|---|---|---|---|
| P-s03 | +5.6, 2649 | +507.1 | +2144.9, 10000 | 0 | 1637.8 |
| P-s04 | +4.5, 2151 | +472.9 | +2286.5, 10000 | 0 | 1813.6 |
The full sentences are:
- "Tile filling stopped — showing N features already loaded; this view's first data load is still running and Cancel does not stop it."
- "Filling stopped — showing 10000 features already loaded; the rest of this view was not loaded."
Tally: `starts=4|valid=2|halt=none`. R1 as predicted. H.parquet was not needed again.

DRIVER
- Made from in/drive-start.mjs (sha256 17af702fb1eea9b4b5f2d03e47afda8794b86d9972d501d0be8e51862ffd28bd).
- Final file: w-18-drive.mjs, sha256 4cdd8b463264e0867726a8a61d398d08a72eda04d4e79fd1fffd21e2ac628acd. Used for R1 series 3 and for R2.
- Earlier: w-05 8a01de32dcdaa6ee397208d321d5e26bf6eef63b324da984d1dfd5849aae12b3; w-14 880aa30476d8ffea3159fbd66d6c67deb8018966b4a14a6a5158db68826b096f.
- Full diffs: w-10-drive.diff (drive-start to w-05), w-16 (w-05 to w-14), w-20 (w-14 to w-18).

Against drive-start (w-05):
- Removed: Apply, the OB runs, drags, pictures, the residency instrument and polls, the Navigate tool click, the process-list timer.
- Added: the page's stamps, one press, one wheel, the rest rule, the §5 judgement, the series.

w-14, changed:
- New `PLACE`, `SETTLE` and `press()`. The place is read before each click. A point that does not hit turns the real wheel (deltaY ±200) over the Inspector. It clicks with `page.mouse.click`, and the press is the first click the listener heard. At most 12 tries or 8 s, each printed.
- Wheel stamps are marked `onMap`.
- A start with no press ends at once and prints its stamps.

w-18, changed:
- `document.querySelector(".working-canvas canvas")` became `document.querySelector("canvas.working-canvas")`.
- Added `if (sizes.length === 0) reasons.push("the canvas's size was not observed");`.
- `base` takes the number of starts already made on P.

Choices §5 does not give:
- one notch of -300 at fraction 0.3,0.3 of the canvas;
- rest: no button, 3 s with no new stamp, at least 10 s after the press and the stopped sentence, cap 180 s;
- a series halts at a valid start that meets a stop of §5 (the driver does not test C4; I read that from the stamps).

TESTS ON THE BASE (w-22, head 875eae48, only the test file changed): rc=1, `5 failed | 16 passed (21)`. N3, N6, N7, E2, P1-P8 and H1-H4 passed. First message of each red test, verbatim (none is a set-up line):
- N1: `AssertionError: one plan from the look's end on: expected +0 to be 1 // Object.is equality`
- N2: `AssertionError: one plan from the look's end on: expected +0 to be 1 // Object.is equality`
- N4: `AssertionError: nothing after the wait: expected 'Tile filling stopped — showing 2 feat…' to be '(the status line shows nothing)' // Object.is equality`
- N5: `AssertionError: the failure is told: expected 'Filling stopped — showing 0 features …' to be 'The map couldn’t load data from this …' // Object.is equality`
- N8: `AssertionError: the partial failure is told: expected 'Filling stopped — showing 2 features …' to be 'Filling has finished for this view, b…' // Object.is equality`

THE CHANGE, product code (candidateArmSession.ts, `handleViewportChange`). `if (outcome.kind !== "planned") return;` became:
```ts
    if (outcome.kind !== "planned") {
      // A move ends a Cancel pressed while no tile frame exists: the look's clean end then plans the shown view. Declared (AUTONOMY section 31), inside the look's ticket round trip: a press while no
      // look holds a handle sets `relinquishClearPending` and not `lastEmittedRelinquishedUntiled`, so a later move is still lost.
      if (outcome.kind === "no-frame" && lastEmittedRelinquishedUntiled) {
        relinquishClearPending = false;
        lastEmittedRelinquishedUntiled = false;
        deps.onResidencyStatusChange?.({ kind: "candidate-fill-progress" });
      }
      return;
    }
```
Comments of §2.2: the `relinquishFill` doc, term (vii), the two flag docs, the comment above `relinquishClearPending = true`, and three places in residencyStatus.ts.

I narrowed the form's wording in the comments, because the code clears only after the still-running variant:
- §2.2 item 4 says a move with no frame clears the stopped sentence too. The comments say one after `untiledStreamStillRunning`.
- The `relinquishFill` doc now opens "After a call that left the first look running".

Test file: `W`, `lookFail`, the optional `options` of the rig's `reissue`, and the nine tests in the new `describe`.

WITH THE CHANGE (w-23: fitAfterMove, candidateArmSession.test.ts, .loadFailed.test.ts, .failedTile.test.tsx, which holds K1-K5): rc=0, `Test Files 4 passed (4)`, `Tests 143 passed (143)`.

MUTATIONS (w-27, scripts w-25 and w-26; all at head a183fe25; each on the one test file, vitest rc=1, then checkout, status `[]`; logs mut-*.log; changed lines mut-*.diff)
| Name | Changed line | Red, by name | Message of the named test |
|---|---|---|---|
| NA | removed the five lines from `if (outcome.kind === "no-frame" && lastEmittedRelinquishedUntiled) {` to its `}` | N1 N2 N4 N5 N8 | N1 "one plan from the look's end on: expected +0 to be 1" |
| NB | removed `!relinquishedReEmitted && // (iii)` and `!relinquishClearPending && // (vii): …` from the plan block | N3, H2 | N3 "no plan from the second press on: expected 1 to be +0"; H2 "no plan: expected 1 to be +0" |
| NC | removed `deps.onResidencyStatusChange?.({ kind: "candidate-fill-progress" });` from the new body | N1 N2 N4 N8 | N4 "nothing after the wait: …" |
| ND | `if (outcome.kind === "no-frame" && relinquishClearPending) {` | N6 | "no status event after the move: expected 1 to be +0" |
| NF | added `if (relinquishClearPending) return;` after `if (stopped) return;` | N7 N1 N2 N4 N5 N8, and existing P4 P8 H3 | N7 "then one plan: expected +0 to be 1" |
| NE1 | removed `cancelViewportDebounce();` in `reissueUnrestricted` | E2 | "no plan while the look runs: expected 1 to be +0" |
| NE2 | the same line became `debounced.cancel();` | E2 | "one plan from the look's end on: expected +0 to be 1" |
Under NF, existing P4 is red at a set-up line ("setup: the move to V was planned, once: expected 1 to be 2"). P8 and H3 are red at other lines.

The OBSERVED lines were written by script (w-28) from those logs, one under each RECORDED line, each quoting its test's title and first message. I added none to H2, which is an existing test.

CHECKS at bb7f2c6e
| Command (in frontends/shell, under the prefix) | begin / end (UTC) | exit | summary | log |
|---|---|---|---|---|
| `timeout 1800 npx vitest run` | 14:04:41 / 14:06:14 | 0 | 156 files, 1942 tests passed | w-31 |
| `timeout 900 npx tsc --noEmit` | 14:06:14 / 14:06:27 | 0 | none | w-32 |
| `timeout 1800 npm run verify` | 14:06:27 / 14:10:15 | 0 | 156 files, 1942 tests passed, then its other checks | w-33 |

R2 (head bb7f2c6e, same driver and file, w-35, rc=0). Both VALID, window stayed, canvas 668x712 unchanged, fit before the press, no "Filling stopped" at all.
| start | "Tile filling stopped" | move line | line empty | area request | complete sentence and button gone |
|---|---|---|---|---|---|
| head-P-s01 | +7.0, 3149 | +588.1 | +783.6 | +1910.6 (one) | +2076.9 |
| head-P-s02 | +3.5, 1656 | +481.6 | +613.2 | +2250.7 (one) | +2417.6 |
- Complete sentence: "Showing all features in view. 10000 features loaded, including any outside the view."
- It came after the area request, at the same stamp as the button's going, so the C4 stop is not met.
- The one request's box, decoded: x 2600003.2 to 2601587.4, y 1199055.8 to 1200640.0.
- The shown view, computed from the view-state line: x 2600064.2 to 2600820.2, y 1199763.6 to 1200569.5. The box covers it.
- The driver does not read which features are resident.
- Tally `starts=2|valid=2|halt=none`.

The first load still ran after the press in every start that had a press. Its end by stamp: base +2243.1, +2369.6, +2144.9, +2286.5; head +1910.6, +2250.7 (the first area request). The driver's press and then move fell inside it. Whether a hand does, these runs do not show. Only the first file was measured. I wrote no walkthrough row.

SCRIPTS (from the worktree root, after the commits)
- `node scripts/plan/verify-cites.mjs`: exit 0, PASS; 329 loose references advised (w-36).
- `verify-quotes.mjs` with the three changed files as absolute paths: exit 0, "1 checked, 1 verified"; it also prints that 2 baseline entries matched nothing, and hash advisories on other files (w-37).
- `verify-test-claims.mjs`: exit 0, 1506 claimed tests in 436 files (w-38).
- `verify-mutation.mjs --base 875eae48… --head HEAD`: exit 0, all 9 new tests named (w-39).

§8, item by item
1 Product code beside the block: no. Both files transpiled without comments (w-40, w-41): residencyStatus is identical, and the session differs only by the block.
2 An app string changed by a byte: no. No string is gone. residencyStatus has none new or changed. In the session, `"no-frame"` is a new literal (the manager's outcome kind, not shown text) and `"candidate-fill-progress"` goes from 4 to 5.
3 A move refused or dropped because a Cancel stands: the change adds no refusal. The declared case of §2.2 item 5 still loses the move, as on the base.
4 A tile request after a press with no later change and no new look: no. H1, H4 and N3 pass.
5 The first look stopped with no frame, or a frame made early: no. `relinquishFill` and the look's end are unchanged; N1's set-up shows no frame before the look's end.
6 A complete sentence over a view no plan asked for: no. N1's `flaws.tiles` is empty; in R2 the box covers the view.
7 The stopped sentence cleared after a failed look with no frame: no. N6 passes, and ND turns it red.
8 An existing test edited: no. The 3 removed lines are the rig's two `reissue` lines and its return list.
9 An ADR-028 line edited, or an unborne clause: ADR-028 is not touched. For the proposed note see WORDS.
10 A sentence shown newly that §2.5 does not list: none seen. The empty line, the complete sentence and the two failure sentences are listed there.
11 A claim of speed or of what a hand meets: none.
12 A product line committed before R1 was recorded: no. w-21 ended 13:03:58Z; a183fe25 is 13:16:21Z. No product line was edited before it either.

WORDS of §2.8, from code at bb7f2c6e
ADR-028 note:
1 Trigger (a move whose wait ended before the first look of an open did was not planned): holds for the base (N1 red). The code also covers a later look while the map has no frame.
2 The move ends the Cancel, and the view is planned once where the look ends clean with a frame, the map has a size and no further Cancel came: holds (`handleViewportChange`, plan block of `onTerminal`), except (a) a press while no look holds a handle, and (b) where a further move still waits at the look's end, that wait plans instead (term viii).
3 The stopped sentence can go before a plan runs, with no completeness claimed: holds (`candidate-fill-progress` reduces to nothing; `isFillComplete` needs `hasPlanned`).
4 A Cancel with no later reported change, and one pressed after it, hold as before: holds (`relinquishFill` unchanged; N3, H1).
5 ADR-006 class 1, no wire change, no performance claim: holds, as no protocol file is touched and the request is the same kind. "What is left (§2.6)" I did not test line by line. "Amendment 3's consequence 5" is a duty to declare on later comparisons, not something code bears out.
6 Reopen condition: **does not hold cleanly.** With a press inside the look's ticket round trip, then a move whose wait ends before the look does, the map reports a view after the last Cancel, the look ends clean with a frame, and no plan asks for it. `emitResidencyRelinquished` leaves `lastEmittedRelinquishedUntiled` false there. The form says by reading that no button is drawn then on an open. I suggest the advisor except §2.2 item 5 by name.
The two narrowings and two supersessions: each holds against the code, the 2026-12-23 one with exception (a) of clause 2. The five quoted passages I searched whole are in ADR-028. "retires itself at that stream's own terminal" is there, split over two lines.
KNOWN-LIMITATIONS:
- Item 64 source comment: both quoted clauses are untrue after, where the move comes before the look ends (second clause: except case (a)). Holds.
- Item 113 bullet: true only where the map is not moved after the press. Holds (N5, N8).
- Item 113 source comment: after a Cancel a pan or zoom now does change what the line says of that load, while no frame exists. Holds.
- Walkthrough L4 (a move is one way the sentence resolves): holds.
- "Items 7, 56, 68, 107 and 110 stay true": not checked clause by clause.

HOLDS AND FLOOR
w/m-01..m-12-hold.txt, in order: install, cargo, warm-up, R1 series 1, diagnosis, R1 series 2, R1 series 3, tests on base, named files, mutations, checks, R2. Each has one `MACHINE_HOLD shared project=SpatialIDE cores=0-15`, one `MACHINE_RELEASED`, "above floor" for both drives before and after, and `floor-end=0`. The app holds also passed appfree. Waits happened; none ended in exit 96-99 or 95. Floor checks outside holds: at the start, about 12:13Z and 12:14Z, and 14:50:37Z, all exit 0. No log passed 50 MB. I stopped no process; the process lists after the app runs showed only my own shells, which I left.

DEPARTURES AND POINTS
- Early in my first run I sent a hand-back whose whole text was "placeholder". My error; it used up that hand-back.
- I did not keep w/report.md. A system note to me forbids writing report .md files. This report and the logs stand in its place.
- The press needed a real wheel turn over the Inspector, an act §5 does not name. So the press is not at the button's first frame.
- The driver also stamps canvas sizes and click and wheel events.
- In the R1 series 1 call, a `stat` and a `git status` stood between `cd` and the hold.
- The app.log copies from the runs I looked at are 0 bytes, so there is nothing of the app's stderr to show.
- Commit trailers carry the Co-Authored-By line and the session line, as the harness's attribution note and recent commits do.

REPORT PATH: state/consults/gates/2026-12-26-a-move-after-a-cancel-during-the-first-load-is-filled-build-worker-report.md
Refusals: one, from the SubagentHandback tool, on my stop report in my first run: "Nothing was sent: an earlier report of yours was already delivered (SubagentHandback delivers one report), so this one did not reach your caller. Stop now." No other call was refused.

---

The custodian's note, not the worker's words: filed as handed back, unchanged. The custodian compared by command the head, the published branch, the empty status, the sizes per file, the printed totals of the runs, the red tests of the seven mutations by name, the results the driver printed for the starts of R1's last two series and of R2 with the sentences of R2, and the driver's hash, and ran the check of the recorded mutations again: each as the report says. Its point on clause 6 of the note at ADR-028 goes to both build gates and with their clause tables to the advisor.


