# session-generation-module-comment-duration-sentence: the reviewer's gate at 1dbc59f7, the reviewer's report

*The reviewer's final message, filed by the custodian byte for byte with the two-space indent the harness adds removed (14985 bytes, sha256 fb2810f01ba13e9787eb38939b59bd5f8b58578666b8e0ff1803760ae54b39e5). It was dispatched before 2026-12-04T17:32:10Z and its message was received before 2026-12-04T17:38:34Z (date -u, the hold note). By the facts script (ADV-2026-11-26-02), its records from 2026-12-04T17:32:03.211Z to 2026-12-04T17:37:23.671Z, 52 on claude-opus-5-5; its calls: Bash 48, Read 10, SubagentHandback 1. The gate is the piece's only one, the reviewer alone on its five-line form (`governance/forms/kernel/SESSION-GENERATION-MODULE-COMMENT-DURATION-SENTENCE-PREREGISTRATION.md`), with no run on this machine and no mutation. Its finding D1, words only, corrects the form's F4 count by this report; the form is append-only, and the closing amendment cites this report for it.*

---

VERDICT: PASS WITH NOTES — cut/session-generation-module-comment-duration-sentence @ 1dbc59f7c2728ccb1b529c70e80fe1eb2bcbf094 (base main 61f29224543a3c72cfb9e9ce53dbb50959dc2699). The diff is exactly the form's bytes, and each clause of the five new lines is true of the file at the head. There is one Documentation finding, on the form's F4 count. It is words only, and the gate reference the merge request already has to carry fixes it.

Preconditions: HEAD is 1dbc59f7c2728ccb1b529c70e80fe1eb2bcbf094. The porcelain was empty at the start and is still empty at the end. The merge base with 61f29224 is 61f29224. `git diff --quiet a904c916… 61f29224… -- kernel/tests/session_generation.rs` exited 0, so the facts the form read at a904c916 hold at the base. The two reference files match the brief's sizes and sha256s. The form at that sha256 (dd2afe69…) is the one committed on main at 61f29224 under governance/forms/kernel/. The filed directive copy of the ruling is the reference file with a filing header added in front (checked by diff).

## Check 1 — the form's facts F1 to F7

- **F1: confirmed.**
  - At the base, `std::time` appears on one line, the first statement of `touch_modification_time`. That line holds `SystemTime::now()` and `Duration::from_secs(120)`.
  - At the head it appears on two lines: that same code line, and the third new comment line, where it is a mention, not a use.
  - The file's `std` use declarations are `std::path` and `std::sync` only. The other std items it reaches are by path (`std::thread::spawn`, `std::fs`), and neither is time.
  - The file pulls in `mod watch_support;`. I read `kernel/tests/watch_support/mod.rs` whole: it has no `std::time`, `Duration`, `Instant` or `sleep`. So "the file uses `std::time` in one place" is also true of the crate the file builds.
- **F2: confirmed, but its list of hits is incomplete.**
  - Outside `touch_modification_time`, no line sleeps, reads a clock or compares a span of time. There is no `Instant`, `SystemTime` or `sleep`, and no `Barrier`, `Condvar` or `recv` wait.
  - The concurrency test spawns two threads and joins them. A join waits for a thread to end, not for a span of time.
  - Extra hits my wider search found, all comment text, so F2's conclusion stands:
    - "timing" twice in the doc comment of `the_registry_is_consistent_when_two_threads_use_it_at_once` (verbatim spans: `never a timing`, `timing-dependent`);
    - the constant names `TICKET_TTL + TERMINAL_ENTRY_MAX_AGE` in the doc comments of `dead_generation_attributions_are_pruned_rather_than_accumulating` and `the_dead_ticket_record_is_bounded`;
    - "eventually" also in the doc comment of `live_generation_never_resurrects_an_invalidated_generation`, which records the mutation.
  - F2's product claim is confirmed: `GenerationRegistry` code in kernel/src/skp.rs takes `Instant::now()`.
- **F3: confirmed.**
  - One call site: `a_ticket_whose_generation_ended_refuses_at_redemption_with_its_typed_code`, at the step whose comment is verbatim `    // 2. The source changes under it.`.
  - It has two assertions: the refusal's `code` equals `engine.source_changed`, and the redemption's `detail` starts with `engine.source_changed: `. Neither reads or waits for the 120 s.
  - "performs" in the helper's doc comment is a verb.
- **F4: corrected.** Every literal message of an `assert!`, `assert_eq!`, `assert_ne!`, `expect` and `expect_err` was read; none holds a word of speed or of time taken. Confirmed.
  - The correction: F4 says that **one** message's words are the product's at run time. In fact **four** assertion messages insert product text when the test runs:
    - `refused.message` through `"{}"` in T1;
    - `{detail}` in T1's prefix assertion;
    - `{detail}` in both assertions of `an_unknown_handle_falls_through_to_the_ticket_registrys_own_refusal`.
  - T2's `detail` is the unknown-ticket refusal of `StreamRegistry::redeem` (kernel/src/skp.rs). That refusal ends with the verbatim span `expired after {TICKET_TTL:?}`, so if that assertion fails, its message prints a duration (`TICKET_TTL` = 30 s).
  - That is a duration, not a performance word, so the new sentence (which drops "duration" from its message clause) stays true. See finding D1.
- **F5: confirmed.**
  - §12a A6 is verbatim `> - **A6** No perf claim, no docs/08 row, no duration in any walkthrough row (ADR-018).`
  - The §1 first bullet's second sentence, §8's last bullet and Amendment 2 item 12's span each match the form's verbatim text byte for byte (read with sed).
  - ADR-018, read whole, holds no rule on what a test may assert. The verbatim item 1 sentence the form quotes is exact.
- **F6: confirmed.**
  - 25 `//!` lines at the base and 28 at the head.
  - The two lines were the fourth paragraph. Each side has a bare `//!` separator line, which is unchanged.
  - A wording nit only: the `//!` after the paragraph separates it from the next paragraph; it does not "open" it.
- **F7: confirmed.**
  - `product-ci-rust.yml`: its `pull_request` paths include `kernel/**`. The `workspace` job's matrix has the three job names exactly as F7 gives them (windows-2022, ubuntu-24.04, macos-latest), with the step `cargo test --workspace --locked` and `fail-fast: false`.
  - `rust-fmt.yml`: its `pull_request` paths include `**/*.rs`. The job `cargo fmt --check (workspace and src-tauri)` runs `cargo fmt --all -- --check --color never`, plus a second step for src-tauri; it pins toolchain 1.100.0.
  - The tree at the base has no `rustfmt.toml` or `.rustfmt.toml`. `kernel/Cargo.toml` has `edition = "2021"`.
  - The file has no `#[ignore]` and no `cfg` gate, so every test runs on all three runners.
  - The new lines' widths, measured: 95, 99, 91, 96 and 39.

## Check 2 — scope and size

`--name-only`: kernel/tests/session_generation.rs only. `--numstat`: `5	2`. There is one hunk, inside the module comment.

A node comparison of the base with lines 18 and 19 removed against the head with lines 18 to 22 removed printed true, so no other byte of the file changed: no code line, test, helper or other comment. One commit is in the range. The file has no CR bytes and ends with LF.

## Check 3 — the text against the form

Run as `node D:/wt-data/sgd-gate/g-03-check.js <head file> <base copy> <form ref> <ruling ref>`, output in g-04. This is a short script file run by node, not a literal one-liner. It pulls each ```rust block out by regex, slices the base lines 18–19 and the head lines 18–22 each as LF-joined text with a final LF, and compares with `===`. It printed:
- removed == form §2 block 1: true
- added == form §2 block 2: true
- added == ADV-2026-12-04-32 item 5 block: true
- line before unchanged (`//!`): true
- line after unchanged (`//!`): true
- head `//!` count is 28: true
- base `//!` count is 25: true
- the rest of the file identical: true

## Check 4 — the sentence's truth (the advisor's wording under the delegation, not the human's)

Each clause, read against the head:
1. "No test in this file asserts a duration, a rate or a performance figure": true. Every assertion is on a generation, a `NotLive`/`TicketLiveness` value, a ticket list, a count (`attributed_ticket_count`, `dead_ticket_count`, `total > 0`), a code or a substring.
2. "no assertion's message carries a performance word": true of every literal message. The run-time product text that four messages insert (F4) holds no performance word; T2's can hold a duration on failure, which this clause does not cover.
3. "The concurrency test asserts a *count*, never a time": true (`total > 0`, then `attributed_ticket_count() == 0`).
4. "uses `std::time` in one place: `touch_modification_time`": true. The only code use is there; `watch_support` has none.
5. "sets a file's modification time 120 seconds past the present": true. It computes `SystemTime::now() + Duration::from_secs(120)` and passes it to `File::set_modified`.
6. "so that the source reads as changed": true. T1 asserts the next `viewport_query` refuses with `engine.source_changed`.
7. "No test measures that span or waits for it": true. There is no clock read, no sleep and no timed wait anywhere in the file.

Against the source, F5's account holds:
- The sentence asks less than §8 and Amendment 2 item 12, which say "anywhere". The file itself still holds `Duration::from_secs(120)` and "performs", which is why the old sentence was false.
- It asks no more than §1, §8 and Amendment 2 item 12 taken together.
- Read against §12a's letter alone or ADR-018's text alone, it asks more than either: neither binds test assertions.

This is not a finding. The ruling fixed the words (item 5), the `(ADR-018; A6)` citation was in the old sentence unchanged, and the sentence claims no guarantee: it describes the file, and the file bears it out.

## Check 5 — format

`rustfmt --edition 2021 --check kernel/tests/session_generation.rs` exited 0 with empty output. The local rustfmt is 1.9.0-stable (8bab26f4f6 2026-07-14). CI pins toolchain 1.100.0, so the PR's `cargo fmt --check (workspace and src-tauri)` job remains the format check the form names.

## Check 6 — the run

- The diff changes no test or code line, so by the form's §3 there is no run on this machine and no mutation.
- Both workflows trigger on this PR: `kernel/**` for product-ci-rust (three `workspace` matrix jobs, ordinary suite, no `--ignored`) and `**/*.rs` for rust-fmt.
- `timeout 300 node scripts/plan/verify-cites.mjs` exited 0: verbatim `verify:cites PASS — every rooted (in-tree) path:line reference across 4510 file(s) resolves. (411 loose reference(s) advised above.)`. None of the advisories names session_generation.
- The worker's departure: a failed first Edit on a file it had not read, then a read of 40 lines and the Edit repeated. This does not weaken anything: the committed bytes are exactly the form's (check 3).
- Its check script (a-01-check.mjs) is weaker than check 3: it tests that the five lines appear once, that the old two are gone and that there are 28 `//!` lines, but not their position or the rest of the file. Check 3 covers both.
- Its a-01-cites.log ends in the same PASS line. It ran no cargo, which is correct.
- The commit message is a-01-msg.txt plus one `Signed-off-by:` trailer. The worker's message file does not hold it, and each of the last three main commits carries one too, so it is the checkout's standing configuration, not a typed line.

## Check 7 — the posture

Posture (a): changes nothing. docs/09's posture, capability grants, threats, loopback socket admission, predicate admission and telemetry are untouched by a comment inside an integration-test file that is not built into the app.
Posture (b): changes nothing. ADR-019 (Proposed) and ADR-020 (Accepted) govern ticket and origin admission on the data plane. No line under protocol/, kernel/src or engine/ changed, and the test file's code is byte-identical.
Posture (c): changes nothing. No command, frontends/ file or capability changed. `capabilities/default.json` still grants `core:default`, `opener:default`, `dialog:default`.

## Findings

Correctness: none. Evidence: none. Architecture: none.

**D1 — Documentation, words only, must be fixed before the merge (record; nothing in the diff changes).**
- Where: the form governance/forms/kernel/SESSION-GENERATION-MODULE-COMMENT-DURATION-SENTENCE-PREREGISTRATION.md, §1 F4, the paragraph beginning "One message's words are the product's at run time".
- What: it counts one assertion message that inserts product text; there are four (check 1, F4), and T2's can print a duration on failure.
- Effect: the sentence's truth does not change.
- Fix: the form is append-only, so it is not edited. The closing amendment's gate reference, which form §6 already requires the merge request to carry, cites this report for the corrected count; nothing more (record cap). No Old/New is proposed for the diff.

Notes, no action needed:
- F2's list of hits leaves out "timing" and the two TTL constant names in doc comments. Its conclusion holds.
- F6's "opens the paragraph" is loose wording.
- Local rustfmt is not CI's pinned 1.100.0.

## Files read and commands run (exit codes)

Read:
- the form ref (whole);
- the ADV-2026-12-04-32 ref (whole);
- kernel/tests/session_generation.rs at the head (whole) and at 61f29224 (via git show, into g-01);
- kernel/tests/watch_support/mod.rs (whole, without the licence lines);
- governance/forms/engine/ADMISSION-PREREGISTRATION.md: the §1 first bullet, §8, §12a and Amendment 2 item 12, plus a heading grep;
- docs/adr/ADR-018-what-cancellation-acknowledged-means.md (whole);
- docs/09_Security_and_Privacy.md (whole);
- docs/adr/ADR-019 and ADR-020: status lines and section headings only;
- frontends/shell/src-tauri/capabilities/default.json;
- .github/workflows/product-ci-rust.yml (header comment, triggers, the workspace job) and .github/workflows/rust-fmt.yml (whole);
- kernel/Cargo.toml (edition line);
- kernel/src/skp.rs (greps: `Instant::now`, refusal strings, the `TICKET_TTL` and `TERMINAL_ENTRY_MAX_AGE` constants, the function holding the refusal);
- kernel/src/lib.rs (grep near `liveness_refusal`);
- D:/wt-data/sgd/a-01-check.mjs, a-01-cites.log (tail), a-01-msg.txt;
- the filed ruling copy at 61f29224 (into g-05).

Commands:
- `git rev-parse HEAD` 0; `git status --porcelain` 0 (empty, at start and twice more); `mkdir -p` the log folders 0.
- `sha256sum` and `wc -c` of the refs 0.
- `git diff 61f29224 HEAD` 0; `--name-only` 0; `--numstat` 0; `git log --oneline` 0; `git merge-base` 0.
- `ls kernel/tests` 0; grep of watch_support for time words 1 (no match).
- `git show` base file > g-01 0; `git diff --quiet a904c916 61f29224 -- file` 0.
- Time and speed-word greps of the head and the base > g-02 0; wider timing-word grep 0.
- `node g-03-check.js` > g-04 0.
- `git ls-tree` and `git show | sha256sum` of the committed form, draft and directive 0; `git show` directive > g-05, then `diff` of it with the ref (its exit code was masked by `| head`; the output showed only the added header).
- grep and sed of ADMISSION-PREREGISTRATION 0.
- greps of kernel/src 0; awk of skp.rs 0.
- `sed` and `grep` of both workflows 0; `git ls-tree` grep for rustfmt.toml 1 (none); grep `#[ignore` 1 (none); grep `cfg` 1 (none).
- `rustfmt --version` 0; `rustfmt --edition 2021 --check kernel/tests/session_generation.rs` 0 (g-06, empty).
- `timeout 300 node scripts/plan/verify-cites.mjs` 0 (g-07).
- `git log -1` of HEAD 0; `Signed-off-by` counts over four commits 0.
- `ls docs/adr` and `capabilities` 0; `git diff --name-only -- docs frontends protocol kernel/src engine` 0 (empty).

Logs are in D:/wt-data/sgd-gate: g-01-base-session_generation.rs, g-02-time-grep.log, g-03-check.js, g-04-check.log, g-05-filed-ruling.md, g-06-rustfmt.log and g-07-verify-cites.log.

REPORT PATH: state/consults/gates/2026-12-04-session-generation-module-comment-duration-sentence-gate-at-1dbc59f7-reviewer.md

Refusals: No call was refused.
