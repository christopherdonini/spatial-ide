# lod-tier-test-sweep-keeps-lock-until-folder-removed: the build gate at 264f11c5, the reviewer alone (PR 376)

*Filed by the custodian from the reviewer's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-12-01T10:37:22Z, and its message was received before 2026-12-01T10:56:05Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T10:37:17Z to 2026-12-01T10:55:11Z, 73 on claude-opus-5-5; its calls: Bash 76, SubagentHandback 1; 38 of its calls name the main checkout only as the shell's starting folder. The custodian checked the report's runs against its logs in `D:/wt-data/sweep/gate1`: g-01 and g-05 green with the lines it quotes; g-07 and g-09 red, two tests each, at the lines it names; the helper's sha256 restored and the reader's porcelain empty at 264f11c5. As filed, 12360 bytes, sha256 3a89fac8df96cc221a53e0540415f12c079de3ec025970d0d2b41e5dc726e458. Gate-log row 955.*

---

PASS WITH NOTES AT 264f11c5 (reviewer); POSTURE (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/lod-tier-test-sweep-keeps-lock-until-folder-removed @ 264f11c58d607bb8d0e8cde15c73d8d63bf9fc22. Records read at main fea1d44ee50511b01d40bb6675c2bfdf1bd9ab5e.

Start checks: `git -C D:/wt/read-1201f rev-parse HEAD` printed 264f11c58d607bb8d0e8cde15c73d8d63bf9fc22. `status --porcelain` printed nothing. merge-base with origin/main is f3c7ed02. Before each hold, df showed C: at least 41290 MB and D: at least 39029 MB free, above the floors. No refusals, and no exit codes 96 to 99.

## 1. The commits
`git log --format='%H %P %s' f3c7ed02..264f11c5` printed two commits:
- b756b3f1, parent f3c7ed02. Message begins "test: … a folder the tier sweep cannot remove keeps its lock file (red; …)". `show --stat`: engine/tests/common/mod.rs 2 +- and engine/tests/lod_tier_sweep_keeps_lock.rs +66. `git show b756b3f1 -- engine/tests/common/mod.rs` shows one line changed: `fn take_folder_and_sweep` became `pub fn take_folder_and_sweep`. The doc comment and the body are unchanged.
- 264f11c5, parent b756b3f1. Message begins "fix: … removes a finished run's lock file only once its folder is gone". `show --stat`: engine/tests/common/mod.rs 10 insertions and 4 deletions. That is the doc comment, `use std::io::ErrorKind;`, and the `folder`/`absent` guard.

So the tests (and only the `pub` change) came before the change, and 264f11c5 holds the change.

## 2. Scope
`git diff --numstat f3c7ed02...264f11c5` printed:
- `11 5 engine/tests/common/mod.rs`
- `66 0 engine/tests/lod_tier_sweep_keeps_lock.rs`

Both files are allowed by the Scope line. The total by §21c is 11+5+66 = 82, which is within 90.

The block-on-sight items:
- No file under engine/src or kernel/src, no Cargo.toml or lockfile, and no workflow. `git diff --name-only … | grep -E '^(engine/src|kernel/src)/|Cargo\.(toml|lock)$|^\.github/'` returned rc=1, no match.
- No existing test's assertion changed. `git diff -U0 … -- engine/tests/lod_tier_*.rs | grep -c '^-[^-]'` printed 0, and the only test file in the diff is new.
- mod.rs lines: the two hunks are `@@ -152,10 +152,12 @@` (the doc comment lines and the signature's `pub`) and `@@ -180,9 +182,13 @@` (the body). Both are inside take_folder_and_sweep, its doc comment and its visibility. I read the base lines 150–160 to confirm that the first hunk starts inside the doc comment.

## 3. The change
I read the diff and the whole function at the head (engine/tests/common/mod.rs:151–197).
- **Lock removed only when the folder is gone.** mod.rs:186 calls `remove_dir_all(&folder)`. mod.rs:188 sets `absent` = `metadata(&folder).is_err_and(|e| e.kind() == ErrorKind::NotFound)`. mod.rs:189–190 remove the lock only `if absent`. "Removed by this sweep" and "already absent" both end as NotFound, so both remove the lock. Otherwise the lock stays. The next sweep's `read_dir` finds the `.lock` again, opens it and retries. This holds.
- **Handle released first.** `drop(finished)` at mod.rs:187 comes before `remove_file(&lock)` at mod.rs:190. This holds.
- **Unchanged behaviour.** The `let Ok(finished) = …share_mode(0)… else { continue; }` is unchanged, so a live run's lock still fails to open and its folder is skipped. The own lock (`create(true)`, `truncate(false)`, `share_mode(0)`) and the final `remove_dir_all(root)` / `create_dir_all(root)` are unchanged. No age, clock or liveness test is added. This holds.
- **Folder state unreadable for another reason** (metadata returns an error other than NotFound): `absent` is false, so the lock file stays and a later sweep retries. A folder that still exists behaves the same way. This matches the Change line: the lock goes "only when that folder is gone", and "Otherwise the lock file stays".

## 4. The tests (engine/tests/lod_tier_sweep_keeps_lock.rs at the head)
- **Windows-only:** `#![cfg(windows)]` at line 3.
- **Named for the rule:** the three names are the ones the form gives.
- **Own runs folder:** `RUNS` = `concat!(env!("CARGO_TARGET_TMPDIR"), "/sweep-keeps-lock-")` plus the test's own suffix ("keeps", "later", "absent"). That gives one folder per test, beside lod-tier-runs and never inside it. Each folder is emptied first by `remove_dir_all` and then `create_dir_all`.
- **Finished run:** an unheld `finished.lock` made by `fs::write`, and a folder `finished` holding a file `held` opened with `.share_mode(0)` (lines 21–28). The absent case makes no folder.
- **Sweep ids:** 4_000_000_001 and 4_000_000_002. Neither is this process's id nor the finished run's (the finished run is named "finished", not a number).
- **No retry, sleep, longer timeout or skip** in either file.
- **Each test reaches its named assertion:**
  - The first test reaches line 43 ("its lock file stays"). Its folder assertion at line 42 passes on the old sweep, as the worker's s-01 red log and my mutation A run show (panic at :43).
  - The second test reaches line 57 (mutation B panics there).
  - The third test reaches line 65 (mutation B panics there).
- **Interference:**
  - The three tests use separate folders, so they do not interfere within the binary.
  - This binary never calls `tier_run_root` / `tier_run`, so it never sweeps lod-tier-runs.
  - Other binaries sweep only lod-tier-runs, so they never reach the sweep-keeps-lock-* folders.
  - Residual (paraphrase): two concurrent processes of this same binary on one target dir would share the three folders. That is not an ordinary run.

## 5. The runs (mine, at 264f11c5, each in its own shared hold)
- g-01-green.log, `cargo test -p spatial-engine --test lod_tier_sweep_keeps_lock`: exit 0. The build took 10m 10s. Verbatim: `test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s`. No `warning` lines.
- g-05-preflight.log, `--test lod_tier_preflight`: exit 0. Verbatim: `test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.18s`.
- **Mutation A**, applied with `sed -i 's/^        if absent {$/        if absent || true {/'` after checking the pattern matches once:
  - Before the edit, sha256 was fc99d64d…034a and the file was copied to g-06-mod.rs.saved. The mutant's sha256 was 9ec6250976290fd5088a5d83ce5da5b7cb2ab3c4ab98b736db2986463a856296.
  - g-07-mutA.log, exit 101: `a_folder_that_cannot_be_removed_keeps_its_lock` panicked at lod_tier_sweep_keeps_lock.rs:43:5 with "its lock file stays". `a_later_sweep_removes_it_once_released` panicked at :50:5 ("the first sweep leaves both"). The absent test stayed ok. 1 passed, 2 failed. The mutation is red as required.
  - After `cp` back: sha256 fc99d64de63beb3777c999fd665f0284b49cb2b46b34cd57e0bfd001de97034a, porcelain empty.
- **Mutation B**, applied with `sed -i 's/^        if absent {$/        if absent \&\& false {/'`:
  - Before the edit, sha256 was fc99d64d…034a and the file was copied to g-08-mod.rs.saved. The mutant's sha256 was ba6a605b55f0160b58034d2feb91fbad6478ff2c07d77f1797e9ba11ecafeee1.
  - g-09-mutB.log, exit 101: `a_later_sweep_removes_it_once_released` panicked at :57:5 ("and then its lock file"). `an_absent_folder_loses_its_lock` panicked at :65:5. The first test stayed ok. The mutation is red as required.
  - After `cp` back: sha256 fc99d64de63beb3777c999fd665f0284b49cb2b46b34cd57e0bfd001de97034a, porcelain empty, HEAD 264f11c5.
- `cargo fmt -p spatial-engine -- --check`: rc=0, empty output (g-02).

Neither mutation stayed green.

## 6. CI
`gh pr checks 376`: every check passes except one. "L1 portable correctness · cargo test --workspace (macos-latest)" shows fail, 15m1s, in run 46623363704 (the pull_request event, head 264f11c5).
- `gh api …/jobs/142558595118` shows that job as cancelled, with **0 steps**, from 10:07:15Z to 10:22:16Z. It never ran a step, so this is not a test failure. `gh run view --log-failed` printed nothing (g-03, 0 bytes).
- In the same run, Windows and Ubuntu succeeded with 12 steps each.
- The push-event run 46622772190 at the same head succeeded on all three OSes, macOS included, with 12 steps each.
- That run's Windows log (g-04) shows `test an_absent_folder_loses_its_lock ... ok`, `test a_folder_that_cannot_be_removed_keeps_its_lock ... ok` and `test a_later_sweep_removes_it_once_released ... ok`.
- `gh run list --branch …`: every run is completed. The only failure is "Product CI — Rust workspace" for pull_request 46623363704. Nothing is in progress.

## 7. The worker's report
These claims hold where I could check them:
- the diff;
- 82 lines in two files;
- red at :43 and :50 with the absent test ok (s-01; its build "10m 08s" matches s-01:180);
- the green and preflight results (s-04, s-05);
- the mutant hashes 9ec62509… and ba6a605b…, which equal mine byte for byte;
- the mutation outcomes (s-09, s-10, and my g-07, g-09);
- the restored hash fc99d64d…;
- fmt rc 0;
- the two commit SHAs and messages;
- the s-06/s-07 sizes and hashes (`stat` gives 1277 and 872 bytes; `sha256sum` gives 8bb14348… and 3402b7e2…);
- verify-cites PASS. My own run (g-11, no timeout, rc 0) printed verbatim `verify:cites PASS — every rooted (in-tree) path:line reference across 4317 file(s) resolves. (418 loose reference(s) advised above.)`. A first run under `timeout 110` was killed (rc 124, g-10), the same thing the worker reports.

I could not check: the df figures; that no earlier 102-line draft was run; the dispatch and model facts; and that the push was not forced. The PR head is 264f11c5 and the history is linear, which does not prove that no force was used.

Open reading: the report says the commits were made "with `-s -F`, no email and no typed sign-off". The trailers carry an email, which `-s` adds. Read as "no email typed", the claim holds.

## 8. The posture (ADV-2026-11-29-06 item 2)
- (a) "changes nothing". The diff is two files under engine/tests/ only, standard library only. It touches no network access, grants, credentials, logs, sockets, Origin/token handling, predicate admission or telemetry (docs/09 read whole, 63 lines). It would be refuted by any line in the diff that opens a socket, reads credentials, changes a grant, or touches a file that docs/09 names (for example frontends/shell/src-tauri/tauri.conf.json, or engine/Cargo.toml's features).
- (b) "changes nothing". No file under protocol/, kernel/ or engine/src is touched (check 2's grep and check 9's name list), so data-plane admission (ADR-019, ADR-020) is untouched. It would be refuted by any diff path in the data plane's listener, token or Origin code, or by a test helper that the product build links. Engine integration tests are separate test binaries and are not linked into the product.
- (c) "changes nothing". No file under frontends/ is touched: no Tauri command and nothing under `capabilities/`. It would be refuted by any diff path under frontends/shell/src-tauri, including its capabilities/ folder or a `#[tauri::command]`.

## 9. The Out-of-scope line
`git diff --name-status f3c7ed02...264f11c5` printed only `M engine/tests/common/mod.rs` and `A engine/tests/lod_tier_sweep_keeps_lock.rs`. Nothing else is touched, so there is no ADR, workflow, dependency or product line, and the reused-pid race is not addressed.

## Findings

### Correctness
None.

### Evidence
None blocking. Note for the merge check: the PR's required macOS check shows fail only because job 142558595118 was cancelled with 0 steps. The push run 46622772190 at the same head is green on macOS. A re-run of that job should clear the check list. It is not a defect of the piece.

### Documentation (must-fix before merge)
None.

### Open (not ruled)
- **Caller rule on the new `pub`.** take_folder_and_sweep's non-test-file caller is `tier_run` (mod.rs:138), which already existed. The `pub` serves only the new test file, as the Scope line declares ("its visibility, so that one test file can call it"). The item is test-harness code, not a product item, so I read the product-caller rule as not reaching it. The record does not settle this.
- **Concurrent runs of this binary.** Two processes of lod_tier_sweep_keeps_lock on one target dir would share their three folders (check 4). Ordinary cargo use does not do this.

REPORT PATH: state/consults/gates/2026-12-01-lod-tier-test-sweep-keeps-lock-until-folder-removed-build-gate-at-264f11c5-reviewer.md
