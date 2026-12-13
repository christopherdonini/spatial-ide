# The retry (open-tried-once-more-after-a-notification-before-admission), its owner's index commit at d5c29f27: the reviewer's narrow read

*Filed by the custodian. The report of the reviewer (Opus, by its agent definition), the narrow read of the retry's owner's index commit at d5c29f27 (ADV-2026-12-13-01 item 2; ADV-2026-12-13-03 item 3; ADV-2026-12-13-04 item 4); by the facts script its first call was at 2026-12-13T00:50:41.036Z and its last at 2026-12-13T00:52:51.434Z, on claude-opus-5-5 alone, its calls Bash 40, SubagentHandback 1; the 20 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-13T00:53:25Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (8654 bytes, sha256 56abe39e1fd6338935cb6163eba9cf8ef50356da59c7e40b3c5d05cac9d5cf15). Nothing is changed. Its row in `state/gate-log.json` is the row for node `open-tried-once-more-after-a-notification-before-admission`, gate reviewer, attempt 5, date 2026-12-13 (row 1104).*

---

RETRY OWNER'S INDEX AT d5c29f27, REVIEWER: PASS; pointers only yes; pointers resolve yes; shell test calls the builder yes; nothing beyond the form yes; posture: (a) changes nothing, (b) changes nothing, (c) changes nothing; check agrees yes; findings 0

Reviewed: cut/open-tried-once-more-after-a-notification-before-admission @ d5c29f27d40d4ce2153ab9ab8717888170220f06 (parent H = 8fa6b7e3837e793fe03bb32bae6395bc6232a7f1). Rulings and the draft were read at main a4a216e6c85c530de7cf7d08058e7f99f76b3160.

**Entry checks.** `rev-parse HEAD` printed N. `status --porcelain` printed nothing. `ls-remote` on the branch printed N. SIZES.txt: both given files match in size and sha256, checked by one node script with exit code 0 (rv/n-01-sizes.txt).

**1. Pointers only: yes.**
The diff from H to N changes one path, `kernel/README.md`: 4 lines removed and 4 added, the same 402 newlines, LF only. Each change is an insertion into an existing line, and no sentence is added (rv/n-02-worddiff.txt, rv/n-06-section-check.txt).
- **Line 361** ("Last verified at"): appends one clause in the line's existing pattern. It names the watcher-arming row's form, the builder `SkpHost::with_open_retry_trace`, the two new kernel pins, the builder's pin in the shell's `lib.rs` tests, the form in the preregistration list, limit 86, and the commit 8fa6b7e3.
- **Line 368** (watcher-arming row) adds:
  - the form's path after the grandparent form;
  - the symbol `spatial_kernel::skp::SkpHost::with_open_retry_trace` after `open_dataset`;
  - three pins after the existing four: K-R1, W-R1, then the shell test.
- **Line 390** (preregistrations in this module): appends the form's path.
- **Line 395** (Declared limits): appends `86`.

The section starts at line 357 and has no later heading. It is 46 lines, within the limit of 60. The section at N is byte-equal to draft 3's fenced block, the 46 lines between the four-backtick fences (rv/n-06-section-check.txt, rv/n-03-draft3.md). The worker's f-06-diff.txt is byte-equal to `git diff H N` (`cmp` exit code 0).

**2. Each new pointer resolves at N: yes.**
- **The form:** `governance/forms/kernel/OPEN-TRIED-ONCE-MORE-AFTER-A-NOTIFICATION-BEFORE-ADMISSION-PREREGISTRATION.md` is a blob at N, and the only tracked file of that name (rv/n-07-resolve.txt).
- **K-R1:** `kernel/tests/source_watch_ordering.rs`, `fn one_change_before_admission_is_tried_once_more_and_the_second_attempt_is_admitted` under `#[test]`. The form's §4 names it K-R1, in the table for that file.
- **W-R1:** `kernel/tests/pre_admission_retry_windows.rs`, `fn a_file_rewritten_between_arming_and_admission_is_opened_on_the_second_attempt` under `#[test]`. The file is `#![cfg(windows)]`. The form's §4 names it W-R1 and names this file.
- **The builder:** `kernel/src/lib.rs` has `pub mod skp;`. In `kernel/src/skp.rs`, inside `impl SkpHost`, is `pub fn with_open_retry_trace(mut self, trace: Arc<dyn Fn(&str) + Send + Sync>) -> Self` (verbatim). The lib crate is `spatial_kernel` (`kernel/Cargo.toml`), so `spatial_kernel::skp::SkpHost::with_open_retry_trace` resolves (rv/n-09-builder.txt).
- **The shell test:** `frontends/shell/src-tauri/src/lib.rs` has `#[cfg(test)]` then `mod tests {`. Inside that module, `#[test] fn a_second_attempt_appends_one_trace_line_to_the_session_log()` is defined.
  - **The test calls the builder at N: yes.** Its host is `SkpHost::new(...)` followed by this line, verbatim: `        .with_open_retry_trace(Arc::new(move |line: &str| {`
  - The closure calls `append_open_retry_trace(Some(&for_trace), line)` on a real `SessionLog` (rv/n-08-shelltest.txt; the call line's bytes are in rv/n-13-extra.txt).
- **Item 86:** `KNOWN-LIMITATIONS.md` at N has exactly one line-start `86.`, which is this piece's item. Its heading, verbatim: "86. **On Windows, an open is refused as changed when the watch reports a change to the file in each of two tries.**" Its source comment names `SkpHost::open_under` and `AttemptRefusal::ChangeBeforeAdmission`. Item 87 follows it. The diff from main to N adds 4 lines to the file (rv/n-11-kl86.txt).
- **The "Last verified at" clause:** names 8fa6b7e3, the base lead-data read. N differs from it only in `kernel/README.md`, so every pointer resolves the same at both, and I checked each at N. The clause names the builder, as `SkpHost::with_open_retry_trace` (-03 item 2).
- **Not added, as -04 item 3 requires:** the kernel's own trace test.

**3. Nothing beyond the form or the rulings: yes.**
- **Line 361:** the clause -03 item 2 requires ("The 'Last verified at' clause names it"). Its contents are §9 "After the merge" (form, K-R1, W-R1, list entry, item 86) plus -03 item 2 and -04 item 2 (the builder and its shell pin).
- **Line 368:** §9 "After the merge", first bullet (form, K-R1, W-R1). The symbol is from -03 item 2; the pin is from -04 item 2, which replaces -03 item 2's pin.
- **Line 390:** §9 "After the merge", second bullet.
- **Line 395:** §9 "After the merge", third bullet. The item is the form's section "The KNOWN-LIMITATIONS item on main, number 86".

**4. Posture for this commit** (§9, "Posture, each gate"):
- (a) **docs/09: changes nothing.** N changes no file but the owner's index of `kernel/README.md`. No code, test or docs/ file changes, and the README goes into no build.
- (b) **How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.** No code path changes, and the index only lists the pointers.
- (c) **What the page may call: changes nothing.** No command, no binding and no file under `capabilities/` is in the diff.

**5. The custodian's check (check-N.txt): agrees, yes.**
- Line 1: yes. The only path differing from H to N is `kernel/README.md`.
- Line 2: yes. 402 newlines at H and at N; the heading is at 357; the changed lines are 361, 368, 390 and 395, all after it.
- Line 3: yes. The section is 46 lines and has no later heading. The only heading-like line before the section, at 314, is the earlier `#   --duckdb-connections` line.
- Line 4: yes. The section equals draft 3's fenced block.

**Findings:** none.

**Seen outside this commit, not counted:**
- **The form's old path in the piece's comments.** In nine places at N, doc and module comments cite the form at `kernel/OPEN-TRIED-ONCE-MORE-AFTER-A-NOTIFICATION-BEFORE-ADMISSION-PREREGISTRATION.md`. That path does not exist and `governance/MOVED.tsv` has no row for it. The places are `kernel/src/skp.rs` (3, the builder's doc among them), `frontends/shell/src-tauri/src/lib.rs` (2), and the module heads of `kernel/tests/open_project_retry.rs`, `kernel/tests/open_retry_trace.rs`, `kernel/tests/pre_admission_retry_windows.rs` and `kernel/tests/source_watch_ordering.rs` (rv/n-13-extra.txt). The lines are the same at H, so this is the build gates' matter, not N's. Lead-data's draft 3 records the same fact.
- **Two old paths in line 368.** `engine/SOURCE-WATCHER-PREREGISTRATION.md` and `kernel/WATCH-GRANDPARENT-SPAWN-SIGNAL-PREREGISTRATION.md` resolve only through `governance/MOVED.tsv` (rows for a8ae51d9). Those spans are the same bytes at H and N.

**Files read:**
- In ref-rv: SIZES.txt, check-N.txt, worker-index.md.
- In the worker's folder: f-06-diff.txt, by `cmp`.
- At main a4a216e6, by git object: the three rulings ADV-2026-12-13-01, -03, -04, whole; draft 3, whole.
- At N, by git object: `kernel/README.md`, whole, and the same at H; the form, whole as a file, with §4, §9 and Amendment 1 read; `KNOWN-LIMITATIONS.md` (items 85 to 87); `governance/MOVED.tsv` (a grep).
- At N, by `git grep` or line ranges: `kernel/src/skp.rs` (lines 1078 to 1125, and a grep); `kernel/src/lib.rs`, `kernel/Cargo.toml`, `kernel/tests/source_watch_ordering.rs` and `kernel/tests/pre_admission_retry_windows.rs` (greps); `frontends/shell/src-tauri/src/lib.rs` (the test's body, and greps); a whole-tree grep for `with_open_retry_trace`.
- My files, D:/wt-data/retry-index-1213/rv/n-01 to n-13.

**Paths needed and not given:** none.

**Departures from the brief:**
1. One `git diff --stat` ran from main a4a216e6 to N (three-dot) on `KNOWN-LIMITATIONS.md`, to show item 86 is added by this piece. It is a read-only git command, and its output was not sent to a file.
2. One `ls` of D:/wt-data/retry-index-1213, the parent of my two named folders, to list the worker's f-files the brief names.
3. The harness saved one oversized tool output under <profile>'s Claude project folder as a tool-results file. I did not open it, and read the same content from rv/n-07-resolve.txt.

REPORT PATH: state/consults/gates/2026-12-13-open-tried-once-more-after-a-notification-before-admission-owners-index-narrow-read-reviewer.md

No call was refused.
