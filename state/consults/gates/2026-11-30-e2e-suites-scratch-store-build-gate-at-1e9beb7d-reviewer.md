# The scratch-store node's build gate, attempt 2, at 1e9beb7d: the reviewer's report, PASS WITH NOTES

*Filed by the custodian from the reviewer's final messages, byte for byte below the rule, with the two-space indent the harness adds removed. Run facts by the facts script (no transcript was opened): first 2026-11-30T18:09:37.475Z, last 2026-11-30T19:41:20.172Z, models {"claude-opus-5-5":104}, tools {"Bash":106,"Read":6,"SubagentHandback":3}, main-checkout matches {"cwd/Bash":53}. Received before 2026-11-30T19:56:49Z (date -u, the hold note). The custodian rules nothing here.*

*Part 1 (sha256 e1042513bf533c7adfbecb70c1524fa6688d1c5ca5f94e44327e99c2cf95b4ec) and Part 2 (sha256 75128440c1a9f1619955d1189b37edcfba8fff08965d894ad1d86a5cd241b151) follow. Part 2 reads the six runs at the port, filed at `state/consults/gates/2026-11-30-e2e-suites-scratch-store-port-runs-at-1e9beb7d-tester.md`. The words D1 to D4 of Part 1 are in at 9e6704ccf28cc5fae1ba4084c801750b9dd31c05, by the words worker, filed at `state/consults/gates/2026-11-30-e2e-suites-run-on-a-scratch-store-by-their-own-code-words-worker-report-at-9e6704cc.md`. Part 2's Open 1 asks for source-watch-idle's session-log path: the custodian read it after the gate, as logged at 2026-11-30T19:57:14Z, from the suite's own JSON report in the worktree's e2e/out folder (observation.sessionLog.path): `<profile>\AppData\Local\dev.spatialide.shell\logs\session-1796065610.log`, the real folder.*

---

## Part 1

PART 1 AT 1e9beb7d (reviewer): 5 findings so far; POSTURE (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/e2e-suites-scratch-store @ 1e9beb7d20e9ae24bc47073fa0502ef51ed944b8 (PR 374, draft; `gh pr view 374` printed headRefOid 1e9beb7d… draft=true). All cites below are read at that commit. This is Part 1 and not a verdict. Of the 5 findings, 1 is Evidence (it does not block) and 4 are Documentation (each must be fixed before the merge). There is no Correctness finding.

## Check 1: Scope
- **Command:** `git diff --numstat d05b5fa3…...1e9beb7d…`
- **It printed:** `10 4 e2e/README.md · 42 5 e2e/lib.mjs · 3 3 e2e/publish.mjs · 56 0 e2e/scratchStore.test.mjs · 2 1 e2e/selection.mjs · 2 1 package.json`. All the e2e files are under frontends/shell/.
- **Files.** The Scope allows every one of them:
  - lib.mjs and README.md;
  - publish and selection, two of the 21. Each changes the one line through which its audit-log read follows the scratch store;
  - one new node test file;
  - package.json: 2 lines of its scripts block (the verify line and `test:scratch-store`).
- **§21c count.** 129 changed lines (at most 150), in 6 files (at most 8). The locator's figures match.
- **Block on sight.** Nothing is under src/ or src-tauri/. There is no lockfile and no workflow. No suite's steps, checks, waits or verdicts change. residency-harness.mjs is byte-equal to d05b5fa3: `git diff --stat d05b5fa3 1e9beb7d -- …/residency-harness.mjs` printed nothing, rc 0. The four session-log suites are not in the diff.

## Check 2: the first gate's findings
- **C1: answered.**
  - The child gets a copy of the environment. lib.mjs:60-67 holds `launchEnv`, which builds `child = { ...env }` and sets `child.LOCALAPPDATA = dir` only when `dir !== undefined`.
  - Both launchers spawn with it: :203 and :231 (`env: appEnv,`), :309 and :315.
  - The second app takes the chosen folder (:370).
  - The residency-harness change is reverted (Check 1).
  - publish.mjs:185 and :191, and selection.mjs:118, read through `appStoreDir()` (lib.mjs:69-71).
- **C2: partly answered.**
  - README.md:914 now carries the gate-1 words, plus one added clause: "through the `LOCALAPPDATA` it inherited".
  - That clause and the sentence around it are true only when the command sets no LOCALAPPDATA. See D1 below.
- **D1 (gate 1): answered** at README.md:18-23, in the gate's words.
  - pan-anchor.mjs:8-9 is untouched. Gate 1 left it open, and it stays open (see the nits).
- **D2 (gate 1): answered.** README.md:914 carries the gate-1 words.
  - Those words included "so a store line in a tester's command names a folder whose last name begins `spatial-`". Since ADV-2026-11-30-21 item 1 ("No brief carries a store line"), and given the session-log facts, that clause misleads. See D2 below.
- **E1 (gate 1): partly answered.**
  - The launcher wiring is now covered. The new test checks `launchEnv` and counts its use in lib's text (scratchStore.test.mjs:46-56). My wiring mutation turns it red (Check 5).
  - The audit-log wiring in publish and selection is not covered by any test. See E1 below.
- **E2 (gate 1):** closed at gate 1. The new red is again a load failure; the wiring mutation supplies the assertion-level red (Check 5).
- **Nit 1 (the string "undefined"): answered for the child.**
  - lib.mjs:65 leaves LOCALAPPDATA out of the child's environment, and scratchStore.test.mjs:52 asserts it.
  - lib's printed line still says `undefined (own)` (Check 7).
- **Nit 2 (one word with two meanings): unchanged.** README.md:914's last two sentences say it, and it is not ruled.

## Check 3: Change (1) as corrected by Amendment 1 item 1 (code path, no run)
- **The environment goes to the launched app alone.**
  - `launchEnv(env = process.env)` copies the environment and never assigns to `env` (lib.mjs:60-66).
  - attachOrLaunch builds `appEnv` at :203 and spawns with it at :231. attachOrLaunchExe does the same at :309 and :315.
  - attachSecondApp spreads `process.env` and then `LOCALAPPDATA: launchedStore` (:370). Its only caller is second-open.mjs:149, which sets `process.env.LOCALAPPDATA = SCRATCH` (`spatial-second-…`, :29). So `launchedStore` is that same folder (kind "kept"), and B gets what it got before.
  - `process.env` is unchanged. The test asserts this (:50), and the only `process.env` writes in lib are none (grep `process\.env` lib.mjs: reads only, at :34, :60, :69, :73, :362 and :370).
- **The four suites read the session log from `process.env.LOCALAPPDATA`**, which is now always what they inherited:
  - regression.mjs:2043-2044;
  - residency-harness.mjs:107 (eager, back as at d05b5fa3);
  - source-changed.mjs:522-524;
  - source-watch-idle.mjs:133-135.
  - With nothing set in the command, that is the real folder where Tauri writes the log (the gate-1 probe: `app_log_dir` goes through SHGetKnownFolderPath).
- **publish and selection read the audit log through `appStoreDir()`.**
  - On a launch this is `launchedStore`, the scratch folder.
  - On an attach, `launchedStore` stays null and the read uses `env.LOCALAPPDATA`. publish refuses an attach anyway (publish.mjs:607). selection reads the audit log only under `SELECTION_EXPORT_TODAY=1`, and records it without asserting it (selection.mjs:918-920).
- **The cases** (store / session-log reads / audit-log reads / lib's line):
  - **Nothing set:**
    - store: a fresh `spatial-store-*` under os.tmpdir() (storeForLaunch, lib.mjs:53);
    - session-log reads: the real folder, which is correct;
    - audit-log reads: the scratch folder, which is correct;
    - line: `e2e: the launched app's store is <scratch> (fresh)`.
  - **LOCALAPPDATA=X, with a basename that begins `spatial-`:**
    - store: X, kept (:52);
    - session-log reads: `X\dev.spatialide.shell\logs`, where the app never writes. regression's mint diagnostic becomes "not evaluated", source-changed throws, residency-harness's path is null, and source-watch-idle's observation is an error;
    - audit-log reads: X, which is correct;
    - line: `X (kept)`.
  - **LOCALAPPDATA=Y, any other name:**
    - store: a fresh `spatial-store-*`;
    - session-log reads: `Y\dev.spatialide.shell\logs`, a miss as above (unless Y is the real folder itself, which is then replaced as "Local");
    - audit-log reads: the scratch folder, which is correct;
    - line: `<scratch> (fresh)`.
- **Does the README say only what is true of each case?** It does for the nothing-set case.
  - For X and Y, README.md:914's "so a suite reads the session log from `<the user's local application-data folder>\dev.spatialide.shell\logs`, through the `LOCALAPPDATA` it inherited" is untrue.
  - Its Y sentence states where the read goes, but not that the read misses.
  - Its "so a store line in a tester's command names a folder whose last name begins `spatial-`" steers a tester into case X, where the four suites miss. See D1 and D2.

## Check 4: the suites (code path, no run)
- **The 21 each have one launch call.** `grep -n "attachOrLaunch\(Exe\)\?("` shows one per file:
  - admission-remediation:819, attributes:336, command-bar:630, console:1208, debug-session:88, export-view:177, filter-panel:429, filter:217, layout:540, open-fills-fit-view:124 (Exe), pan-anchor:58, publish:594, recentre-crossing:63 (Exe), refusal-contract-baseline:563, regression:2599, residency-harness:2438 (Exe or dev), selection:890, source-changed:800, source-watch-idle:284, style:582, table:402.
  - None of them sets LOCALAPPDATA or the word: grep finds `SPATIAL_E2E_OWN_STORE|OWN_STORE_WORD` only in lib, the test and the README, and package.json sets neither.
  - So with a command that sets nothing, each one launches on a fresh `spatial-store-*`, and refuses an app already listening (`refuseAttach`, lib.mjs:198 and :300).
- **The five keep their folders.** colour:30, project:65, recording:50, reopen:36 and second-open:29 set `process.env.LOCALAPPDATA` to a `spatial-*` mkdtemp before the launch. storeForLaunch keeps it ("kept").
- **Other reads of LOCALAPPDATA.** `git grep -il localappdata 1e9beb7d -- frontends/shell/e2e frontends/shell/scripts frontends/shell/package.json` lists README, the five, lib, publish, regression, residency-harness, source-changed, source-watch-idle and the test. No suite reads LOCALAPPDATA for anything other than the session log or the audit log.
  - The five read their store root from their own SCRATCH, which the app is given.
  - residencyTrace.test.mjs holds a literal only.

## Check 5: the tests
**What each test asserts.** Each item is left vs right; scratchStore.test.mjs has five tests.
- **the_launch_gets_a_store_of_its_own.** For `a = storeForLaunch({LOCALAPPDATA: OWN},{tmp:base})` and for `b = storeForLaunch({},{tmp:base})`:
  - `s.kind` equals `"fresh"`;
  - `s.dir` is not equal to `OWN`;
  - `dirname(s.dir)` equals `base`;
  - `basename(s.dir).startsWith("spatial-")` is ok;
  - `readdirSync(s.dir)` deep-equals `[]`;
  - `a.dir` is not equal to `b.dir`.
- **a_suites_own_folder_is_kept.** `storeForLaunch({LOCALAPPDATA: base/spatial-colour-x})` deep-equals `{dir: set, kind: "kept"}`.
- **the_own_store_only_by_the_word:**
  - `OWN_STORE_WORD` equals `"SPATIAL_E2E_OWN_STORE"`;
  - with the word "1", the result deep-equals `{dir: OWN, kind: "own"}`;
  - with the word "0", `.kind` equals `"fresh"`.
- **an_app_already_listening_is_not_attached_without_the_word:**
  - `attachRefusal({LOCALAPPDATA: OWN})` matches `/SPATIAL_E2E_OWN_STORE/`;
  - with the word, it equals `null`.
- **the_launcher_gives_the_app_the_chosen_store_and_leaves_the_environment:**
  - `dirname(child.LOCALAPPDATA)` equals `base`;
  - `child.KEEP` equals `"x"`;
  - `env.LOCALAPPDATA` equals `OWN`;
  - `appStoreDir(env)` equals `child.LOCALAPPDATA`;
  - `"LOCALAPPDATA" in launchEnv({word:"1"})` equals `false`;
  - the count of `/const appEnv = launchEnv\(\);/g` in lib.mjs's text equals 2;
  - the count of `/env: appEnv,/g` in lib.mjs's text equals 2.

**Runs.** Each was observed by me; the logs are under D:/wt-data/scratchstore/gate2/.
- **Green:** `node --test e2e/scratchStore.test.mjs` at the head gave rc=0, 5 ✔, `ℹ pass 5`, `ℹ fail 0` (green.log).
- **Red:**
  - I ran `git checkout 1b6be719… -- frontends/shell/e2e/lib.mjs`, then the test. rc=1. Verbatim: `SyntaxError: The requested module './lib.mjs' does not provide an export named 'appStoreDir'`, then `ℹ tests 1`, `ℹ fail 1` (red.log).
  - This is a load failure, not the test's own assertion.
  - Reverted with `checkout HEAD --`; porcelain empty.
- **The wiring mutation:**
  - `sed -i '231s/^    env: appEnv,$/    env: process.env,/' e2e/lib.mjs` changed 1 line (numstat `1 1`).
  - Only `✖ the_launcher_gives_the_app_the_chosen_store_and_leaves_the_environment` went red, on its own assertion. Verbatim: `actual: 1,` / `expected: 2,`. The other four stayed ✔ (mutation-wiring.log).
  - This also supplies the assertion-level red the load failure lacks. Reverted.
- **The audit-read mutation:**
  - `sed -i '191s/…join(appStoreDir(), …/…join(process.env.LOCALAPPDATA, …/' e2e/publish.mjs` changed 1 line.
  - scratchStore.test.mjs stayed `ℹ pass 5`, `ℹ fail 0`. I also ran the other four e2e node tests (residencyTrace, citationIntegrity, exportElapsed, s5dVerdict), and all stayed green. No test turns red. Reverted.
- **Is the second mutation a gap?** Yes; see E1.
  - The publish port run would show it. publish prints `publish: audit log for this run: <path>` (publish.mjs:647). APPROVED' then throws unless it finds exactly 2 records for the run's destination tag (:395-398, and readAuditRecordsForDestination :216-230). A read in the real folder finds none, or no log at all.
  - Nothing would show selection's read. selection is not among the six, and its read runs only under `SELECTION_EXPORT_TODAY=1`, recorded and not asserted.
- After the last revert, and again after verify, `git status --porcelain` printed nothing.

## Check 6: npm run verify and CI
- **Disk before the hold** (`df -m`): C: 42368 MB, D: 59507 MB.
- **Verify.** I ran it in one shared hold, from frontends/shell, with output to D:/wt-data/scratchstore/gate2/verify.log.
  - The completion notice gave exit code 0.
  - The `test:scratch-store` block (log :391 on) shows 5 ✔, `ℹ tests 5`, `ℹ pass 5`, `ℹ fail 0`.
  - `grep -cE "ℹ fail [1-9]|npm ERR!|^Error:"` printed 0.
- **CI.** `gh run list --branch cut/e2e-suites-scratch-store` shows six runs at 1e9beb7d (from `--json headSha`), all completed, success:
  - pull_request: Exposure scan 46480210891, DCO sign-off 46480211199, Ported notices 46480210847, Product CI — shell 46480210890;
  - push: Ported notices 46480200327, Product CI — shell 46480200551.
- **Checks.** `gh pr checks 374`: 8 pass, none pending.
- **The new test in CI.** Run 46480210890's log shows `> node e2e/scratchStore.test.mjs`, `✔ the_launcher_gives_the_app_the_chosen_store_and_leaves_the_environment` and `ℹ pass 5`.
- No run is in progress.

## Check 7: the README section
- **Draft marker.** README.md:912 keeps it, verbatim: `*Draft for the human's sight (the node e2e-suites-run-on-a-scratch-store-by-their-own-code, ADV-2026-11-30-19 items 3 and 5): its sentences are not the human's or the advisor's wording.*`
- **Where it claims more than the code does:**
  - the session-log sentence (D1);
  - the store-line clause (D2);
  - the publish entry at :216-218 and publish.mjs:31-33, which still say the audit log is read from "the real per-user default" (D3);
  - "the line … says which": with the word set and LOCALAPPDATA unset, the line names no folder (nit).
- **The line lib prints with the word set and LOCALAPPDATA unset.** It comes from the test's own `launchEnv({word:"1"})` call, in green.log. Verbatim: `e2e: the launched app's store is undefined (own)`.

## Check 8: the posture (ADV-2026-11-29-06 item 2)
- **(a) "changes nothing".**
  - **Checked against docs/09, read whole (local-first; grants; threats; listening sockets; predicate admission; telemetry).** The diff is harness code under frontends/shell/e2e/ plus two scripts lines.
    - No product line changes what the shipped app logs, where, or under what grant. kernel `resolve_log_path` and engine `app_dirs::user_data_dir` are untouched.
    - e2e runs now write their publish audit records to a scratch store instead of the user's. The app's audit logging itself is unchanged.
  - **Refuted by:** a diff line that changes what the shipped build logs or attributes, or that opens network access or a grant. Also refuted by a reading that keeping e2e publishes out of the user's own audit log falls under docs/09's "attributable and logged".
- **(b) "changes nothing".**
  - **Checked:** no file under kernel/, protocol/ or src-tauri/. `writeConfigOverlay` and the dev/measure origins are untouched. check:dev-origin and check:origin-event ran inside my green verify.
  - **Refuted by:** a diff line in the data-plane token or Origin path (ADR-019, ADR-020), or in the overlay's origin selection.
- **(c) "changes nothing".**
  - **Checked:** no `src-tauri/capabilities/` file and no command registration (the 6 files above).
  - **Refuted by:** a diff line under capabilities/ or in src-tauri's command list.

## Check 9: the Out-of-scope line
- No ADR, security, wire or product line is touched.
- Nothing is under frontends/shell/src or frontends/shell/src-tauri, and there is no lockfile or workflow. The numstat lists only the 6 files above.
- package.json changes only its scripts block, with no dependency.

## Findings

### Correctness (blocking)
None.

### Evidence (does not block; open)
**E1. No test covers publish's and selection's audit-log wiring.**
- The publish mutation above leaves every node test green.
- **publish:** the port run named in Amendment 1 item 2 would show it. Part 2 must read publish's `audit log for this run:` line and APPROVED''s record count.
- **selection:** nothing observes it, by test or run. Its read is an opt-in observation (`SELECTION_EXPORT_TODAY=1`), not an assertion, so the cost is small. It is still unproven.

### Documentation (must-fix before the merge; none is the human's wording, so the worker applies these words with no re-gate and the PR body lists them)
**D1. The session-log sentence is untrue when the command sets LOCALAPPDATA (README.md:914).**
- Replace: "so a suite reads the session log from `<the user's local application-data folder>\dev.spatialide.shell\logs`, through the `LOCALAPPDATA` it inherited."
- With: "and the four suites that read the session log (`regression`, `residency-harness`, `source-changed`, `source-watch-idle`) build its folder from the `LOCALAPPDATA` they inherited, so they find it, under `<the user's local application-data folder>\dev.spatialide.shell\logs`, only while that variable is the user's own folder, as it is when the command does not set it."
- **Clause check:**
  - "the four … build its folder from the inherited variable": regression.mjs:2043-2044, residency-harness.mjs:107, source-changed.mjs:522-524 and source-watch-idle.mjs:133-135 read `process.env.LOCALAPPDATA`, which launchEnv never changes (lib.mjs:64; test :50).
  - "only while … the user's own folder": the app writes there through SHGetKnownFolderPath, which does not read the variable (the gate-1 probe and code path).
  - "as it is when the command does not set it": the inherited value is the profile's own; the gate-1 probe printed the known folder as `<profile>\AppData\Local`.

**D2. The store-line clause steers testers into a run where the four suites miss (README.md:914).**
- Replace: "the line names the folder the app was given, so a store line in a tester's command names a folder whose last name begins `spatial-`; the suites that read the session log still read it under the folder the command set, as they inherited it."
- With: "the line names the folder the app was given. A command that sets `LOCALAPPDATA` to a folder other than the user's own, kept or replaced, leaves the four suites that read the session log looking for it under that folder, where the app does not write it; a command needs no store line, since a launch makes its own store."
- **Clause check:**
  - replaced: lib.mjs:53;
  - the line names the folder: lib.mjs:63;
  - kept: lib.mjs:52;
  - "looking under that folder": the four reads cited in D1;
  - "the app does not write it": the gate-1 probe;
  - "needs no store line": storeForLaunch makes a fresh store when nothing is set (lib.mjs:53), and ADV-2026-11-30-21 item 1 withdraws store lines.

**D3. The publish entry says the audit log is read from "the real per-user default" (README.md:216-218; publish.mjs:31-33).**
- **README:** replace "else the real per-user default; `main()` refuses to proceed if `attachOrLaunch` attached to an already-running instance rather than launching fresh, since only a fresh launch is guaranteed to have inherited this process's own environment."
  - With: "else `spatial-ide\audit\publish.jsonl` under the store the launch gave the app (`appStoreDir()` in `lib.mjs`, \"The store of a launched app\"); `main()` refuses to proceed if `attachOrLaunch` attached to an already-running instance rather than launching fresh, since only a fresh launch is known to run with this process's environment and the store `lib.mjs` chose."
- **publish.mjs:32:** replace "else the real per-user default (" with "else the default under the store the launch gave the app (`lib.mjs`'s `appStoreDir()`; ".
- **Clause check:**
  - SPATIAL_IDE_AUDIT_LOG is read first: publish.mjs:183;
  - the path: publish.mjs:191;
  - `appStoreDir()` returns the launch's choice: lib.mjs:62 and :70;
  - the refusal: publish.mjs:607;
  - the launch's environment is this process's plus the chosen LOCALAPPDATA: lib.mjs:64-65.

**D4. A stale comment in lib.mjs:277.**
- Replace "passes the SAME env var through via `env: process.env`" with "passes the SAME env var through in the env it spawns with (`launchEnv()`'s copy of `process.env`, with `LOCALAPPDATA` set to the chosen store when there is one)".
- **Clause check:** lib.mjs:309, :315 and :64-65.

### Nits
- **lib's line with the word set and LOCALAPPDATA unset** prints `undefined (own)` (lib.mjs:63). README.md:914's "says which" does not hold there. It needs a deliberately unset variable to reach.
- **pan-anchor.mjs:8-9 still says "Run it by hand against a `tauri dev` …".** That attach now needs the word. Whether a comment-only line in that suite is within Scope stays open; README.md:18-23 covers it.
- **One word, two meanings** (from gate 1): not ruled.

## Open, for Part 2 (rule nothing)
- **npm writes into the store.** `npx` under the launch's LOCALAPPDATA may write `npm-cache\…` into the fresh store. The "one file the run wrote under it" should be one of the app's (under `spatial-ide\`), not an npm log.
- **The tier root follows LOCALAPPDATA** (engine app_dirs.rs:14 and :96). Whether a cold tier cache lengthens the waits of the large-fixture suites needs a run.
- **The fresh stores sit under os.tmpdir()**, which is under <profile> on C:. Whether the series' closing removal finds them stays open.

REPORT PATH: state/consults/gates/2026-11-30-e2e-suites-scratch-store-build-gate-at-1e9beb7d-reviewer.md

---

## Part 2

PASS WITH NOTES AT 1e9beb7d (reviewer); POSTURE (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/e2e-suites-scratch-store @ 1e9beb7d20e9ae24bc47073fa0502ef51ed944b8. This is Part 2, the runs at the port.

**The verdict in brief.**
- No Correctness finding. Part 1 found none, and none of the six runs contradicts the code.
- Every clause of Change (1), as Amendment 1 item 1 corrects it, is observed in the runs where it can be seen.
- Two of Amendment 1 item 2's per-suite items are delivered incompletely: residency-harness's file in the store, and the session-log path source-watch-idle read. Neither leaves a claim of the piece unobserved. Whether the item is discharged for them is named below as open, not ruled.
- Part 1's D1 to D4 stand as must-fix before the merge. A worker is applying them in a commit I was not asked to read.

**What I read.**
- The tester's report, D:/wt-data/scratchstore/port-report-at-1e9beb7d.md, and its logs in D:/wt-data/scratchstore/port/.
- Code read by commit hash only: `git show 1e9beb7d…:<path>`, copied to D:/wt-data/scratchstore/gate2/regression-at-head.mjs and swi-at-head.mjs. I did not read the working tree.
- The six stores, listed by name, size and mtime with `find <temp>/spatial-store-<id> -printf '%y %s %T… %P'`. I opened nothing in them.

## Per suite, against the logs
Every log's exit file reads `exit 0`. Each log carries lib's store line, verbatim with the folder masked: `e2e: the launched app's store is <temp>\spatial-store-<id> (fresh)`. It is at p-08:5, p-12:2, p-13:1, p-14:5, p-15:5 and p-16:7.
- **"fresh" rules out the word and a `spatial-` store line.** The word would print "own" and a `spatial-` folder would print "kept" (lib.mjs:50-53). The four session-log reads below resolved under the real folder, so the inherited LOCALAPPDATA was the profile's own.
- **The six folders are distinct `spatial-store-` folders.** Each root's mtime falls in its own run's window, by my listing (local time, UTC+1).

1. **filter (p-08): store spatial-store-RUIzM3.**
   - My listing shows `f 1839 … spatial-ide/sessions/unsaved-eb68…/history.jsonl` and `f 214 …/locations.json`, written at 19:58:46 local.
   - These are the app's: the kernel's session history, written by `record_step` (kernel/src/session_history.rs:4-5).
2. **source-changed (p-12): store spatial-store-MiLgG9.**
   - The store holds only `npm-cache/_logs/2026-11-30T19_02_38_816Z-debug-0.log` (1031 bytes), two more npm debug logs, and `npm-cache/_update-notifier-last-checked`.
   - **The session log is not printed by the suite. It is tied by content.** S4's line (p-12:10) quotes `1796065382111 tile-stream-mint-refused 6:14: engine.source_changed`. That exact line occurs once in the tester's copy p-12-session-source-changed-session-1796065366.log (`grep -c` printed 1).
   - p-14-after-regression.txt lists that file as `<profile>\AppData\Local/dev.spatialide.shell/logs/session-1796065366.log`, which is the real folder.
   - Its epoch is 2026-11-30T19:02:46Z (`date -u -d @1796065366`). The store was made at 19:02:38Z.
3. **source-watch-idle (p-13): store spatial-store-HgIlqY.** It holds only npm-cache files (1031, 795 and 3023 bytes) and `_update-notifier-last-checked`.
   - **The suite asserts nothing on the session log.** At the head, `newestSessionLog()` is called at swi-at-head.mjs:443 (a baseline line count) and :574 (`observation.sessionLog`), and both go only into its JSON report, `e2e/out/source-watch-idle-1796065625011.json` (p-13-out-listing). The tester did not copy that file, and I did not read it (working tree).
   - **By the code path:** `process.env.LOCALAPPDATA` is the inherited, real folder (swi-at-head.mjs:133-135). The newest log there in the run's window is session-1796065610.log (19:06:50Z; the store was made at 19:06:43Z).
   - **This is a code-path inference with timing, not an observation.** See Open 1.
4. **regression (p-14): store spatial-store-Uh2P6f.**
   - The store holds `history.jsonl` (1833 bytes) and `locations.json` (217 bytes), at 20:14:18 local. That is FIND''s filter apply, recorded as a step.
   - **The session log was read and evaluated.** At the head, FIND' resolves `sessionLogPath = newestSessionLogPath()` once, at its mark (regression.mjs:2246-2247). That function takes the highest-epoch `session-*.log` under `process.env.LOCALAPPDATA\dev.spatialide.shell\logs` (:2042-2050).
     - `tileMintOutcomesSince` returns null only when the path is null or missing (:2074). The text "not evaluated" prints only for null (:2342-2344).
     - p-14:25 reads, verbatim: `… 0 covering-truncated line(s) and 0 unminted tile(s) of 0 distinct tile(s) ever refused; …`. So the path resolved to an existing log. Under the C1 bug, `<scratch>\dev.spatialide.shell\logs` does not exist (my listing), and the result would have been "not evaluated".
   - **Which log it was.** The highest epoch at FIND''s mark was session-1796065830 (19:10:30Z, the run's launch; the next, 1796066314, is 19:18:34Z). Its first line is `1796065830207 info data-plane expected origin (config mirror): http://localhost:5180`.
   - **"0 of 0" agrees with that log.** Its 100 `tile-stream-mint-refused` lines all fall between 1796066082765 and 1796066083091 (19:14:42Z). All are `engine.no_covering_bbox`, which fits MP', the step after FIND'.
   - No line holds `not evaluated` (grep empty). The run counts as passed on that rule.
5. **residency-harness (p-15): store spatial-store-aa3UsD.** My listing shows only the folder itself (`d 0 2026-11-30T20:18:25`), with no file.
   - The session log is observed: p-15-out-residency-harness-evidence.json holds `"sessionLogPath": "<profile>\\AppData\\Local\\dev.spatialide.shell\\logs\\session-1796066314.log"`, `"sessionLogPathSource": "app-log-dir"` and `"sessionLogPathReason": null`.
   - That is the real folder. Its epoch is 19:18:34Z, and the store was made at 19:18:25Z.
   - `"measureBuildExePath": null`, so the launch was `attachOrLaunch` (dev).
   - The evidence file's `sessionLogPathAppLogCrossCheck` is null, because app.log is 0 bytes. This was the case before this piece.
6. **publish (p-16): store spatial-store-1jRxLg.**
   - My listing shows `f 3168 … spatial-ide/audit/publish.jsonl`, at 20:32:01 local, and the session history.
   - The audit log was read in the store, verbatim with the folder masked (p-16:13): `publish: audit log for this run: <temp>\spatial-store-1jRxLg\spatial-ide\audit\publish.jsonl`.
   - APPROVED' (p-16:15) reports `2 audit lines (intent+outcome success, approval_route shell-dialog, …`. publish.mjs:396-398 throws unless exactly 2 records match the run's tag, so that log held this run's records.
   - Part 1's E1 is closed for publish. It stays open for selection (see Open 3).

## The custodian's five questions (no ruling)
1. **The stores without app files.**
   - **Each run shows the folder its launch used:** the store line, plus a folder made in that run's window.
   - **A file the run wrote under it:** for source-changed and source-watch-idle, only npm's. npx ran in the launch's environment, so those files show that the launch's process tree had LOCALAPPDATA set to the scratch folder. They are not files the app wrote.
   - For residency-harness, there is no file at all.
   - **What explains it, by the code:**
     - The kernel writes in the store only the session history, at a `record_step` (a committed workspace edit: filter or style; session_history.rs:4-5; frontends/shell/src/App.tsx:875), and the publish audit log.
     - A grep for filter or style actions finds none in source-changed, source-watch-idle or residency-harness at the head (count 0 each), against 3, 14 and 1 in filter, regression and publish. Those last three are the stores that hold `spatial-ide/`.
     - None of the six stores holds a tier folder.
   - **Why only two hold npm files.** These two ran as `node e2e/…` (p-12 and p-13 have no npm header; the other four logs begin `> spatial-ide-shell@0.1.0 e2e:…`).
     - `npm run` exports `npm_config_cache` set to the real cache. I checked this in a scratch package: `npm run -s show` printed `<profile>\AppData\Local\npm-cache` (npm 11.16.0).
     - `launchEnv` copies it (lib.mjs:64), so under `npm run` the inner npx writes nothing to the store.
     - Under a plain `node`, npx falls back to `%LOCALAPPDATA%\npm-cache`, which is the scratch folder.
2. **Regression's mint diagnostic.**
   - It is printed in every FIND' result, as part of the `observed` summary (regression.mjs:2342-2350). It is not on a line of its own.
   - Here it reads "0 unminted tile(s) of 0 distinct tile(s) ever refused" (p-14:25). It was evaluated, against the run's own session log (item 4 above).
   - The tester's "no mint-diagnostic line at all" is inaccurate, but its conclusion (no `not evaluated`) holds.
3. **publish:** item 6 above. The read went to the scratch store, and APPROVED' found 2 records.
4. **The tester's departures.** None touches a run's evidence.
   - **(1)** A `find | wc -l` count in the main checkout. It ran after the suites, wrote nothing and read no names. It breaches the brief's limit; it is a record matter for the custodian.
   - **(2)** The p-NN-store-*.txt files are empty. My own listing of the six stores matches the tester's hand listing, file for file and byte for byte.
   - **(3)** A 175 + 5 s wait, under 3 minutes, before stopping leftovers. It came after each suite's exit and after its log was complete.
   - **(4)** Hold-less listings and copies. This is a machine-rule matter, not an evidence one.
   - Also, two minor inaccuracies in the report. It says five suites printed the store line; six did (p-15:5 too). And item 2 above.
5. **Part 1's three open items, as the runs show them:**
   - **(i) npm writes into the store.** Yes, but only when a suite runs as plain `node`: `npm-cache/_logs/*-debug-0.log` and `_update-notifier-last-checked`. Under `npm run` it writes nothing. A store is therefore "fresh, empty" when made, not after the launch, for a plain-node run.
   - **(ii) A cold tier cache.** No store holds a tier folder, and all six runs completed within their bounds. No timing was compared, so whether waits lengthen stays unmeasured, and so open.
   - **(iii) The series' closing removal.** The six `spatial-store-*` folders are left under <temp>. The removal was not exercised, so it stays open.

## Findings

### Correctness
None.

### Evidence
No blocking finding. The claims of Change (1) as corrected are each observed:
- the launch's fresh store, with nothing set: six store lines, and three stores holding the app's files;
- the session log read in the real folder, where the app wrote it: source-changed by content, regression by an evaluated diagnostic, residency-harness by its printed path;
- the audit log read in the scratch folder: publish.

### Documentation (must-fix before the merge)
- Part 1's D1 to D4 stand. Their application is not read here.
- **The tester's report is evidence of record.** Its "no mint-diagnostic line at all" (its Findings, last bullet) and "All five launched suites printed" are inaccurate (questions 2 and 4). If the report is cited, cite it with this report's correction beside it.

## Open (named, not ruled)
1. **Amendment 1 item 2's per-suite items are delivered incompletely.**
   - **residency-harness's "one file the run wrote under it" cannot exist** under the suite as written: no `record_step` and no publish.
   - **source-changed's and source-watch-idle's files are npm's, not the app's.**
   - **source-watch-idle's session-log path is inferred by code path and timing.** It can be closed with no run, by reading `observation.sessionLog.path` in `e2e/out/source-watch-idle-1796065625011.json`, or a copy of it.
   - Whether the item is discharged for these suites is the advisor's to read.
2. **The session-log folder is shared.** It is shared with the other series' app runs: there are session logs at 18:45Z and 18:51Z in the same folder (p-14-after-regression.txt). The newest-log reads are right only while one app runs, which the PAUSE/ACK discipline held here. This was the case before this piece.
3. **selection's audit-log read is unobserved, by any test or run.** It is an opt-in, unasserted observation (Part 1, E1).

REPORT PATH: state/consults/gates/2026-11-30-e2e-suites-scratch-store-build-gate-at-1e9beb7d-reviewer.md
