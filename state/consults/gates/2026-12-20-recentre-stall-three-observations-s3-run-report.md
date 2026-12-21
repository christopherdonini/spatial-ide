RECENTRE S3: at 9d002d69; B1 exit 0, B2 exit 0; M0 PASS (exit 0); M1 PASS (exit 0); M2 PASS (exit 0); M3 PASS (exit 0); D1 PASS (exit 0); readings exit 0/0/0/0 (M1/M2/M3/D1; M0 has no reading, no flag); form stops none; warm-ups 0; fixture unchanged yes; apps left running none yes

Model: I observe myself running as Sonnet 5.5 (claude-sonnet-5-5). I used no model override and had no context handoff. No usage figures at hand.

Four failure classes, as they apply to this harness:
- The harness used the interface the product exposes. The suites launch the app themselves. M0 to M3 drove the measure-build exe through `npm run e2e:recentre-crossing`. D1 ran `node e2e/pan-anchor.mjs`, which started `tauri dev` itself.
- Every result claim below points to a file in D:/wt-data/recentre-s3-1220/t.
- Every operator-facing line says what was measured at 9d002d69eb969f8962aee71aa2692354b50e7dfc.
- Every run reached its assertion line and its reader.

All paths below are under D:/wt-data/recentre-s3-1220/t (T). Run numbering in the file names: t-NN.

## Before, builds
- t-01-before.txt (before everything):
  - HEAD printed 9d002d69eb969f8962aee71aa2692354b50e7dfc, and the porcelain printed nothing.
  - Both floors held.
  - No spatial-ide-shell.exe was running, and there were 0 LISTENING rows on 9223 and 5180 (grep exit 1).
  - The fixture was 29933646 bytes with sha256 fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49.
  - The machine status printed `holds none` and `bookings none`, rc 124.
  - The output folder did not exist before B1. The build folder did not exist either.
- B1 (t-03-b1.log): the last lines are `Finished release profile ... in 14m 25s`, `Built application at: D:\wt-targets\recentre-s3-1220\release\spatial-ide-shell.exe` and `rc=0`.
  - The exe is 73305600 bytes, sha256 8280c2fbd26278a224ec11b646139a14e8c881ec7cdc7384150bfd6d54e19a1b.
  - The porcelain was empty afterwards.
- B2 (t-06-b2.log): `Finished dev profile [unoptimized + debuginfo] target(s) in 11m 14s` and `rc=0`. The porcelain was empty afterwards.

THE TERMS before each build and run are in t-02, t-04, t-07, t-11, t-16, t-21 and t-26. Each shows:
- the hour check rc=0 (times 22:01Z to 22:46Z on 2026-12-20);
- `/c above floor` and `/d above floor`;
- no spatial-ide-shell.exe;
- 0 LISTENING rows on 9223 and 5180;
- PAUSE absent;
- the tag count 0 with grep exit 1 for s3-1220-m1, -m2, -m3 and -d1.

## Per-run suite lines (verbatim, some cut at 300 characters)
M0 (t-09-m0.log, no flag), exit 0. Same-name lines as the others; its case 2 (i) says `20 line(s)`:
```
PASS  case 1 (a): W is continuous across each origin change  ::  2 origin change(s), worst jump 0.00 buffer px (tol 4)
PASS  case 1 (b): |W_end - W_start| <= d per axis  ::  |E| (0.000, 0.000) vs d 3749.395
REPORT  case 1 (c): the start and end images do not differ  ::  do not differ: N 127606 -> 127606, C shift 0.00 buffer px
PASS  case 1 (d): the drawn data's inner edges do not move  ::  do not differ: start box [left 66, right 667, top 0, bottom 357], end box [left 66, right 667, top 0, bottom 357]; K {left, bottom}; moves left 0.00, bottom 0.00 buffer px (tol 4)
PASS  case 2 (i): no origin change from the double-click to its settle  ::  20 line(s), 0 origin change(s), settled true
PASS  case 2 (ii): the zoom after the double-click is the zoom before plus 1  ::  zoom -3.692532927362801 -> -2.692532927362801 (+1)
PASS  case 2 (iii): W is continuous across the origin change at the wheel tick  ::  1 origin change(s), worst jump 0.00 buffer px (tol 4)
==== 6/6 PASS ====
```
M1, M2 and M3 (t-13-m1.log, t-18-m2.log, t-23-m3.log), each exit 0:
- Each printed the same case 1 (a), (b), (c) and (d) lines as M0.
- Each printed `PASS case 2 (ii)` and `PASS case 2 (iii)` with the same figures as M0.
- Each ended with `==== 6/6 PASS ====`.
- Only case 2 (i)'s line count differs: M1 `21 line(s)`; M2 and M3 `20 line(s)`.
- Each printed `--- case 3 (observer only): Zoom to layer ---` and `stall observer: ...\stall-<tag>.jsonl` (M1 and M3 printed it; the M2 line is in t-18-m2.log).
- E1 passed under the flag where M0 passed, so the §5.3 stop did not occur.

D1 (t-28-d1.log), exit 0:
- It printed 8 `PASS small: ...` lines and 8 `PASS large: ...` lines, then `==== 16/16 PASS ====`.
- Examples: `PASS  small: recenter-crossing-A dx=1200  ::  grab-point residual -0.00 buffer px (tol 4)` and `PASS  large: recenter-crossing-A dx=-1200  ::  grab-point residual -0.00 buffer px (tol 4)`.
- It started `tauri dev` itself, so there was no warm-up: it came up at the first start.

## Readings (the reader's own output; files are listed under raw files)
Every long R-span below is a step whose layers line was paired with its span line; `unpairedLayers` was 0 in all four readings.

**M1** (t-15-read-s3-1220-m1.json). Counts: records 4200, spans 89, metrics 189, gaps 6, longGaps 0, unpairedLayers 0.
- Controls: positivePass true; positives are gapMs 305.1 and 317.2; hiddenAt []; failed []; voids [].
- Opens (steps 1 and 78): o1 null, o2 `neither` (summedCount 49, summedTimeMs 63.5 and 60.3, layerCount 1, control pairs 175 median 0 pass true).

| R-span | type | totalPositions | durMs | baselineMs (spans) | ratio | keptGapShare | O1 | O2 reading | O2 summedCount, summedTimeMs |
|---|---|---|---|---|---|---|---|---|---|
| step 37 | drag | 573544 | 47.4 | 14 (6) | 3.385714258466448 | 0.1920583458875979 | neither | confirm | 49, 34.1 |
| step 76 | drag | 573544 | 49.3 | 14 (6) | 3.521428653172084 | 0.2263544576922271 | neither | confirm | 49, 30.7 |
| step 116 | wheel | 573544 | 42.9 | 14 (6) | 3.0642856870378767 | 0.17180616666058002 | neither | confirm | 49, 34.9 |
| step 117 | fit | 573544 | 41.3 | 14 (6) | 2.9499999455043246 | 0.19146962953630417 | neither | not-read (0 metrics windows follow) | |

- The three confirming O2 spans show `otherLayers: []`, control pairs 175, median 0, pass true. longGaps is `[]`.

**M2** (t-20-read-s3-1220-m2.json). Counts: records 4209, spans 94, metrics 189, gaps 6, longGaps 0. Controls: positivePass true (gapMs 304.7 and 303.1), hiddenAt [], failed [], voids [].
- Opens: o2 `neither`. Step 1 had summedCount 49 and 63.2 ms; step 78 had 42 and 58.2 ms. Control pairs 174, median 0.

| R-span | type | durMs | baselineMs (spans) | ratio | keptGapShare | O1 | O2 |
|---|---|---|---|---|---|---|---|
| step 37 | drag | 51.5 | 13.049999237060547 (8) | 3.9463603839719568 | 0.22498907670027923 | neither | confirm, 49, 35.0 |
| step 76 | drag | 54 | 13.049999237060547 (8) | 4.137931276397779 | 0.22004890009756314 | neither | confirm, 49, 29.7 |
| step 116 | wheel | 46.7 | 13.049999237060547 (8) | 3.578544328977173 | 0.19872340750187 | neither | confirm, 49, 36.3 |
| step 117 | fit | 47 | 13.049999237060547 (8) | 3.601532777605475 | 0.20805666259126745 | neither | not-read (0 metrics windows follow) |

- longGaps is `[]`.

**M3** (t-25-read-s3-1220-m3.json). Counts: records 4203, spans 91, metrics 189, gaps 6, longGaps 0. Controls: positivePass true (gapMs 303 and 302.4), hiddenAt [], failed [], voids [].
- Opens: o2 `neither`. Step 1 had summedCount 49 and 64.3 ms; step 78 had 43 and 56.4 ms. Control pairs 173, median 0.

| R-span | type | durMs | baselineMs (spans) | ratio | keptGapShare | O1 | O2 |
|---|---|---|---|---|---|---|---|
| step 37 | drag | 56.8 | 16.400001525878906 (9) | 3.4634143816864773 | 0.26529659525084803 | neither | confirm, 49, 33.6 |
| step 76 | drag | 49.9 | 16.400001525878906 (9) | 3.0426826204734785 | 0.22386720178078076 | neither | confirm, 49, 30.9 |
| step 116 | wheel | 46.1 | 16.400001525878906 (9) | 2.810975371479372 | 0.17683160815710747 | neither | confirm, 49, 35.5 |
| step 117 | fit | 49.6 | 16.400001525878906 (9) | 3.0243899857693197 | 0.21025858610291231 | neither | not-read (1 metrics window follows) |

- longGaps is `[]`.

**D1** (t-30-read-s3-1220-d1.json). Counts: records 6829, spans 3067, metrics 49, gaps 16, longGaps 7, unpairedLayers 0. Controls: positivePass true (one positive, gapMs 319.8999996185303); hiddenAt []; voids [].
- `failed ["close-clock"]` (a control failure, recorded by name).
  - The recorded close-clock control line is `{"n":6514,...,"name":"close-clock","ok":false,"error":"no answer within 10000 ms"}`.
  - A later close-clock line (n 6828) has nodeT0 345681.7846, pageT 191895.8000011444, nodeT1 362130.1963.
  - The reader's clocks entry for close-clock has halfWidthMs 8224.205849999998.
- R-spans: open (step 1), o2 `neither`, 85 and 93.6 ms, control pairs 14, median 0.
- Seam step 2: totalPositions 487315, layerCount 41, durMs 38.60000038146973, baselineMs 11.499999046325684 (4 spans), ratio 3.356522050652052, keptGapShare 0.1670995687509512, O1 `neither`, O2 `neither` (summedCount 72, summedTimeMs 62.69999885559082, `otherLayers` non-empty).
- Long gaps (the reader printed 7). Each has `reading: "kill"`, `nearRSpans: []`, `instrumentShareFlag: false`.

| # | gapMs | instrumentShare | nearest marks, before, then after (step, type, phase) |
|---|---|---|---|
| 1 | 3934.7000007629395 | 0.0034564238295396142 | 11 drag start, 11 drag up |
| 2 | 17536.59999847412 | 0.00344422443759596 | 15 seam start, 16 drag start |
| 3 | 16389.80000114441 | 0.003569293329425163 | 16 drag settle, 17 seam start |
| 4 | 19067.60000038147 | 0.0035977249050358905 | 18 drag start, 18 drag up |
| 5 | 2253 | 0.0038615149283377373 | 24 drag settle, 25 seam start |
| 6 | 20285.10000038147 | 0.00392406326016445 | 26 drag start, 26 drag up |
| 7 | 23310.10000038147 | 0.0037666065931694893 | 30 seam start, 31 drag start |

- The full gap lines, including gapStart and gapEnd, are in t-30-read-s3-1220-d1.json.

**Reading of the observations, as the reader's fields print (no cause or fix proposed):**
- O1: every R-span of M1 to M3 and D1 reads `neither`. Durations were 41.3 to 56.8 ms and ratios 2.81 to 4.14, so none reached the 100 ms of the confirm clause and none fell below 1.5.
- O2: the drag, wheel and fit R-spans read `confirm` where a window followed. The seam and open spans read `neither`.
- O3: M1 to M3 had no long gap. D1 had 7 long gaps, all `kill` with no R-span near. Their nearest marks are listed above.
- The reader shows no instrument share over 1% (D1 shares 0.34% to 0.39%).
- This matches the form's §5.1 case of no long gap on the measure build and long gaps under run D.
- The form's stops (§5.3) were recorded by name, as the reader and suite print them:
  - no positive-control failure;
  - hiddenAt empty in every run;
  - metrics lines present in every run;
  - no `layers` line unpaired in any run;
  - one control failed: D1's close-clock;
  - no stop to the runs.

## Raw files (T/..., sha256)
Run logs:
- t-03-b1.log: 9e3b879dbd8d0a6d93187b630521a1b906bf3730213b3619c58bf3d9bb5c098d
- t-06-b2.log: 34dda461557ca7c177ebda9eb2e7a31bcf7647a402a73c4c78812084b256860f
- t-09-m0.log: ae332b49459dc704bcd9f0784e05525675d13a6ac8555a1f0a82a902fc915d56
- t-13-m1.log: 7a5ad82bf01e9313c6738381117c7d4f8b5cec3428bd60f67b27546922ce2f96
- t-18-m2.log: fd67f341830202f2f2ab14386530822c2e51d699fdf435e8472ab50f942e7e3c
- t-23-m3.log: 695a2b35a195e8ab219b8bfcb4db1f3425f2c1577114f3e2c4c44fa71357d869
- t-28-d1.log: 5a84bbde3554f458be72db5f32a92018b0d36e97af6cdee48cd00f35b958a872

JSONL and readings:
- t-14-out-stall-s3-1220-m1.jsonl (726337 bytes): d12969db4c1702249bea21f11071c99aa14e7bcdb55aae91f2430cbec4164cf6
- t-19-out-stall-s3-1220-m2.jsonl (727233 bytes): ca7c571f408612ec4486c1f5e1b3ab983650feed9764ba60ec3636237b0da374
- t-24-out-stall-s3-1220-m3.jsonl (726540 bytes): 496edd7fcec675bb7fa300a0d923b76540ba3e3c22e8c72cbec755dee3b8ad7c
- t-29-out-stall-s3-1220-d1.jsonl (866953 bytes): d09420c9ab35b29d48b21a2f627f9b107573053a55b217e3f57159e6cdaf58af
- t-15-read-s3-1220-m1.json: 12e41c3a2bfaccc4e11fa5cfb078173e090c702fe8f7358156eaba70769fdc3a
- t-20-read-s3-1220-m2.json: 8fd795f606f4829fe4461f10a0088663e7d548028002cd797076ee107ddd8374
- t-25-read-s3-1220-m3.json: 264f1e3e5477ddb1b9fd940297707f038814ade90a815095d941843e000556c8
- t-30-read-s3-1220-d1.json: 4fef8e86c8638d615b8e9f757cfd90e7d8acf27016b78c598c5659c0001dad84

App logs (both are opened for appending, so each copy holds earlier runs' lines too):
- t-10-out-measure-app.log (277 bytes, after M0): b6d83da5e0fa944ab5863c79b667d5ed306cb0cc05ee6057d48ffc4d5cb806c5
- t-14-out-measure-app.log (554 bytes, after M1): 14fe66bda5daac10044c09303bbacf1962849f26f1b4d69db46892fc96d46514
- t-19-out-measure-app.log (831 bytes, after M2): c2d50b890971a6e5d0a9bcbbb62fc6ac55fec4ae0578c94d6cc96c1827d1a2e4
- t-24-out-measure-app.log (1108 bytes, after M3): 48865904dac3ee58675cefaf63e2c96303ba82fc4d6866dd2fd1752923eb3128
- t-29-out-measure-app.log (1108 bytes, after D1): 48865904dac3ee58675cefaf63e2c96303ba82fc4d6866dd2fd1752923eb3128
- t-29-out-app.log (D1's dev log, 0 bytes): e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855

Images and configs (all copied from D:/wt/recentre-1220/frontends/shell/e2e/out):
- The suite's four case1 start and end PNG pairs (t-10, t-14, t-19 and t-24 `-out-recentre-crossing-e1-*`) are each 107990 bytes with sha256 cf7fd271ad7847389f4e0dd213d2d537171467ab061d34615974bc570593f519.
- t-10-out-tauri.measure.conf.json: 2bf555393821945dc6ecd4b3c603bfbbab4a24131cd7436551df7ef1955f8970
- t-29-out-tauri.e2e.conf.json: 71f983bb5c50758ced7a233b2532ff98c426a55a9f506e933ca5d51300a73094

Session logs (new names in the profile's log folder after each run; listed by name only, never opened, and no hash was taken):
- M0: session-1797805727.log
- M1: session-1797805989.log
- M2: session-1797806261.log
- M3: session-1797806533.log
- D1: session-1797806968.log
- The folder held [withheld] names before the first run, and one name was added by each run ([withheld] after D1).

## Step 8 after each run
After each run's step 8 (t-10, t-14, t-19, t-24, t-29-after-*.txt):
- Both floors held.
- No spatial-ide-shell.exe was running, and there were 0 LISTENING rows on 9223 and 5180.
- The process scan by command line printed only `procs-scan-done`, so none of my processes was left.
- The fixture stayed 29933646 bytes with sha256 fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49 after each run.
- The output folder's new names were each marked NEW in those files.

## After all (t-31-after-all.txt)
- HEAD was 9d002d69eb969f8962aee71aa2692354b50e7dfc and the porcelain printed nothing.
- Both floors held.
- No app was running, and there were 0 LISTENING rows.
- The fixture hash is unchanged.
- The machine status printed `holds none` and `bookings none`, rc 124.
- The output folder holds 16 names, the ones listed above.

## Holds (masked)
Each hold file (m-03, m-05, m-08, m-12, m-17, m-22, m-27) holds one MACHINE_HOLD line for project=SpatialIDE (shared, cores 0-15, affinity FFFF) and one MACHINE_RELEASED line. No hold waited out, and no exit code 96 to 99 came.

## Audit log
None printed: no output named the audit log. `T/audit` stayed empty.

## Processes stopped
None.

## Files
- Files I wrote: everything under T, including the scripts s-01-terms.sh, s-02-before.sh, s-04-procs.ps1, s-05-after.sh and s-06-compact.mjs.
- Files I read: f-01-form.md, f-02-adv22.md, WT's e2e/README.md (the "Recentre crossing spec" entry), and my own t- files.
- Reads of git: HEAD and `status --porcelain` in WT, and the two `git show` copies.
- C:/dev/spatial-ide: only the fixture's size and sha256.

## Paths needed and not given
None. I used `$LOCALAPPDATA/dev.spatialide.shell/logs` as the log folder (listed by name only).

## Departures from the brief
- The "fixture under `timeout 300`" check ran as `stat` plus `timeout 300 sha256sum`.
- The log folder holds [withheld] names, so I stored the listings in T (l-00 to l-29) and gave new names only.
- I put THE TERMS' and step 8's checks into script files (s-01 and s-05), per "Scripts in a file".
- s-06-compact.mjs prints the reader's JSON fields one line per R-span; the figures above come from it (M1's from the reader's printed output). The reader's own JSON files are the verbatim record; the `recorded` control array and the `otherLayers` lists are not reproduced here.
- Both ancillary Bash calls to the machine status ran in a check script, not in a hold (listings and status only).
- No timed run began after 05:00Z (the last started at 22:46Z).

No call was refused.

---

*Custodian's filing note (2026-12-20): the timed series S3's report (ADV-2026-12-20-22 items 3 and 4), as it arrived, its lines without the two-space indent the message frame adds (16294 bytes, sha256 4634e95742a047b82e4ebf4164d5e06517aa9bb50569b95bee2df218241da150), with 3 figures withheld as `[withheld]`: the count of names in the app's log folder on the laptop, before the series and after it, a figure of a folder on the laptop under ADV-2026-12-18-16 item 1; the listings stay in the series' own output folder, outside the repository. As filed above this note: 16312 bytes, sha256 7b7cea63a7e4b420682e17075bf9b9e24cde898af10bdc0fd4aa30494c048efc. Agent ad2c898e9caa62b0d (tester), claude-sonnet-5-5 alone by the facts script, its calls from 2026-12-20T22:00:00Z to 2026-12-20T22:56:07Z; dispatched at 2026-12-20T21:59:16Z with a brief of 15992 bytes, sha256 3160c7c1a72c153863d9b7fd16cdfb5a5c83d8696348ef1121096887705014de. The main checkout appears as the recorded starting folder of 36 Bash calls, the shell's own, and in the text of 4 Writes and of the report; the scripts in the output folder name one path there, `target/fixtures/manual-walkthrough/100k-happy-path.parquet`, the fixture read for its size and hash. Checked before filing, by script: the 23 sha256 values the report lists match the files in its output folder, and the last pass line of each of the five suite logs is the one the report quotes.*
