COVERING P-B STAGE B: PUBLISHED f646f76c1f2478cf2337d33b4fdb8550172d78ea; stage A 050e54d8a; commits 3; fixtures 3 of 3, hashes equal twice yes; suite green; steps red at the base as predicted 5 of 5; mutations red as named 1 of 1 (M1 at E3); timing script ends yes; items 31 and 56 untouched yes; files 46 of 51; product 414 of 520; tests 2252 of 2,430; typecheck exit 0; unit tests exit 0; build exit 0; cites exit 0; quotes exit 0; test-claims exit 0; verify-mutation exit 1 (11 misses, all P-A's tests; see below)

**Read first**
- **Floor stop.** I stopped at about 2026-12-27T13:15Z with D: under its floor. The custodian made the room.
- **verify-mutation.**
  - The default base exits 1 with 11 misses, all P-A's Rust tests: 7 in engine/tests/unplaced_rows_statement.rs, 2 in engine/tests/unplaced_rows_timing.rs, 2 in kernel/tests/unplaced_rows_skp.rs.
  - With `--base 4667f654b... --head HEAD` it exits 1 with 5 misses, all in scripts/plan/verify.test.mjs, which main brought.
  - None of either list is a stage A or stage B test. I changed nothing for them.
- **Over a §7 row (class 8, no ceiling passed).**
  - Generators: 253 against 110.
  - Timing script: 309 against 180. The suite, timing and console row is 541 against 515.
  - MANUAL-WALKTHROUGH: 28 against 24.
  - Stage A's new session test: 1006 against 610.
  - Tests in all (2252) are over §7's original 2,200 and under Amendment 4's figure as your brief gives it.

**Commits** (on 855c08884)
- 841481ab86e5e33b097ca0dbf60784621fc4e2fa, `test: shell: the unplaced rows end to end, on a clean and a counted file (covering-shell-half-the-file-statements-rows-held-across-views-and-the-count-shown)`
- 4bc5056c5ed2058eabdf2c2fc87c90fc022b2f69, `docs: the unplaced rows: the limitations, the walkthrough and the kernel's readme`
- f646f76c1f2478cf2337d33b4fdb8550172d78ea, `test: the unplaced rows: the recorded mutations of the end-to-end step and the generators`
- `ls-remote` shows f646f76c1; `git status --porcelain` is empty. No pull request opened.

**Numstat** (4667f654b..050e54d8a plus 855c08884..HEAD, added plus removed)

| Area | Files | Lines |
|---|---|---|
| Product (counts protocol/skp/SKP-V0.md) | 14 | 414 |
| Tests | 27 | 2252 |
| Documents and package.json | 5 | 72 |
| All | 46 | |

My own parts: suite 230, timing 309, generators 253, console.mjs 2, package.json 2, e2e README 15, KNOWN-LIMITATIONS 21, walkthrough 28, kernel/README 6.

**Fixtures** (target/fixtures/manual-walkthrough/ of the worktree)

| File | Bytes | sha256 |
|---|---|---|
| unplaced-clean.parquet | 349940 | c93a1cae2706a400ddc867aa68709a45f5bf9005d75f8c333d8b12bf81303cfd |
| unplaced-counted.parquet | 349828 | e1fb5c81c27aeb957aa54dd62c2cf12cddb7e15009be6fbd3c5f72596a1deee1 |
| unplaced-share.parquet | 61900317 | 09bd05bcd5a5a8e671cf3ec30324c44902410905688f5fbfe947241a7e4b3269 |

- Generated twice with equal hashes, and a third time after the mutations, equal to the first.
- The generators' own assertions show §3:
  - clean: 12,000 rows; forms (sound, struct, member, NaN, infinite, reversed) 11000/200/200/200/200/200
  - counted: 12,003 rows; 11000/203/200/200/200/200; 3 refused
  - both: no two polygons overlap; the cluster stands east of the sound block
  - share: 100,000 rows, every smallest x NaN; the first 10,000 rows hold 419,885 vertices
- The share is passed at row 23,926 and the render budget at row 47,877. §3 says "near row 34,000" for the share. The engine's share counts vertices beyond the first look's rows, so I read this as no finding.

**Suite at the head** (`npm run e2e:unplaced-rows`): 5 passed, 0 failed, rc=0 (b-09, and again at f646f76c1 in b-86).

**Base run** (D:/wt/canvasfree-base-1226 at 4667f654b)
- First start: the attach wait ended before any step (`never came up within 300000ms`), taken as the warm-up (b-65). app.log was 0 bytes, so the app printed nothing I could record.
- Second start (b-67): 0 passed, 5 failed, rc=1. Fixture hashes unchanged.

| Step | What the base showed |
|---|---|
| E1 | no id at the cluster; the complete sentence stands (10125 loaded) |
| E2 | no id; 0 queries with unplaced_rows true |
| E3 | complete sentence seen once; `product has a count sentence: false` (verbatim) |
| E4 | 0 such queries (0 with any filter); complete sentence |
| E5 | view same: true; after Zoom to layer the view holds the cluster: false |

- At the base, E3 and E4 print the complete sentence as their "expected" text, because the base's `residencyStatusText` ignores the count.
- Left there uncommitted: M frontends/shell/package.json, ?? frontends/shell/e2e/unplaced-rows.mjs, and the fixtures under its target/.

**Mutations** (observed at 4bc5056c5, each reverted by checkout, status empty after)

| Mutation | Changed line | Red |
|---|---|---|
| M1 (wire.ts `decode`) | `getBigUint64(1, false)` to `getBigUint64(1, true)` | E3 and E4; the status reads 216172782113783808 and 72057594037927936 rows |
| Generators, clean and counted (mine, for the record) | `Some(2) => b[0] = f64::NAN,` to `Some(2) => {}` | both, at the six-forms assertion |
| Share generator (mine) | `[f64::NAN, ymin, xmax, ymax]` to `[f64::INFINITY, ymin, xmax, ymax]` | at the every-smallest-x-is-NaN assertion |

W1's half of M1 was stage A's.

**Changed document sentences** (all DRAFTS for the advisor, each with its source comment; byte-exact at 4bc5056c5)

Item 7, added, no old sentence:
```
On `main`, where rows with a missing or broken bounding box could not be read, or there were more of them than the map loads, the line begins *"Filling has finished for this view."* instead of *"Showing all features in view."*, and says which of the two (item 127).
```
Item 90, title, old then new:
```
A feature whose stored bounding box is missing, damaged or does not enclose it can be left out of the map and of an export of the Current view, and nothing says so.
```
```
A feature whose stored bounding box is missing, damaged or does not enclose it can be left out of an export of the Current view, and one whose box does not enclose it can be left out of the map, and nothing says so.
```
Item 90, added:
```
On `main`, the map also asks once, without an area, for the features whose stored box has a value that is missing or is not a finite number, or has its smallest x or y above its largest, and draws them, within the limits item 127 gives; an export of the Current view does not do this.
```
Item 105, added (I found no sentence of 105 untrue):
```
On `main`, the map's request for the features whose stored box is missing or damaged (item 127) goes under the same filter and is decided in the same way.
```
New item 127 (line wraps removed):
```
127. **Features with a missing or broken bounding box are drawn after the rest of the view, up to a limit, and not every ending says how many were left out.**
On `main`, once the areas in view have loaded, the map asks once for the features whose stored box has a value that is missing or is not a finite number, or has its smallest x or y above its largest, under the filter in use, and draws them. It reads at most 100,000 of them, and draws at most 1,000,000 vertices of them beyond those its first load holds. Past either limit the status bar says that more rows were found than the map loads, and a narrower filter may load them. The rows past the first limit are never read, so those among them that could not be read are not counted.
These rows are never let go to make room, so they take room in every view: an area in view can stay cut after you zoom in, and where they and the first load take enough of the room, zooming in does not fill it. Where every row's box is broken, the map shows the same first rows whatever the view; only a filter brings others.
The count of rows that could not be read is shown only when this request has ended with it. It is not shown where the render budget cut the request, where you pressed Cancel or it failed, or after a pan or zoom has stopped it to load an area, until it has been asked again and has ended. After a Cancel of later work a count already shown is not shown again until the map next comes to rest. A map that you keep moving shows no count and no sentence that all features are shown until you let it rest, and the request starts from its beginning each time. It also waits while filling is paused over the render budget.
Some rows are left out without a count: a row with no geometry, a geometry shorter than a point's, and an empty point.
The sentences for a view over the render budget and for a view that failed to load can stand for these rows while they lie outside the view. After a Cancel of this request alone, the status bar says that the rest of the view was not loaded, though every area of it was. Where this request fails, the status bar says that part of the view failed to load, and the file is read again after each pan or zoom. Once it has ended at a limit, a row later lost from the map is not asked for again. Zoom to layer takes these features in, so a row with wrong coordinates widens it. While a pan or zoom stops this request, the loads can hold all four of the map's connections, and the Table, an export, an area or an Apply pressed at that moment can be refused for want of a connection (item 56). A first load that meets a row that cannot be read still fails (item 107). Shown by tests and by the app on small files on Windows; macOS and Linux are not covered.
```
kernel/README.md, new bullet (line wraps removed):
```
- **The unplaced-rows request** (`skp/0.23`, ADR-038). A `viewport_query` with `unplaced_rows: true` asks for the rows whose stored box is missing, not finite or out of order: one statement over the whole file, under the request's filter and columns, which `open_unplaced_rows_stream` opens. A request that also names a `bbox` is refused `skp.unplaced_rows_with_bbox`. The stream's clean end is its counted terminal (the rows the decoder refused, and whether the row limit stopped the read), which `wrap_unplaced_rows_for_data_plane` passes to the data plane; the row limit is the engine's.
```
MANUAL-WALKTHROUGH, new Part AQ, rows AQ1 to AQ5 and a blank result log. AQ3's finding reads "a gap where a square is drawn in no column", which is garbled. It should read "a gap in the block"; I did not add a commit for it.

Items 31 and 56 hash the same at 4667f654b and in the tree (b-68).

**§8 sights** (present: no, for all 14)

| # | Shown by |
|---|---|
| 1 | `unplacedText`, `isFillComplete`, `currentSettledState`; E3 |
| 2 | `hasCoveringFailure` |
| 3 | `askUnplacedRowsIfDue`, `onBeforeTileIssue` |
| 4 | the statement's sink; the fit guard in WorkingCanvas |
| 5 | tileResidentSet.ts not in the numstat; App.tsx one line |
| 6 | `more`, `cut-by-budget` |
| 7 | stage B only makes `isResidentialUntiled` stricter; stage A reports none weakened |
| 8 | only the drafts above; items 31 and 56 unchanged |
| 9 | stage B adds no product log line |
| 10 | no gain stated in any document |
| 11 | W1 and the session tests decode bytes; E3 and E4 use the real terminal |
| 12 | no command, capability, ticket, origin, session or token file in the numstat |
| 13 | no pull request |
| 14 | `protectedVertices` leaves the reserved key out (S21) |

Rows 1 to 6 and 14 rest on stage A's reading and on the file list; I did not re-read the whole product diff.

**Step 8 runs** (logs in D:/wt-data/pb-build-1222/wb)

| Command | Exit | Log | Summary |
|---|---|---|---|
| typecheck | 0 | b-82 | |
| npm test | 0 | b-83 | 160 files, 1999 tests passed |
| npm run build | 0 | b-84 | |
| cargo fmt --check | 0 | b-85 | |
| suite, whole | 0 | b-86 | 5 passed |
| verify-cites | 0 | b-89 | PASS |
| verify-quotes | 0 | b-90 | PASS |
| verify-test-claims | 0 | b-91 | PASS, 1515 |
| verify-mutation | 1 | b-92, b-93 | see top |

**Holds, floor, app.** Hold records m-01 to m-15 each show one MACHINE_HOLD and one MACHINE_RELEASED, and every floor read in them is above the floor. Each app run had appfree before and after. Process listings for both worktree names at the base runs and at the end were empty; nothing had to be stopped. I listed them with Get-CimInstance, not tasklist. Largest log 68 KB.

**Departures**
- Commit 1 was made before the base run (steps 4 and 5 swapped). The suite file was not changed after its passing run.
- The documents were committed before the mutations, so that the status could be empty after each revert.
- Two generator mutations go beyond M1. They overwrote fixtures, which I regenerated to equal hashes.
- Suite driver corrections, 3 of 4 rounds:
  - tolerate a dev page reload in the ready wait
  - call `capturePixels` only once registered
  - tolerate an unmounted canvas during a reopen
- verify-cites and verify-quotes started in the foreground; the tool moved them to the background, and I read them after their notices.
- My context was compacted once. Model observed: Claude Sonnet 5.6; no override.

**For the tester**
- **Build.** The timed cells use the measure build (`npm run build:measure`, then `npm run e2e:unplaced-rows-timing -- --q N --file F --as S|P|BA|share --label head|base [--exe]`). `--short` is my 1 warm-up, 2 trials; no figure of it is a result.
- **Stand-ins.** S, P and BA were not in my folders. Short cells used the share file for S, BA and P, and the clean file for P.
- **Not run.** `--label base` was never run, so Q1 and Q2 against the base are untried. The base also needs the script and its package.json line copied in.
- **Cells that ran and ended:** Q1 S and P; Q2 share, S and P; Q3 P; Q4 BA and P; Q5 S and P.
- **Where no trial counted:**
  - Q3 "statement running" on the clean stand-in (no giving-way line); it counted on the share stand-in.
  - Q3 "no statement" on the share stand-in (no tile batch follows); it counted on the clean one.
  - Q5 P on the clean stand-in (no giving-way line before Apply); it counted on the share one.
- **Q4.** "Longest" includes idle gaps between renders, so read it with that in mind.
- **Counters.** On the measure build, after an Apply that cancelled tiles in flight, in-flight plus queued stayed at 3 although the trace was quiet and the statement had ended. The cause is not established. Q5's Apply rest therefore does not use that counter.
- **E2 and E4.** The Console ring drops old data-request entries, so "exactly one" counts what the ring holds.
- **Loaded count.** 11000 on the 12,000-row clean file is 10,000 first rows plus 1,000 unplaced; the other rows were never asked for.

REPORT PATH: state/consults/gates/2026-12-27-covering-piece-p-b-build-stage-b-worker-report.md

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
