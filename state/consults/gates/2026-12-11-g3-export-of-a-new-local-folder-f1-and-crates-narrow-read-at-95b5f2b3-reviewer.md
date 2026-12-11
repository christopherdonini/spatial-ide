# G3: the reviewer's narrow read of F1 and the crates commit at 95b5f2b3: it holds; no finding

*Filed by the custodian. The report of the reviewer (Opus) on F1's commit a7121c21 and the crates commit 95b5f2b3, each by itself, its narrow read under ADV-2026-12-10-43 item 3 and ADV-2026-12-10-36 item 1; its scripts and controls under its own data folder; one build in a shared hold; no mutation of the tree; by the facts script its first call was at 2026-12-10T23:59:04.284Z and its last at 2026-12-11T00:12:32.600Z, on claude-opus-5-5 alone, its calls Bash 42, SubagentHandback 1; the 21 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-11T00:13:25Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (15785 bytes, sha256 87dbb075fe6b80c79ef8527df49c04da557c1f948245fe41dfb27f176f4fe682). Nothing is changed.*

*Gate-log row 1065, PASS WITH NOTES (it holds; one thing seen and not counted).*

---

G3 F1 AND CRATES NARROW READ AT 95b5f2b3a7523e45ffbc44fbbaabe6ec8df12620: HOLDS; F1 equals its fence: yes; comment lines alone: yes; the removal and nothing else: yes; builds with the locked versions: yes; findings: 0, of which before the merge: 0; reviewed cut/g3-export-of-a-new-local-folder @ 95b5f2b3a7523e45ffbc44fbbaabe6ec8df12620

N = 481703f8d441b9dc5909e77be68eb427cb8fff75, F = a7121c21ad79baba44d9a8e9f1e29aaaa9ef8e77 (parent N), C = 95b5f2b3a7523e45ffbc44fbbaabe6ec8df12620 (parent F). I confirmed the parents with `git log --format='%H %P'`.

Start checks:
- All 9 files listed in ref/SIZES.txt match it by size and sha256.
- HEAD printed C. `ls-remote origin refs/heads/cut/g3-export-of-a-new-local-folder` printed C. The porcelain was empty. The branch was cut/g3-export-of-a-new-local-folder.
- df -h at the start: D: 34G available, C: 46G available.

## 1. F1's commit F, by itself

Script: D:/wt-data/g3-nr2-1211/rv/n-01-f1.mjs. Log: n-02-f1.log, rc 0.
- It takes Old and New from the two fences under "Old:" and "New:" in section 7 of ref/nr-at-481703f8-reviewer.md, my own report. It does not take them from f1-pair.json.
- It applies the pair to `git show N:kernel/src/permission/grant.rs` and compares the result with `git show F:...` as raw bytes.
- It reads f1-pair.json only afterwards, to compare it with the fences.

Output, whole:
```
PASS no CR in nr-at-481703f8-reviewer.md
PASS section 7 found at offset 10090..12478
Old 292 B, 3 lines; New 315 B, 3 lines
PASS exactly one Old and one New fence in section 7
grant.rs at N: 34554 B, Old occurs 1, New occurs 0
PASS Old once and New absent at N
PASS N with the pair applied equals F byte for byte (34577 B)
diff --name-only N F: ["kernel/src/permission/grant.rs"]
PASS diff names grant.rs alone
PASS f1-pair.json holds one pair, in grant.rs, equal to the fences
diff -U0 N F: added 2, removed 2, non-comment 0
PASS every added and removed line is a comment line
word prepare: comment=false :: .unwrap_or_else(|e| panic!("prepare #{i} refused despite immediate consumption: {e}"));
PASS no comment line of grant.rs at F names prepare as a word
PASS control: comment detector
PASS control: word test
PASS control: N unchanged does not equal F
ALL-PASS
```

Answers:
- **The pair equals its fence.** N with my section 7 pair applied (Old to New) equals F byte for byte.
- **One file.** `git diff --name-only N F` lists `kernel/src/permission/grant.rs` alone.
- **f1-pair.json** equals my fences.
- **Comment lines alone.** Every added and removed line of `git diff -U0 N F` is a comment line: 2 added and 2 removed. The pair's middle line is unchanged, so git shows 2 and 2, not 3 and 3.
- **The word `prepare`.** No comment line of grant.rs at F names `prepare` as a word (regex `\bprepare\b`). The one remaining hit is the panic text in the D1 test. That is code, not comment, and ADV-2026-12-10-43 item 4 leaves it as it is.
- **Line widths.** The added lines are 95 and 120 columns wide by awk. The 120-column line stands under ADV-2026-12-10-43 item 2.
- **Place.** The change is inside `mod tests`, in the doc of `prune_expired_keeps_a_long_lived_set_under_the_ceiling_across_many_more_grants_than_it_holds`. It is not compiled into any non-test build.

The whole diff N..F is saved as n-03-diff-NF.txt (one hunk, which shows the pair).

## 2. The crates commit C, by itself

### (a) The removal and nothing else: yes.

Script: n-04-crates.mjs. Log: n-05-crates.log, rc 0. It reads only F and C, by `git show` and `git diff`. It parses both sides' `[[package]]` tables of the lockfile (name, version and dependencies; every other field compared as raw text), and the lock header.

Output, whole:
```
diff --name-only F C: ["frontends/shell/src-tauri/Cargo.lock","frontends/shell/src-tauri/Cargo.toml"]
PASS diff names the shell Cargo.toml and Cargo.lock alone
numstat F C:
0	2	frontends/shell/src-tauri/Cargo.lock
0	5	frontends/shell/src-tauri/Cargo.toml
Cargo.toml at F: 7044 B, removal block occurs 1; at C 6748 B
PASS the three comment lines and the two dependency lines stand once at F
PASS Cargo.toml at F minus those five lines equals C byte for byte
PASS crates-pair.json equals the removal read from the diff
PASS no getrandom or hex key left in Cargo.toml at C
PASS lock has no CR
PASS lock has no CR
packages F=603 C=603
PASS lock header (before the first [[package]]) equal
PASS name@version keys unique on both sides
added: [] removed: []
PASS no crate added
PASS no crate removed (both are still pulled in by others)
PASS no version of any crate changed (the name -> versions map equal)
PASS package order equal
deps changed: spatial-ide-shell@0.1.0 removed ["\"getrandom 0.3.4\"","\"hex\""] added []
PASS every package entry equal (source, checksum, all fields) except spatial-ide-shell@0.1.0, which loses exactly "getrandom 0.3.4" and "hex"
getrandom versions: ["0.2.17","0.3.4","0.4.3"] hex versions: ["0.4.3"]
at C, getrandom@0.2.17 is a dependency of 3: ["const-random-macro@0.1.16","redox_users@0.5.2","ring@0.17.14"]
at C, getrandom@0.3.4 is a dependency of 6: ["ahash@0.8.12","rand_core@0.9.5","spatial-data-plane@0.0.0","spatial-kernel@0.0.0","spatial-skp@0.0.0","tauri@2.11.5"]
at C, getrandom@0.4.3 is a dependency of 3: ["jobserver@0.1.35","tempfile@3.27.0","uuid@1.24.0"]
at C, hex@0.4.3 is a dependency of 4: ["serde_with@3.21.0","spatial-data-plane@0.0.0","spatial-skp@0.0.0","zbus@5.18.0"]
PASS control: the shell entry differs between F and C
ALL-PASS
```

In so many words: `git diff F C` is the removal and nothing else.
- **Cargo.toml.** The diff removes exactly the three comment lines and the two dependency lines `getrandom = "0.3"` and `hex = "0.4"` from frontends/shell/src-tauri/Cargo.toml. F minus those five lines equals C byte for byte.
- **Cargo.lock.** The only change in frontends/shell/src-tauri/Cargo.lock is the shell's own `dependencies` list losing `"getrandom 0.3.4"` and `"hex"`.
  - No package is added or removed.
  - No version, source or checksum changes.
  - The order and the header are unchanged.
  - That is what cargo writes when a direct dependency is removed and the crate stays in the graph through others.
- **Items 1, 2 and 5 of the draft.** Both hold, and no other manifest, lockfile or CI file is touched. Item 4 (any other lock change) did not arise.
- **No source use left.** `git grep` at C over frontends/shell/src-tauri for `getrandom`, `hex::`, `use hex` and `extern crate hex` finds hits in Cargo.lock only, none in the shell's sources (n-11-grep-uses.txt). That matches the commit message's "unused".

The whole diff F..C is saved as n-06-diff-FC.txt. It is the 2-line lock hunk in the shell entry and the 5-line Cargo.toml hunk, as quoted in the worker's report.

### (b) The shell still builds with the locked versions: yes.

- **My build at C.** Run in a shared hold, rc 0. n-12-build.log, whole:
  ```
     Compiling spatial-ide-shell v0.1.0 (D:\wt\g3\frontends\shell\src-tauri)
      Finished `dev` profile [unoptimized + debuginfo] target(s) in 1m 28s
  ```
  The hold log is m-12-hold.txt. It holds nine MACHINE_WAITING lines (the SpatialIDE turn was held by another of this project's processes since 2026-12-10T23:56:03.672Z), then MACHINE_HOLD shared project=SpatialIDE cores=0-7, then MACHINE_RELEASED. No exit code from 96 to 99.
- **The worker's w-14-build.log.** `cargo build --locked`: Compiling spatial-kernel, then Compiling spatial-ide-shell, then Finished dev in 3m 14s.
- **The worker's w-15-test.log**, cargo test --locked:
  - lib.rs: 96 passed, 0 failed;
  - main.rs: 0 passed;
  - tests/sole_caller_scan.rs: 2 passed, 0 failed;
  - doc-tests: 0 passed;
  - every result line "ok".
- **What the worker's runs show.** The worker ran its build and tests on the uncommitted tree, before committing C. By (a), C's two files are F with the removal applied and the lock as committed, so those runs are of C's content. My build is at the committed C itself.

### (c) Whether another crate still pulls them in, and whether features change

I ran `cargo tree --locked --offline -e features -i <name>@<version> --manifest-path frontends/shell/src-tauri/Cargo.toml` at C for getrandom@0.2.17, getrandom@0.3.4, getrandom@0.4.3 and hex@0.4.3.
- **Runs.** All four exited rc 0 with empty stderr (n-07-tree-at-C-*.txt).
- **Against the worker's files.** Each of my outputs is byte-identical (cmp) to the worker's w-13-tree-after-* file. Against the worker's w-07-tree-before-* (n-08-tree-compare.txt):
  - getrandom 0.2.17 and getrandom 0.4.3 are identical;
  - getrandom 0.3.4 drops the one line `│   ├── spatial-ide-shell v0.1.0 (D:\wt\g3\frontends\shell\src-tauri) (*)`;
  - hex 0.4.3 drops the one line `│           ├── spatial-ide-shell v0.1.0 (D:\wt\g3\frontends\shell\src-tauri) (*)`.

Feature sets: script n-09-features.mjs, log n-10-features.log. Output, whole:
```
getrandom-0.2.17: root before "getrandom v0.2.17" at C "getrandom v0.2.17"; features before ["default"] at C ["default"] -> SAME; crates in tree before 9 at C 9; gone [] new []
getrandom-0.3.4: root before "getrandom v0.3.4" at C "getrandom v0.3.4"; features before ["default","std"] at C ["default","std"] -> SAME; crates in tree before 28 at C 28; gone [] new []
getrandom-0.4.3: root before "getrandom v0.4.3" at C "getrandom v0.4.3"; features before ["default","std"] at C ["default","std"] -> SAME; crates in tree before 4 at C 4; gone [] new []
hex-0.4.3: root before "hex v0.4.3" at C "hex v0.4.3"; features before ["alloc","default","std"] at C ["alloc","default","std"] -> SAME; crates in tree before 4 at C 4; gone [] new []
ALL-PASS features unchanged, every crate still present
```

Answer: yes, other crates still pull in both.
- getrandom 0.3.4 is pulled in by ahash, rand_core, tauri, spatial-kernel, spatial-data-plane and spatial-skp.
- hex 0.4.3 is pulled in by spatial-data-plane, spatial-skp, serde_with and zbus.
- With the removal, no enabled feature of getrandom (any version) or hex changes. The only change is the loss of the shell's direct edge.
- Since those two crates' feature sets are unchanged, the features they turn on in their own dependencies are unchanged too.
- As a consistent sign, my build at C recompiled only spatial-ide-shell. I make no stronger claim from that: the cache came from the worker's build of the same content.

### (d) The human's rule of 2026-10-05, section 2

The verdicts and the suites' evidence of earlier heads carry forward across C, with one exception:
- **Why they carry.** C changes no source line, no crate version, no crate feature and no other crate's dependency edge, by (a) and (c). It only drops two unused direct dependencies from the shell. The shell host's tests passed at C's content, and the shell builds with the locked versions at C. So no Correctness or Evidence finding of an earlier gate is reopened, and no new one arises.
- **The exception.** The removal does change the shell's build inputs, and so the exe. Evidence from a suite run on an exe carries forward only until the publish suite runs once on the exe built without the two crates, at the head that goes to the merge request (ADV-2026-12-10-36 item 1). That suite was not run now.

## 3. Neither statement leans on the other commit

- **Item 1** uses only the objects N and F, my own section 7 fences and f1-pair.json.
- **Item 2** uses only the objects F and C and the cargo tree and build at C, plus the worker's before-trees, which the worker reports it took from F's lock.
- **The build at C contains F's change.** That change is a doc comment inside grant.rs's `mod tests`, which a `cargo build` does not compile. Item 2's build claim does not depend on F's words being right, and item 1's claim does not depend on anything in C.

## 4. Findings

None counted.

Seen and not counted:
- **The M4 section banner in publish.rs.** frontends/shell/src-tauri/src/publish.rs, in the tests, the banner above `a_registered_cancel_key_is_gone_from_running_publishes_after_any_outcome`. It still reads "the registry entry a finished prepare must not leave behind". The test's own doc and assertion say "export". This banner is outside both commits and outside what this read asks. It is a historical label of a gate finding, in the same position as the old test names and the D1 panic text that my earlier gates did not count. It is Documentation, words only, not blocking. If the custodian wants it counted, the replacement is "the registry entry a finished export must not leave behind". The function `prepare_cancel_key` and `PREPARE_CANCEL_KEY_PREFIX` still exist, so "prepare" in those names is current, not stale.
- **The worker's lock rewrite.** The worker made cargo rewrite the lock with `cargo metadata --offline` (without --locked). That is cargo's own rewrite, which item 2 of the draft allows, and the result is checked in (a).

## Commands that matter, with exit codes

- `git -C D:/wt/g3 rev-parse HEAD`, `ls-remote ...` and `status --porcelain`, at the start and the end: C, C, empty.
- `node n-01-f1.mjs`: rc 0.
- `git diff N F` to n-03: rc 0.
- `node n-04-crates.mjs`: rc 0.
- `git diff F C` to n-06: rc 0.
- The four `cargo tree --locked --offline -e features -i ...` runs: rc 0 each. The porcelain was empty after them, so the lock was not written.
- `node n-09-features.mjs`: rc 0.
- `git grep` for uses (n-11): rc 0, hits in Cargo.lock only.
- `git grep -w prepare` at C over kernel/src and frontends/shell/src-tauri/src (n-13): rc 0. The hits are:
  - the D1 panic text (code);
  - `PREPARE_CANCEL_KEY_PREFIX`;
  - the M4 banner;
  - a test fixture name `prepare-with-progress`;
  - kernel/src/session_history.rs's own, unrelated `prepare` function and its doc.
- The build in the hold, background: rc 0 by its completion notice, then read from n-12-build.log.

End: HEAD 95b5f2b3a7523e45ffbc44fbbaabe6ec8df12620. ls-remote printed 95b5f2b3a7523e45ffbc44fbbaabe6ec8df12620. The porcelain was empty (0 lines). df -m: C: 46969 MB available, D: 36605 MB available.

## Files read

- **ref/, read whole:** SIZES.txt, adv-10-43.md, adv-10-11-draft.md, human-approvals-2026-12-10.md, adv-10-36.md, nr-at-481703f8-reviewer.md, f1-pair.json, crates-pair.json, f1-and-crates-worker-report.md, product-first-direction-2026-10-05.md (all of it; section 2 is the one used).
- **The worker's wk/ folder:**
  - read whole: w-14-build.log, w-12-lockcheck.log, m-05-hold.txt, m-14-hold.txt, m-15-hold.txt, w-07-tree-before-hex-0.4.3.txt;
  - by grep and tail: w-15-test.log;
  - lines 165 to 185: w-07-tree-before-getrandom-0.3.4.txt;
  - by my scripts and cmp/diff: the other w-07 and w-13 tree files;
  - by directory listing only: the folder itself.
- **Git objects in D:/wt/g3, read only:**
  - grant.rs at N and F, whole, by script;
  - the shell's Cargo.toml and Cargo.lock at F and C, whole, by script;
  - the shell's publish.rs at C, exported to n-14 (lines 775 to 792, 2925 to 2945 and 485 to 510 read);
  - the commit messages of F and C, with emails redacted;
  - git grep hits as above.

## Departures from this brief

- At the start, df ran as `df -h` (the first try with Windows drive names failed with "No such file or directory", then `/d` and `/c` worked); at the end it ran as `df -m`.
- The hold file is named m-12-hold.txt, to pair with n-12-build.log. There is no n-NN numbered 12 other than the build log.
- Beyond the brief, read-only and inside the checkout's git objects: the grep for `prepare` over the kernel's and shell's sources, the export of publish.rs at C, and a read of the commit messages.
- The first line's findings count is 0. The one item seen outside scope is listed in section 4, not counted.

REPORT PATH: state/consults/gates/2026-12-11-g3-export-of-a-new-local-folder-f1-and-crates-narrow-read-at-95b5f2b3-reviewer.md

No call was refused.
