# The scratch-store node's gate of correction round 2 (attempt 3), at dbe28c41: the reviewer's report, PASS WITH NOTES

*Filed by the custodian from the reviewer's final message, byte for byte below the rule, with the two-space indent the harness adds removed. Run facts by the facts script (no transcript was opened): first 2026-11-30T20:40:12.003Z, last 2026-11-30T20:46:38.221Z, models {"claude-opus-5-5":69}, tools {"Bash":76,"SubagentHandback":1}, main-checkout matches {"cwd/Bash":38}. Received before 2026-11-30T20:53:48Z (date -u, the hold note). The custodian rules nothing here.*

*The words D1 to D3 are in at 15e321acee7e95e51b0808a0206b19c8da69bf5c, by the words worker, filed at `state/consults/gates/2026-11-30-e2e-suites-run-on-a-scratch-store-by-their-own-code-words-worker-report-at-15e321ac.md`. Sha256 of the message: 9e0c29ae6b54bec48e6f9f61f6d408d00c8a0dff6fc2f6f4e09108e99ae284dd.*

---

PASS WITH NOTES AT dbe28c41 (reviewer); POSTURE (a) changes nothing (b) changes nothing (c) changes nothing — cut/e2e-suites-scratch-store @ dbe28c41ccd5a16f07190eaadcad7402385d621a

My sentence for (a) does not name any reading of the human's on which it would be false. Check 4 explains why the session-history move is not one. All cites are read at dbe28c41 unless a line says otherwise. Of the findings, 0 are Correctness, 0 are Evidence and 3 are Documentation. Each Documentation finding is must-fix before the merge, and replacement words are given for each.

## Check 1: ADV-2026-11-30-22 item 4, clause by clause

- **A launched app with a fresh store has the same audit-log file as on main: met, for every ordinary launch.**
  - lib.mjs:66-67 sets the child's `SPATIAL_IDE_AUDIT_LOG` to `join(env.LOCALAPPDATA, "spatial-ide", "audit", "publish.jsonl")`, using the inherited value, not the scratch folder.
  - On main the app gets `process.env` unchanged. Kernel `resolve_log_path` (kernel/src/permission/audit/log.rs:343-366) checks `SPATIAL_IDE_AUDIT_LOG` first (:344). Otherwise it uses `data_dir()`, which on Windows is `LOCALAPPDATA` when that value is non-empty and absolute (engine/src/app_dirs.rs:70-84). It then joins `spatial-ide/audit/publish.jsonl` (:365). So the path is the same file.
  - This also holds when the command points `LOCALAPPDATA` at some other folder that is not a `spatial-` folder. My probe (D:/wt-data/scratchstore/gate3/probe.log, case `other_abs_replaced`) gives the audit log as `D:\other\spatial-ide\audit\publish.jsonl`, which is the folder main would use.
- **A value the command set is kept: met for a non-empty value.**
  - The guard is `!env.SPATIAL_IDE_AUDIT_LOG` (lib.mjs:67), and the test `a_set_audit_log_is_kept` covers it.
  - An empty value counts as unset and is replaced by the own path (probe case `audit_empty`). On main the kernel reads an empty value as set: `std::env::var` returns `Ok("")`, the value is not absolute, and the publish is refused (log.rs:344-353).
  - So this edge differs from main. It needs a command that sets the variable to empty, and the README does not state it (D1).
- **publish.mjs and selection.mjs read as on main: met.** `git diff d05b5fa3 dbe28c41 -- frontends/shell/e2e/publish.mjs frontends/shell/e2e/selection.mjs` is 0 bytes. Both files are back to d05b5fa3's bytes, and they are not in the diff over the base. Origin/main has not changed either file since d05b5fa3. `appStoreDir` is gone: `git grep appStoreDir dbe28c41` exits 1.
- **The README's section and its publish entry say where the audit log is, each clause true at the head: not fully met.**
  - The section (README.md:912) leads with "The publish audit log stays in the user's own store". That is false when the command sets `LOCALAPPDATA` to a folder of its own: the log is then under that folder, as on main. It is also false in the unset, empty or relative case (below).
  - The clause "(that value is kept)" is false for an empty value.
  - In the publish entry (README.md:216), "the user's own store" and "known to run with this process's environment" are each false in part.
  - Replacement words are in D1 and D2.
- **The test shows it, with one mutation observed: met.**
  - `a_fresh_store_keeps_the_own_audit_log` (scratchStore.test.mjs:59) and `a_set_audit_log_is_kept` (:65) both exist.
  - The worker's mutation removed the line, and `a_fresh_store_keeps_the_own_audit_log` went red (D:/wt-data/scratchstore/fix2/mutation.log).
  - My own mutation is in Check 2: `a_set_audit_log_is_kept` went red.
  - The worker's red.log shows only `a_fresh_store_keeps_the_own_audit_log` red against the old lib. `a_set_audit_log_is_kept` passes by nature before the change. My mutation shows that it does catch a missing guard.
- **The budget is within 150 lines and 8 files: met.** `git diff --numstat d05b5fa3...dbe28c41` gives README 11/7, lib.mjs 41/6, scratchStore.test.mjs 68/0, package.json 2/1. That is 136 lines in 4 files, against 150 and 8.
- **When the inherited LOCALAPPDATA is unset, empty or relative** (probe cases `unset`, `empty`, `relative`):
  - The store kind is fresh, and the child gets the scratch folder as `LOCALAPPDATA`, which is absolute. `SPATIAL_IDE_AUDIT_LOG` is not set (`hasAudit:false`).
  - So the head's app resolves a data dir in the scratch store, and a publish there is written and logged under `<scratch>\spatial-ide\audit\publish.jsonl`.
  - On main, `data_dir()` gives None (app_dirs.rs:70-77). `resolve_log_path` errors (log.rs:358-364), and the execute is Refused (frontends/shell/src-tauri/src/publish.rs:841-847).
  - **This differs from main:** main refuses the publish, and the head records it in the scratch store. No record that main writes is moved, because main writes none.
  - publish.mjs:184-189 still throws when `LOCALAPPDATA` is unset, as on main. With an empty or relative value it reads a path the app does not write.
  - Ordinary use cannot reach this case: Windows sets `LOCALAPPDATA` for every user session, so a command has to clear it on purpose. It is named here so that the README and the source comment record it (D1, D3).
  - A related edge: a rooted path with no drive (e.g. `\foo`). Node's `isAbsolute` accepts it, so the variable is set to `\foo\spatial-ide\...` (probe case `rooted_no_drive`). Rust's `Path::is_absolute` rejects it, so the kernel refuses. Main also refuses, through `data_dir()` None. The outcome is the same and the message differs.

## Check 2: the tests and the mutation

- **At the head:** `node --test e2e/scratchStore.test.mjs` from D:/wt/scratchstore/frontends/shell gives rc=0, 7 pass and 0 fail (D:/wt-data/scratchstore/gate3/green.log).
- **The mutation** was one anchored `sed` on lib.mjs:67 that drops the guard `!env.SPATIAL_IDE_AUDIT_LOG && `. The line becomes `if (kind === "fresh" && own && isAbsolute(own)) child.SPATIAL_IDE_AUDIT_LOG = join(...)`.
- **Under the mutation:** rc=1, 6 pass, 1 fail. `✖ a_set_audit_log_is_kept` failed with actual `C:\Users\someone\AppData\Local\spatial-ide\audit\publish.jsonl` against expected `<temp>\spatial-scratch-test-…\mine.jsonl` (D:/wt-data/scratchstore/gate3/mutation.log). `a_fresh_store_keeps_the_own_audit_log` stayed green.
- **Restore:** `git -C D:/wt/scratchstore checkout -- frontends/shell/e2e/lib.mjs`. The porcelain is empty and HEAD is dbe28c41ccd5a16f07190eaadcad7402385d621a.
- **The edge-case probe** (D:/wt-data/scratchstore/gate3/probe.mjs and probe.log) imports lib.mjs and calls `launchEnv` with no app launched. Its folders went into D:/wt-data/scratchstore/gate3/tmp. The porcelain was still empty after it ran.

## Check 3: the five runs at 1e9beb7d (filter, source-changed, source-watch-idle, regression, residency-harness)

- **Commits:** 1e9beb7d..dbe28c41 is two commits. 9e6704cc touches only comments in lib.mjs:275 and publish.mjs:31, plus the README. dbe28c41 is the correction.
- **What is on the five suites' path:**
  - lib.mjs:66-67 adds one variable to the launched app's environment, `SPATIAL_IDE_AUDIT_LOG`, and only for a fresh store. Both launchers get it through `launchEnv()`.
  - The app reads that variable only on a publish execute: publish.rs:841 calls `AuditLog::open_for`, which calls `resolve_log_path` (log.rs:125 and :344).
  - No build script or toml reads it: `git grep` of `*build.rs` and `*.toml` for the variable or `rerun-if-env-changed` matched nothing.
  - None of the five publishes or reads the audit log. `grep -i "publish|execute|audit"` gives 0 matches in filter.mjs, source-changed.mjs, source-watch-idle.mjs and residency-harness.mjs. regression.mjs's one match is a string constant (regression.mjs:118).
- **The other changes, none of them on their path:**
  - the `isAbsolute` import (lib.mjs:31), which has no effect on its own;
  - `appStoreDir` removed. At 1e9beb7d its only callers were publish.mjs, selection.mjs and the test, none of them among the five (`git grep appStoreDir 1e9beb7d`);
  - comments, the README, the test file, publish.mjs and selection.mjs.
- **`attachSecondApp`** (lib.mjs:368) is unchanged. None of the five calls it.
- **Answer:** the correction changes nothing on the five runs' path except that one variable in the launched app's environment, and none of the five reads it. I find no other change.

## Check 4: the posture's three sentences anew (ADV-2026-11-29-06 item 2)

- **(a) What docs/09 covers, read whole: "changes nothing".**
  - **What I checked:**
    - The diff over the base is 4 files: the e2e README, lib.mjs, the node test, and two script lines in package.json. No product line is touched.
    - Kernel `resolve_log_path` and `app_dirs::user_data_dir` are unchanged.
    - A launched app's publish audit log is now the file main uses (Check 1), so the e2e suites' publishes stay in the user's own audit log, as on main. That puts the reading named at attempt 2 out of reach.
    - The app's session log does not move (README.md:912; Tauri's `app_log_dir`).
    - The other thing the scratch store moves is the kernel's session history. Its own doc calls it "the kernel's command log for workspace mutations" (kernel/src/session_history.rs:3), and it is "cleared" at a normal end (:12). So on main a normal e2e run leaves no session-history record in the user's store either. The move changes where a crash's leftovers land, not whether an action is attributable and logged.
    - docs/09 names one log of record, the audit log ("Audit-log retention" under "To be specified"). For these reasons I do not hold the session-history move to be a reading of the human's on which (a) is false.
  - **Refuted by:**
    - a diff line that changes what the shipped app logs or attributes, or where it does so;
    - an ordinary launch whose audit-log path differs from main's;
    - a reading by the human that the session history is a docs/09 log whose home must be the user's own store.
  - **Named, not ordinary use:** a command that clears `LOCALAPPDATA` or empties `SPATIAL_IDE_AUDIT_LOG` makes the harness's app log a publish that main's app would refuse (Check 1). The kernel's rule that a class-3 operation with nowhere to record itself does not run (log.rs:361-362) is unchanged.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020): "changes nothing".**
  - **Checked:** no file under kernel/, protocol/ or src-tauri/ changes. `writeConfigOverlay` and the dev/measure origins are untouched. The added variable is read only by the audit-log resolver.
  - **Refuted by:** a diff line in the data-plane token or Origin path, or in the overlay's origin selection.
- **(c) What the page is allowed to call (the app's commands and the files under capabilities/): "changes nothing".**
  - **Checked:** no `src-tauri/capabilities/` file and no command registration among the 4 files.
  - **Refuted by:** a diff line under capabilities/ or in src-tauri's command list.

## Check 5: anything else

- **ADV-2026-11-30-22 item 7's Open 3 falls away.** selection.mjs:117 is main's line again.
- **`attachSecondApp`** (lib.mjs:368) gives app B `LOCALAPPDATA = launchedStore` but not the audit variable. Its only caller, second-open.mjs, sets a kept `spatial-second-` folder (second-open.mjs:26 and :29). So it never follows a fresh store today, and it does not publish. This is a suggestion only.
- **The comments at lib.mjs:58 and lib.mjs:275** describe the launch environment without the added variable (D3).

## Findings

### Correctness
None.

### Evidence
None.

### Documentation (each must be fixed before the merge; none of these sentences is the human's wording: README.md:910 marks the section as not the human's or the advisor's, and the publish entry and the comments are worker lines. The worker applies these words with no re-gate, and the PR body lists them.)

**D1. README.md:912, the audit-log sentence** ("The publish audit log stays in the user's own store: … a kept folder or the own store changes nothing here."). It is false when the command sets `LOCALAPPDATA` itself, false for an empty `SPATIAL_IDE_AUDIT_LOG`, and silent on where the log goes in the unusable-`LOCALAPPDATA` case.

Replace that sentence with:

"The publish audit log stays where it is without this piece, under the `LOCALAPPDATA` the suite inherited (the user's own store, when the command does not set that variable): with a fresh store the launched app's environment gets `SPATIAL_IDE_AUDIT_LOG` set to `spatial-ide\audit\publish.jsonl` under that folder, unless the command set `SPATIAL_IDE_AUDIT_LOG` to a non-empty value (that value is kept; an empty one is replaced) or the inherited `LOCALAPPDATA` is not a non-empty absolute path (then it is not set, and the app, whose only `LOCALAPPDATA` is then the fresh store, writes the log there, where without this piece it would refuse the publish); a kept folder or the own store changes nothing here."

Clause check:
- "where it is without this piece, under the LOCALAPPDATA the suite inherited": lib.mjs:66-67 against log.rs:344 and :358-365 with app_dirs.rs:83.
- "the user's own store, when the command does not set that variable": Windows sets `LOCALAPPDATA` per user.
- "set to … under that folder": lib.mjs:67, and the test `a_fresh_store_keeps_the_own_audit_log`.
- "a non-empty value (kept; empty replaced)": the `!env.SPATIAL_IDE_AUDIT_LOG` guard at lib.mjs:67, the test `a_set_audit_log_is_kept`, and probe case `audit_empty`.
- "not a non-empty absolute path → not set … writes the log there … would refuse": probe cases `unset`, `empty` and `relative`; log.rs:358-364; publish.rs:841-847.
- "a kept folder or the own store changes nothing": probe cases `kept_spatial` and `word` (`hasAudit:false`, `LOCALAPPDATA` as the command set it).
- Named for the source comment and not blocking: a rooted path with no drive (`\foo`) is absolute to Node but not to Rust, so the variable is set and the kernel refuses, as main does. Reaching it needs a hand-set `LOCALAPPDATA`.

**D2. README.md:216, the publish entry** ("else `spatial-ide\audit\publish.jsonl` under `LOCALAPPDATA`, the user's own store (… says where a launch names it); … since only a fresh launch is known to run with this process's environment."). A fresh launch runs with `launchEnv`'s copy, not with this process's environment. `LOCALAPPDATA` is the user's own store only when the command leaves it alone.

Replace from "else" to "environment." with:

"else `spatial-ide\audit\publish.jsonl` under `LOCALAPPDATA` (the user's own store unless the command sets that variable), the file a fresh launch names to the app ("The store of a launched app"); `main()` refuses to proceed if `attachOrLaunch` attached to an already-running instance rather than launching fresh, since only a fresh launch is known to resolve its audit log from this process's environment."

Clause check:
- "else … under LOCALAPPDATA": publish.mjs:183 and :191.
- "the file a fresh launch names to the app": `launchEnv()` is called with `process.env` and joins the same folder with the same parts (lib.mjs:67). A set variable is read first by publish.mjs:183 and kept by lib.mjs:67, so both sides agree.
- "only a fresh launch is known to resolve its audit log from this process's environment": a fresh launch either keeps `process.env`'s variable or derives it from `process.env.LOCALAPPDATA`; a kept launch or an own-store launch passes `process.env.LOCALAPPDATA`; an attached app's environment is unknown.

**D3. lib.mjs comments.**
- lib.mjs:67's trailing comment ("// the audit log stays the own file, as on main") is false in the unusable-`LOCALAPPDATA` case. Replace it with:
  "// the audit log stays the file main's app resolves (kernel resolve_log_path); not set when `own` is not a non-empty absolute path, where main's app refuses a publish and this one logs it under the fresh store (README, "The store of a launched app")"
  Clause check: as for D1.
- lib.mjs:58's "`env` with LOCALAPPDATA the chosen folder" becomes "`env` with LOCALAPPDATA the chosen folder and, for a fresh store, SPATIAL_IDE_AUDIT_LOG the file main's app would use (below)". Clause check: lib.mjs:65 and :67.
- lib.mjs:275's "with `LOCALAPPDATA` set to the chosen store when there is one" becomes "with `LOCALAPPDATA` set to the chosen store when there is one, and `SPATIAL_IDE_AUDIT_LOG` as `launchEnv` sets it". Clause check: lib.mjs:308 uses `launchEnv()`, whose line :67 applies to the measure launch as well.

### Suggestions (not findings)
- **Test the unusable-`LOCALAPPDATA` branch:** for example, `launchEnv({}, { tmp: base })` gives no `SPATIAL_IDE_AUDIT_LOG`. Today no test fails if the `own && isAbsolute(own)` guard is dropped. Without the guard, `join(undefined, …)` would throw at launch.
- **Optional tightening, with a re-gate:** in the unusable-`LOCALAPPDATA` case, either make no fresh store or pass a value the kernel refuses, so that the harness's app refuses a publish as main's does. Ordinary use does not reach the case, so it does not block.
- **attachSecondApp** (lib.mjs:368): if a future caller launches app B after a fresh store, B logs its audits in the scratch store. It could reuse the same audit-variable rule.

## Logs
- D:/wt-data/scratchstore/gate3/green.log: the test at the head, 7/7 pass.
- D:/wt-data/scratchstore/gate3/mutation.log: under my mutation, `a_set_audit_log_is_kept` red.
- D:/wt-data/scratchstore/gate3/probe.mjs and probe.log: `launchEnv` edge cases, no app launched.
- The worker's logs, read: D:/wt-data/scratchstore/fix2/red.log, green.log, mutation.log, verify.log (`test:scratch-store` 7 pass inside `npm run verify`).
- The worktree D:/wt/scratchstore is clean at dbe28c41ccd5a16f07190eaadcad7402385d621a.

REPORT PATH: state/consults/gates/2026-11-30-e2e-suites-scratch-store-correction-2-gate-at-dbe28c41-reviewer.md
