# B (reload-ends-the-old-pages-opens): the narrow read of the main-in and three commits, HOLDS

*Filed by the custodian. The report of the reviewer (Opus), B's narrow read of the main-in merge and the three commits at c1ca904bc3bd7a55002f689ccbf0c37ccd0821e8 (Amendment 10 item 3; Amendment 17 item 12, step 5); by the facts script its first call was at 2026-12-11T12:42:47.932Z and its last at 2026-12-11T12:49:36.677Z, on claude-opus-5-5 alone, its calls Bash 92, Read 2, SubagentHandback 1; the 46 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-11T12:50:25Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (15261 bytes, sha256 9ab6ada8f611f6f3c6b85821b3d7e85190a2b2c73724851d587026ec9783fc98). Nothing is changed.*

---

NARROW READ OF c1ca904bc3bd7a55002f689ccbf0c37ccd0821e8: HOLDS; C1 git's merge: yes; C2 the literals alone: yes; C3 the note byte for byte: yes; C4 callers complete: yes; verdicts carry forward: yes; posture: changes nothing in (a), (b), (c); findings: 1, of which before the merge: 0 (reviewed: cut/reload-ends-the-old-pages-opens @ c1ca904bc3bd7a55002f689ccbf0c37ccd0821e8)

**Checks before the read.** All 11 files that SIZES.txt lists match its size and sha256. HEAD is C4. The `ls-remote` call prints C4. The porcelain is empty.

## 1. Is C1 git's own merge? Yes.
- **Parents:** 4ee64b5c (P), then 9d4f9da6 (M).
- **Tree:** C1's tree is 359315fb464e04506dc2411eb24cec9ef05c5fe0. `merge-tree --write-tree P M` gives the same tree, with rc 0 and no conflicted file.
- **Numstat against P:** 1271 files, +145901 −1977. That is main's side.
- **Numstat against M:** 8 files, +1702 −20. This equals B's own diff from ca576852 (B0) to P, file by file.
- **Merge base:** P and M have two merge bases, e9b61547 and 44fe6e78. Both are parents of B0, and their virtual base tree (0fed0015) equals B0's tree.
- **Overlap with B's files:** since that base, main touches one file that B's commits changed: `frontends/shell/e2e/README.md`. Main's 87 lines there are other entries. B's Project-entry hunk is the same at C1 against M as at P against B0, and git took it without a conflict.
- **Not in the overlap:** main changed nothing in `page.rs`, `lib.rs`, `commands.rs`, `project.mjs`, `e2e-test-surface.ts`, ADR-037, ADR-020 or `docs/README.md`.
- **Sign-off line:** the worker's report says git's DCO hook refused the first merge commit. The commit was then finished with `git commit -s`. The tree and parents are still git's own. The sign-off trailer is the repo's norm: M, P and origin/main carry one too.

## 2. Is C2 the two literals alone? Yes.
- **Script check (n-07, output n-08):** each Old string in `pairs-literals.json` occurs once at C1. Applying both pairs gives C2's `page.rs` byte for byte. C1..C2 changes `page.rs` only, +2 lines.
- **Where the lines are:** inside `open_request` and `reopen_request`, in the `#[cfg(test)] mod tests` of `frontends/shell/src-tauri/src/page.rs`.
- **The member exists:** at C4, `protocol/skp/src/v0/commands.rs` declares `pub set_aside_file_id: bool` in both `OpenDatasetRequest` and `OpenProjectRequest`. Neither carries a serde default.
- **`false` means no choice was made:**
  - Both docs say "`false` for no choice" (paraphrase).
  - In the engine, `admit_identity` in `engine/src/dataset.rs` takes its set-aside path only when the flag is true.
  - In the kernel, `SkpHost::open_dataset` in `kernel/src/skp.rs` calls `open_cancellable_setting_aside_file_id` only when it is true.
  - `Projects::open_project` passes the flag through unchanged.
  - This agrees with Amendment 10 item 2 and ADV-2026-11-27-43 item 2.
- **Workspace scan (n-11, output n-12):** a brace-matched scan of every `*.rs` at C4 found 49 struct literals of the two types.
  - 48 carry `set_aside_file_id`.
  - One (`kernel/tests/skp_admission_remediation.rs`, the `declared` literal) fills the rest from a `..set_aside_req(..)` base.
  - None lacks the member.
  - No literal has the type name and its `{` on different lines, and there is no type alias.
  - An earlier version of the script (n-09) counted `-> Type {` function bodies by mistake; it is kept for the record.
- **The TS side:** the shell sends the member in both requests (`frontends/shell/src/skp/client.ts`; `skp/types.ts`). `commands.rs` receives it from the page and does not build a request itself.
- **What the compile check does not cover:** the worker's `cargo test --no-run` on the shell crate built that crate's lib, its main binary and `tests/sole_caller_scan.rs`, with kernel, protocol and engine built as plain libraries. It does not cover:
  - those crates' own test targets and `#[cfg(test)]` modules, which hold most of the literals;
  - clippy, rustfmt, or a workspace-wide build.

  Those literals are main's lines, unchanged by this round, and the textual scan above covers them.

## 3. Is C3 the note byte for byte? Yes.
- **Script check (n-13, output n-14):**
  - The draft's four-backtick fences are its lines 21 and 27.
  - The block between them is 493 bytes, sha256 5ab4c52c34808a919677933712fc36ecb9a5268bff869e09e1ba3df388156bd0.
  - C3 appends 494 bytes: one LF, then exactly that block.
  - ADR-020 at C2 (56222 bytes, ending in LF) is a byte prefix of ADR-020 at C3 (56716 bytes, sha256 c470cae6…, which is the worker's figure).
  - `adr020-note.txt` equals the 494 appended bytes.
- **Nothing above the note changed:** ADR-020's blob is 53c389f5 at P, at M, at C1 and at C2.
- **One file:** C2..C3 changes the ADR alone, +6 lines.
- **The note is true at C4.** The closure is in `frontends/shell/src-tauri/src/lib.rs`, the `.on_page_load(|webview, payload| …)` call on the Builder:
  - Its first arm handles `PageLoadEvent::Started` (main-window label, then `start_page_end`) and returns.
  - Then it returns on every event other than `PageLoadEvent::Finished`.
  - Only after that does the origin self-check run.
  - `lib.rs` is the same blob at P and C4 (40c0204c).
- **The approval:** the human's message of 2026-11-28 approves ADV-2026-11-26-21.

## 4. Is C4 the two caller pairs, and are they true? Yes.
- **Script check (n-07 with `pairs-callers.json`, output n-15):** each Old string occurs once at C3. Applying both gives C4's `e2e-test-surface.ts` byte for byte. C3..C4 changes that file alone, +2 −2, inside doc comments only.
- **`e2eSaveProjectToFolder`,** found by `git grep` at C4 under `frontends/shell/e2e/` (n-16):

  | File | Calls it? |
  |---|---|
  | `admission-remediation.mjs` | Yes, directly |
  | `colour.mjs` | Yes, directly |
  | `conditions.mjs` | Yes, directly |
  | `project.mjs` | Yes, through its `hookSave` |
  | `reopen.mjs` | Yes, through its `hookSave` |
  | `second-open.mjs` | Yes, through its `hook(page, name, arg)` helper, which calls the hook by name |
  | `README.md` | No, it only names it |
  | `checkDistClean.mjs` | No, it only names it in the list of identifiers the build must not carry |

- **`e2eOpenProjectFolder`:**

  | File | Calls it? |
  |---|---|
  | `admission-remediation.mjs` | Yes, directly |
  | `project.mjs` | Yes, only in E-1 |
  | `reopen.mjs` | Yes, through `hookOpen` |
  | `second-open.mjs` | Yes, through `hook` |
  | `README.md` | No, it only names it |

- **No hidden callers:** no e2e file imports another suite. `lib.mjs` does not name either hook. The other dynamic dispatches (in `publish.mjs` and `reopen.mjs`) only test whether a hook is present.
- **Both lists are exact:** each line names every caller, in alphabetical order, and no file that does not call the hook. That is what ADV-2026-11-27-32 items 3 and 4 ask. The lines equal that ruling's item 4 New spans.

## 5. Is the round these four commits and nothing more? Yes.
- `rev-list C1..C4` is three commits, each with one parent.
- C1..C4 changes 3 files, +10 −2: ADR-020 6/0, `page.rs` 2/0, `e2e-test-surface.ts` 2/2.
- No Cargo.toml, Cargo.lock or package file changes in it. Main's merge brought Cargo.lock (64 lines), `frontends/shell/package.json`, `package-lock.json` and `protocol/data-plane/Cargo.toml`. All of that is in C1's main side and none of it is the round's own.

## 6. What carries forward
- **The verdicts carry.** These are the build gates' Correctness and Evidence verdicts at 5ce0525a (rows 935 and 936) and the round of Amendment 18 (c166343b, 4ee64b5c).
  - **Why:** B's own code is byte-identical from P to C4, apart from the two test lines. P..C4 leaves `lib.rs`, `commands.rs`, `project.mjs`, ADR-037 and `docs/README.md` unchanged, and `page.rs` changes by +2.
  - **Main's changes to what B's code calls:** I compared each function body that form §0 item 3 names, at B0 against M (n-17, output n-18).
    - Same: `SkpHost::cancel`, `SkpHost::open_dataset`, `begin_open`, `close_dataset`, `Projects::release_ended`, `ProjectLock::try_lock`.
    - Changed: `open_under` (the set-aside branch), `error_of` (new codes), `Projects::open_project` and `open_project_command`.
    - The `Projects` changes only pass the flag through and add `reply_of`'s guard, which acts only while a panic unwinds. An `opened` reply still keeps the entry and its lock until `release_ended`.
    - So the claims B rests on are unchanged, by reading.
- **The suites that start no app must show, at C4:** the shell crate's Rust tests green, including U-1 to U-12 in `page.rs` with the two corrected literals, and `sole_caller_scan`. Also the shell's vitest and lint suites, clippy (red only where the base is red, by the error in `publish.rs`), rustfmt, and the governance checks.
- **Can main's merge change what the port runs showed? Yes, in principle.** Main changed source along the path E-1 runs through: `skp/client.ts`, `admission/admitDataset.ts`, `project/openProject.ts`, `App.tsx` (77 shell source files in all), the kernel's open path, and the order in which `engine/src/cancel.rs` records a cancel. It cannot change B's page-end mechanism, which is byte-identical. See F-1.
- **What the next closing amendment owes:**
  - ADV-2026-12-11-07 item 7's one item: the first patch could not compile, by reading; the two starts that ended at the attach wait; that ruling's line; and M-E1b's run.
  - Amendment 18 item 9's count at the new head (item 8 below).
- **Amendment 10 item 4 asks nothing of this read.** It is for when B's new head comes into the recovery branch. For that later read: 97e2156d has the same patch-id as C2 (eeaa91d0…).

## 7. The three posture sentences (C1..C4)
- **(a) What docs/09 covers:** changes nothing. The round's own bytes are two test-only Rust lines, two doc-comment lines in a DEV-only TS seam file, and an appended ADR note. C1 adds no bytes of its own.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020):** changes nothing.
  - The note of C3 states a fact the code already has, approved by the human, and alters no mechanism.
  - The origin pin and self-check code (`lib.rs`) is byte-identical from P to C4.
  - ADR-019 and the text of ADR-020 above the note are untouched.
- **(c) What the page may call:** changes nothing. No command is added, removed or changed, and no file under `capabilities/` or `tauri.conf.json` changes in C1..C4.

## 8. The size
- `git fetch origin` was allowed and returned rc 0. origin/main is 077895b2, one commit past M, touching only `state/CUT-STATE.md`.
- `diff --shortstat origin/main...C4`: 9 files changed, 1710 insertions, 20 deletions, so 1730 changed lines. By file:

  | File | + | − |
  |---|---|---|
  | `page.rs` | 1326 | 0 |
  | ADR-037 | 193 | 0 |
  | `lib.rs` | 70 | 4 |
  | `commands.rs` | 55 | 7 |
  | `project.mjs` | 55 | 5 |
  | ADR-020 | 6 | 0 |
  | `e2e/README.md` | 2 | 2 |
  | `e2e-test-surface.ts` | 2 | 2 |
  | `docs/README.md` | 1 | 0 |

- §7's exclusions take nothing out, so §7's count at C4 is 1730 over 9 files. That is against 1250 declared, already class 8 (Amendment 3). 9 files is within §2 item 11's condition, which Amendment 12 holds.
- C1..C4: 3 files changed, 10 insertions, 2 deletions.

## Findings
- **F-1. The port runs of P do not show that E-1 passes at C4.**
  - **Where:** E-1 in `frontends/shell/e2e/project.mjs`, and the TS and kernel open path main brought.
  - **Class:** Evidence. Advisory; it does not block.
  - **What:** P's runs are evidence of P's build. Main's merge changes code along the open and reopen path that E-1 drives. B's mechanism and the kernel interfaces it calls are unchanged by reading (item 6), so B's claim is still supported. No run shows the suite green at C4.
  - **Before the merge?** No. The form's ruled order (Amendment 17 item 12; Amendments 9 and 10, item 3 in each) asks only for the suites that start no app at the new head. Whether a project-suite run at C4 is wanted is the advisor's call at the merge check.
  - **Words only?** It is not a words finding; no text is proposed.

## Where my answers differ from the worker's report
- **No conflicting figure.** C1's tree and parents, both numstats, the ADR sizes and sha256 c470cae6…, both pairs (each Old found once), C1..C4 at 3 files +10 −2, and no build file in it all match my own.
- **The worker's report does not state:** the caller search under `e2e/`, the workspace-wide literal scan, whether the note is true of the code, the file overlap with main, or what carries forward. Those answers are mine alone.
- **C1 is a resumed merge:** the merge was finished by `git commit -s` after the DCO refusal. I find that it is still git's own merge.
- **Seven files against eleven:** the worker says SIZES.txt listed seven files. Mine lists eleven, so the worker's ref folder differed from mine. That does not affect any answer.

## End state, reads, departures
- **At the end:** HEAD is c1ca904bc3bd7a55002f689ccbf0c37ccd0821e8 and the porcelain is empty.
- **Ref files read whole:** SIZES.txt, `adv-11-27-43.md`, `adv-11-27-32.md`, `adv-11-26-21-draft.md`, `human-2026-11-28.md`, `adv-11-07.md`, `autonomy-22.md`, both pairs JSON files, `adr020-note.txt`, and `last/mainin-worker-report.md` (opened after my answers were saved in n-19, sha256 bb2e22c6…).
- **`form.md`, in part:** its heading list; §0 items 3 to 5; §7; §8; Amendments 9 to 18 whole.
- **Read by git at B0, M and C4, in part:**
  - `page.rs` (the test helpers and `mod tests`);
  - `lib.rs` (the `on_page_load` closure);
  - `protocol/skp/src/v0/commands.rs` (both structs);
  - `engine/src/dataset.rs` (`admit_identity`);
  - `kernel/src/skp.rs` (`open_dataset`);
  - the diff of `kernel/src/project/mod.rs` from B0 to M;
  - the hunk headers of `engine/src/cancel.rs` from B0 to M;
  - `e2e-test-surface.ts` around both declarations;
  - the hook lines of the e2e files, `checkDistClean.mjs`'s list, `publish.mjs`'s `waitForHook`, and the Project entry of `e2e/README.md`;
  - the `set_aside_file_id` lines of the shell's TS.
- **Not read:** the rest of the form; App.tsx's body; the TS open path's bodies; any gate report of Amendment 18's round. It is not in my inputs, so I cannot say whether its narrow read was filed.
- **Paths I needed and was not given:** none required. Amendment 18's narrow-read report would have let me confirm what carries from that round.
- **Departures from the brief:**
  1. The size check used `for f in *` and `last/*` in the ref folder. That is a glob outside rv. It showed SIZES.txt and the 11 listed files, nothing else.
  2. Two numbers each name two files (n-01 and n-16, with different suffixes). Nothing was overwritten.
  3. I also ran `merge-tree --write-tree` on the two merge bases, 44fe6e78 and e9b61547. It writes objects and no ref, and showed that the virtual base equals B0's tree.
  4. Read-only `git show`, `patch-id` and `cat-file` calls on 97e2156d, which the brief did not ask for.
  5. I used `cd` into ref and rv inside Bash calls.

  No build, test, npm, cargo, app or hold was run, and nothing was written outside rv except the objects from item 3 and the remote ref the fetch updated.

REPORT PATH: state/consults/gates/2026-12-11-reload-ends-the-old-pages-opens-main-in-narrow-read-reviewer.md

No call was refused.
