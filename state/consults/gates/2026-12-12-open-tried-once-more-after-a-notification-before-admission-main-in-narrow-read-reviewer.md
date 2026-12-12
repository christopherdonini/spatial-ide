# The retry (open-tried-once-more-after-a-notification-before-admission), the narrow read of its main-in at 96da5436, PASS WITH NOTES

*Filed by the custodian. The report of the reviewer (Opus), the narrow read of the retry's main-in at 96da5436, under ADV-2026-12-12-26 item 6 and ADV-2026-12-12-28 item 5; by the facts script its first call was at 2026-12-12T20:53:02.895Z and its last at 2026-12-12T20:59:43.278Z, on claude-opus-5-5 alone, its calls Bash 82, Read 24, SubagentHandback 1; the 41 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T21:00:45Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (13002 bytes, sha256 ced75e540bc41354cf9d27f073526c78b2f85774b71d0b8419ed5533d82899b1). Nothing is changed. Gate-log row 1101. Its F1 is ruled (a) by ADV-2026-12-12-32: its New in one worker commit on the branch; its F2 and F3 go into the closing amendment.*

---

RETRY MAIN-IN AT 96da5436, REVIEWER: PASS WITH NOTES; resolved files as item 4 yes; slides stand yes; numbers once and 86/87 true yes; claims' basis unchanged yes; setup test pins yes; posture: (a) changes nothing, (b) changes nothing, (c) changes nothing; scripts agree yes; findings 3

Reviewed: cut/open-tried-once-more-after-a-notification-before-admission @ 96da54360a431f72e24d2b8de357504e39cd5af1

Entry checks. HEAD was H, the porcelain output was empty, and ls-remote printed H for the branch. Each of the nine given files matched SIZES.txt in size and sha256 (n-01-sizes.mjs, n-02-sizes.txt, exit 0).

**1. The two resolved files are what -26 item 4 says. Yes.** I compared the hunks of all four diffs myself (n-21-hunks.mjs, n-22-hunks.txt, exit 0). I also matched H's tails against each side's blocks (n-07-segments.mjs, n-08-segments.txt, exit 0) and ran the multiset check (n-25-multiset.mjs, n-26-multiset.txt, exit 0).
- **KNOWN-LIMITATIONS.md, H against M equals R against B.** Each side has one hunk, a pure addition of the same 4 lines. Taken as a whole, H is M through item 79's comment (M line 595), then R's 4-line block, then M's 4-line block.
- **KNOWN-LIMITATIONS.md, H against R equals M against B.** Each side has 8 hunks, and each pair is equal.
- **lib.rs, H against M equals R against B.** Each side has 3 hunks, and each pair is equal: the 11-line `append_open_retry_trace`, the `setup` closure (6 lines out, 11 in), and the 150-line test module.
- **lib.rs, H against R equals M against B.** Each side has 5 hunks. Hunks 1 to 4 are equal, and hunk 5 is a slide.
- **Both files.** No line of H stands in neither side, and as multisets H is M plus R less B.
- **The KNOWN-LIMITATIONS slide** (check 1a).
  - The branch adds its run after B's line 594, item 79's comment: an empty line, then item 86's bold line, body and comment.
  - In M against H, git shows the run turned by one: the three item-86 lines, then the empty line, inserted after M's line 596.
  - The line that moved is the empty line. It moved from the front of the run to its end, past one equal line: the empty line at H's line 596, which stands between item 79's comment (H 595) and item 86 (H 597).
  - No word moved. The three text lines keep their order.
  - H at the conflict reads: 595 is item 79's comment; 596 empty; 597 to 599 item 86; 600 empty; 601 to 603 item 87, which is the end of the file.
- **The lib.rs slide** (check 1b).
  - Main adds 9 lines after B's line 689, the closing brace of `run()`: an empty line, three doc lines, `fn log_fixed_line` and its 4 body and closing lines.
  - In R against H, git shows the run with its empty line last, inserted after R's line 706. That line is the empty line between `run()`'s brace and the branch's test banner.
  - The line that moved is the empty line, past one equal empty line. No word moved.
  - H at the conflict reads: 703 is `run()`'s closing brace; 704 empty; 705 to 712 `log_fixed_line`; 713 empty; 714 to 718 the banner; 719 empty; 720 `#[cfg(test)]`; 721 `mod tests {`; 862 the module's closing brace, last.

**2. No KNOWN-LIMITATIONS number stands twice. Yes.** H has 77 numbered items and 77 distinct numbers, from 1 to 87. The numbers 43, 48, 49, 50, 63 and 80 to 84 are absent, as at M. Lines beginning with 86 or 87 stand once each, at 597 and 601. A line-by-line check (n-07-segments.mjs, n-08-segments.txt) shows each block byte for byte as its own side has it.
- **Do 86 and 87 each read true beside the other? Yes, as operator text.** Item 86 is about the second try of an open on Windows and its one trace line. Item 87 is about an export across a page reload and its one line. Neither says what else the session log holds.
- **The symbols each comment names exist at H.** Item 86's are `append_open_retry_trace`, the `setup` closure, `open_under`, `open_attempt` and the tests. Item 87's are `log_fixed_line` at lib.rs line 708, and `binding_publish_export`, `run_export` and `busy`, which stand in files H holds exactly as M does (check 3a).
- **One comment sentence no longer reads true. See F1.**

**3. Nothing main brought changes what the piece's claims rest on. Yes.** Files: n-13-main-paths.txt, n-14-cargo-toml.diff, n-15-stat.txt, n-16-main-rust.diff, n-17-main-ts.diff, n-18-walk.diff, n-19-ad2-B.txt, n-19-ad2-H.txt, n-20-adr.diff, n-23-*.txt, n-24-paths.txt.
- **What main changed since B.**
  - Under `kernel/`: `kernel/src/permission/audit/{log,reader,record}.rs`, `kernel/src/permission/grant.rs` and `kernel/src/publish/{ceilings,error,mod}.rs`. Tests: `kernel/tests/{publish,publish_identity_tier,text_id_set_aside_not_saved_or_published,typed_terminal_codes}.rs`. All of it is the publish and export path.
  - Under `frontends/shell/src-tauri/`: `Cargo.toml` (removes `getrandom` and `hex` from the dependencies; the dev-dependency `spatial-engine` with `fixture` stays), `Cargo.lock`, `commands.rs`, `page.rs`, `publish.rs`, `tests/sole_caller_scan.rs` (one doc line) and `lib.rs` (the `setup` comments, the handler list, and `log_fixed_line`).
- **Claims checked, and what I read for each.**
  - **C1 to C8, the kernel's retry.**
    - Each of these is unchanged from B or R to H (`git diff --quiet`, rc 0 each): `kernel/src/skp.rs`, `kernel/src/project/`, `kernel/src/session_history.rs`, `kernel/tests/injected_watch`, `kernel/tests/watch_support`, `engine/` and `protocol/`.
    - The piece's kernel tests import no module main changed; they use `injected_watch` and `watch_support` only.
    - Main's Rust diff has no hunk that touches `open_under`, `open_attempt`, the watch or `open_cancellable`. Its `SkpHost` uses are an export helper and one `SkpHost::new` call in a test.
  - **§0 item 1, the shell half.**
    - `RefusalBlock`, `AdmissionPanel`, `ConsolePanel`, `admitDataset.ts` and `openProject.ts` are unchanged by main.
    - Main's only change under `frontends/shell/src/admission`, `conditions` and `project` is one comment word in `formatRefusal.test.ts`.
    - Main adds no `logSessionEvent`, `admission-refused` or `reopen-refused` line.
  - **§0 item 1, no console in a release build.** `main.rs` is unchanged.
  - **Amendments 1 to 3, the trace's place.**
    - The `setup` closure and `append_open_retry_trace` are byte-equal to R's (check 1a, hunks 1 and 2). `state.rs` is equal to R's.
    - The handler list at H equals M's.
    - Amendment 2 item 1's `write_host_line` stands at H.
  - **Amendment 2 item 2's comparators.** `sole_caller_scan.rs::the_shell_crates_own_publish_seam_calls_the_permission_boundary` still reads `src/publish.rs`, and the scan in `commands.rs` still stands at H.
  - **§1a and §9 Operator, AD2's row.** The row is byte-equal at B and H (cmp exit 0).
  - **§4, "Unchanged, expected green".** `e2e/source-changed.mjs` and `e2e/source-watch-idle.mjs` are unchanged.
  - **§5, declared unchanged.**
    - The paths H changes against M are exactly the branch's 11 paths. Neither lockfile is among them, and no capabilities file.
    - The shell's `Cargo.lock` changes under main's own piece.
  - **Posture inputs.** `docs/09`, ADR-019, ADR-020, `protocol/` and capabilities are unchanged from B to H. Main's ADR-037 and ADR-024 notes concern the export only.
  - **The runs at H** (w3 logs, read as text).
    - Shell: `cargo test` rc 0, 121 passed, both shell tests ok.
    - Kernel: `cargo test` rc 0, W-R1 ok.
    - `cargo fmt --check` and `npm run verify`: rc 0.

**4. The test of `setup` still pins what the form says (Amendment 2 item 2; Amendment 3 item 5). Yes.** Files: n-11-setup-pin.mjs, n-12-setup-pin.txt, exit 0.
- At H the `#[cfg(test)]` and `mod tests {` pair is at line 720. It is the only `#[cfg(test)]` line in the file, and the module is last: the file ends with its closing brace at line 862.
- `log_fixed_line` is at line 708, above the module.
- Among the lines above the pair that are not `//` lines:
  - `.with_open_retry_trace(` stands on 1 line (382);
  - `append_open_retry_trace(` and `try_state::<SessionLog>()` stand together on 1 line (383).
- `log_fixed_line` adds a `try_state::<SessionLog>()` line (709) without `append_open_retry_trace(`. So both counts stay 1, and the recorded mutation (the builder's call removed) still gives 0 at the first count.
- The test passed at H (w3's `w-02a-shell-test.log`).

**5. The three posture sentences at H** (§9, read with Amendment 1 item 6).
- **(a) What `docs/09` covers, read whole at H (n-27-docs09-H.md): changes nothing.** `docs/09` is unchanged. The piece's diff from M at H equals its diff from B. The trace line holds no path and no secret. Main's `log_fixed_line` writes `&'static str` text only.
- **(b) How the data plane admits a consumer: changes nothing.** `protocol/`, ADR-019 and ADR-020 are unchanged on both sides.
- **(c) What the page may call: changes nothing.** H's handler list equals M's, and capabilities are unchanged. The renamed publish commands are main's own change.

**6. The custodian's scripts.** check-H.txt agrees with what I read. resolve.mjs builds exactly the shape I found.
- KNOWN-LIMITATIONS.md: 1a yes, 1b yes, 4 yes, 5 yes, 6 yes.
- lib.rs: 1a yes, 1b yes, 4 yes, 5 yes, 6 yes.
- Other paths: 2 yes (9 paths), 3a yes (193 paths), 3b yes (11 and 195 paths), 4 yes (0).
- The "fatal:" lines are git's messages for paths absent at one side (B, R, M or H), as the brief says.

**Correctness findings.** None.

**Evidence findings.** None.

**Documentation findings** (must be fixed before the merge; none blocks the verdict)

**F1.**
- **Where:** KNOWN-LIMITATIONS.md, item 86's comment, its sentence on the number.
- **What goes wrong:** at H, item 87 follows item 86, so 86 is no longer the last number and the sentence no longer reads true. It is a source comment, so an operator does not see it.
- **Whose words:** the advisor's, ruled in ADV-2026-12-11-29; not the human's.
- **Blocks:** no. -26 item 2 fixes the block byte for byte in this merge, so the advisor rules whether the words change before the merge.
- **Old** (verbatim): `The number is the last, so that no other number moves.`
- **New:** `The number was the last when it was ruled, so that no other number moves.`
- **The New checked against H:**
  - "was the last when it was ruled": 86 was the highest number at R, where the words were ruled (B's highest was 85).
  - "no other number moves": at H no number stands twice and item 87 keeps its own number (n-08).

**F2.**
- **Where:** the form, §2b's first bullet ("number 86, the last item of the file") and §9 Order's last sentence ("its item stays the last of the file").
- **What goes wrong:** neither holds at H. The ruling that departs from them is ADV-2026-12-12-26 item 2.
- **Blocks:** no.
- **Fix:** the closing amendment (-26 item 8), references only, carries one line. The form above it is not edited.
- **New:** `§2b first bullet and §9 Order, the item's place: ADV-2026-12-12-26 item 2.`

**F3.**
- **Where:** check-H.txt.
- **What goes wrong:** the file has no exit-code line, unlike cites-H.txt. Its exit 0 rests on the custodian's account and on its RESULT line.
- **Blocks:** no.
- **Fix:** the closing amendment names where the run's exit code is recorded, beside the output's hash.

**Files read**
- Given, in D:/wt-data/retry-mainin-1212/ref-rv: SIZES.txt, ruling-26.md, ruling-28.md, ruling-29.md, check.mjs, resolve.mjs, check-H.txt, the tail of cites-H.txt, worker-mainin.md, worker-runs.md.
- Workers' files: D:/wt-data/retry-mainin-1212/w3 `w-01-entry.txt`, and the tails and named-test lines of `w-02a-shell-test.log`, `w-02b1-fmt.log`, `w-02b2-fmt.log`, `w-02c-verify.log`, `w-02d-kernel.log`; a listing of the w2 and w3 folders.
- Git objects, read in the worktree:
  - at B, R, M and H: `KNOWN-LIMITATIONS.md` and `lib.rs`;
  - at H: the form, `docs/09`, the `Cargo.toml` dev-dependencies, the walkthrough's AD2 row (also at B), and `git grep` of `commands.rs`, `sole_caller_scan.rs` and the piece's kernel tests;
  - main's diffs since B under `kernel/`, `frontends/shell/src-tauri/`, `frontends/shell/src`, `e2e`, the walkthrough and ADR-024/ADR-037;
  - name-only and `diff --quiet` checks across B, R, M and H.
- My files, in D:/wt-data/retry-mainin-1212/rv: n-01 to n-27.

**Paths needed and not given:** none.

**Departures from the brief**
- (1) A name clash on n-03, n-05, n-19 and n-23: several files share one number with different suffixes (for example n-03-KL-B.md and n-03-KL-H.md). No file was overwritten.
- (2) n-24-paths.txt holds the first lines of `git cat-file -p` of H. They include the commit's author line, with an email. It is in my data folder only and appears in no report text.
- (3) Some checks wrote to files and printed the exit code in the same call. A few short reads printed to the screen only, with no file: line lengths, sed prints, the w3 log tails, and the dev-dependency grep.

REPORT PATH: state/consults/gates/2026-12-12-open-tried-once-more-after-a-notification-before-admission-main-in-narrow-read-reviewer.md

No call was refused.
