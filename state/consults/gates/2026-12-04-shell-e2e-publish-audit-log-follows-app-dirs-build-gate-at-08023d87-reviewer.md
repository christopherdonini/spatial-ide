# shell-e2e-publish-audit-log-follows-app-dirs: the reviewer's build gate at 08023d87 (the five-line form's only gate), the reviewer's report

*The reviewer's final message, filed by the custodian byte for byte with the two-space indent the harness adds removed (18465 bytes, sha256 69a7dc8b9934f9595e877b7cb41b2b701a3c00f058ecec5cf34578f461a07976). It was dispatched as logged at 2026-12-04T08:57:46Z and its message was received before 2026-12-04T09:05:06Z (date -u, the hold note). By the facts script, its records from 2026-12-04T08:57:39.496Z to 2026-12-04T09:03:58.268Z, 71 on claude-opus-5-5; its calls: Bash 64, Read 22, SubagentHandback 1; 32 calls began in the main checkout's folder as the tool's working folder, none naming a path there. Nothing is changed.*

---

VERDICT: PASS WITH NOTES — cut/shell-e2e-publish-audit-log-follows-app-dirs @ 08023d8701cbf0c86f84a11c8e29d318e3aa6410. No Correctness or Evidence finding. There are three Documentation findings, all must-fix before the merge and all words only.

Pre-check: HEAD is 08023d8701cbf0c86f84a11c8e29d318e3aa6410 and the porcelain was empty at the start and again after the restore. The form copy is 8234 bytes, sha256 4efa787cefbd281cfe5200bafbfd4c89790c946ae90fc963db72f3f04e7bd005, which matches the brief.

## Check 1: the form's facts at f1196200

- **F1: corrected, on two points.**
  - The rule's points are right. The override is used when truthy. On win32 the function joins LOCALAPPDATA with no absolute check. Off Windows it takes XDG_DATA_HOME, else HOME/.local/share, and macOS has no row of its own. Otherwise it throws.
  - (i) The win32 error fires when LOCALAPPDATA is unset **or empty**: the base code tests the variable as falsy.
  - (ii) There are **three** call sites, not two. Two are in `stepApproved` and `stepRefused`, which read the records back. The third is in `main()`, which logs the audit log for the run inside main's `try`. ADV-2026-11-15-13 also counted three. At the head all three call the function with no arguments. If the function throws at the `main()` site, main's catch reports a "harness failure" and exits 1, so the failure is loud.
- **F2: confirmed.** In `engine/src/app_dirs.rs`, `data_dir_for` gives: Windows LOCALAPPDATA; macOS HOME joined with "Library/Application Support"; OtherUnix XDG_DATA_HOME, else HOME joined with ".local/share"; Other None. `absolute_value` drops empty values and keeps a value only when `PathBuf::is_absolute` holds. No row reads another platform's variable.
- **F3: confirmed, with one addition.** `resolve_log_path` takes `std::env::var(SPATIAL_IDE_AUDIT_LOG)` first and refuses it unless it is absolute. It then joins spatial-ide/audit/publish.jsonl onto `data_dir()` (which is `user_data_dir()`, which is `data_dir_for(CURRENT, var_os)`), and refuses when that is None.
  - The addition: an override that is set but empty reaches the `Ok("")` branch. `PathBuf::from("")` is not absolute, so the kernel refuses it rather than falling through to the table.
  - `AuditLog::open_for` refuses before the operator is prompted.
- **F4: confirmed for ordinary values.** `launchEnv` is byte-identical between base and head. It arrived in PR 374, merge 9295f1be (commit dbe28c41). My probe g-06 checked the four cases:
  - set override: the suite and the child both carry D:\o\a.jsonl;
  - own store: both resolve LOCALAPPDATA\spatial-ide\audit\publish.jsonl, and the child has no override;
  - fresh store: the child's LOCALAPPDATA is the new folder, and its override equals the function's answer;
  - kept store: both resolve under the spatial- folder, and the child has no override.
- **F5: confirmed.** With LOCALAPPDATA "" or "rel", the function throws, while the child gets the fresh store and no override.
- **F6: confirmed in part.**
  - Confirmed: `verify` ends in `npm run test:scratch-store`, which is `node e2e/scratchStore.test.mjs`. Before this diff the test file already imported `launchEnv` and other names from lib.mjs, and it already tested the audit-log line (`a_fresh_store_keeps_the_own_audit_log`, `a_set_audit_log_is_kept`).
  - Cannot say: the counts of open heads ("no open head changes…", "ten open heads change package.json"). I ran no gh command.
- **publish.mjs ends with `await main();`**, at both base and head. Importing it would start the suite, so moving the function into lib.mjs was needed.

## Check 2: scope

- The diff changes three files: lib.mjs (+21/−1), publish.mjs (+2/−25) and scratchStore.test.mjs (+36/−1). All three are in §4 Scope.
- That is 86 changed lines across 3 files under §21c, which is within 150 lines and 8 files.
- package.json is unchanged (`git diff --quiet` rc 0). Nothing outside frontends/shell/e2e changed (rc 0 over src-tauri, docs, protocol, kernel and engine).
- The publish.mjs top-comment edit only re-points the comment at lib.mjs, which is inside §2.
- No retry, sleep, timeout or skip was added.

## Check 3: the rule, row by row, against the Rust

- **win32:** only LOCALAPPDATA is read; empty or `path.win32`-relative values are dropped. HOME and XDG_DATA_HOME are never read (the `read` list and the code agree).
- **darwin:** only HOME is read, joined with "Library", "Application Support"; XDG_DATA_HOME is not read.
- **Any other platform:** XDG_DATA_HOME, else HOME joined with ".local", "share"; LOCALAPPDATA is not read. Every Node platform other than win32 and darwin is Unix, so the Rust "Other → None" row has no Node counterpart. That gap is harmless.
- **Override:** it is checked first and returned unchanged when non-empty; an empty one falls through.
- **Join:** the function joins dir with spatial-ide/audit/publish.jsonl using `path.win32` or `path.posix`, so it names the same file as Rust's `PathBuf::join`. The strings can differ in form, because Node normalises separators and ".." (probe: "C:/a/../b/" gives C:\b\spatial-ide\audit\publish.jsonl).
- **No row resolves:** the function throws `resolveAuditLogPath: no absolute value for <vars> on <platform>, and SPATIAL_IDE_AUDIT_LOG is unset or empty`. The message names the platform and the variables, and there is no fallback path.
- **Doc comment:** it names `engine/src/app_dirs.rs`, names F5's case with the node `e2e-harness-scratch-store-follow-ups`, and claims no run off Windows ("testable on Windows" only).
- **One gap:** the doc comment does not say that `path.win32`'s "absolute" is wider than Rust's (check 5). See D2.

## Check 4: the four Windows launch cases

Traced through `storeForLaunch`, `launchEnv` and `resolve_log_path`, and observed in probe g-06. In all four F4 cases the function's answer in the suite's process is the file the launched app writes. F5 is as the form says.

F5 is **not** the only case where they differ. In each case below the function names a file and the app refuses the publish, so the suite fails loudly (APPROVED' fails) and cannot pass falsely:
- (a) **A relative override.** The form's §2 already names this one.
- (b) **An override that is set but empty, with the own store or a kept store.** `launchEnv` passes "" to the child, and the kernel refuses it as a relative override, while the function falls through to LOCALAPPDATA. On a fresh store `launchEnv` replaces the "" with the absolute file, so the two agree. This is the code's behaviour; I did not observe it in an app run, and it needs an environment that passes an empty variable.
- (c) **A LOCALAPPDATA rooted without a drive** (check 5), in every kind of store.

## Check 5: the absolute-path difference

- **Node, verified by running it (g-06):** `path.win32.isAbsolute` is true for `\x` and `/x`, false for `C:x`, and true for `C:\x`, UNC paths and `\\?\C:\x`.
- **Rust, verified from the documented rule, not executed.** I did not run cargo. Source: the local rustdoc for the installed toolchain (rustc 1.97.1), `share/doc/rust/html/std/path/struct.Path.html`, tags stripped. Verbatim: "On Windows, a path is absolute if it has a prefix and starts with the root: c:\windows is absolute, while c:temp and \temp are not."
- **What the function does** with LOCALAPPDATA `\x`: it returns `\x\spatial-ide\audit\publish.jsonl` (a-14 and g-06).
- **What the app does:**
  - own or kept store: `absolute_value` gives None, `data_dir` gives None, and `resolve_log_path` returns Unwritable, so the publish is refused;
  - fresh store: `launchEnv`'s Node `isAbsolute` sets the override `\x\…`, which the kernel refuses as relative.
- **Bearing:**
  - Not on the run at the port: the rig's inherited LOCALAPPDATA is the system's drive-qualified value on a fresh store, and a mismatch would fail loudly anyway.
  - Not on the merge: the new function is strictly narrower than the old one, which had no check at all, and it follows the form's §2, which chose `path.win32`.
  - On the follow-ups node: yes.
- **Recommendation:** add one item to `e2e-harness-scratch-store-follow-ups`: on win32, take "absolute" as Rust takes it (a drive prefix or UNC, plus a root) in both `resolveAuditLogPath` and `launchEnv`'s guard, and treat an override that is set but empty as the kernel does. Name the case in the doc comment now (D2). Change no code for it here.

## Check 6: the tests

- **Coverage matches §3:**
  - each row resolving (win32, darwin, linux with XDG, linux with HOME only);
  - an empty and a relative value for every variable of every row: win32 "", "rel\dir" and "C:rel"; darwin HOME; linux XDG falling to HOME or to the error; linux HOME;
  - another platform's variable not read (darwin with XDG only, linux with LOCALAPPDATA only, plus win32 with HOME and XDG);
  - the override set (relative, returned unchanged on all three platforms; absolute beating HOME on linux) and empty (not taken).
- Each test is named for its rule and tests what its name says.
- The four new tests pass an explicit environment. They read no process.env, launch nothing and write no file. The file's older tests make temp folders, which predates this diff.
- My run at the head (g-01): 16 tests, 16 pass, 0 fail, rc 0.

## Check 7: the mutation, re-observed

- **Setup:** `cp` of lib.mjs to g-02. Both sha256s were 0ea760d1efc4eee54f910488826eb576d768dbbb42339fa41f1bffddd0d56839.
- **Mutation:** a node one-liner replaced exactly one occurrence of `(env[name] && p.isAbsolute(env[name]) ? env[name] : null)` with `(env[name] ? env[name] : null)`, guarded to exit 2 unless the anchor count is 1. It exited 0. Mutated sha256: 982f8b7b2b5224ab59da954d994afc4a285c3e91e1bdf9a265a52e52bb1c49df.
- **Run (g-03):** rc 1; 16 tests, 15 pass, 1 fail.
  - Failed: `an_empty_or_relative_value_is_not_taken`, with "AssertionError … Missing expected exception." at the win32 relative row (scratchStore.test.mjs line 114, inside `throwsNaming`).
  - Every other test passed: all twelve older tests, `the_audit_log_table_resolves_each_row`, `another_platforms_variable_is_not_read` and `the_audit_log_override_comes_first_unchanged_and_empty_is_not_taken`.
- **Restore:** `cp` back. sha256 was 0ea760d1… again, `hash-object` equals `HEAD:` (f6bcf022…), and the porcelain is empty.
- **Against the worker's log:** identical to a-11-mut.log (same single test, same assertion, same line), and a-06's anchor and replacement are the same as mine.
- **Limit:** the test stops at its first failing assertion, so only the win32 relative row was observed failing. That the darwin and linux relative rows would also fail is reasoned, not observed.

## Check 8: the worker's runs

- a-09-rc.txt holds `rc=0`.
- a-09-verify.log does not *end* in a vitest summary. Its vitest summary is green mid-log ("Test Files  127 passed (127)", "Tests  1613 passed (1613)"). The log ends with the last `verify` step, the scratch-store test, at 16 pass and 0 fail.
- a-12-cites.log ends with `verify:cites PASS` (411 loose references advised).
- a-14-facts.mjs (my one run, g-04, rc 0) prints `default-equals-old-formula: true`. With the real environment and the override removed, the new function equals the old Windows formula. It gives `"\\x" returns "\\x\\spatial-ide\\audit\\publish.jsonl"` (the rooted-without-drive case of check 5) and `"C:x" throws …` (drive-relative is refused).
- **Timing:** the worker's logs a-08 and a-09 were written at 09:51 and 09:53 (+01:00), before the commit at 09:55:43. They carry no commit id. a-10 (lib.mjs) hashes equal to the head's. My g-01 reproduces the scratch-store result at the head; `verify` at the head rests on the PR's CI.

## Check 9: posture

Posture (a): changes nothing. The diff changes only where an e2e test harness reads the audit log. The product's logging, grants and listening sockets in docs/09 are untouched.
Posture (b): changes nothing. No data-plane, admission or ticket code changes (ADR-019, ADR-020), and nothing outside frontends/shell/e2e changed.
Posture (c): changes nothing. No command was added and `frontends/shell/src-tauri/capabilities/default.json` (core:default, opener:default, dialog:default) is unchanged.

## Findings

### Correctness
None.

### Evidence
None.

### Documentation (must-fix before the merge, words only)

**D1. The form's F1 and §3 runs, on the form (custodian record): append to the closing amendment; do not edit in place.**
F1 counts two callers, but `publish.mjs` has three call sites at f1196200: `stepApproved`, `stepRefused` and `main()`'s audit-log line. F1's "an error when it is unset" reads "unset or empty". Proposed closing-amendment words (paraphrase-free, references only):

"F1 corrected: `resolveAuditLogPath` has three call sites in `frontends/shell/e2e/publish.mjs` at f1196200 (`stepApproved`, `stepRefused`, `main()`); its win32 error was for LOCALAPPDATA unset or empty. §3's runs: the worker's runs precede commit 08023d87; the test file's run at the head is the gate's."

**D2. The doc comment of `resolveAuditLogPath` in frontends/shell/e2e/lib.mjs (worker's wording, not the human's).**
It presents F5 as the only case left over. It omits the win32 rooted-without-drive difference and the set-but-empty override, where the function names a file and the app refuses the publish.

Old (occurs once):
```
An empty or relative inherited LOCALAPPDATA on a fresh store is left to the node `e2e-harness-scratch-store-follow-ups`. */
```
New:
```
An empty or relative inherited LOCALAPPDATA on a fresh store is left to the node `e2e-harness-scratch-store-follow-ups`, and so are two cases where this function names a file and the app refuses the publish: a win32 value rooted without a drive (`\x`, `/x`), which `path.win32` takes as absolute and Rust's `Path::is_absolute` does not; and SPATIAL_IDE_AUDIT_LOG set but empty on the own or a kept store, which the kernel's `resolve_log_path` refuses as a relative override. */
```

Clause check:
- "names a file": g-06, cases rooted_fresh, rooted_own, emptyOverride_own and emptyOverride_kept.
- "the app refuses the publish": the own/kept path is `absolute_value` → None → `resolve_log_path` Err. The fresh path is `launchEnv`'s override `\x\…` → the override branch's `is_absolute` check → Err. `open_for` refuses before the prompt.
- "`path.win32` takes as absolute": g-06.
- "Rust's `Path::is_absolute` does not": the rustdoc rule quoted in check 5, read, not executed.
- "set but empty … refuses": the `Ok("")` branch of `resolve_log_path`; `launchEnv` copies "" to the child on own and kept stores (g-06).
- Not observed in an app run: whether Windows delivers an empty variable to the app. That needs a deliberately empty variable in the suite's environment. Name it in the source comment as such if you prefer.

Effect: the comment's line count is unchanged.

**D3. The file-top comment of frontends/shell/e2e/scratchStore.test.mjs (worker's wording, not the human's).**
It describes the file as testing only the store choice; half of it now tests `resolveAuditLogPath`.

Old (occurs once):
```
// Plain Node test of lib.mjs's choice of the launched app's store (E2E-SUITES-RUN-ON-A-SCRATCH-STORE-BY-THEIR-OWN-CODE-PREREGISTRATION.md, Change): 
```
New:
```
// Plain Node test of lib.mjs's choice of the launched app's store (E2E-SUITES-RUN-ON-A-SCRATCH-STORE-BY-THEIR-OWN-CODE-PREREGISTRATION.md, Change) and of `resolveAuditLogPath`'s table (SHELL-E2E-PUBLISH-AUDIT-LOG-FOLLOWS-APP-DIRS-PREREGISTRATION.md, section 3): 
```

### Architecture
None.

### Suggestions (not blocking)
- **S1. `throwsNaming` in scratchStore.test.mjs:** the "HOME" check is weak, because "HOME" is a substring of "XDG_DATA_HOME". Matching `/\bHOME\b/` or ", HOME" would make it bite.
- **S2. `an_empty_or_relative_value_is_not_taken`:** split it per platform, so that a mutation shows each relative row failing rather than only the first.
- **S3. Follow-ups node:** add the item recommended in check 5.

## Files read
- D:/wt-data/auditlog/ref/ — the form and both rulings, whole
- frontends/shell/e2e/lib.mjs, lines 1–100
- frontends/shell/e2e/publish.mjs — lines 1–75, the callers, 575–end, `readAuditRecordsForDestination`, step names
- frontends/shell/e2e/scratchStore.test.mjs, whole
- engine/src/app_dirs.rs — module comment, lines 30–139
- kernel/src/permission/audit/log.rs — `open_for` (lines 110–135), `resolve_log_path` and `data_dir` (lines 320–394)
- frontends/shell/package.json, by grep
- docs/09_Security_and_Privacy.md, whole
- ADR-019, Decision section
- ADR-020, Decision section
- frontends/shell/src-tauri/capabilities/default.json
- the worker's a-06, a-09-rc, a-10 (diffed and hashed), a-11, a-14, a-08 (test lines), a-09-verify (tail and summary grep), a-12 (tail)
- the local rustdoc struct.Path.html, by grep

## Commands run (all with `cd D:/wt/auditlog &&` unless noted)

| Command | rc |
|---|---|
| `git rev-parse HEAD`; `git status --porcelain`; `mkdir -p` | 0 |
| `sha256sum` / `stat` of ref; `ls` of the worker's folder | 0 |
| `git diff` / `--stat` / `--numstat` base..HEAD; `git log` | 0 |
| grep of the Rust functions | 0 |
| `git show` base publish.mjs; `grep`; `od` | 0 |
| `git diff --quiet` package.json; grep scripts; `git log -G`; launchEnv base-vs-head `diff` | 1, expected: a one-line offset only |
| `git log --merges` | 0 |
| `for-each-ref` | 0 |
| `ls` rust-src | 2, absent |
| `ls` toolchain and docs | 0 |
| grep rustdoc (no hit; the tags split the sentence) | 0 |
| `rustc --version` (version only; not cargo) | 0 |
| sed / grep rustdoc | 0 |
| `cat` of the worker's files | 0 |
| sha256 and `diff` of a-10 | 0 |
| grep of a-08, a-09, a-12 | 0 |
| g-01: `node --test` at the head | 0 |
| g-02: `cp` and the mutation one-liner | 0 |
| g-03: `node --test` on the mutated tree | 1 |
| restore `cp`, `hash-object`, porcelain | 0 |
| g-04: a-14-facts.mjs | 0 |
| g-05 probe | 1: SyntaxError, because the shell collapsed the backslashes; nothing ran |
| g-06 probe (backslash-safe) | 0 |
| `git grep` of callers and selection.mjs | 0 |
| sed / grep of log.rs `open_for` and the step names | 0 |
| `git log -1`; `stat` of the worker's logs | 0 |
| grep -cF of the D2/D3 Old strings (1 each) | 0 |
| `node --check` lib.mjs | 0 |
| `node --check` publish.mjs | 0 |
| final porcelain (empty) | 0 |

No refusals.

REPORT PATH: state/consults/gates/2026-12-04-shell-e2e-publish-audit-log-follows-app-dirs-build-gate-at-08023d87-reviewer.md
