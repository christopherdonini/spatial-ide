# kernel: the module comment's sentence on durations in `kernel/tests/session_generation.rs` states what the file's tests assert and its one use of `std::time` (session-generation-module-comment-duration-sentence) — five-line short form (`AUTONOMY.md` §21d)

Committed before any change, per the short-form discipline; append-only once committed. The PLAN node `session-generation-module-comment-duration-sentence`, graded S4 and placed by ADV-2026-12-04-32 item 5 under the delegation of 2026-11-13 (the gate's note N3 on PR 386). Its change, facts, scope, check, second part and merge request follow that ruling's items 5 and 7. Drafted by lead-data from the file at main a904c91651408aeb5af4f9e0e3d011b33f89188c; the facts below are by that reading, and the gate checks them. Nothing below quotes a ruling or a form except where marked verbatim: every other sentence about one is a paraphrase. The five new comment lines are byte-copied from ADV-2026-12-04-32 item 5, marked verbatim; every other passage marked verbatim is byte-copied from the file named.

---

## 1. Facts to confirm

Each fact is read from `kernel/tests/session_generation.rs` at a904c916, the branch's intended base (§3 checks the base). If a fact does not hold at the base, the work stops and goes to the advisor, and no word of §2's five lines changes to fit.

- **F1, `std::time` in the file.** The path `std::time` stands on one line of the file. That line is the first statement of `touch_modification_time` and is, verbatim:
  `    let later = std::time::SystemTime::now() + std::time::Duration::from_secs(120);`
  It holds two paths on that one line, `SystemTime::now()` and `Duration::from_secs(120)`. The file's `use` declarations import from `std::path` and `std::sync` only. After §2's change, the third new comment line also carries the text `std::time`, as a name in a comment and not as a use. A text search after the change therefore finds two lines, and the check reads the code line.
- **F2, no other time.** Outside `touch_modification_time`, no line of the file calls a sleep, reads a clock or compares a span of time. Outside the helper, a search of the file for words of time, waiting and speed finds comment text and one assertion message only:
  - the word "clock" in the doc comments of `dead_generation_attributions_are_pruned_rather_than_accumulating` and `the_dead_ticket_record_is_bounded`, each saying that a clock is not taken;
  - the word "instant" in a comment inside `the_registry_is_consistent_when_two_threads_use_it_at_once`;
  - the word "eventually" (F4).

  `the_registry_is_consistent_when_two_threads_use_it_at_once` spawns two threads and joins them. A join waits for a thread to end, not for a span. The product code the tests call reads a clock itself: `GenerationRegistry::attribute_ticket` and `GenerationRegistry::invalidate` in `kernel/src/skp.rs` take `Instant::now()`. That is not the file's use, and §2's sentence speaks of the file.
- **F3, the caller.** One test calls `touch_modification_time`: `a_ticket_whose_generation_ended_refuses_at_redemption_with_its_typed_code`, at its step 2, whose comment is, verbatim, `    // 2. The source changes under it.`. The call makes the source read as changed: the next `viewport_query` refuses at the pre-check. The test asserts two things, by reading:
  - the refusal's code equals `engine.source_changed`;
  - the redemption's detail begins with `engine.source_changed: `.

  Neither assertion reads, measures or waits for the 120 seconds. The helper's doc comment holds the word "performs" as a verb about a file mutation, not as a word about performance.
- **F4, the assertion messages.** I read the message of every `assert!`, `assert_eq!` and `assert_ne!` in the file, and of every `expect`. None holds a word of speed or of time taken. Words of time of another kind stand in three places, recorded here:
  - `repeated asking must not eventually succeed` (verbatim, in `live_generation_never_resurrects_an_invalidated_generation`), a word of order;
  - `no attribution outlived the generation it named` (verbatim, in `the_registry_is_consistent_when_two_threads_use_it_at_once`), a word of lifetime;
  - the helper's `expect` messages `reopen to set mtime` and `set mtime` (verbatim), which name a file attribute.

  One message's words are the product's at run time: in `a_ticket_whose_generation_ended_refuses_at_redemption_with_its_typed_code`, the code assertion prints `refused.message` through `"{}"`.
- **F5, the source that "A6" names, and what the new first sentence asks.**
  - **The source.** A search of `docs/` and `governance/` for the label finds Brief A's block-on-sight item A6 in `governance/forms/engine/ADMISSION-PREREGISTRATION.md`, §12a "Block-on-sight". That section says it is copied from Brief A's draft, `state/drafts/post-tag/DRAFT-2-BRIEF-A-admission-and-session-lifecycle.md`, section "Block-on-sight conditions (cite in every review)", which holds the same line. The module comment's first line names the file as Brief A's kernel half. `engine/tests/session_identity.rs`'s module comment names the same item as "block-on-sight A6". No file under `docs/` holds the label. The other uses under `governance/` are unrelated: a test label in `governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md` and an open point named OPEN-A6. A6 reads, verbatim from §12a:
    `> - **A6** No perf claim, no docs/08 row, no duration in any walkthrough row (ADR-018).`
  - **The same preregistration applies the label more widely than its letter.** Three places:
    - §1, its first bullet: its first sentence bars a performance claim and a docs/08 row, not even proposed (boundary 10; A6) (paraphrase); its second sentence reads, verbatim: `No duration appears in any row, table or walkthrough step (ADR-018).` (the line goes on);
    - §8 "Standing rules", verbatim: `- No duration anywhere (ADR-018); no perf word anywhere (boundary 10).`;
    - Amendment 2 item 12, a span of one line, verbatim: `no duration, rate or performance word anywhere (A6)`.

    The module comment's present sentence follows Amendment 2 item 12's reading.
  - **ADR-018** (`docs/adr/ADR-018-what-cancellation-acknowledged-means.md`, read whole) binds cancellation figures. Item 1 says, verbatim: `No cancellation figure may be published without naming which pair of instants it spans.`. Items 2 to 6 bind how a budget is scored and reported. It holds no sentence on what a test may assert of a duration, a rate or performance. The preregistration cites it for "no duration" (§1, §8, §10).
  - **What the new first sentence asks.** Four things, of the file's tests only:
    - no asserted duration;
    - no asserted rate;
    - no asserted performance figure;
    - no performance word in an assertion's message.

    Each falls within what the source asks under A6 and ADR-018 as it applies them (Amendment 2 item 12 for duration, rate and performance word; §8 for duration; §1 for a performance claim). The sentence therefore asks no more than the source and ADR-018 ask. Read alone, A6's letter in §12a limits "duration" to walkthrough rows, and ADR-018's own text asks none of the four. The sentence also asks less than §8 and Amendment 2 item 12, which say "anywhere": it binds the tests' assertions and their messages, not every word in the file. That narrowing is the ruling's (ADV-2026-12-04-32 item 5, paraphrase: the sentence is false by its letter and means a rule on what the tests assert). This form records it and decides nothing about it.
- **F6, the two lines and where they stand.** The module comment is the file's 25 lines that begin `//!`. These two lines are its fourth paragraph and the whole of it, with a `//!` line before them that closes the "**Not a gate test.**" paragraph and a `//!` line after them that opens the paragraph on `SOURCE-WATCHER-PREREGISTRATION.md` §2b's Amendment 1 update (§2).
- **F7, CI and format.**
  - `.github/workflows/product-ci-rust.yml` runs on a pull request whose paths include `kernel/**`. Its job `workspace` runs the step `cargo test --workspace --locked` in a matrix whose job names are, verbatim:
    - `cargo test --workspace (windows-latest)` (on `windows-2022`);
    - `L1 portable correctness · cargo test --workspace (ubuntu-24.04)`;
    - `L1 portable correctness · cargo test --workspace (macos-latest)`.
  - `.github/workflows/rust-fmt.yml` runs on a pull request whose paths include `**/*.rs`. Its job `cargo fmt --check (workspace and src-tauri)` runs `cargo fmt --all -- --check --color never`.
  - The tree holds no `rustfmt.toml` at the base, so comments are not reflowed.
  - `kernel/Cargo.toml` declares `edition = "2021"`.
  - None of the file's tests is `#[ignore]`d.
  - By the drafter's count, the five new lines are 95, 99, 91, 96 and 39 columns wide.

## 2. The change

- **One file:** `kernel/tests/session_generation.rs`, its module comment alone. No test, no helper and no other comment changes, and no other file changes.
- **The two lines removed**, verbatim from the file:

```rust
//! No duration, no rate and no performance word appears in this file (ADR-018; A6). The
//! concurrency test asserts a *count*, never a time.
```

- **The five lines put in their place**, verbatim from ADV-2026-12-04-32 item 5:

```rust
//! No test in this file asserts a duration, a rate or a performance figure, and no assertion's
//! message carries a performance word (ADR-018; A6). The concurrency test asserts a *count*, never
//! a time. The file uses `std::time` in one place: `touch_modification_time` sets a file's
//! modification time 120 seconds past the present, so that the source reads as changed. No test
//! measures that span or waits for it.
```

- **Where they stand:** in the place of the two lines, as the module comment's fourth paragraph. The `//!` line before them and the `//!` line after them stay byte for byte, as does every other line of the file. Afterwards the module comment is 28 lines.
- **If a fact of §1 does not hold at the base,** or the five lines do not fit as they stand, the work stops and goes to the advisor. No word is changed to fit.

## 3. The check (ADV-2026-12-04-32 item 5): no run on this machine and no mutation

- **The base.** Before the change, the worker checks that `git diff --quiet a904c91651408aeb5af4f9e0e3d011b33f89188c <base> -- kernel/tests/session_generation.rs` exits 0, where `<base>` is the 40-hex merge base of the branch with main. If it does not, the facts of §1 may no longer hold: the work stops and goes to the advisor.
- **The diff.** The reviewer shows, by `git diff <main>...<head> -- kernel/tests/session_generation.rs` and by the names-only diff of the same range, that the change is §2's two lines removed and five lines added, in the module comment only, and in no other file.
- **The format.** The reviewer runs `rustfmt --edition 2021 --check kernel/tests/session_generation.rs`. The pull request's `cargo fmt --check (workspace and src-tauri)` job is read as well.
- **The run.** No test is added or changed, so no test runs on this machine and no mutation is made. A `verify-mutation` run is not an observation. The pull request's CI jobs of F7 are the run. The merge request names each job that ran the file's tests, by its name and run id.
- **A failing test** in a job that ran goes to the advisor with its log lines, and no merge request comes before the advisor has read them (ADV-2026-12-04-32 item 3, paraphrase).

## 4. The custodian's fact, and the second part, recorded and no more

- **The fact, the custodian's and not read by the drafter.** No `cut/` branch on the remote with a commit that main at a904c916 does not have changes `kernel/tests/session_generation.rs`. Four such branches change `kernel/tests/typed_terminal_codes.rs`:
  - b2-piece-1c-step-3-recovery-offer;
  - identity-scan-refuses-a-null-by-name;
  - text-id-opens-for-the-session-by-row-position;
  - text-id-reopen-with-a-recorded-declaration.
- **The method.** `git diff --quiet <main>...<branch> -- <path>` over every such branch, for each of the two paths.
- **The second part (ADV-2026-12-04-32 item 5).** `kernel/tests/typed_terminal_codes.rs` holds the same sentence in its module comment, on one line that reads, verbatim:
  `//! No duration, no rate and no performance word appears in this file (ADR-018; A6).`
  It also holds the same helper, `touch_modification_time`, with the same `std::time` line. It is not in this piece. The node records it as its second part, for when that file is free of the four branches; its words go to the advisor then.

## 5. The engine fact (ADV-2026-12-04-32 item 5, its last bullet), recorded and no more

- `engine/tests/admission_p4_corpus.rs` says of itself, in its module comment, that it holds no duration. The line reads, verbatim:
  `//! **Correctness only.** No duration, no rate, no timing anywhere in this file or in what it writes`
  It uses `std::time`: `today_utc` reads `std::time::SystemTime::now()` and `std::time::UNIX_EPOCH` for the generated table's date.
- `engine/tests/session_identity.rs` says of itself, in its module comment, that it holds no duration, rate or performance word (ADR-018; block-on-sight A6) (paraphrase). It uses `std::time`: its own `touch_modification_time` adds `std::time::Duration::from_secs(120)` to `std::time::SystemTime::now()`.
- Nothing changes in either file in this piece.

## 6. The form

- **The node:** `session-generation-module-comment-duration-sentence`, grade S4 (ADV-2026-12-04-32 item 5).
- **Its class:** the five-line form and the reviewer alone (ADV-2026-12-04-32 item 5). The out-of-scope claim is:
  - comment words only, in one test file of one module;
  - no test, helper or code line changes;
  - no ADR, wire, CRS, persistence or seam is touched, and nothing ADR-020, ADR-009 or ADR-021 governs;
  - no guarantee changes: the comment keeps its citation of ADR-018 and A6 and changes no ADR text;
  - the sentence states what the file's tests assert, which §1 confirms by reading.
- **Scope:** `kernel/tests/session_generation.rs` alone, the two lines of its module comment alone (ADV-2026-12-04-32 item 5). Any other file goes to the advisor before it changes.
- **Size:** 5 lines inserted and 2 deleted, 7 changed lines in one file, against §21c's 150 lines and 8 files. The declared line budget is 7. The change is fixed byte for byte, so any other count means the diff is not §2's change: the work stops and goes to the advisor.
- **Budget:** 30 minutes. This is the drafter's proposal; the node's PLAN entry sets the figure that binds.
- **May claim:**
  - that the module comment's sentence states what the file's tests assert, and the file's one use of `std::time`, as §1's facts confirm at the base;
  - that the file passes the format check, by the reviewer's `rustfmt --edition 2021 --check` and the pull request's format job;
  - for each platform, that the file's tests ran green only by a CI job of F7 that ran them, named with its run id; nothing for a platform whose job did not run them.
- **May not claim:**
  - any change of behaviour, test or guarantee;
  - any run on this machine;
  - anything of `kernel/tests/typed_terminal_codes.rs` or the two engine test files;
  - anything of the product code's own reads of a clock;
  - that a check passed before its run is filed.
- **The merge request** (ADV-2026-12-04-32 item 7) goes to the advisor after the gate. It names:
  - the commit of main the branch was cut from;
  - the gate;
  - each CI job that ran the file's tests, by name and run id.
- **The posture:** the gate gives the posture's three sentences (ADV-2026-11-29-06 item 2). This form does not draft them.

## Amendment 1 — 2026-12-04 — the custodian's: the gate; the gate's D1 by reference; no run on this machine; the CI jobs that ran the file's tests; the merge request

*References only. Nothing above is edited.*

1. **The gate:** the reviewer alone, PASS WITH NOTES at `1dbc59f7c2728ccb1b529c70e80fe1eb2bcbf094`, report `state/consults/gates/2026-12-04-session-generation-module-comment-duration-sentence-gate-at-1dbc59f7-reviewer.md`, gate-log row 997.
2. **D1, words only, by reference:** §1 F4 counts one assertion message whose words are the product's at run time; the gate report's Check 1 (F4) counts four, and its finding D1 stands as the correction. The sentence's truth does not change (the gate's Check 4).
3. **No run on this machine and no mutation** (§3). The worker ran the format check and verify-cites only; the gate ran the format check again (exit 0) and checked the text by script. The worker's one departure, an Edit call that failed because the file had not been read and was repeated after a read, leaves the bytes as the form's (the gate's Check 3).
4. **The CI jobs that ran the file's tests,** each at the head, each with a runner, each completed with success; each job's log shows every one of the file's 13 tests passing once and none failing:
   - the push run 47387837372: `cargo test --workspace (windows-latest)`, job 145232853118; `L1 portable correctness · cargo test --workspace (ubuntu-24.04)`, job 145232854163; `L1 portable correctness · cargo test --workspace (macos-latest)`, job 145232854116.
   - the pull_request run 47388227548: `cargo test --workspace (windows-latest)`, job 145234242697; `L1 portable correctness · cargo test --workspace (ubuntu-24.04)`, job 145234242171; `L1 portable correctness · cargo test --workspace (macos-latest)`, job 145234242513.
   The format job `cargo fmt --check (workspace and src-tauri)`, job 145234241487 of the pull_request run 47388227467, succeeded. All 7 pull_request runs at the head completed with success.
5. **Main:** its runs at `6abfd1c02b5a60d0ed48c5a0cd4371c711825da3` (PR 386's merge, its macOS job among them) and its 4 runs at `61f29224543a3c72cfb9e9ce53dbb50959dc2699`, the commit the branch was cut from, completed with success (ADV-2026-12-04-32 item 6).
6. **Next:** the merge request to the advisor (ADV-2026-12-04-32 item 7), naming `61f29224` as the commit of main the branch was cut from, the gate, and the six jobs of item 4.

## Amendment 2 — 2026-12-04 — the custodian's: merged; main's runs at the merge commit, its macOS job among them; the gate's finding and notes closed; what goes next; the closing records

*References only. Nothing above is edited.*

1. **Merged.** PR 387 is merged at its head `1dbc59f7c2728ccb1b529c70e80fe1eb2bcbf094` by the merge commit `e73805ff28572328ab84002ba781249a6f9a566d`, by GitHub, at 2026-12-04T18:14:23Z, on the advisor's MERGE verdict, filed at `state/consults/merge-checks/PR-387-1dbc59f7c272.md`, with ADV-2026-12-04-33 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-33-pr-387-merged-its-closing-records-the-gates-finding-and-notes-the-p4-corpus-file-stays-the-session-identity-comment-goes-next.md`).
2. **Main's runs at the merge commit,** read by gh to their end at 2026-12-04T18:34:15Z (ADV-2026-12-04-33 item 2): all seven completed with success, on push.
   - Product CI — Rust workspace, run 47395575051, its first attempt: its three jobs `L1 portable correctness · cargo test --workspace (macos-latest)`, job 145260096304, `cargo test --workspace (windows-latest)`, job 145260096760, `L1 portable correctness · cargo test --workspace (ubuntu-24.04)`, job 145260096887 each ran with a runner and succeeded; each job's log shows each of the file's 13 tests passing once and none failing.
   - The six others: Exposure scan 47395575123; Governance CI — plan, queue, site 47395575183; Pages — plan, site, deploy 47395575063; Ported notices 47395575188; Product CI — shell 47395575093; Rust fmt 47395575062.
   - **The macOS job got a runner** at that commit (`L1 portable correctness · cargo test --workspace (macos-latest)`, job 145260096304), so ADV-2026-12-04-32 item 3 was not needed.
3. **The gate's finding and notes** (ADV-2026-12-04-33 item 3; the gate at `state/consults/gates/2026-12-04-session-generation-module-comment-duration-sentence-gate-at-1dbc59f7-reviewer.md`): D1 is closed by Amendment 1 item 2; the three notes ask nothing; the worker's failed Edit, repeated after a read, is no refusal, and nothing follows.
4. **What goes next** (ADV-2026-12-04-33 items 4 to 6): `engine/tests/admission_p4_corpus.rs` stays as it is; `engine/tests/session_identity.rs` goes next at S4, as the PLAN node `session-identity-module-comment-duration-sentence`, its node and form to follow with ADV-2026-12-04-34, the advisor's answer to the one open point of lead-data's draft, which gives the comment's words as seven lines; this node's second part, `kernel/tests/typed_terminal_codes.rs`, waits.
5. **The closing records,** by literal paths, as logged at 2026-12-04T18:20:41Z (date -u, the hold note): the worktree D:/wt/sgd, with its branch kept on the remote at its head; the data folders D:/wt-data/sgd and D:/wt-data/sgd-gate; the read checkout D:/wt/read-1204o, which served the next node's draft. The piece had no build folder.
6. **The node is done.** The advisor's next merge waits for main's runs at `e73805ff` and at this records commit (ADV-2026-12-04-33 item 7).
