# The re-centring stall's three observations: the record of S4

*The custodian's record of S4 (§7 and §10 of `governance/forms/frontends/RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md`), written 2026-12-21. Every figure below is printed by the custodian's filing script from the reader's own output files in the series' output folder, from git, or from the filed reports it names; none is typed. Figures are rounded by that script to one decimal for times, two for ratios and three for shares; the reader's files hold the full values. The readings are observations from one machine, not docs/08 measurements, and the stalls stay S3 (§10).*

## 1. The head, the runs and the reader

- The runs measured 9d002d69eb969f8962aee71aa2692354b50e7dfc, the branch `cut/recentre-stall-three-observations` at origin, with no merge commit on it since B, 0be3140da1a8eab3caac9aadf6767b2ecc41a463.
- The runs' report: `state/consults/gates/2026-12-20-recentre-stall-three-observations-s3-run-report.md`, filed on main at 1a4fb3512a30eb30235ca0f197a585333c1e4350 (sha256 of the file 42d95ac6f4b526e745d48d64e9c08c5d33212d60750a817b9dbf0ef4f6101740). Its runs are M0 to M3 on the measure build and D1, the dev run, as §11 and ADV-2026-12-20-22 item 4 have them.
- The reader's test (§4): the words worker ran the reader's test at 9d002d69eb969f8962aee71aa2692354b50e7dfc, the commit whose reader computed every reading below; its summary line was 20/20 passed and its exit code 0 (`state/consults/gates/2026-12-20-recentre-stall-three-observations-words-worker-report.md`, its list of checks; sha256 of the file 9fc5f806d2a791e8b37fff2bccbef0a91f026e2f407984653e5cd2bc52691b49). The reader did not change after that run.

## 2. Each run, as the reader counts it

The statements across runs in section 4 are derived from these counts, run by run, and from nothing else.

| Run | Reading | Records | Spans | Metrics lines | Kept gaps | Long gaps | Unpaired layers lines | Positive control (count) | Hidden at a control | Controls failed | VOIDs | Suite's last line |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| M1 | `t-15-read-s3-1220-m1.json` | 4200 | 89 | 189 | 6 | 0 | 0 | true (2) | 0 | none | 0 | ==== 6/6 PASS ==== |
| M2 | `t-20-read-s3-1220-m2.json` | 4209 | 94 | 189 | 6 | 0 | 0 | true (2) | 0 | none | 0 | ==== 6/6 PASS ==== |
| M3 | `t-25-read-s3-1220-m3.json` | 4203 | 91 | 189 | 6 | 0 | 0 | true (2) | 0 | none | 0 | ==== 6/6 PASS ==== |
| D1 | `t-30-read-s3-1220-d1.json` | 6829 | 3067 | 49 | 16 | 7 | 0 | true (1) | 0 | close-clock | 0 | ==== 16/16 PASS ==== |

M0, run with no flag, has no reading; its suite's last line is `==== 6/6 PASS ====`.

The clock checks' half-widths in milliseconds, by run, M1: open-clock (load 1) 0.9, open-clock (load 2) 0.7, close-clock (load 2) 1.2; M2: open-clock (load 1) 2.0, open-clock (load 2) 0.8, close-clock (load 2) 27.3; M3: open-clock (load 1) 2.1, open-clock (load 2) 0.7, close-clock (load 2) 21.7; D1: open-clock (load 1) 1.4, close-clock (load 1) 8224.2. D1's close-clock control failed by name, as §2 (d) records a failure; it is not among §5.3's invalidators and stops no reading.

## 3. The readings at each R-span of §5.1's types

O1 is read only at the step types §5.1 lists: a re-centring drag, case 2's wheel tick, case 3 (the reader's fit) and run D's seam calls (ADV-2026-12-20-21, the reviewer's notes). The open's R-spans are the baseline's, not O1's, and are left out. O2's column gives its reading, the summed count, the summed time in milliseconds,the number of other `layers` lines in its interval, and its control's pairs, median and pass.

| Run | Step | Type | totalPositions | layerCount | R-span (ms) | Baseline, ms (spans) | Ratio | Kept-gap share | O1 | O2 |
|---|---|---|---|---|---|---|---|---|---|---|
| M1 | 37 | drag | 573544 | 49 | 47.4 | 14.0 (6) | 3.39 | 0.192 | neither | confirm, 49, 34.1, 0, 175 / 0 / true |
| M1 | 76 | drag | 573544 | 49 | 49.3 | 14.0 (6) | 3.52 | 0.226 | neither | confirm, 49, 30.7, 0, 175 / 0 / true |
| M1 | 116 | wheel | 573544 | 49 | 42.9 | 14.0 (6) | 3.06 | 0.172 | neither | confirm, 49, 34.9, 0, 175 / 0 / true |
| M1 | 117 | fit | 573544 | 49 | 41.3 | 14.0 (6) | 2.95 | 0.191 | neither | not read (0 metrics window(s) follow the R-span's t1) |
| M2 | 37 | drag | 573544 | 49 | 51.5 | 13.0 (8) | 3.95 | 0.225 | neither | confirm, 49, 35.0, 0, 174 / 0 / true |
| M2 | 76 | drag | 573544 | 49 | 54.0 | 13.0 (8) | 4.14 | 0.220 | neither | confirm, 49, 29.7, 0, 174 / 0 / true |
| M2 | 116 | wheel | 573544 | 49 | 46.7 | 13.0 (8) | 3.58 | 0.199 | neither | confirm, 49, 36.3, 0, 174 / 0 / true |
| M2 | 117 | fit | 573544 | 49 | 47.0 | 13.0 (8) | 3.60 | 0.208 | neither | not read (0 metrics window(s) follow the R-span's t1) |
| M3 | 37 | drag | 573544 | 49 | 56.8 | 16.4 (9) | 3.46 | 0.265 | neither | confirm, 49, 33.6, 0, 173 / 0 / true |
| M3 | 76 | drag | 573544 | 49 | 49.9 | 16.4 (9) | 3.04 | 0.224 | neither | confirm, 49, 30.9, 0, 173 / 0 / true |
| M3 | 116 | wheel | 573544 | 49 | 46.1 | 16.4 (9) | 2.81 | 0.177 | neither | confirm, 49, 35.5, 0, 173 / 0 / true |
| M3 | 117 | fit | 573544 | 49 | 49.6 | 16.4 (9) | 3.02 | 0.210 | neither | not read (1 metrics window(s) follow the R-span's t1) |
| D1 | 2 | seam | 487315 | 41 | 38.6 | 11.5 (4) | 3.36 | 0.167 | neither | neither, 72, 62.7, 40, 14 / 0 / true |

## 4. The statements across runs

- **O1.** 13 R-spans were read; 13 read neither, none confirm and none kill. Their lengths ran from 38.6 to 56.8 milliseconds and their ratios from 2.81 to 4.14.
- **O2, the trigger.** 9 confirm, 3 not-read, 1 neither. Every confirm is at a drag or a wheel tick of M1 to M3. D1's seam reads neither with other `layers` lines in its interval, as §5.1 reads it.
- **O2, the time.** No long gap ended inside the two windows of any R-span (0 time readings), so §5.1's time reading was made nowhere.
- **O3.** M1 to M3 hold 0 long gaps. D1 holds 7; 7 read kill: no R-span is near any of them. Each is listed with its nearest step marks in section 5.
- **The case of §5.1 that holds:** no long gap in any measure-build run, but long gaps under run D. As the form reads that case (a paraphrase), run D differs from M1 to M3 both in its build and in its suite, and these runs do not separate the two.

## 5. The long gaps

| Run | Gap | Start (ms) | End (ms) | Length (ms) | Instruments' share | Flag | O3 | Near R-spans | Nearest marks, before; after |
|---|---|---|---|---|---|---|---|---|---|
| D1 | 1 | 32676.5 | 36611.2 | 3934.7 | 0.346 per cent | false | kill | 0 | 11 drag start; 11 drag up |
| D1 | 2 | 44601.9 | 62138.5 | 17536.6 | 0.344 per cent | false | kill | 0 | 15 seam start; 16 drag start |
| D1 | 3 | 63677.6 | 80067.4 | 16389.8 | 0.357 per cent | false | kill | 0 | 16 drag settle; 17 seam start |
| D1 | 4 | 80880.8 | 99948.4 | 19067.6 | 0.360 per cent | false | kill | 0 | 18 drag start; 18 drag up |
| D1 | 5 | 116526.5 | 118779.5 | 2253.0 | 0.386 per cent | false | kill | 0 | 24 drag settle; 25 seam start |
| D1 | 6 | 119925.3 | 140210.4 | 20285.1 | 0.392 per cent | false | kill | 0 | 26 drag start; 26 drag up |
| D1 | 7 | 148652.8 | 171962.9 | 23310.1 | 0.377 per cent | false | kill | 0 | 30 seam start; 31 drag start |

**The instruments' share** (Amendment 3 item 3) is the sum of the carried emit costs of the span lines whose t1 lies inside the gap. It can hold the cost of an emission made before the gap began, and it leaves out every emission made inside the gap after the t1 of the gap's last span line. It is not the whole cost of the instruments inside the gap. Its largest value here is 0.392 per cent, under §5.3's flag of 1 per cent.

## 6. §5.2 and §5.3, by name

- **E1 under the flag** passed at M1 to M3 where M0 passed on the same build: the suites' last lines in section 2 and the runs' report, its per-run suite lines.
- **The release bundle,** at the code gates' head, both architect reports, the line whole:

`check:dist-clean: PASS -- 0 hits for 28 instrument identifiers, 0 surviving call sites for 2 expected-absent-caller identifiers, and >=1 surviving call site each for 7 expected-present identifiers, across 4 dist file(s).`

- **The positive control** passed in every run; **hidden at a control:** none; **a gap's visibility:** no VOID in any run; **metrics lines** arrived in every run; **an unpaired `layers` line:** none; **E1 failing under the flag:** no; **the fixture's hash:** unchanged before and after every run (the runs' report, its step 8 and its end); **the instruments' share over 1 per cent:** none; **a held head merged in after the runs:** none, Amendment 1 item 5 leaving no held head and the branch holding no merge; **a dependency needed:** none.

## 7. §7's line plan, each file beside its count

The count is §7's command over 0be3140da1a8eab3caac9aadf6767b2ecc41a463..9d002d69eb969f8962aee71aa2692354b50e7dfc, summed per file by the filing script. Both ceilings hold, 13 files of 13 and 967 lines of 1,050, so no class 8 record is owed (Amendment 3 item 6). The plan's total is 960.

| Scope file | Planned | Counted |
|---|---|---|
| `frontends/shell/src/diagnostics/watchdog.ts` | 20 | 25 |
| `frontends/shell/src/diagnostics/stallTrace.ts` | 50 | 55 |
| `frontends/shell/src/canvas/WorkingCanvas.tsx` | 18 | 8 |
| `frontends/shell/src/diagnostics/watchdog.test.ts` | 55 | 60 |
| `frontends/shell/src/diagnostics/stallTrace.test.ts` | 45 | 87 |
| `frontends/shell/src/canvas/WorkingCanvas.stallObservation.test.tsx` | 100 | 116 |
| `frontends/shell/e2e/stallObserver.mjs` | 132 | 114 |
| `frontends/shell/e2e/recentre-crossing.mjs` | 32 | 40 |
| `frontends/shell/e2e/pan-anchor.mjs` | 22 | 15 |
| `frontends/shell/e2e/checkDistClean.mjs` | 4 | 5 |
| `frontends/shell/e2e/README.md` | 7 | 4 |
| `frontends/shell/e2e/stallObserverRead.mjs` | 250 | 220 |
| `frontends/shell/e2e/stallObserverRead.test.mjs` | 225 | 218 |

The fourth commit of the branch, e3d44c846c212f4ec7906fb6b2a30ec2f777fc89, changes frontends/shell/src/diagnostics/watchdog.ts by 8 and 6 lines (insertions and deletions, by numstat).

## 8. The raw files

The runs' report carries the sha256 of each run's JSONL, the app logs, the suite logs and the readings (its section on raw files); the custodian checked the values it lists against the files before filing it, with no mismatch. The files stay in the series' output folder on the local disk, outside the repository. The session logs are named there by name only: their hashes were not taken, because the S3 brief lists the app's log folder by name only and opens nothing in it (ADV-2026-12-13-28 item 3), while §10 asks for the session log's hash. That difference is recorded here as a lead, not resolved.

## 9. Proposals, none placed (§10)

- §10's fourth proposal applies, no long gap on the measure build and long gaps under run D: a node on what run D adds, the dev build, pan-anchor's cases or its seam.
- §10's third proposal applies by its second clause, long gaps that stay unexplained, since each of D1's long gaps reads kill: a node for a devtools performance trace on Windows (GC, the GPU process, the tile drain). Its first clause is not read, no time reading being made.
- §10's first proposal does not apply (O1 confirms nowhere), nor its second (O2's time was not read), nor its fifth (long gaps appear under run D).

Neither proposal is placed in the plan.

## 10. Leads, not ordered

- ADV-2026-12-20-20 item 6, recorded here as it asks, item 3's correction having confirmed it: the gate's file does not say that its call must be the whole test of a statement for the release build to drop the guarded code. It is a lead for a later piece on that file's comment.
- The session log's hash (section 8): a later form that names it says how it is taken under ADV-2026-12-13-28 item 3, or names the log by name only.

## Addendum 1, after the closing read

*Appended after the reviewer's closing read (`state/consults/gates/2026-12-21-recentre-stall-three-observations-closing-narrow-read-reviewer.md`), under ADV-2026-12-21-03. Nothing above is changed. The words of the four items are the reviewer's.*

1. The corrections' difference, e3d44c846c212f4ec7906fb6b2a30ec2f777fc89 to a6a43966d4f0045885d6becd84f488a3a9334d60, as git gives it: 6 files, 67 insertions and 11 deletions (ADV-2026-12-20-22 item 2).
2. The header's words on the filing script name no script in the tree; read: every figure below is one that the reader's output files in the series' output folder, git, or the filed reports it names give.
3. Read section 3's sentence on the opens as: the open's R-spans are not O1's; §5's Baseline counts the span after the open's fit `view-state` line as an R-span to keep it out of the baseline, and those R-spans are left out here.
4. Read section 6's "at the code gates' head" as: at each architect gate's head, e3d44c846c212f4ec7906fb6b2a30ec2f777fc89 and a6a43966d4f0045885d6becd84f488a3a9334d60.

## Addendum 2, the steps of D1

*Appended under ADV-2026-12-21-04, on a lead of the reviewer's closing read. Nothing above is changed. The words are the advisor's. The figures are the output of a script of the custodian's, filed whole with that script as `state/consults/gates/2026-12-21-recentre-stall-three-observations-d1-steps-read.md`.*

1. The read. One script read D1's trace and D1's reading. Nothing was run and the reader was not changed. A step's interval runs from its first node mark to the next step's first mark. An origin change is counted against the origin of the last `view-state` line before the step. The output is 34 lines, sha256 cd958aa0ee964a9d99d6b9739ab418b8fc59e97625c7c0b1f900f9082ea224b5.
2. What it prints. D1 has 31 steps: 1 open, 14 seam calls and 16 drags. The origin is first set at the open and changes at one step, the seam call of step 2. No drag's `view-state` lines show an origin change, and neither do those of the other 13 seam calls. D1's reading holds an R-span for steps 1 and 2 and for no other step, and no step shows an origin change without an R-span.
3. What that means for section 4's O3 line. By the form's terms, a step whose `view-state` lines show no origin change has no R-span. D1 re-centred once, at step 2, and each of its seven long gaps lies at step 11 or later. The seven kills say that no re-centring was near those gaps. They do not say what a re-centring drag does under run D: this run held none.
4. A lead, not resolved here. A comment in `frontends/shell/e2e/pan-anchor.mjs` at the head the runs measured calls one of its cases "a zoomed-out pan that crosses the recenter threshold mid-drag". Why no drag of D1 changed the origin is not read here. It goes with §10's fourth proposal.

## Addendum 3, a correction to Addendum 2

*Appended under ADV-2026-12-21-05, after the reviewer's narrow read of Addendum 2 (`state/consults/gates/2026-12-21-recentre-stall-three-observations-addendum-2-narrow-read-reviewer.md`). Nothing above is changed. The quoted sentence of item 1 and the two sentences of item 2 are the reviewer's words.*

1. Addendum 2, item 3: its second sentence is withdrawn. Read in its place: "D1 re-centred once, at step 2, and each of its seven long gaps begins at step 10 or later; the first begins in step 10's interval, a seam call that shows no origin change." The other sentences of item 3 stand.
2. The record's section 5 lists gap 1's "Nearest marks, before" as "11 drag start". That mark (n 561) arrived after the gap had begun in page time.
