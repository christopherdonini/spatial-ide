*Filed by the custodian: the hand-back of the reviewer's build gate, attempt 2, of the node `e2e-started-suites-attach-to-the-starting-suites-app` (the five-line form `governance/forms/frontends/E2E-STARTED-SUITES-ATTACH-TO-THE-STARTING-SUITES-APP-PREREGISTRATION.md`, the reviewer alone), at 004b0ebdc3b9b055d0bd1999d94256bff0599ffd, read in D:/wt/read-1201b with main's records at 93147697 in D:/wt/read-1201e. Attempt 1 is `state/consults/gates/2026-12-01-e2e-started-suites-attach-build-gate-at-d1476eb7-reviewer.md`. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-12-01T03:01:13Z, and its report was received before 2026-12-01T03:13:20Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T03:01:05Z to 2026-12-01T03:06:20Z, 62 on claude-opus-5-5; its calls: Bash 52, Read 14, SubagentHandback 1; 26 of its calls name the main checkout only as the shell's starting folder. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 12689 bytes, sha256 25298bebb77e85b2473300439390c4422ffe25898232bf9cedfde2bd1faf7d39. Its words are the reviewer's.*

---

PASS WITH NOTES AT 004b0ebd (reviewer), attempt 2; POSTURE (a) changes nothing (b) changes nothing (c) changes nothing; cut/e2e-started-suites-attach @ 004b0ebdc3b9b055d0bd1999d94256bff0599ffd

PR 375 is a draft, and its head is 004b0ebd (`gh pr view 375`). I read the code in D:/wt/read-1201b, at HEAD 004b0ebd with a clean porcelain before and after. I read the records in D:/wt/read-1201e at 931476979c3f. Disk before the hold was C: 41371 MB and D: 45952 MB; after, C: 41347 MB and D: 45952 MB. Scratch is in D:/wt-data/f1fix/gate2. There is no Correctness or Evidence finding. One Documentation finding, D2, must be fixed before the merge.

## 1. The correction
- **Commands:** `git diff d1476eb7 004b0ebd` and `--numstat`. Output: README.md 1/1, console.mjs 1/0. Nothing else changed.
- **E1, checked by D:/wt-data/f1fix/gate2/cmp1.mjs and cmp2.mjs.** The script takes E1's line out of attempt 1's report, line 152, between its backticks. It prints `E1 identical: true` against console.mjs:1159 at the head. It also prints `console.mjs head minus line 1159 equals d147: true`, and line 1158 is `  });`.
- **D1, checked by cmp1.mjs.** It prints `Old in d147: 1 Old in 004b: 0 New in d147: 0 New in 004b: 1` and `README head equals d147 with Old->New: true`.
- **Result:** the commit is attempt 1's E1 line and D1's words only, each byte for byte, and nothing else changed.

## 2. Scope
- **Command:** `git diff --numstat e70a0738...004b0ebd`. Output: README.md 3/1, console.mjs 8/6, lib.mjs 16/4, scratchStore.test.mjs 34/1.
- **Count:** 61 + 12 = 73 lines in 4 files, within §21c's 150 lines and 8 files.
- **Base:** the merge base with origin/main is e70a0738.
- **Files:** all four are in the form's Scope line. package.json is not changed, and no other suite file is touched.
- **README:** the correction changes only line 914, inside the scratch-store section. That section is still the file's last: its header is at README.md:908, and line 914 is the last line.

## 3. Attempt 1's findings
- **E1 is settled.** console.mjs:1159 prints each started suite's `e2e: ` lines on a pass. The port run shows them: p-02-console.log lines 22 and 23 (check 5).
- **E2 is settled, as a record matter.** The test is unchanged, and the record names it a source-text guard:
  - PR body line 17, read by `gh pr view 375 --json body`, verbatim: `It is a source-text guard only (the gate's E2). The seam from `console` to `lib.mjs` is shown by the run at the port.`
  - The form's Amendment 1, item 1, says the same.
  - The seam from `console` to `lib.mjs` is now shown by the port run.
- **D1 is settled,** byte for byte (check 1). The PR body, line 9, quotes the words.
- **Still open, unruled:**
  - whether `runSuite`'s environment should become a tested function of its own;
  - the truth of the attach note's "its store is <value>" when the name is set by hand, or when the app on the port is not `console`'s (see check 6).
  
  Neither is ruled here.

## 4. The tests, observed at the head
- **`node --test e2e/scratchStore.test.mjs`,** run from frontends/shell: rc=0, `ℹ tests 12`, `ℹ pass 12`, `ℹ fail 0`. All five new tests were listed ✔ (D:/wt-data/f1fix/gate2/scratch.log).
- **`npm run verify`,** in one shared hold:
  - Exit code 0, from the completion notice of the hold command, which exits with npm's rc.
  - verify.log:421-422 is `> spatial-ide-shell@0.1.0 test:scratch-store` / `> node e2e/scratchStore.test.mjs`, then at :440-443 `ℹ tests 12`, `ℹ pass 12`, `ℹ fail 0`.
  - Vitest: `Test Files  126 passed (126)`, `Tests  1607 passed (1607)`.
  - The log is D:/wt-data/f1fix/gate2/verify.log, 447 lines.
- **CI:**
  - `gh run list --branch cut/e2e-started-suites-attach` lists six runs on 004b0ebd: 46559626205, 46559626161, 46559626174, 46559626185, 46559617624 and 46559617630. For each, `gh run view <id> --json headSha` printed 004b0ebdc3b9…. All six are completed/success, and none is in progress.
  - `gh pr checks 375`: all 8 checks pass.

## 5. The port run
I read the tester's report and p-02-console.log, p-02-after.txt, p-01-before.txt, p-01-fx.txt, p-03-fx-after.txt and p-03-temp-before/after.txt.

**The form's port line, item by item:**
- **REGRESS''s line** is p-02-console.log:24, verbatim: `[REGRESS'] PASS (376218ms): npm run e2e:regression exited 0 (329484ms); npm run e2e:admission exited 0 (46734ms); both attached to THIS run's own already-launched app (same fresh session)`. It is given. The run had 11 PASS and the MEASURE' SKIP.
- **The store line of `console`'s own launch** is :5, verbatim except that `<temp>` replaces a path holding the user name: `e2e: the launched app's store is <temp>\spatial-store-kGKQn7 (fresh)`. It is given.
- **What each started suite printed about its attach** is at :22 and :23, verbatim with the same masking:
  - `[e2e:regression] e2e: attached to the starting suite's app on CDP port 9223, its store is <temp>\spatial-store-kGKQn7`
  - `[e2e:admission] e2e: attached to the starting suite's app on CDP port 9223, its store is <temp>\spatial-store-kGKQn7`
  
  It is given, and the port line is met.

**Did each attach to `console`'s own app?** The note line repeats the variable's value and does not read the app, so I checked it against the run's own facts:
- **No other listener, no launch line.** p-01-before had 9223 LISTENING 0, and no app was running. Neither started suite printed a launch line (`grep -n "^e2e: \|^\[e2e:"` gives only lines 5, 22 and 23). The attach path runs only when something answers on 9223.
- **One new store folder.** The normalized diff of p-03-temp-before against p-03-temp-after adds exactly one entry, `spatial-store-kGKQn7`. `grep -c spatial-store-` gives 0 before and 1 after. A launch by a started suite would have made a second one.
- **One new session log** in the user's log folder (p-02-after.txt).
- **One app process.** Exactly one spatial-ide-shell.exe was stopped after the run.
- **Result:** both suites attached to `console`'s own app, and each attach line names the store that `console`'s launch line names.

**Does anything in the run change what it shows?**
- **No warm-up.** The target was prebuilt: b-03-cargo-build.log ends `Finished dev profile … in 16m 10s`, in D:\wt\f1fix, at 02:45 to 03:01 +0100, before the tester's dispatch. The exe is dated 03:01:05. The app mounted in 2846 ms (log:9), so the attach wait did not take a build. The diff touches nothing under src or src-tauri (check 8), and the worktree was at 004b0ebd (p-01-before.txt). So the app the run drove is the app of the head.
- **The app stopped after the run** was pid 82816, the f1fix exe. `console` leaves its launched app running by design (log:43). It was stopped after the summary, so the run's result does not depend on it.
- **The store folder left in place** (spatial-store-kGKQn7) is the run's own fresh store. Removing nothing is correct here, and it is what makes the one-folder count above possible.
- **Fixtures:** `diff p-01-fx.txt p-03-fx-after.txt` exited 0, 42 lines each.
- **Result:** nothing in the run changes what it shows.

## 6. The narrow read's named case
- **Commands:** I read console.mjs:1224-1236 (`runStep` catches and records a step failure), :1279-1280, :1174-1188, lib.mjs:55-58 and :194-271, and `grep -n "session.stop" regression.mjs`. The grep printed only :2812, a comment saying `session.stop()` is never called.
- **The mechanics, confirmed:**
  1. If `console`'s app exits before REGRESS', REGRESS' still runs.
  2. `regression` finds no app and launches one. Its store is not the own store, because STARTER is set (lib.mjs:55). It leaves that app running.
  3. If `regression` exits 0, `admission` attaches to that app, and its note names `console`'s store.
- **Reach:** this needs no timing inside a round trip, no dev switch and no instrumented build. An operator closing the app window, or the app crashing, during a run of six minutes or more reaches it.
- **How E1's line helps:** it makes `regression`'s launch line visible in `console`'s output in that case.
- **Class:** the README parenthetical states without a condition what that case makes false. That is Documentation, D2 below, a must-fix with words.
- **Left open, unclassed:** the note line's text, a code string, and console.mjs:1187's pass note. The latter predates the piece and was named in attempt 1. Neither is ruled here.

## 7. The posture (ADV-2026-11-29-06 item 2)
(a) **changes nothing.** I read docs/09 whole: posture, grants, threats, local listening sockets, predicate admission, telemetry, and the "to be specified" list. Against it I checked the whole diff, `git diff e70a0738...004b0ebd -- lib.mjs console.mjs`, plus the README and the test file. It is e2e test code only. It adds an environment variable for started suites, a store choice inside the harness, and a stdout print. The audit-log line, lib.mjs:72, is unchanged. writeConfigOverlay is not touched. The data plane's bind is not touched. Under STARTER, a launch never takes the user's own store (lib.mjs:55). **Refuted by:** a diff line that changes the debug-port overlay, the audit-log path or the data plane's bind, or a harness path that reaches the user's own store without the word.

(b) **changes nothing.** The path-limited diff over protocol, kernel, engine, frontends/shell/src and frontends/shell/src-tauri printed nothing (check 8). The CDP port in the diff is the e2e debug port, not the data plane. **Refuted by:** a data-plane, token or origin file in the diff, or the harness changing an admitted origin or token.

(c) **changes nothing.** No file under frontends/shell/src-tauri is in the diff, so nothing under capabilities/ (which holds default.json) and no command or handler. **Refuted by:** a file under src-tauri/capabilities, or a command registration or handler, in the diff.

## 8. Out-of-scope
- **Command:** `git diff --stat e70a0738...004b0ebd -- frontends/shell/src frontends/shell/src-tauri .github '*package.json' '*package-lock.json' '*Cargo.lock' '*pnpm-lock*' '*yarn.lock' docs protocol kernel engine renderer governance`. It printed nothing, with rc=0.
- **Command:** `git diff --name-only` over the same range. It lists only the four e2e files.
- **Result:** nothing is touched under frontends/shell/src or src-tauri, and no lockfile, package.json or workflow changes. attachSecondApp is not changed.

## Findings

### Correctness
None.

### Evidence
None.

### Documentation (must-fix before the merge; not blocking)
**D2: README.md:914, the parenthetical in the first sentence.**

These are not the human's or the advisor's words: the section's header note at README.md:910 marks its sentences as a draft that is not theirs. So the worker applies these words with no re-gate, and the PR body lists them. D:/wt-data/f1fix/gate2/cnt.mjs counted each string at the head: Old occurs 1 time and New 0 times; after the replacement, Old 0 and New 1.

- Old: `(in `console`'s run that app is `console`'s own, which holds the port)`
- New: `(in `console`'s run that app is `console`'s own, which holds the port while it runs; if it has exited before `REGRESS'`, `regression` finds no app, launches one as the last sentence below says and leaves it running, and `admission`, if `regression` passed, attaches to that app while its line names `console`'s store, not that app's)`

Each clause checked against the code:
- **"holds the port while it runs":** console launches at console.mjs:1209 and runs REGRESS' at :1280 without stopping its app.
- **"if it has exited before REGRESS'":** runStep catches a step's failure (console.mjs:1224-1236), so REGRESS' still runs.
- **"regression finds no app, launches one as the last sentence below says":** the CDP probe fails at lib.mjs:201-205, then launchEnv runs. storeForLaunch skips "own" while STARTER is set (lib.mjs:55). The paragraph's last sentence, README.md:914, describes that launch.
- **"leaves it running":** regression.mjs:2812, and `grep session.stop` finds no call.
- **"admission, if regression passed":** stepRegress throws before starting admission when regression exits non-zero (console.mjs:1177-1181).
- **"attaches to that app":** the probe connects, refuseAttach returns null because STARTER is set (lib.mjs:61), then findAppPage runs.
- **"its line names console's store, not that app's":** attachNote prints the variable's value (lib.mjs:76), and console set it to session.store (console.mjs:1157).
- **Not covered:** an exit between the two suites. Then `admission` launches its own app and its line is a launch line. "while it runs" keeps the sentence from claiming otherwise.

REPORT PATH: state/consults/gates/2026-12-01-e2e-started-suites-attach-build-gate-at-004b0ebd-reviewer.md
