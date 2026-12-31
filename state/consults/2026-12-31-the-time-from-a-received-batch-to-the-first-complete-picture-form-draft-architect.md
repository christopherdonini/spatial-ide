FORM DRAFT, the time from a received batch to the first complete picture, piece 1: five-line form, reviewer alone, 8 files, 250 lines, waits for 469 and 477 no

REPORT PATH: state/consults/2026-12-31-the-time-from-a-received-batch-to-the-first-complete-picture-form-draft-architect.md

Read at e8e583d06cd03ece1d005af04418374602ca34cd. This is a draft. It approves nothing, and I changed no file and ran no build, test or script.

Only `frontends/shell/RESULTS.md` waits for 469 and 477. No code does, on the custodian's word that neither changes `decodeBatch.ts`. I did not see the file lists of the two pull requests. The table in the form's Scope line says what to check before dispatch.

---

## 1. Class of form

**The five-line form with the reviewer alone (governance/AUTONOMY.md section 40 (iii), line 764).**

- The piece is tests, a harness question, and about 24 guarded lines in one module, `frontends/shell`.
- I went through the list of section 40 (ii), line 763. The piece holds none of these:
  - nothing on the wire, no ADR, no CRS, no change to concurrency or cancellation, no security, no persistence format, no licence, no dependency;
  - no new exposure surface: no new hook, and one more console line in instrumented builds only;
  - no stated guarantee changed, no words the app shows, no seam between modules, no release.
- The bound there is 260 changed lines. This form stops at 250.
- If any item of that list turns up mid-piece, the piece stops and comes back under both gates (section 21b, kept by section 40 (i)).

What the repository already has for this work:

| Need | Already there | Missing |
|---|---|---|
| Launch, own store, open, rest, trials, kept file | `frontends/shell/e2e/unplaced-rows-timing.mjs` | one question |
| Layer build span | `[stall-obs] span`, from `watchdog.ts` and `stallTrace.ts` | nothing |
| Batch, ingest, layers, view lines | `renderTrace.ts` | nothing |
| Decoding time | `begin("frame-decode")` and its `end` run, but no line is written | one line |
| Pure split with a Node test | `gapKinds.mjs` splits the gaps between drawings | a split of the time inside them |

So the piece adds one question to an existing script. It adds one new pure file with its test, and no new driver.

---

## 2. The form, ready to commit

Proposed path: `governance/forms/frontends/THE-TIME-FROM-A-RECEIVED-BATCH-TO-THE-FIRST-COMPLETE-PICTURE-PREREGISTRATION.md`

```markdown
# The time from a received batch to the first complete picture, piece 1: where the time goes

Five-line form (AUTONOMY section 40 (iii)). Reported only. Reviewer alone. Committed before any code.

**Authority:** ADV-2026-12-30-33 items 1 to 4; ADV-2026-12-30-34 item 5; ADV-2026-12-31-40 item 4. Plan node: the-time-from-a-received-batch-to-the-first-complete-picture.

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

For this file it is the picture within `MAX_RESIDENT_VERTICES` (2,000,000, `src/.../limits.ts`), if the file passes that limit as its count suggests. It is then **not a picture of every feature**. The report says which of the two it was.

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
| one third or more in **both** on-cells | on this file, build and machine the row loop is the time |
| one tenth or less in **both** on-cells | on this file, build and machine the row loop is not the time |
| anything else, also where the two cells disagree | neither; the table goes to the advisor without a word on cause |

- The hypothesis, not measured before: row 2a takes a large share.
- If another row is the largest, it is named with its share. No piece follows from that by itself.
- If row 2b is larger than row 2a, that is said, since the hypothesis names the loop alone.
- Piece 2 follows from no row of this table. The advisor decides after reading the report.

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
```

**What `frontends/shell/RESULTS.md` holds today, for the filing note:**

- Two tables split a step into query to first byte, first byte to decoded, and decoded to painted. One is in the first dual-arm campaign's section 9. The other is section 6 of the re-measure, `frontends/shell/RESULTS.md:743`.
- For the open, the second table gives means of 149.0, 26.0 and 55.7 ms over 7 trials (`frontends/shell/RESULTS.md:747`).
- They cover **the first batch of each step only**, on a development build. "Painted" there is the first drawing after that batch.
- They hold nothing on later batches, ingest, the layer build, deck's update or the draw.
- The timed runs of 2026-12-28 give, on P, the time from the open to the sentence at rest: 14630.8 and 15342.0 ms at p50 (`frontends/shell/RESULTS.md:1354`). That is a whole with no split, on another file.
- So this piece measures all batches up to the first complete picture, and can be compared with none of these rows.

---

## 3. What the form may not claim

1. That decoding is slow, or that anything is fast. It gives shares, on one file, one machine and one build.
2. What piece 2 would save. A share is not a saving: work taken away also moves the waits around it.
3. Anything on what a person sees. The end is the last draw call, not the card's work and not the screen.
4. That receipt is the network's time or the engine's time. It is what is left over.
5. That the picture holds every feature, where the budget sentence stands.
6. Anything for points, lines, multipolygons, filters, attribute columns, other file sizes, or a move of the map.
7. A docs/08 budget met or missed, or a new row there.
8. A comparison with the older tables of `RESULTS.md`, or with any number from outside the repository.
9. That the rows are right because they add up.
10. That the marks cost nothing. The control bounds their cost for one interval only.
11. Where garbage collection belongs. It falls in the row that was running.
12. A cause for the slow map while it moves. That is another node.

---

## 4. Questions for the advisor

**1. Are one third and one tenth the right marks in section J?**
My answer: yes. They are far apart on purpose, so a cost of the marks of up to 10 percent does not decide the outcome. Between them the advisor reads the table. They are a choice made before any run, not a finding.

**2. Which goes first: this piece's merge, or the timed run still owed for the map that draws slowly while it moves?**
My answer: the owed run goes first, or it uses an exe built before this piece merges. Every question of the script enables the instrument, so a later exe would write one more line for each batch in that run too. If it must be later, its report names the exe and says so. Question 4 itself is not changed.

**3. May the figures stand in the tester's report until 469 and 477 have merged?**
My answer: yes. The report carries all conditions, and the section in `RESULTS.md` follows as a small commit. Holding the runs back would gain nothing.

---

## 5. What I did not read, and what is not certain

**Not read**
- The file lists and the changes of 469 and 477. That `decodeBatch.ts` is free is the custodian's word.
- The installed deck.gl and luma.gl: the checkout has no installed packages. The three facts in section E come from my own knowledge, so the worker checks them first.
- Most of `WorkingCanvas.tsx`, `candidateArmSession.ts` and `App.tsx`. I read the render, ingest, stream and hook parts.
- `residencyTrace.mjs`, `lib.mjs`, and `residency-harness.mjs` beyond search hits.
- Most of `RESULTS.md`; docs/01, 02, 07 and 08 and the ADR texts in this session; the gate reports.
- `run-slice-probe.mjs` beyond its header and search hits. I did not confirm that its count passes with one trial. It also needs a release `slice-host` and the built `canvas-probe`, so the tester's order must include both.

**Not certain**
- `kernel/RESULTS.md:1648` gives 10,493,122 vertices for 100,000 features. Its byte size is 151,987,739, so it is another file. The form's numbers come from the rows with the right size.
- How long the series takes. I know of no run of this file in the app window. If it behaved like P, one open would take about 15 seconds and the quiet time. That is no forecast.
- ADV-2026-12-31-40 was not on main at the head I read. The form cites it, so its filing must land before the form does.
- The ceilings are my estimate. The timing script's 70 lines are the tightest.

**Refusals:** no call was refused by any hook or check.

---

*Filed by the custodian as the architect gave it, unchanged.*
