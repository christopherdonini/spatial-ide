VERDICT: PASS WITH NOTES — the re-centring stall instruments at a6a43966, reviewer, second attempt: C1 closed; E1 closed; W1 true; W2 true; W3 true; new tests present 5 of 5; mutations evidenced 9 of 9; files 13 of 13; lines 959 of 1,050; dist-clean at N PASS; sights none; a prediction touched none; posture (a) changes nothing (b) changes nothing (c) changes nothing; reviewed cut/recentre-stall-three-observations @ a6a43966d4f0045885d6becd84f488a3a9334d60

Nothing blocks. Two Documentation findings must be fixed before the merge:
- two test-file headers attribute Amendment 3's tests and mutations to "section 4";
- the closing record must use git's count of the change from H.

**Checks before the items** (s01):
- HEAD is N, and the tree is clean.
- H is an ancestor of N (exit 0).
- H..N holds 0 merge commits. Its commits are 3300c925d, 4c2b22b4d and a6a43966d.
- `ls-remote` gives a6a43966d4f0045885d6becd84f488a3a9334d60 for refs/heads/cut/recentre-stall-three-observations.
- The records checkout is at a6317fb64ad87c18f8da412d6feba25503d1d359.

## 1. C1: closed

stallTrace.ts at N:
- `emit` measures around `console.debug` and adds the cost to `emitMsSinceSpan` (`+=`).
- `emitSpanLine` copies the sum into `carried`, sets the sum to 0, then emits with `prevEmitMs=${carried}`. Its own emission then adds to the new sum.
- `emitMetricsLine` goes through the same `emit`, so its cost joins the sum.

So every line emitted since the span line before is summed: that span line's own emission and each metrics line after it. The next span line carries the sum, and the span line that carries it starts the next sum with its own emission. This is ruling item 2 and Amendment 3 item 2, as written.

**The metrics line's fields are unchanged.** `emitMetricsLine`'s template is not in the diff: `t`, `updateAttributesCount`, `updateAttributesTime`, `framesRedrawn`, `setPropsTime`, and no `prevEmitMs`. T6 and T7 are unchanged.

## 2. E1: closed

- T13 is unchanged and stands for O1's thresholds (ruling item 3; Amendment 3 item 5).
- O2's 50% and 10% are tested at their edges by T30 and T31, and O3's 1,800,000 by T32 (item 4). The reader's compares are `share >= O2_INSIDE_SHARE`, `share <= O2_OUTSIDE_SHARE` and `p >= O3_POSITIONS`, in `o2Of` and `o3Of`.
- The control's "below 1" is T20's, as Amendment 3 item 5 says.

## 3. W1, W2 and W3

**Byte checks, by my script (s05):**
- Each fence of the ruling (W1, W2, W3 and M) matches its stated line count, byte count and sha256.
- W1 is found exactly once in stallTrace.ts's header at N (the ` * ` prefixes stripped, the lines joined by one space). It is wrapped over three comment lines.
- W2 is found exactly once in e2e/README.md at N.
- W3 is found exactly once in recentre-crossing.mjs's header. It sits on one physical line; "With no flag the path above is unchanged." moved to the next line, which is wrapping.
- The replaced texts are gone: "observer only, with no check." 0 times, "observer only, no check" 0 times, and both old W1 sentences 0 times.
- Nothing else of the header sentences changed (diff).
- My count function was self-tested on a control.
- Amendment 3 on main also matches Fence M byte for byte, after one empty line.

**W1, each clause against the code: true.**
- "measured around the `console.debug` call": `before` is read, then `console.debug(line)`, then `performance.now() - before`. The line is built before `emit`, so its building is not measured.
- "costs of every line emitted since the span line before are summed and carried on the next span line as `prevEmitMs`": see item 1.
- "(the form's Amendment 3, item 2)": this reference is correct.
- "metrics line carries exactly the page time and the four fields … in that order, and no `prevEmitMs`": the template, and T7.
- "its emit cost is part of the sum the next span line carries": the metrics line's emission goes through `emit`'s `+=`.

The declaration's doc comment on `emitMsSinceSpan` is also true.

**W2, each clause against the code: true.**
- "adds case 3 after case 2": `if (OBS) await case3(ctx)` follows `case2` in `main`.
- "by a DOM click": `btn.click()` inside `page.evaluate`.
- "observer only: it checks nothing about the map and records no PASS or FAIL": `case3` calls no `record`.
- "the run ends VOID if the button is not found": `throw new Void(...)` leads to `voided`, which prints VOID and exits 2.

**W3: true,** on the same code.

## 4. The five new tests

All five are present, and each asserts what its row claims.

- **T29** (stallTrace.test.ts):
  - The clock queue gives costs of 4 (span 1), 6 (metrics), 3 (span 2) and 1 (span 3). The metrics line's page-time read comes first, as the code reads it.
  - It asserts `prevEmitMs=0`, no `prevEmitMs` on the metrics line, `prevEmitMs=10` (4 + 6) and `prevEmitMs=3`.
  - Row: matches.
- **T30** (stallObserverRead.test.mjs):
  - 1000 of 2000 ms reads `inside-attribute-timer`; 999 reads `between`. Both have O2 `confirm`, so `gapTimes` is computed.
  - The gap 4800 to 6800 ends after `lo` (5000) and at or before the second window (7000), and 2,000 ms meets `LONG_GAP_MS`.
  - Row: matches.
- **T31:**
  - 200 of 2000 reads `outside-attribute-timer`; 201 reads `between`.
  - 200/2000 is the double nearest 0.1, so it equals `O2_OUTSIDE_SHARE` exactly.
  - Row: matches.
- **T32:**
  - The near R-span ends 50 ms before the gap, so it is near by the "just before" clause.
  - 1,800,000 confirms; 1,799,999 reads `neither`. `nearTotalPositions` equal to a one-element array pins "one near R-span".
  - Row: matches.
- **T33** (watchdog.test.ts):
  - The gate is true (from `beforeEach`), and `begin` reads 100. After `end("layer-construct")`, `__checkForTests(100 + WATCHDOG_PHASE_TIMEOUT_MS + 1)` names no stall.
  - With the delete dropped, `check` would see 5001 > 5000 and name a stall.
  - Row: matches.

**The runs:**
- **The reader test at N:** 20/20 passed, rc=0 (w-05, written 20:00:59Z, after N's commit at 20:00:52Z).
- **The vitest files by name:** 16 passed, rc=0 (w-01). This run was made on the working tree before the commits (20:00:22Z; the first commit is 20:00:43Z), and the worker discloses it.
- **At N:** `npm run verify`'s whole vitest run gives "Tests  1789 passed | 1 expected fail (1790)" (w-11). That is two more than H's 1788, consistent with T29 and T33.

## 5. The mutations, from the logs: 9 of 9 evidenced

**mut-run.mjs:**
- It checks that the file equals the commit before it applies a mutation.
- It requires exactly one occurrence of the text it replaces.
- It runs only the named test files.
- It reads failures from vitest's JSON, or from the reader test's FAIL lines.
- It reverts with `git checkout --` and compares the reverted bytes with the commit's.
- It prints porcelain.

**w-07:**
- It starts with `HEAD a6a43966d4f0045885d6becd84f488a3a9334d60` and was written at 20:01:52Z.
- Every entry shows "reverted bytes equal the commit's: true; porcelain after: empty".
- It ends "ALL-CLEAN true" and rc=0.

| M | Changed line(s) (from the log) | Red on the named test | Other failures, by name |
|---|---|---|---|
| M5 | `console.debug(line)` becomes `console.debug({ line })` | T5 | T6, T7, T29, T1 |
| M6 | `+= … - before` becomes `+= 0` | T6 | T29 |
| M7 | ` framesRedrawn=…` dropped | T7 | none |
| M8 | PREFIX becomes `"[render-trace] [stall-obs]"` | T8 | T5, T7, T1, T9 |
| M29 | `+=` becomes `=` | T29, on the sum by reading (the third span still carries 3; the second reads 6, not 10) | none |
| M30 | `>= O2_INSIDE_SHARE` becomes `>` | T30 (19/20) | none |
| M31 | `<= O2_OUTSIDE_SHARE` becomes `<` | T31 (19/20) | none |
| M32 | `p >= O3_POSITIONS` becomes `>` | T32 (19/20) | none |
| M33 | the gated branch's `openPhases.delete(phase);` removed | T33 | none |

- **M1 to M4 need no new run.** watchdog.ts is byte-identical at H and N (s05; ruling item 8). They stand at e3d44c846, from S1's w-14, as the first attempt recorded.
- **M9 to M28 stand at 027c0b1ce.** WorkingCanvas.tsx, WorkingCanvas.stallObservation.test.tsx and stallObserverRead.mjs are byte-identical at H and N. The reader test file only gained T30 to T32, a helper and its header; the bodies of T12 to T28 are unchanged.

## 6. The ceilings

§7's counting command, `git log --no-merges --numstat N --not B -- <13 Scope paths>`:
- B is 0be3140da1a8eab3caac9aadf6767b2ecc41a463, an ancestor of N.
- B..N holds 0 merge commits, in 7 commits.
- My awk was tested on a control.

| File | Counted | Planned |
|---|---|---|
| watchdog.ts | 25 | 20 |
| stallTrace.ts | 55 | 50 |
| WorkingCanvas.tsx | 8 | 18 |
| watchdog.test.ts | 60 | 55 |
| stallTrace.test.ts | 85 | 45 |
| WorkingCanvas.stallObservation.test.tsx | 116 | 100 |
| stallObserver.mjs | 114 | 132 |
| recentre-crossing.mjs | 40 | 32 |
| pan-anchor.mjs | 15 | 22 |
| checkDistClean.mjs | 5 | 4 |
| e2e/README.md | 4 | 7 |
| stallObserverRead.mjs | 218 | 250 |
| stallObserverRead.test.mjs | 214 | 225 |

- **Totals:** 959 lines ("959 <= 1050: true") and 13 distinct files ("13 <= 13: true"). No file outside the Scope changed.
- **Above plan:** seven files are above their planned figure. Under Amendment 3 item 6 (the advisor's reading, not the human's), that is not an overrun and owes no class 8 record.

**`git diff --numstat` from H to N, as git prints it:**
```
1	1	frontends/shell/e2e/README.md
3	1	frontends/shell/e2e/recentre-crossing.mjs
25	2	frontends/shell/e2e/stallObserverRead.test.mjs
18	1	frontends/shell/src/diagnostics/stallTrace.test.ts
9	5	frontends/shell/src/diagnostics/stallTrace.ts
11	1	frontends/shell/src/diagnostics/watchdog.test.ts
```
That is 6 files, 67 added and 11 deleted, 78 in all.

**Against the worker's report:**
- Its per-commit numstat matches git for all six files.
- Its "files 6" matches.
- Its per-file §7 figures and its totals of 959 and 13 match mine.
- Its "lines 59" (first line) and "79" (the next paragraph and the departures section) are both wrong: git gives 78. The custodian's filing note already records this.

## 7. The release bundle's check at N

**w-11-verify.log's check:dist-clean line, verbatim:** "check:dist-clean: PASS -- 0 hits for 28 instrument identifiers, 0 surviving call sites for 2 expected-absent-caller identifiers, and >=1 surviving call site each for 7 expected-present identifiers, across 4 dist file(s)." The log ends `rc=0`.

**My one run,** `timeout 120 node D:/wt/recentre-1220/frontends/shell/e2e/checkDistClean.mjs`: the same line (string compare, true), exit 0. The script takes dist from its own location (`SHELL_DIR` from `import.meta.url`).

**Built at another head:** nothing I read shows it.
- All four dist files are dated 2026-12-20T20:06:15Z. That is after N's commit (20:00:52Z), after the mutation reverts (20:01:52Z), and one second before w-11's vitest start (21:06:16 local, so 20:06:16Z).
- HEAD is N, the tree is clean, and origin is at N.
- The bundle names (index-BDOdST8d.js, bootstrap-CPz6tpEP.js) equal H's. That is expected, since the gated code is absent from the release build, and it is why I rely on the times rather than the names.

## 8. §8's sights, against the diff from H: none

1. **Absent.** watchdog.ts and WorkingCanvas.tsx are byte-identical at H and N, and dist-clean passes at N.
2. **Absent.** watchdog.ts is unchanged; only its test file changed.
3. **Absent.** WorkingCanvas.tsx is unchanged.
4. **Absent.** The one added line holding `[render-trace]` or `view-state` is the README paragraph's existing text carried in the W2 line. No emitted line's text changed except the value of `prevEmitMs`.
5. **Absent.** The tokens onAfterRender, fitToExtent, capturePixels, e2eSetViewState, onViewStateChange, buildLayers and offsetFrame appear 0 times in the added lines, and none of those files changed.
6. **Absent.** No `_onMetrics`, `setProps` or deck import appears in the added lines.
7. **Absent.** The added `OBS?.mark("up")` does nothing without the flag (`let OBS = null`). The header changes are comments.
8. **Absent.** `registerE2eHook` appears 0 times.
9. **Absent.** There is no app string, no docs/08 claim and no package file change. The sum is a correction of the instrument, not a fix of the stall.
10. **Absent.** No run exists.
11. **Absent.** `verify-mutation` appears 0 times in the added lines. The worker's report mentions it only to say no record calls a verify-mutation run an observation. Mutations were observed by mut-run.mjs.
12. **Absent.** WorkingCanvas.tsx is unchanged.
13. **Absent.** Amendment 3 was committed on main at 9bd6e3b9e (19:56:22Z, records only: form, ruling, plan and queue files, no code), before the first correction commit at 20:00:43Z.

## 9. The ruling's other points (item 6)

**The "up" mark is present.** `OBS?.mark("up")` follows `page.mouse.dblclick` in `case2`, before `settleLines`, the same shape as `drag`'s mark after `mouse.up()`. It records phase "up" with type "dblclick" (stallObserver.mjs `mark`). The reader pairs R-spans on start marks only (`rSpansOf`), so pairing is unaffected. The mark can appear among a kill reading's `nearestMarks`, as intended.

**Made untrue by the difference:**
- **stallTrace.test.ts's header** says "T5 to T8 and T29 of RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md section 4". T29 is Amendment 3 item 4's, not §4's.
- **stallObserverRead.test.mjs's header** says "T12 to T28 and T30 to T32 of … section 4" and "(M12 to M28 and M30 to M32) is the form's section 4 table". T30 to T32 and M30 to M32 are in Amendment 3 item 4's table.

**Not made untrue, but incomplete:** stallObserverRead.mjs's own header still says its proof is the test "(T12 to T28)". The file is not in the diff, and the worker flagged it. The sentence is still true but now incomplete.

**Checked and true:**
- The other added comments, test names and README text. T6's name ("the second line carries the first line's measured emit cost") stays true for two span lines in a row.
- T29's clock comment and T33's "reads 100".
- The header's "Each test loads the module afresh, so the carried emission cost starts at 0".
- `case3`'s own comment.

## 10. Posture

- **(a) docs/09: changes nothing.** The change is the instrument's sum, tests, comments, a README sentence and a mark in an observer-only harness path.
- **(b) ADR-019 and ADR-020: change nothing.** No file under protocol/ or kernel/ changed (s14 count 0).
- **(c) What the page may call, its commands and `capabilities/`: changes nothing.** No file under frontends/shell/src-tauri, no docs and no package file changed (s14 count 0).

## 11. The verdict: PASS WITH NOTES

### Correctness
None. C1 is closed.

### Evidence
- **None blocking.** E1 is closed.
- **Note:** the three vitest files were run by name only on the pre-commit working tree (w-01, disclosed). At N they ran inside `npm run verify`'s whole suite: 144 files passed, 1789 passed and 1 expected fail, two tests more than at H. Every mutation run printed HEAD N. I take this as sufficient.

### Architecture
None new. The first attempt's note on a leaked app with a reused tag went into ruling item 6's line for the tester's brief at S3.

### Documentation (must fix before the merge)

**D1.** The two test-file headers in item 9 give Amendment 3's tests and mutations as §4's. These are the worker's comments, not the human's wording. Suggested words, each clause checked against the form:
- **stallTrace.test.ts:** replace "T5 to T8 and T29 of RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md section 4:" with "T5 to T8 of RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md section 4 and T29 of its Amendment 3, item 4:". T5 to T8 are in §4's stallTrace table, and T29 in Amendment 3 item 4's table.
- **stallObserverRead.test.mjs, first sentence:** replace "T12 to T28 and T30 to T32 of RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md section 4:" with "T12 to T28 of RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md section 4 and T30 to T32 of its Amendment 3, item 4:".
- **stallObserverRead.test.mjs, second sentence:** replace "(M12 to M28 and M30 to M32) is the form's section 4 table." with "is in the form's tables: M12 to M28 in section 4, M30 to M32 in Amendment 3, item 4."

These are comment-only changes. They change no assertion and need no new mutation run. Under the test file's own header, the reader's proof is a run at the commit that holds the reader, and the reader is not touched.

**D2.** The pull request's body and the closing record give the change from H as git gives it: 6 files, 67 added, 11 deleted. They do not carry the report's 59 or 79. The first attempt's D2 (8 and 6 for the fourth commit, and not repeating the first S1 report's sentence) stays as ruling item 6 orders it.

### Nit
- stallObserverRead.mjs's header "(T12 to T28)" is now incomplete. Changing it changes the reader's file, which under §4 obliges a new reader-test run before any reading. That choice is the advisor's.
- The constants declared more than once (the first attempt's nit) were taken with nothing ordered.

**For the record:** a FAIL is not given, and no finding touches a prediction. Amendment 3 item 3 narrows what the instrument share means; §5.3's 1% flag still stops nothing, and no §5.1 reading uses `prevEmitMs`.

## Commands run (all exit 0)

Every command used full D: paths and no `cd`. The scripts were written with quoted here-documents into D:/wt-data/recentre-codegate2-1220/ and run there under `timeout 120`. Each command's output went through `head -c 2000000` to a log beside the script, with the exit code appended as the log's last line.

**Departure:** the first call, `timeout 60 mkdir -p D:/wt-data/recentre-codegate2-1220; echo "exit $?"`, wrote no log. It printed "exit 0".

1. **s01-git.sh:** rev-parse HEAD; status --porcelain; merge-base --is-ancestor H N; log H..N; rev-list --merges --count H..N; ls-remote origin refs/heads/cut/recentre-stall-three-observations; diff --numstat H N; diff --numstat origin/main...N.
2. **s02-diff.sh:** `git -C D:/wt/recentre-1220 diff H N` (186-line log).
3. **s03-reader.sh:** a grep of stallObserverRead.mjs for the O2 and O3 compares and constants.
4. **s04-form.sh:** `wc -l -c` and a heading grep of the form in the records checkout.
5. **s05-words.mjs** (node):
   - the ruling's fences W1, W2, W3 and M against their stated counts and hashes;
   - W1 to W3 found once in their files at N, by `git show`, and the old texts absent;
   - Amendment 3's bytes on main against Fence M;
   - H against N for seven unchanged files.
6. **s06-case3.sh:** a grep of recentre-crossing.mjs for case3, Void, marks and exits.
7. **s07-marks.sh:** stallObserver.mjs `step` and `mark`; the reader's mark handling; §2.4 (a)'s mark wording.
8. **s08-ls.sh:** the file names in the worker's folder, and the byte sizes of the logs I read.
9. **s09-logs.sh:** the commit times of H and the three commits; the worker logs' modification times; w-01, w-05, w-08 and w-09 whole; w-11's head, line count, grep, tail and last byte.
10. **s10-w11.sh:** w-11, lines 66 to 112 and 140 to 235.
11. **s11-ceiling.sh:**
    - B ancestor of N; the merge and commit counts for B..N;
    - §7's counting command, summed per file beside the plan, with the comparisons printed;
    - the files outside the Scope; an awk control;
    - the sums of H..N.
12. **checkDistClean.mjs, run directly:** `timeout 120 node D:/wt/recentre-1220/frontends/shell/e2e/checkDistClean.mjs` to s12-distclean.log; exit 0.
13. **s13-dist.sh:** the dist file names and times; w-11's dist-clean line against mine; checkDistClean's dist resolution (grep); check-ignore on dist; porcelain.
14. **s14-sights.sh:**
    - token counts over the 67 added lines, with a control;
    - the added lines holding `[render-trace]` or `view-state`;
    - the H..N file count under src-tauri, protocol, kernel, docs and the package files;
    - main's commits touching the form, and the files of Amendment 3's commit;
    - the records checkout's HEAD; where OBS is set.

## Files read

**Records** (D:/wt/read-main-a6317fb6):
- **Read whole:**
  - ruling ADV-2026-12-20-21;
  - my first attempt;
  - the corrections worker's report, with its filing note.
- **The form, in part:** §4 (from its heading to §5), §6 to §8 (from §6's heading to §9's), and §13 through Amendment 3 to the end, Amendment 3 included.

**The branch at N** (D:/wt/recentre-1220):
- **Read whole:** stallTrace.ts, stallTrace.test.ts, watchdog.ts and watchdog.test.ts.
- **stallObserverRead.mjs:** its head to `toEvents`, and `o2Control` to `readRun`'s `o3Of`.
- **stallObserverRead.test.mjs:** its head through T28, plus its new tests by the diff.
- **recentre-crossing.mjs:** `drag` and `settleLines`; `case2` from the bound loop, `case3` and `main`; plus the grep lines.
- **Other files, by grep only:** stallObserver.mjs and checkDistClean.mjs.

**The worker's folder** (D:/wt-data/recentre-fix-1220):
- **Read whole:** mut-run.mjs, w-01, w-05, w-07, w-08 and w-09.
- **w-11, in part:** its head, a grep, lines 66 to 112 and 140 to 235, and its tail.
- **Not read:** ceiling.mjs, diff-fromH.txt, w-02 to w-04, w-06 and w-10. Also not read: S1's folder.

**dist/ at N:** names and times only, through my scripts.

REPORT PATH: state/consults/gates/2026-12-20-recentre-stall-three-observations-code-gate-reviewer-second-attempt.md

No call was refused.

---

*Custodian's filing note (2026-12-20): the reviewer's second-attempt code-gate report (ADV-2026-12-20-21 item 9), whole as it arrived, its lines without the two-space indent the message frame adds (21307 bytes, sha256 b860c0e64f56a1b8d4a392e9c442fb3a38e18b2a41a4b4cc6982abd32929d8ed). Agent a7cdb6c303bd34c9b (reviewer), claude-opus-5-5 alone by the facts script, its calls from 2026-12-20T20:32:40Z to 2026-12-20T20:38:43Z; dispatched at 2026-12-20T20:31:56Z with a brief of 8703 bytes, sha256 d030a680e0fbc3f74864bdcddf6e1017c84cb42ef5e11467da52320d12ac8309. The main checkout appears only as the recorded starting folder of 15 Bash calls, the shell's own. Its Documentation findings, which name comment and record texts the gate finds untrue or incomplete, go to the advisor (ADV-2026-12-20-14); nothing is changed, and no timed run starts, before the advisor's word.*
