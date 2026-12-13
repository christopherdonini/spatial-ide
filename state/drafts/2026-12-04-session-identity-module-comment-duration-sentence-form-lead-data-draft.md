*Lead-data's draft of the form for the PLAN node `session-identity-module-comment-duration-sentence`, read at main `e73805ff28572328ab84002ba781249a6f9a566d`, as revised under ADV-2026-12-04-34. Filed by the custodian from the agent's final message of that revision, with the harness's two-space indent removed and otherwise byte for byte; the agent wrote no file. Its first draft, at the same commit, gave the five lines of ADV-2026-12-04-33 item 5 and one open point; ADV-2026-12-04-34 answered that point, and this revision supersedes the first draft, which is not filed. The form is committed as `governance/forms/engine/SESSION-IDENTITY-MODULE-COMMENT-DURATION-SENTENCE-PREREGISTRATION.md`, its text byte for byte the block fenced as markdown below. Before this filing the custodian checked by script, at that commit: each passage the form marks verbatim, against the file it names; the two lines removed, against the test file; the seven lines put in, against ADV-2026-12-04-34 item 2; the three test job names, against main's Rust workspace run 47395575051; and the drafter's counts (the seven widths; 12 module comment lines, 17 after; 18 tests; one call of modified and two of set_modified; one line naming std::time). The read checkout the revision used was removed at 2026-12-04T18:45:35Z (date -u, the hold note).*

---

SID FORM DRAFT: governance/forms/engine/SESSION-IDENTITY-MODULE-COMMENT-DURATION-SENTENCE-PREREGISTRATION.md; LINES: 7/2; OPEN POINTS: none

## The new fact, confirmed (ADV-2026-12-04-34 item 3)

I read `engine/tests/session_identity.rs` in D:/wt/read-1204p at e73805ff. A search for `modified` finds three lines: one call of `modified` and two calls of `set_modified`.

- **`modified`: 1 call.** It is in the test `a_change_the_descriptor_cannot_see_is_not_reported_and_is_not_a_check_that_passed`, verbatim: `    let modified = before.modified().expect("mtime");`
- **`set_modified`: 2 calls.**
  - In the helper `touch_modification_time`, verbatim: `        .set_modified(now)`. This one writes the helper's own `now`.
  - In the same test, verbatim: `        .set_modified(modified)`, followed by `.expect("restore mtime")`.
- **Outside the helper,** only that one test calls each method, and each once.
- **The value written back is the value read.** The binding `modified` is not `mut`, and nothing in between assigns it. Between the read and the write the test does four things:
  - flips one byte;
  - rewrites the file with `std::fs::write`;
  - checks the file's length;
  - reopens the file.
- **No clock.** The test calls no `SystemTime::now` or `Instant`, and no sleep.

The fact holds. After the change the module comment is 17 lines (12 − 2 + 7). By my count the seven lines are 98, 89, 98, 98, 65, 95 and 96 columns wide.

## The revised form, ready to commit

````markdown
# engine: the module comment's sentence on durations in `engine/tests/session_identity.rs` states what the file's tests assert and where the file handles time (session-identity-module-comment-duration-sentence) — five-line short form (`AUTONOMY.md` §21d)

Committed before any change, per the short-form discipline; append-only once committed. This is the PLAN node `session-identity-module-comment-duration-sentence`, lane `engine`. ADV-2026-12-04-33 item 5 placed it and graded it S4, under the delegation of 2026-11-13. ADV-2026-12-04-34 items 2 to 4 then replaced that item's five comment lines with seven lines and added one fact (paraphrase); the rest of item 5 stands.

The change, facts, scope, check and merge request follow ADV-2026-12-04-33 items 5 and 7, as ADV-2026-12-04-34 items 2 to 4 amend them. Three items are recorded in §4 and no more: ADV-2026-12-04-33 item 4 (the second engine test file), its item 6 (the first node's second part) and ADV-2026-12-04-34 item 5 (the first part stays as merged).

Lead-data drafted this form from the file at main e73805ff28572328ab84002ba781249a6f9a566d (PR 387's merge). The facts below are from that reading, and the gate checks them. The model is `governance/forms/kernel/SESSION-GENERATION-MODULE-COMMENT-DURATION-SENTENCE-PREREGISTRATION.md` with its Amendment 1.

Nothing below quotes a ruling or a form except where marked verbatim; every other sentence about one is a paraphrase. The seven new comment lines are byte-copied from ADV-2026-12-04-34 item 2, marked verbatim. Every other passage marked verbatim is byte-copied from the file it names.

---

## 1. Facts to confirm

Each fact is read from `engine/tests/session_identity.rs` at e73805ff, the branch's intended base (§3 checks the base). If a fact does not hold at the base, the work stops and goes to the advisor, and no word of §2's seven lines changes to fit.

- **F1, `std::time` in the file.** The path `std::time` stands on one line of the file. That line is the first statement of `touch_modification_time` and is, verbatim:
  `    let now = std::time::SystemTime::now() + std::time::Duration::from_secs(120);`
  - That one line holds two paths: `SystemTime::now()` and `Duration::from_secs(120)`. The clock is read there to compute a timestamp, not to time anything.
  - The file's only `std` `use` declaration is of `std::path::PathBuf`. It reaches `std::fs`, `std::path::Path` and `std::collections::HashMap` by path, and none of them is time. The file declares no `mod`.
  - After §2's change, the third new comment line also carries the text `std::time`, as a name in a comment and not as a use. A text search after the change therefore finds two lines, and the check reads the code line. In the same way, the sixth new line names the test of F2 as text in a comment.
- **F2, no other time.** Outside `touch_modification_time`, no line of the file calls a sleep, reads a clock or compares a span of time.
  - **The blocking receive.** Four tests drain a stream with `BatchStream::next_into`. It is a blocking receive that waits for the producer's next batch, not a timed wait. The file does not call `next_into_timeout`.
  - **The second time value (ADV-2026-12-04-34 item 3).** Outside `touch_modification_time`, only `a_change_the_descriptor_cannot_see_is_not_reported_and_is_not_a_check_that_passed` calls `modified` and `set_modified`, each once, and it writes back the value it read.
    - **The calls in the file.** There is one call of `modified` and two of `set_modified`:
      - `modified`, once, in that test, verbatim: `    let modified = before.modified().expect("mtime");`
      - `set_modified`, in `touch_modification_time`, verbatim: `        .set_modified(now)`. It writes the helper's own `now` (F1).
      - `set_modified`, in that test, verbatim: `        .set_modified(modified)`, followed by `.expect("restore mtime")`.
    - **The same value.** The binding `modified` is not `mut`, and no line between the read and the write assigns it. Between them the test flips one byte, rewrites the file with `std::fs::write`, asserts the file's length and reopens the file.
    - **No clock.** By the standard library's signatures the value is a `std::time::SystemTime`, though no `std::time` path is written there. It is read from the file's metadata, not from a clock. The test calls no `SystemTime::now`, no `Instant` and no sleep, and it measures no span.
  - **Product code.** The product code the tests call holds the file's modification time as one of the descriptor's four components (`SourceDescriptor::components_differing_from`, `engine/src/descriptor.rs`). That is not the file's use, and §2's sentence speaks of the file.
  - **Words of time or speed outside the helper.** A search of the file finds them in comment text only:
    - in the module comment, "fast admission" and "late-generation rejection", the names of G-A1 and G-A3 (F6);
    - "performing" and "timing fields" (F6);
    - `**No duration is asserted or claimed.**` (verbatim) and `bound the interval` (verbatim), both in the doc comment of `the_post_check_reports_the_footer_bytes_it_read`, which also speaks of the post-check's "cost" in bytes;
    - "races", "flaky" and "blocking send" in the doc comment of `a_clean_stream_whose_source_changed_terminates_as_source_changed`;
    - "budget" in a comment inside `the_descriptor_is_read_at_open_and_reports_the_footer_bytes_it_read`, which says that nothing compares the count to a budget;
    - "forward" in the helper's doc comment;
    - "forever" in the closing `//` comment, inside the former test name `a_filesystem_with_no_modification_time_degrades_rather_than_refusing_forever` (verbatim);
    - "modification time" and "mtime" in several comments, each naming a file attribute.

    Two local variables are named `now`. One is inside the helper. The other is in the test of the second time value and holds a `SourceDescriptor`, not a time.
- **F3, the callers.** Two tests call `touch_modification_time`, each once, with the line `    touch_modification_time(&path);` (verbatim). Each call makes the source read as changed while a stream is open.
  - **`a_clean_stream_whose_source_changed_terminates_as_source_changed`** calls it under a comment that opens, verbatim, `    // Change the source while the stream is open. **The modification time only, bytes untouched**:`. By reading, it asserts three things:
    - more batches arrived than `MAX_QUEUED_BATCHES`;
    - the terminal is `EngineError::SourceChanged` and its detail contains `mtime`;
    - the stream's stats hold a source-changed detail.
  - **`a_cancelled_stream_keeps_its_cancelled_terminal_while_the_change_is_still_recorded`** calls it before `cancel.cancel()`. It asserts three things:
    - the terminal is not `SourceChanged`;
    - any terminal error is `EngineError::Cancelled`;
    - the stats hold a source-changed detail.

  No assertion reads, measures or waits for the 120 seconds. The `mtime` check asserts that the component differed, not by how much. Two doc comments also name the helper: the helper's own, and that of `a_clean_stream_whose_source_changed_terminates_as_source_changed`. Neither is a call.
- **F4, the assertion messages.** I read the message of every `assert!`, `assert_eq!` and `panic!` in the file, and of every `expect`.
  - **Literal words.** No literal message holds a word of speed or of time taken. Words of time of other kinds stand in these places:
    - `reopen to set mtime`, `set mtime`, `mtime` and `restore mtime` (verbatim), `expect` messages that name a file attribute;
    - `a query issued after a detected change must refuse, got {:?}` (verbatim, in `the_pre_check_refuses_by_name_when_the_source_is_replaced_under_an_open_dataset`), a word of order;
    - `rule (ii): the check still runs on a cancelled stream and its finding is still recorded` (verbatim, in `a_cancelled_stream_keeps_its_cancelled_terminal_while_the_change_is_still_recorded`), a word of continuance;
    - "never" in two messages: `a cancel is never reported as a source change, got {terminal:?}` (verbatim, same test), and the "NOT DETECTED" message of `a_change_the_descriptor_cannot_see_is_not_reported_and_is_not_a_check_that_passed`.
  - **Messages that insert values at run time: 19.** 12 are messages of `assert!` or `assert_eq!`. The other 7 are `panic!` messages in match arms that act as assertions.
    - **`the_session_tier_record_says_neither_unique_nor_snapshot`: 2,** each inserting `{recorded}`.
      - `{recorded}` joins three of the product's fixed strings: `IdSource::as_envelope_value`, `IdUniqueness::as_str` and `SESSION_IDENTITY_STATEMENT` (`engine/src/identity.rs`).
      - For this file's keyless fixture the first is `session-ordinal:file_row_number`; another tier would name a column.
      - None of the three holds a duration or a word of speed.
    - **`a_directory_source_is_refused_by_name_rather_than_as_an_unreadable_file`: 2,** an assertion message inserting `{detail}` and a `panic!` inserting `other.err()` through `{:?}`.
      - The detail comes from `partitioned_source_detail` (`engine/src/dataset.rs`): the path followed by fixed words.
      - The engine's words hold no duration and no word of speed. The path's leading part is the checkout's place on the machine.
    - **`a_declared_mapping_to_a_missing_column_still_refuses_rather_than_falling_to_the_session_tier`: 1,** a `panic!` inserting `other.err()` through `{:?}`.
    - **`the_pre_check_refuses_by_name_when_the_source_is_replaced_under_an_open_dataset`: 4.**
      - Two assertion messages insert `{detail}`: one in the `size` assertion and one in the `footer-hash` assertion. The detail comes from `SourceDescriptor::refuse_if_changed`: braces around component names drawn from the fixed set `size`, `mtime`, `footer-length` and `footer-hash`. It holds no duration and no word of speed.
      - Two `panic!` messages insert `{other:?}` of `check_source_unchanged`'s result and `other.err()` of `stream`'s result.
    - **`a_clean_stream_whose_source_changed_terminates_as_source_changed`: 3.**
      - The batch-count message inserts `{MAX_QUEUED_BATCHES}` and `{batches}`: numbers only, a product constant and the test's own count.
      - The `mtime` assertion's message inserts `{detail}`, the post-check's detail, of the same shape as above.
      - A `panic!` inserts `{other:?}` of the terminal.
    - **`a_cancelled_stream_keeps_its_cancelled_terminal_while_the_change_is_still_recorded`: 2,** inserting `{terminal:?}` and `{e:?}`.
    - **`the_post_check_reports_the_footer_bytes_it_read`: 1,** inserting `{reported}` and `{FOOTER_DESCRIPTOR_MAX_BYTES}`: numbers only, both byte counts.
    - **`a_source_deleted_mid_session_refuses_as_source_changed_not_as_an_unreadable_file`: 2,** an assertion message inserting `{detail}` and a `panic!` inserting `{other:?}`.
      - Here the detail is the "could not be re-read" form from `refuse_if_changed_or_unreadable`. It carries the engine's text of the read failure: the path and the operating system's error text.
    - **`a_path_holding_any_glob_metacharacter_where_no_file_exists_is_refused_by_name`: 2,** an assertion message inserting `{name}` and `{detail}`, and a `panic!` inserting `{name}` and `other.err()`.
      - `{name}` is the test's own literal. The detail is the glob form from `partitioned_source_detail`: the path text followed by fixed words.

    The model form's Amendment 1 item 2 cites its gate's finding D1, which counted the model file's messages by the same rule.
  - **What the `{:?}` insertions print.** The 7 `panic!` messages and the two insertions in `a_cancelled_stream_keeps_its_cancelled_terminal_while_the_change_is_still_recorded` print the derived `Debug` of `EngineError` (`engine/src/error.rs`), or of an `Option` or `Result` holding one.
    - No variant carries a duration field. Every field is a `String`, a `&'static str`, a `u64`, a `usize` or a `Vec<String>`.
    - The one variant whose name holds a word of time is `TimingDependentOrdering`; its `cut` field can read `time-budgeted-first-batch`. `stream_inner` raises it only for a by-identity-ascending order with a time-budgeted cut. These tests cannot reach it:
      - `Dataset::stream` and `Dataset::stream_with_cancel` pass `RowOrdering::Unordered` and `BatchSizePolicy::default()`, whose cut is `SizeOnly` (`engine/src/stream.rs`);
      - `engine/src/dataset.rs` calls no stream method.
    - Some variants wrap text from DuckDB or the operating system (`Source`, `Query` and `ConnectionSetup` among them), and some details carry a path. The engine does not compose that text, and reading cannot bound its words. This is the limit of this fact.
  - **Not counted as messages.** On failure, Rust's `expect` and `unwrap` append the error's `Debug`, and `assert_eq!` prints its two values. Eighteen `expect` calls carry the engine's `EngineError`:
    - 11 on `Dataset::open`;
    - 4 on `stream` or `stream_with_cancel`;
    - 2 on a stream item;
    - 1 on `SourceDescriptor::of`.

    Their text is of the kinds described above.
- **F5, no comparison of time.** No assertion in the file compares a duration, a rate or a figure of speed. Each compares one of the following, by test:
  - a count of rows, ordinals or batches (`the_vendored_duckdb_exposes_file_row_number_on_read_parquet`, `a_clean_stream_whose_source_changed_terminates_as_source_changed`);
  - a byte count against `FOOTER_DESCRIPTOR_MAX_BYTES` or against another byte count (`the_descriptor_is_read_at_open_and_reports_the_footer_bytes_it_read`, `the_post_check_reports_the_footer_bytes_it_read`, `the_footer_ceiling_is_declared_in_code_and_degrades_rather_than_refusing`);
  - a file length and an offset (`a_change_the_descriptor_cannot_see_is_not_reported_and_is_not_a_check_that_passed`);
  - otherwise, an identity value, a variant, a code, a substring or an emptiness.
- **F6, the words ADV-2026-12-04-33 item 5 names as wrong, each with its place.**
  - `Duration::from_secs(120)`, in `touch_modification_time` (F1).
  - "fast admission", in the module comment's third paragraph as G-A1's name, in the span `G-A1 (fast admission asserted on read` (verbatim).
  - "performing", in the doc comment of `a_change_the_descriptor_cannot_see_is_not_reported_and_is_not_a_check_that_passed`, in its recorded mutation: `fails — and the descriptor would be performing the whole-file read boundary 6 forbids.` (verbatim). It is a verb about a read, not a word about performance.
  - "timing fields", in the doc comment of `the_post_check_reports_the_footer_bytes_it_read`, inside its quotation of the human's ruling of 2026-09-16: `timing fields, never silent, its <= 8 MiB bound named)".` (verbatim).

  Each stays after §2's change, and the new sentence does not speak of them: it binds the tests' assertions and their messages.
- **F7, the source that "A6" names, and what the new sentence asks.**
  - **The source.** I searched `docs/` and `governance/` for the label. No file under `docs/` holds it. Under `governance/`, Brief A's block-on-sight item A6 stands in `governance/forms/engine/ADMISSION-PREREGISTRATION.md`, §12a "Block-on-sight".
    - The phrase "block-on-sight A6", as this module comment writes it, stands nowhere else in the tree except the model form's §5, which quotes this file.
    - Other uses of the label under `governance/` are unrelated: a test label in `governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md`, open points named OPEN-A6, and items of other forms.
    - The module comment's first paragraph names the preregistration by its old path, `engine/ADMISSION-PREREGISTRATION.md`, which `governance/MOVED.tsv` maps to the path above. Nothing in this piece changes that line.
    - A6 reads, verbatim from §12a:
      `> - **A6** No perf claim, no docs/08 row, no duration in any walkthrough row (ADR-018).`
  - **The same preregistration applies the label more widely than its letter**, in four places:
    - §1, its first bullet. Its first sentence bars a performance claim and a docs/08 row, not even proposed (boundary 10; A6) (paraphrase). Its second sentence reads, verbatim: `No duration appears in any row, table or walkthrough step (ADR-018).`
    - §8 "Standing rules", verbatim: `- No duration anywhere (ADR-018); no perf word anywhere (boundary 10).`
    - Amendment 1 item 9, a span of one line, verbatim: `No duration, no rate and no performance word anywhere`. The item goes on to say "in this piece (A6)" (paraphrase).
    - Amendment 2 item 12, a span of one line, verbatim: `no duration, rate or performance word anywhere (A6)`.

    This module comment's third paragraph follows Amendment 1 item 9: the same gate tests left to P5, the same corpus run left to P4, and the same three words.
  - **ADR-018** (`docs/adr/ADR-018-what-cancellation-acknowledged-means.md`, read whole) binds cancellation figures. Item 1 says, verbatim: `No cancellation figure may be published without naming which pair of instants it spans.`.
    - Items 2 to 6 bind how a budget is scored and reported. Item 7 is struck. The appended note of 2026-11-22 says where `cancel_requested` is stamped.
    - The ADR holds no sentence on what a test may assert of a duration, a rate or performance.
  - **What the new sentence asks.** It keeps the statement that nothing in the file times anything (F1, F2). It then asks four things of the file's tests:
    - no asserted duration;
    - no asserted rate;
    - no asserted performance figure;
    - no performance word in an assertion's message.

    It also states where the path `std::time` stands and the one test that reads and restores a file's modification time (F1, F2). Those are statements of fact, not rules.
    - Each of the four falls within the preregistration's applied reading of A6 and ADR-018: Amendment 1 item 9 and Amendment 2 item 12 for all three words, §8 for a duration and a performance word, and §1 for a performance claim. The sentence therefore asks no more than that reading.
    - It asks less than §8, Amendment 1 item 9 and Amendment 2 item 12, which say "anywhere": it binds the tests' assertions and their messages, not every word of the file. That narrowing is the ruling's (ADV-2026-12-04-33 item 5, paraphrase: the module comment says there is no such word anywhere in the file, and the file holds the words F6 lists).
    - Read against §12a's letter alone, or against ADR-018's text alone, it asks more than either, since neither binds a test's assertions.

    This form records this and decides nothing about it.
- **F8, the two lines and where they stand.** The module comment is the file's 12 lines that begin `//!`. Its third paragraph opens with `**What this module does not do.**` (verbatim). The two lines end that paragraph and the module comment.
  - The line before them is, verbatim:
    `//! and G-A4 (no generation persisted) are **P5**'s and are not approximated here. It runs no corpus`
    Its last sentence goes on into the first of the two lines.
  - After them comes an empty line, then `use std::path::PathBuf;` (verbatim).
  - After §2's change, the module comment is 17 lines: 12, less the two removed, plus the seven added.
- **F9, CI and format.**
  - **Tests.** `.github/workflows/product-ci-rust.yml` runs on a pull request whose paths include `engine/**`. Its job `workspace` runs the step `cargo test --workspace --locked` with `fail-fast: false`, in a matrix whose job names are, verbatim:
    - `cargo test --workspace (windows-latest)` (on `windows-2022`);
    - `L1 portable correctness · cargo test --workspace (ubuntu-24.04)`;
    - `L1 portable correctness · cargo test --workspace (macos-latest)`.
  - **Format.** `.github/workflows/rust-fmt.yml` runs on a pull request whose paths include `**/*.rs`. Its job `cargo fmt --check (workspace and src-tauri)` runs `cargo fmt --all -- --check --color never`.
  - **No reflow.** The tree holds no `rustfmt.toml` or `.rustfmt.toml` at the base, so comments are not reflowed.
  - **The crate.** `engine/Cargo.toml` declares `edition = "2021"`. Its dev-dependency on the crate itself turns on the `fixture` feature that the file's `use` of `spatial_engine::fixture` needs. No `[[test]]` entry gates the file.
  - **Every test runs.** The file holds 18 tests. None is `#[ignore]`d and none is under a `cfg` attribute. The one `cfg!` is a value inside an assertion of `a_glob_source_is_refused_by_name_and_a_plain_missing_path_is_not`.
  - **Widths.** By the drafter's count, the seven new lines are 98, 89, 98, 98, 65, 95 and 96 columns wide.

## 2. The change

- **One file:** `engine/tests/session_identity.rs`, its module comment alone. No test, no helper and no other comment changes, and no other file changes.
- **The two lines removed**, verbatim from the file:

```rust
//! file — that is **P4**. And nothing in it times anything: there is no duration, no rate and no
//! performance word anywhere in this file (ADR-018; block-on-sight A6).
```

- **The seven lines put in their place**, verbatim from ADV-2026-12-04-34 item 2:

```rust
//! file — that is **P4**. And nothing in it times anything: no test asserts a duration, a rate or
//! a performance figure, and no assertion's message carries a performance word (ADR-018;
//! block-on-sight A6). The path `std::time` stands in one place: `touch_modification_time` sets a
//! file's modification time 120 seconds past the present, so that the source reads as changed. No
//! test measures that span or waits for it. Outside that helper,
//! `a_change_the_descriptor_cannot_see_is_not_reported_and_is_not_a_check_that_passed` reads a
//! file's modification time and writes the same value back after its change; it reads no clock.
```

- **Where they stand:** in the place of the two lines, as the end of the module comment's third paragraph and of the module comment. The line before them, the empty line after them and every other line of the file stay byte for byte. Afterwards the module comment is 17 lines.
- **If a fact of §1 does not hold at the base,** or the seven lines do not fit as they stand, the work stops and goes to the advisor. No word is changed to fit.

## 3. The check (ADV-2026-12-04-33 item 5, ADV-2026-12-04-34 item 4): no run on this machine and no mutation

- **The base.** Before the change, the worker checks that `git diff --quiet e73805ff28572328ab84002ba781249a6f9a566d <base> -- engine/tests/session_identity.rs` exits 0. Here `<base>` is the 40-hex merge base of the branch with main. If the command does not exit 0, the facts of §1 may no longer hold: the work stops and goes to the advisor.
- **The diff.** The reviewer shows that the change is §2's two lines removed and seven lines added, in the module comment only, and in no other file. The evidence is `git diff <main>...<head> -- engine/tests/session_identity.rs` and the names-only diff of the same range.
- **The format.** The reviewer runs `rustfmt --edition 2021 --check engine/tests/session_identity.rs`, and reads the pull request's `cargo fmt --check (workspace and src-tauri)` job as well.
- **The run.** No test is added or changed, so no test runs on this machine and no mutation is made. A `verify-mutation` run is not an observation. The pull request's CI jobs of F9 are the run. The merge request names each job that ran the file's tests, by its name and run id, together with the commit of main the branch was cut from.
- **A failing test** in a job that ran goes to the advisor with its log lines, as for the first part (the model form's §3, paraphrase). No merge request comes before the advisor has read them.

## 4. The custodian's fact, and what stays, recorded and no more

- **The fact, the custodian's and not read by the drafter.**
  - No `cut/` branch on the remote that has a commit main at e73805ff lacks changes `engine/tests/session_identity.rs`. The method was `git diff --quiet origin/main...<branch> -- engine/tests/session_identity.rs`, run over every such branch.
  - Between PR 387's merge parent c5080a42 and e73805ff, only `kernel/tests/session_generation.rs` changed (by git, the custodian's).
- **`engine/tests/admission_p4_corpus.rs` stays as it is (ADV-2026-12-04-33 item 4).** Its module comment holds the line, verbatim:
  `//! **Correctness only.** No duration, no rate, no timing anywhere in this file or in what it writes`
  - Its helper `today_utc` reads `std::time::SystemTime::now()` and `std::time::UNIX_EPOCH` for the date in the generated table's header.
  - The ruling holds that a date is no duration, rate or timing (paraphrase).
  - The same words stand in a string the test writes into the generated record, so a change there would not be a change of comment words alone (paraphrase).

  Nothing in that file changes in this piece.
- **The first node's second part, `kernel/tests/typed_terminal_codes.rs`, waits** (ADV-2026-12-04-33 item 6). It is not in this piece.
- **The first part stays as merged** (ADV-2026-12-04-34 item 5). The ruling's reason, in paraphrase: `kernel/tests/session_generation.rs` calls `set_modified` in its helper alone and never `modified`, so its sentence has one reading.

## 5. The form

- **The node:** `session-identity-module-comment-duration-sentence`, grade S4 (ADV-2026-12-04-33 item 5), lane `engine`.
- **Its class:** the five-line form and the reviewer alone, with lead-data drafting (ADV-2026-12-04-33 item 5, by its reference to the first part; ADV-2026-12-04-34 item 4). The out-of-scope claim is:
  - comment words only, in one test file of one module;
  - no test, helper or code line changes;
  - no ADR, wire, CRS, persistence or seam is touched, and nothing that ADR-020, ADR-009 or ADR-021 governs;
  - no guarantee changes: the comment keeps its citation of ADR-018 and block-on-sight A6 and changes no ADR text;
  - the sentence states what the file's tests assert and where the file handles time, which §1 confirms by reading.
- **Scope:** `engine/tests/session_identity.rs` alone, and the two lines of its module comment alone (ADV-2026-12-04-33 item 5). Any other file goes to the advisor before it changes.
- **Size:** 7 lines inserted and 2 deleted (ADV-2026-12-04-34 item 4): 9 changed lines in one file, against §21c's 150 lines and 8 files. The declared line budget is 9. The change is fixed byte for byte, so any other count means the diff is not §2's change: the work stops and goes to the advisor.
- **Budget:** 30 minutes. This is the drafter's proposal; the node's PLAN entry sets the figure that binds.
- **May claim:**
  - that the module comment's sentence states three things truly, as §1's facts confirm at the base:
    - what the file's tests assert;
    - where the path `std::time` stands;
    - the one test that reads and restores a file's modification time;
  - that the file passes the format check, by the reviewer's `rustfmt --edition 2021 --check` and the pull request's format job;
  - for each platform, that the file's tests ran green, but only by a CI job of F9 that ran them, named with its run id. Nothing may be claimed for a platform whose job did not run them.
- **May not claim:**
  - any change of behaviour, test or guarantee;
  - any run on this machine;
  - anything of `engine/tests/admission_p4_corpus.rs` or `kernel/tests/typed_terminal_codes.rs`;
  - anything of the product code's own reads of a file's modification time or of a clock;
  - anything of the text DuckDB or the operating system puts into a refusal (F4);
  - that a check passed before its run is filed.
- **The merge request** goes to the advisor after the gate. It names:
  - the commit of main the branch was cut from;
  - the gate;
  - each CI job that ran the file's tests, by name and run id.

  It waits until main's runs at e73805ff and at PR 387's closing-records commit have been read (ADV-2026-12-04-33 item 7, paraphrase).
- **The posture:** the gate gives the posture's three sentences (ADV-2026-11-29-06 item 2). This form does not draft them.
````

## Files I read for this revision

- `D:/wt-data/sid/ref/ADV-2026-12-04-34.md`, whole. I have no hashing tool, so its size and sha256 are the brief's and I did not check them.
- In `D:/wt/read-1204p/engine/tests/session_identity.rs`:
  - a search for `modified`, `set_modified` and the `//!` lines;
  - the helper `touch_modification_time` with its doc comment;
  - the test `a_change_the_descriptor_cannot_see_is_not_reported_and_is_not_a_check_that_passed` with its doc comment.
- Everything else in the form comes from my first draft's reading of the same commit in `D:/wt/read-1204o`.

REPORT PATH: state/drafts/2026-12-04-session-identity-module-comment-duration-sentence-form-lead-data-draft.md. I wrote no file, so I have no sha256 to give; this message is the report.

No call was refused.
