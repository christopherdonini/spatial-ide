# The retry form: the architect's re-read of Amendment 2 at 6820c83e: PASS WITH NOTES; D-1 and D-2, words for an Amendment 3, before the merge

*Filed by the custodian. The report of the architect (Opus), the form gate of the node, attempt 3: its re-read of Amendment 2 (ADV-2026-12-11-05 item 5) at main 6820c83e, read only, in a read worktree at that commit; by the facts script its first call was at 2026-12-11T03:00:56.980Z and its last at 2026-12-11T03:04:58.180Z, on claude-opus-5-5 alone, its calls Read 30, Grep 12, Glob 2, SubagentHandback 1. Received before 2026-12-11T03:05:40Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (12502 bytes, sha256 a339feb0ee57781d29f55d0e6cd814424b162f9fa8b689a9228c7eef0c7e6f91). Nothing is changed.*

*Gate-log row 1070, PASS WITH NOTES, attempt 3. Its findings and its proposed words go to the advisor before any commit.*

---

VERDICT: PASS WITH NOTES — main @ 6820c83ee6061f747d5414d5bf8309fb23e7c465 (6820c83e), Amendment 2 as appended. Amendment 2 closes each of my attempt-2 findings and has no Correctness, Evidence or Architecture finding. Two Documentation findings (D-1 and D-2) must be fixed before the merge, not before code. My words for both are below. Neither is the human's wording.

**Check 1: my attempt-2 findings, read against Amendment 2**
- **EV-1: met** (item 3). The last sentence of Amendment 1 item 5 now says the wiring has no run of record. It says the AD2 sitting runs the wiring only if that sitting's open is tried a second time, which the form does not claim, and shows it only if that sitting's sheet reads the session-log file. Item 2 does not carry the reviewer's clause on the sitting (ADV-2026-12-11-05 item 2).
- **D-N1: met** (item 5). I joined the old words across their comment lines in the doc above `pub struct SessionLog` (state.rs). They read, verbatim, "The host's own lines are composed in this crate and take no token, with one exception that ordinary use does not reach:", and they appear there once. They match item 5's old text byte for byte. The new text keeps the origin self-check exception, which follows it unchanged. Item 5 also puts state.rs inside the scope of Amendment 1 item 3 ("No other file under `frontends/` changes"). So the doc edit is no longer a §8 item 10 block.
- **D-N2: met** (item 7). Each of the five sentences is now read with Amendment 1 item 1:
  - §1's trace sentence;
  - §5's first invalidator;
  - §6;
  - §4's caller grep, which adds `append_open_retry_trace` too;
  - §9's suites, with the shell crate's `cargo test`.
- **D-N3: met.**
  - Item 4 gives the test's place: one `#[cfg(test)] mod` at the end of lib.rs, which is needed because `mod state` is private in lib.rs.
  - Item 4 also gives its fixture: `write_geoparquet` from the dev-dependency, in its own folder under the tests' temporary folder, hash-verified as §3 says.
  - Item 7 covers P-2: at the base the shell tests do not compile and are not run there.
- **A-N1: met** (item 8). Both build gates read the cycle. One lead for them, not a finding: the `RunEvent::Exit` arm of `run`'s closure (lib.rs) ends the session history, and its comment says the process ends straight after. Nothing I read relies on `SkpHost` being dropped. I cannot say whether Tauri's own teardown does.

**Check 2: the reviewer's items as Amendment 2 carries them**
- **Item 1: no conflict.**
  - The function is private and host-side, with no command. Its product caller is the closure in `setup`; the test's caller is an extra, test-only one.
  - It does what Amendment 1 item 1's closure does, through one function. The text stays built in one place, the kernel (Amendment 1 item 6).
  - `SessionLog::append(&self, &str, &str)` exists (state.rs), and `SessionLog` is in scope in lib.rs (`on_page_load` already calls `try_state::<SessionLog>()`). `SkpHost::new` returns `Self` (skp.rs), so a builder that takes `self` fits before `Arc::new`.
  - The clause on `write_host_line` only forbids its use. I did not read that branch.
- **Item 2: no conflict with the architecture or the seam rule.** It is a text pin with its limits declared. One sentence claims more than is true (finding D-1). The pin's scan is answered under check 3.
- **Item 4: no conflict.** The place follows from `mod state;` being private in lib.rs, and it adds no `pub` item.
- **Item 6: no conflict.** The figures add up: 635+25+3 = 663 and 930+45+6 = 981. The 8 files are the six kernel files, lib.rs and state.rs. §7 is not edited; an overrun is class 8.
- **Item 7: no conflict.**
- **Item 9 (K-R3): no conflict.** It agrees with §4's row and with the reviewer's reading of `cancellable`. I did not re-read the engine's code.
- **Item 10 (K-T1): no conflict.**
- **Item 11 (K-R4): no conflict.** Building the key as `check_inside` builds it makes K-R4 meet the real shape, which the seam rule asks for.
- **Item 12: no conflict.** The three spans it quotes match §4's rows byte for byte.
- **Item 13: no conflict.**
- **Item 14: no conflict.** It is under the human's rule of 2026-11-23, item 5, and adds state.rs to the listing.
- **Items 15 and 16: no conflict.** The words are ruled at the worker's head.
- **Item 17:** see check 4.

**Check 3: the pin's scan as ADV-2026-12-11-05 item 3 corrects it**
- **Can the counts of exactly one hold? Yes.**
  - At 6820c83e, lib.rs has no `#[cfg(test)]` line; a search finds none. So the module of item 4 is the only one, and both shell tests sit below the scan's bound: the item-4 test's call of the builder and the pin's own string literals.
  - Above the bound, `.with_open_retry_trace(` is in `setup` alone.
  - `append_open_retry_trace(` appears twice: on the function's own `fn` line, which holds no `try_state::<SessionLog>()`, and on the closure's line, which holds both. The existing `webview.try_state::<SessionLog>()` in `on_page_load` does not hold `append_open_retry_trace(`. So each count is 1.
  - The mutation leaves 0 at the first count.
  - Two risks, each failing loudly at the head (P-1) and never passing silently:
    - rustfmt could split the closure's call across lines. The worker keeps the call on one line within 100 columns.
    - On the base (PR 370's branch), lib.rs could already hold a test module. I cannot say whether it does, because the brief does not let me read that branch. The build gates check it.
- **Does K-4 bound itself the same way? Yes.**
  - In `the_session_log_binding_calls_append_redacted_and_no_other_line_here_calls_append` (commands.rs), `product` is the lines before the first adjacent pair whose trimmed text is `#[cfg(test)]` followed by `mod tests {`. It `expect`s that pair to exist, and skips lines whose text after leading spaces starts with `//`.
  - Item 2's "as the scan in `commands.rs` does" carries both behaviours, including failing when the pair is absent. A module with another name in lib.rs is matched by the name it has.
  - K-4's own doc (lib.rs and pool_poll.rs are out of its reach) stays true.

**Check 4: item 17, the advisor's reading A**
- The form is coherent with it.
  - C4 (§1, "May claim", fourth bullet) lists "an engine refusal" as not tried again.
  - §2a item 2 classes an `open_cancellable` error as `Other`, and §8 item 1 blocks a second attempt after one.
  - K-R2c queues a `Change` and asserts `arm_count` 1 (as read by Amendment 2 item 12).
  - Item 1 of the Amendment 8 draft lists "an engine refusal" among those refused with no second attempt.
  - Item 16 carries the reading to item 86's directions.
- "The latch is not read on that path" is true at 6820c83e. In `SkpHost::open_under`, the `if let Err(e) = outcome` arm runs `drop(arm_outcome)` and returns `error_of(&e)` without taking the latch.
- The form carries the approved draft's item 1 by citation only (Header; §1). Item 17 names its reading as the advisor's and names it to the human, so no sentence of the form claims it is the human's. If the human overturns the reading, the change is a further amendment; that path is the advisor's to set.

**Check 5: posture**
Posture (a): changes nothing. Against docs/09 read whole: the line is a local trace in the shell's own log, made of fixed words and the engine's fixed `&'static str` label (`WatchSignal::Change`, engine/src/watch.rs). It holds no credential, and nothing is collected outside the machine.
Posture (b): changes nothing. Against ADR-019 and ADR-020, both read whole: no ticket, stream handle, `DataPlaneConfig`, `Session` or expected origin is touched. Each attempt's `DatasetHandle` is minted by the kernel, as ADR-019's minting rule asks. `setup` gains no block and no pump (ADR-020 Amendment 1); the closure runs later, on the open's thread.
Posture (c): changes nothing. No `#[tauri::command]`, handler-list entry or binding is added, and no file under capabilities/ changes. The new function is private and host-side.

**Findings**
- **D-1 (Documentation; must be fixed before the merge, not before code).**
  - Where: the last sentence of Amendment 2 item 2, the advisor's wording and not the human's. It reads, verbatim: "No run of `setup` is possible without tauri's `test` feature, which the crate does not enable."
  - The defect: every launch of the app runs `setup`, because `run`'s builder calls `.setup(` unconditionally (lib.rs). What holds is narrower: none of the piece's tests runs it.
  - It is not Correctness: it states no guarantee or limit of the product, and the claim it supports (item 3, no run of record) stands.
- **D-2 (Documentation; must be fixed before the merge).**
  - Where: Amendment 2's class sentence, the advisor's wording. It cites its directive as "the directive it cites" and not by path.
  - The defect: the template's class 9 (Round 25 additions) asks the rule to be cited by round and item or by the directive's path.
  - My own attempt-2 proposal had the same indirect form.
- **Notes for the build gates, not findings:**
  - the base's lib.rs test module (check 3);
  - the closure's call kept on one line (check 3);
  - the A-N1 lead (check 1).

**Fix: one further appended amendment, whole. It goes to the advisor; the class is the advisor's.**

```
### Amendment 3 — <date>, declared before any code, after the architect's re-read of Amendment 2 (`state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-form-gate-architect-re-read-of-amendment-2.md`, gate-log row <row>): two sentences of Amendment 2

<Class: the advisor's.> Nothing above is edited, and §7 is not edited. No code of the piece exists.

1. Amendment 2 item 2's last sentence, "No run of `setup` is possible without tauri's `test` feature, which the crate does not enable.", is read as: "None of the piece's tests runs `setup`, and the crate does not enable tauri's `test` feature. Every launch of the app runs `setup`; no launch of record makes a second attempt (§0 item 3; Amendment 2 item 3)."
2. Amendment 2's class 9 is on the directive Amendment 1 cites, `state/directives/2026-12-10-the-humans-message-adv-2026-12-07-12-adv-2026-12-06-37-and-adv-2026-12-10-11-approved.md`, cited and not reproduced.
```

**Clause check of item 1's words**
- "None of the piece's tests runs `setup`": the shell tests build their own `SkpHost` (Amendment 1 item 4), the pin reads text (Amendment 2 item 2), and the kernel tests are in another crate.
- "the crate does not enable tauri's `test` feature": `tauri = { version = "2", features = [] }` in frontends/shell/src-tauri/Cargo.toml.
- "Every launch of the app runs `setup`": `run`'s builder calls `.setup(` with no condition (lib.rs).
- "no launch of record makes a second attempt": §0 item 3 and §1 ("May not claim") say it is not established, and Amendment 2 item 3 says the wiring has no run of record.
- Item 2 repeats the path that Amendment 1's class sentence already names.
- Neither sentence is the human's wording. Under the wording-blocks rule they land without a re-gate, and the PR body lists them.

**Files read** (all in D:/wt/read-1211u at 6820c83e)
- **Whole:**
  - the form (in two reads);
  - my attempt-2 report;
  - the reviewer's form gate;
  - the ADV-2026-12-11-05 ruling;
  - frontends/shell/src-tauri/src/state.rs;
  - frontends/shell/src-tauri/tests/sole_caller_scan.rs;
  - docs/09_Security_and_Privacy.md;
  - docs/adr/ADR-019-control-plane-admission-tickets.md;
  - docs/adr/ADR-020-data-plane-origin-admission-for-an-embedded-consumer.md.
- **In part:**
  - docs/PREREGISTRATION-TEMPLATE.md: the Round 25 additions (classes 8 and 9, the mutation and test-text paragraphs, out-of-scope), and a search;
  - frontends/shell/src-tauri/src/lib.rs: from `.setup(` through the end of the file, plus a search for `cfg(test)`, `mod`, `SkpHost` and `try_state`;
  - frontends/shell/src-tauri/src/commands.rs: the test module, from its banner to the end of the file, plus a search;
  - kernel/src/skp.rs: from `engine_error_of_pre_admission_signal` through the head of `open_under`'s `ChecksOnly` arm (`SkpHost`, `new`, the accessors, `open_dataset`, `begin_open`, `open_under`), plus a search;
  - engine/src/watch.rs: a search for `Change {`;
  - frontends/shell/src-tauri/Cargo.toml: a search for `tauri`, `spatial-engine` and `[dev-dependencies]`.

REPORT PATH: state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-form-gate-architect-re-read-of-amendment-2.md

No call was refused.
