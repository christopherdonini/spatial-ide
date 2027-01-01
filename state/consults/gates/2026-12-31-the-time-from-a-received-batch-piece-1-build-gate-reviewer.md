VERDICT: FAIL — the time to the first complete picture, piece 1, at 805d48e4c, reviewer: blocking findings 1

Branch and commit reviewed: cut/where-the-time-to-the-first-picture-goes @ 805d48e4ccb901f013619d10eb34e807c41dfaa8

REPORT PATH: state/consults/gates/2026-12-31-the-time-from-a-received-batch-piece-1-build-gate-reviewer.md

The split is right, and so is the plain build. The one blocking finding is a figure that the form orders and the script throws away. It takes three edits in place and adds no line.

## Blocking (Evidence)

**B1. The time from the open call to the first stream is neither printed nor kept, and the worker's report does not say so.**
- Section D of the form orders it reported beside the shares, since it holds the first ticket.
- `open(page)` returns it as `from`, but `q6` in `unplaced-rows-timing.mjs` takes only `mark`. The kept file does not hold it either, so it cannot be recovered after the series.
- The shares do not depend on it. Without it the series is short of an ordered figure and would have to be run again.

All three edits are in `q6`:

OLD: `const { mark } = await open(page);` (the one in `q6`, followed by `const why = [];`)
NEW: `const { mark, from } = await open(page);`

OLD: `stamps: { ...stamps, long: t.long }`
NEW: `stamps: { ...stamps, long: t.long, from }`

OLD: `` `first stream to last layers line ${s.control?.toFixed(1)}ms; prevEmitMs ``
NEW: `` `open call to first stream ${(stamps.lines.find((l) => l.event === "stream-issued")?.at - from).toFixed(1)}ms, in no share; first stream to last layers line ${s.control?.toFixed(1)}ms; prevEmitMs ``

I ran `q6` with these edits on a copy of its text and a made-up page. It prints the time and keeps `from`, and the medians are the same. The size stays 217. These are code lines, so they need a narrow read.

## The twelve answers

**1. Is the plain build unchanged? Yes.**
- **Guards:** all three clock reads and the call depend on `isInstrumentedBuild()` and `isResidencyInstrumentEnabled()`. The first becomes a constant false in a plain build, so the code is removed.
- **Hashes:** I hashed the worker's two kept builds again. Each has four files, with the same names and the same hashes. Neither script file of the head build holds the line, the name or the prefix.
- **Check of the built files:** the worker's log shows a pass with 29 identifiers, and the new name is in that list. I built nothing myself.
- **A released user:** no build or state reaches the new clock reads or the line. The release build uses the plain build command. The instrument is switched on only by a test hook, which exists in development and measure builds.

**2. Posture.**
- docs/09: changes nothing.
- How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- What the page may call: changes nothing.

**3. The split: correct against section E.**
- **Begins and ends:** each row's are the form's.
- **One row for each moment:** yes, the first that covers it. All stamps are cut to the whole, sorted, and each stretch goes to the first covering row.
- **By hand and by script:** seven traces cover the eight cases you name; the single batch and the layer build inside a socket callback share one. None differs from my hand figures.
- **A second split of my own,** written from the form's text, against 2,901 random traces: none unequal.
- **The end of the whole:** it finds the last `layers` line and the first drawing after it, as section D says.
- **Touching callbacks:** a line at the shared stamp belongs to both callbacks. That changes no row, because R1 stands above R3, 1 and R4.
- **A batch after the whole:** row 1 then runs to the end and R4 is 0. That is the form's text taken literally.
- **In `decodeBatch.ts`:** `t0` is before `tableFromIPC`, `tLoop` is after the attributes and directly before the loop, and `t1` is read before the line is written. The line's own cost is in R1.

**4. The marks in the page: they reach what they must.** I ran the text of `installWraps` against stand-ins and read the libraries.
- **Socket:** the app creates its socket in one place, for each stream, and adds its `message` listener after the wrap.
- **Frames:** luma looks the function up at each call. The app's own coalescer takes it when the canvas mounts. The canvas is mounted anew at each open, so that is after the wrap.
- **Draws:** luma's pipeline uses four draw calls. All four are wrapped, and a fifth besides.
- **A throw:** the callback is closed, and the throw goes on.
- **What the app could notice:** the socket's `this`, return values, options and the frame handle are kept.
  - `this` in a frame callback becomes the window. Nothing here reads it.
  - A `message` listener could no longer be removed, and one added twice would run twice. The app does neither.
- **Twice after a second open:** no. The wraps go in once for each launch; each open only empties the lists.
- **Marks off:** no wrap is installed and the instrument is never enabled. The script's older recorder stays, as the form says.

**5. Thrown-out opens.** I ran each reason below but one (below the table) through `q6` on a made-up page.

| Reason in section J | Script |
|---|---|
| first connection fails | right; printed by the cell, not in the kept file |
| a wait at its bound | right |
| page hidden | right, also if hidden at the start |
| `batch` without decode line, or the reverse | right, on-arm only |
| no drawing after the last `layers` line | right, on-arm only |
| a mark ends before it begins | right; an unclosed mark is caught too |
| a stream was refused | wider than the form, see below |
| added: no `stream-issued` or no `layers` line | right; there is no whole without them |

The `batch`-without-decode-line reason I did not run through `q6`; the form's test 11 covers it.

- **Wider than the form:** any producer or transport failure is thrown out as a refusal. The form, read strictly, would count such an open. I agree with the reading, since a failed tile leaves no complete picture. The printed reason then says "refused" for something that may be a failure.
- **Counted, though the picture has a hole:** a stream that ends `SinkPoisoned` or `DecodeFailed`. The form does not list these, so the script follows it. The tester must look for them.
- **Printing and bounds:** a thrown-out open is printed with the figures it has and its reason. At most 10 are made again, and the eleventh ends the cell. Failed first connections are counted apart, and the third ends the cell.

**6. The figures.**
- **Median:** `percentileNearestRank` takes the sixth of ten values; I ran it. For 20 values it is the eleventh. The form says only "median", so this is allowed, but the script's output does not say it. It is the upper of the two middle values, so it leans towards the "one third" row and away from the "one tenth" row.
- **Not printed, though ordered by section H or by D and E:** B1; the display rate; row 3 as a whole; row 1 plus R3; the pooled medians of 20; the cell's number; the exe's hash and commit. The worker names the display rate and the pooled medians, not the others. All but B1 can be made from the printed lines or written down by the tester.
- **Overwriting:** yes, a second cell with the same `--out` overwrites `q6-receive.json`. The worker's report says it. The script and the body do not.

**7. The older questions: this holds for the script.**
- By the difference, their trial counts, limits and code paths are unchanged. Only the usage message is new.
- The one test file for the shared reader, `gapKinds.test.mjs`, passes 5 of 5. No test covers questions 1 to 5 themselves.
- **One thing changes under them:** they enable the instrument, so at this head the decoder writes one more console line for each batch in their runs. A later run is not quite like an earlier one. The owed run on P and BA uses the older program and is not touched.

**8. The tests.** Each of the eleven holds what its row of section K names. Every tried change was applied alone and taken back.

| Change | Result |
|---|---|
| form 3, build guard dropped | red |
| form 8, the last drawing taken | red, with 9 and 10 |
| form 9, the cut at the end removed | red, with 10 |
| mine: R3 ends at the next frame, not the next drawing | red (7 and 9) |
| mine: `tLoop` read after the loop, so 2a is 0 | **stays green** |
| mine: a callback that admitted no row counts as owing a drawing | **stays green** |
| mine: row 1 runs to the end, R4 never used | **stays green** |

- The three green ones are gaps in the tests, not faults at this head. The code is right in all three places by my reading, and the split also by my comparison. The first matters most: a later edit could empty row 2a and no test would say so.
- **Is a test from `decodeBatch` into `splitOpen` owed before the series? No.** I passed a line that the real decoder wrote through the split, and it was read. A changed format would throw every on-open out by name. The short run is enough if its on-arm shows a counted open with row 2a above 0.

**9. Size: holds.** 211 added and 6 removed make 217, in eight files. By file, against its ceiling: 8/12, 5/12, 1/1, 7/18, 32/32, 67/70, 60/60, 37/45.

**10. The body and the commit messages.**
- **Body:** each sentence is true or near enough, except the two under Documentation. The corrected place of the listener, line 109, is right.
- **Commits:** each has one sign-off line and one model trailer (Sonnet 5.6), and no email typed in the text.
- The message of 805d48e4c says the kept file holds stamps alone. It also holds stream handles, batch numbers, row and vertex counts and layer counts. The body can carry that correction.

**11. Numbers from outside the repository: none found** in the code, comments, report or body.

**12. CI, at my one reading.** The branch's remote head, as this worktree knows it, is 805d48e4c. The list does not print a commit.
- **Passed:** `no profile path in the range`; `every commit is signed off`; `ported-notices` (twice).
- **Still running:** `typecheck · build · vitest · cargo test` (twice); `tauri build (NSIS, build-only, no signing)` (twice).

## Documentation, to fix before the merge

1. **Body, on the kept file.**
   OLD: `It keeps one file of time stamps.`
   NEW: `With --out it keeps one file for each cell: time stamps, stream handles, batch numbers, and counts of rows, vertices and layers. A second cell with the same folder overwrites it.`
2. **Body, on the split.**
   OLD: `gives each moment of an open to one row`
   NEW: `gives each moment from the first stream to the first complete picture to one row`
3. **`frontends/shell/e2e/README.md`** still says the script holds questions 1 to 5. It would be a ninth file, so I suggest a light batch.
   OLD: `holds the timed runs Q1 to Q5 on a measure build`
   NEW: `holds the timed runs Q1 to Q5 and the receive split Q6 on a measure build`

## Suggestions, not blocking

- Say the rank in the output of `q6Keep`. OLD: `counted opens: first stream` NEW: `counted opens (nearest rank, the upper middle value of an even count): first stream`
- `receiveSplit.test.mjs` has eight lines left. Two short tests would close the second and third gaps of answer 8.

## What the tester must be told, beyond the worker's list

1. The cell's own last line (p50, p95, longest) is the **whole** in an on-cell and the **time to the last layers line** in an off-cell. Never compare those two. For the control, use the "first stream to last layers line" figure, which both arms print.
2. Say in the report that a median is the sixth of ten and the eleventh of twenty. If row 2a's median is near one third or one tenth, give the fifth value too.
3. Give the short run its own `--out`, as well as each cell.
4. The pointer must be outside the window's canvas for the whole cell. A pick draws before the picture does, and would be taken for the first drawing.
5. Search each cell's copied session log for `SinkPoisoned` and `DecodeFailed`. Such an open counts by the script; name it.
6. For an open thrown out as refused, read the log and say whether it was a refusal or a failure.
7. After a failed first connection, the trial number in the kept file is one lower than the printed one. The kept file does not hold the reason an open was thrown out; the printed line does.
8. A cell that ends at its limit still exits 0. Look for its limit line.
9. In the off-arm the in-flight count reads 0, so rest stands on the queue and the 3000 ms. The report must say so.
10. Long tasks are counted only if they lie wholly inside one stretch of row 1. The kept file has them all.
11. The script asks the page for its lines every 100 ms until the first drawn batch, in both arms. That work has no mark, and the control cannot show it.

## What I did not establish

- That question 6 runs against the real app. Nobody has run it; the short run is the proof.
- That the real browser behaves as my stand-ins do.
- How large the marks' cost is.
- Both builds, from my own hand.
- The end of the CI runs still going.

## Files read

- **Whole:** the form; the four rulings; the worker's report; the difference; `receiveSplit.mjs` and its test; `gapKinds.mjs`; `unplaced-rows-timing.mjs`; `stallTrace.ts`; `isInstrumentedBuild.ts`; `coalesceOncePerFrame.ts` below its head comment.
- **In part:** `decodeBatch.ts`, `WorkingCanvas.tsx`, `App.tsx`, `adapterWs.ts`, `candidateArmSession.ts`, `tileViewportStreamManager.ts`, `residencyInstrument.ts`, `watchdog.ts`, `renderTrace.ts`, `residencyTrace.mjs`, `stallObserverRead.mjs`, the data plane's `server.rs`, and the installed deck.gl 9.3.9 and luma.gl 9.3.6.
- **Logs:** the worker's check, hash, build, mutation and dry-run logs.
- **My scripts and logs:** in D:/wt-data/rn-1231/r (`split-cases.mjs`, `wraps.mjs`, `q6-dry.mjs`, `mutate.sh`).

The type check passes, and so do the test files I ran: `decodeBatch`, `stallTrace`, `receiveSplit`, `gapKinds`, `stallObserverRead`. The tree is clean at 805d48e4c, and nothing of mine runs.

Refusals: no call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
