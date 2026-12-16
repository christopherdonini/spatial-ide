VERDICT: PASS. Reviewed cut/kernel-approval-module-doc-trim-sentence @ d47a1a1f9b821733810532500955239991d80066. The New sentence's words are true of `check`, `str::trim` and `confirmation_phrase` at the head; clauses signed 7 of 7; comment lines only yes; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none.

Branch and commit reviewed: cut/kernel-approval-module-doc-trim-sentence @ d47a1a1f9b821733810532500955239991d80066 (BASE ab4d8300232cdb549c0240b3e71f644bca077cf9).

## Check 1: the diff is the form's change

Each command was run read-only against D:/wt/read-kdoc-1216.

- **Checkout.** `git rev-parse HEAD` gives d47a1a1f9b821733810532500955239991d80066 (rc 0). `git merge-base BASE HEAD` gives ab4d8300232cdb549c0240b3e71f644bca077cf9 (rc 0). `git status --porcelain` lists only the untracked restart report (rc 0).
- **The form came first.** `git log` on the form file at BASE shows it was committed in ab4d83002 at 2026-12-16T15:31:46+01:00, which is BASE itself. The piece's commit is at 18:05:00+01:00. `git log --oneline BASE..HEAD` lists exactly one commit, d47a1a1f9 (rc 0).
- **One file.** `git diff --name-only BASE...HEAD` gives `kernel/src/permission/approval.rs` and nothing else (rc 0).
- **Within the ceiling.** `git diff --numstat BASE...HEAD` gives `5	3	kernel/src/permission/approval.rs` (rc 0). That is 8 changed lines against a ceiling of 10. `git show --stat` agrees: 1 file changed, 5 insertions(+), 3 deletions(-) (rc 0).
- **One hunk.** `git diff -U0 | grep '^@@'` gives `@@ -39,3 +39,5 @@` (rc 0).
- **Every changed line is a `//!` line.** I listed the `+`/`-` lines of the diff without its file headers and counted those that do not match `^[+-]//!( |$)`. The count was `0` (grep rc 1, nothing found). The 3 removed and 5 added lines are the paragraph that began "Comparison is byte-exact", and nothing else.
- **`git diff --check BASE...HEAD`:** no output, rc 0.
- **Sentence check by script** (`node -e`, reads files only; rc 0). The script takes the paragraph's `//!` lines at BASE and at the head, strips the `//! ` prefixes and joins the lines with single spaces. Its output:
  - The form's two fenced texts equal the sentences I typed into the script for Old and New.
  - New: 233 bytes, sha256 42c78c94c04cca87ed8e788bbf616a6c05c52086ee5d2ddc21cc4dde5c1d65d5. This matches the form.
  - Old: 57 bytes, sha256 98b8d8b00930ff6ea1aad3d731d561f36202dd20614da9cf0989cce93dcbeb2d. This matches the form.
  - In the head's join, New occurs 1 time and Old 0 times. In BASE's join, Old occurs 1 time and New 0 times.
  - The raw head file contains neither the Old sentence nor the words "ASCII whitespace".
  - With New replaced by a marker in the head's join and Old replaced by the same marker in BASE's join, the two joins are equal (true). The rest of the paragraph is unchanged; the remainder is the sentence beginning "**No case folding" and ending "creeps in."
- **Wrap width.**
  - The head paragraph's line widths are 91, 98, 97, 93 and 29 characters; BASE's were 93, 98 and 35.
  - A greedy refill at 99 columns reproduces the head's lines exactly; a refill at 100 does not.
  - The worker's apply log (w-02) records "width 98", the widest line of the old paragraph. A greedy fill at 98 gives the same five lines.
  - No new line exceeds the file's widest module-doc lines, which run to 100 and 101 characters, for example at the `It is typeable` bullet. The wrap follows the width of the lines around it.
- **File hashes.** `sha256sum` gives ed03584f95b78b0af200c43b2107905e030beacead3b119c148c634f76190c8b for BASE's approval.rs and 873b2e577c178c02a00712b84ca846acf5e116bdc96716223e684c5537bc27b6 for the head's. These match the before and after figures in the restart report. `cmp` of the head blob against the checkout file gives rc 0.

**The diff changes comment lines only: yes.** It changes 3 `//!` lines into 5 `//!` lines in one paragraph of the module doc, and changes no code, string, test or other line.

## Check 2: each clause of the New sentence against the code at the head

Evidence comes from:
- kernel/src/permission/approval.rs `check`, `Approval::answer`, `StdinApproval::respond`, `PreNamedApproval::respond` and `ApprovalPrompt::confirmation_phrase`;
- kernel/src/permission/boundary.rs `confirmation_phrase` and `execute`, at step 5;
- kernel/src/bin/publish-bundle.rs `nonempty` and the `--approve` arm;
- frontends/shell/src-tauri/src/publish.rs `ShellPickerApproval::respond`, `ExportOutcome::NameRefused` and the test `a_picked_name_with_a_leading_space_is_refused_with_the_picker_pair`.

`check`'s comparison is `if given.answer().trim() == prompt.confirmation_phrase` (verbatim, from approval.rs `check`).

1. **"Comparison is byte-exact …"** Signed. The comparison is `&str == String`, which is plain `str` equality, a byte-for-byte comparison of UTF-8. No case folding and no normalization takes place in `check`.
2. **"… after the answer alone is trimmed …"** Signed. `.trim()` is applied to `given.answer()` only, and `prompt.confirmation_phrase` is compared as it is. `Approval::answer` returns the stored string unaltered. The answer reaches `check` from three sources:
   - `StdinApproval::respond`, which passes the raw `read_line` line, newline included;
   - `PreNamedApproval::respond`, which passes a clone of its string; `nonempty` in publish-bundle.rs returns the raw `--approve` value and uses `trim` only to test for emptiness;
   - `ShellPickerApproval::respond`, which passes `picked_phrase` or an empty string.
   No source trims before `check`, so the one trim is `check`'s, on the answer.
3. **"… of white space at both edges …"** Signed. `str::trim` removes leading and trailing white space, and nothing inside. The module's own test `anything_that_is_not_the_phrase_refuses` includes "parcels 2026" as a refusal, which shows interior white space is kept (read in the code, not run by me).
4. **"(`str::trim`, Unicode White_Space)"** Signed. The method called is `str::trim`: `answer()` returns `&str`, and the only imports in scope are `std::io::{BufRead, Write}`, neither of which has a `trim`. Rust's standard library documents `str::trim` as stripping white space defined by the Unicode Derived Core Property White_Space (paraphrase of the std docs). I could not open the toolchain's source from this environment, so this clause rests on the documented std contract, not on a recomputation.
5. **"the phrase is not trimmed"** Signed. boundary.rs `confirmation_phrase` is `file_name()` → `to_string_lossy().to_string()`, with the fallback `"(unnamed)"` and no trim. `execute` step 5 places it in `ApprovalPrompt::confirmation_phrase` unchanged, and the shell builds `picked_phrase` with the same function. `check` does not trim it.
6. **"so a phrase that begins or ends with white space matches no answer"** Signed. The result of `str::trim` never begins or ends with a White_Space character. Under byte equality it cannot equal a string whose first or last character is White_Space; an all-white-space phrase cannot be matched either, since its trimmed counterpart is "". "White space" here is the class the parenthesis names, Unicode White_Space. A character outside that class, such as U+200B, is not covered by the clause, and the sentence makes no claim about it.
7. **"and is refused."** Signed. When the comparison fails, `check` returns `Err(PermissionError::ApprovalRefused { reason: RefusalReason::NotMatched, .. })`.
   - `check` is `pub(crate)`. Its one product caller is `boundary::execute` step 5 (`approval::check(&prompt, &given)`), which returns `Err(finish(..))` before step 6's second grant check and step 7's operation, so nothing is published.
   - Every answer source above funnels through that one call.
   - The shell maps a refusal with unchanged digests to `ExportOutcome::NameRefused`. The test `a_picked_name_with_a_leading_space_is_refused_with_the_picker_pair` pins this for a leading space (read in the code, not run by me).

On the four points the brief singles out:
- the answer alone is trimmed, by `str::trim` (Unicode White_Space), at both edges: yes;
- the phrase is not trimmed: yes;
- a phrase with edge white space then matches no answer and is refused: yes;
- the comparison after the trim is byte-exact: yes.

## Check 3: the paragraph's other sentences

The paragraph's one other sentence is the sentence beginning "**No case folding, no separator smoothing, no path normalization**", which ends "every normalization inside a confirmation comparison is a place "close enough" creeps in". It is unchanged, and with the New sentence in place it is still true:
- `check` folds no case, smooths no separator and normalizes no path;
- the one normalization `check` does, the edge trim of the answer, is now stated by the New sentence rather than contradicted.

No other sentence of the paragraph is untrue or contradicts the New sentence. I changed nothing.

The worker's apply log is not mine to rely on, so I recomputed the hashes above. A pre-existing rustdoc warning in w-10, "public documentation for `approval` links to private item `check`", concerns the `One check, two producers` section. That section is unchanged and outside this paragraph.

## Check 4: the worker's checks, from the restart report, plus a read of its logs

The restart report is 3470 bytes, sha256 39421e0136cc2f99a0df4aec5af42a976c3be7f66062751c19d62cdab8f9301d (`wc -c`, `sha256sum`, rc 0). This matches the brief. As reported:

| Check | Log | Reported exit | Note |
|---|---|---|---|
| `cargo fmt --all -- --check` | w-08 | 0 | Run before the restart, in the hold logged in m-01 |
| `cargo test -p spatial-kernel --lib` | w-09 | 0 | 211 passed, 0 failed, 1 ignored |
| `cargo doc -p spatial-kernel --no-deps` | w-10 | 0 | |
| `node scripts/plan/verify-cites.mjs` | w-11 | 0 | PASS over 5505 files, 307 loose references advised |

What the logs folder D:/wt-data/kdoc-build-1216/w shows (read only):
- w-08 holds `rc=0`.
- w-09's tail is `test result: ok. 211 passed; 0 failed; 1 ignored; 0 measured; 0 filtered out; finished in 9.48s` (verbatim) followed by `rc=0`.
- w-10 ends with `Generated D:/wt-targets/kdoc\doc\spatial_kernel\index.html and 2 other files` (verbatim) and `rc=0`.
- w-11's last line is the verify:cites PASS line, followed by `rc=0`.
- w-03, w-06 and w-07 hold the numstat, `0` and `rc=0` respectively.
- The holds: m-01 at 15:47 covers fmt, m-02 covers the test run, and m-03 covers the doc build. Each shows MACHINE_HOLD shared project=SpatialIDE, then MACHINE_RELEASED.

The fmt run is a carry-over. w-02 applied the change at 15:33, and w-08 ran fmt at 15:47 over the applied file. The restart's pre-check recorded the file's sha256 as the same 873b2e57… "after" figure that I recomputed at the head. So the fmt result covers these bytes.

**Nothing ran on C: against the brief.** No log or script names a C: path (`grep` for a C: path prefix across w-02, w-08, w-09, w-10 and w-12: rc 1, none found). The worktree was D:/wt/kdoc (named in w-01-apply.mjs), and the cargo target was D:/wt-targets/kdoc (w-09's test binary path, w-10's doc output). C: appears in the reports only as df free-space readings, all above the floor.

I ran none of these checks.

## Check 5: the form's other lines

- `check` is untouched: the diff has no non-`//!` line.
- `confirmation_phrase`, the refusal's words in `PermissionError`, the audit record and every test are untouched: there is one hunk, at module-doc lines 39 to 43.
- No file under state/ or governance/ is in the diff: `git diff --stat BASE...HEAD -- state governance` gives no output (rc 0).
- `release/v0.2` is not touched.
- No test was added (ADV-2026-12-16-18 item 4).

## Check 6: posture

Posture (a): changes nothing. The diff alters no code. docs/09's "Class-3 side effects (ADR-006) always require approval" (verbatim, docs/09 §Capability grants) is enforced by the same `check`, which is byte-identical before and after. The doc now states that rule's behaviour rather than an untrue one.
Posture (b): changes nothing. No file under protocol/, kernel/src/skp or the shell's data-plane wiring is in the diff, and ADR-019's tickets and ADR-020's origin admission are untouched.
Posture (c): changes nothing. No Tauri command and no file under capabilities/ is in the diff, and the one file is kernel library source.
Posture (d): reaches none. The change is a `//!` module-doc comment, which becomes a rustdoc attribute and emits no code or runtime string into `publish-bundle`, the shell or any other binary that links spatial-kernel.

## Findings

**Correctness:** none.

**Evidence:** none.
- Clause 4's Unicode White_Space rests on std's documented contract for `str::trim`. I could not read the toolchain source here, but no repository claim depends on more than that contract. This is not a finding.

**Architecture:** none.

**Documentation (must-fix before the merge):** none.

Observations outside this piece's scope, for the node's record only. They are not findings against this diff, and none is a must-fix.
1. The unchanged module-doc section "One check, two producers" names two `ApprovalSource` producers. At the head a third product implementation exists, `ShellPickerApproval` in frontends/shell/src-tauri/src/publish.rs. Rustdoc w-10 also warns that this section links to the private item `check`. Both predate BASE.
2. Two of the brief's sources are not in the read-only checkout, which stands at BASE+1: the first worker report (state/consults/gates/2026-12-16-kernel-approval-module-doc-trim-sentence-build-worker-report.md) and rulings ADV-2026-12-16-21 and ADV-2026-12-16-27. Glob found none of them. C:/dev/spatial-ide is off-limits, so I did not read them. Nothing above relies on them: the restart report and the logs folder carry the run facts I used.

No clause is unsigned, so nothing goes to the advisor, and I propose no words.

## Files read

- D:/wt/read-kdoc-1216/governance/forms/kernel/KERNEL-APPROVAL-MODULE-DOC-TRIM-SENTENCE-PREREGISTRATION.md (whole)
- D:/wt/read-kdoc-1216/kernel/src/permission/approval.rs (whole, at the head; BASE's blob via git show for the join and hash)
- kernel/src/permission/boundary.rs at the head, via git show: `execute` step 4 to step 6 and `confirmation_phrase` with its test
- frontends/shell/src-tauri/src/publish.rs at the head, via git show: `ShellPickerApproval` with its doc and respond, `ExportOutcome` from Refused to NameRefused, `display_path`, the approval construction in the export path, and tests R12 and R5's head; plus grep hits for NameRefused and trim
- kernel/src/bin/publish-bundle.rs at the head, via git show: `nonempty`, the approval-source match, and grep hits for approve
- governance/PLAN.yaml at BASE: the node's first lines, by grep
- git grep over the head for `check(&`, `approval::check`, `confirmation_phrase`, `PreNamedApproval`, `StdinApproval` and `fn resolve_destination` (hits only)
- D:/wt/read-kdoc-1216/state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-18-the-kernel-check-to-the-human-at-the-sitting-the-module-doc-corrected-as-words-only.md (whole)
- D:/wt/read-kdoc-1216/state/consults/2026-12-16-kernel-check-trims-the-answer-and-not-the-phrase-architect-reading.md (whole)
- D:/wt/read-kdoc-1216/state/consults/gates/2026-12-16-kernel-approval-module-doc-trim-sentence-build-worker-restart-report.md (whole)
- D:/wt/read-kdoc-1216/docs/09_Security_and_Privacy.md (whole)
- D:/wt/read-kdoc-1216/docs/adr/ADR-019-control-plane-admission-tickets.md: Status through Context; headings list
- D:/wt/read-kdoc-1216/docs/adr/ADR-020-data-plane-origin-admission-for-an-embedded-consumer.md: Status through Context; headings list
- D:/wt-data/kdoc-build-1216/w:
  - read whole: m-01, m-02 and m-03 (the holds), w-02, w-03, w-06, w-07 and w-08;
  - read in part: the head and tail of w-09, the head and tail of w-10 plus a grep for approval, and the tail of w-11;
  - path grep only: w-01-apply.mjs, w-05-count.mjs and w-12-msg.txt.
- Glob only, nothing found: the first worker report, ADV-2026-12-16-21 and ADV-2026-12-16-27 in the checkout, and the toolchain's core source under <profile>.
- Scratch copies of BASE's and the head's approval.rs, written by git show to <profile>/AppData/Local/Temp/claude/…/scratchpad for the hash and join script.

REPORT PATH: state/consults/gates/2026-12-16-kernel-approval-module-doc-trim-sentence-build-reviewer.md

No call was refused.
