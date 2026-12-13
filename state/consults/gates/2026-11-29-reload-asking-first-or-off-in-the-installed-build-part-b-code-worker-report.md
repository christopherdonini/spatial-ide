*Filed by the custodian: the hand-backs of the worker of the reload keys' Part B (ADV-2026-11-29-04; the form's Amendment 17). The worker (claude-sonnet-5-5) was dispatched at 2026-11-29T13:49:07Z (date -u), stopped on the D: floor, and was resumed by a message at 2026-11-29T14:16:27Z once D: stood above it. By the facts script its records run from 2026-11-29T13:48:59.699Z to 2026-11-29T14:54:10.215Z, every one on claude-sonnet-5-5; it made 314 Bash calls, 24 Read calls, 34 Edit calls, 6 Write calls and 3 hand-back calls; 157 of its calls show the main checkout only as their working folder, and none reads it. The custodian received two hand-backs as messages, the stop's and the last, and files both below as received, with the harness indent removed; nothing is masked. Their words are the worker's.*

---

## Hand-back 1: the stop on the D: floor (9261 bytes, sha256 adcd48c6645aceae8c514db7822a7247bfb8424b1066ce2f983b0cca2cd891be)

STOPPED, NOT COMMITTED, NOT PUSHED. Branch head and origin are both still f5b29d895efaee76c9198d634ad574edc8b59f51. Steps 1 to 5 and 6 are done in the working tree of D:/wt/keys. In step 7 only fmt, the shell cargo test and the cfg-boundary test have run. Steps 8 to 11 have not started.

Reason for the stop: your message set a D: floor of 30720 MB for starting a heavy command. D: now reads 17442 MB free (df -m /d), and C: reads 41715 MB. I started nothing heavy after the message. The shell cargo test that was already running finished as it was. I cannot wait inside this run, so I handed back. I need your message that D: is back above the floor. Redispatch me on the same worktree (tree dirty, nothing staged) to run the rest.

**Verified at start (step 1, kb-01-before.txt)**
- HEAD and origin's branch are both f5b29d89 and the tree was clean.
- C: 41729 MB, D: 18466 MB.
- Root Cargo.lock sha256 44e10a8cc5b0d246ff370778d9fb825dd0bab7fa123c2e5a6bead30020889de2.
- Shell Cargo.lock sha256 at base 96f3891b5e9e29bce39e4bdd33ea7bf2a49d4b00cbce10f6a647821bc32e45b0.

**Steps 2 and 3, the human's third condition: it holds, no stop trigger fired.**
- Base metadata: `cargo metadata --format-version 1 --locked --manifest-path frontends/shell/src-tauri/Cargo.toml`, exit 0, in a hold. File D:/wt/keys-logs/kb-02-metadata-base.json, 3234630 bytes. Its .err is empty.
- Head metadata: the same command without `--locked`, exit 0. File D:/wt/keys-logs/kb-06-metadata-head.json, 3235516 bytes.
- Feature files, written by D:/wt/keys-logs/kb-03-features.mjs (one line per `resolve.nodes` package: name, version, sorted features, sorted):
  - D:/wt/keys-logs/kb-03-features-base.txt, 603 packages, 37968 bytes, sha256 186ead5b6231b4bcb11d1a0f25cf1f893e99116250ecd4b426ae905d08c68e94.
  - D:/wt/keys-logs/kb-07-features-head.txt, 603 packages, 37968 bytes, the same sha256.
  - Diff kb-08-features-diff.txt is empty (diff rc 0). No package's features differ.
- Root Cargo.lock is unchanged: sha256 is still 44e10a8c…9de2, and the root lockfile does not appear in git status.
- Shell lockfile diff, verbatim:
```
@@ -4230,6 +4230,8 @@ dependencies = [
  "tauri-plugin-dialog",
  "tauri-plugin-opener",
  "tokio",
+ "webview2-com",
+ "windows-core 0.61.2",
 ]
```
  It is the shell package's own dependency list only: 2 insertions, no new `[[package]]`, no version change.
- The two lines in frontends/shell/src-tauri/Cargo.toml `[dependencies]`, after `hex`, with a 3-line comment above them:
  - `webview2-com = "0.38"`
  - `windows-core = "0.61"`
  - I wrote them as plain `[dependencies]` lines with default features. §2 item 5 gives no further text, and Product CI (shell) runs on windows-2022 only.

**Step 4, the code in webview_chrome.rs**
- `Live` now has four closures: `set_menus`, `get_menus`, `set_keys`, `get_keys`. The key trait methods call `set_keys` and `get_keys`.
- In `reach`, inside the function, I added `use webview2_com::Microsoft::Web::WebView2::Win32::ICoreWebView2Settings3; use windows_core::Interface as _;`. After the settings are reached, `let key_settings = settings.cast::<ICoreWebView2Settings3>();`.
- `set_keys` calls `SetAreBrowserAcceleratorKeysEnabled(on)` and `get_keys` calls `AreBrowserAcceleratorKeysEnabled`, each on `Ok(keys)`. On `Err(_)` each answers `Err(ChromeError)`. `reach` has no early return for a failed cast, and the menu setting is still set and read. The line is then `accelerator_keys=unread`.
- The signatures match webview2-com-sys 0.38.2, bindings.rs:35672-35696.
- It compiled on the first try.
- Comments rewritten to say what the code does: the module doc, the `chrome_for` doc, the `Value::Unread` doc, the `Live` doc and the `reach` doc. The two key-stub comments are deleted.
- No new cfg form was added in product code, so the cfg-boundary numbers are unchanged.
- lib.rs: only the comment above the Part A/B block changed (+5/-6). I rewrote it after the cargo test ran, to fix a 146-column line I had made. The edit is comment-only, but it landed after the test log, so cargo test needs one re-run at the final tree.

**Step 5, the tests (both `#[cfg(windows)]`)**
- U-7 is renamed `the_live_settings_with_a_failed_cast_set_the_menu_off_and_read_the_keys_unread`. It builds `Live` from four closures with the two key closures returning `Err(ChromeError)`. Its assertions are unchanged: the line `webview-chrome context_menus=off accelerator_keys=unread`, and the menu setter got false.
- U-8 is `the_live_settings_set_both_off_and_read_both_off`. It builds `Live` from four closures over two `Cell`s and runs `apply` with `chrome_for(false)`. It asserts the exact line `webview-chrome context_menus=off accelerator_keys=off`, and that each setter got false.
- Mutation note form: the file's other tests carry no mutation note. I put a "Mutation M-U7:" or "Mutation M-U8:" sentence in each test's doc comment. The form's own U-7 doc did the same ("U-7 (class 9 …)"). This is a departure from "the form the file's other tests use", since that form is empty.

**Step 6**
- source-watch-idle.mjs: the E-1 expected string is `webview-chrome context_menus=on accelerator_keys=on`, and its comment was rewritten (+3/-4).
- e2e/README.md (+3/-3): the heading says "Parts A and B"; the sentence on the `unread` value is replaced; and the off-arm words read `(`context_menus=off accelerator_keys=off`)`. I left the "`unread` in the commit that lands Part A alone and `on` in the commit that adds Part B" sentence, because it stays true as a history.
- cfg-boundary.test.mjs is untouched, since no new cfg form names windows. The scripts/plan/cfg-boundary.test.mjs run exits 0 (kb-16) and `node scripts/plan/cfg-boundary.mjs` exits 0 (kb-17).
- Nothing else was touched: no ADR, KNOWN-LIMITATIONS.md, tauri.conf.json, capabilities, workflow, package file, or root Cargo file.

**Step 7, run so far**
- `cargo fmt --check`, root: exit 0.
- `cargo fmt --check --manifest-path frontends/shell/src-tauri/Cargo.toml`:
  - First run (kb-10) was exit 1, with diffs on two lines I wrote, a setter line and the U-8 assert.
  - I ran `cargo fmt --manifest-path …` (kb-11), then fmt --check again: exit 0 (kb-12, kb-13, kb-18, after the final lib.rs edit).
- `CARGO_TARGET_DIR=D:/wt/keys-target cargo test --locked --manifest-path frontends/shell/src-tauri/Cargo.toml` (kb-14-cargo-test.log): exit 0.
  - Lib: 104 passed, 0 failed (it was 103 at f5b29d89, so U-8 is the +1). The other binaries: 0 passed in two of them, 2 passed in one, 0 passed in the last.
  - All 8 webview_chrome tests are ok, among them U-7 and U-8.
  - This ran before the lib.rs comment fix.

**Not done**
- clippy; the root `node --test`; npm run verify; verify-mutation; the Governance CI `plan` job steps (node --test through forms-layout.mjs), each as its own command.
- Step 8's mutations M-U7, M-U8 and M-U2. I wrote D:/wt/keys-logs/kb-15-mutate.mjs, which exits 3 unless the Old stands once. The brief asks for a `node -e` command, so I will use `node -e` with `String.fromCharCode(10)` for newlines.
  - M-U7: `Live::accelerator_keys` returns `Ok(true)`.
  - M-U8: `Live::set_accelerator_keys` returns `Ok(())` without calling its closure.
  - M-U2: delete the line `let _ = settings.set_accelerator_keys(chrome.accelerator_keys);` in `apply`.
- The step 9 count, step 10 commit and push, and step 11 run list.
- Working-tree numstat so far (`git diff --numstat` at f5b29d89, 6 files, 109 insertions, 40 deletions):
  - README.md 3/3
  - source-watch-idle.mjs 3/4
  - Cargo.lock 2/0
  - Cargo.toml 5/0
  - lib.rs 5/6
  - webview_chrome.rs 94/27
- This is not yet §7's count (`git diff --numstat 5ce0525a...` at the head).

**Departures and mistakes**
1. I started the head metadata run in the same tool call as the Cargo.toml Edit, and the Edit was refused (file not read yet). That run, with outputs D:/wt/keys-logs/kb-05-metadata-head.json and .err, therefore ran against the unedited manifest. It is a repeat of the base: identical sha256, and the lockfile was not modified. The real head run is kb-06, after the edit.
2. The first base-metadata command had `echo $rc > …rc` between the release and `exit $rc` (kb-02-metadata-base.rc says 0). Its -MaxWaitMinutes 50 equalled the call timeout of 3000000 ms, not under it. The later holds used 45.
3. Extra logs named by me: the script is kb-03-features.mjs and the first features file is kb-03-features-base.txt.
4. `du -sm` on the target folder ran past its timeout and went to the background. It touched nothing.
5. A heredoc edit script failed at the bash parse. It ran nothing, and I used the Edit tool.
6. The brief says my definition is loaded and nothing is read in the main checkout. I did not read the main checkout, and I did not read the worker definition.
7. Only one thing follows from the cargo test log: cargo itself did not rebuild after the comment-only lib.rs edit, so re-run cargo test at the final tree.

Files: D:/wt/keys/frontends/shell/src-tauri/Cargo.toml, D:/wt/keys/frontends/shell/src-tauri/Cargo.lock, D:/wt/keys/frontends/shell/src-tauri/src/webview_chrome.rs, D:/wt/keys/frontends/shell/src-tauri/src/lib.rs, D:/wt/keys/frontends/shell/e2e/source-watch-idle.mjs, D:/wt/keys/frontends/shell/e2e/README.md. Logs: D:/wt/keys-logs/kb-01 to kb-18.

---

## Hand-back 2: Part B's commit, after the resume (13001 bytes, sha256 4ccd42e22d6c38a6357bfac646e2189924047975b653fe727f5a48c8166f3662)

24c8d76b0640dd366788da990e0ad5413de995c5 is pushed to origin/cut/reload-asking-first-or-off-in-the-installed-build (f5b29d89..24c8d76b). Every step of the brief completed. Two items are for you: the Product CI (shell) failure risk and the one timing failure under `npm run verify`, both below.

**Commit**
- Subject: `feat: shell: the reload keys' Part B, WebView2's browser accelerator keys off in the installed build`.
- It was made with `git commit -s -F`, so git's own Signed-off-by line carries its configured identity (git put that identity's email on the line). I typed no Signed-off-by and no email. It ends with `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.
- `git diff --numstat f5b29d89 HEAD`:
  - README.md 3/3
  - source-watch-idle.mjs 3/4
  - Cargo.lock 2/0
  - Cargo.toml 5/0
  - lib.rs 5/6
  - webview_chrome.rs 94/27
  - Total 112 insertions, 40 deletions, 6 files.
- Only those 6 paths are staged and committed. I changed no ADR, KNOWN-LIMITATIONS.md, tauri.conf.json, capabilities, workflow, package file, root Cargo file, or cfg-boundary test.

**Steps 2 and 3, features and lockfiles: the third condition holds.**
- Base: `CARGO_TARGET_DIR=D:/wt/keys-target cargo metadata --format-version 1 --locked --manifest-path frontends/shell/src-tauri/Cargo.toml` exits 0, in a hold.
  - Output D:/wt/keys-logs/kb-02-metadata-base.json, 3234630 bytes; its .err is empty.
  - Head: the same command without `--locked`, exit 0, D:/wt/keys-logs/kb-06-metadata-head.json, 3235516 bytes.
- Feature files, written by D:/wt/keys-logs/kb-03-features.mjs:
  - D:/wt/keys-logs/kb-03-features-base.txt: 603 packages, 37968 bytes, sha256 186ead5b6231b4bcb11d1a0f25cf1f893e99116250ecd4b426ae905d08c68e94.
  - D:/wt/keys-logs/kb-07-features-head.txt: 603 packages, 37968 bytes, the same sha256.
  - The features diff, kb-08-features-diff.txt, is empty: no package's features differ.
- The root Cargo.lock is unchanged; its sha256 is still 44e10a8cc5b0d246ff370778d9fb825dd0bab7fa123c2e5a6bead30020889de2.
- The shell Cargo.lock diff is two inserted lines in the shell package's own dependencies list and nothing else (no `[[package]]`, no version change):
```
@@ -4230,6 +4230,8 @@ dependencies = [
  "tauri-plugin-dialog",
  "tauri-plugin-opener",
  "tokio",
+ "webview2-com",
+ "windows-core 0.61.2",
 ]
```
- The two Cargo.toml lines are `webview2-com = "0.38"` and `windows-core = "0.61"`, plain `[dependencies]` entries with default features, under a 3-line comment. §2 item 5 gives no further text.

**The code, in webview_chrome.rs**
- `Live` has four closures: `set_menus`, `get_menus`, `set_keys`, `get_keys`. The key trait methods call `set_keys` and `get_keys`.
- In `reach`, I added `use webview2_com::Microsoft::Web::WebView2::Win32::ICoreWebView2Settings3;` and `use windows_core::Interface as _;`. After the settings are reached comes `let key_settings = settings.cast::<ICoreWebView2Settings3>();`.
  - `set_keys` and `get_keys` match on `&key_settings`. On `Ok(keys)` they call `SetAreBrowserAcceleratorKeysEnabled(on)` and `AreBrowserAcceleratorKeysEnabled(&mut value)`, with `.map(|()| value.as_bool())` for the getter, each `.map_err(|_| ChromeError)`. On `Err(_)` each answers `Err(ChromeError)`.
  - A failed cast therefore gives `accelerator_keys=unread` at info, never `not-applied`. The menu is still set and read, and `reach` has no early return for it.
- Doc comments were rewritten on the module, `chrome_for`, `Value::Unread`, `Live` and `reach`. The two key-stub bodies and their comment are gone.
- lib.rs: only the comment above the Part A/B block changed, now "Parts A and B", with the line wrapped.
- Signatures match webview2-com-sys 0.38.2, bindings.rs:35672-35696.
- The product cfg count is unchanged: no new cfg form in product code, `node scripts/plan/cfg-boundary.mjs` exits 0, and cfg-boundary.test.mjs passes.

**Tests**
- U-7 is renamed `the_live_settings_with_a_failed_cast_set_the_menu_off_and_read_the_keys_unread`. It builds `Live` from four closures with the two key closures returning `Err(ChromeError)`. Its assertions are unchanged: `webview-chrome context_menus=off accelerator_keys=unread`, and the menu setter got false.
- U-8 is `the_live_settings_set_both_off_and_read_both_off`. It uses four closures over two `Cell`s, runs `apply` with `chrome_for(false)`, asserts `webview-chrome context_menus=off accelerator_keys=off`, and asserts each setter got false.
- Both are `#[cfg(windows)]`, in test code, which the cfg-boundary check does not count.
- Mutation notes, as you asked me to say again: they stand as reported. They are "Mutation M-U7/M-U8:" sentences in each test's doc comment. The file's other tests carry no mutation note, so there was no form to copy, and I followed the form's own U-7 doc style.

**Step 8, mutations**
- Each was applied by a `node -e` command that exits 3 unless its Old stands exactly once. All three applied with exit 0.
- Each was observed on the working tree whose webview_chrome.rs had sha256 4cd6d4fb7c8b78b94f9ab49baaa876306e9400cdfb64d0067d89184cbbb7ae80, on base commit f5b29d89 with the Part B changes uncommitted.
- The committed file at 24c8d76b differs from that tree in one comment line, in U-8's doc. That comment said the key-setter assertion also fails under M-U8, and it does not, because `assert_eq!` panics first. Fixed before the commit, and the final cargo test ran after it.
- Runs were `cargo test --locked --manifest-path frontends/shell/src-tauri/Cargo.toml webview_chrome`, each in a hold, each exit 101, each leaving the porcelain at the 6 intended files.
- M-U7 (`Live::accelerator_keys` returns `Ok(true)`), kb-38-mu7.log: 6 passed, 2 failed.
  - U-7 fails at webview_chrome.rs:377, with left `accelerator_keys=on` and right `accelerator_keys=unread`.
  - U-8 fails at :413, with left `accelerator_keys=on` and right `accelerator_keys=off`.
  - This matches the ruling's prediction.
- M-U8 (`Live::set_accelerator_keys` returns `Ok(())` without calling its closure), kb-40-mu8.log: 7 passed, 1 failed.
  - U-8 alone fails, at :413, `accelerator_keys=on` against `off`.
  - This matches the prediction.
- M-U2 in its Part B form (the line `let _ = settings.set_accelerator_keys(chrome.accelerator_keys);` removed from `apply`), kb-41-mu2.log: 4 passed, 4 failed.
  - U-2 `apply_sets_each_setting_to_the_decided_value` fails at :294 (left 1, right 2).
  - U-3 `a_failed_setting_does_not_skip_the_other_or_panic` fails at :304.
  - `a_line_for_settings_not_reached_is_not_applied_at_error` fails at :333 (`accelerator_keys=on` against `off`).
  - U-8 fails at :412.

**Step 7, checks**

| Check | Command | Exit | Counts / output |
|---|---|---|---|
| fmt, root | `cargo fmt --check` | 0 | |
| fmt, shell | `cargo fmt --check --manifest-path frontends/shell/src-tauri/Cargo.toml` | 0 | The first check failed on two lines I wrote, so I ran `cargo fmt --manifest-path` and rechecked. |
| cargo test, final | `cargo test --locked --manifest-path frontends/shell/src-tauri/Cargo.toml` (kb-44) | 0 | lib 104 passed, 0 failed; the other binaries 0, 2 and 0 passed. |
| clippy | `cargo clippy --locked --all-targets --manifest-path frontends/shell/src-tauri/Cargo.toml` (kb-20) | 0 | One warning, not mine: `src\publish.rs:359`, `PrepareOutcome` large size difference between variants. None in webview_chrome.rs or lib.rs. |
| root node --test | `node --test "scripts/plan/*.test.mjs" "scripts/hooks/*.test.mjs" "scripts/evidence/*.test.mjs"` | 0 | 623 tests, 623 pass. |
| verify-mutation, vs the base | `node scripts/plan/verify-mutation.mjs --base f5b29d89 --head HEAD` | 0 | "all 2 new test(s) have a recorded mutation naming them". |
| verify-mutation, default | `node scripts/plan/verify-mutation.mjs` | 1 | It is run against origin/main and reads the whole file as new ("22 of 24 new test(s) have no recorded mutation naming them"). Record it as a run, never an observation (RD-1). |

- **npm run verify** (frontends/shell, kb-22): exit 1. It stopped at vitest: `Test Files 1 failed | 122 passed (123)`, `Tests 1 failed | 1569 passed (1570)`.
  - The failure is `src/notices/noticeDeterminism.test.ts` "produces byte-identical output across two independent runs, including two real cargo calls", with "Test timed out in 30000ms".
  - The log shows 35 "Blocking waiting for file lock on package cache" lines: another process held cargo's package cache. This is a timing failure under a shared machine, so I did not record it as a code failure.
  - I re-ran that file alone (`npx vitest run src/notices/noticeDeterminism.test.ts`, kb-23): exit 0, 1 passed, 0 lock lines.
  - The four verify steps that the failure skipped each ran on their own and exit 0: test:residency-trace, test:citation-integrity, test:export-elapsed and test:s5d-verdict (kb-24-*). I did not run the whole `npm run verify` again.
- **Governance CI `plan` job**, each step its own command, from the worktree:
  - node --test: the 623/623 run above, with the workflow's exact command.
  - verify-cites: rc 0.
  - verify-quotes: rc 0, "PASS — 173 checked, 142 verified, 30 baselined".
  - verify-test-claims: rc 0, "all 1023 claimed test(s)".
  - verify.mjs (plan): rc 0, run with no GITHUB_TOKEN set.
  - buildHealth smoke: rc 0, with `--out-dir D:/wt/keys-logs/site-out`.
  - queue --check: rc 0.
  - site --check: rc 0.
  - moved-map --check: rc 0.
  - forms-layout: rc 0.
  - The `cfg-boundary` job's command also exits 0.
  - verify-quotes (kb-26) and plan verify (kb-30) first hit my own `timeout`; I re-ran each with no timeout as kb-29 and kb-31, and the codes above are from those.

**Step 9, the count (class 8)**
- Command: `git diff --numstat 5ce0525a...HEAD` at 24c8d76b.
- Result: 545 added and 2 deleted, 547 lines over 9 files, against §7's 330 lines and 10 files. The line total is over; the file count is inside.
- By file, added/deleted:
  - webview_chrome.rs 420/0
  - source-watch-idle.mjs 40/0
  - lib.rs 38/0
  - ADR-037 27/0
  - e2e README.md 6/0
  - Cargo.toml 5/0
  - KNOWN-LIMITATIONS.md 4/0
  - cfg-boundary.test.mjs 3/2
  - Cargo.lock 2/0
- The ADR, KNOWN-LIMITATIONS and cfg-boundary rows are the earlier Part A commits already on the branch. My commit adds the rest.
- By group: product code (webview_chrome.rs and lib.rs, the tests included) 458; e2e (suite and README) 46; manifests (Cargo.toml and Cargo.lock) 7; words and counts (ADR, KNOWN-LIMITATIONS, cfg-boundary) 36.

**Step 11, push runs**
- `gh run list --branch cut/reload-asking-first-or-off-in-the-installed-build --limit 20 --json databaseId,workflowName,headSha,status,conclusion`, listed once as the brief says.
- It shows no run at 24c8d76b yet: the newest are the four runs at f5b29d89, all completed with success (Rust fmt 46130512685, Ported notices 46130512672, Governance CI 46130512636, Product CI shell 46130512654).
- I did not wait or watch. Product CI (shell) could fail on a cargo-registry or lockfile problem, since the change touches Cargo.toml and Cargo.lock.

**Departures from the brief, and stops**
1. The first stop was your D: floor message. I handed back a partial report and you re-dispatched me. Nothing heavy ran under the floor. The cargo test already running when the message arrived finished as it was.
2. Mutation reverts used `cp` of a saved clean copy (D:/wt/keys-logs/kb-39-webview_chrome.clean.rs), checked by sha256, not `git checkout --`. The Part B work was uncommitted, so `git checkout --` would have deleted it. M-U7 was also undone by a reverse `node -e`. After each revert the porcelain showed only the 6 intended files.
3. I ran the head metadata once in the same tool call as a failed Cargo.toml Edit, so that run (kb-05-metadata-head.json, .err) saw the unedited manifest and is a repeat of the base. The real head run is kb-06. The lockfile was not touched by the repeat.
4. One heredoc script failed at the bash parse, and nothing ran. I used the Edit tool instead.
5. The first base-metadata command had an extra `echo $rc > …rc` before `exit $rc`, and its -MaxWaitMinutes 50 equalled the call timeout. Later holds used 45.
6. My timeout wrappers killed verify-quotes and plan verify early (see step 7); I re-ran both.
7. A `du -sm` on the target folder timed out in the foreground and ran in the background.
8. The core tests, mutations and checks above run on this laptop's Windows only. E-1's series was not run, and no app, dev server or e2e suite was started.
9. No words (ADR Amendment 2, item 84) were written: that is the later words commit.
10. I did not read the main checkout, any transcript file, or anything under a temp folder, except the task output paths that the tool printed (I did not open them).

Logs are D:/wt/keys-logs/kb-01 to kb-49, among them kb-01-before.txt, kb-14, kb-19, kb-20, kb-21, kb-22, kb-38, kb-40, kb-41, kb-44, kb-47-count.txt and kb-48. Changed files: D:/wt/keys/frontends/shell/src-tauri/src/webview_chrome.rs, lib.rs, Cargo.toml, Cargo.lock; D:/wt/keys/frontends/shell/e2e/source-watch-idle.mjs and README.md.
