# The reload keys at bed1709a: the reviewer's narrow read of the Windows-only table (ADV-2026-11-29-16 item 4; no verdict)

*Filed by the custodian: the reviewer's hand-back for its narrow read of bed1709a720b611903a833a60728b52905778d05, the one commit of ADV-2026-11-29-16 item 4 (`frontends/shell/src-tauri/Cargo.toml` alone), made in D:/wt/keys after the commit's three runs were green. It gives no verdict and no gate-log row. Its first line says HOLDS, and it says DOC-2 and D-A fall away; by that item, the advisor's one ruling on the words is next. By the facts script, the reviewer's records run from 2026-12-05T18:32:31.118Z to 2026-12-05T18:37:12.323Z (54 on claude-opus-5-5); its tool calls were 50 Bash, 16 Read, 1 SubagentHandback; its calls that name the main checkout, by how the script finds them: 25 by cwd, 1 by input.message (cwd: the main checkout only as the working folder its shell started in; input.message: the hand-back's own text, which names the checkout to say nothing there was read). Its hand-back is below as received, with the harness indent removed: 14384 bytes, sha256 d04e5d79a847c30247179a80418aa83c6b026286c9aac8ee7ae7861e4f939061. Its logs are in D:/wt-data/keys-narrow (rn-01 to rn-14), outside the repository.*

---

NARROW READ: HOLDS — cut/reload-asking-first-or-off-in-the-installed-build @ bed1709a720b611903a833a60728b52905778d05: on Windows, Linux and macOS no crate is added, no crate changes its version, and no Cargo feature is added in a build of the shell; DOC-2 and D-A fall away.

This read gives no verdict and no gate-log row. Nothing below is a quotation unless it is marked verbatim; everything else is paraphrase. Logs are in D:/wt-data/keys-narrow (rn-01 to rn-14). No earlier log was overwritten.

## Check 1. The commit

HEAD is bed1709a, its only parent is 24c8d76b, and the porcelain was empty at the start and at the end.

The script is `D:/wt-data/keys-narrow/rn-01-check1.js`, run with `node` and written to `rn-02-check1.txt`, exit 0. It is a short script file, not a `node -e` one-liner, because the table header contains single quotes. How it works:
- It reads `git diff --numstat`, `git diff -U0` and both blobs of `frontends/shell/src-tauri/Cargo.toml` with read-only `git -C D:/wt/keys`.
- **q1:** the numstat has exactly one line, and that line is `7 5 frontends/shell/src-tauri/Cargo.toml`.
- **q2:** the five `-` lines equal, in order, the `+` lines left after removing the blank line and the table header.
- **q3:** the header appears once in the head. Everything after it, up to the end of the file, is exactly those five lines.
- **q4:** the script rebuilds the head from the parent: it cuts the five lines at their place, then appends a blank line, the header and the five lines. The result equals the head blob byte for byte. Neither blob contains a CR.

Output, verbatim:
```
q1 Cargo.toml alone, +7 -5: true
q2 five moved lines == five removed lines, same order: true
q3 new table holds exactly those five lines: true
q4 no other line changes (parent minus five, plus blank+header+five == head, byte for byte): true
info: removed block starts at parent line 69 ; header at head line 109 ; CR bytes present: false
```

The commit diff is byte-identical to the worker's `kx-02-move.diff` (both sha256 e61da1ab…1fd61). The worker's `kx-02-move.log` reports that the block moved from line 69, rc 0.

## Check 2. The lockfiles

`git rev-parse <rev>:Cargo.lock` gives the root blob a93f54e593064c1c3e2e3e7faf27466081526664 at f5b29d89, 24c8d76b and bed1709a alike.

The shell lockfile's blob is a2194252… at f5b29d89 and e31b18837a78095475e8a894f6f00b541b390021 at both 24c8d76b and bed1709a, so the commit does not touch it. The diff from f5b29d89 to bed1709a over both lockfiles, whole (numstat 2 and 0, shell lockfile only):
```
diff --git a/frontends/shell/src-tauri/Cargo.lock b/frontends/shell/src-tauri/Cargo.lock
index a2194252..e31b1883 100644
--- a/frontends/shell/src-tauri/Cargo.lock
+++ b/frontends/shell/src-tauri/Cargo.lock
@@ -4230,6 +4230,8 @@ dependencies = [
  "tauri-plugin-dialog",
  "tauri-plugin-opener",
  "tokio",
+ "webview2-com",
+ "windows-core 0.61.2",
 ]
 
 [[package]]
```

The hunk sits in the `[[package]]` block `name = "spatial-ide-shell"`, which I read at the head. It only lists the shell's own two new direct dependencies. It adds no `[[package]]` entry and changes no version or checksum. The lock already holds `webview2-com` 0.38.2, and `windows-core` 0.61.2 beside 0.62.2.

## Check 3. The resolved graphs at the head

- **Disk before the hold:** C: 50225 MB, D: 60672 MB, both above their floors.
- **The hold:** one Bash call ran `rn-03-resolve.sh` (sha256 34bc3db6…891f) from `D:/wt/keys/frontends/shell/src-tauri`. The hold printed MACHINE_HOLD and the release printed MACHINE_RELEASED, and the call exited 0.
- **The commands:** each was `timeout 300 cargo tree --locked --offline -e features`, with `CARGO_TARGET_DIR=D:/wt/keys-target`, the TMP and TEMP of my log folder, and `NO_COLOR=1`.
- **Exit codes:** every exit code was 0 (`rn-09-rc.txt`) and every `.err` file is 0 bytes.
  - `--target x86_64-pc-windows-msvc` → `rn-04-tree-windows.txt` (3707 lines), sha256 7f06dda7…0374
  - `--target x86_64-unknown-linux-gnu` → `rn-05-tree-linux.txt` (4288 lines), sha256 cb998853…6d1a
  - `--target aarch64-apple-darwin` → `rn-06-tree-macos.txt` (4170 lines), sha256 ff9436cb…2d28
  - `--target all` → `rn-07-tree-all.txt` (8320 lines), sha256 e4799d5e…b89d
  - no `--target` (the host) → `rn-08-tree-host.txt` (3158 lines), sha256 00d3a780…f262
- **After the resolves** (`rn-10-post.txt`): HEAD bed1709a and `porcelain:[]`. The shell lockfile's sha256 is e6f1868de0576b49ced0193a5207f9e4f424295ab387db774753ba1225c0bf3c and the root lockfile's is 44e10a8cc5b0d246ff370778d9fb825dd0bab7fa123c2e5a6bead30020889de2, both equal to the brief's. Cargo changed neither lockfile.
- **Match with the measurement:** the host, all-targets, Linux and macOS trees have the same sha256 as the measurement's `km-03-features-{host,all,linux,macos}.txt`, as its report lists them. I compared hashes only and did not read the km files. The committed form therefore resolves byte for byte as the measured working tree did.

## Check 4. Against the base

- **The base files:** I rest on rb-05 to rb-08 and made no new base.
  - My read part's check 2 records how they were made: f5b29d89's two shell Cargo files were put in place, everything else was at 24c8d76b, and every `.err` was empty.
  - `git diff --name-only f5b29d89 bed1709a` lists only the six known paths. No other manifest or lockfile changes between base and head, so those files stand for f5b29d89.
  - The tree files themselves match: `rn-05` is byte-identical to `rb-07` and `rn-06` to `rb-08`. My normalisation of rb-05 to rb-08 also gives exactly the sets in `rb-09-norm-base-*` (`rn-14-xcheck2.txt`). rb-09 had stripped ` (proc-macro)` and kept the root line, which explains why rn-13's first, stricter cross-check printed false.
- **The Windows base:** the host is x86_64-pc-windows-msvc. `rustc -vV` prints `host: x86_64-pc-windows-msvc`, and my read part's table names the host the same way. So the Windows base is rb-05.
  - Raw lines cannot be compared for Windows. With an explicit `--target`, cargo tree prints host-kind units (build scripts, proc-macros) as separate expanded nodes, so `rn-04` has 3707 lines against `rn-08`'s 3158.
  - The sets are unaffected: `rn-04` and `rn-08` have identical sets. I also ran the like-for-like host pair (`rn-08` against `rb-05`).
- **The method** (`rn-11-compare.js`, output `rn-12-compare.txt`, exit 0):
  - Each line is stripped of its tree glyphs and a trailing ` (*)`. The root line and the `[build-dependencies]` and `[dev-dependencies]` section lines are dropped.
  - Each node line is then parsed into one of three sets: crate names; crates as name@version (from `<name> v<ver>`); and feature nodes (`<name> feature "<f>"`).
  - A fourth set attributes each feature to a version: for each expanded (non-`(*)`) feature node, the version is that of its same-name package child.
  - Comparison is set against set, so a line that only moves under a new parent changes nothing. No line was left unparsed.
  - Control: an in-memory copy of rb-07 with a fake crate and feature added is reported as one crate added, one feature added and one versioned feature added.
- **Results** (added and removed, head against base):
  - Windows (`rn-04` against `rb-05`): names 374/374, crates 396/396, features 895/895, versioned features 946/946; 0 added, 0 removed in every set.
  - Host like-for-like (`rn-08` against `rb-05`): the same sets, all 0. The raw difference is only the two edges from the shell, `├── webview2-com feature "default" (*)` and `├── windows-core feature "default" (*)`.
  - Linux (`rn-05` against `rb-07`): 464 crates, 1043 features, all 0; the raw files are byte-identical.
  - macOS (`rn-06` against `rb-08`): 397 crates, 993 features, all 0; the raw files are byte-identical.
  - All targets (`rn-07` against `rb-06`): 588 crates, 2080 features, all 0. The raw difference is the same two edges, and `rn-07` is byte-identical to the worker's `kx-03-tree-all.txt`.
  - On Windows the shell still takes both crates directly. In `rn-04` both are depth-1 children of the shell, with 1 line of `webview2-com-sys v`, 1 of `webview2-com v0.38.2` and 6 of `windows-core v0.61.2`. In `rn-05` and `rn-06` each count is 0.

Windows: no crate is added.
Windows: no crate changes its version.
Windows: no Cargo feature is added in a build of the shell.
Linux: no crate is added.
Linux: no crate changes its version.
Linux: no Cargo feature is added in a build of the shell.
macOS: no crate is added.
macOS: no crate changes its version.
macOS: no Cargo feature is added in a build of the shell.

## Check 5. What falls away

- **DOC-2:** its Old is still in Cargo.toml, once (`grep -c` gives 1), in the comment directly above the two lines in `[target.'cfg(windows)'.dependencies]`. It is now true for every graph:
  - The lines take part only in Windows builds. There, and in the all-targets resolve, both crates were already in the base graph at the lock's versions: `rb-05` holds `webview2-com v0.38.2` and `windows-core v0.61.2`, and the head adds no crate.
  - The Linux and macOS graphs take neither line and are byte-identical to the base, so no graph is described wrongly.
- **The three comment lines:** the commit carried them with the two lines, in order, as the architect's note under DOC-2 asked (check 1, q2 and q3). The measurement's move had left them above `spatial-kernel`; this commit does not.
- **D-A:** its Old is still in `webview_chrome.rs`, once (`grep -c` gives 1), on the doc of the `#[cfg(not(windows))] fn reach` stub. Verbatim:
```
/// `webview-chrome not-applied` at `error` at each start; the shell's CI builds it on Windows only.
```
  - Under the target table, an off-Windows build no longer takes `webview2-com-sys`, or its `advapi32` link, from the shell's own lines: `rn-05` and `rn-06` hold 0 lines of `webview2-com-sys`.
  - Both crates are used only inside `#[cfg(windows)] fn reach` (the two `use` lines are the only uses in the shell's `src/`), so the gating matches the code.
  - The off-Windows graphs equal Part A's base. Whether the shell builds off Windows at all is unchanged by this piece and still unmeasured (PORT-3).

DOC-2 falls away: the target table limits the lines to Windows, where both crates were already in the graph at the lock's versions, and the Linux and macOS graphs are identical to the base.
D-A falls away: the shell's own lines no longer bring `webview2-com-sys` or its `advapi32` link into an off-Windows build, so that build is Part A's base graph again.

## Check 6. The push's CI

`gh run list --commit bed1709a… --json …`, run from D:/wt/keys, exit 0. All three runs are completed:
- Ported notices, 47552707796, success
- Rust fmt, 47552707730, success
- Product CI — shell, 47552707819, success

## Findings

None of Correctness, Evidence, Architecture or Documentation on bed1709a. Nothing must be fixed before the merge on this commit's account, and I propose no change.

Not findings, for the record:
- My read part of 2026-11-29 (check 2) describes rb-09's normalisation as stripping the tree glyphs and `(*)` and sorting. In fact rb-09 also stripped ` (proc-macro)`, kept unique lines and kept the shell's root line (`rn-14-xcheck2.txt`).
- The measurement report's departure note says the rb-09 lists do not keep the root line. They do keep it.
- Neither note bears on any result. Both are filed records, so neither is changed here.

## Files read and commands run (each with its exit code)

- **Commands, in order:**
  1. HEAD and porcelain check, with `ls` of the log folder: 0
  2. `stat` and `sha256sum` of the five ref files (sizes and hashes equal the brief's): 0
  3. `grep` for the sections in the reviewer and architect read parts: 0 and 0
  4. `git diff` 24c8d76b to bed1709a, its `--numstat` and `git log -1`: 0
  5. `git diff` f5b29d89 to bed1709a on both lockfiles, `rev-parse` of both lockfiles at the three revs, and `--numstat`: 0
  6. `git show` of the head shell lockfile through awk: 0
  7. Writing rn-01: 0. Running it into rn-02: 0
  8. `ls` and `cat` of the kx files and the base tree listing: 0
  9. `df -m /c /d` (C: 50225, D: 60672) and `rustc -vV` (version and host only, no build): 0
  10. Writing rn-03: 0
  11. The hold call with rn-03 (five cargo tree commands, each 0; post-check 0; release): 0
  12. `ls`, `wc` and `git diff --name-only` f5b29d89 to bed1709a, and `sed` of rn-04's head: 0
  13. Writing rn-11: 0. Running it into rn-12: 0
  14. rn-13 cross-check and `sha256sum` of the trees: 0
  15. An unlogged `node -e` set-difference against rb-09-norm-base-host: 0
  16. rn-14: 0
  17. `grep` for the DOC-2 and D-A Olds and the cfg lines: 0
  18. `grep` for crate uses in `src/*.rs`, and `sed` of `webview_chrome.rs`'s head: 0
  19. Hash of the commit diff against `kx-02-move.diff`, and `grep` of the lock versions: 0
  20. `gh run list`: 0
  21. Final HEAD, porcelain and df, and `sha256sum` of rn-*: 0
- **Disk at the end:** C: 51697 MB, D: 60280 MB. HEAD is bed1709a and the porcelain is empty.
- **Files read with Read:**
  - the five ref files (ADV-2026-11-29-16 and -15 and the measurement report whole; the reviewer's read part checks 1 and 2 and its findings; the architect's read part DOC-2 and D-A, with lines 200 to 247)
  - `frontends/shell/src-tauri/Cargo.toml` whole
  - `webview_chrome.rs` around `reach` and its stub
- **Files read in D:/wt/keys-logs:** kx-02-move.js, .log and .diff; kx-03-rc.txt; kx-03-tree-all.txt and .err; kx-04-msg.txt; rb-05 to rb-08 (.txt and .err); rb-09-norm-base-*. The file listing showed rb-01 to rb-04 and rb-10 to rb-19 by name; I did not open them.
- **My logs:** D:/wt-data/keys-narrow/rn-01-check1.js, rn-02-check1.txt, rn-03-resolve.sh, rn-04 to rn-08 (.txt and .err), rn-09-rc.txt, rn-10-post.txt, rn-11-compare.js, rn-12-compare.txt, rn-13-xcheck.txt, rn-14-xcheck2.txt.
- **Departures:**
  - Check 1's script is a file run by `node`, not a `node -e` one-liner.
  - `rustc -vV` was run to show the host triple.
  - Command 15 was a `node -e` diagnostic whose output was not logged; rn-14 repeats it, logged, over all four bases.
  - Nothing under C:/dev/spatial-ide was read, and no transcript or task output file was opened.

REPORT PATH: state/consults/gates/2026-12-05-reload-asking-first-or-off-in-the-installed-build-windows-only-table-narrow-read-at-bed1709a-reviewer.md

No call was refused.
