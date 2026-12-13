# e2e-started-suites-attach-to-the-starting-suites-app: the worker's report at d1476eb7

*Filed by the custodian from the worker's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The worker (claude-sonnet-5-5) was dispatched as logged at 2026-12-01T01:22:14Z, and its report was received before 2026-12-01T01:33:29Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T01:21:28Z to 2026-12-01T01:27:42Z, 180 on claude-sonnet-5-5; its calls: Bash 282, Read 12, Grep 2, Write 6, Edit 4, SubagentHandback 1; 141 of its calls name the main checkout only as the shell's starting folder. Sha256 of the message as filed: 3939bcf655df2e8141b5e103ffe51d5d61466c4b60f2a26da36365757f55f59b. Its words are the worker's; the reviewer's gate checks them.*

---

PUSHED: d1476eb743832543f204118570c3928697230b5c (branch cut/e2e-started-suites-attach, from main e70a0738)

Design: a variable of its own, SPATIAL_E2E_STARTER_STORE (lib.mjs STARTER_STORE_WORD). SPATIAL_E2E_OWN_STORE is unchanged and keeps its one meaning.
- lib.mjs: startedSuiteEnv(env, store) adds the name only when store is truthy. attachRefusal returns null for the own-store word or the name; with neither, the refusal text is byte-identical to main. attachNote(env) gives the one attach line, and refuseAttach prints it. storeForLaunch takes the "own" branch only if the word is "1" AND no name is set, so a named suite with no app and an inherited word gets a fresh/kept store, never the user's own. attachOrLaunch's launched return now carries `store: launchedStore` (the store console's own launch gave its app).
- console.mjs: runSuite(npmScript, label, session) spawns with env: startedSuiteEnv(process.env, session.store); stepRegress(session) passes the session through.
- When console did NOT launch (attached under the word): session.store is undefined, startedSuiteEnv returns env unchanged, no name is set, and the started suites inherit the word as before. The word still means only the user's own store, and the name is never derived from it. Tested in the_word_keeps_one_meaning.
- Why this shape: the decision functions are pure and testable with no app; only the launched path carries a store, and the pre-existing word path is untouched.

By code path:
- console prints the existing lib.mjs launchEnv line `e2e: the launched app's store is <dir> (<kind>)` (unchanged code).
- Each started suite (regression, admission), via refuseAttach, prints `e2e: attached to the starting suite's app on CDP port <port>, its store is <store>`.

Files and numstat (ins/del; total 72 against 150, 4 files against 8):
- README.md 3/1
- console.mjs 7/6
- lib.mjs 16/4
- scratchStore.test.mjs 34/1
All are in the form's Scope. package.json is not changed: the new tests are in scratchStore.test.mjs, which `test:scratch-store` already runs in verify.

Logs (D:/wt-data/f1fix):
- red.log: scratchStore.test.mjs run against main's lib.mjs and console.mjs. Last line is `SyntaxError: The requested module './lib.mjs' does not provide an export named 'STARTER_STORE_WORD'`, exit 1. This is a link-time failure, not an assertion failure. A first red attempt before npm ci failed on a missing playwright-core, and I redid it after npm ci.
- green.log: `node e2e/scratchStore.test.mjs`, 12 tests, pass 12, fail 0, exit 0. Eight are the existing tests; four new tests are named after the rule:
  - a_started_suite_attaches_to_its_starters_app
  - without_the_name_the_refusal_stands
  - the_word_keeps_one_meaning
  - a_named_suite_with_no_app_takes_no_own_store
  A fifth new test is console_names_its_store_to_the_suites_it_starts, a source-text check on console.mjs's spawn line. It is the one test that does not call decision code.
- mutation.log: a temporary sed made attachRefusal ignore the name. 11 tests pass and 1 fails: `✖ a_started_suite_attaches_to_its_starters_app`, the first of the new tests, exit 1. I reverted the edit, and `diff` against my saved copy printed REVERTED. The porcelain after the revert held exactly my four intended changes and nothing else.

README (the scratch-store section is still the file's last section). Each Old was found exactly once, and the script threw otherwise.
- F2 Old `(the five suites that make their own folder, or a tester's folder so named)`, New `(the suites that make their own folder, or a tester's folder so named)`. Clause check: console.mjs, regression.mjs and admission-remediation.mjs now also set or keep a folder, so the count is no longer asserted.
- F3a Old `the four suites that read the session log (` ... `) build its folder`, New the same without `four`. I changed only the `four ` span, and the four names are untouched. Clause check: the names are unchanged, and the count is dropped as the ruling's item 4 limits it.
- F3b Old `leaves the four suites that read the session log looking for it under that folder`, New `leaves the suites that build the session log's folder from it looking for it under that folder`. Clause check: the clause now names the behaviour (building the folder from the inherited LOCALAPPDATA) rather than a count.
- I did not byte-copy the F2 and F3 Old and New strings from the narrow read. I typed them from your brief and checked each Old against README.md at e70a0738 (exactly one match each). The New texts follow your brief. The reviewer should compare them with the narrow read's section 6 for F2 and F3.
- New paragraph, appended after `Test: ...`. Its text: "A suite that another suite starts attaches to the starting suite's app when the starting suite names to it the store its own launch gave that app: `console` sets `SPATIAL_E2E_STARTER_STORE=<that folder>` in the environment of the two suites it starts (`regression`, `admission`), and only when it launched the app (when it attached under `SPATIAL_E2E_OWN_STORE=1`, the started suites inherit that word, as before). A started suite that has the name attaches without `SPATIAL_E2E_OWN_STORE` and prints one line that says so and names the store; without the name the refusal above stands. `SPATIAL_E2E_STARTER_STORE` is a variable of its own and `SPATIAL_E2E_OWN_STORE` keeps its one meaning, the user's own store. A suite that has the name and finds no app listening makes a store of its own as any launch does, and does not use the user's own store, even if it inherited `SPATIAL_E2E_OWN_STORE=1`." Clause check against lib.mjs: startedSuiteEnv, the attachRefusal null branch, attachNote, and the storeForLaunch guard.

Checks:
- npm ci in renderer/bundle-viewer: exit 0. npm ci in frontends/shell: exit 0. Each ran in its own hold.
- node --check on lib.mjs, console.mjs and scratchStore.test.mjs: exit 0 each.
- npm run verify: exit 0, in one hold. The log ends with test:scratch-store passing 12 of 12. Lines 190 to 196 of verify.log show a cargo "Blocking waiting for file lock on package cache" wait inside a verify test; it cleared on its own.
- df C: before 41573 MB, after 41537 MB (above the 40960 floor). D: before 53711 MB, after 53702 MB.
- verify.log last 30 lines: the test:scratch-store block (the 12 ✔ lines, then tests 12, pass 12, fail 0, cancelled 0, skipped 0, todo 0). I pasted its last 30 lines from my own check, which showed no profile paths other than the temp scratch folders printed by the tests; those I did not copy here.

Commit: d1476eb7 `fix: e2e-started-suites-attach-to-the-starting-suites-app: a suite another suite starts attaches to that suite's app`. It carries the Co-Authored-By trailer and a -s sign-off made by git, with no typed Signed-off-by and no email in the message. The porcelain was clean after the commit. Push: new branch, `cut/e2e-started-suites-attach -> cut/e2e-started-suites-attach`, no force, no PR opened.

Departures and notes:
- Early in step 3 my first apply used a shell heredoc whose python3 branch failed and fell through to a `node -e` fallback. That fallback applied the lib.mjs and console.mjs edits, confirmed by `git diff`, and the later apply.cjs script then failed with "not once", harmlessly.
- The first test file had a regex with a collapsed backslash. I replaced the assertion with `.includes(STARTER)` before the recorded red, green and mutation runs.
- I did not run the port, console or any suite, and did no cargo build myself.
- I polled the verify and npm ci logs with short non-heavy checks while waiting for the completion notices.
- To record red I temporarily wrote main's lib.mjs and console.mjs into the working tree with `git show HEAD:path >` and restored my copies from D:/wt-data/f1fix/lib.new and console.new; no git write was made.
- Off-scope, not done: with the name set and no app listening, a suite launches on a fresh store rather than refusing. This is my reading of part (4), "does not launch on the user's own store".
