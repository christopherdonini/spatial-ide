COVERING P-B, THE RUNS: STOPPED at step 5, the third short run (Q2 on P at the base): the cell did not end, exit 2; suites green 12 of 12; no timed cell was started.

Model: claude-sonnet-5-6, as my environment states it. No model override. No context handoff.

WHAT RUNS NOW
Nothing of mine (check at 2026-12-27T17:49Z: no own process, no LISTENING row on 5180 or 9223).

WHAT STOPPED IT (log D:/wt-data/pb-runs-1227/t/t-22-short-q2-p-base.log, whole)
Verbatim:
  unplaced-rows-timing Q2 on P (D:\wt-data\covtrial-1221\files-2\P.parquet), base, exe D:/wt-targets/canvasfree-base-1226/release/spatial-ide-shell.exe; SHORT RUN (--short): 1 warm-up, 2 trials, no figure of it is a result
  e2e: the launched app's store is D:\wt-data\pb-runs-1227\tmp\spatial-unplaced-timing-g3xvu8\spatial-store (kept)
  unplaced-rows-timing: Error: waited 90000ms for rest (in flight or queued 10, trace lines 512, statement end seen false, gave way false)
  unplaced-rows-timing: the cell did not end
  rc=2
Paraphrase of the stack lines between the error and the last two lines, all in frontends/shell/e2e/unplaced-rows-timing.mjs: until (line 121), rest (110), q2 (157), cell (261), the top level (291).

What it shows and does not:
- No trial line was printed, so the warm-up trial itself did not reach rest.
- The bound was the short mode's 90,000 ms. The script's full mode allows 300,000 ms. Whether the full cell would end is not known.
- rest() needs the counter of in flight and queued at 0 and 3 s without a new trace line. The message gives 10 and 512. It does not show whether the app was still working or the counter had stuck. No Apply was pressed, so this is not the case the worker described (after an Apply). No statement exists at the base.
- No call answered that the page or browser was closed. The script stopped its own app. The app's output is in D:/wt-data/pb-runs-1227/t/t-22-short-q2-p-base-out/measure-app.log; no line of it matches panic or error.
- I changed nothing and ran it once. A correction of the script is not mine.
- Q1 on S at the base and Q2 on S at the base ended their cells (rc=0, logs t-20 and t-21). No figure of any short run is given here.

THE SUITES, each run once, at head f646f76c1f2478cf2337d33b4fdb8550172d78ea, from D:/wt/pa-build-1222/frontends/shell. Logs in D:/wt-data/pb-runs-1227/t. No warm-up end, no failed step, no VOID.

| # | Command | Exit | Result | Log |
|---|---|---|---|---|
| 1 | e2e:open-fills-fit-view, head measure exe | 0 | "==== 4/4 PASS ====" | t-08 |
| 2 | e2e:layout | 0 | no single summary line; 13 summary rows PASS | t-09 |
| 3 | e2e:regression | 0 | no single summary line; 17 summary rows PASS, NET' INFO | t-10 |
| 4 | e2e:jobs, --slow and --fixture as briefed | 0 | "==== 11/11 PASS ====" | t-11 |
| 5 | e2e:selection | 0 | "[selection] 18 PASS, 0 FAIL: ..."; EXPORT-TODAY is SKIP by the suite's design | t-12 |
| 6 | e2e:table, zone counts [402,392,389,421] | 0 | "[table] 4 PASS, 0 FAIL: PC-E1=PASS PC-E2=PASS PC-E3=PASS PC-E4=PASS" | t-13 |
| 7 | e2e:console | 0 | 12 summary rows PASS; MEASURE' SKIP (opt-in, not set); its REGRESS' row ran regression and admission, both exit 0 | t-14 |
| 8 | node e2e/colour-refill.mjs | 0 | "==== 3/3 PASS ====" | t-15 |
| 9 | node e2e/source-changed.mjs (pre-check route) | 0 | 8 summary rows PASS; report says launched true, precondition "formerly occupied AND formerly hovered" | t-16 |
| 10 | e2e:wide-decimal, head fixture | 0 | 4 summary rows PASS | t-17 |
| 11 | e2e:broken-row | 0 | "==== 5/5 PASS ====" | t-18 |
| 12 | e2e:residency-harness --wire-identity --arm candidate | 0 | "render-trace field-sequence identity (proxy): PASS -- line-multiset-identical across OFF-ON-ON-OFF" | t-19 |

Each suite's report files and pictures are in the folder t-NN-<name>-out beside its log. e2e:unplaced-rows was not run, as briefed. No step failed, so the question about the new request did not arise; a pass does not show that any step would notice it.

APP OUTPUT, A GAP
For the suites that launch by tauri dev, e2e/out/app.log stayed at 0 bytes, dated before my session, so their app stderr was not captured. measure-app.log was copied for suite 1 and the short runs.

THE BUILDS (each rc=0, status empty after each)
npm build head (t-03), cargo build --no-default-features head (t-04), build:measure head (t-05), npm build base (t-06), build:measure base (t-07). The two measure exes differ:
- D:/wt-targets/pa-build-1222/release/spatial-ide-shell.exe, 73351168 bytes, 2026-12-27 17:20:31 +0100, sha256 cd26dbe9eb01764a8b8acb9d163bff606b21228ab747a1e78537a4fd9e494138
- D:/wt-targets/canvasfree-base-1226/release/spatial-ide-shell.exe, 73349632 bytes, 2026-12-27 17:31:24 +0100, sha256 964b51434fd300e8a6f9150c50c325b95313d8353125d6ae0f28a1317dd99105

THE FIXTURES (t-02, "test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 31 filtered out; finished in 106.08s"), in D:/wt/pa-build-1222/target/fixtures/manual-walkthrough
- colour-refill-300k.parquet, 328242802 bytes, sha256 2ce715fd1a9e797099bcbe252b462069a523f390fd7561a99de813818830af84
- broken-last-row.parquet, 667482 bytes, sha256 90d39da717d09fa20285269fabb5a27ef35f324158d21b996d6b264027ca4ff8
- wide-decimal.parquet, 4442 bytes, sha256 0b1c41cf3d367fa402de0374294eb407d4856f0980b27f8c99dc1af3c27da28a

HOLDS AND CHECKS
- 21 holds (m-01 to m-21), 21 releases, all shared. No floor line UNDER, no script CHANGED, no appfree exit 94. Each call's exit code was 0 except the last (2).
- Opening (t-01) and closing (t-23): both heads unchanged, both statuses empty, floors held, S, P, BA and the share equal their records, and the 15 suite fixtures under C:/dev/spatial-ide/target/fixtures equal before and after.
- At the opening another tester's app held 5180 and 9223; it was gone by the closing check, and I touched nothing of it.

PROCESSES I STOPPED
Seven suites left their app open: layout, regression, selection, table, console, source-changed, residency-harness. For each I ran taskkill //T //F on the root cmd.exe of its own "npx tauri dev" tree, whose command line holds pa-build-1222: pids 27600, 57672, 66244, 23236, 50156, 78000, 15296. Each check after it read 0 own processes. The layout kill's output is in my session only; the other six are in t-NN-<name>.closed.txt.

FAILURE CLASSES, for the suite results (no measurement is handed on)
- Product interface: the suites ran as committed, through their own launch and test hooks; the native file dialog is not exercised.
- Result claims: each points to a log named above.
- Operator-facing lines in a results file: none written; the RESULTS.md draft belongs to part two.
- Assertion reached: the 12 suites reached theirs. The third short run did not.

WHAT THE RUNS DO NOT SHOW
No frame time, first pixels, stable view, picking or cancel latency, or memory figure. Nothing on Q1 to Q5 or their stops, on P2, P3, P5 or P6, or on the base beyond two short cells. Nothing on macOS or Linux.

DEPARTURES
- The "placeholder" hand-back of the earlier turn, already recorded.
- The apps that suites left open were closed after the hold's release, not inside it.
- The layout kill was not written to a file.
- One over-long output was saved by the tool while I read suite headers (earlier turn); I did not open it.

REPORT PATH: state/consults/gates/2026-12-27-covering-piece-p-b-the-suites-and-the-timed-runs-tester-report.md

Refusals: one, in the earlier turn, the second hand-back, refused by the SubagentHandback tool, verbatim: {"success":false,"message":"Nothing was sent: an earlier report of yours was already delivered (SubagentHandback delivers one report), so this one did not reach your caller. Stop now."} No hook or permission check refused any call.

---

*Filed by the custodian as the tester gave it, unchanged.*
