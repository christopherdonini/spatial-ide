# The time from a received batch to the first complete picture, piece 1: where the time goes

Five-line form (AUTONOMY section 40 (iii)). Reported only. Reviewer alone. Committed before any code.

**Authority:** ADV-2026-12-30-33 items 1 to 4; ADV-2026-12-30-34 item 5; ADV-2026-12-31-40 item 4; ADV-2026-12-31-47. Plan node: the-time-from-a-received-batch-to-the-first-complete-picture.

**Scope:** eight files, at most 250 changed lines in all, insertions plus deletions, this form not counted. Sections A and B.

**Change:** one guarded console line in the decoder, one new question in the timing script, one pure split. Then one series of runs, reported. Nothing a user sees changes and nothing the app does changes. Sections C to J.

**Tests + mutation:** section K.

**Out-of-scope:** a faster decoder (piece 2, named here and nothing more: it gets a form only after the advisor has read this piece's report, and only if the report shows the time is there); any line of `WorkingCanvas.tsx`; any change to the engine, the kernel, the protocol or the residency limits; a docs/08 row; a performance claim; a threshold on a time; pans and zooms; points, lines and multipolygons.

Security posture: (a) what the app exposes: nothing changes; (b) how the data plane admits a consumer: nothing changes; (c) what the page may call: nothing changes.

## A. Files and ceilings

| File, under `frontends/shell/` | What | Lines at most |
|---|---|---|
| `src/canvas/decodeBatch.ts` | three clock reads and one call, guarded | 12 |
| `src/diagnostics/stallTrace.ts` | `emitDecodeLine` and its comment | 12 |
| `e2e/checkDistClean.mjs` | the new name in `INSTRUMENT_IDENTIFIERS` | 1 |
| `src/diagnostics/stallTrace.test.ts` | test 1 | 18 |
| `src/canvas/decodeBatch.test.ts` | tests 2 to 4 | 32 |
| `e2e/unplaced-rows-timing.mjs` | question 6, `--marks on` or `off`, the page wraps, the kept file | 70 |
| `e2e/receiveSplit.mjs` (new) | the split, pure: no page, no clock | 60 |
| `e2e/receiveSplit.test.mjs` (new) | tests 5 to 11 | 45 |
| **All** | | **250** |

At 250 lines the piece stops and says so. It does not go on to 260.

## B. What waits for pull requests 469 and 477

| File | Waits? |
|---|---|
| `decodeBatch.ts` | no |
| the seven other code files of section A | no, if neither pull request changes them; the custodian checks both lists before dispatch |
| `WorkingCanvas.tsx` | not touched |
| `RESULTS.md` | yes, both change it |

If one of the seven is in a list, only that file's part waits. If it is `stallTrace.ts`, the line is written from `decodeBatch.ts` itself.

The figures go into `RESULTS.md`, in a section of their own with all conditions, in a small commit after both have merged. Until then the tester's report under `state/consults/gates/` holds the same table and the same conditions. The report is the evidence; the section copies it.

**Both ways, as to what the marks can do:**

- With no line in the app: today's marks and the page wraps time the whole socket callback. Decoding and ingest cannot be told apart. The figure is only an upper bound for decoding.
- With one line in `decodeBatch.ts`: decoding alone, and the row loop inside it. This form takes this way.
- With a line in `WorkingCanvas.tsx`: the start of the draw would be marked by the app. That would wait for both pull requests. It is not needed: the script takes that moment in the page.

## C. The new line

In `decodeBatch`, only where `isInstrumentedBuild()` and `isResidencyInstrumentEnabled()` both hold, the page clock is read at three moments:

- `t0`: at entry, before `tableFromIPC`;
- `tLoop`: just before the loop over the rows;
- `t1`: just after that loop.

Then one call writes one string: `[stall-obs] decode stream=<handle> seq=<n> t0=<ms> tLoop=<ms> t1=<ms>`. It uses the private `emit` of `stallTrace.ts`, so its cost joins the sum carried as `prevEmitMs`.

- A batch that is refused throws and writes no line.
- The plain build holds none of this. `check:dist-clean` proves it by the new name.
- The attribute table calls the same function. The stream handle tells them apart, and the table stays closed in every run.
- The line kind is new. `spansOf` in `gapKinds.mjs` and `stallObserverRead.mjs` match other kinds only, so both read what they read today.

## D. First complete picture, and the whole

**The first complete picture** is the first drawing after the last `layers` line of the open. It is known only afterwards, at rest. Rest is the script's `rest()`: `residencyInFlightStreamCount` at its floor; `residencyQueuedTileCount` at 0, or a queue that is paused at the budget; and no new render-trace line for 3000 ms. The status text at rest is written down.

For this file it is the picture within `MAX_RESIDENT_VERTICES` (2,000,000, `src/canvas/limits.ts`), if the file passes that limit as its count suggests. It is then **not a picture of every feature**. The report says which of the two it was.

**The whole** begins at the first `stream-issued` line after the open call. `startStream` has just returned there. It ends at the end of the last WebGL draw call of the first complete picture. The time from the open call to that beginning, which holds the first ticket, is reported beside and is in no share.

Every batch in the whole counts, first look and tiles, also a batch whose rows are later let go.

## E. The spans

All marks are taken in the page's main thread, on the page clock. `startStream` in `adapterWs.ts` hands each batch on inside the socket's `message` callback, so decoding, ingest and the trace lines run there.

Every moment of the whole goes to exactly one row: **the first row that covers it**, from the top.

| Row | Begin | End | Where it runs |
|---|---|---|---|
| **2a. Decoding: the row loop** | `tLoop` | `t1` | socket `message` callback |
| **2b. Decoding: opening the message, attributes** | `t0` | `tLoop` | the same |
| **3a. Layer build** | `t0` of `[stall-obs] span` (phase `layer-construct`, all of `render()`) | its `t1` | a frame callback; for the first batch the `message` callback |
| **3b. deck's update** | start of the frame callback that draws | first WebGL draw call in it | frame callback |
| **4. Draw** | first WebGL draw call in that callback | end of the last one in it | the same |
| **R1. Rest of the socket callback** | start of the callback | its end | `message` callback |
| **R2. Rest of the frame callbacks** | start of a frame callback | its end | frame callback |
| **R3. Waiting for a frame** | end of a socket callback that admitted a row, or end of a layer build | start of the next callback that draws | nothing measured runs |
| **1. Receipt** | everything not covered above, up to the start of the last socket callback that brought a batch | | nothing measured runs |
| **R4. After the last batch** | everything not covered above, after that | | nothing measured runs |

- Row 3 as a whole is 3a plus 3b. It holds `Deck.setProps`, the layers' own update and the triangulation.
- R1 holds the parsing of wire frames, `withinAttributes`, `ingestTileBatch`, `Int32Array.from`, the trace lines and the credit sent back.
- R1 to R4 are **the remainder**. It is reported row by row and never added to one of the four spans.
- Receipt is what is left over. It holds waiting for bytes, waiting for the tickets of tiles, and any page work that carries no mark. Two figures bound it: row 1 alone, and row 1 plus R3. Beside it the script gives the browser's long tasks (50 ms or more) that fall inside row 1, as a sign of work without a mark. If the browser gives no long tasks, the report says so.
- Bytes that arrive while the main thread is busy are not seen. That time is in the row of the work that ran.
- Row 4 is the page issuing the draw. It is not the graphics card's work and not light on the screen.
- The rows add up to the whole by construction. That sum shows no error in the split; only the tests do.

**How the page moments are taken.** Before the first open, the script wraps in the page: `WebSocket.prototype.addEventListener` for `message`, `window.requestAnimationFrame`, and the draw functions of `WebGL2RenderingContext.prototype`. For each callback it keeps start, end, and the first and last draw. These are wraps in the script's page, not in the app.

**Before any code** the worker confirms three things in the installed `@deck.gl/core` 9.3.9 and its luma.gl, and gives path and line for each in the report:

1. the frame loop looks up `requestAnimationFrame` at each call, so a later wrap is seen;
2. draw calls go through the context's prototype;
3. in the frame callback the layers' update comes before the first draw call.

If one is not so, the worker stops and hands back. No other way is tried.

## F. Build

The figures come from the **measure build** (`npm run build:measure`) at the piece's candidate head, named by commit and by the exe's sha256. A development build runs React effects twice and is not minified. In `RESULTS.md` its first-pixel times differ from the measure build's by a large part, on one trial each. A development figure is worth nothing for a share. It may show that the script ends, and it is not reported.

## G. The file

- Name: `polygons-100k.parquet`, in `target/fixtures/slice-budgets/`.
- Size: 151,812,642 bytes.
- Hash, sha256 9ecd79242ac7d99e09f1989c8c124fd53dcd697689546ec6013949f806ca6043. `engine/tests/lod_tier_builder.rs` holds the same size and hash.
- Rows and vertices expected: 100,000 and 10,467,093 (`kernel/RESULTS.md`, the rows that carry this byte size).
- It is **not** the `P.parquet` of the timed runs of 2026-12-28, which has another hash. The script is called with `--as POLY100K`, never `--as P`.

Before the first cell the tester checks the size and the hash. The tester then counts rows and vertices with `kernel/scripts/run-slice-probe.mjs`: `--data` this file, `--viewports "full="`, `--trials 1`. It reads the file through the kernel and writes `rows` and `vertices`. If size, hash, rows or vertices differ from the lines above, no cell starts and the tester hands back. No time from that count is reported.

## H. Runs and conditions

- Four cells, each its own launch, in this order: **on, off, off, on**. Each is one warm-up open and 10 counted opens, so 20 counted opens for each arm.
- **On:** the residency instrument is enabled, and the page wraps are in.
- **Off:** the instrument is never enabled in that launch, and there are no page wraps. Only the script's existing recorder is in. The in-flight count then reads 0, so rest stands on the queue and on the 3000 ms alone. The report says so.
- Window size as the app opens it (1280 by 800 in `tauri.conf.json`), not touched; canvas size, pixel ratio and display rate written down. The pointer stands outside the canvas. Default style, no filter, no attributes, table closed, no project.
- One shared hold over all four cells. Nothing else of this project runs.
- Load, as in the runs of 2026-12-28 (ADV-2026-12-27-69): before the first cell a quiet reading taken outside any hold; before each later cell an average under 10 percent, at most 5 of 60 samples above 25 percent, our own hold only, and no booking. A cell without these waits.
- `--short` once before the first cell, to show that both arms end. No figure of it is a result.

**Written down for each open:** arm, cell, trial; the whole; each row of section E in ms and as a share; batches, rows and vertices decoded; vertices held at the end; the status text; and whether it counted.
**For each cell:** exe commit and sha256, script commit, the command, the load reading, start and end time.
**Kept with `--out`** in one file, `q6-receive.json`: the stamps. It holds no path, no coordinate and no value of a row.

**Beside, with no conclusion drawn:** how many batches added no row, let a tile go, or were over the limit; batches decoded after the first complete picture, with their time; the row loop as a share of the time in which the page was at work (rows 2, 3, 4, R1, R2).

**The three quantities of ADV-2026-12-30-34 item 5:**

| Quantity | Today's marks | Here |
|---|---|---|
| Number of layers | `layerCount` on the `layers` line | taken: the largest, and the last |
| Moves of the origin | a change of `originX` or `originY` between `view-state` lines | taken: the count for each open |
| Fresh batches for each pan | `viewport_query` and `batch` lines within a step | not taken: these runs have no pan |

The third costs no code. Question 4 of the same script already keeps those lines for each step with `--out`. It costs one more cell, or a second reading of a kept file.

## I. What the marks cost

1. The lines carry their own cost: the sum of `prevEmitMs` for each open.
2. **The control:** both arms have the time from the first `stream-issued` line to the last `layers` line. The medians of the 20 on-opens and of the 20 off-opens are compared.
   - They differ by at most 10 percent of the off median: the shares may be read.
   - They differ by more: the table is reported, and no sentence of section J is said.
   - The two off-cells differ from each other by more than the arms do: the report says that the cost cannot be seen above that spread.
3. The control does not show the cost of lines every measure build writes in both arms.

## J. What each outcome means, set before any run

The figure is the median, over the counted opens of an on-cell, of row **2a as a share of the whole**. Row 2 as a whole stands beside it. Shares only; no wall-clock target.

| Row 2a | What is said |
|---|---|
| one third or more in **both** on-cells | on this file, build and machine the row loop takes one third or more of the time from the first stream to the first complete picture |
| one tenth or less in **both** on-cells | on this file, build and machine the row loop takes one tenth or less of that time |
| anything else, also where the two cells disagree | neither; the table goes to the advisor without a word on cause |

- The hypothesis, not measured before: row 2a takes a large share.
- If another row is the largest, it is named with its share. No piece follows from that by itself.
- If row 2b is larger than row 2a, that is said, since the hypothesis names the loop alone.
- Piece 2, by ADV-2026-12-31-47 item 2, which sets the human's condition before any run: it may get a form only where the first row holds and the control of section I lets the shares be read. Where the second row holds, it gets none. In between it gets none on this report, and the table goes to the human.

**An open is thrown out when:** the first connection fails; a wait of the script reaches its bound; the page was hidden; a `batch` line has no decode line, or the reverse (on-arm); no drawing follows the last `layers` line; a mark ends before it begins; or a stream was refused. **A cell is thrown out when:** the load condition was broken, or something else of the project ran.

- Each thrown-out open or cell is listed with its reason, and its figures where it has any. It is never dropped in silence, and never thrown out for its time.
- It is made again, at most 10 opens for each cell and one cell for each arm. Past that the series ends and is reported as it stands, with no sentence of the table above.
- A third failed first connection in one cell ends the cell, as the script does today.

## K. Tests, each with its mutation

| # | Test | Mutation that must turn it red |
|---|---|---|
| 1 | the decode line is one string with stream, number and the three times in order, and matches no filter for `[render-trace]` | `tLoop` and `t1` swapped |
| 2 | with the instrument enabled, one decoded batch writes one decode line, with its own handle and number, and `t0` to `t1` do not run backwards | the call removed |
| 3 | with the instrument not enabled no line is written; in a build that is not instrumented neither | one of the two guards dropped, each alone |
| 4 | the decoded batch is equal with the instrument on and off: ids, parts, part rows, counts, attributes | the attributes left out where the guard holds |
| 5 | where two marks cover one moment, it counts once, in the upper row | the order of two rows swapped |
| 6 | a layer build inside a socket callback is row 3a, not R1 | the layer build given to R1 |
| 7 | time with a drawing owed is R3, not receipt | R3 left out |
| 8 | the whole ends at the first drawing after the last `layers` line, not at the last drawing | the last drawing taken |
| 9 | a batch decoded after the end is counted beside and is in no row | the cut at the end removed |
| 10 | the rows add up to the whole | R2 left out of the sum |
| 11 | a `batch` line with no decode line marks the open as thrown out | the check removed |

- Tests 1 to 4 run in `npm test`. Tests 5 to 11 are plain Node tests run by hand, `node --test e2e/receiveSplit.test.mjs`, as `gapKinds.test.mjs` is.
- Each mutation is applied alone, its test run, then taken back. The report gives the changed line and the failing output of each.
- `npm run build`, then `check:dist-clean`, shows that the plain build holds neither the line nor the name.
- A split that passes tests 5 to 11 is still made from marks of our choosing. The short run is the end-to-end proof that the real lines have the shape the split reads.

## L. What stops the piece

A fact of section E that is not so; a needed line in `WorkingCanvas.tsx`; 250 lines; a trace of the line in the plain build; or an item of AUTONOMY section 40 (ii). The worker hands back and does not work round it.

## M. Amendments

### Amendment 1, 2026-12-31 (class 1, post-result, closing): pull request 545 at 02250966df01e57c78267e16d6e57297e5af83d8

- **Size:** 219 lines added plus removed in eight files, by `git diff --numstat` from e546fbd13; the ceiling is 250 lines and eight files.
- **FAIL in all: one,** the reviewer's first gate (`state/consults/gates/2026-12-31-the-time-from-a-received-batch-piece-1-build-gate-reviewer.md`): the time from the open call to the first stream, which section D orders, was neither printed nor kept, and three gaps in the tests were named. Both are closed at 02250966d. The same reviewer read that head: PASS WITH NOTES, nothing blocks (`state/consults/gates/2026-12-31-the-time-from-a-received-batch-piece-1-second-gate-reviewer.md`).
- **The series of runs comes after the merge,** by ADV-2026-12-31-82 (`state/directives/2026-12-31-advisor-ruling-adv-2026-12-31-82-the-receive-paths-instrument-may-merge-before-its-timed-series.md`): the piece is the instrument, and its figures were never part of the merge. Nothing else of the form changes. The node stays open until the figures stand in `RESULTS.md`.
- **The short run** of section H is done, in a shared hold, at this head (`state/consults/gates/2026-12-31-the-time-from-a-received-batch-piece-1-the-series-part-1-tester-report.md`): both arms ran to their end against the real app; every figure that the form orders is printed and stands in the kept file or in the saved output, which part of them in which the report says; after a plain build `check:dist-clean` passes. No figure of it is a result.
- **What it showed beside that:** section D expects the first complete picture to be bound by `MAX_RESIDENT_VERTICES`, or else to be every feature. It was neither. The open stayed under that limit and drew the features of the opening view alone. So every share of the series speaks of the opening view of this file, not of all its rows, and the series' report says so beside each table.
- **A gap in the tests, known and left:** a change that reads `tLoop` before the attributes are copied stays green, and would move time from row 2b to row 2a. At this head the reading stands directly before the loop.
- **Main was not taken in:** none of the eight files has changed on main since e546fbd13.
- **Posture,** by both gates and by the form: nothing changes in what the app exposes, in how the data plane admits a consumer, and in what the page may call.
- **CI at 02250966d:** eight rows, all green. The shell's type check, build and tests: jobs 164216086027 and 164216069132; the installer builds: jobs 164216086533 and 164216069823; the sign-off: job 164216086323.
