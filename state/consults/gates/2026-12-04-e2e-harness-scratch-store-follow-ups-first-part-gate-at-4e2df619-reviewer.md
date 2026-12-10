# e2e-harness-scratch-store-follow-ups, its first part: the reviewer's gate at 4e2df619 (the five-line form's only gate), the reviewer's report

*The reviewer's final message, filed by the custodian byte for byte with the two-space indent the harness adds removed (23652 bytes, sha256 f5436efa5410233aed482c0b51690eeffa4ae561e3e9cfcd716b38bea764e172). It was dispatched as logged at 2026-12-04T11:17:41Z and its message was received before 2026-12-04T11:30:01Z (date -u, the hold note). By the facts script, its records from 2026-12-04T11:17:37.149Z to 2026-12-04T11:28:22.913Z, 114 on claude-opus-5-5; its calls: Bash 114, Read 24, SubagentHandback 1; 57 calls began in the main checkout's folder as the tool's working folder, none naming a path there. Nothing is changed.*

---

VERDICT: PASS WITH NOTES — cut/e2e-harness-scratch-store-follow-ups-first-part @ 4e2df619454be36743c9ac24f56c88f7c75fd7c5. No Correctness or Evidence finding. Four Documentation findings, all words only, all to be fixed before the merge (D1 to D4).

Preconditions: HEAD was 4e2df619454be36743c9ac24f56c88f7c75fd7c5 and the porcelain was empty, at the start and after every restore. All six ref files matched the brief's sha256 values. The earlier gate file hashed to e145b090…08f2; the brief gave it no hash.

## Check 1: the form's facts, read at 7afe20a0
The form says it was drafted from 973b5b00. `git diff --stat 973b5b00 7afe20a0 -- frontends/shell engine kernel` is empty, so the code it read is the same.
- **F1: confirmed.** In `launchEnv` (lib.mjs): `kind === "fresh" && !env.SPATIAL_IDE_AUDIT_LOG && own && isAbsolute(own)`. `isAbsolute` and `join` are the platform-native `node:path` functions, and an empty override counts as none.
- **F2: confirmed.** In `resolveAuditLogPath`, `if (env.SPATIAL_IDE_AUDIT_LOG) return …` returns a relative value unchanged. `usable` tests that a value is non-empty and passes `p.isAbsolute`. The doc comment names the cases left to this node.
- **F3: confirmed, with one precision.** `resolve_log_path` (kernel/src/permission/audit/log.rs) uses `std::env::var`, so a present value that is empty or relative is refused as `Unwritable { path: v, … }`. A present value that is not valid Unicode gives `Err` and falls through to `data_dir()`, so "whenever it is present" holds for Unicode values only. No data directory gives `Unwritable { path: "(unresolved)", … }`. The two texts differ.
- **F4: confirmed.** In `execute_with_progress` (frontends/shell/src-tauri/src/publish.rs), `resolve_destination` runs, then `facts` and `consume_grant` are built, then `AuditLog::open_for`. On `Err` it calls `consume_grant()` and returns `ExecuteOutcome::Refused { message: e.to_string() }`. `open_for` calls `resolve_log_path()?` before `create_dir_all` or any open, so nothing is written.
- **F5: confirmed.** `attachSecondApp` built `{ ...process.env, ...(launchedStore ? { LOCALAPPDATA: launchedStore } : {}), WEBVIEW2_USER_DATA_FOLDER }` and did not carry A's override.
- **F6: confirmed.** `auditRecords` read `process.env.SPATIAL_IDE_AUDIT_LOG ?? join(process.env.LOCALAPPDATA ?? "", …)`. `??` takes any defined value, the empty string included.
- **F7: confirmed.** The module comment and table in engine/src/app_dirs.rs say "`LOCALAPPDATA` is ignored off Windows". At 7afe20a0, `launchEnv` set an override off Windows only when `LOCALAPPDATA` was set and posix-absolute, and that file is one the app does not use.
- **F8: confirmed** from line 912 at 7afe20a0 (2782 bytes, sha256 918018d4…7eb56).
- **F9: confirmed.** `the_audit_log_override_comes_first_unchanged_and_empty_is_not_taken` asserted that `rel/x.jsonl` is returned unchanged.
- **F11: confirmed by grep at 7afe20a0.** I followed every direct `set_var` / `.env(AUDIT_LOG_ENV…)` site in publish.rs's tests, publish-bundle.rs's tests, log.rs's concurrency test, no_generation_in_persisted_artifacts.rs, permission_boundary.rs and verify_bundle.rs. Each is a `temp_dir()`- or `workspace()`-based path. I did not follow the callers of the helper parameters in import_layout_publish_determinism.rs, scale_pass.rs, scale_pass_a6.rs, publish_identity_tier.rs, redaction_hostname_off_windows.rs and publish_cli.rs's `audit_log_for`. The refusal text "must be an absolute path" appears only in `resolve_log_path`, and no test asserts it.

## Check 2: scope and size
- The changed paths are README.md, lib.mjs, scratchStore.test.mjs and selection.mjs. That is the form's §4 Scope.
- numstat: README 1/1, lib 42/11, test 74/5, selection 7/1. That is **142 changed lines**, matching ADV-2026-12-04-23 item 4, against a limit of 150.
- No `.rs` file and no package.json changed. pan-anchor.mjs, console.mjs, second-open.mjs and publish.mjs are unchanged.
- The printed line in `launchEnv` (`e2e: the launched app's store is ${dir} (${kind})`, which prints "undefined (own)") is diff context, unchanged. `attachNote`'s attach line is unchanged.
- Both commits carry a sign-off trailer that the workers' message files (a-19-msg.txt, b-03-msg.txt) do not hold, so it was added at commit time. This is an observation, not a finding.

## Check 3: the README line, by script (g-02)
- Head and 7afe20a0 both have 915 split lines.
- Head line 912 is byte-equal to readme-line-912-adv-23.txt: 4193 bytes, sha256 79e471bc…0f0, no CR, no final LF.
- No other line differs.
- The New starts with the Old's text before "with a fresh store the launched app's environment gets" and ends with the Old's text after "`publish` and `selection` read it as before.".

Each clause of the replaced span, checked against the code at the head:
- "on Windows … as follows": true. `launchEnv` sets the variable only under `platform === "win32"`.
- The definition of an absolute path: true. It matches `isAbsoluteFor`'s two patterns, and the three exclusions are true.
- A non-empty inherited override is passed through on each store: true (g-06, all three stores).
- An empty one is replaced on each store by `…-SPATIAL_IDE_AUDIT_LOG-empty`: true.
- No override inherited and a fresh store: the file under an absolute `LOCALAPPDATA`, otherwise `…-LOCALAPPDATA-not-usable`, unset included: true.
- With none inherited, a kept or own store changes nothing: true, no override is set.
- The kernel refuses a relative override, so the app refuses on either name: true from the code (`resolve_log_path` and `execute_with_progress`), and labelled as not observed.
- Other platforms: no override is set, the inherited one is carried, and the fresh folder is not the app's store: true (app_dirs.rs).
- `resolveAuditLogPath`'s two throws, and `selection` reporting the message: true.
- The second app, and the attach case: true, for this process's last launch (check 7).
- One untrue clause, in the advisor's kept lead-in: "…stays where it is without this piece, under the `LOCALAPPDATA` the suite inherited…". It is untrue off Windows, where the log is under the HOME-based data directory, and for a bare `\\server` (check 4). Neither case is reachable in ordinary use. See D3.

## Check 4: the helper (c), row by row
Rust side: verified from the documented rule, not run. Source is the local rustdoc for rustc 1.97.1 under <profile>/.rustup/toolchains/stable-x86_64-pc-windows-msvc/share/doc/rust/html/std/path/, tags stripped by g-04 and g-12. Verbatim:
- "On Windows, a path is absolute if it has a prefix and starts with the\nroot: c:\windows is absolute, while c:temp and \temp are not."
- "has a prefix followed by a separator, e.g., c:\windows but not c:windows\nhas any non-disk prefix, e.g., \\server\share"
- "UNC prefixes consist of the server’s hostname and a share name."
- From `is_separator`: "'/' works for both Unix and Windows".

Node side: run (g-06 and the tests). Row by row, `isAbsoluteFor('win32', …)` against Rust's documented rule:

| Value | Helper | Rust (documented) | Agree |
|---|---|---|---|
| `C:\l` | true | absolute | yes |
| `C:/x` | true | absolute (`/` is a separator) | yes |
| `\l` | false | not absolute | yes |
| `/l` | false | not absolute | yes |
| `C:l` | false | not absolute | yes |
| `\\srv\share\l` | true | absolute (UNC, a non-disk prefix) | yes |
| `\\?\C:\l` | true | absolute (VerbatimDisk) | yes |
| empty | false | not absolute (no prefix) | yes |

All eight agree.

Outside the rows (not claimed, but named): the helper takes `\\server`, `\\server\` and `\\?x` as absolute. By the documented rule a UNC prefix needs a share, so Rust takes none of them. I cannot say from the docs how Rust treats `//server/share`; the helper says false.

Other checks:
- Off win32: `typeof value === "string" && value !== "" && posix.isAbsolute(value)`. Yes.
- It is the one place that decides absolute. lib.mjs no longer imports `isAbsolute`, and `usable` and `launchEnv` both call `isAbsoluteFor`.
- No comment or README text says a suite runs off Windows.
- Two texts claim more than the table holds: `launchEnv`'s doc comment, "the file main's app would use … when `isAbsoluteFor` takes that as absolute" (D2), and the README lead-in (D3). The commit subject's "takes absolute as Rust does" is unqualified (D4).

## Check 5: resolveAuditLogPath (g-06)
- An absolute override is returned unchanged (`C:\a.jsonl`, `\\srv\s\a`, `/o` on linux).
- A present override that is not absolute (`rel`, the empty string, `\a`) throws "…SPATIAL_IDE_AUDIT_LOG is set to …, which is not an absolute path on <platform>".
- With no override, the table is unchanged apart from `usable` now calling the helper.
- It still throws, naming the variables it read, when none is absolute (`{}`, `\L`, darwin `h`, linux `{}`).

## Check 6: launchEnv, case by case (g-06, win32 unless named)
- **Empty override inherited, on own, kept and fresh:** the child gets `spatial-e2e-inherited-SPATIAL_IDE_AUDIT_LOG-empty`. At a publish the kernel returns Unwritable with that path, and execute consumes the grant and returns Refused.
- **Non-empty override on each store:** passed through. If absolute, the app writes there. If relative (`rel.jsonl`), the app refuses.
- **None inherited, fresh store, usable `LOCALAPPDATA`** (`C:\…`, `C:/…`, UNC, long-path): the child gets `win32.join(LOCALAPPDATA, "spatial-ide","audit","publish.jsonl")` and the app writes there, the same file as `resolveAuditLogPath(process.env)`.
- **None inherited, fresh store, unusable `LOCALAPPDATA`** (empty, `rel`, `\x`, `/x`, `C:x`, unset): the child gets `spatial-e2e-inherited-LOCALAPPDATA-not-usable` and the app refuses.
- **None inherited, kept store:** no override. The app resolves under the kept folder, which is the inherited `LOCALAPPDATA`.
- **None inherited, own store:** no override, and the user's store as before. With no `LOCALAPPDATA` at all, `data_dir` finds none and the app refuses with "(unresolved)".
- **Off win32 (darwin, linux):** no override is set, and an inherited `""` or `/o` is carried as it is.
- The two `launchEnv()` calls and the store line are unchanged; a test asserts the count of 2.
- **The custodian's reading of ADV-2026-12-04-22 items 2 and 4:** I read it the same way. Item 4 sets "the override, in both branches" on Windows alone. ADV-2026-12-04-21 item 2(c) opens "On Windows". Item 2 says "on each kind of store", not "on each platform".
- **The ground for the reading** (g-03, Node v24.18.1, win32). Output, verbatim: `child status 0 stdout {"present":true,"value":"","inKeys":true} stderr ""`, with a control of `"x"` also present.
  - On this machine an empty variable does reach the child. So the form §2 ground, "may not reach the child", is not borne out here.
  - Without the branch, the app here would get `""` and the kernel would refuse it as relative.
  - With the branch the outcome is the same refusal, but the text names the cause (ADV-2026-12-04-22 item 2's naming purpose), and the result no longer depends on how spawn treats empty values.
  - No code comment or README text says that the empty value does not reach the child.
  - I make no claim for other platforms.

## Check 7: (b), the second app
- `secondAppEnv` with a record sets A's store (when it is defined) and A's override exactly, deleting it when A had none (g-06, tests). With `launched` null it gives exactly what 7afe20a0 gave, since `launchedStore` was then null too.
- An own store with an empty `LOCALAPPDATA` is the same as before in value.
- In `attachOrLaunch` and `attachOrLaunchExe`, the attach branch returns before `launchEnv()`, so `launched` is untouched.
- Carry-over: `launched` is module-level and never reset. If a process launches and later attaches, B gets the earlier launch's store and override, not the attached app's.
  - The only caller, `second-open.mjs`, calls `attachOrLaunch` once and then `attachSecondApp`, so this does not arise.
  - 7afe20a0's `launchedStore` had the same carry-over.
  - It does not matter today.

## Check 8: (d), selection
- `auditRecords` uses `resolveAuditLogPath()`. On a throw it returns `e.message` where it returned "no audit log at …" before.
- Nothing else in selection.mjs changed apart from the import. `join` is still used elsewhere, and `node --check` passes.

## Check 9: the tests
- They cover every item of form §3: the helper rows; each row through the resolver as data folder and as override, and through a fresh launch; (a); the empty override on three stores and off win32; off Windows; (b) with and without an override and with null; and F9's test.
- Each test is named for its rule and tests what its name says.
- The new tests pass the environment and platform explicitly, launch nothing, and write only under the file's `mkdtemp` folder.
- F9's test is now `the_audit_log_override_comes_first_when_absolute_and_is_refused_otherwise`. It refuses `rel/x.jsonl` and the empty string and returns `C:\o.jsonl` and `/o.jsonl` unchanged.
- Run at the head: **23 tests, 23 pass, 0 fail** (g-07).
- Gaps, not required by the form:
  - No row tests a drive followed by `/`, although the README states it.
  - The pass-through is tested only on a fresh store; I checked own and kept in g-06.

## Check 10: the mutations, re-observed
Each copy hashed 401b2409…c633 before the mutation. After each restore, lib.mjs hashed 401b2409…c633, equal to `git show HEAD:` (also a-16), and the porcelain was empty.
- **(a)** `else if (fresh) child.SPATIAL_IDE_AUDIT_LOG = AUDIT_NOT_USABLE;` replaced by an empty block: 21 pass, 2 fail.
  - `each_row_goes_through_…` failed at row `\l`: actual undefined, expected not-usable.
  - `a_fresh_store_on_win32_…` failed the same way.
- **(b)** `else b.SPATIAL_IDE_AUDIT_LOG = launched.audit;` emptied: 22 pass, 1 fail.
  - `the_second_app_carries_…` failed deep-equal: actual `C:\mine.jsonl`, expected `C:\a.jsonl`.
- **(c)** `/^[\\/]/.test(value) ||` prepended in the win32 branch: 20 pass, 3 fail.
  - `the_win32_helper_…` failed at row `\l`: true against false.
  - `each_row_…` failed with "Missing expected exception".
  - `a_fresh_store_…` failed: actual `\x\spatial-ide\audit\publish.jsonl`, expected not-usable.
- The same tests fell, in the same way, as in the worker's a-18-mut-a/b/c logs.

## Check 11: the workers' runs
- a-08-verify.log has the green vitest summary mid-log ("Test Files 127 passed (127)", "Tests 1613 passed (1613)"). It ends with the scratch-store step at 23/23 pass, 0 fail, then "exit 0".
  - It was run at a7c254de, before the README commit.
  - No verify step reads e2e/README.md. `citationIntegrity.test.mjs` scans e2e/residency*.mjs and similar files.
- a-15-cites.log and b-02-cites.log both end "verify:cites PASS … 4485 file(s)". They are byte-identical (cmp 0). That is consistent with a deterministic tool, but it cannot tell a second run from a copy.
- a-14-facts.mjs, run once: `this-machine-unchanged: true`, rc 0. On this machine, with no override, a fresh-store launch gives the same audit file as before.

## Check 12: posture
Posture (a): changes nothing. Only harness test code and one README line changed, no app code. docs/09's posture (local-first, attributable logged actions, approval-gated class-3 effects) is untouched. The harness's app now refuses in the unusable cases instead of logging to a scratch store.
Posture (b): changes nothing. No data-plane, token, origin or ticket code is touched (ADR-019, ADR-020).
Posture (c): changes nothing. No Rust command and no file under frontends/shell/src-tauri/capabilities/ changed; default.json still lists core, opener and dialog defaults.

## Findings

### Correctness
None.

### Evidence
None.

### Architecture
None.

### Documentation (each to be fixed before the merge, words only, no re-gate under the wording-blocks rule except where marked)

**D1. lib.mjs, the doc comment of `isAbsoluteFor`.** This is the worker's wording, not the human's.
- The comment writes two backslashes (U+005C twice) where it means one, in "followed by `\\` or `/`" and "(`\\x`, `/x`)". `\\x` is a form the helper takes as absolute, so the comment contradicts the code.
- It is Documentation, not Correctness: the comment's own rule and the README are right, and the defect is a string-literal escape in a comment.
- Old (stands once; contains two double backslashes): `a drive letter and colon followed by `\\` or `/`, or two backslashes followed by a character that is not a separator (a UNC path, the long-path prefix); not an empty value, not a root without a drive (`\\x`, `/x`), not a drive without a root (`C:x`).`
- New (single backslashes): `a drive letter and colon followed by `\` or `/`, or two backslashes followed by a character that is not a separator (a UNC path, the long-path prefix included); not an empty value, not a root without a drive (`\x`, `/x`), not a drive without a root (`C:x`).`
- Clause check:
  - The first pattern is `^[A-Za-z]:[\\/]`.
  - The second is `^\\\\[^\\/]`.
  - Empty returns false on the first line.
  - `\x` and `/x` match neither pattern.
  - `C:x` fails the first pattern.

**D2. lib.mjs, the doc comment of `launchEnv`.** This is the worker's wording.
- It claims Rust equality beyond the table, which the form's "May not claim" forbids: for `\\server`, the app at main refuses.
- The case is reachable only with a bare `\\server` as `LOCALAPPDATA`, which is not ordinary use, so it does not block.
- Old: `on a fresh store with none inherited, it is the file main's app would use under the inherited LOCALAPPDATA when `isAbsoluteFor` takes that as absolute, else`
- New: `on a fresh store with none inherited, it is spatial-ide/audit/publish.jsonl under the inherited LOCALAPPDATA when `isAbsoluteFor` takes that as absolute (the file main's app would use, for each form of path scratchStore.test.mjs tests), else`
- Clause check:
  - The code is `win32.join(env.LOCALAPPDATA, "spatial-ide","audit","publish.jsonl")` under `fresh && isAbsoluteFor(...)`.
  - main's `data_dir` joins the same path for the tested absolute forms (check 4).

**D3. README line 912, the lead-in kept from the Old.** This is the advisor's wording (ADV-2026-12-04-23), not the human's. By ADV-2026-12-04-23 item 3 it goes to the advisor.
- The clause is untrue off Windows (the log is under HOME's data directory) and for a bare `\\server`. Neither is ordinary use: no suite runs off Windows, and Windows sets `LOCALAPPDATA` to a drive path.
- The advisor may take these words, or accept the sentence as it stands with this gap recorded.
- Old (stands once): `The publish audit log stays where it is without this piece, under the `LOCALAPPDATA` the suite inherited (the user's own store, when the command does not set that variable): on Windows the launched app's environment gets `SPATIAL_IDE_AUDIT_LOG` as follows.`
- New: `On Windows the publish audit log stays where it is without this piece, under the `LOCALAPPDATA` the suite inherited (the user's own store, when the command does not set that variable), for each form of path `scratchStore.test.mjs` tests: the launched app's environment gets `SPATIAL_IDE_AUDIT_LOG` as follows.`
- Clause check:
  - The override branches sit under `platform === "win32"`.
  - Off Windows, app_dirs.rs does not read `LOCALAPPDATA`.
  - For the tested forms the helper and Rust agree (check 4), so the file is the one main's app resolves, or both refuse.

**D4. The PR text.**
- Commit a7c254de's subject says "one helper takes absolute as Rust does", without qualification. The commit stays, since there is no rewrite.
- The PR title and body must not repeat it bare. Write "one helper takes absolute as Rust does for the rows of the tests' table".

### Suggestions (not findings)
- Add `["C:/l", true]` to `ROWS` in scratchStore.test.mjs. A mutation of `[\\/]` to `[\\]` would survive today.
- Test the non-empty pass-through on the own and kept stores.
- `launched` carry-over (check 7): if a suite ever attaches after a launch in one process, clear it in the attach branches. Not needed now.

## Files read
- D:/wt-data/fu1/ref/: the form, ADV-2026-12-04-21, -22 and -23, readme-line-912-adv-23.txt, and the earlier gate's Check 5.
- `git diff 7afe20a0 HEAD`, whole.
- At the head:
  - lib.mjs: the top through `attachNote`, `attachOrLaunch`, `attachOrLaunchExe` and `attachSecondApp`.
  - scratchStore.test.mjs, whole.
  - selection.mjs: imports and `auditRecords`.
  - publish.mjs: the `resolveAuditLogPath` call sites, by grep.
  - README.md line 912.
  - citationIntegrity.test.mjs: its header, by grep.
  - package.json scripts.
  - docs/09, whole.
  - ADR-019's Decision and ADR-020's Decision (proposed).
  - capabilities/default.json.
- At 7afe20a0: lib.mjs's launch and resolver code, selection.mjs's audit line, README line 912, engine/src/app_dirs.rs (module comment and `absolute_value`), kernel/src/permission/audit/log.rs (`open_for`, `resolve_log_path`, `data_dir`), kernel/src/permission/error.rs (`Unwritable` and its Display), and publish.rs's `execute_with_progress` through the audit open, plus test-helper excerpts by grep.
- Workers' files: a-08-verify.log, a-08-hold.txt, a-13-mut.mjs, a-14-facts.mjs, a-16-final-sha.txt, a-18-mut-a/b/c.log, a-19-msg.txt, b-01-apply.mjs, b-03-msg.txt, and the tails of a-15-cites.log and b-02-cites.log.
- Rustdoc HTML for Path, Prefix and is_separator under <profile>/.rustup/….

## Commands run (each begun `cd D:/wt/fu1 &&` or `cd D:/wt/fu1/frontends/shell &&`)
1. rev-parse HEAD, status --porcelain, mkdir -p the gate tmp, ls the worker and ref folders: 0.
2. sha256sum of the ref files: 0.
3. grep for headings in the earlier gate: 0.
4. git log, diff --numstat, merge-base: 0.
5. git diff of the three code files: 0.
6. grep map of lib.mjs: 0.
7. git show at 7afe20a0 of lib.mjs and selection.mjs: 0.
8. git show and grep/sed of log.rs: 0, 0.
9. app_dirs.rs and error.rs: 0.
10. publish.rs grep and sed: 0, 0.
11. git grep of the Rust override sites, plus traces: 0, 0, 0.
12. git show of the README to g-01; node g-02 (the README comparison): 0.
13. sed of base line 912: 0.
14. diff --name-only and --stat: 0. git grep "undefined (own)": 1 (no literal match, as expected).
15. node g-03 (empty-env probe): 0.
16. git grep of callers: 0.
17. sed of selection.mjs: 0.
18. grep; node --check lib.mjs: 0; node --check selection.mjs: 0.
19. ls rustup and the rustdoc: 0.
20. rustc --version and grep: 0.
21. node g-04 (rustdoc extract): 0.
22. node g-05: 1. A SyntaxError, because the heredoc collapsed the backslashes; replaced by g-06.
23. node g-06 (the case table): 0.
24. node --test at the head, to g-07: 0 (23/23).
25. Mutation (a): cp to g-08a 0; node one-liner 0; test to g-09: 1 (21/2); cp back 0, sha OK, porcelain empty.
26. Mutation (b): cp to g-08b 0; one-liner 0; test to g-10: 1 (22/1); cp back 0, sha OK, porcelain empty.
27. Mutation (c): cp to g-08c 0; one-liner 0; test to g-11: 1 (20/3); cp back 0, sha OK, porcelain empty, HEAD unchanged.
28. tail and grep of a-08; package.json grep; citationIntegrity grep: 0.
29. tail of both cites logs; cmp: 0; cat of b-01: 0.
30. cat of a-14; node a-14-facts.mjs: 0 (`this-machine-unchanged: true`); porcelain empty.
31. wc of docs/09; ADR greps: 0.
32. node g-12 (is_separator doc): 0.
33. node g-13 (each Old stands once: 1, 1, 1): 0.
34. git diff --stat 973b5b00..7afe20a0 over the code dirs: 0 (empty).
35. git log of the commit messages: 0.

Scripts and logs are in D:/wt-data/fu1-gate (g-01 to g-13, tmp/).

REPORT PATH: state/consults/gates/2026-12-04-e2e-harness-scratch-store-follow-ups-first-part-gate-at-4e2df619-reviewer.md
