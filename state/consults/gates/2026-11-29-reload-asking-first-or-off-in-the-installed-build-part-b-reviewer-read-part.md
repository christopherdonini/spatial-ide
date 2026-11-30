# The reload keys' Part B at 24c8d76b: the reviewer's build gate, the read part (no verdict)

*Filed by the custodian: the reviewer's hand-back for the read part of its build gate at 24c8d76b0640dd366788da990e0ad5413de995c5, Part B's one commit (the form's Amendment 18), made in D:/wt/keys with main read at fc7c637d in D:/wt/read-1129h. It gives no verdict and no gate-log row; the run part follows E-1's series. Its finding EV-1 goes to the human by ADV-2026-11-29-14 (`state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-14-the-reload-keys-ev-1-goes-to-the-human-the-architects-read-part-now-one-measurement-first.md`). By the facts script, the reviewer (claude-opus-5-5)'s records run from 2026-11-29T15:58:45.537Z to 2026-11-29T17:16:34.590Z (135 on claude-opus-5-5); its tool calls were 138 Bash, 10 Read, 1 SubagentHandback; its calls that name the main checkout, by how the script finds them: 69 by cwd (cwd: the main checkout only as the working folder its shell started in). Its hand-back is below as received, with the harness indent removed: 25543 bytes, sha256 1b3eb954fdf0f6f6baafd77cae709e4f62f02d5bfef00b36b599d282433d9cec. Its logs are in D:/wt/keys-logs (rb-01 to rb-25), outside the repository.*

---

READ PART: cut/reload-asking-first-or-off-in-the-installed-build @ 24c8d76b0640dd366788da990e0ad5413de995c5. This report gives no verdict and no gate-log row. Main read at fc7c637dbad014e53c2d503204a1a76151c4e6e9 (D:/wt/read-1129h).

I read the form in this order: Amendment 18, then 17 down to 1, then the body. I also read ADV-2026-11-29-04 whole, ADV-2026-11-29-06, the approved draft ADV-2026-11-27-45 as filed, Part B's worker report, the 2026-11-28 reviewer read part and `docs/09` whole. Nothing here is a quotation unless it is marked verbatim; everything else is paraphrase. My logs are `D:/wt/keys-logs/rb-01` to `rb-25`, and I overwrote no earlier log. Disk at the start was C: 41840 MB and D: 76868 MB; at the end, C: 41645 MB and D: 68064 MB. Every heavy run started above both floors. After the last cargo run, `du -sm D:/wt/keys-target` printed `10381` (in a hold, `rb-25`). At the end, HEAD is 24c8d76b and `git -C D:/wt/keys status --porcelain` is empty.

## Check 1. The diff f5b29d89...24c8d76b

`git diff --name-only f5b29d89...24c8d76b` lists 6 paths. By `--numstat` they total 112 insertions and 40 deletions.

File by file, against ADV-2026-11-29-04 item 6 and Amendment 17 item 5:
- **`Cargo.toml` (+5).** Two lines, `webview2-com = "0.38"` and `windows-core = "0.61"`, sit under a 3-line comment. They are plain `[dependencies]` entries with no target table and no features. This is in the item's list.
- **`Cargo.lock` (+2).** One hunk at `@@ -4230,6 +4230,8 @@` adds `"webview2-com"` and `"windows-core 0.61.2"` to the shell package's dependency list. No `[[package]]` block or version line changes. In the list.
- **`webview_chrome.rs` (+94/−27).** In the list as Part B's code, U-7's change, U-8 and the worker's comments:
  - `Live` has four closures (`:126-131`), and the key methods call them (`:141-146`).
  - `reach` (`:158-199`) imports `ICoreWebView2Settings3` and `windows_core::Interface as _`, casts at `:167`, and has key closures at `:177-191`.
  - U-7 is renamed and given four closures (`:352-382`). U-8 is new (`:384-419`).
  - Comments are rewritten on the module, `chrome_for`, `Value`, `Live` and `reach`.
- **`lib.rs` (+5/−6).** One hunk, `@@ -610,6 +610,5 @@`, and it is comment-only (the Parts A and B region comment). This is a worker comment that describes the code, so it is in the list.
- **`source-watch-idle.mjs` (+3/−4).** `WEBVIEW_CHROME_EXPECTED` is now `"webview-chrome context_menus=on accelerator_keys=on"` (`:159`), with its comment. In the list.
- **e2e `README.md` (+3/−3).** The heading, the expected value `on`, and the off-arm words. In the list.

No change falls outside the list.

The cfg-boundary numbers do not change: no cfg form is added in product code, and U-7 and U-8's `#[cfg(windows)]` are test code.

Protected paths and additions:
- The root `Cargo.lock` blob is `a93f54e5…` at 5ce0525a, f5b29d89 and 24c8d76b alike (`git rev-parse <rev>:Cargo.lock`).
- `git diff --stat f5b29d89...24c8d76b -- Cargo.toml Cargo.lock frontends/shell/src-tauri/capabilities frontends/shell/src-tauri/tauri.conf.json | wc -c` printed `0`.
- A manifest and lockfile grep over the changed names printed only the two shell paths. No other manifest or lockfile changes.
- I grepped the added lines for `tauri::command|generate_handler|invoke_handler|listen|addEventListener|TcpListener|bind\(|port|scheme|register_uri|capabilit|on_navigation|on_web_resource|Command::new`. It found one line, the Cargo.toml comment's "re-export". No command, listener, port or scheme is added.

## Check 2. The human's third condition (ADV-2026-11-29-04 item 7; Amendment 17 item 6)

Runs:
- **Head:** in a hold, in `frontends/shell/src-tauri`, `cargo tree --locked --offline -e features` → `rb-01` (host). I also ran three target variants: `--target all` → `rb-02`, `--target x86_64-unknown-linux-gnu` → `rb-03`, and `--target aarch64-apple-darwin` → `rb-04`. Every `.err` is empty.
- **Base:** I put f5b29d89's two files in place with `git cat-file -p f5b29d895efaee76c9198d634ad574edc8b59f51:<path> > <path>`. `git diff --quiet f5b29d89 -- <the two>` then printed `WORKTREE MANIFEST+LOCK == f5b29d89`. I ran the same four commands in a hold → `rb-05` to `rb-08`, every `.err` empty. Then I restored both files with `git -C D:/wt/keys checkout -- <the two paths>`, and `status --porcelain` printed `porcelain:[]`.
- The base graph needed no other file of the base. `cargo tree` reads only the manifests and the lock; it does not compile, so the head's `webview2_com` uses in source played no part.
- To compare, I stripped the tree glyphs and `(*)` and sorted the node lines (`rb-09-norm-*`).

Comparison:

| Graph | Base nodes | Head nodes | Diff |
|---|---|---|---|
| host (x86_64-pc-windows-msvc) | 1292 | 1292 | none (rc 0). The raw tree differs only by two edges from the shell: verbatim `├── webview2-com feature "default" (*)` and `├── windows-core feature "default" (*)` |
| `--target all` | 2669 | 2669 | none (rc 0), the same two raw edges |
| Linux x86_64 | 1508 | 1543 | 35 added, 0 removed |
| macOS aarch64 | 1391 | 1426 | 35 added, 0 removed |

The worker's two kept outputs:
- `kb-03-features-base.txt` and `kb-07-features-head.txt` have the same sha256, `186ead5b…8e94`, and 603 lines each. They come from `cargo metadata` without `--filter-platform`, which is the all-targets resolve, and they agree with my `--target all` result.
- Their package set has 14 more entries than mine at both ends (among them `tray-icon`, `schemars`, `libappindicator`). Those are lockfile packages the feature-resolved tree does not activate, and they are the same at base and head.
- `kb-06-metadata-head.json` shows the shell's two new dependencies with `target=null`. `kb-02` and `kb-05` show neither, which confirms that kb-05 is the repeat of the base the worker reported.

The shell lockfile's diff f5b29d89...24c8d76b is the one hunk quoted in check 1, and nothing else.

For the lockfile, for the Windows build's resolved graph, and for the all-targets resolve: no crate is added, no crate changes its version, and no feature is added.

Something else shows. In the Linux and macOS per-target graphs, the head adds 14 crates and 21 feature nodes that the base graph for those targets does not hold. The base Linux and macOS trees have 0 lines of `webview2-com v0.38.2` and 0 of `windows-core v0.61.2`; the head trees have 1 and 6. The added nodes, verbatim from `rb-09-norm-diff-linux.txt` (the macOS diff, `rb-09-norm-diff-macos.txt`, adds the same 35 lines):
```
> webview2-com feature "default"
> webview2-com v0.38.2
> webview2-com-macros feature "default"
> webview2-com-macros v0.8.1
> webview2-com-sys feature "default"
> webview2-com-sys v0.38.2
> windows feature "Win32"
> windows feature "Win32_Foundation"
> windows feature "Win32_Globalization"
> windows feature "Win32_System"
> windows feature "Win32_System_Com"
> windows feature "Win32_System_Ole"
> windows feature "Win32_System_Variant"
> windows feature "Win32_System_WinRT"
> windows feature "Win32_UI"
> windows feature "Win32_UI_WindowsAndMessaging"
> windows feature "default"
> windows feature "std"
> windows v0.61.3
> windows-collections v0.2.0
> windows-core feature "default"
> windows-core feature "std"
> windows-core v0.61.2
> windows-future v0.2.1
> windows-implement feature "default"
> windows-implement v0.60.2
> windows-interface feature "default"
> windows-interface v0.59.3
> windows-link v0.1.3
> windows-numerics v0.2.0
> windows-result feature "std"
> windows-result v0.3.4
> windows-strings feature "std"
> windows-strings v0.4.2
> windows-threading v0.1.0
```

The cause: wry 0.55.1 takes both crates only under `[target.'cfg(target_os = "windows")'.dependencies]` (its `Cargo.toml:307`, `:329`), and the shell now names them for every target. The approved draft's condition is written about the lockfile. The lockfile holds. On the advisor's resolved-graph reading (item 7), the Windows and all-targets graphs hold. These per-target graphs are "anything else" under item 7's last bullet. By that bullet the piece goes back to the human. Whether a non-Windows target's graph counts as the graph the condition means is not mine to rule. See finding EV-1.

## Check 3. §7's count

The command is B's Counting line: `git diff --numstat <base>...24c8d76b -- . ':!<form>' ':!governance/PLAN.yaml' ':!governance/CUSTODIAN-QUEUE.*' ':!site/**' ':!state/**'`, summed with awk. `git merge-base` gives 5ce0525aa0c5… and f5b29d895efa… for the two ranges.
- **5ce0525a...24c8d76b:** 4/0 KNOWN-LIMITATIONS.md, 27/0 ADR-037, 6/0 e2e README, 40/0 suite, 2/0 Cargo.lock, 5/0 Cargo.toml, 38/0 lib.rs, 420/0 webview_chrome.rs, 3/2 cfg-boundary.test.mjs. The total line printed `TOTAL 545 2 547 files 9`: 547 lines over 9 files, against 330 lines and 10 files. That is 217 lines over and within the file ceiling. It equals Amendment 18 item 4's 547 over 9.
- **f5b29d89...24c8d76b:** `TOTAL 112 40 152 files 6`.

Class 8 at the count is declared before the code (Amendment 17 item 7) and recorded (Amendment 18 item 4). §7's line, read on main, still says 330 lines and 8 files, so it is unedited.

## Check 4. The caller rule (§10), Part B's new items

`git diff -U0 f5b29d89...24c8d76b | grep '^+' | grep -nE '\bpub\b'` printed nothing, so Part B adds no `pub` item. The new items and their product chain, from the code:
- **The key closures and the cast.** `lib.rs:637-638` (`setup()`, inside `window.with_webview`) calls `webview_chrome::reach` (`webview_chrome.rs:158`). `reach` casts (`:167`), builds the closures `set_keys` (`:177`) and `get_keys` (`:183`), and builds `Live` with fields `set_keys` and `get_keys` (`:192-197`). It then calls `apply` (`:198`).
- **The setter.** `apply` (`:89`) calls `Live::set_accelerator_keys` (`:141-143`), which calls `set_keys`, which calls `SetAreBrowserAcceleratorKeysEnabled` (`:179`).
- **The getter.** `apply` (`:92`) calls `Live::accelerator_keys` (`:144-146`), which calls `get_keys`, which calls `AreBrowserAcceleratorKeysEnabled` (`:186`).
- **The line.** The `Outcome` goes back through `in_closure` and `note` (`lib.rs:618-622`) to `log_entry`, then `readback_line`.
- **The two dependencies** are used only in `reach` (`:159-160`).

No test-only caller exists. The rule is met.

## Check 5. The failed cast (ADV-2026-11-29-04 item 4; Amendment 17 item 4)

From `webview_chrome.rs` at the head:
- `:164-166` returns `Outcome::NotReached` only when `CoreWebView2` or `Settings` fails.
- `:167` binds `key_settings = settings.cast::<ICoreWebView2Settings3>()` as a `Result`, with no `?` and no early return.
- The `Err(_)` arms of both key closures answer `Err(ChromeError)` (`:181`, `:190`). That is the module's error.
- `:198` always returns `Outcome::Reached(apply(...))`.
- In `apply`, the menu setter (`:88`) and getter (`:91`) are called regardless.
- `seen(Err)` gives `Value::Unread` (`:100`).
- `log_entry` maps `Reached` to `("info", readback_line(..))` (`:119`).

So a failed cast gives the read-back line at `info` with `accelerator_keys=unread`, the menu still set and read. It never gives `webview-chrome not-applied`, which is written only for `NotReached` (`:118`). It holds.

## Check 6. The mutations at 24c8d76b

Method:
- Each mutation was applied with one `node -e` command that counts occurrences of the Old and exits 3 unless the count is 1. Each printed `… applied, occurrences 1`.
- Each run was `CARGO_TARGET_DIR=D:/wt/keys-target cargo test --locked --lib webview_chrome` in `src-tauri`, in a shared hold.
- Each was reverted with `git -C D:/wt/keys checkout -- frontends/shell/src-tauri/src/webview_chrome.rs`, after which `porcelain:[]`.
- None failed to compile; there were warnings only, for a dead field or an unused variable. Line numbers below are in the mutated file.

| Mutation | Log | Exit | Failed | Unobserved |
|---|---|---|---|---|
| M-U7: `(self.get_keys)()` → `Ok(true)` | `rb-11` | 101 (from the log: `test result: FAILED. 6 passed; 2 failed`) | U-7 at its line assertion `:377` (left `…accelerator_keys=on`, right `…accelerator_keys=unread`); U-8 at its line assertion `:413` (left `…=on`, right `…=off`) | U-7's menu-setter assert; U-8's two setter asserts |
| M-U8: `(self.set_keys)(on)` → `Ok(())` | `rb-12` | 101; `7 passed; 1 failed` | U-8 alone, at `:413` (left `…accelerator_keys=on`, right `…=off`); U-7 passes | U-8's two setter asserts (the key-setter assert is never reached) |
| M-U2, Part B: the line `    let _ = settings.set_accelerator_keys(chrome.accelerator_keys);` removed from `apply` | `rb-13` | 101; `4 passed; 4 failed` | U-2 at its own assertion `:294` (`calls.len()`, left 1, right 2); U-3 at `:304` (the key-setter-called assert); U-5 at `:333` (line, left `…=on`, right `…=off`); U-8 at `:412` (line) | U-2's two `contains` asserts; U-3's read-back asserts; U-8's setter asserts |

Against the predictions:
- M-U7 fails U-7 and U-8, each at its line's assertion, as ADV-2026-11-29-04 item 5 predicts.
- M-U8 fails U-8 alone, as predicted.
- M-U2 turns its own test, U-2, red at U-2's assertion, as §4 has it. It also turns U-3, U-5 and U-8 red.

The failing set and lines under each mutation equal the worker's `kb-38`, `kb-40` and `kb-41`. These three runs are the observations at Part B's head that Amendment 17 item 3 names.

The first run's call ended with `echo; exit 0` instead of `exit $rc`, which is my departure. Its notice therefore read 0. The log gives the result.

**M-E1** was not run. From `source-watch-idle.mjs` at the head:
- With the `with_webview` call removed, there is no line, so `found.lines.length !== 1` throws (`:355-356`) inside `runStep`, which records `status: "FAIL"` (`:331`).
- `process.exitCode = anyFail ? 1 : 0` (`:638`) and `process.exit(process.exitCode ?? 0)` (`:672`) end the suite in exit 1.
- A grep for `VOID|void` found no such status.
- E-1's expected string at the head is `webview-chrome context_menus=on accelerator_keys=on` (`:159`), and the README entry gives that value.

## Check 7. The suites that start no app, at 24c8d76b

| Suite | Log | Exit | Counts |
|---|---|---|---|
| `cargo test --locked` (src-tauri) | `rb-14` | 0 | lib 104 passed / 0 failed, all 8 `webview_chrome` tests ok; main 0; `sole_caller_scan` 2; doc 0 |
| `cargo fmt --check` (src-tauri) | `rb-15` (0 bytes) | 0 | — |
| `cargo clippy --locked --all-targets` | `rb-16` | 0 | One warning, large size difference between variants at `src\publish.rs:359`, for lib and for lib test (1 duplicate). None is in the piece's files. |
| `npm run verify` (frontends/shell) | `rb-17` | 0 | Test Files 123 passed, Tests 1570 passed; `76 passed, 0 failed`; `30 passed, 0 failed`; the final node run fail 0. The log holds 42 "Blocking waiting for file lock on package cache" lines with no failure. |
| CI's `node --test` (plan, hooks, evidence) | `rb-18` | 0 | tests 623, pass 623 |
| `verify-cites` | `rb-19` | 0 | PASS, 3965 files, 269 loose references advised |
| `verify-quotes` | `rb-20` | 0 | PASS, 173 checked, 142 verified, 30 baselined, 1 advisory, 0 hash-reference errors, 950 ruling cites resolved |
| `verify-test-claims` | `rb-21` | 0 | PASS, 1023 claimed tests across 306 files |
| `verify-mutation --base 5ce0525a --head HEAD` | `rb-22`, `rb-23` | 1 | FAIL, 6 of 8 new tests MISS (U-1 to U-6); `ok` for U-7 (`:360`) and U-8 (`:392`) |

How the verify scripts ran:
- The four ran in one hold, chained by `&&`, so the first three exited 0.
- The call moved to the background, so I re-ran `verify-mutation` alone for its code, about a second and outside a hold, as the 2026-11-28 read part did. Its output equals `rb-22` (`cmp`), and it printed `verify-mutation rc=1`.
- This is a run, not an observation (§9 item 7). The tool cannot see the mutations the form records, because the form is not in the branch's diff. It finds U-7 and U-8 by their doc-comment notes.

Push runs, by `gh run list --branch cut/reload-asking-first-or-off-in-the-installed-build`. At 24c8d76b, all `completed success`: Product CI — shell 46275315907, Rust fmt 46275315879, Ported notices 46275315961, Governance CI — plan, queue, site 46275315876. These match Amendment 18 item 6.

## Check 8. §9 block on sight, the piece whole at the head

1. **The posture stop.** Not engaged by my reading of Part B (check 11). The architect's check for the piece whole is the binding one.
2. **A diff outside §7, or to a declared-unchanged path; a new command, listener, port, scheme or capability.** Untrue.
   - The 9 paths are §7's Scope with the class-9 files (KNOWN-LIMITATIONS.md, Amendment 3 item 3; cfg-boundary.test.mjs, Amendment 8 item 3).
   - `git diff --stat 5ce0525a...24c8d76b -- kernel engine protocol tauri.conf.json capabilities page.rs commands.rs frontends/shell/src Cargo.toml Cargo.lock | wc -c` printed `0`.
   - The added-line grep is in check 1.
3. **A line of the `on_page_load` closure changed.** Untrue. `lib.rs`'s hunks over the piece are `@@ -33,0 +34 @@` and `@@ -608,0 +610,37 @@`; the closure starts at `:271`.
4. **Part B's code, or a Cargo byte, landed before the approval.** Untrue.
   - The approval was filed at 25621ee3, committed 2026-11-28T11:45:24+01:00. Part B's commit 24c8d76b is dated 2026-11-29T15:53:17+01:00.
   - `git diff --stat 5ce0525a f5b29d89 -- <the shell's two Cargo files> | wc -c` printed `0`.
5. **An `unwrap`, `expect`, indexing or `eprintln!` on the apply path, or `setup()` failing on a failed `with_webview`.** Untrue.
   - I grepped `webview_chrome.rs:1-206` for `.unwrap(`, `.expect(`, `eprintln!`, `[ident]`, `panic!` and `?`. The only hit is the doc text at `:86`.
   - The same grep over `lib.rs:610-646` found nothing.
   - `ran.is_err()` writes the not-applied line and does not return `Err` (`:640-642`).
6. **A claim that a key or menu no longer reloads.** Untrue. A grep of the piece's added lines found only the module doc's disclaimer at `webview_chrome.rs:19`.
7. **A `verify-mutation` run called an observation; a mutation named without its commit.** Untrue.
   - The worker's report and this one call `verify-mutation` a run.
   - The worker's mutations name their tree (f5b29d89 plus the uncommitted file, by sha256), and Amendment 18 item 3 records that departure.
   - Mine are named at 24c8d76b.
   - The test doc comments describe mutations and claim no observation.
8. **A §7 overrun not recorded as class 8, or §7 edited; a scope addition not recorded as class 9 before its code.** Untrue (check 3; Amendments 3, 8 and 17 precede their code).
9. **A hash at a branch commit, a bare self-line, or a test-text span on an unmerged branch named without its commit id.** Untrue for Part B. `git diff -U0 f5b29d89...24c8d76b | grep '^+' | grep -nE ':[0-9]+'` printed nothing, and Amendments 17 and 18 cite no test line.

## Check 9. The seams of §10, by the form's tests

The tests are present and green at the head (`rb-14`, all 8 ok). Test names map to U-numbers by D2 and EV-2's names: U-1 `chrome_for_decides…`, U-2 `apply_sets…`, U-3 `a_failed_setting…`, U-4 `the_line_states…`, U-5 `a_line_for_settings_not_reached…`, U-6 `a_failed_read_reads_unread`.

Red under their own mutations:
- **U-1 to U-6:** by `rp-02` to `rp-07` at 5174676a, the observations of record (Amendment 13 item 1).
  - The non-comment changes in src between 5174676a and f5b29d89 are U-7's lines only.
  - Part B changes neither those six tests nor the code they cover (`chrome_for`, `apply`, `seen`, `readback_line`, `log_entry`): the diff's code lines are in `Live`, `reach`, U-7 and U-8 only.
  - So I re-ran only M-U2, in its Part B form, as ordered.
- **U-7, U-8 and U-2 (Part B):** red under their own mutations in check 6.
- **Crate seams.** `with_webview` is `tauri-2.11.5/src/webview/webview_window.rs:2369-2376`; `controller()` is a safe `pub fn` at `mod.rs:180-184`. In webview2-com-sys 0.38.2, `ICoreWebView2Settings3`'s getter is `pub unsafe fn AreBrowserAcceleratorKeysEnabled(&self, value: *mut windows_core::BOOL) -> windows_core::Result<()>` and its setter is `pub unsafe fn SetAreBrowserAcceleratorKeysEnabled(&self, value: bool) -> windows_core::Result<()>` (sed of `bindings.rs:35672-35696` in the registry under `<profile>`). Both match the calls at `:179` and `:186`. `windows-core-0.61.2/src/interface.rs:92` is the safe `fn cast<T: Interface>(&self) -> Result<T>`. E-1 at the port is the only real-shape seam test, and it has not run.

## Check 10. Part B's worker's departures

None of them touches a result in the report:
- Its mutation runs on the uncommitted tree are matched test for test and line for line by mine at the head (check 6).
- Its `kb-05` repeat is set aside by `kb-06`, which holds the two dependencies (check 2).
- Its `npm run verify` timeout under a cargo lock does not recur in my full run at the head (`rb-17`, exit 0).
- Its `cp` reverts, its `timeout` re-runs, its extra `echo $rc`, and its `du` going to the background change no output.
- Its `verify-mutation` default exit 1 is recorded as a run.

## Check 11. The security posture for Part B's diff (ADV-2026-11-29-06 item 2)

- **(a) What `docs/09` covers, read whole** (posture, capability grants, threats, local listening sockets, predicate admission, telemetry): **changes nothing.** Part B sets one WebView2 setting, adds one value to an existing session-log line, and names two crates already in the lockfile. None of `docs/09`'s sections covers browser keys or dependencies.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.** Part B's only `lib.rs` hunk is a comment (`:610-614`). No origin, token or listener code is in the diff.
- **(c) What the page is allowed to call: changes nothing.** The handler list is unchanged, and `capabilities/` and `tauri.conf.json` are unchanged (check 1, `0`). No command is added. The closure runs native code, and nothing of it is exposed to the page.

## Findings

**EV-1 (Evidence; its correction changes code, and the lines are the human's).** The two dependency lines are untargeted, so the Linux and macOS per-target graphs gain the 14 crates and 21 feature nodes listed in check 2.
- Evidence: `rb-03`/`rb-07` and `rb-04`/`rb-08`, normalised in `rb-09-norm-diff-{linux,macos}.txt`; `kb-06`'s `target=null`; wry 0.55.1's `Cargo.toml:307` and `:329`.
- No build of the shell is made off Windows today; the portability directive's boundary table lists native integration as Windows only. So no shipped behaviour changes.
- By ADV-2026-11-29-04 item 7's last bullet, this goes back to the human before E-1's series.
- One possible correction: put the two lines under `[target.'cfg(windows)'.dependencies]`. I expect that to leave `Cargo.lock` byte for byte unchanged and to make all four graphs equal, but I did not verify it: the brief allows no such change in D:/wt/keys.
- A related, unverified note: webview2-com-sys's `build.rs:7` links `advapi32` for every target. So with the untargeted lines, an off-Windows build of the shell may fail to link, and the `cfg(not(windows))` stub's doc (`webview_chrome.rs:201-202`) would then not describe a build that exists. That stub is Part A's, and PORT-3 has not run.

**DOC-1 (Documentation; not the human's wording, the worker's doc comment; words only, no code change).** `webview_chrome.rs:153` calls each listed call `unsafe` as the bindings declare it. But `controller()` is a safe tauri method (`tauri-2.11.5/src/webview/mod.rs:180`), and `cast` is a safe windows-core method (`interface.rs:92`), not a binding. `grep -c` gives 1 for the Old.
- Old: `` each `unsafe` as the bindings declare it ``
- New: `` the binding calls each `unsafe` as the bindings declare them, `controller()` and `cast` safe ``
- Clause check:
  - `CoreWebView2`, `Settings` and the four setters and getters are called in `unsafe` blocks (`:163`, `:169`, `:173`, `:179`, `:186`), and clippy reports no `unused_unsafe`. The key pair is `pub unsafe fn` in `bindings.rs:35672-35696`.
  - `controller()` is a plain `pub fn` and `cast` a plain `fn`, both read above.

**DOC-2 (Documentation; not the human's wording, the worker's Cargo.toml comment; words only).** `Cargo.toml`'s comment says both crates are already in the graph at the versions the lock holds. That is true for the lockfile and the Windows graph, but not for the non-Windows target graphs (EV-1). `grep -c` gives 1 for the Old.
- Old: `both already in the graph at the versions the lock holds`
- New: `both already in the lockfile at those versions and in the Windows build's graph`
- Clause check: `Cargo.lock:5588` is `name = "webview2-com"`, and `windows-core 0.61.2` is at `:5596`/`:5620`. `rb-05` (base, host) holds `webview2-com v0.38.2` once and `windows-core v0.61.2` six times.
- If EV-1 is corrected by a target table, the Old stays true as written and DOC-2 falls away.

**For the run part (not a finding).** The README entry and the suite comment say that both values read back on in the dev build (`source-watch-idle.mjs:157-158`). E-1's series has not run at the head, so that sentence rests on the series.

My departures:
- The M-U7 call and the fmt call each echoed the code instead of ending `exit $rc`.
- The first `du` hold exited 97: it waited past `-MaxWaitMinutes 8` behind pid 36432's turn. I retried it in the same shape with 50, and it exited 0.
- One redirect to `/tmp/x` failed because the path is a directory, and wrote nothing.
- The `cargo tree` runs used `--offline` and added three target variants to the brief's one command.
- No Guardian refusal occurred.
