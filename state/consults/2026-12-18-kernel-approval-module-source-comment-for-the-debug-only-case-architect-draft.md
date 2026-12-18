KWC DRAFT: anchor found once yes; comment lines 5; clauses 6, signed 6, left out 2; each said in the command's doc comment yes; module doc lines changed 0; files 1; case stands at fa36dc45 yes

main @ fa36dc4591a1fa8702b176bad8ab2c9d4e14c490. This is a drafting read, so it gives no verdict. I read everything from the reader worktree D:/wt/read-main-fa36dc45. I had no shell, so I did not check that worktree's HEAD with git (see item 7g).

## 1. The anchor

**The sentence of change 4.** In kernel/src/permission/approval.rs at fa36dc45 it runs from "[`StdinApproval`] asks a human;" on line 21 to "passed back." on line 26. Lines 21 to 26 follow, copied from the Read tool's output, not by script. Line 21 also opens with the separate sentence of the fifth change.

````text
//! [`ApprovalSource`] has two methods, `respond` and `route`. [`StdinApproval`] asks a human;
//! [`PreNamedApproval`] carries `--approve <value>`; the shell's `ShellPickerApproval` (in
//! `frontends/shell/src-tauri/src/publish.rs`) answers with the final path component of the
//! resolved destination picked in the shell's Save dialog, or with an empty string, which `check`
//! refuses, when the summary recomposed for the export has a digest other than the one the page
//! passed back. All three reach `check` through
````

- **Where the comment goes:** after line 29, the last line of the paragraph that holds change 4. That line is `//! a trait rather than an inlined `read_line`.` and the blank doc line 30 follows it.
- **The span for a script:** `a trait rather than an inlined `read_line`.` occurs once in the file, at line 29 only (Grep, content mode).
- **The phrase the comment quotes:** `picked in the shell's Save dialog` also occurs once, at line 24 only.

## 2. The comment (5 lines, plain `//`, no indent at module level, widths 84/90/97/96/61, the module's limit being 100)

````text
// The debug-only case of "picked in the shell's Save dialog" above: in a build with
// `debug_assertions` on, the shell's command `binding_publish_export_e2e_destination` (in
// `frontends/shell/src-tauri/src/commands.rs`) takes `destination` from the page as the picker's
// answer and passes it to the same `publish::run_export` the real command calls, with no native
// picker in the way. It is compiled out of a release build.
````

## 3. Its clauses (files at fa36dc45)

| # | Clause | Status | File and symbol |
|---|---|---|---|
| C1 | in a build with `debug_assertions` on, the command `binding_publish_export_e2e_destination` is present | true | commands.rs `binding_publish_export_e2e_destination` (attribute on line 747, `#[tauri::command]` on 748, fn on 750); lib.rs `generate_handler!` entry, attribute on line 702, registration on 703 |
| C2 | takes `destination` from the page as the picker's answer | true | commands.rs: the same fn has the argument `destination: String` (line 761), and line 777 reads `let picked = Some(std::path::PathBuf::from(destination));`. This is the `picked` that `binding_publish_export` fills from `.save_file(...)` (lines 664-670). A tauri command's arguments come from the page's invoke. |
| C3 | passes it to the same `publish::run_export` the real command calls | true | commands.rs: the e2e fn calls `publish::run_export(..., picked, ...)` at line 779, and `binding_publish_export` makes the same call at line 674 |
| C4 | with no native picker in the way | true | commands.rs: the e2e fn's body (lines 750-793) and the `export_inputs` it calls (lines 575-589) contain no `app.dialog()` call. The file's only `.save_file` is at line 664, in `binding_publish_export`. |
| C5 | It is compiled out of a release build | true | `#[cfg(debug_assertions)]` is on both the fn and its handler entry (C1). No `debug-assertions` setting exists in root Cargo.toml `[profile.release]` (lines 49-57), in frontends/shell/src-tauri/Cargo.toml (its own workspace, whose only profile table is `[profile.dev.package.libduckdb-sys]`), in .cargo/config.toml or under .github. The claim relies on cargo's default release profile (see 7f). |
| C6 | the case is "debug-only" (line 1's label) | true | the same as C1 and C5 |

These identifiers are pointers, not claims about the case: the command's name, "the shell's", and the file path. See 7b.

**Left out:**
- "a packaged debug build (`tauri build --debug`) still carries it". The command's doc comment does say this. Signing it would need the tauri CLI's mapping from `--debug` to cargo's dev profile, which is a tool behaviour outside the repo's code. Round 15 (c) would require naming the tool's commit.
- "in that case `ShellPickerApproval` answers with the final path component of the page's destination". The code supports it: publish.rs `export_with_progress` resolves `picked` (line 448) and builds `picked_phrase` from `resolved` (line 527). The command's doc comment does not say it, so item 4 leaves it out.

## 4. Where the command's doc comment says each clause (verbatim, byte for byte, single-line spans of commands.rs at fa36dc45)

- **C1:** line 717, "`#[cfg(debug_assertions)]` here"; line 718, "AND on this command's own entry in `lib.rs`'s `generate_handler!` list".
- **C2:** line 711, "this takes `destination` as the picker's answer". For "from the page": line 729, "letting any page script on that build supply an arbitrary destination". That span sits inside the sentence on a packaged debug build. The comment keeps the condition "in a build with `debug_assertions` on".
- **C3:** line 712, "to the **identical** `publish::run_export` the real command calls".
- **C4:** line 729, "with no native picker in"; line 730, "the way."; and line 715, "run through this seam does not exercise the native picker**".
- **C5:** line 717, "**Compiled out of a release build, not merely runtime-gated**".
- **C6:** the same quotes as C1 and C5.

## 5. What the piece changes

- 5 comment lines are added and none removed, all in kernel/src/permission/approval.rs, after line 29.
- No line of the module's doc changes: no `//!` line is added, removed or edited.
- No other file is touched.

## 6. Whether the case still stands at fa36dc45: yes

- `#[cfg(debug_assertions)]` is at commands.rs line 747, on `binding_publish_export_e2e_destination`.
- In lib.rs, `#[cfg(debug_assertions)]` is at line 702 and the registration `commands::binding_publish_export_e2e_destination,` at line 703, inside `tauri::generate_handler!`.
- From the code alone, a release build does not carry the command. A build with `debug_assertions` on does. No profile, config or workflow in the repo turns debug assertions on for release.

## 7. Open, for the advisor

- a. The comment is a plain `//` line inside the `//!` block, between lines 29 and 30. The piece's worker owes Evidence that rustfmt leaves it in place and that the rendered module doc is unchanged: `cargo fmt --check` and a `cargo doc` comparison. The other place for it is after line 74, which is outside the block but far from the sentence.
- b. Should the command's name, "the shell's" and the file path count as identifiers rather than clauses? The doc comment does not name its own file or "the shell".
- c. "the real command" is the doc comment's own wording and does not name `binding_publish_export`.
- d. `publish::run_export` means the shell's `publish` module. A reader of the kernel file could take it for the kernel's `crate::publish`.
- e. The left-out clause about a packaged debug build is the security limitation the command's doc comment names.
- f. C5 relies on cargo's default `debug-assertions` setting for the release profile, a toolchain behaviour (round 15 (c)).
- g. I did not verify the reader worktree's HEAD with git. Its `.git` file points into the main checkout's git folder, which the brief put out of bounds.
- h. The comment does not cite the rule that orders it (AUTONOMY §31, the human's item 2c).

## Files read

- state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-24-the-source-comment-for-the-debug-only-case-is-owed-in-a-piece-of-its-own-the-kernel-doc-words-not-held.md (whole)
- governance/AUTONOMY.md (§31, lines 530-551)
- state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-49-kernel-doc-words-four-changes-taken-a-fifth-the-piece-when-free-of-s2-a-lead-node-for-three-other-module-docs.md (whole)
- state/drafts/2026-12-16-kernel-approval-module-doc-quotations-of-docs-09-and-the-third-producer-words-architect.md (lines 60-139)
- governance/forms/kernel/KERNEL-APPROVAL-MODULE-DOC-QUOTATIONS-OF-DOCS-09-AND-THE-THIRD-PRODUCER-PREREGISTRATION.md (line 114, by Grep)
- kernel/src/permission/approval.rs (whole)
- frontends/shell/src-tauri/src/commands.rs (lines 575-594 and 660-800; Grep for dialog, save_file and command attributes)
- frontends/shell/src-tauri/src/lib.rs (lines 670-719; Grep for cfg)
- frontends/shell/src-tauri/src/publish.rs (lines 155-179, 435-534 and 600-659; Grep for symbols)
- Cargo.toml (lines 1-66; Grep for profiles)
- frontends/shell/src-tauri/Cargo.toml (lines 90-109; Grep for profiles)
- .cargo/config.toml (whole)
- .github (Grep for debug assertions, no match)
- the worktree's .git file

REPORT PATH: state/consults/2026-12-18-kernel-approval-module-source-comment-for-the-debug-only-case-architect-draft.md

No call was refused.
