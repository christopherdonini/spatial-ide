*The reviewer's build gate for the PLAN node `table-max-attribute-bytes-measurement`, attempt 1, at the branch head `b185dad5acdd98c944646506579b2438a12373f5` (PR 392, a draft; node:table-max-attribute-bytes-measurement@build-gate-reviewer): the head run repeated in a shared hold, with the worker's tree in its worktree, and the form and records read in a detached read checkout at main `ae22a9e80d7100785d0feb2984ace95ff1b4ba16`. Its dispatch noted at 2026-12-05T06:53:27Z (the hold note). Filed by the custodian from the agent's final message, received before 2026-12-05T06:58:45Z (date -u, the hold note), with the harness's two-space indent removed (19163 bytes, sha256 cd18b0d87082a7ddce150bcc97b6db72758ee95bbd8d1f9d0179e1eb38d5b7a6); the agent wrote no record file. Its N1 is the custodian's brief: the brief named `decodeBatch.ts` under the table folder, where the file is under the canvas folder; the gate checked the real file. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-05T06:53:21.454Z to 2026-12-05T06:58:26.251Z, 60 on claude-opus-5-5, Bash and Read; 30 Bash calls began in the main checkout's folder, the harness's start folder, matched by working folder alone, and the main checkout's tracked files were unchanged after.*

---

VERDICT: PASS WITH NOTES — cut/table-max-attribute-bytes-measurement @ b185dad5acdd98c944646506579b2438a12373f5. I repeated the head run: TM-1 to TM-3 pass, and its TMAB-RECORD lines are byte-equal to t-06-extract1.txt, to Amendment 2's fenced lines, and to both CI jobs' lines. P1 to P11 hold. §7 comes to 212 of 300. The script checks are green at C, and the constant's words are byte-equal to Amendment 1. There is no Correctness, Evidence or Architecture finding. One Documentation point needs the advisor's reading, and there are three notes.

## Check 1. The commits and the diff
- `git -C D:/wt/tmab log --format='%H %P %s' 42f36e36…..HEAD` (rc=0) gives two commits: T 0531a4aa73ea1956aad8a5b07ba0e3da3b156b18, whose parent is 42f36e36, then C b185dad5, whose parent is T. The merge base with origin/main (ae22a9e8) is 42f36e36.
- **T is the test file alone.** `git diff --name-status 42f36e36 T` gives one line, "A frontends/shell/src/table/tableCeilingMeasurement.test.ts".
- **T's text is the form's text** (script g-01). T's file is 9964 bytes, sha256 9f32f640a35ca90c96224b2e505c5ce684203110e45421a901572cd9ad239d98, with LF line endings and no CR. It is byte-equal to `tableSource.test.ts`'s first two lines at 42f36e36, then a blank line, then the form's §4 ts block.
- **The whole diff** (`origin/main...HEAD`) is two files, 210 insertions and 2 deletions.
  - In the test file, every line is §4's text, plus the three RECORDED MUTATION comments that §4 gives.
  - In `tableConstants.ts`, the only change is the replacement of F1's two lines by Amendment 1's words (check 8).
  - No line in the diff falls outside what §4 or §2 item 3 gives.

## Check 2. The head run, repeated (g-02)
- Run in a shared hold, from 2026-12-05T06:54:16Z to 2026-12-05T06:54:21Z (date -u), with timeout 600. The vitest rc was 0, and it did not reach its bound. `node --version` gave v24.18.1, and vitest reported v5.0.1.
- Test lines, verbatim with the paths shortened to "…", paraphrased in that one respect:
  - "✓ … > TM-1: D1, 32 utf8 columns of 2,097-byte values in 100-row batches, fed up to the ceiling: the count equals the kept blocks' bytes and is within it 310ms"
  - "✓ … > TM-2: … 332ms"
  - "✓ … > TM-3: … 95ms"
- Summary lines, verbatim: "Test Files  1 passed (1)" and "Tests  3 passed (3)".
- **The extract** (g-04-extract.txt, made by script g-04): 3 lines, 983 bytes, sha256 9f222ead056c1aaa95c05010866f9855e0e94163b9eaf071a004d9249f5e3bf7.
- `cmp` with D:/wt-data/tmab/t-06-extract1.txt gave rc=0, so the two are byte-equal and P10 holds at C on this repeat.
- My run log g-02-run.log has sha256 4a61df04193a4ccb08019ac1d2d2e05eb9befe3c66555e810ec59aefe1f6830a. It differs from t-13 only in the durations that vitest prints, which I did not read.

## Check 3. M1 as recorded
- **The three comments match the template** (g-01). Each is two lines, directly above its `it("TM-n:` line. Joined by one space, each is byte-equal to §4's template, with TM-n filled and `<commit>` set to T's full hash. Each is 222 characters as words and 232 with its indents and newline, so under 400. Each names its own test.
- **The worker's M1 files agree with them.**
  - t-09-m1.mjs checks that `this.held += bytes;` occurs exactly once, then replaces it with `this.held += 0;`. That is §4's M1.
  - t-08-tableSource.orig.ts is byte-equal to `tableSource.ts` at 42f36e36 (`cmp` rc=0). Its sha256, 2581e5ed…8aab, equals the head's.
  - t-10-run.log (7616 bytes, sha256 7bfed9df…68df) has rc=1, with "Test Files  1 failed (1)" and "Tests  3 failed (3)".
- **The failures in the log are the ones the comments state.** Each test fails at `expect(held).toBe(counted)`, at lines 180, 187 and 194. I read those lines at T, and each is that assertion. The messages, verbatim:
  - "AssertionError: expected +0 to be 67276080 // Object.is equality"
  - "AssertionError: expected +0 to be 65706800 // Object.is equality"
  - "AssertionError: expected +0 to be 684560 // Object.is equality"
- So each comment's "Failure: `expect(held).toBe(counted)` received 0" is as the log shows it.
- The 67276080 in TM-1 is 10 × 6727608: under M1, D1 keeps all 10 batches. That fits the case.
- T was committed at 05:52:00Z, before t-10 started at 05:52:37Z.

## Check 4. The record lines against the Results amendment (g-04)
- **The lines are the same in every copy.** Amendment 2's three fenced lines (the indent of four removed) are byte-equal to t-04-run.log's TMAB-RECORD lines, to t-06-extract1.txt and to my g-04 extract.
- **The log and extract figures match Amendment 2.**
  - t-04-run.log is 4953 bytes, sha256 4df3957b…b78b.
  - t-05-run.log is 4953 bytes, sha256 8e0935bf…95b5.
  - t-07 and t-14 both have sha256 9f222ead…e3bf7.
  - The start and end stamps of t-04, t-05 and t-10 in their start and end files are those Amendment 2 gives.
- **P1 to P10, as Amendment 2 reads them, recomputed from my run's lines (g-04):**
  - P2: attributeBufferBytes equals counted for D1, D2 and D3. Holds.
  - P3: idBytes equals idBufferBytes equals 8 × rows (7200, 8000 and 8000). Holds.
  - P4: parseCopiedBytes is 0 for all three. Holds.
  - P5: 6727608 − 6710400 = 17208, which is less than 67104. Holds.
  - P6: stopped, 9 kept, 900 rows, 10 offered. Holds.
  - P7: completed, 1000 rows, held 65706800, below 67108864. Holds.
  - P8: completed, 1000 rows, held 684560, below 1048576. Holds.
  - P9: idSetSize and snapshotIdsSize both equal rows. Holds.
  - P10: holds at T, at C (t-14 and my g-04) and in CI (check 7).
  - P1: holds at T and at C.
  - Also: D1's held is 9 × firstBatchBytes, and held plus stopBatchBytes is above the ceiling.
- Amendment 2 writes "views the copy" and nowhere "zero-copy".

## Check 5. §7 recounted
- The merge base is 42f36e36 (`git merge-base origin/main b185dad5`).
- `git diff --numstat 42f36e36...b185dad5 -- . <§7's five exclusions>` (rc=0) gives "203 0" for tableCeilingMeasurement.test.ts and "7 2" for tableConstants.ts.
- That is 212 changed lines over 2 files, within 300 lines over 2 files. There is no overrun and no class 8.

## Check 6. The script checks' logs
All four ran at C: each started after C's commit at 06:26:29Z. Each ran in a shared hold, with its hold lines MACHINE_HOLD and then MACHINE_RELEASED. Each `df` before was C: 51003 and D: 60737.

**verify-cites**
- Log: t-18, 06:27:21Z to 06:28:40Z, rc=0.
- Last line, verbatim: "verify:cites PASS — every rooted (in-tree) path:line reference across 4559 file(s) resolves. (411 loose reference(s) advised above.)"
- Tool commit: e0c84fe2566f6c21161dbe5f2bca2b4ff46bf7b9.

**verify-test-claims**
- Log: t-19, 06:28:49Z to 06:28:55Z, rc=0.
- Last line, verbatim: "verify:test-claims PASS — all 1133 claimed test(s) across 327 file(s) exist or are planned, superseded or withdrawn (163 planned, 16 superseded, 17 withdrawn, advisory)."
- Tool commit: 494cea7b88cd0f157cb9b74d5bbf0cee3ed605a2.

**verify-mutation**
- Log: t-20, 06:29:04Z to 06:29:05Z, rc=0.
- It gives "ok" for TM-1, TM-2 and TM-3, then, verbatim: "verify:mutation PASS — all 3 new test(s) have a recorded mutation naming them."
- Tool commit: 7d24ed155a120556d6e726eea68237409270d975.
- The worker's report and Amendment 2 do not call this run an observation. The observation is t-10.

**verify-quotes**
- Log: t-21, 06:29:13Z to 06:35:28Z, rc=0. That is 375 s, within the 900 s bound.
- Last line, verbatim: "verify:quotes PASS — 219 checked, 187 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 962 ruling cites resolved, 0 ruling-cite errors."
- Tool commit: e46167d52fee65ef2260e5a51e1856ac4946605c.

**The tool commits.** `git -C D:/wt/tmab log -1 --format=%H -- scripts/plan/<tool>.mjs` gives the same four hashes as the worker's report.

**Also read:** t-16 (`src/table`, 5 files and 21 tests passed, rc=0, PC-U13 among them) and t-17 (typecheck, rc=0). Both are in holds.

## Check 7. The CI log at the head
For both runs I called `gh run view` with `--json` and `--jq`. I added headBranch, event and workflowName to the brief's fields (rc=0 each).

**Run 47489740863 (push)**
- status completed, conclusion success, headSha b185dad5acdd98c944646506579b2438a12373f5, workflow "Product CI — shell".
- Job "typecheck · build · vitest · cargo test", id 145579500405: completed, success.
- Log in g-07 (rc=0): 3 TMAB-RECORD lines. Their extract, g-10, is 983 bytes, sha256 9f222ead…e3bf7, and `cmp` with t-06 gives rc=0.
- Summary lines: "✓ src/table/tableCeilingMeasurement.test.ts (3 tests)", "Test Files  128 passed (128)" and "Tests  1624 passed (1624)". The colour escapes are removed and the text is otherwise as logged.

**Run 47491007711 (pull_request)**
- Same status, conclusion and headSha.
- Job id 145583479485: completed, success.
- Log in g-08: its extract, g-11, has the same sha256, and `cmp` with t-06 gives rc=0.
- Summary lines: the same three as the push run.

So P11 holds, and P10 holds in both CI jobs.

## Check 8. The architect's form-gate items, and ADV-2026-12-05-09 item 1's words
**The words, by script g-03.** I took Amendment 1's fenced block under "§2 item 3, the words" (7 lines) and head lines 26 to 32 of `tableConstants.ts`. For each line I set aside the leading space, star and space, then joined the lines with one space.
- The two texts are byte-equal (844 bytes each).
- The constant's line is unchanged: `export const TABLE_MAX_ATTRIBUTE_BYTES = 67_108_864;`.
- F1's two lines are present at 42f36e36 and absent at the head.
- At the base, the replaced span is exactly those two lines.
- Everything before the span, and everything from "At the ceiling" on, is byte-equal at the base and at the head.

**Each clause of the words, checked against the code at the head:**
- "declared": the file doc names ADR-010 rule 6.
- "not measured in the app": nothing in the piece runs the app.
- The arithmetic: 67,108,864 / 32,000 = 2,097.15.
- "of the values alone; offsets, validity and framing count as well": the first sentence of the same doc says so, and `copyAttributes` counts `tableToIPC(...).byteLength`.
- "recorded … in the shell's vitest runner on synthetic batches (`tableCeilingMeasurement.test.ts`)": TM-1 to TM-3, fed by `attributeBatchIpc`.
- "how many rows … added under the ceiling": `rows`.
- "byte lengths of the buffers tableSource keeps … beside the counted sum": `attributeBufferBytes`, `idBytes` and `idBufferBytes`, read from the private `blocks`, beside `held`.
- "the figures are in the Results amendment": Amendment 2 came to main in b67b40f8 (06:25:35Z), before C (06:26:29Z).
- The last two sentences: §1.

These words are the advisor's, not the human's.

**The architect's items, as Amendment 1 applies them:**
- Item 1: §2 item 3 is the item whose words replaced F1's lines. True at the head.
- Item 2: the form had 480 lines at 7ff291a5 (`wc -l`).
- Item 4: P10 at C and in CI is read here and holds, so nothing stops.
- Item 5: the Governance CI runs on main that §6 names are not read by this gate. The brief allows only the two `gh` reads, so they are left to the closing amendment (note N3).
- Item 6: no record or comment claims a peak. `add` decodes before the check (`decodeBatch` is called before `if (this.held + bytes > …`), which is what item 6's words describe.

## Check 9. F5's files unchanged
- `git diff --exit-code 42f36e36 HEAD -- frontends/shell/src/table/tableSource.ts frontends/shell/src/table/tableSource.test.ts frontends/shell/src/table/decodeBatch.ts KNOWN-LIMITATIONS.md` gives rc=0.
- **The brief's path for `decodeBatch.ts` is wrong.** No such file exists under `table/`. The file is `frontends/shell/src/canvas/decodeBatch.ts`. The same diff over that path, `attributes/values.ts` and `testUtils/attributeBatchIpc.ts` gives rc=0.
- **Package and runner files:** the same diff over `frontends/shell` package.json, package-lock.json, vitest.config.ts and tsconfig.json, `renderer/bundle-viewer` package.json and package-lock.json, and `.github` gives rc=0.
- `git diff --name-only 42f36e36 HEAD` lists only the two scope files. So vite.config.ts and bundle-viewer's tsconfig.json are unchanged too.

## Check 10. The worker's departures
- **The comments were inserted by a node script.** t-11-c.mjs anchors on each `  it("TM-n:` and refuses unless that text occurs exactly once. It then inserts the two comment lines.
- **The result is only the three comments** (g-01). The head file with its six comment lines removed (lines 177–178, 186–187 and 195–196) is byte-equal to T. Read against T, the result is exactly the three comments.
- **The repeated Edit call** was on `tableConstants.ts`. Its result is byte-equal to Amendment 1's words (check 8).
- Both departures go to the advisor (N2).

## Check 11. Posture (ADV-2026-11-29-06 item 2), on the whole diff
Posture (a): changes nothing. The diff adds one test file under `frontends/shell/src/table` and changes comment lines in `tableConstants.ts`. Neither touches grants, network access, logging or attribution, credentials, local sockets, predicate admission or telemetry. `docs/09` was read whole.
Posture (b): changes nothing. No change to `viewport_query`, tickets, `dataPlaneAttach`, origin or token admission, or `protocol/**`. The test mocks the transport only inside the test. ADR-019 was read (Decision and Consequences) and ADR-020 by its headings, against a diff that touches none of their code.
Posture (c): changes nothing. No change under `src-tauri`, `capabilities/` or any app command. The diff's file list is the two scope files.

## Findings
No Correctness, Evidence or Architecture finding.

**DOC-1. Documentation, words only, for the advisor before the merge request. I do not choose a reading.**
- **Where:** the form, §10 Amendment 2, the "Commit T" bullet. It records the test file's "sha256 9f32f640a35ca90c96224b2e505c5ce684203110e45421a901572cd9ad239d98 (by git at T)". T is a branch commit, and the branch is not merged.
- **Reading 1:** this is a content digest of the file at T, named with T's full id, and not a span pin. Round 25 item 2's last clause, and §8 item 8's fourth sub-item, are then met.
- **Reading 2:** it is test text pinned by hash at a branch commit. That is §8 item 8's fourth sub-item, and §8 item 11's "a hash reference at a branch commit".
- **Why it matters little:** the line cites in the M1 bullet ("lines 180, 187 and 194 at T") carry no hash and name T, so they are not in question. And §8 item 12 requires a merge commit, so T will be reachable from main.
- **If reading 2 is ruled:** the record is append-only, so the fix is an appended class-3 row in §10, not an edit. Its words are the advisor's to set.

**N1. Note (the brief).** The brief's check 9 names `frontends/shell/src/table/decodeBatch.ts`. `git diff --exit-code` on a path that does not exist exits 0, so that clause alone proves nothing. The real file, `canvas/decodeBatch.ts`, was checked and is unchanged.

**N2. Note (process, for the advisor).** These are the worker's two departures (check 10): the node-script insertion, and one Edit call repeated after the Edit tool's own read-first message. Whether that message counts as a refusal under ADV-2026-12-04-16 item 4 is a reading for the advisor. The product of both departures is verified byte for byte.

**N3. Note (Evidence completeness, not this gate's).** §9 lists Governance CI on main, at the runs §6 names, among the suites to be green before either gate. As amended by the architect's item 5, that applies where a commit has no run. This gate made no GitHub read beyond the two Product CI runs, so the closing amendment or the merge check must name those runs.

## Files read
In D:/wt/read-1205j (at ae22a9e8):
- the form, whole
- the four rulings beginning 2026-12-05-advisor-ruling-adv-2026-12-05-07-, -08- and -09-, whole; -10-, by grep for "table" (only item 7 names this piece)
- the ruling beginning 2026-11-29-advisor-ruling-adv-2026-11-29-06-, whole
- the three form-gate reports beginning 2026-12-05-table-max-attribute-bytes-measurement-form-gate-
- the two worker reports, phase 1 at 0531a4aa and phase 2 at b185dad5
- docs/09_Security_and_Privacy.md, whole; ADR-019, its lines 40 to 127; ADR-020, by its headings

In D:/wt/tmab (at b185dad5):
- the diff `origin/main...HEAD`, whole
- `tableConstants.ts`, lines 1 to 40
- `tableSource.ts`: the fields, `reset`, `cancelHandle` and `add`
- `decodeBatch.ts`: `copyAttributes`, by grep

In D:/wt-data/tmab:
- t-04, t-05, t-10, t-13, t-16, t-17 and t-18 to t-21: their start, end, hold and run files (the df-before files of t-18 to t-21)
- t-06, t-07 and t-14
- t-08, t-09 and t-11
- ref/, listed and compared: the ref form is a byte prefix of main's form, ending at Amendment 1

## Commands run, each with its rc
- git reads (-C), each rc=0, except `diff --exit-code` where its exit code is the result, given in checks 1, 5 and 9: rev-parse, status --porcelain (empty), log, merge-base, merge-base --is-ancestor (b67b40f8 is on main), diff --stat, diff --name-status, diff --numstat, diff --name-only, diff --exit-code, show, ls-files.
- `mkdir -p D:/wt-data/tmab-gate/tmp`: rc=0.
- `df -m /c /d`, before: C: 50984, D: 60540 MB available. After: C: 50984, D: 60537. Both are above the floors.
- `node --version`: rc=0.
- `tasklist` for node.exe, before and after: the same two node processes before and after, neither started by me. No node process of mine remained.
- The hold and head run g-02, run in the background, ended with rc=0. The vitest rc in the log was 0.
- Hold lines, masked: "MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:<pid> also=bash.exe:<pid> (commands started from now on inherit it; release when done)" and "MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FF (cores 0-7)". The hold was granted at once.
- node scripts, each rc=0, run with the brief's TMP, TEMP and NO_COLOR settings:
  - g-01-check1.mjs, output in g-01-check1.out
  - g-03-words.mjs, output in g-03-words.out
  - g-04-records.mjs, which wrote g-04-extract.txt and g-04-records.out
  - g-09-ci-extract.mjs, twice, which wrote g-10-ci-push-extract.txt, g-10-ci-push.out, g-11-ci-pr-extract.txt and g-11-ci-pr.out
- `cmp` g-04, g-10 and g-11 against t-06: rc=0 each. `cmp` t-08 against the base's `tableSource.ts`: rc=0.
- `sha256sum` and `wc -c`: rc=0.
- `gh run view` --json/--jq for 47489740863 (g-05) and 47491007711 (g-06): rc=0 each.
- `gh run view --log --job` for 145579500405 (g-07, 2357685 bytes, sha256 a76a4b6f…6f18) and 145583479485 (g-08, 2360397 bytes, sha256 cd5a243e…a1bc): rc=0 each.
- grep, sed and cat reads of logs: rc=0.
- One `cmp` loop over ref/ printed "No such file" for two paths, because of my loop's /dev/null mapping. That was a read error of my own command, not a refusal.

All my files are in D:/wt-data/tmab-gate, named g-01 to g-11. Nothing was written to C: and nothing was overwritten. I ran no git write, no push and no build.

REPORT PATH: state/consults/gates/2026-12-05-table-max-attribute-bytes-measurement-build-gate-at-b185dad5-reviewer.md

No call was refused.
