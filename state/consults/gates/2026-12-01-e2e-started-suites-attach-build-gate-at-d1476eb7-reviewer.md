*Filed by the custodian: the hand-back of the reviewer's build gate of the node `e2e-started-suites-attach-to-the-starting-suites-app` (the five-line form `governance/forms/frontends/E2E-STARTED-SUITES-ATTACH-TO-THE-STARTING-SUITES-APP-PREREGISTRATION.md`, the reviewer alone), at d1476eb743832543f204118570c3928697230b5c, read in D:/wt/read-1201b. The worker's report it checks is `state/consults/gates/2026-12-01-e2e-started-suites-attach-to-the-starting-suites-app-worker-report-at-d1476eb7.md`. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-12-01T01:41:50Z; one check, 2b, was added to its brief by message, as logged at 2026-12-01T01:46:09Z; its report was received before 2026-12-01T02:08:31Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T01:41:45Z to 2026-12-01T02:06:02Z, 78 on claude-opus-5-5; its calls: Bash 78, Read 10, SubagentHandback 1; 39 of its calls name the main checkout only as the shell's starting folder. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 17039 bytes, sha256 c0c87085afff9dd12ebacb172f6c2103d7b25f567eae4276f7c82ce120c27535. Its words are the reviewer's.*

---

FAIL AT d1476eb7 (reviewer); POSTURE (a) changes nothing (b) changes nothing (c) changes nothing
cut/e2e-started-suites-attach @ d1476eb743832543f204118570c3928697230b5c (PR 375, draft; worktree D:/wt/read-1201b, records read at e70a0738)

The FAIL rests on one Evidence finding, E1 (check 2b). With the code at this head, the form's port line cannot be met. A one-line fix inside Scope is given under E1. The decision code (lib.mjs) is correct for what the form and the ruling ask.

## 1. Scope
`git -C D:/wt/read-1201b diff --numstat e70a0738...d1476eb7` printed:
- README.md 3/1
- console.mjs 7/6
- lib.mjs 16/4
- scratchStore.test.mjs 34/1

That is 60 insertions + 12 deletions = 72 lines in 4 files, within 150 lines and 8 files (§21c).
- Every file is one that Scope names.
- package.json is not changed.
- No other suite file is changed.

A path-limited `git diff --stat` of the same range over frontends/shell/src, frontends/shell/src-tauri, docs, protocol, kernel, engine, .github, renderer, `*package.json`, `*package-lock.json` and `*Cargo.lock` printed nothing.

## 2. The Change line, items (1) to (6)
- **(1) Met.** STARTER_STORE_WORD = "SPATIAL_E2E_STARTER_STORE" is a variable of its own (lib.mjs:50). OWN_STORE_WORD (lib.mjs:48) is not changed.
- **(2) Met.** runSuite spawns with `env: startedSuiteEnv(process.env, session.store)` (console.mjs:1157). stepRegress(session) passes the session to both suites (console.mjs:1174-1181), and it is called with the session at console.mjs:1279.
- **(3) Met.** attachRefusal (lib.mjs:61) returns null only for word==="1" or a truthy name. An empty name leaves the refusal in place (tested). The refusal's text is byte-identical to main's. My script D:/wt-data/f1fix/gate/cmp.mjs printed both template literals and `identical: true`. Verbatim:
  `an app is already listening on CDP port ${CDP_PORT}, and its store cannot be known; stop it, or set ${OWN_STORE_WORD}=1 to attach to it on its own store`
- **(4) Met.** When the name is set, storeForLaunch (lib.mjs:55) skips the "own" branch. With the name set and no app listening, the launch takes:
  - **word also set:** a fresh `spatial-store-*` folder. If LOCALAPPDATA is a `spatial-` folder it is kept instead. Never the own store.
  - **LOCALAPPDATA left as the user's:** fresh. launchEnv:72 then points SPATIAL_IDE_AUDIT_LOG at the user's own audit file, as any fresh launch does today.
  - **LOCALAPPDATA a `spatial-` folder:** kept, so the app's store is that folder.
- **(5) Met.** attachNote (lib.mjs:75-77) builds `e2e: attached to the starting suite's app on CDP port <port>, its store is <name's value>`. refuseAttach prints it (lib.mjs:80-83) on the attach path of both attachOrLaunch (:208) and attachOrLaunchExe (:310), in the started suite's own stdout. The store it names is the variable's value. It is not read from the app.
- **(6)** See check 5.

**What decides the attach.** When the name is set and an app is listening on CDP_PORT, the started suite attaches to whatever app is there.
- findAppPage (lib.mjs:119-124) checks only that a page URL starts with `http://localhost:5180`.
- Nothing checks the app against the named store.
- In console's own flow, the app on the port is console's own: console launched it and does not stop it before REGRESS'.
- The user's own app launched by hand cannot be on the port. docs/09 does not cover the debug port; the e2e README's "Security posture" section says the shipped build never opens it, and that WebView2 ignores WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS.
- Another e2e launch or a measure build could be on the port. So could any app at all when an operator sets the name by hand. In those cases the suite attaches without checking, and the note line states a store that may not be the app's.

The ruling (item 2) and the form's item (1) ask "may attach … when the starting suite names to it the store". Neither asks for the name to be checked, so the code meets them. Left open, not ruled: whether the name should be checked against the app, and the truth of the note line when the name is set by hand. See D1.

**When console did not launch.** On the attach path, attachOrLaunch returns no `store` (lib.mjs:210), so session.store is undefined.
- startedSuiteEnv then returns process.env unchanged. The test `the_word_keeps_one_meaning` covers this through its `null` case.
- The started suites inherit the word and attach as they did before PR 375.
- The word's one meaning is kept: the name never sets it (asserted).
- One shift: a suite that has both the word and the name and finds no app now takes a fresh store, not the own store. That is item (4), and the README says so.
- When console launched under the word with LOCALAPPDATA the user's, session.store is the user's own folder, and that is what the name carries. When LOCALAPPDATA is unset, launchedStore is null and no name is set.

**launchedStore.** It is module-level state.
- launchEnv sets it (lib.mjs:67). attachOrLaunch reads it into `store` right after its own launchEnv call (:213, :271).
- console makes one attachOrLaunch call (console.mjs:1209). attachSecondApp only reads launchedStore, at :380. So in console, session.store comes only from console's own launch.
- Suggestion, not a defect: capture `appEnv.LOCALAPPDATA` at :213 rather than reading the module state at :271.
- attachOrLaunchExe's own body does not change, and its launched return still has no `store`. It does take on the new attachRefusal, the note line and storeForLaunch through the shared code. console does not call it, so console can use `store`.

## 2b. Can the port run show the attach lines?
runSuite (console.mjs:1151-1166) captures each started suite's stdout and stderr with spawnSync and returns them. stepRegress (console.mjs:1174-1188) prints them only inside the thrown Error, as `tail()`, the last 2000 characters, when a suite exits non-zero.
- **Both suites exit 0:** the step's note is a fixed string that names no store. Neither suite's attach line reaches console's output.
- **Nothing else keeps it:** regression and admission each write a render-trace ledger (regression.mjs:2803, admission-remediation.mjs:894), but it holds the app's console entries, not the suite's stdout.
- **A started suite fails:** the attach line is printed near the start of the suite's run. It reaches console's output only if the whole stdout is 2000 characters or less, so on a long run it is cut off. A refusal is an early failure and appears through stderr's tail.

So the form's port line, "what each started suite printed about its attach", cannot be reported from the run the form names. This is finding E1 (Evidence, a code fix).

## 3. The tests (scratchStore.test.mjs, the five new tests at :72-101)
- **`a_started_suite_attaches_to_its_starters_app`:**
  - `STARTER_STORE_WORD` equals `"SPATIAL_E2E_STARTER_STORE"`;
  - `attachRefusal({LOCALAPPDATA: OWN, [name]: STARTER})` equals `null`;
  - `attachNote({[name]: STARTER}).includes(STARTER)` is true.
- **`without_the_name_the_refusal_stands`:**
  - `attachRefusal({LOCALAPPDATA: OWN})` matches /SPATIAL_E2E_OWN_STORE/;
  - the same with `[name]: ""` matches /SPATIAL_E2E_OWN_STORE/;
  - `attachNote({LOCALAPPDATA: OWN})` equals `null`.
- **`the_word_keeps_one_meaning`:**
  - `storeForLaunch({OWN, word:"1"}).kind` equals `"own"`;
  - `startedSuiteEnv({OWN}, STARTER)[name]` equals `STARTER`;
  - `OWN_STORE_WORD in env` equals `false`;
  - `startedSuiteEnv({OWN}, null)` deep-equals `{LOCALAPPDATA: OWN}`.
- **`a_named_suite_with_no_app_takes_no_own_store`:**
  - `storeForLaunch({OWN, word:"1", name}).kind` equals `"fresh"`;
  - `.dir` is not equal to `OWN`.
- **`console_names_its_store_to_the_suites_it_starts`:** console.mjs's source text matches `/env: startedSuiteEnv\(process\.env, session\.store\)/`.

The first four call the deciding code. **The fifth does not**, so it does not meet the form's words "Each calls the code that decides the attach and the launch's environment". My probes, each reverted:
- **mut2:** I added a duplicate `env: process.env,` after console.mjs:1157, so the name is never passed. `node --check` exited 0, and the tests went 12/12 green.
- **mut4:** I changed console.mjs:1279 to `stepRegress()`. At runtime that makes `session.store` a TypeError in REGRESS'. The tests went 12/12 green.

This is finding E2.

**Green.** `node --test e2e/scratchStore.test.mjs` at the head printed `ℹ tests 12`, `ℹ pass 12`, `ℹ fail 0` (D:/wt-data/f1fix/gate/green.log).

**Red, against main's lib.mjs and console.mjs.** rc=1, verbatim: `SyntaxError: The requested module './lib.mjs' does not provide an export named 'STARTER_STORE_WORD'`, then `ℹ tests 1`, `ℹ fail 1` (D:/wt-data/f1fix/gate/red.log). Restored, porcelain empty.
- That is a load failure. The form's Tests+mutation line asks for no red-before-change, only the one mutation, so a load failure is not something the form asks for.
- No new test was seen red at its own assertion before the change.
- Through mutations, test 1 (form mutation) and test 4 (mut3) were seen red at their own assertions. Tests 2 and 3 were never seen red. Their refusal assertions also hold in substance against main's attachRefusal.

**Form mutation.** The name is no longer read in attachRefusal: an anchored `sed -i` on lib.mjs:61 removed `|| env[STARTER_STORE_WORD]`. Result: rc=1 and `✖ a_started_suite_attaches_to_its_starters_app` at scratchStore.test.mjs:74 (the attachRefusal assertion). The actual value was the refusal text and the expected value was `null`. The other 11 passed (D:/wt-data/f1fix/gate/mut1.log). Reverted.

**Extra probe, mut3.** storeForLaunch ignores the name: `✖ a_named_suite_with_no_app_takes_no_own_store` at :94 (D:/wt-data/f1fix/gate/mut3.log). Reverted.

`node --check` of lib.mjs, console.mjs and scratchStore.test.mjs each exited 0. After the last revert, `git status --porcelain` printed nothing.

## 4. npm run verify
I ran it in one shared hold, from frontends/shell. Disk before it: C: 41533 MB, D: 52971 MB.
- Exit code 0.
- test:scratch-store printed `ℹ tests 12`, `ℹ pass 12`, `ℹ fail 0` (D:/wt-data/f1fix/gate/verify.log:394 on).
- The npm ci runs, each in its own hold, exited 0.

**Branch CI.** `gh pr view 375` gives head d1476eb7 and draft. Every run listed by `gh run list --branch cut/e2e-started-suites-attach` is completed/success: Product CI — shell, Ported notices, Exposure scan and DCO, on both push and pull_request. Run 46555008786's headSha is d1476eb7. `gh pr checks 375` shows every check passing. None is in progress.

## 5. The README's scratch-store section, at the head
Compared by cmp.mjs against the narrow read's section 6 at e70a0738:
- **F2:** byte-identical. The Old is in main once and in the head zero times. The New is in the head once.
- **F3's second change:** byte-identical, with the same counts.
- **F3's first change:** the four names are kept and "four" is dropped. No name is added: zero occurrences of "four" or "five" remain in the section.
- **Place:** the section is still the file's last (`## The store of a launched app (scratch store)`), and its draft mark is present.
- **Names:** every suite name in the section is a suite on main. admission, console, publish, regression, residency-harness and selection are e2e scripts. source-changed and source-watch-idle are files on main, named before this piece.

**The new paragraph, clause by clause:**
- **"console sets … only when it launched the app":** true. The name is set only on the launch path, and not even there when LOCALAPPDATA was unset under the word.
- **The parenthetical, "inherit that word, as before":** true.
- **"attaches without SPATIAL_E2E_OWN_STORE and prints one line … names the store":** true. The store named is the variable's value.
- **"without the name the refusal above stands":** true.
- **"a variable of its own … keeps its one meaning":** true. The exception is said in the next sentence.
- **"makes a store of its own as any launch does, and does not use the user's own store, even if it inherited SPATIAL_E2E_OWN_STORE=1":** true. A `spatial-` LOCALAPPDATA is kept, and that is "as any launch does".
- **The first sentence, "attaches to the starting suite's app":** this claims more than the code checks. See D1.

## 6. Posture (ADV-2026-11-29-06 item 2)
(a) changes nothing. The diff touches only four files under frontends/shell/e2e. It adds no line to docs/09's subjects: grants, threats, local listening sockets (the data plane), predicate admission, telemetry and audit retention. The audit-log branch at lib.mjs:72 and writeConfigOverlay are not changed. Refuted by: a diff line that changes the debug-port overlay, the audit-log path or the data plane's bind, or the harness reaching the user's own store.

(b) changes nothing. The path-limited diff of protocol, kernel, engine, frontends/shell/src and frontends/shell/src-tauri is empty. Refuted by: a data-plane or origin file in the diff, or the harness changing an admitted origin or token.

(c) changes nothing. Nothing under src-tauri, including capabilities/, and nothing under src is touched. Refuted by: a file under src-tauri/capabilities, or a command or handler, in the diff.

## 7. Out-of-scope
Confirmed by the empty path-limited diff in check 1:
- nothing is touched under frontends/shell/src or frontends/shell/src-tauri;
- no lockfile, package.json or workflow changes;
- there is no ADR, wire or product line;
- attachSecondApp is not changed.

## Findings

### Correctness
None.

### Evidence (blocking)
**E1: the form's port line cannot be met by the code at this head.**
- Evidence is check 2b. console.mjs:1159-1165 returns the captured stdout. stepRegress prints it only on failure, as a 2000-character tail. On a pass, no attach line reaches console's output.
- Smallest fix, inside Scope (console.mjs, +1 line, 73 lines in total), with no retry, sleep or timeout. Insert after console.mjs:1158 (the `});` that closes spawnSync):
  `  for (const line of (result.stdout ?? "").split(/\r?\n/)) if (line.startsWith("e2e: ")) console.log(`[${label}] ${line}`);`
- That prints each started suite's attach line, or its store line if it launched instead, on a pass and on a failure.
- A grep of e2e/*.mjs shows that only lib.mjs:68 and :76 emit lines prefixed `e2e: `.
- After the fix, the port run, not a unit test, is the proof of this line. This is a code change, so it needs the reviewer's narrow read of that line.

**E2: the fifth test is not a test the form describes, and it does not prove console's seam.**
- The form's Tests+mutation line reads "Each calls the code that decides the attach and the launch's environment". console_names_its_store_to_the_suites_it_starts calls nothing.
- It stayed green under mut2 (the name overridden) and mut4 (stepRegress() without its session).
- Remedy:
  - The record must not count it as one of the form's tests calling the code. The PR body and the closing amendment name it a source-text guard.
  - The console→lib seam is proven by the port run's attach lines, which need E1's fix.
  - Whether to factor runSuite's env into a callable, tested function is left open. It is not ruled here.

### Documentation (must-fix before the merge; this is the worker's README draft, not the human's or the advisor's wording, so the worker applies these words with no re-gate and the PR body lists them)
**D1: the README's new paragraph, first sentence.**
- Old: `A suite that another suite starts attaches to the starting suite's app when the starting suite names to it the store its own launch gave that app:`
- New: `A suite that another suite starts attaches to the app listening on the CDP port, without checking that app's store, when the starting suite names to it the store its own launch gave that app (in `console`'s run that app is `console`'s own, which holds the port):`
- Clause check:
  - "attaches to the app listening on the CDP port": lib.mjs:202-209 connects, then refuseAttach returns, then findAppPage.
  - "without checking that app's store": attachRefusal and attachNote read only `env` (lib.mjs:61, :76), and findAppPage checks only the URL prefix (:123).
  - "console's own, which holds the port": console launches at console.mjs:1209 and runs REGRESS' at :1279 with its app still running.
- Also open, not a finding: the note line's words "its store is <value>" state the variable's value as the app's store. That holds in console's flow and is unchecked when the name is set by hand. A change to the line's text is a code change and is not proposed here.

### Notes, no class
- console.mjs:1187's passing note ("both attached to THIS run's own already-launched app") predates this diff. It is false if a started suite finds no app and launches its own on a fresh store and exits 0. That path predates PR 375; under the word it went to the own store. E1's fix makes that case visible.
- The red at e70a0738 is a load failure only; see check 3.

REPORT PATH: state/consults/gates/2026-12-01-e2e-started-suites-attach-build-gate-at-d1476eb7-reviewer.md
