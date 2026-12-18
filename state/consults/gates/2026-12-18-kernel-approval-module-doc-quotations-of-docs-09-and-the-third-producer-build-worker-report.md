KERNEL DOC WORDS: PUBLISHED e6e15b13cbb154ea3a15b7d074d80507cc724b81; base cdecb95a5e856de33ba96cfbb3ffa92bb1c7451c; +18/-10 over 1 file; non-comment changed lines 0; base doc warning on check shown; head doc warning on check gone; fmt exit 0/0; test exit 0/0; doc exit 0/0; cites exit 0

**Before the worktree**
- B = cdecb95a5e856de33ba96cfbb3ffa92bb1c7451c (fetch rc 0).
- The form's commit 1455ba1e is an ancestor of B (exit 0).
- approval.rs and docs/09 are unchanged between b0340e1d and B (diff --quiet exit 0).
- clang-cl is on PATH.
- Worktree: `git worktree add -b cut/kernel-approval-module-doc-quotations-of-docs-09-and-the-third-producer D:/wt/kw B`. Output: "HEAD is now at cdecb95a5 ...".

**Checks (all logs in D:/wt-data/kw-build-1218/w)**
- Base fmt, w-01-fmt-base.log: rc=0.
- Base test, w-02-test-base.log: rc=0. Summary line: `test result: ok. 211 passed; 0 failed; 1 ignored; 0 measured; 0 filtered out; finished in 6.18s`
- Base doc, w-03-doc-base.log: rc=0.
- The base grep (w-05-grep-base.log) holds this line, among others:
```
warning: public documentation for `approval` links to private item `check`
```
- Apply script w-04-apply.mjs, log w-06-apply.log, rc=0.
  - It checked all 13 fence sizes and hashes against the form's figures, and they were equal.
  - It found each Old block once and change 5's Old sentence once, inside the line above change 4's Old.
  - It found no CR in the file.
  - W = 101. The widest changed line is 98 characters.
  - sha256 of approval.rs before: 873b2e577c178c02a00712b84ca846acf5e116bdc96716223e684c5537bc27b6. After: 2651fb9c3a42b8502f99995e9c4e5c87d4ed8ffc6c34e77c6874b07d9ec134bc.
  - All read-back lines printed as expected:
    - Old blocks 1 to 4 and change 5's Old sentence are gone.
    - New blocks 1 to 3 are found once each.
    - The paragraph (new-file lines 21 to 29) joined equals fence 11.
    - Its lines from the third on equal change 4's New lines from the second on.
    - Quotations A and B are found once each in approval.rs and once each in docs/09.
- Step 3, in w-07 to w-11:
  - numstat: `18	10	kernel/src/permission/approval.rs`, rc 0. That is 28 changed lines, under the ceiling of 30.
  - Non-`//!` changed lines: 0.
  - `git diff --check`: rc=0.
- Head fmt, w-12-fmt-head.log: rc=0.
- Head test, w-13-test-head.log: rc=0. Summary line: `test result: ok. 211 passed; 0 failed; 1 ignored; 0 measured; 0 filtered out; finished in 6.57s`
- Head doc, w-14-doc-head.log: rc=0. The head grep (w-15-grep-head.log) holds 16 "private item" warnings for other items, none for `approval`/`check`, and no "unresolved link" line.
- Cites, w-16-cites.log: rc=0. Last line: `verify:cites PASS — every rooted (in-tree) path:line reference across 5837 file(s) resolves. (309 loose reference(s) advised above.)`

**Diff**
- `git diff B HEAD --numstat`: 18 added, 10 removed, approval.rs only.
- The planned count was 17 added; the actual is 18 (reported, not a stop, as the brief said).
- Diff at -U0, changed lines only (context lines are not in it):
```
-//! exemption: "Class-3 side effects always require approval."
+//! exemption: "Class-3 side effects (ADR-006) always require approval."
-//! each has its own typed refusal, and neither substitutes for the other. `docs/09`'s "export and
-//! publish are distinct capabilities, never implied" is the same idea carried one step further:
-//! having the capability is not the same as having exercised it deliberately.
+//! each has its own typed refusal, and neither substitutes for the other. `docs/09`, under
+//! Capability grants, says:
-//! ## One check, two producers
+//! > **Export and publish are distinct capabilities**, never implied by "write."
-//! [`ApprovalSource`] has one method. [`StdinApproval`] asks a human; [`PreNamedApproval`] carries
-//! `--approve <value>`. Both funnel into [`check`], so there is exactly one comparison and no
-//! second policy at the command line. A future SKP surface adds a third implementation and touches
-//! nothing else — that is the seam, and it is why this is a trait rather than an inlined
-//! `read_line`.
+//! The division here is the same idea carried one step further: having the capability is not the
+//! same as having exercised it deliberately.
+//!
+//! ## One check, three producers
+//!
+//! [`ApprovalSource`] has two methods, `respond` and `route`. [`StdinApproval`] asks a human;
+//! [`PreNamedApproval`] carries `--approve <value>`; the shell's `ShellPickerApproval` (in
+//! `frontends/shell/src-tauri/src/publish.rs`) answers with the final path component of the
+//! resolved destination picked in the shell's Save dialog, or with an empty string, which `check`
+//! refuses, when the summary recomposed for the export has a digest other than the one the page
+//! passed back. All three reach `check` through
+//! [`boundary::execute`](crate::permission::boundary::execute), so exactly one comparison can
+//! approve, at the command line and in the shell alike. That is the seam, and it is why this is
+//! a trait rather than an inlined `read_line`.
```

**Publish**
- ls-remote: `e6e15b13cbb154ea3a15b7d074d80507cc724b81	refs/heads/cut/kernel-approval-module-doc-quotations-of-docs-09-and-the-third-producer`
- `git status --porcelain` printed nothing (clean).
- No PR opened and no gh call made.

**Floors:** C: above the floor and D: above the floor at the start, after step 1 (checked on the way into step 2) and at the end.

**Files read:** the form; approval.rs and docs/09 (by the apply script); my own logs in w. No other file was read.

**Paths needed and not given:** none.

**Departures from the brief or form**
- The apply script is not reproduced in this report. It is at D:/wt-data/kw-build-1218/w/w-04-apply.mjs, and its whole log is summarised above rather than pasted.
- The brief names the head check for the warning on `check` only through the grep. I also counted lines containing "for `approval`" in the head doc log, which gave 0.
- The first df check was run before the worktree was made, in the same call, not before step 1 as a separate call.
- Two `-U0` shows stand in for the verbatim `git diff B HEAD`, to keep the report short.

REPORT PATH: state/consults/gates/2026-12-18-kernel-approval-module-doc-quotations-of-docs-09-and-the-third-producer-build-worker-report.md

No call was refused.
