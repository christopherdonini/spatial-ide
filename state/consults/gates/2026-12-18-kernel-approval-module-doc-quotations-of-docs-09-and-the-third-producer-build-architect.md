ARCHITECT BUILD GATE: PASS WITH NOTES — cut/kernel-approval-module-doc-quotations-of-docs-09-and-the-third-producer @ e6e15b13cbb154ea3a15b7d074d80507cc724b81: the five changes are in place, every clause holds against the code and docs/09, and one record finding must be fixed before the merge; clauses signed 19 of 19; wrap signed yes; comment lines only yes; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none

I reviewed this against base cdecb95a5e856de33ba96cfbb3ffa92bb1c7451c, using the three-dot diff in diff-kw.txt. Mapped onto §22: Correctness closed. Evidence closed for everything a reading can settle. Documentation has one finding, D1, which must be fixed before the merge and does not block.

## Check 1: the five changes are in place
I read the head's module doc in kernel/src/permission/approval.rs and diff-kw.txt against the form's fences.
- **Change 1:** the Old line is gone. The New line, the one ending with the quotation that includes "(ADR-006)", is in place.
- **Change 2:** the three Old lines are gone. The seven New lines are in place, in order: the line ending "under", the "Capability grants, says:" line, an empty `//!` line, the block quote, an empty `//!` line, and the two "The division here…" lines.
- **Change 3:** the heading now names three producers, and the two-producers heading is gone.
- **Change 5:** in the first line of the paragraph under that heading, the old one-method sentence is gone and the two-methods sentence (`respond` and `route`) is in place.
- **Change 4:** the four Old lines are gone. Change 4's New lines from the second on stand as the paragraph's lines from the third on, byte for byte by reading. Change 4's first New line now ends the paragraph's second line, after the moved "[`PreNamedApproval`] carries".

## Check 2: the wrap is signed
- **No other word changed.** The wrap affects the line of change 5 and the next. The words "[`PreNamedApproval`] carries" moved from the end of the first line to the start of the second, where they join change 4's first New line. Joined, the paragraph's nine lines (prefixes removed, one space between lines) equal the form's joined fence word for word by my reading. No other word changed.
- **Widths.** I counted by hand. The widest changed line is 98 characters: the "resolved destination … which `check`" line, carried verbatim from change 4's New. The two wrapped lines are 94 and 91. No line is wider than 101.
- **Why 18 lines were added, not the planned 17.** The diff removes 10 lines and adds 18, and its hunk header goes from 23 lines to 31. The draft planned 9 removed and 17 added (1 + 7 + 1 + 8), leaving the change-5 line untouched. The form counted that line as removed (10) but did not count its replacement as added. The form's own rule — the paragraph's lines from the third on equal change 4's New lines from the second on — forces nine lines for the paragraph: two rewrapped lines plus seven carried lines. The two-methods sentence plus the producers up to "(in" cannot fit in one 101-character line. So the 18th line is the replacement for the change-5 line.
- **Within the form's rule:** yes. 28 changed lines is under the ceiling of 30. One file, all `//!` lines. The form treats 17 as "planned", not as a stop.

## Check 3: clauses, signed 19 of 19
Numbering follows the draft's Part 3, plus 5.1.
- **1.1** "the one `docs/09` states without exemption": signed. In docs/09 §Capability grants, "always" admits no exemption. In the code, every product publish path goes through `boundary::execute` step 5. `publish_unguarded` has test callers only (Grep across the tree's .rs files: kernel/tests and the shell's `sole_caller_scan` only).
- **1.2** Quotation A: signed (see check 4).
- **2.1** "each has its own typed refusal": signed. kernel/src/permission/error.rs `PermissionError` has `NoGrant`, `GrantScopeMismatch` and `GrantExpired` for the grant, and `ApprovalRefused` and `ApprovalUnavailable` for the approval.
- **2.2** "neither substitutes for the other": signed. `boundary::execute` runs the grant lookup at step 4, `respond` and then `approval::check` at step 5, and the grant lookup again at step 6. Each failure returns through `finish` before `publish_prepared`.
- **2.3** "`docs/09`, under Capability grants, says:" and the block quote: signed. The section is docs/09's `## Capability grants`, and the quote is byte-equal by reading.
- **2.4** "The division here is the same idea carried one step further": signed as consistent, not as equal. docs/09 says one capability is not implied by another. The code shows an approval is not implied by a grant. The doc presents this as its own extension.
- **2.5** "having the capability is not the same as having exercised it deliberately": signed. A grant found at step 4 approves nothing; only `check` returning Ok passes step 5.
- **3.1** "One check": signed. `approval::check` is `pub(crate)`, and its one non-test caller is `boundary::execute` (Grep of kernel/src).
- **3.2** "three producers": signed. The three are `impl ApprovalSource for StdinApproval` and `for PreNamedApproval` (approval.rs) and `for ShellPickerApproval` (frontends/shell/src-tauri/src/publish.rs). The only other implementation is `Scripted` in kernel/tests/permission_boundary.rs, which is test-only.
- **4.1** "`PreNamedApproval` carries `--approve <value>`": signed. kernel/src/bin/publish-bundle.rs `run`, the `Some(a)` arm of the `match approve`.
- **4.2** "the shell's `ShellPickerApproval` (in `frontends/shell/src-tauri/src/publish.rs`)": signed. The struct and its impl are in that file.
- **4.3** "answers with the final path component of the resolved destination picked in the shell's Save dialog": signed for the shipped (release) build.
  - `ShellPickerApproval::respond` returns `picked_phrase`. `export_with_progress` sets that from `boundary::confirmation_phrase(&resolved)`, where `resolved` is `grant::resolve_destination(&picked)`. `picked` comes from commands.rs `binding_publish_export`, through the dialog plugin's `.save_file(...)`, via `run_export`.
  - **The debug-only case:** commands.rs `binding_publish_export_e2e_destination` takes the destination from the page, with no dialog, and passes it to the same `run_export`. It is under `#[cfg(debug_assertions)]`, and so is its entry in lib.rs's handler list, so a release build does not contain it. A packaged `tauri build --debug` would carry it, as that function's own doc says. That is a dev-only build, which under the wording-blocks rule does not block.
  - Leaving this case out of the sentence makes no clause untrue for the shipped app. The form records the case in its readings and has each gate name it here, with no source comment added, because non-`//!` lines are out of scope.
- **4.4** "or with an empty string, which `check` refuses, when the summary recomposed … has a digest other than the one the page passed back": signed.
  - In `export_with_progress`, `unchanged` is `compose_summary(inputs)`'s `summary_digest == summary_digest`, and `respond` returns `String::new()` when it is false.
  - `check` compares the trimmed answer with a phrase that is never empty: `confirmation_phrase` returns `file_name()` or `"(unnamed)"`. So an empty answer gives `NotMatched`.
- **4.5** "All three reach `check` through `boundary::execute`": signed. publish-bundle.rs `run` and publish.rs `export_with_progress` each call `boundary::execute`, and its step 5 calls `approval::check`.
- **4.6** "so exactly one comparison can approve": signed. The only way past step 5 is `check` returning Ok. The shell's digest comparison can only withhold an answer, and an Err from `respond` refuses.
- **4.7** "at the command line and in the shell alike": signed, on 4.5.
- **4.8** "That is the seam, and it is why this is a trait rather than an inlined `read_line`": signed as to the code's shape. `PublishAttempt.approval` is a `&dyn ApprovalSource`. The "why" is design intent.
- **4.9** The link target is public: signed. kernel/src/lib.rs has `pub mod permission`, permission/mod.rs has `pub mod boundary`, and boundary.rs has `pub fn execute`. The proof that rustdoc's private-link warning is gone is the worker's doc-build log, which is outside my read list. It is the reviewer's Evidence to resolve; I did not read the log.
- **5.1** "the trait `ApprovalSource` has the two methods `respond` and `route`": signed. approval.rs `ApprovalSource` declares `fn respond` and `fn route`, neither with a default body.

## Check 4: the two quotations
- **A** (the module doc's opening paragraph) equals docs/09's sentence in §Capability grants, "(ADR-006)" and the final period included, by reading.
- **B** (the block quote after "says:") equals docs/09's sentence in the same paragraph — bold, capital E, `by "write."` and the final period — by reading.
- Neither is cut. The reviewer checks the bytes.

## Check 5: the constitution
- **No contradiction.** Nothing in the changed doc is contradicted by:
  - docs/01, derived rule "Auditable beyond revertible": external side effects are approval-gated;
  - docs/09 §Capability grants;
  - ADR-006, the Decision table row for external side effects: audit log, explicit approval, declared reversibility.
- **ADR-015** is named only on an unchanged line, the basename bullet. I did not read it.
- **No disagreement in substance with docs/09.** The cuts were the only gap, and they are now closed.
- **Out of scope, untouched:**
  - paths.txt and numstat.txt list approval.rs only, so docs/09 is untouched.
  - The single hunk covers module-doc lines only. `check`, the tests and every non-`//!` line are untouched.
  - `confirmation_phrase` is in boundary.rs, which the diff does not touch.
  - No release/v0.2 path is involved: the diff is against main.

## Check 6
The diff changes comment lines only: all 28 changed lines are `//!` module-doc lines.

## Check 7: posture
Posture (a): changes nothing — docs/09 is not touched, and the doc now quotes it exactly.
Posture (b): changes nothing — no data-plane, ADR-019 or ADR-020 code or text is in the diff.
Posture (c): changes nothing — no command, no handler list and no file under capabilities/ is in the diff.
Posture (d): reaches none — a `//!` comment change emits no code into publish-bundle, the shell or any test binary.

## Findings
- **D1 (Documentation; does not block; must fix before the merge).** The form's Scope line plans 17 added lines, but its own rule forces 18. The cause is in check 2: the change-5 line is counted as removed but its replacement is not counted as added. The PR body, or an amendment appended to the form, should record 18 added against 17 planned and the cause. The form's line must not be edited.
- **Observation, not a finding.** A `StdinApproval` Err (end of input or a read error) refuses at step 5 before `check`. Clause 4.5 describes the route, and 4.6 stays true because an Err cannot approve. No words are owed.
- **Nothing for the advisor or the human.** No clause is unsigned, and there is no disagreement in substance.

## Files read
All in D:/wt/read-kw-1218 or D:/wt-data/kw-gate-1218/arch.

Read whole:
- the form;
- ADV-2026-12-16-49;
- ADV-2026-12-16-40;
- the architect's draft (Parts 1 to 5);
- the worker report;
- diff-kw.txt, numstat.txt and paths.txt;
- kernel/src/permission/approval.rs;
- docs/01_Principles.md;
- docs/09_Security_and_Privacy.md.

Read in part:
- ADR-006 (Status through Consequences);
- ADR-019 (Status and the start of Context);
- ADR-020 (Status and header);
- kernel/src/permission/boundary.rs (`execute`, `finish`, `confirmation_phrase`);
- frontends/shell/src-tauri/src/publish.rs (`ShellPickerApproval` and its impl, `export_with_progress` through the `boundary::execute` call);
- frontends/shell/src-tauri/src/commands.rs (`binding_publish_export` and `binding_publish_export_e2e_destination`);
- kernel/src/bin/publish-bundle.rs (`run`'s approval match through `boundary::execute`).

Greps:
- error.rs: the variants;
- lib.rs: `mod permission`;
- the shell's lib.rs: the debug handler entry;
- kernel/src/permission: `missing obligation`, public modules, `respond`/`check` calls;
- the tree's .rs files: `ApprovalSource` impls, `approval::check`, `boundary::execute(` and `publish_unguarded(`;
- kernel/src: `\bcheck\(`;
- publish.rs: `run_export`/`export_with_progress`.

REPORT PATH: state/consults/gates/2026-12-18-kernel-approval-module-doc-quotations-of-docs-09-and-the-third-producer-build-architect.md

No call was refused.
