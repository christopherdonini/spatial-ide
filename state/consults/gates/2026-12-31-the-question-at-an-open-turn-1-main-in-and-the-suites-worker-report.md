TURN 1 OF THE QUESTION AT AN OPEN, main in at e8e583d06, head 17323b559: open-over changes (E1, E2) RED; E1-mutated, E2-mutated, recover, selection and reopen NOT RUN
REPORT PATH: state/consults/gates/2026-12-31-the-question-at-an-open-turn-1-main-in-and-the-suites-worker-report.md

## The state at the red
- **App at the red:** still up as far as the suite shows. Its own line after the failure reads `debug port answers: true`. I did not read the process at that moment.
- **Exit code:** none was read. The suite never stopped that app.
- **As the run ended (15:11:54Z):** 0 app processes, and the debugging port did not answer. Now the same, port 5180 does not answer either, the tree is clean and no hold of mine stands.

The suite's own lines:

    FAIL (E1 E2): page.waitForFunction: Timeout 90000ms exceeded.
    debug port answers: true
    fixtures' sha256 unchanged: 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46 fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49

My wrapper then printed `LIMIT of 3600 s reached: the tree of node 19892 ended, taskkill exit 128`. I cannot explain the 128.

**Where it failed**
- The only 90 000 ms wait in the suite or `lib.mjs` is in `launch()`. It waits for `.app-header` and the `openPath` hook.
- It was E1's fifth launch (one entry, 260 px, 1280x800). That launch's store line printed and its `launch ...` line never did.
- Four sessions before it completed, each with `window stayed: true`: 200 px at 1366x420, 1366x768 and 1280x800, and 260 px at 1366x768.
- That is 8 of E1's 26 cells. E2 was not reached.
- Those 8 cells' measured boxes, heights, bar, gap and line counts equal order 8's at b638665dc, compared by script.

**Why the run then hung (a fault in my suite)**
- `launch()` threw after the app had been spawned, so `withApp` never received the session.
- The `finally` block stopped the previous session again, not the new one. The app stayed and node did not exit until my limit.
- I changed nothing in the suite.

**Seen in this run, not explained**
- **Export endings in the 8 cells:**

| Ending | This run | Order 8's passing run |
|---|---|---|
| Cancel pressed, cancelled | 3 | 24 |
| Cancel pressed, refused `publish.cancelled` | 1 | 1 |
| No Cancel button at the press, ran to success | 4 | 2 |
| Total | 8 | 27 |

- **Export times in the audit log:** each completed export here took 269 to 272 s from intent to success. The two in order 8's passing run took 104 and 101 s. My earlier runs today range from 97 to 263 s.
- **Rebuild in hold 2:** the executable in my target carries the time 14:16:31Z, so the first launch wrote it again after my build (14:10:33Z). The run began at 14:11:48Z and the attach limit is 300 s.
- **Machine load:** a status reading at 15:14Z, after my release, said not quiet. It says nothing about the run itself.

I draw no claim about speed or cause. Nothing here tells a product fault from a page that was slow to come up. There is no capture of the page, `app.log` is 0 bytes and the audit log has no line after 14:43:29Z.

## Part A: main came in
- **Commit:** 17323b559e059837217e4b266b1078f636ec9ee6, parents b638665dc and e8e583d06, message `chore: take main in at e8e583d06`. It is signed off, carries the Claude Sonnet 5.6 trailer and is not published.
- **Conflicts:** `KNOWN-LIMITATIONS.md` only. The walkthrough merged by itself.
- **Change 1:** my limitation is item 133, at the end of the file after main's item 130. Its words and source comment are the branch's item 130 except for the number.
- **One added line the order did not name:** a blank line and this column-0 comment before item 133, main's own convention so that it renders as 133: `<!-- A line at column 0, so that item 133 starts its own list and renders as 133 (as for item 42, PR #215 gate 1, D-2). -->`
- **Change 2:** the fourteenth bullet of item 76 is removed.

**Item 76's source comment**
One line changed. It is 9861 bytes before and 9471 after, so I give the removed span instead of the whole line twice. A script checked that the line after equals the line before minus this span, with nothing added.

Removed, with the space after it:

> Bullet 14 is the advisor's wording under the same delegation with the reviewer's corrections, ruled in ADV-2026-12-30-35 item 3 and ADV-2026-12-31-01 items 1 and 2; its figures at 200 px and 260 px, its clause on what the press opens while the question stands, and its last sentence are the reviewer's (state/consults/gates/2026-12-31-light-lane-batch-6-three-places-of-words-reviewer.md).

- Before, the line ended `..., and stands unchanged. Bullet 14 is [the sentence above] -->`.
- After, it ends `..., and stands unchanged. -->`.

No other clause speaks of bullet 14.

**The number 130, and part AR**
- None of the turn's files, the form, part AR, the suites' README, tests or comments uses 130 for my item. The one hit among added lines was the item itself, now 133.
- The message of commit 0fb429f88 says "Item 130 is new". It stands as written.
- Part AR is still free. Main's last part is AQ.

**Size**
`git diff --numstat e8e583d06...HEAD` gives 790 lines added plus removed in 18 files. The ceiling is 797.

**Checks, no hold**

| Check | Result |
|---|---|
| `git diff --check`, tree and `e8e583d06...HEAD` | exit 0 |
| Type check | exit 0 |
| The turn's 4 unit test files | exit 0, 52 of 52 |
| `verify-cites` on `KNOWN-LIMITATIONS.md` | exit 0, PASS |
| `verify-cites` on the walkthrough | exit 0, PASS, 1 advisory |

The advisory is not gated and is main's own text: walkthrough line 915 cites lines 1188 to 1194 of `governance/DECISIONS-PENDING.md`, which has 557.

## Part B
**Paper check (item 6):** main changed none of the files the suite's values come from. It changed `engine/src/stream.rs`, kernel tests, scripts, the tile residency and streaming files of the shell, `failed-connection.mjs`, `recover.mjs` (the failure message of `waitForRows`), `RESULTS.md`, the walkthrough and the limitations.

**Holds** (the floor held each time it was read)

| Hold | Begin | End | What happened |
|---|---|---|---|
| 1, build | 14:01:48Z | 14:11:01Z | `npm run build` exit 0, `cargo build` exit 0 |
| 2, open-over | 14:11:38Z | 15:12:37Z | red; the mutated runs were not started |
| 3 and 4 | not taken | | |

**clang-cl, one departure from the order:** DuckDB was not compiled in this build, so the build log has no `CXX` line. I read the cached output of the `libduckdb-sys` unit this build uses, written 2026-12-26 in my target. Its `CXX_x86_64-pc-windows-msvc` lines all read `Some(clang-cl)`.

**Runs**

| Run | Begin | End | Exit | Its PASS lines | Its FAIL lines |
|---|---|---|---|---|---|
| open-over, whole | 14:11:48Z | 15:11:54Z | 124 (my limit) | 0 | 1 |

- **Window:** it stayed in the four completed sessions. The fifth has no line.
- **Panic lines:** the run wrote nothing to `app.log`, so nothing can be said about them.
- **Closed page:** no call answered that the page or browser had been closed.

## Before a gate
- **Interfaces:** this order wrote no code beyond the merge. The type check and the 52 tests pass at this head.
- **Evidence:** the removal of bullet 14 rests on E1, and at this head only 8 of 26 cells ran. The whole E1 pass on record is order 8's at b638665dc.
- **Messages:** item 133's words are unchanged from the branch.
- **Required tests:** E1 and E2 did not reach their ends at this head, and neither mutation was run here.
- **Model:** claude-sonnet-5-6, no override seen.
- **Context:** it was compacted several times, once during this order after hold 2 ended and before I read its output.

## Not looked at
- The cause of the failed wait.
- The app's own log folder, which I did not open.
- The walkthrough steps by hand.
- The recover, selection and reopen suites at this head.
- macOS and Linux.

## Files
- `D:/wt-data/ask-t1-1231/m9/run-open-over/` (`output.log`, `audit.jsonl`, `app.log`, `tauri.e2e.conf.json`)
- `D:/wt-data/ask-t1-1231/m9/hold1.log`
- `D:/wt-data/ask-t1-1231/m9/hold2.log`
- `D:/wt/cutarea-build-1227/frontends/shell/e2e/open-over-changes.mjs`

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
