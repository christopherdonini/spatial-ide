*Filed by the custodian: the hand-back of the reviewer's build gate of the node `e2e-suites-run-on-a-scratch-store-by-their-own-code` (the five-line form `governance/forms/frontends/E2E-SUITES-RUN-ON-A-SCRATCH-STORE-BY-THEIR-OWN-CODE-PREREGISTRATION.md`, the reviewer alone), at 1b6be719b5a8ad5ee983dc2cdbbfc160a9f9a92a, read in D:/wt/scratchstore. The worker's report it checks is `state/consults/gates/2026-11-30-e2e-suites-run-on-a-scratch-store-by-their-own-code-worker-report-at-1b6be719.md`. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-11-30T17:26:23Z and its report was received before 2026-11-30T17:44:06Z (date -u). By the facts script, its records run from 2026-11-30T17:26:12Z to 2026-11-30T17:35:24Z, 96 on claude-opus-5-5; its calls: Bash 94, Read 4, Grep 2, SubagentHandback 1; 47 of its calls name the main checkout only as the shell's starting folder. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 18692 bytes, sha256 3434b8974deb8419ef873e0e343c221bf711eb8dd2909c246c9351153bf457db. Its words are the reviewer's.*

---

FAIL AT 1b6be719 (reviewer); POSTURE (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/e2e-suites-scratch-store @ 1b6be719b5a8ad5ee983dc2cdbbfc160a9f9a92a (PR 374, draft). The cites below are read at that commit.

## Check 1: Scope
I ran `git -C D:/wt/scratchstore diff --numstat d05b5fa3c5ec92077b80b56f833772151bba0766...1b6be719b5a8ad5ee983dc2cdbbfc160a9f9a92a`. Output:
`6 0 README.md · 30 2 lib.mjs · 3 1 residency-harness.mjs · 43 0 scratchStore.test.mjs · 2 1 frontends/shell/package.json` (all under frontends/shell/e2e/ except package.json).
- **Files.** All five are allowed by the form's Scope. residency-harness.mjs is one of the 21, changed so that its LOCALAPPDATA read follows the scratch store, which is the clause's own wording. package.json changes two lines of its scripts block (the verify line and the new `test:scratch-store`).
- **§21c count.** 88 lines (at most 150) in 5 files (at most 8).
- **Block on sight.** Running `--name-only | grep -E "src/|src-tauri|capabilities|lock|\.github"` matched nothing (rc=1). No lockfile, no workflow, nothing under src/ or src-tauri/.
- **Last clause (a suite's steps, checks, waits or verdicts):**
  - **Departure (i) does not cross it.** recording, colour, project and reopen wrap `attachOrLaunch` in their own `catch` ("could not attach to or launch the app: ..."). second-open has a `try` with a catch at :182. So lib's throw ends the run in the same way as before: exit 1, scratch dropped. Only the text of the stopping line changes. With the word set, their own `!launched` refusal still fires.
  - **Departure (ii) does not cross it.** debug-session and pan-anchor keep their steps. Their attach path now needs the word, and that is Change item (3) itself, a question of which store. Their docs are stale (see D1).
  - **A third effect, which the worker did not report, crosses it in effect, though no line edits a step.** Four suites' session-log checks are moved to a folder the app never writes, so their verdicts change for a reason other than the store. See C1.

## Check 2: the Change line, items (1) to (5)
- **(1) Partly met.**
  - `chooseStore()` runs before the spawn in both launchers (lib.mjs:194 and :300). It sets `process.env.LOCALAPPDATA` (:60), and the spawn passes `env: process.env`.
  - The app's store follows: engine/src/app_dirs.rs `user_data_dir()` reads the env var, and it feeds the audit log, the sessions and the projects.
  - The session log does not follow (C1).
- **(2) Met.** `SPATIAL_E2E_OWN_STORE=1` (lib.mjs:48-50), named in the README.
- **(3) Met.** `refuseAttach` runs on both attach paths (:189 and :291) and throws a line naming the word.
- **(4) Met.** The five suites set `mkdtempSync(join(..., "spatial-colour-"|"spatial-project-"|"spatial-recording-"|"spatial-reopen-"|"spatial-second-"))`, and lib keeps a basename that begins with `spatial-`.
- **(5) Met.** The README section says the rule, the word and where the folder is made. Its claim about the session log is wrong (C2).
- **How lib decides that LOCALAPPDATA "is still the user's own".** It does not compare against the user's own. Any LOCALAPPDATA whose basename does not begin with `spatial-` is replaced, unless the word is set. A tester's D: folder named otherwise (ADV-2026-11-30-19 item 4) is replaced by a fresh `os.tmpdir()` folder, which is on C: unless TMP/TEMP point elsewhere. lib's stdout line names the folder actually used, with "(fresh)". Most of the 21 suites' own reports do not name it, so a report that quotes the command's folder would name the wrong one (D2). This is safe, in the stricter direction. That the form's word "user's own" is read as "any name not beginning `spatial-`" is left open.
- **Fresh and empty, one per launch.** `mkdtempSync` makes a unique, empty folder per `chooseStore` call. A second launch in the same process finds `spatial-store-*` and keeps it, so the folder is one per process; the README says this correctly. Each of the 26 suites has exactly one launch call site (`grep -c` of the launch calls). Not verified (needs a run): whether `npx` writes `npm-cache` under the new LOCALAPPDATA once the spawn starts.
- **When the suites read LOCALAPPDATA.**
  - **Import time:** only residency-harness had such a read, and it is now lazy (residency-harness.mjs:107 and :212).
  - **Before the launch:** none.
  - **After the launch:** publish.mjs:395/:460/:647 and selection.mjs:917 (the audit log, which follows correctly); regression.mjs:2247, source-changed.mjs:464/:1024/:1382/:1418/:1449, source-watch-idle.mjs:443/:574 and residency-harness.mjs:212 (the session log, which does not follow; C1).

## Check 3: the 21 suites (code path, no run)
- **The 21.** admission-remediation, attributes, command-bar, console, debug-session, export-view, filter-panel, filter, layout, open-fills-fit-view, pan-anchor, publish, recentre-crossing, refusal-contract-baseline, regression, residency-harness, selection, source-changed, source-watch-idle, style and table. Each has exactly one call to `attachOrLaunch` or `attachOrLaunchExe` (open-fills-fit-view, recentre-crossing and residency-harness's measure path use the Exe one). None sets LOCALAPPDATA. So with a command that sets nothing, each launches on a fresh `spatial-store-*`.
- **No other app launch.** The only other `spawn(` calls in the suites are taskkill (residency-harness:2228) and powershell (source-changed:379), not the app.
- **The five keep their folders.** colour, project, recording, reopen and second-open keep their `spatial-*` folders. second-open's B is spawned by `attachSecondApp` from the same env.

## Check 4: the tests
- **the_launch_gets_a_store_of_its_own.** For `storeForLaunch({LOCALAPPDATA: OWN})` and for `storeForLaunch({})`, each with tmp=base:
  - `kind` equals `"fresh"`;
  - `dir` differs from `OWN`;
  - `dirname(dir)` equals `base`;
  - the basename starts with `spatial-`;
  - `readdirSync(dir)` deep-equals `[]`;
  - `a.dir` differs from `b.dir`.
- **a_suites_own_folder_is_kept.** `storeForLaunch({LOCALAPPDATA: base/spatial-colour-x})` deep-equals `{dir: set, kind: "kept"}`.
- **the_own_store_only_by_the_word.**
  - `OWN_STORE_WORD` equals `"SPATIAL_E2E_OWN_STORE"`;
  - with the word "1", the result deep-equals `{dir: OWN, kind: "own"}`;
  - with the word "0", `.kind` equals `"fresh"`.
- **an_app_already_listening_is_not_attached_without_the_word.**
  - `attachRefusal({LOCALAPPDATA: OWN})` matches `/SPATIAL_E2E_OWN_STORE/`;
  - with the word "1", it equals `null`.
- **Green.** `node --test e2e/scratchStore.test.mjs` at the head: 4 ✔, `ℹ pass 4`, `ℹ fail 0`.
- **Red.** I ran `git checkout d05b5fa3… -- frontends/shell/e2e/lib.mjs`, then the test, with output to D:/wt-data/scratchstore/gate/red.log. rc=1. Verbatim: `SyntaxError: The requested module './lib.mjs' does not provide an export named 'OWN_STORE_WORD'`, then `ℹ fail 1`. Reverted with `checkout HEAD --`.
  - This is a load failure. It is the red the Tests+mutation line literally asks for ("run against lib.mjs unchanged first and fail"), but no check was run red one by one.
  - I supplied that myself with three extra one-line mutations, each reverted; log at gate/extra-mutations.log. With the `spatial-` keep branch disabled, only `a_suites_own_folder_is_kept` went ✖. With `attachRefusal` always null, only `an_app_already_listening_…` went ✖. With the word branch removed, only `the_own_store_only_by_the_word` went ✖.
- **Mutation (the form's).** `sed -i 's|^  return { dir: mkdtempSync(join(tmp, "spatial-store-")), kind: "fresh" };$|  return { dir: env.LOCALAPPDATA, kind: "own" };|' e2e/lib.mjs` changed 1 line; output at gate/mutation.log. Results: `✖ the_launch_gets_a_store_of_its_own` (verbatim `actual: 'own',` / `expected: 'fresh',`), and also `✖ the_own_store_only_by_the_word`. The other two stayed ✔. Reverted.
- **Wiring mutation (mine).** I deleted both `chooseStore();` lines and both `await refuseAttach(browser);` lines (`0 4` numstat). All four tests stayed ✔ (`ℹ pass 4`, `ℹ fail 0`; log at gate/wiring-mutation.log). Reverted. See E1.
- **Status.** After the last revert, `git status --porcelain` printed nothing.

## Check 5: npm run verify and CI
- **Disk before the hold:** C: 42512 MB, D: 60046 MB.
- **Verify.** I ran it in one shared hold, with output to D:/wt-data/scratchstore/gate/verify.log. Exit 0 (the completion notice). The log's `test:scratch-store` block shows the 4 tests ✔, then `ℹ pass 4`, `ℹ fail 0`. No `ℹ fail [1-9]`, `ERR!` or `Error:` in the log.
- **CI.** `gh run list --branch cut/e2e-suites-scratch-store` shows all completed, success: Ported notices, Exposure scan, DCO sign-off and Product CI — shell, on pull_request (46473061981, …62209, …62070, …62028) and on push (46472535915, …35713).
- **Checks.** `gh pr checks 374`: 8 pass, none pending.
- **The new test in CI.** product-ci-shell.yml:216 runs `npm run verify`. Run 46473062028's log shows `> node e2e/scratchStore.test.mjs`, the 4 ✔ and `ℹ pass 4`.

## Check 6: the README section
- **What it says.** It is a new section, "The store of a launched app (scratch store)", at README.md:910-914.
- **Draft marker.** It is marked `*Draft for the human's sight (...): its sentences are not the human's or the advisor's wording.*`, the same form as the other drafted entries (:756, :782, :800, …).
- **Where it claims more than the code does:**
  - "so the suite's own reads (the session log, the publish audit log) follow" is untrue for the session log (C2).
  - The section does not say that a command's LOCALAPPDATA with another name is replaced (D2).
  - "Running it" (README.md:18-21) still says debug-session attaches to an already-running instance (D1).

## Check 7: the posture (ADV-2026-11-29-06 item 2)
- **(a) changes nothing.** The diff touches only harness files under frontends/shell/e2e/ and the scripts block of frontends/shell/package.json. No product line moves: how the app resolves the audit log, network access, grants, the logging rule and the debug-port posture are all unchanged. What changes is the environment passed to a dev or measure launch, the attach refusal and one test.
  - Refuted by: a diff line that changes what the shipped build logs or where, or that opens network access or a grant. Or a reading that moving e2e runs' audit records out of the user's audit log falls under docs/09's "attributable and logged".
- **(b) changes nothing.** No file under kernel/, protocol/ or src-tauri/ is touched. `writeConfigOverlay` and the origins are unchanged. check:dev-origin and check:origin-event pass in my verify run.
  - Refuted by: any diff line in the data-plane token or Origin path (ADR-019, ADR-020), or in the overlay or origin selection.
- **(c) changes nothing.** No `src-tauri/capabilities/` file and no command registration is touched (the name grep was empty).
  - Refuted by: a diff line under capabilities/ or in src-tauri's command list.

## Check 8: the Out-of-scope line
No ADR, security, wire or product line is touched. Nothing is under frontends/shell/src or src-tauri, and there is no lockfile or workflow (grep empty). The package.json change is scripts only, with no dependency.

## Findings

### Correctness (blocking)

**C1. The change sends four suites' session-log reads to a folder the app does not write.** This hits ordinary runs.
- **Where Tauri puts the log.** The shell opens its session log at `app.path().app_log_dir()` (src-tauri/src/lib.rs:326-329). Tauri 2.11.5, path/desktop.rs:284-287, gives `dirs::data_local_dir()`. dirs 6.0.0's win.rs:11 gives `dirs_sys::known_folder_local_app_data()`. dirs-sys 0.5.0's lib.rs:150-181 gives `SHGetKnownFolderPath(FOLDERID_LocalAppData)`.
- **Probe.** A child process was started with `LOCALAPPDATA='D:\wt-data\scratchstore\gate\nonexistent-probe'` and called that same API by P/Invoke. It printed `env=D:\wt-data\scratchstore\gate\nonexistent-probe` and `SHGetKnownFolderPath=<profile>\AppData\Local`. So the session log stays under the real profile, while the store moves.
- **The suites now look under `<scratch>\dev.spatialide.shell\logs`:**
  - source-changed: S4 (source-changed.mjs:1094-1096) and S5d-post (:1418-1419) throw.
  - residency-harness: the path resolves to null (`resolveSessionLogPathFromAppLogDir` at :212), so `--require-pool-poll` invalidates the cell.
  - regression: the mint diagnostic becomes "not evaluated" (:2247 → :2074).
  - source-watch-idle: its session-log observation becomes an error (:443, :574).
- **Before the diff these reads were right.** The inherited LOCALAPPDATA equals the known folder. residency-harness.mjs:107/:212 (lazy) actively moves its read off the correct folder.
- **Fix: the how is the worker's.** One option that I have checked against the code, within Scope (7 files):
  - lib passes the scratch folder in the child's env only (`env: { ...process.env, LOCALAPPDATA: dir }`) and exports the folder it chose;
  - publish.mjs (:182-191) and selection.mjs (:117) read the audit log from that folder;
  - the residency-harness change is reverted.
  Whether any fix that points a suite's session-log read away from the scratch store fits the Scope's suite clause ("so that their own reads of LOCALAPPDATA follow the scratch store") is left open.
- **The form's port run would not catch this.** filter is the suite it names, and filter reads no session log.

**C2. The README claim is untrue (README.md:914).** It is the worker's wording, not the human's. After C1's fix, replace the sentence "`process.env.LOCALAPPDATA` is set to it, so the suite's own reads (the session log, the publish audit log) follow." with:
"The launched app is given that folder as `LOCALAPPDATA`, and its store under it (the session history, the projects, the publish audit log) follows; a suite reads the publish audit log from that folder. The app's session log does not move: Tauri's `app_log_dir()` resolves the local application-data folder through `SHGetKnownFolderPath`, which does not read the variable, so a suite reads the session log from `<the user's local application-data folder>\dev.spatialide.shell\logs`."
- **Clause check:**
  - "its store follows": app_dirs.rs `user_data_dir()` reads the env var.
  - "reads the audit log from that folder": true only after the fix.
  - "session log does not move": the Tauri/dirs code path above and the probe.
  - "reads from the user's folder": true only after the fix; the variable as inherited is the known folder, by the probe.
- A tester's LOCALAPPDATA line (ADV-2026-11-30-19 item 4) has the same session-log gap. That ruling is outside this diff; it is named here for the custodian.

### Evidence (non-blocking, open)

**E1. The tests do not cover the wiring.** They prove `storeForLaunch` and `attachRefusal`. With both `chooseStore()` calls and both `refuseAttach` calls deleted, all four stay green. The proof that the launch actually uses the folder rests on the form's port run (filter, with no store line), which is still to come. Until it is done, nothing observed shows that the app ran on the scratch store.

**E2. The red step.** The red run is a load failure (missing export). The four checks were not run red one by one by the worker. My three per-check mutations above each turned exactly the matching test red, which closes this for the gate.

### Documentation (must-fix before the merge)

**D1. The "Running it" text is stale (README.md:18-21).** It is not the human's wording. Replace "Attaches to an already-running instance on CDP port 9223 (`SPATIAL_E2E_CDP_PORT` overrides) if one exists -- including one an operator launched by hand the same way (`tauri dev --config e2e/out/tauri.e2e.conf.json`) -- else generates the overlay and launches `tauri dev` itself." with:
"Attaches to an already-running instance on CDP port 9223 (`SPATIAL_E2E_CDP_PORT` overrides) only when the command sets `SPATIAL_E2E_OWN_STORE=1` -- including one an operator launched by hand the same way (`tauri dev --config e2e/out/tauri.e2e.conf.json`) -- and without it stops with a line that names the word; else it generates the overlay and launches `tauri dev` itself, on a scratch store (\"The store of a launched app\")."
- **Clause check:** the attach happens only with the word (lib.mjs:189 via `attachRefusal`); the stop line names the word (`attachRefusal`'s text); the launch path calls `chooseStore` (:194).
- **Also needed:** after "A run this script launches is left running afterward", add "; a later run attaches to it only with that word." (debug-session.mjs:200-206 leaves a launched app up, and the next run's `refuseAttach` stops on it.)
- pan-anchor.mjs:8-9 has the same stale words. Whether a doc-only line in a suite file is within Scope is left open; the README covers it.

**D2. Say that another folder is replaced (README.md:914).** Add after the "is kept as it is." sentence:
"A `LOCALAPPDATA` that the command sets to any other folder is replaced, not kept: the line names the folder the app was given, so a store line in a tester's command names a folder whose last name begins `spatial-`."
- **Clause check:** `storeForLaunch` replaces any basename not beginning with `spatial-` when the word is unset (lib.mjs:49-53), and `chooseStore` prints the folder (:61).

### Nits
- **Word set with LOCALAPPDATA unset.** `{dir: env.LOCALAPPDATA, kind: "own"}` with LOCALAPPDATA unset makes `process.env.LOCALAPPDATA = undefined` store the string "undefined", because Node turns env values into strings. That needs a deliberately unset variable to reach.
- **One word, two meanings.** The same word opens both an attach to an unknown app and a launch on the own store. If an operator sets it to re-attach to a scratch-store app that debug-session left running, and that app has already exited, the run launches on the own store. Form item (3) chose the same word; this is noted, not ruled.

## Open (rule nothing)
- Whether npm under `npx tauri dev` writes into the "fresh, empty" folder.
- Whether the empty LOD tier cache in each scratch store lengthens the waits of the large-fixture suites.
- Whether the series' closing removal (ADV-2026-11-29-23 item 7) finds `spatial-store-*` under `os.tmpdir()`.
All three need a run at the port.

## Housekeeping
At 17:27Z I created an empty stray file, D:/wt-data/scratchstore/kf-probe.ps1, by mistake, and removed it at once. The worker's earlier files in D:/wt-data/scratchstore/ were not touched. Everything of mine is under D:/wt-data/scratchstore/gate/: red.log, mutation.log, extra-mutations.log, wiring-mutation.log, verify.log and kfprobe.ps1.

REPORT PATH: state/consults/gates/2026-11-30-e2e-suites-scratch-store-build-gate-at-1b6be719-reviewer.md
