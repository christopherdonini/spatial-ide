# app-key-remount-unit-test: the reviewer's gate at 364905b9, the reviewer's report

*The reviewer's final message, filed by the custodian byte for byte with the two-space indent the harness adds removed (16199 bytes, sha256 77ed37d886d85effc54e5d6b90768b100a5acd1331cbe2b907511e3eb7414b38). It was dispatched before 2026-12-04T21:02:25Z and its message was received before 2026-12-04T21:08:45Z (date -u, the hold note). By the facts script (ADV-2026-11-26-02), its records from 2026-12-04T21:02:19.874Z to 2026-12-04T21:07:50.909Z, 72 on claude-opus-5-5; its calls: Bash 62, Read 18, Grep 4, SubagentHandback 1; every call the script matches to the main checkout matches by the launch folder alone. Its three runs' logs, read by the custodian, end as it reports: tsc rc=0, the head run rc=0 with 11 of 11 passing, the mutation run rc=1 with 1 failed and 10 passed and the predicted assertion error. The gate is the piece's only one, the reviewer alone on its five-line form (`governance/forms/frontends/APP-KEY-REMOUNT-UNIT-TEST-PREREGISTRATION.md`).*

---

VERDICT: PASS — cut/app-key-remount-unit-test @ 364905b9dad3135993689aaa5a65ea1357149937 (base 18cda73ee21de390ad160d71e26191f3755c599b). The diff is test code only. It is byte for byte the form's §2 blocks. The head run gives 11 of 11. I observed the mutation again: the new test fails at the predicted message and R1 passes. tsc exits 0. There are no Correctness, Evidence, Architecture or Documentation findings.

Before starting I checked that HEAD = 364905b9dad3135993689aaa5a65ea1357149937 and that the porcelain was empty (rc 0).

## Check 1: the form's facts (read at 18cda73e and at the head)
- **F1** confirmed. At the base the stand-in in `vi.mock("./canvas/WorkingCanvas")` has one `useEffect`, with deps `[props.dataset]`. It pushes to `mounted` and its cleanup pushes to `unmounted`. It also sets `mocks.canvas.props = props`, and `useImperativeHandle` has deps `[]`.
- **F2** confirmed by grep on the base file. Both lists are read only in R1 (six lines) and in R8 (the assertion "a refused open unmounts nothing"). No other test reads them, R6 included.
- **F3** confirmed. R1's three assertions after the second open match the form and carry no message. R1's recorded mutation is the StudioLayout `<main>` key, at 64eb6e76. Neither changes.
- **F4** confirmed. The base comment had the two lines the form quotes.
- **F5** confirmed. `"region.map": admitted && (` renders `<div className="canvas-container">`, inside it `drawnViews.map(...)` returns `<WorkingCanvas` with `key={admitted.dataset}` first, then `dataset=`, then `ref={canvasRef}`. The comment above it holds the quoted ADR-010 rule 1 text.
- **F6** confirmed. `handleAdmitted` dispatches `resource.admitted` through `admitAndResetStaleUiState`. In workspaceState.ts, `admit` mints a view when `drawOrder[0]` is undefined and otherwise rebinds `views[viewId]`, so no view is added. `selectAdmitted` returns the bound resource's `admitted`.
- **F7** confirmed:
  - `beforeEach` does `createRoot` and then `root.render(<App />)` inside `act`, with no StrictMode.
  - grep finds no StrictMode in App.tsx or in the test file (rc 1).
  - bootstrap.tsx wraps the app in `React.StrictMode` and is not imported by the test.
  - package.json has react and react-dom at ^18.3.1; the lock has 18.3.1 for both and vitest 5.0.1.
  - vitest.config.ts sets jsdom and names no setup file.
  - The mutation run shows the key warning printed on stderr, not thrown.
- **F8** confirmed against `beforeEach` and `afterEach`.
- **F9** confirmed. The `//` RECORDED MUTATION shape holds across R1 to R8, RF8 and RF9. The header of verify-mutation.mjs describes the 500-character window and says it "does NOT run the mutation" (paraphrase of the header).
- **F10** confirmed. The selection and workspace stand-ins push to both lists on `[props.dataset]`. The command stand-in pushes to `mounted` only, with no cleanup. None is changed.
- **F11** confirmed:
  - NoticesPanel imports `../generated/NOTICE.txt?raw`, and `.gitignore` lists `frontends/shell/src/generated/`.
  - buildViewerFirst refuses when the viewer's `node_modules` is missing.
  - The `shell` job is named `typecheck · build · vitest · cargo test` and runs on windows-2022. It runs the viewer's `npm ci` and build, the shell's `npm ci`, then `npm run verify`.
  - One detail only: generateNotice also reads the shell's own `dist-metafile.json`, not only the viewer's. That does not change the fact.
- **F12** confirmed: the file has 11 `it(` calls (R1, the new test, R2 to R8, RF8, RF9).
- **F13** confirmed. A grep for `.skip`, `.only`, `.todo`, `xit`, `xdescribe` and `fit(` finds nothing (rc 1).
- **Amendment 1, last fact** confirmed. The line `key={admitted.dataset}` stands as an attribute line twice: on `<WorkingCanvas` and on `<TableTab`. Its other two occurrences in App.tsx are comment text.
- **§3 precondition** confirmed: `git diff --quiet b1d9214b 18cda73e -- App.tsx App.layout.test.tsx` gives rc 0.

## Check 2: scope and size
- The diff is `frontends/shell/src/App.layout.test.tsx` alone, one commit, numstat 33 added and 1 deleted. That is inside the Scope and the budget of 40.
- The 2 lines over the form's 31 come from the OBSERVED line wrapping to three lines, which the brief allowed.
- `git diff --quiet 18cda73e HEAD` over App.tsx and the three package-lock.json files gives rc 0.

## Check 3: the text against the form
I checked this by script, g-03-text.mjs:
- It extracts the five fenced blocks of §2 (sizes 2, 8, 1, 14, 5) and strips their 2-space list indent.
- It applies them to the base file at the anchors §2 names, each anchor found exactly once: after `    unmounted: [] as string[],`; after `    }, [props.dataset]);`, with the next line checked to be `useImperativeHandle(`; after `    mocks.canvas.unmounted = [];`; before R2's RECORDED MUTATION line, checking that `  });` and a blank line come before it. It replaces the ` * canvas stand-in counts` line with the five comment lines.
- It substitutes `<base>` with 18cda73e… and `<the error as printed>` with the line after `FAIL` in a-02-run.log.
- It rejoins the head's wrapped OBSERVED lines (widths 119, 116 and 30), stripping `  // ` and joining with single spaces.

Results:
- The rejoined line equals the template with the error substituted: true.
- The whole file equals the expected file: true (561 = 561 lines).
- The other lines of the module comment are unchanged: true.
- A tampered control (one character on the line holding "Once per instance") gives false.
- Both files are LF with no CR.

The wrap only breaks at spaces and adds or drops nothing; the `…` byte is matched.

## Check 4: how the test works
- The `[]` effect runs at commit after mount. It takes `count("mounted") + 1`, and its cleanup reuses that number from the closure. A new `dataset` on a kept instance re-runs only the `[props.dataset]` effect.
- With the key, React 18 runs the deleted fiber's passive unmount cleanups before the new fiber's passive mount effects. That gives the order: 1 mounted, 1 unmounted, 2 mounted. The head run passes on it.
- The render has no StrictMode (F7).
- `toEqual` compares the instance numbers (1 and 2), so the two instances are told apart. Under the mutation the record is one entry long.
- The diff adds no helper, no import (the import line is unchanged), and no sleep, retry, skip, `.only`, `.todo`, fake-timer change or word of duration. The file's existing `setTimeout` in RF9 is pre-existing.
- `mounted`, `unmounted` and every assertion on them are unchanged; the diff touches none of those lines.

## Check 5: the comments and the claims
Each of the five module comment clauses holds:
1. A handle is listed in `mounted` when the effect runs and in `unmounted` at cleanup (the `[props.dataset]` effect).
2. "a new handle on a kept instance lists as a remount does": the cleanup lists the old handle and the re-run lists the new one. The mutation run shows R1 passing with no remount.
3. "R1 reads both lists and R8 reads `unmounted`": shown by the grep.
4. "an effect that runs once per instance": the `[]` effect, under this file's render without StrictMode.
5. "which a new handle does not change" (deps `[]`, number held in the closure) and "the reopen remounts the canvas reads that record": its one assertion is the only reader of `instances`.

The `mocks` doc line and the stand-in line also hold.

The RECORDED MUTATION comment follows the file's convention. It gives the change and its place, the expected failure, OBSERVED AT a 40-hex commit with FAILED, the message and the error, and the revert. It names the test by its label, which is the prefix before the colon, as R1 to R8 are named. It stands directly above `it(` with "mutation" on the comment line, so verify-mutation finds it.

Nothing in the file claims beyond the form's "May claim".

## Check 6: tsc
`npx tsc --noEmit` from frontends/shell, in one hold: rc=0 (g-04-tsc.log holds only `rc=0`).

## Check 7: the head run, observed again
- Wall time 2026-12-04T21:04:47Z to 21:04:53Z. rc=0, no stderr block.
- Every test passed, all 11: R1 (129ms); the new test (27ms); R2 (24ms); R3 (21ms); R4 (15ms); R5 (17ms); R6 (58ms); R7 (27ms); R8 (17ms); RF8 (20ms); RF9 (641ms).
- File and summary lines, verbatim: `Test Files  1 passed (1)` / `Tests  11 passed (11)`.
- The new test's pass line, byte-copied from D:/wt-data/akr-gate/g-06-run.log, verbatim:
` ✓ src/App.layout.test.tsx > App: the Map Studio frame, through the real App (milestone 1) > the reopen remounts the canvas: a second open on another path unmounts the first instance and mounts a second one 27ms`
- The worker's line, byte-copied from D:/wt-data/akr/a-03-run.log, verbatim:
` ✓ src/App.layout.test.tsx > App: the Map Studio frame, through the real App (milestone 1) > the reopen remounts the canvas: a second open on another path unmounts the first instance and mounts a second one 25ms`

## Check 8: the mutation, observed again
1. I copied App.tsx with cp to g-09-App.tsx.orig; sha256 85489e00…a88a4b, matching the head.
2. A node one-liner with the regex `(<WorkingCanvas\n)[ ]+key=\{admitted\.dataset\}\n` exits 2 without writing unless there is exactly one match. It ran with rc 0 and printed "removed one line; bytes 176066 -> 176025".
   - The diff (g-10-mutate.diff) shows one `-                  key={admitted.dataset}` line under `<WorkingCanvas`.
   - Three occurrences remain: two in comments and the `<TableTab>` attribute, which was not touched.
3. The run: wall time 21:06:20Z to 21:06:27Z, rc=1, `Test Files  1 failed (1)`, `Tests  1 failed | 10 passed (11)`.
   - It failed only "the reopen remounts the canvas: a second open on another path unmounts the first instance and mounts a second one". Its whole message, verbatim: `AssertionError: the first instance unmounts and a second mounts: expected [ { instance: 1, event: 'mounted' } ] to deeply equal [ …(3) ]`. The diff shows Received = `[{event:"mounted",instance:1}]`, at src/App.layout.test.tsx:349:87.
   - Passed: R1, R2, R3, R4, R5, R6, R7, R8, RF8, RF9.
   - The React key warning ("Each child in a list should have a unique "key" prop.") went to stderr under R1 and failed nothing.
4. The restore: cp back with rc 0. sha256 85489e00…a88a4b, equal to the head. The porcelain is empty. `git diff --exit-code 18cda73e -- App.tsx` gives rc 0, and HEAD is unchanged.

This matches a-02-run.log in the failure, the message, the received record, the ten passes and the warning. It matches every point of the form's §3 prediction. The one difference from a-02 is the line number, 349 against 347, explained under check 9.

## Check 9: the worker's runs and departures
- **a-02-run.log** ends rc=1 with the one predicted failure and 10 passed. Its wall time is 20:44:34Z to 20:44:41Z.
- **a-03-run.log** ends rc=0 with 11 passed (11) and no stderr. Its wall time is 20:45:02Z to 20:45:08Z.
- **a-04-tsc.log** is `rc=0`.
- **verify-cites**: `verify:cites PASS`, rc 0 (411 loose references were advised; none is in this diff).
- **verify-mutation** with base 18cda73e and HEAD: `ok frontends/shell/src/App.layout.test.tsx:346 — js test "the reopen remounts the canvas: …"`, `verify:mutation PASS`, rc 0. This is a check of the name, not an observation of a mutation (form §3).

Departures:
- The worker's mutation ran before the commit, with the comment's placeholder form; that is why its failure sits at line 347 against 349 at the head. The test code was identical (check 3).
- The foreground `sleep 1` is the worker's conduct and touches no test text or run.
- The Edit refused before its Read was re-done after a Read.
- The numstat 33/1 comes from the allowed wrap.

None of these weakens the evidence. My head run and my mutation run were taken at the commit 364905b9 itself, and they stand in for the worker's.

The head commit carries a Signed-off-by trailer that a-05-msg.txt lacks. main's commits 18cda73e, 23712352 and b1d9214b each carry one too, and the repository has a hooks path (.githooks), so a hook adds it; it is not typed text.

## Check 10: the posture
Posture (a) changes nothing: the diff touches one vitest file and no grant, socket, origin, CSP, predicate admission or telemetry path that docs/09 covers.
Posture (b) changes nothing: no file under protocol/, frontends/shell/src-tauri/ or docs/adr/ changes, so the ticket redemption of ADR-019 and the origin admission of ADR-020 are as they were.
Posture (c) changes nothing: capabilities/default.json (core:default, opener:default, dialog:default) and the app's commands are unchanged, and the test mocks the SKP client at its module boundary.

## Findings
- **Correctness:** none.
- **Evidence:** none.
- **Architecture:** none.
- **Documentation:** none.

Observations, not findings, so there is no change to make:
- (i) The closing record should state numstat 33/1 against the form's predicted 31/1, citing the wrap. It stays inside the budget of 40, so no class 6 amendment is due.
- (ii) The module comment's "an effect that runs once per instance" is true because this file renders without StrictMode (F7). The form fixed those words and the clause holds in the file.

## Files read
- The form, ADV-2026-12-04-36 and ADV-2026-12-04-37 under D:/wt-data/akr/ref (hashes matched the brief's).
- The whole diff.
- Whole: frontends/shell/src/App.layout.test.tsx (head and base).
- In App.tsx: the `"region.map"` slot with its comment, `handleAdmitted`, and `<TableTab>`.
- In workspaceState.ts: `admit`, `workspaceReducer`, `selectDrawnViews`, `selectAdmitted`.
- Whole: bootstrap.tsx, vitest.config.ts, package.json.
- package-lock.json entries for react, react-dom and vitest.
- The sibling stand-in effects (grep).
- NoticesPanel import, .gitignore, generateNotice and buildViewerFirst (grep).
- The `shell` job of .github/workflows/product-ci-shell.yml.
- The header of scripts/plan/verify-mutation.mjs.
- Whole: docs/09_Security_and_Privacy.md.
- The heads of ADR-019 and ADR-020.
- frontends/shell/src-tauri/capabilities/default.json.
- The worker's files: a-01 start, end, hold and tree.log; a-02 m1.mjs, start, end, hold and run.log (App.tsx.orig by hash); a-03 start, end, hold and run.log; a-04 start, end, hold and tsc.log; a-05-msg.txt.

## Commands, with exit codes
- `git rev-parse HEAD` 0; `git status --porcelain` 0 (empty); `mkdir -p`, `df -m` 0.
- `git diff 18cda73e HEAD` 0; `--numstat` 0; `git log` 0; `git merge-base` 0.
- `git diff --quiet b1d9214b 18cda73e -- App.tsx App.layout.test.tsx` 0; `git diff --quiet 18cda73e HEAD -- App.tsx and the locks` 0.
- `git show 18cda73e:…App.layout.test.tsx > g-01-base-test.tsx` 0.
- Greps for list readers, tests and skip patterns: the forbidden-pattern grep rc 1 (no match).
- `node g-02-text.mjs` 0 (its control was faulty); `node g-03-text.mjs` 0, with the control working.
- `git log -1 --format=%B` and diff against a-05 (rc 1: only the hook's trailer differs).
- The tsc hold: tsc rc=0 by its log. The task exit is 0 but reflects the wrapper, not tsc; the logged rc is tsc's.
- The head-run hold: vitest rc=0 by its log.
- verify-cites rc 0; verify-mutation rc 0.
- `cp App.tsx → g-09` 0; `sha256sum` 0.
- The mutation one-liner rc 0; `git diff > g-10-mutate.diff` 0.
- The mutation-run hold: vitest rc=1 by its log.
- `cp g-09 → App.tsx` 0; `sha256sum` 0; porcelain empty; `git diff --exit-code 18cda73e -- App.tsx` 0.

The background tasks' exit code is the wrapper's (`rc=$?` came after the logged echo and date). The rc lines in the logs are the commands' own.

Hold lines, masked: each of g-04, g-06 and g-11 is `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:<pid> also=bash.exe:<pid> (…)` then `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FF (cores 0-7)`. No code from 96 to 99 occurred.

Disk before each hold: C: 49762 to 49764 MB, D: 60935 to 60958 MB.

Gate files are in D:/wt-data/akr-gate: g-01-base-test.tsx, g-02/g-03 text.mjs and .log, g-04 tsc, g-05-msg.txt, g-06 head run, g-07 cites, g-08 mutation, g-09 App.tsx.orig, g-10 mutate log and diff, g-11 mutation run.

REPORT PATH: state/consults/gates/2026-12-04-app-key-remount-unit-test-gate-at-364905b9-reviewer.md

Refusals: No call was refused.
