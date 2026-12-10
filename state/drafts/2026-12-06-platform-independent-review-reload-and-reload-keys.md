**A lead, not gate evidence:** by the human's message before block (vi), item 2, these reports are filed as consults when they are there, and no merge, gate or build waits for them; by the advisor's ruling ADV-2026-12-06-09, item 1, each is a lead.
*Custodian's filing note (2026-12-06): a Claude Platform session's report, filed under the human's message (`state/directives/2026-12-06-the-humans-message-before-block-vi-the-builds-and-fixtures-six-more-platform-runs-and-lab-leads.md`, item 2) and ADV-2026-12-06-09, item 1 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-09-the-humans-six-platform-reports-of-2026-12-06-five-read-and-placed-the-sixth-read-later.md`); a reading and not Authority. It was read for a personal matter before filing (ADV-2026-11-26-07) by a script's screen for the kinds that ruling names and for names, accounts and paths, with every line the screen flagged read; none was a personal matter. Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-06/INDEPENDENT-REVIEW-RELOAD-AND-RELOAD-KEYS-2026-12-06.md` (12502 bytes, sha256 2b8e6141630f0a2812d4f57b9dfa2cadc3b4901cc338aeb55fb25bb9aac701da; modified 2026-12-06T01:22:07Z), named in that folder's INDEX.md (2866 bytes, sha256 c9d08a588b1b567018fbbfea967705fef9bf448d9c94873c707dad1fb5f7c19f) as run 4: session sesn_014M7FUJCZSiyH6jjVNVUui7, agent spatial-ide-indipendent-reviewer-agent (claude-fable-5-2, effort high), US$ 5.50, 681 s active, ended on end_turn. Main was at 4c949646 and release/v0.2 at 7402b645 when the runs started (INDEX.md); the commits it read are those its own first lines name. The file's own provenance paragraph comes first under its title; below the rule the file is unchanged, byte for byte, but for one span: in its line 7 the repository owner's account name is written `<owner>`, as this repository's records mask it; the size and sha256 above are of the file as received. It is a review of open pieces. The advisor has read it whole (ADV-2026-12-06-09, item 4): each finding becomes a correction only after one confirming read by this project's reviewer, reading only, and the advisor's ruling on that read. It is filed under state/drafts/, not state/consults/: of its 7 rooted path:line cites, 1 do not hold on main as written (0 into files absent from main, 1 past a file's end, by my script's count), cites into a branch's or the release's files; state/drafts/ is where such cites stay advisory.*

---

# Independent review of the reload piece and the reload keys, 2026-12-06 (Cowork chat)

Provenance. An independent agent on the Claude Platform (claude-fable-5-2, effort high; agent `spatial-ide-indipendent-reviewer-agent` version 3, the agent's own system prompt) cloned the public repository in a fresh cloud sandbox and worked at the commits its first lines name (main was 4c949646 when the run started). It changed nothing outside its sandbox, pushed nothing, opened nothing. The Cowork chat started the session (sesn_014M7FUJCZSiyH6jjVNVUui7) through the platform API at 2026-12-06T00:34Z at the human's request and fetched the agent's final message verbatim; nothing below the rule is edited. The session ended on `end_turn`: cost US$5.50 of a US$11.00 limit, 681 active seconds, 1 agent message(s) of which the last is filed. The request is in `REQUESTS.md` (run 4). The report below the rule: 11452 bytes, sha256 532158020d6686b3ee6e2733b2c7362efb094cf811a5047cdd0524dbb62e20e4. It is a reading and a lead, not a gate and not a ruling.

---

**Repository:** <owner>/spatial-ide. **Pull requests:** none relied on; branches fetched. **Piece 1:** `cut/reload-ends-the-old-pages-opens` @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645, base ca57685263df8628e1b6d452e1423319a30b6596. **Piece 2:** `cut/reload-asking-first-or-off-in-the-installed-build` @ bed1709a720b611903a833a60728b52905778d05, base 5ce0525a. Forms read from origin/main @ 4c949646.

Piece 1 adds `page.rs` (page bookkeeping, end thread, open gate), a `Started` arm and command wiring. Piece 2 sets two WebView2 settings from `setup()` by `cfg!(debug_assertions)`.

**Verdict.** No Correctness finding in either piece. Piece 1 has one Evidence finding I would close before merge. Piece 2's code does not block, but bed1709a is not a merge candidate: its user-facing texts contradict the code and its ruled steps are still owed.

Nothing was built or run. Gaps are listed at the end.

## 1. The reload piece (5ce0525a)

### Correctness
None found.

### Evidence

**E-1 (confirmed by reading). `open_project`'s recording of the reopened name is executed by no test.**
- Where: `frontends/shell/src-tauri/src/commands.rs:255-259`.
- The 14 unit tests call `Pages::settle` directly (`page.rs:809-811`, `:951-953`, `:1300-1305`) and never the command.
- E-1's ended open comes from `openPath` → `open_dataset` (`frontends/shell/e2e/project.mjs:400-414`). Nothing reloads after its `open_project`, and no other suite reloads after a reopen.
- Failing case: make `name` always `None` at `:255-258`. Every unit test and E-1 stay green. Open project → Ctrl+R → open project is then refused `skp.project_open_elsewhere`: the entry pushed at `kernel/src/project/mod.rs:870-877` keeps its lock because the end never closes that dataset.
- That is the form's §0.1 fault for a project the old page "reopened", and reviewer.md item 8 asks for one end-to-end test from the real shape.
- Smallest close: after E-1's admitted reopen, reload once more and reopen; expect `admitted`.
- Also unexecuted, with lower consequence: `commands.rs:173` (`forget`), the `cancel` command's call into `Pages::cancel`, and the two `Settled::Current` poll conditions.

### Documentation

**D-1 (confirmed).** `frontends/shell/e2e/README.md:846` now describes E-1 and still ends "The recorded mutations are in the file's header". `project.mjs` has no M-E1 entry; its only E-1 strings are at `:395` and `:505`.

### Notes

- **N-1 (confirmed).** U-12 does not exercise the late close. The end's cancel reaches the key registered at `mod.rs:709`, so the held reopen normally returns cancelled and frees its own lock; `page.rs:1306` is then skipped. U-2 covers the late close.
- **N-2 (confirmed), for (c).** Two calls of the end are process-wide: `publishes.cancel_all()` (`page.rs:497`) cancels every registered publish, and `host.cancel(key)` (`page.rs:491`) hits the kernel's one key registry. Today only the main page registers either. ADR-037's "kernel-side client scope" bullet names opens only.
- **N-3 (suspected; dev and measure builds only).** `commands.rs:95-99` starts the pool poll after `settle` with nothing tying the two. A `Started` in between lets the end's `stop_poll` (`page.rs:503`) run first, leaving a poll for a closed dataset. I did not confirm how that task ends.

### Checked, no finding

**(a) Races.**
- `settle` and `page_started` change state in one critical section (`page.rs:312-327`, `:376-381`).
- An open admitted under an ended page holds the gate until it settles and its late close is counted (`:274-275`, `:321`). A gate waiter of an ended page is cancelled at its next read (`:269`).
- The `Pages` mutex is held across no kernel call, wait or spawn; the temporary guard at `:478-484` drops before the first cancel.
- A save in flight: its check is under the `saved` mutex (`mod.rs:304-311`), and the end's `release_ended` follows its close on the same thread, so it waits for the save and then frees the lock.
- The end calls `close_dataset` with no binding lock held, so it adds no nesting against the catalog, the generations or the watch latch (`kernel/src/skp.rs:1614-1675`).
- The page mints keys with `crypto.randomUUID`, so keys do not collide across pages.
- The named residuals (a command begun after `Started`; the (d) window) are as the form states them.

**(b) What stays held.**
- Project lock: freed (U-1, U-2).
- Watch: removed by the close.
- Session-history record: stays until exit, as ADR-037 §8 says and as after any close.
- Publish: the token is cancelled, and `cancel_all` sets no lasting flag (`publish.rs:1183-1187`). What a cancelled publish leaves in its staging folder I did not read.

**(c) Whose opens.** `names` gains entries only at `page.rs:317`; the hook filters on the pinned label (`lib.rs:271-278`). The end closes no open that did not come through these two commands.

**Block-on-sight and declared-unchanged.** The diff is the 8 scoped files. No kernel, engine, protocol, Cargo, config or capabilities change. The `Finished` arm is untouched. The hook path has no `unwrap`, `expect`, indexing or `eprintln!`.

**(e) Changed tests.**
- `project.mjs`: the twelve existing steps are unchanged. `dropFolders` gains `FOLDER_FOUR` (setup). E-1 is appended.
- U-1 to U-12: each would fail under its named mutation, by reading. What they would still pass on is E-1 above and N-1.

## 2. The reload keys (bed1709a)

### Correctness
None found in code.

### Evidence

**KE-1 (confirmed; the form's §4 discloses the gap). No automated test fails if the installed build keeps both settings on.**
- Failing case: change `frontends/shell/src-tauri/src/lib.rs:616` to `chrome_for(true)`, or drop or swap the two setter calls in `reach` (`webview_chrome.rs:169`, `:179`). U-1 to U-8 run neither `reach` nor `lib.rs`.
- E-1 runs the dev build, where the expected `on/on` is WebView2's default, so it passes with no setter called.
- E-1 therefore shows that the settings were reached and the getters answered. It does not show "set".
- ADV-2026-11-29-16 item 6 orders one read of `off off` from a measure build. It is not on the branch and no amendment declares it.

**KE-2 (confirmed). E-1's "since launch" is not established.**
- Where: `frontends/shell/e2e/source-watch-idle.mjs:132-141` takes the newest `session-*.log` by mtime under the suite's own `LOCALAPPDATA`. `:351` checks only `launched`.
- The reload piece's form (§0.4) says that folder is shared with other runs and the human's sittings.
- Failing case: this launch's log is not the newest there, or not there. The step then judges another run's line: green on an earlier dev run's line, or red on an installed build's `off off`.
- Fix: require the file's stamp to be at or after the launch.

### Documentation

**KD-1 (confirmed; blocks a merge of this head). Two texts say Part B is not built.**
- `KNOWN-LIMITATIONS.md:561-563` says the build "makes no change to Ctrl+R and F5" and gives the installed line as `accelerator_keys=unread`.
- ADR-037 Amendment 1 (from `:195`) says in item 1 that (iii) is not built, in item 2 that the shell "makes no call for the key setting", and in item 5 that the e2e line reads `unread`.
- The code at this head casts and sets the key (`webview_chrome.rs:167`, `:177-191`), and the same commit's e2e README gives the off arm as `off off`.
- ADV-2026-11-29-16 item 4 places the words commit after this head; it is still owed.

**KD-2 (confirmed).** The form on main ends at Amendment 21, which still reads "no commit changes the two lines". The human's approval of ADV-2026-11-29-15 is filed (2026-12-05), and bed1709a is named only in `state/CUT-STATE.md`.

### Notes, for (d)

- **Settings and cfg.** Two settings change: `AreDefaultContextMenusEnabled` and, through a cast to `ICoreWebView2Settings3`, `AreBrowserAcceleratorKeysEnabled`. Both take `cfg!(debug_assertions)`: on in a debug build, off otherwise. `reach` is `#[cfg(windows)]`; off Windows a stub writes `not-applied` at each start. `AreDevToolsEnabled` is not touched.
- **Development build.** It sets both to on, which is the default, so reload and the DevTools keys stay. The e2e suites reload with `page.reload()`; none presses a key or right-clicks.
- **Measure build.** It has no `debug_assertions`, so it gets `off off`. Its harness reloads over CDP, which I take to be unaffected; not run.
- **App keys.** The registry binds Ctrl+B, I, J and K, bare N and S, and `/`. No file under `frontends/shell/src` changes. Whether WebView2 still delivers those chords to the page with the keys off is the runtime's behaviour. No test presses one in a non-debug build, and the human's row (Ctrl+R, F5, right-click) has no app chord. I would add Ctrl+K and Ctrl+J to it.
- **First document.** The settings are set after the window has been asked to navigate. Amendment 1 item 5 leaves open whether they apply to that document, which is normally the only one. If they do not, the first Ctrl+R still reloads.
- **Lockfile.** Against f5b29d89, the shell's `Cargo.lock` gains two names in the shell package's own list (`:4233-4234`). No package is added, no version or checksum changes, and the root lock is untouched. `Cargo.toml:109-114` puts both lines under `[target.'cfg(windows)'.dependencies]`, the only such table. 24c8d76b..bed1709a changes `Cargo.toml` alone, so the lock is byte-identical for the untargeted and the Windows-only forms. The diff therefore cannot show a per-platform effect.

### Changed tests

- `scripts/plan/cfg-boundary.test.mjs`: counts only. 19 → 24 sites, 7 → 8 files, plus one map entry of 5 for `webview_chrome.rs`. What it asserts is unchanged; allowed by name in Amendment 8 item 3. Five non-test cfg forms stand at `webview_chrome.rs:21`, `:125`, `:133`, `:157`, `:203`.
- `source-watch-idle.mjs`: existing steps unchanged; E-1 inserted before W1.
- U-1 to U-8: each fails under its named mutation, by reading. KE-1 is what they pass on.

**Block-on-sight and declared-unchanged.** Nine files, all in Scope as amended. No `on_page_load`, `page.rs`, `commands.rs`, `frontends/shell/src/**`, config or capabilities change. The Cargo bytes follow the filed approvals; bed1709a is dated after the approval's filing.

## What I would run

- Piece 1: `cargo test --locked` in `src-tauri`, then the E-1 mutation above, then `project.mjs` with the second reload added.
- Piece 2, per platform: `cargo metadata --locked --filter-platform` for x86_64-pc-windows-msvc, x86_64-unknown-linux-gnu and aarch64-apple-darwin at f5b29d89 and bed1709a, diffing packages and features.
- Piece 2, Windows: `cargo tree --locked -e features -i webview2-com` and `cargo build --locked`.
- Piece 2, off Windows: `cargo check --target x86_64-unknown-linux-gnu`. No CI job compiles that arm.
- Piece 2: `node --test scripts/plan/cfg-boundary.test.mjs`, the push runs at bed1709a, and a measure build reading the `off off` line.

## Gaps (cost)

- **Rulings.** I read ADV-2026-11-29-16, the draft ADV-2026-11-29-15 and the human's message whole. The other cited rulings I took through the forms' amendments.
- **Project rules.** CLAUDE.md, AUTONOMY.md and docs/ beyond ADR-037 were not read; reviewer.md only at its checklist.
- **Crate sources.** wry, tauri and webview2-com are not in the tree. `Started` coming from `ContentLoading` and `with_webview` running inline are unverified by me.
- **Not read.** The publish cancel path's cleanup, the page's own close effects, and `pool_poll.rs` beyond its signatures.
