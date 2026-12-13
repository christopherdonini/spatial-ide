*Lead-data's draft of the form for the PLAN node `session-generation-module-comment-duration-sentence`, read at main `a904c91651408aeb5af4f9e0e3d011b33f89188c`. Filed by the custodian from the agent's final message, with the harness's two-space indent removed and otherwise byte for byte; the agent wrote no file. The form is committed as `governance/forms/kernel/SESSION-GENERATION-MODULE-COMMENT-DURATION-SENTENCE-PREREGISTRATION.md`, its text byte for byte the block fenced as markdown below except one line: in F5, the line on the admission form's §1 quoted that bullet in a code span holding a code span of its own, which verify-quotes cannot read as one quotation. Before the commit the custodian rewrote that line to quote the bullet's second sentence verbatim and to paraphrase its first, marked so; no other byte differs. The custodian checked each passage the draft marks verbatim against the file it names at that commit, and the five new lines against ADV-2026-12-04-32 item 5, by script, before this filing.*

---

SGD FORM DRAFT: governance/forms/kernel/SESSION-GENERATION-MODULE-COMMENT-DURATION-SENTENCE-PREREGISTRATION.md; LINES: 5/2; OPEN POINTS: none

Result: I drafted the five-line form for `session-generation-module-comment-duration-sentence`, read at a904c916 in D:/wt/read-1204n. All five facts in ruling item 5 hold. No file was written.

Blocking questions: none.

Two non-blocking notes for you:
- The node name `session-generation-module-comment-duration-sentence` does not appear in `governance/PLAN.yaml` at a904c916. I searched for the name and found nothing, so the form's 30-minute budget is my proposal. The node's PLAN entry sets the figure that binds.
- Your grounds ask for "no more and no less". Measured against the A6 source as that source applies its labels, the new sentence asks no more. It does ask less than the source's word "anywhere": it binds what the tests assert and what assertion messages say, not every word in the file. That narrowing comes from the ruling (item 5, "What is wrong", paraphrase). The form records it under F5 and decides nothing about it. A6's own words in §12a, and ADR-018's own text, are narrower still; F5 gives the detail.

## The facts of section 1, each with its place
- **F1.** At the base, `std::time` stands on one line of `kernel/tests/session_generation.rs`: the first statement of `touch_modification_time`. That one line holds two paths, `SystemTime::now()` and `Duration::from_secs(120)`. The file's `use` declarations import only `std::path` and `std::sync`. Holds.
- **F2.** Outside `touch_modification_time`, no line of the file calls a sleep, reads a clock or compares a span of time. The search's other hits are comment words or message words: "clock" in the doc comments of `dead_generation_attributions_are_pruned_rather_than_accumulating` and `the_dead_ticket_record_is_bounded`, "instant" in a comment in `the_registry_is_consistent_when_two_threads_use_it_at_once`, and "eventually". The product code the tests call does read a clock (`Instant::now()` in `GenerationRegistry::attribute_ticket` and `invalidate`, `kernel/src/skp.rs`), but that is not the file's own use. Holds.
- **F3.** One test calls the helper: `a_ticket_whose_generation_ended_refuses_at_redemption_with_its_typed_code`, at its step 2. It asserts a refusal code and a detail prefix, and nothing about the 120 seconds. Holds.
- **F4.** No `assert!`, `assert_eq!`, `assert_ne!` or `expect` message in the file holds a word of speed or of time taken. The form records the other time words it found. Holds.
- **F5.** The A6 source is `governance/forms/engine/ADMISSION-PREREGISTRATION.md`, §12a "Block-on-sight". That section copies Brief A's draft (`state/drafts/post-tag/DRAFT-2-BRIEF-A-admission-and-session-lifecycle.md`, section "Block-on-sight conditions (cite in every review)"). ADR-018's text holds no rule on what a test may assert. "No more" holds against the preregistration's own §1, §8 and Amendment 2 item 12. Holds, with the note above.
- **F6 (the two lines) and F7 (CI and format)** are recorded in the form.

## The form's whole text

```markdown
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
    - §1, its first bullet, verbatim: `- **No performance claim, no `docs/08` row, not even proposed** (boundary 10; A6). No duration appears in any row, table or walkthrough step (ADR-018).` (the bullet's first two sentences; the line goes on);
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
```

## Files read (all in D:/wt/read-1204n at a904c916 unless a path says otherwise)
- D:/wt-data/sgd/ref/ADV-2026-12-04-32.md: whole. I have no hashing tool, so I did not check its size or sha256.
- `kernel/tests/session_generation.rs`: whole.
- `docs/adr/ADR-018-what-cancellation-acknowledged-means.md`: whole.
- `governance/forms/engine/ADMISSION-PREREGISTRATION.md`: §0 to §1, §8 to §12e, Amendment 2 items 8 to 12, and its heading list.
- `state/drafts/post-tag/DRAFT-2-BRIEF-A-admission-and-session-lifecycle.md`: its headings and A6 lines only, by search.
- Searches for `\bA6\b`: all of `docs/` (no match) and `governance/` (file list; content in `governance/forms/engine/*`, `governance/DECISIONS-PENDING.md`, `governance/PLAN.yaml`, `governance/forms/frontends/OWNER-INVALIDATION-PREREGISTRATION.md`).
- `governance/forms/kernel/INVALIDATE-GENERATION-CLAUSE-OBSERVED-BY-A-TEST-PREREGISTRATION.md`: whole.
- `governance/AUTONOMY.md`: §21a's end, §21b, §21c, §21d.
- `scripts/plan/forms-layout.mjs`: whole.
- `engine/tests/admission_p4_corpus.rs`: its module comment, `today_utc`'s start, and the generated header's lines, plus a search for time words.
- `engine/tests/session_identity.rs`: its module comment and helpers, plus a search for time words.
- `kernel/tests/typed_terminal_codes.rs`: searches only, for `touch_modification_time`, `std::time` and "No duration".
- `kernel/src/skp.rs`: a search only, for `Instant::now`, `fn prune_locked` and `fn mint_for_open`.
- `.github/workflows/rust-fmt.yml`: whole.
- `.github/workflows/product-ci-rust.yml`: its triggers and the `workspace` job.
- `kernel/Cargo.toml`: the edition line only, by search. Also searched for a `rustfmt.toml` (none found) and for the node name in `governance/PLAN.yaml` (not found).
- The Owner's index sections of `kernel/README.md` and `engine/README.md`.
- `.claude/agents/architect.md`: its first 20 lines.

REPORT PATH: state/drafts/2026-12-04-session-generation-module-comment-duration-sentence-form-lead-data-draft.md. I did not write the file, as the brief directs, so there is no sha256; the report is this message.

No call was refused.
