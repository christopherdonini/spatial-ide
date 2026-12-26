V0.2 TWIN 6, THE APP at bd8c9d906: on the ground the fault seen in 1 of 2 starts; at the head valid starts b 2 of 2, c 2 of 1, d 2 of 1, the view whole in 6 of 6; failures 0; starts for the advisor 0; the window there throughout yes; regression green, open-fills-fit-view green, filter-panel green; warm-ups 0; tree held yes; processes stopped yes; floors held yes

c and d each made one more valid start than ordered (see Departures).

**Model:** Claude Sonnet 5.6 (claude-sonnet-5-6). No override, no handoff. All paths below are under D:/wt-data/twin6-r6-1226/t unless written in full.

**The four failure classes, for this harness**
- **Interface:** the Cancel press is a real mouse click on the Filter section's button, and the drags and wheel are real input. The file is opened by the e2e hook `openPath`; the counts come from the residency hooks.
- **Claims and reports:** every result below points to a log named here.
- **Operator-facing lines at this commit:** some driver labels are wrong for the head. "state reached? (20 s after the first drag)" is read after the end rule, and for c and d after a zoom or a move. "VOID: the state was not reached" means the ground's fault state, not the form's validity.
- **Assertions:** the driver asserts nothing, and its exit 0 is no pass. The verdicts are mine, from its lines and pictures. Each suite ran to its summary.

## All starts

Sentence codes, with the texts byte-copied:
- S(n): "Filling stopped — showing n features already loaded; the rest of this view was not loaded."
- E: the empty line (no text).
- C(n): "Showing all features in view. n features loaded, including any outside the view."
- B(n): "Showing n features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."

In the table, n stands where the number is. "Queued/in flight" is at the end. "Drawn" is cells of 160. "overBudget" counts `tile-ingest` lines after the press with `overBudget` true.

| Start | Act | Valid | Tiles named | Sentences after the press, in order | Queued/in flight | overBudget | Cancel button | Loaded / drawn / says all in view | Gap by eye | End picture |
|---|---|---|---|---|---|---|---|---|---|---|
| ground control-s01 | small drag | no (state not reached) | none | S(10737), E, C(25600) | 0/0 | 0 | gone | 25600 / 110 / yes | no | pic-t-06g-control-s01-end.png |
| ground control-s02 | small drag | yes | none | S(10235), B(10235) | 122/0 | 0 | there | 10235 / 109 / no | yes | pic-t-06g-control-s02-end.png |
| Rb-s01 | small drag | yes | 4:5 | S(10490), E, C(25600) | 0/0 | 0 | gone | 25600 / 110 / yes | no | pic-t-09b-Rb-s01-end.png |
| Rb-s02 | small drag | yes | 4:4 | S(10235), E, C(25600) | 0/0 | 0 | gone | 25600 / 110 / yes | no | pic-t-09b-Rb-s02-end.png |
| Rc-s01 | zoom out | yes | 4:4, 4:5 | S(10490), E, C(25600) | 0/0 | 0 | gone | 25600 / 36 / yes | no | pic-t-10c-Rc-s01-end.png |
| Rc-s02 | zoom out | yes | 4:5 | S(10490), E, C(25600) | 0/0 | 0 | gone | 25600 / 36 / yes | no | pic-t-10c-Rc-s02-end.png |
| Rd-s01 | move 60 in 100 | no (void) | none | S(10490), E, C(17897) | 0/0 | 0 | gone | 17897 / 50 / yes | no | pic-t-11d-Rd-s01-end.png |
| Rd-s02 | move 60 in 100 | yes | 4:6 | S(10737), E, C(17897) | 0/0 | 0 | gone | 17897 / 50 / yes | no | pic-t-11d-Rd-s02-end.png |
| Rd-s03 | move 60 in 100 | no (void) | none | S(10235), E, C(17897) | 0/0 | 0 | gone | 17897 / 50 / yes | no | pic-t-11d-Rd-s03-end.png |
| Rd-s04 | move 60 in 100 | yes | 4:4 | S(10490), E, C(17897) | 0/0 | 0 | gone | 17897 / 50 / yes | no | pic-t-11d-Rd-s04-end.png |

- **Loaded / drawn / in view:** I read "in view" as what the line says about the view. The smaller drawn counts in c and d are the share of the canvas the data covers after the act. By eye the data is filled to its edges.
- **Ground s02:** after 90 more seconds it was unchanged (queued 122, budget line, button there; pic-t-06g-control-s02-after-control.png).
- **Other pictures:** ground s02 also has `-reached` and `-reached-window`. Each valid head start also has `-after-R<x>` and `-after-R<x>-window`, under the same prefix as its end picture.

**What the dev server served** (port 5180, path /src/residency/candidateArmSession.ts, occurrences of `markTilePartial(tileKey)`):

| Run | Count | Bytes | File |
|---|---|---|---|
| R6a, ground | 2 | 254006 | t-06-served.txt |
| R6b | 1 | 253022 | t-09-R6b-served.txt |
| R6c | 1 | 253022 | t-10-R6c-served.txt |
| R6d | 1 | 253022 | t-11-R6d-served.txt |

In git the base file holds it twice and the head file once. The three head files are byte-identical (sha256 c8586e11301168e0da72b2820b42f3962650c948e145f92ca727c77e7dcbb675). The ground one is 43a7a4109fb677057d7b7d9da44f735743cf17c216a0d4fa0a6f17e815d1c67b.

## The driver copy

t-05-drive.mjs, 29471 bytes, sha256 0d1eb843d8125fc88475f7ffbe718ed311a267d2dfe7d413bf4b9d393552209e, taken before its first start and the same before the head runs. The whole difference (t-05-drive.diff):

```
8,9c8,9
< const SHELL = "D:/wt/ob-build-1226/frontends/shell";
< const T = "D:/wt-data/ob-build-1226/w";
---
> const SHELL = "D:/wt/twin6-build-1226/frontends/shell";
> const T = "D:/wt-data/twin6-r6-1226/t";
185a186,197
> // The end is read only when nothing is queued and nothing is in flight, or when neither count has changed for 90 s.
> async function endByRule(page) {
>   const start = Date.now();
>   for (;;) {
>     const s = await page.evaluate(() => { const l = window.__CR.poll[window.__CR.poll.length - 1] ?? null; return l ? { inflight: l.i, queued: l.q, unchangedMs: Math.round(performance.now() - l.t) } : null; });
>     if (s && s.inflight === 0 && s.queued === 0 && s.unchangedMs >= 3000) return { rule: "nothing queued and nothing in flight", ...s };
>     if (s && s.unchangedMs >= 90000) return { rule: "neither count changed for 90 s", ...s };
>     if (Date.now() - start >= 900000) return { rule: "NEITHER within 900 s", ...s };
>     await sleep(500);
>   }
> }
> 
231c243,245
<   await dragBy(page, dx, 0);
---
>   if (label.startsWith("Rc-")) await doAct(page, label, "B2", rect);
>   else if (label.startsWith("Rd-")) await doAct(page, label, "B3", rect);
>   else await dragBy(page, dx, 0);
233c247
<   emit(`CR|${label}|first drag made: right by a sixth of the canvas width (${dx} css px), clock=${f1(tDrag)}`);
---
>   emit(label.startsWith("Rc-") || label.startsWith("Rd-") ? `CR|${label}|act made in place of the first drag, clock=${f1(tDrag)}` : `CR|${label}|first drag made: right by a sixth of the canvas width (${dx} css px), clock=${f1(tDrag)}`);
235a250
>   emit(`CR|${label}|end rule|${JSON.stringify(await endByRule(page))}`);
258a274
>   await shot(page, `pic-${TAG}-${label}-end.png`);
```

- **Line that names the tiles:** no text change was needed. It sits after the act and after the end rule.
- **The end picture:** added as part of the end read, so that void starts have one too.
- **The branch's page:** needed nothing changed. It has no Jobs tab, so each start prints "Activity or Jobs tab could not be opened" after a 10 s click timeout.
- **Act names:** `control` for the ground; `Rb`, `Rc`, `Rd` for the head. The last three are names the driver does not know, so validity is by the named tile and it does nothing further after the drag or act.

**Measure exe:** D:/wt-targets/twin6-build-1226/release/spatial-ide-shell.exe, 72722432 bytes, sha256 496fafa9b321bcf9ee28567f623d7adb7734937756b61ab5e2e241a4a133b39e, the same after all runs.

## Logs (name, bytes, sha256)

| Log | Bytes | sha256 |
|---|---|---|
| t-06-R6a-drive.log | 9391 | cdb4394a2fca9caf49a9fcaec824a7dd91ca0e8c4be87b479e3e2c69e79dd11e |
| t-06-R6a.log | 483 | 9ef4cd9e90b5080a6ac7d81b0e1d0dc7c2d8b5167c57c15963ec45edaf5850da |
| t-09-R6b-drive.log | 10630 | c72a2414f245b3ad8e41a0f3a6b578bdff8591ba4818a8ec271edd04a558bd28 |
| t-09-R6b.log | 202 | 3aa2b06baba91b123e5c996e9bbc4b1cbc0ad15b0cbee00e1bc04e1173729b7a |
| t-10-R6c-drive.log | 10880 | 6bba27819ba5cd4f04628bd2ffd424dd2edde7f5ff92995d0ecdf1235feca7de |
| t-10-R6c.log | 202 | 75e3119e4f63194a001c7a1a152fb103d9d1b70feeeebad24025cde3073664b7 |
| t-11-R6d-drive.log | 17762 | f62c57caba10ab85ec100e25fd85c914cd3c41973cbdbbc92440f3413abaa653 |
| t-11-R6d.log | 202 | eda0b77b2dba2c4a3b11964e53defa5c0af17a16ceb4d13acee3927f90b6df86 |

## The three suites

**regression**
- Command: `PREFIX timeout 2700 npm run e2e:regression`. Exit 0.
- Summary rows: A1', A3', A4', A5'/A6', A7', A8', A9', K6, K7, CURSOR', FIND', MP', PT', LN', B2'/B3', ABSENTCRS', C2'/C3' are PASS (17); NET' is INFO; no FAIL.
- Verbatim: "NET'        INFO    no >=400 response observed this run (index.html declares no <link rel>, nothing to probe)"
- Log t-14-regression.log, 15459 bytes, sha256 ae9d7abd7e9817879ffe203c79c9d86f30e1f3c8d5eae578e37286e8d7d38397.
- Copies in t-14-regression-out/. Render trace 9015599 bytes, sha256 11841fe78c7e1d17fcacf2a0debd59a70a732eca02d391b7a09fc451a324e414.

**open-fills-fit-view**
- Command: `PREFIX timeout 1800 npm run e2e:open-fills-fit-view -- --measure-build D:/wt-targets/twin6-build-1226/release/spatial-ide-shell.exe`. Exit 0.
- Verbatim: "==== 4/4 PASS ====". (a), (b), (c) and (d) passed, with 0 of 28 qualifying cells blank.
- Log t-15-openfills.log, 2273 bytes, sha256 b6556f78540eb7c865fb60fe0c128e2eba60d2bd37fd1de46e476bb34f38e255.
- Copies in t-15-openfills-out/. Picture open-fills-fit-view-efl-1798301545840.png, 107990 bytes, sha256 cf7fd271ad7847389f4e0dd213d2d537171467ab061d34615974bc570593f519. measure-app.log, 277 bytes, not printed.

**filter-panel**
- Command: `PREFIX timeout 2700 npm run e2e:filter-panel`. Exit 0.
- Verbatim:
```
OPEN          PASS    admitted; .filter-panel now mounted (keyed on the dataset handle)
PANEL'        PASS    typed + Apply via the real DOM; unfiltered 16.5% non-bg, filtered 4.4% non-bg (< 60% of unfiltered)
PANELREFUSE'  PASS    refused skp.filter_unknown_column; message verbatim; previous filtered view still rendered (4.38% non-bg, within 2 pts of PANEL''s own fraction)
CLEAR'        PASS    unfiltered fraction restored (16.5% non-bg, >= 90% of original); .filter-refusal and .filter-active both cleared
FIND'         PASS    fresh open; applied "id > 3999900" via the real DOM; scan completed on its own (liveness/Cancel both gone, no .scan-incomplete); camera landed on the matches (0.28% non-bg, > 0.08% floor for 668 x 712, settled=true)
```
- Log t-16-filterpanel.log, 5541 bytes, sha256 2d5a80c693c9ccf93e6a81bf60342ff7372b3be9d05c842502ac328e101471a8.
- Copies in t-16-filterpanel-out/. Render trace 783499 bytes, sha256 7ac5c1bd3bd4602de79ba6e456959590e2264a9a3f31a40e3d0d7bcbf3f50bc1.

The `-out` folders copy the whole of e2e/out, so later ones also hold earlier suites' files. No `app.log` of any dev run had content (0 bytes), so no session-log line was printed there.

## What surprised me, and what the runs do not show

- **Ground s01** filled the view and named no tile, so the fault did not show there. The ground result rests on one valid start.
- **d** had 2 void starts in 4. In Rd-s01 nothing was in flight at the instant of the click (in flight 0, queued 118).
- **Port 9223 right after R6a:** it was listening, held by a WebView2 process of an app created after my hold was released. Its command line held neither of my names, and I left it alone.
- **Not shown:**
  - No start had an `overBudget` line, so orders 9 and 24 were not exercised.
  - Not run: a zoom out past what one plan can ask for, a second press, a press inside the wait, macOS or Linux.
  - None of the three suites presses Cancel.
  - R6 ran on the dev build only.
  - The pictures show end states only.
  - No speed is claimed.

## Builds, holds, checks, processes

**Builds**, each exit 0, porcelain empty after each:

| Build | Log | Bytes | sha256 |
|---|---|---|---|
| `npm run build` | t-02-npm-build.log | 2934 | e8eef668cc33a959bfc0b2d758ea90d4e7ea61141a9c3d47cfb7e13f1916258f |
| debug `cargo build` | t-03-cargo-build.log | 13107 | 62cc2a8f22fa12499ae541c159189a6b7b2a578335e916b372e1a6e6d3030f9e |
| `build:measure` | t-04-build-measure.log | 15732 | b6e93cc7ddd1c457f94229361252b9a311b3601405d3c1514fb8dc2bdd9ffe1c |

The DuckDB line says `Some(clang-cl)` in debug and in release.

**Holds:** m-01 to m-10, in order: frontend build, cargo, measure build, R6a, R6b, R6c, R6d, regression, open-fills, filter-panel.
- Each took `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF` and ended `MACHINE_RELEASED`.
- Every command exited 0. No exit 93 to 99.
- Each app hold read "app free after 0 s". Every floor check held.

**Opening check** (t-01-before.log): HEAD bd8c9d906, porcelain empty, floor held, no shell process, no listener on 5180 or 9223, H.parquet and the driver at the named hashes. The app's log folder had 2520 files, newest session-1798290207.log.

**Closing checks** (t-17-after.log, then t-18-after-rest.log):
- HEAD bd8c9d906, porcelain empty, floor held, no shell process, no listener, no process of mine.
- H.parquet, the driver and the ten fixtures are unchanged.
- The log folder has 2535 files. The 15 new names (some may be other workers' launches; I did not tell them apart): session- 1798294223, 1798296396, 1798296428, 1798297293, 1798297605, 1798298262, 1798299265, 1798299564, 1798299584, 1798299884, 1798300522, 1798301241, 1798301547, 1798301620, 1798301726 (.log each).

**Fixtures hashed before and after** (in C:/dev/spatial-ide/target/fixtures/manual-walkthrough; full values in t-01-before.log): 100k-happy-path, no-crs-refused, no-id-column, string-id-refused, absent-crs-contradicted, multipolygon-f1, point-p1, line-l1, filter-zoned, slow-filter-scan.

**Processes**
- **R6 runs:** the driver stopped its own app, and the listing after the runs was empty.
- **open-fills:** the harness stopped its app; listed 0.
- **regression** (inside its hold, by t-12-stop.ps1), 7 listed:
  - cmd.exe 49188 (`npx tauri dev`), node.exe 59696, cmd.exe 79728, node.exe 71884 (tauri CLI)
  - node.exe 36912 (vite), esbuild.exe 38872
  - spatial-ide-shell.exe 69508 (D:/wt-targets/twin6-build-1226 debug)
- **filter-panel** (same way), 7 listed: cmd.exe 33168, node.exe 52928, cmd.exe 26316, node.exe 60568, node.exe 43604, esbuild.exe 50300, spatial-ide-shell.exe 47120.
- In both, `taskkill` on the first root took the whole tree, child processes included. The two later root calls answered "not found". Full command lines are in the two suite logs.

## Choices I made

- One hold each for b, c and d.
- The head runs also asked the dev server once at 60 s.
- The end rule keeps the driver's 20 s wait first, and requires 0/0 to have held for 3 s.
- Pictures carry the driver's `pic-<tag>-` names, with a t-NN tag set through `CR_TAG`.
- The suites' stop step runs inside the hold, so no app of mine is left when it is released.

## Departures from the brief

1. **c and d made 2 valid starts where 1 is ordered.** The unchanged driver wants 2 for any act but `control` and `L`, and changing that would have been a fifth kind of change. All extra starts are in the table, within "at most 8".
2. **The driver runs its starts in one invocation,** so it could not have stopped right after a failure. None occurred.
3. **One script of mine had a syntax error.** My own `sed` that derived t-17-after.sh from t-01 broke one line. It ran up to the log folder's count and stopped. I did not edit it after that; the rest was run by a new script, t-18-after-rest.sh.
4. **Reads beyond the named ones:**
   - a long listing of the whole fixtures folder, once (read only);
   - a listing of D:/wt-data/tools and a read of its two scripts;
   - the name, id and start time of the other process holding port 9223.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-6-after-a-cancel-a-move-fills-the-view-the-app-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed as handed back, unchanged; the difference of the driver stands here as the tester's own file of it holds it. The custodian compared by command the driver's hash, the hashes of the four driver logs and the three suite logs, the end rule printed for each start, the head and the empty status: each as the report says. The pictures are the reviewer's to look at.


