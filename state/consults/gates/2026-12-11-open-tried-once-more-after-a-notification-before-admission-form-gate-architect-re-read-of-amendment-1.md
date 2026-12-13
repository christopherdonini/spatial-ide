# The retry form: the architect's re-read of Amendment 1 at 685bdbe9: FAIL on one sentence of words (EV-1); D-N1 to D-N3; an Amendment 2 proposed

*Filed by the custodian. The report of the architect (Opus), the form gate of the node, attempt 2: its re-read of Amendment 1 (ADV-2026-12-11-04 item 6) at main 685bdbe9, read only, in a read worktree at that commit; by the facts script its first call was at 2026-12-11T02:10:39.050Z and its last at 2026-12-11T02:16:30.947Z, on claude-opus-5-5 alone, its calls Read 30, Grep 32, Glob 4, SubagentHandback 1. Received before 2026-12-11T02:17:16Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (13753 bytes, sha256 84f85fb8b895741de739bbb03b5bd90d3b1ce8c7f2cc27bf447f28bc2237d9fa). Nothing is changed.*

*Gate-log row 1068, FAIL, attempt 2. Its findings and its proposed words go to the advisor before any commit.*

---

VERDICT: FAIL — main @ 685bdbe9a51a3235ea7da616d539f5ed305e7d89 (Amendment 1 as appended at 685bdbe9). Amendment 1 closes every finding from my attempt 1. One Evidence point blocks, and it is wording only: the last sentence of Amendment 1 item 5 says the AD2 sitting will run the wiring. That sitting runs it only if the sitting's open is tried a second time, and the form's §0 item 3 and §1 say that cannot be claimed. Replacement words are below; they are not the human's wording.

**Check 1: my attempt-1 findings, read against Amendment 1**
- **C1: met** (items 1, 3 and 6).
  - The line goes to the shell's session-log file through one `pub` builder. Its product caller is `setup`.
  - `SessionLog::open` runs in `setup` in every build mode, and the app refuses to start without it (`refuse_to_start_before_log`). So "every build keeps the line in the shell's session-log file" holds for every build that runs.
  - §5, §8 items 10 and 11, and the frontends sentences are read with the place (item 3).
- **E1: met** (item 8). "Rises by 2 across `open_project_command`", keyed on the exact `OpenDatasetRequest.path` string. The reviewer confirms that string (ADV-2026-12-11-04 item 6).
- **E2: met** (item 9).
- **E3: met** (item 10). Both pipes are drained on their own reader threads, with one channel wait within `CHILD_WAIT` and no poll.
- **A3: met once committed.** Item 13's words close A3 when they are committed with the code (ADV-2026-12-11-04 item 5).
  - Its two replacements match the old spans of the Amendment 8 draft byte for byte. The class line becomes class 5.
  - §2b's "Watch lifetime" bullet and §7's "Handles and threads per open" row are now named. I confirmed both in SOURCE-WATCHER's form by search.
  - "Changes no code of this piece" is replaced.
  - SOURCE-WATCHER §2a's "There is no re-arm within an open (brief rule 2)" is not named, and it needs no naming. It concerns the engine's own watch after its signal (brief rule 2, coverage after admission). Amendment 8 item 4's last sentence covers a new watch for an attempt not yet admitted.
  - Item 14's "§1 (i)" exists in the grandparent form's §1.
- **D1: met** (item 12). The words match my proposal.
- **D2: met** (item 12). The form's opening custodian note already scoped the draft's state notes to the draft as filed; item 12 makes the supersession explicit.

**Check 2: Amendment 1 items 3, 5 and 6**
- **Item 3: not met in full** (finding D-N2). It does not name these sentences, which the place also changes:
  - §1's "The kernel writes one trace line when a second attempt is made";
  - §5's first invalidator ("a `pub` item … is needed"). Its trace case was routed to the advisor and is answered by ADV-2026-12-11-04 item 1, but it is not read with item 1, so it literally stops the piece;
  - §6's instrument list;
  - §4's caller grep for the PR body, which lacks `with_open_retry_trace`;
  - §9's "Suites, green first", which lacks the shell crate's `cargo test`. CI runs that suite (product-ci-shell.yml, windows-2022).
- **Item 5: what no test pins can be held by a gate, except its last sentence** (finding EV-1).
  - "The human's sighting of AD2 after the merge is the only run of that wiring" assumes the sitting's open is tried a second time. §1 may not claim that, and §0 item 3 says it is not established.
  - The AD2 row also does not read the session-log file (§9 Operator).
- **Item 6: complete for class 9** (template, Round 25 additions, class 9):
  - §2 shape: item 1;
  - §4 test with its mutation: item 4;
  - §5 declared unchanged and invalidators: item 6;
  - §8 block-on-sight: item 6;
  - §9: item 6.
  - The first line carries `scope addition`, and the class sentence cites the directive by path. No code exists.
  - P-2 does not cover the new test, which cannot compile at the base (finding D-N3).

**Check 3: new matter**
- **The seam rule for the builder: met for the interface.** Each side was read as it actually is:
  - `SkpHost` is built by value and then `Arc::new`'d in `setup`, so a builder that takes `self` fits.
  - `SessionLog::append(&self, &str, &str)` exists (state.rs).
  - `AppHandle` `try_state` is already used in `setup`'s closures.
  - `SourceWatchArm`, `ArmOutcome`, `ArmedWatch`, `WatchSignal` and `WatchSink` are re-exported `pub` by spatial_engine.
  - `session_end_channel` and `OpenDatasetRequest` are `pub`.
  - The builder's product caller is `setup`. The item-4 test is a further, test-only caller, and it does not count toward the rule.
  - The wiring in `setup` is declared unpinned (item 5). One fact for the reviewer's item-5 answer, not a choice between readings: a presence text scan with no dependency has precedent here (commands.rs K-4; tests/sole_caller_scan.rs).
- **The shell test's place: met only as a `#[cfg(test)]` module under `frontends/shell/src-tauri/src/`** (finding D-N3).
  - `mod state` is private in lib.rs, so a file under `tests/` cannot name `SessionLog` without a further `pub` item. That would be an invalidator.
  - The crate's dev-dependency `spatial-engine` with `fixture` gives `write_geoparquet` with no new dependency; publish.rs's tests already use it.
  - K-4 scans only commands.rs above its test module, so it is unaffected.
- **New: `SessionLog`'s doc becomes untrue** (finding D-N1). The doc says "The host's own lines are composed in this crate and take no token". The trace line is composed in the kernel. Item 3 allows no change to state.rs.
- **A reference cycle** (note A-N1). The closure's `AppHandle` clone, stored in `SkpHost` (itself managed state), makes a cycle through the app's managed state. lib.rs's emitter comment already expects the host to live until teardown. I cannot say whether any teardown relies on `SkpHost`'s Drop.

**Check 4: posture**
Posture (a): changes nothing. Read against docs/09 whole: the line is a local, attributable trace in the shell's local log, made of fixed words and the engine's fixed `&'static str` label. It holds no credential, path or handle (item 6 block-on-sight), and nothing is collected externally.
Posture (b): changes nothing. Read against ADR-019 and ADR-020 whole: no ticket, stream handle, `DataPlaneConfig`, `Session`, expected origin or `PinnedOrigin` is touched. ADR-019 is Proposed and binds nothing.
Posture (c): changes nothing. There is no `#[tauri::command]`, no handler-list entry, no binding and no file under `capabilities/`. The closure is host-side in `setup`, like the existing `origin_line` append.

**Findings**
- **EV-1 (Evidence; blocks; words only; must be fixed before code).**
  - Where: Amendment 1 item 5, last sentence. It is the advisor's wording, not the human's.
  - The defect: it presents the AD2 sitting as a run of the wiring. The trace is written only on a second attempt (Amendment 1 item 1; §2a item 1), and whether the sitting produces one may not be claimed (§1; §0 item 3).
  - The fix is the replacement words in item 1 of the amendment below.
- **D-N1 (Documentation; must-fix before the merge; it needs the amendment before code, because Amendment 1 item 3 makes a state.rs edit a §8 item 10 block).**
  - Where: `SessionLog`'s doc comment, state.rs. Its words are a worker's, not the human's.
  - The fix is item 4 of the amendment below.
- **D-N2 (Documentation; must-fix before the merge; best before code).** Item 3's list is incomplete, as Check 2 lists. The fix is item 2 below.
- **D-N3 (Documentation; must-fix before the merge; best before code).** The test's place, its fixture under §3, and P-2. The fix is item 3 below.
- **A-N1 (Architecture; not must-fix).** The reference cycle above. The build gates read it; I cannot say whether teardown depends on `SkpHost`'s Drop.

**Fix: one further appended amendment, whole. It goes to the advisor; the class is the advisor's.**

```
### Amendment 2 — <date>, declared before any code, after the architect's re-read of Amendment 1 (`state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-form-gate-architect-re-read-of-amendment-1.md`, gate-log row <row>): scope addition, Amendment 1 completed; what item 5 leaves unrun

<Class: the advisor's. The architect's proposal: 9, a scope addition on the standing directive Amendment 1 cites, cited there and not reproduced.> Nothing above is edited, and §7 is not edited. No code of the piece exists.

1. **Amendment 1 item 5, its last sentence,** is read as: "If none can, that wiring has no run of record. The human's sitting at AD2 after the merge runs it only if that sitting's open is tried a second time, which this form does not claim (§0 item 3; §1), and shows it only if that sitting's sheet reads the session-log file. The closing amendment says that the wiring has no run of record; the sitting's record says whether its session-log file holds the line."
2. **Read with Amendment 1 item 1, besides the sentences Amendment 1 item 3 names:**
   - §1's "The kernel writes one trace line when a second attempt is made": one line in each place, by one call;
   - §5's first invalidator: its trace case went to the advisor before the form gates closed and is answered by ADV-2026-12-11-04 item 1, so the builder of Amendment 1 item 1 does not stop the piece; any other `pub` item still does;
   - §6: the instruments add the lines of a session-log file;
   - §4's caller grep for the PR body adds `with_open_retry_trace`, and the PR body names its product caller, `setup`;
   - §9's "Suites, green first" adds `cargo test --manifest-path frontends/shell/src-tauri/Cargo.toml --locked`.
3. **The test of Amendment 1 item 4** is a `#[cfg(test)]` module in a file under `frontends/shell/src-tauri/src/`: `state` is a private module, so a file under `tests/` cannot name `SessionLog` without a further `pub` item. Its fixture is `write_geoparquet` output (the shell crate's dev-dependency on `spatial-engine` with `fixture`), in a folder of its own under the tests' own temporary folder, hash-verified before and after as §3 says. P-2 is read with it: at the base it does not compile, since the builder does not exist there.
4. **One more change under `frontends/`, a doc comment only.** In `SessionLog`'s doc (`frontends/shell/src-tauri/src/state.rs`), the sentence whose words, joined across its comment lines, are "The host's own lines are composed in this crate and take no token, with one exception that ordinary use does not reach:" becomes "The host's own lines take no token. They are composed in this crate, but for the open-retry trace, which `SkpHost::open_under` (`kernel/src/skp.rs`) composes from fixed words and the engine's fixed action label and hands to the closure that `setup` (`lib.rs`) gives `SkpHost::with_open_retry_trace`. There is one exception that ordinary use does not reach:". Amendment 1 item 3's list of the changes under `frontends/` is read with this item. Budget added, estimated: 3 to 6 lines in that file; about 640 to 935 lines across 8 or 9 files.
```

**Clause check of the replacement words**
- **Item 1:**
  - "runs it only if … tried a second time": the trace is called only where `open_under` takes the second attempt (Amendment 1 item 1; §2a item 1, step 3).
  - "which this form does not claim": §1 may not claim that a cloud-client download raises a notification, and §0 item 3 says it is not established.
  - "only if that sitting's sheet reads the session-log file": AD2's row expects only the map (§9 Operator), and the sheet's words are ruled later (ADV-2026-12-11-02 item 5).
- **Item 4:**
  - "take no token": the existing host lines are composed in lib.rs and pool_poll.rs. The trace is fixed words (Amendment 1 item 2) plus `WatchSignal::Change { action: &'static str }`, documented as "a short, fixed label" (engine/src/watch.rs, `WatchSignal`).
  - "composed … by `SkpHost::open_under`": Amendment 1 item 1, plus its block-on-sight item "the line's text built in two places".
  - "hands to the closure that `setup` gives …": Amendment 1 item 1.
  - The existing exception (the origin self-check) is kept as it stands.
- Both sentences go to the advisor. Neither is the human's wording; under the wording-blocks rule the worker applies them with no re-gate, and the PR body lists them.

**Files read** (all in D:/wt/read-1211t at 685bdbe9)
- **Whole:**
  - the form;
  - my attempt-1 report;
  - the ADV-2026-12-11-04 directive;
  - docs/09;
  - ADR-019;
  - ADR-020;
  - frontends/shell/src-tauri/src/state.rs;
  - frontends/shell/src-tauri/Cargo.toml;
  - frontends/shell/src-tauri/tests/sole_caller_scan.rs.
- **In part:**
  - docs/PREREGISTRATION-TEMPLATE.md: §10's classes 1 to 7, and the Round 25 additions through the test-text paragraph;
  - kernel/src/skp.rs: from `engine_error_of_pre_admission_signal` through the head of `open_under`'s `ChecksOnly` arm (`SkpHost`, `new`, the accessors, `open_dataset`, `begin_open`, `open_under`), plus a search;
  - frontends/shell/src-tauri/src/lib.rs: from the head through `setup`'s `manage` calls, plus a search;
  - frontends/shell/src-tauri/src/commands.rs: the K-4 test, plus a search;
  - SOURCE-WATCHER's form: its headings, the per-open and re-arm sentences by search, and §2a's bullets after its signal table;
  - the grandparent form: its headings and §1 (i), by search;
  - state/briefs/source-change-watcher-brief.md: its rules, by search;
  - engine/src/lib.rs and engine/src/watch.rs: searches;
  - kernel/src/lib.rs, kernel/src/project/mod.rs and protocol/skp/src/v0/commands.rs: symbol searches;
  - .github/workflows: a search, and product-ci-shell.yml's runner by search.

REPORT PATH: state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-form-gate-architect-re-read-of-amendment-1.md

No call was refused.
