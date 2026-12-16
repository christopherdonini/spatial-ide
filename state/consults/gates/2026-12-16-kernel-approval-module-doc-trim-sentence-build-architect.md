ARCHITECT BUILD GATE: PASS — the New sentence stands in place of the Old one in approval.rs's module doc, and every clause of it holds against the code at d47a1a1f9b821733810532500955239991d80066; clauses signed 7 of 7; comment lines only yes; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none

Reviewed: cut/kernel-approval-module-doc-trim-sentence @ d47a1a1f9b821733810532500955239991d80066 (base on main: ab4d8300232cdb549c0240b3e71f644bca077cf9), read in D:/wt/read-kdoc-1216, detached at that commit.

**Check 1. Is the New sentence in place?**
- In the module doc of `kernel/src/permission/approval.rs` at the head, the paragraph that opens "Comparison is byte-exact…" now has five `//!` lines.
- I took out the `//! ` prefixes and the line breaks and read the result against the New fence in the form. It is the same sentence, word for word. Joined to it, unchanged, are the paragraph's other words: the bold "No case folding, no separator smoothing, no path normalization", then "every normalization inside a confirmation comparison is a place "close enough" creeps in."
- The Old sentence is gone from the file. A Grep of the permission directory for `trim` finds only the two New lines in the doc and the code.
- The restart report's hunk is all comment lines: 3 removed and 5 added, every one starting with `//!`.
- The five `//!` lines at the head match the hunk's five added lines exactly. Nothing else in the file looks changed against the hunk.
  - `check`, `ApprovalPrompt`, the sources and the tests all read as the reading described them at 2fb111e6.
- Limit: I ran nothing, so I cannot show the base file next to the head. Proof that the commit touches one file and no other line rests on the reviewer's byte script and the worker's numstat (5 added, 3 removed, one file). The numstat is a lead only.

**Check 2. The New sentence's clauses against the code at the head**
1. "Comparison is byte-exact": signed. `check` compares `given.answer().trim() == prompt.confirmation_phrase`. That is `&str` against `String` under `PartialEq`, which compares the bytes. There is no folding or normalization.
2. "after the answer alone is trimmed": signed. In `check`, `.trim()` is applied only to `given.answer()`. `Approval::answer` returns the raw string, and neither `StdinApproval::respond` (the whole line, newline included) nor `PreNamedApproval::respond` (the flag value as given) trims it first.
3. "of white space at both edges": signed. `str::trim` strips leading and trailing white space and leaves interior white space alone. The test `anything_that_is_not_the_phrase_refuses` (its "parcels 2026" case) and its comment agree.
4. "(`str::trim`, Unicode White_Space)": signed. The call is `str::trim`. The Rust standard library documents it as using the Unicode Derived Core Property White_Space (paraphrase of the std docs, which are outside the repository and I did not open).
5. "the phrase is not trimmed": signed. `check` uses `prompt.confirmation_phrase` as it stands. Its one producer, `boundary::confirmation_phrase` in `kernel/src/permission/boundary.rs`, is `file_name()` through `to_string_lossy`, with `(unnamed)` as the fallback, and has no trim. `boundary::execute` step 5 sets the prompt's phrase from it directly.
6. "so a phrase that begins or ends with white space matches no answer": signed, by reasoning from 1 to 5. The output of `trim` never begins or ends with a White_Space character, and equality needs identical bytes, so no answer can match such a phrase. An all-white-space answer trims to "", and the phrase is never empty.
7. "and is refused": signed. The `else` branch of `check` returns `PermissionError::ApprovalRefused { reason: RefusalReason::NotMatched, expected }`. `boundary::execute` returns that error through `finish`, which writes the refused outcome record, before step 6 and before any write.

The only callers of `check` are `boundary::execute` and the module's own tests. The shell (`frontends/shell/src-tauri/src/publish.rs`) answers through `boundary::confirmation_phrase` and reaches `check` only by way of `execute`.

**Check 3. The constitution**
- Nothing contradicts the sentence.
  - docs/01's derived rule "Auditable beyond revertible" (approval-gated side effects), docs/09 §Capability grants (class-3 always requires approval) and ADR-006 (Accepted 2026-07-31; explicit approval for external side effects) all need an approval to be given. The sentence describes a case where approval cannot be given and the operation is refused. That fails closed and is consistent with all three. (All paraphrase.)
  - The sentence claims a limit ("matches no answer and is refused"). The code supports that claim (clauses 6 and 7), so there is no unsupported claim of a limit.
  - ADR-015 is named in a different, unchanged paragraph of the module doc, and only as an analogy.
- The out-of-scope items are untouched, as ADV-2026-12-16-18 item 2 orders.
  - The body of `check` is unchanged at the head.
  - `confirmation_phrase` (boundary.rs), the refusal's words (error.rs) and the audit record are in files the hunk does not touch.
  - No test was added or changed (item 4).
  - That no other file changed rests on the reviewer's script, as in check 1.

**Check 4. Comment lines only?**
Yes. By the hunk and the file at the head, the diff changes comment lines only: `//!` module-doc lines, 3 removed and 5 added.

**Check 5. Posture**
Posture (a) changes nothing: the comparison that docs/09's class-3 approval rests on is the same code before and after. Only a comment describing it changed.
Posture (b) changes nothing: nothing in the data plane, the ADR-019 tickets (Proposed, binds nothing) or the ADR-020 origin admission (Accepted 2026-08-13) is touched.
Posture (c) changes nothing: no Tauri command, no file under capabilities/ and no page code is in the diff.
Posture (d) reaches none: a `//!` doc comment produces no code. The bytes compiled into publish-bundle, the shell and any integration binary are unchanged; only rustdoc output differs.

**Findings**
- Correctness: none.
- Evidence: none against the piece. Check 1's limit is noted: proof that the commit changes one file and no other line is the reviewer's script. The worker's numstat is a lead only.
- Architecture: none.
- Documentation: none on the diff.
- An observation outside the diff, for the advisor and the node's record, not a finding on this piece. The form forbids touching any other line, so it is not must-fix here.
  - The module doc's opening paragraph and its "Approval is not the grant" paragraph put docs/09 text in double quotes. Both are shorter than the docs/09 sentences they come from (§Capability grants), and neither is marked as cut.
  - The first drops "(ADR-006)" from the class-3 sentence.
  - The second leaves out the bold and stops before "by "write."".
  - These were there before this piece. I have not judged whether the docs/09 sentences are the human's words.

**Files read** (all under D:/wt/read-kdoc-1216):
- governance/forms/kernel/KERNEL-APPROVAL-MODULE-DOC-TRIM-SENTENCE-PREREGISTRATION.md (whole)
- state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-18-the-kernel-check-to-the-human-at-the-sitting-the-module-doc-corrected-as-words-only.md (whole)
- state/consults/2026-12-16-kernel-check-trims-the-answer-and-not-the-phrase-architect-reading.md (whole)
- state/consults/gates/2026-12-16-kernel-approval-module-doc-trim-sentence-build-worker-restart-report.md (whole)
- The first worker report is not in this checkout; Glob found the restart report only, so I did not read the first.
- kernel/src/permission/approval.rs (whole)
- kernel/src/permission/boundary.rs: `execute` steps 4 to 8, `finish`, `confirmation_phrase`
- Grep: the permission directory for `trim` and for `check(&`, the .rs files for `approval::check` and `confirmation_phrase(`, docs/01_Principles.md for "approv", ADR-006 for approval and Status
- docs/09_Security_and_Privacy.md (whole)
- Status and Context headings of ADR-019 and ADR-020, by Grep with context

REPORT PATH: state/consults/gates/2026-12-16-kernel-approval-module-doc-trim-sentence-build-architect.md
No call was refused.
