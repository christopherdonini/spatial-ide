*Filed by the custodian: the hand-back of the reviewer's narrow read of correction round 1 of the node `e2e-started-suites-attach-to-the-starting-suites-app` (the five-line form `governance/forms/frontends/E2E-STARTED-SUITES-ATTACH-TO-THE-STARTING-SUITES-APP-PREREGISTRATION.md`, Amendment 2), at 004b0ebdc3b9b055d0bd1999d94256bff0599ffd. It gives no gate verdict and takes no gate-log row. The gate it follows is `state/consults/gates/2026-12-01-e2e-started-suites-attach-build-gate-at-d1476eb7-reviewer.md`, and the correction's worker report is `state/consults/gates/2026-12-01-e2e-started-suites-attach-correction-1-worker-report-at-004b0ebd.md`. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-12-01T02:19:47Z, and its report was received before 2026-12-01T02:39:20Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T02:19:42Z to 2026-12-01T02:23:47Z, 58 on claude-opus-5-5; its calls: Bash 48, Read 18, SubagentHandback 1; 24 of its calls name the main checkout only as the shell's starting folder, and its hand-back names it once in its own text, saying nothing was opened there. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 9612 bytes, sha256 a40b686b346f5fff3b07ae43edf7707ce8c35a433f5bd47bc744c2fa00d5ad54. Its words are the reviewer's.*

---

NARROW READ: the started-suites correction 1 at 004b0ebd (reviewer): held; diff the E1 line and the D1 words only; E1 line as the gate gave it; D1 as the gate gave it; the line prints the started suites' e2e: lines on a pass and a failure and changes no result; scope 73 lines in 4 files; CI 6 runs at 004b0ebd, all completed, all success, none in progress; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 0

Read at: cut/e2e-started-suites-attach @ 004b0ebdc3b9b055d0bd1999d94256bff0599ffd (parent d1476eb743832543f204118570c3928697230b5c). Main's records were read at D:/wt/read-1201c, which is at 5f588a2680364fb1981a7b6daa57e297a23fec63. This read gives no gate verdict and takes no gate-log row.

**1. The diff** (D:/wt-data/f1fix/corr1-nr/nr-01-diff.txt, nr-02-worddiff.txt)
- `git log d1476eb7..004b0ebd` shows one commit. `git diff --numstat d1476eb7 004b0ebd` shows exactly two files: `frontends/shell/e2e/README.md` 1/1 and `frontends/shell/e2e/console.mjs` 1/0. Nothing else changed.
- The added line is console.mjs:1159. I wrote the gate's line from the brief to nr-08 and the line at 004b0ebd to nr-09, and `cmp` says they are IDENTICAL. Line 1158 is `  });` (LF), which closes `spawnSync` in `runSuite`. The file uses LF line endings.
- README.md:914. D1's Old occurs 0 times at 004b0ebd and once at d1476eb7. D1's New occurs once at 004b0ebd and 0 times at d1476eb7 (counted with `grep -oF`). The word diff shows the change is only the first sentence; the rest of the paragraph is byte-unchanged.
- The worker's apply.mjs (D:/wt-data/f1fix/corr1/apply.mjs) makes the same two edits, each guarded to apply exactly once. verify.log's last block shows `test:scratch-store` at 12 pass and 0 fail, and rc.txt says `VERIFY-RC=0`. Their mtimes (03:11 to 03:14 +0100) come before the commit (03:14:49 +0100). I checked the diff myself and did not take the worker's word for it.

**2. What the line does at 004b0ebd** (console.mjs:1151-1189; lib.mjs:51-87, 194-271)
- **What it prints.** It splits each started suite's captured stdout on `/\r?\n/` and prints, with `console.log` to `console`'s stdout, every line that begins with `e2e: `. Each printed line is prefixed `[<label>] `. The labels come from stepRegress, which passes `"e2e:regression"` (line 1176) and `"e2e:admission"` (line 1182), so the prefixes are `[e2e:regression] ` and `[e2e:admission] `.
- **Pass and failure.** The loop runs before `return` and before stepRegress tests `exitCode`, so it prints on a pass and on a failure alike. If regression fails, admission is never started, so only regression's lines are printed. On a failure the same lines can appear a second time inside the thrown Error's 2000-character tail.
- **Results.** It does not change runSuite's return object: `stdout` is still the unmodified `result.stdout ?? ""`. It does not change stepRegress's result string or its thrown Errors, `console`'s exit code (lines 1292-1293), or the steps. It adds no retry, sleep or timeout. One effect on timing: `ms` (line 1163) is now computed after the loop, so the reported duration also includes the loop's own print time (not measured). The gate put the line at this place.
- **What can be printed.** `git grep 'e2e: '` over `frontends/shell/e2e/*.mjs` (nr-12) finds two emitters:
  - lib.mjs:68, the launch line `e2e: the launched app's store is <dir> (<kind>)`;
  - lib.mjs:76, `attachNote`, which refuseAttach prints at lib.mjs:82 as `e2e: attached to the starting suite's app on CDP port <port>, its store is <store>`.
  
  The other hits are console.mjs:1159 itself and two comments in selection.mjs. A search for quoted `e2e: ` strings under frontends, renderer and scripts finds no other emitter. Both started suites (`node e2e/regression.mjs`, `node e2e/admission-remediation.mjs`) reach these lines only through `attachOrLaunch` (regression.mjs:2599, admission-remediation.mjs:819). Both emitters use `console.log`, so they write to stdout, which this loop reads. In a run that attaches, the line prints the attach note. In a run that finds no app, it prints the launch line.
- **Edge inputs.** A CR before an LF is removed by the split. An empty stdout gives one empty segment, which is not printed. A null or undefined stdout is replaced by `""`. A lone trailing CR with no LF would stay on the last segment, but Node's `console.log` ends lines with LF, so the two emitters never produce one.
- The `[` prefix keeps the started suites' lines apart from `console`'s own unprefixed `e2e: the launched app's store is …` line, which the form's port report needs.

**3. D1's words at 004b0ebd, clause by clause** (README.md:914)
- "attaches to the app listening on the CDP port": true. attachOrLaunch connects to `127.0.0.1:CDP_PORT` (lib.mjs:195-202), and the started suites inherit `SPATIAL_E2E_CDP_PORT` with the rest of the environment.
- "without checking that app's store": true. refuseAttach (lib.mjs:78-87) reads only the environment words, never the app's store.
- "when the starting suite names to it the store its own launch gave that app": true. `startedSuiteEnv(process.env, session.store)` is at console.mjs:1157. `store: launchedStore` is returned only on the launch path (lib.mjs:271); the attach path (lib.mjs:210) carries none.
- "(in `console`'s run that app is `console`'s own, which holds the port)": true in ordinary use. The name is set only when `console` launched the app, and that app listens on the port through REGRESS'.
  - Named case (not a finding; it needs `console`'s own app to exit during the run): stepRegress runs even when earlier steps failed (console.mjs:1266-1280). In that case regression finds no app and launches its own on a fresh store. Its comment at regression.mjs:2812 says it never calls `session.stop()`, so that app stays running. admission then attaches to regression's app while it is given `console`'s store, so the parenthetical and admission's attach note are untrue for that run. This case could be recorded beside the sentence.
- The rest of the paragraph stays true with the new line:
  - "only when it launched the app": true (lib.mjs:52, 271).
  - The inherited word: true (startedSuiteEnv returns `env` unchanged).
  - "prints one line that says so and names the store": true (lib.mjs:76, 82). That line now also reaches `console`'s output, prefixed.
  - "without the name the refusal above stands": true (lib.mjs:61).
  - The word keeps its one meaning: true (lib.mjs:55).
  - The no-app launch: true (lib.mjs:55-58).
- The rest of the section (README.md:908-912) and the REGRESS' text at README.md:292-297 say nothing about `console`'s output that the line makes untrue.
- Whose words: the section's header note marks its sentences as not the human's or the advisor's wording, so D1 is unruled worker or gate wording.
- PR 375's body (head 004b0ebd, draft) quotes D1's New text byte for byte (nr-18, one match).

**4. Scope** (nr-15)
`git diff --numstat e70a0738 004b0ebd`: README.md 3/1, console.mjs 8/6, lib.mjs 16/4, scratchStore.test.mjs 34/1. That is 61 insertions and 12 deletions, 73 lines in 4 files, against §21c's 150 lines and 8 files. The merge base is e70a0738, so the three-dot diff gives the same 73 lines in 4 files. All four files are in the form's Scope line. package.json is not changed.

**5. CI at the head** (nr-16)
Six runs at 004b0ebd, each completed with success: Exposure scan (pull_request, 46559626205); Ported notices (pull_request, 46559626161, and push, 46559617624); DCO sign-off (pull_request, 46559626174); Product CI — shell (pull_request, 46559626185, and push, 46559617630). None is in progress.

**6. Posture (ADV-2026-11-29-06 item 2), for what the correction changed**
The correction changes console.mjs:1159, which prints test-runner lines to the e2e runner's stdout, and the words at README.md:914.
- (a) docs/09, read whole: changes nothing. No grant, network access, listening socket, predicate admission, logging of the app, redaction or telemetry is touched (docs/09:3-63). The line copies lines the started suites already print into the test runner's own stdout.
- (b) ADR-019 and ADR-020, how the data plane admits a consumer: changes nothing. No token, origin or data-plane code is in the diff. The CDP port in the words is the e2e debug port, not the data plane (docs/09:30-43).
- (c) what the page is allowed to call: changes nothing. The diff touches 0 files under `frontends/shell/src-tauri` (so nothing under `capabilities/`, which holds `default.json` on main) and no command.

**7. Findings:** none. There is no Correctness or Evidence finding, and no Documentation finding. The named case under 3 and the timing note under 2 are observations, not findings. The gate made the port run of `console` at 004b0ebd the proof of the line's effect, and this read does not replace it.

Also noted, not a finding: the commit carries a git `-s` Signed-off-by trailer with an email address, the same as d1476eb7 and the commits before e70a0738 (19 of the last 20). The DCO check is green.

**Disclosures**
- Commands run: git show, diff, log, grep, rev-parse, merge-base and status in D:/wt/f1fix, which write no ref, index, working file or object. Also read-only `gh run list` and `gh pr view 375`.
- Nothing was run in D:/wt/f1fix besides git, and none of its processes were touched. Nothing was opened under C:/dev/spatial-ide. No build, test or npm was run.
- Files written: only D:/wt-data/f1fix/corr1-nr/nr-01 to nr-18. nr-14-admission-004b.mjs is an empty file, left by a redirect whose `git show` failed on a wrong path. The right file is nr-17-admission-004b.mjs.
