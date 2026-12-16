APPROVAL DOC WORDS: 4 changes drafted; quotations made equal; producers 3 found; for the human none · read at cut/kernel-approval-module-doc-trim-sentence @ d47a1a1f9b821733810532500955239991d80066 (the commit the brief names for D:/wt/kdoc; I ran no git, so the checkout's HEAD was not confirmed by me)

## Part 1. The three leads

**L1, quotation A: found** (approval.rs, module doc, opening paragraph).
- The doc's text, verbatim: `"Class-3 side effects always require approval."`
- The source sentence, verbatim (docs/09 §Capability grants, part of the line that ends the section): `Class-3 side effects (ADR-006) always require approval.`
- Difference: the quotation drops `(ADR-006)`.
- My choice: make it equal to the source. The doc already names ADR-006 in the same sentence, so putting the parenthesis back costs nothing.

**L1, quotation B: found** (the paragraph under "Approval is not the grant, and the division of labour is the design").
- The doc's text, verbatim: `"export and publish are distinct capabilities, never implied"`
- The source sentence, verbatim (docs/09 §Capability grants, same line): `**Export and publish are distinct capabilities**, never implied by "write."`
- Differences: the quotation lowercases "Export" (the earlier gates did not note this one), drops the bold, and stops before `by "write."`.
- My choice: make it equal to the source, set as a block quote so that the nested `"write."` reads cleanly.
- Why I did not mark it as cut: `by "write."` is a qualifier. Without it, "never implied by write" turns into "never implied" at all. Round 11 says an elision may never remove a qualifier, so a `…` here would not be honest quotation.
- The module doc uses no cut mark anywhere today (it has no `…`), so there was no house mark to follow.

**L2, the producers: found.** The section is headed `One check, two producers` and names `StdinApproval` and `PreNamedApproval`. The product producers (implementations of `ApprovalSource` that a shipped build constructs) are:
1. `StdinApproval`, kernel/src/permission/approval.rs. The request is made in kernel/src/bin/publish-bundle.rs `run`, in the `match approve` arm `None => Box::new(StdinApproval),`. Its answer is `Approval::new(line)` in `StdinApproval::respond`.
2. `PreNamedApproval`, kernel/src/permission/approval.rs. The request is made in kernel/src/bin/publish-bundle.rs `run`, arm `Some(a) => Box::new(PreNamedApproval(a)),`. Its answer is `Approval::new(self.0.clone())` in `PreNamedApproval::respond`.
3. `ShellPickerApproval`, frontends/shell/src-tauri/src/publish.rs. The request is made in `export_with_progress` by `let approval = ShellPickerApproval { picked_phrase: boundary::confirmation_phrase(&resolved), summary_unchanged: unchanged };`. Its answer is `Approval::new(answer)` in `ShellPickerApproval::respond`: the picked phrase, or `String::new()` when the summary digest has changed. The path comes from frontends/shell/src-tauri/src/commands.rs `binding_publish_export`, through `.save_file(...)`.
- All three go through kernel/src/permission/boundary.rs `execute` at step 5: `attempt.approval.respond(&prompt)`, then `approval::check(&prompt, &given)`. `check` has no other non-test caller.
- Not counted:
  - `Scripted` in kernel/tests/permission_boundary.rs is test-only.
  - `ApprovalRoute::ShellDialog` (kernel/src/permission/audit/record.rs) is a route value with no product `ApprovalSource` at this commit. It appears only in tests in audit/log.rs and audit/record.rs.
  - protocol/ has no producer.
- The heading must change, and so must the text. Its "A future SKP surface adds a third implementation and touches nothing else" is overtaken:
  - The third implementation is the shell's, which its own module doc calls binding-local and never SKP.
  - It came with a kernel route value of its own, `ApprovalRoute::ShellPicker`, so "touches nothing else" is not borne out.

**L3, the private link: found.** The section links [`check`]. That is `pub(crate) fn check` in approval.rs. The `approval` module is public (`pub mod approval` in permission/mod.rs, `pub mod permission` in lib.rs), so public docs link to an item rustdoc does not document without private items. The warning text, as the reviewer's build gate quotes it from the worker's doc-build log, which I did not read: `public documentation for `approval` links to private item `check``.
- My choice: name `check` in plain code text, and link the public item every producer actually goes through, `boundary::execute`.
- Reason:
  - `check` is the comparison the section is about, so its name should stay.
  - Making it `pub` would be a code change, and a security one: `pub(crate)` keeps the one approving comparison reachable only through the boundary.
  - `execute` is `pub` in a `pub mod`, so a link to it resolves without the warning.

## Part 2. The words

Change 1 (L1, quotation A)
````
//! exemption: "Class-3 side effects always require approval."
````
````
//! exemption: "Class-3 side effects (ADR-006) always require approval."
````

Change 2 (L1, quotation B)
````
//! each has its own typed refusal, and neither substitutes for the other. `docs/09`'s "export and
//! publish are distinct capabilities, never implied" is the same idea carried one step further:
//! having the capability is not the same as having exercised it deliberately.
````
````
//! each has its own typed refusal, and neither substitutes for the other. `docs/09`, under
//! Capability grants, says:
//!
//! > **Export and publish are distinct capabilities**, never implied by "write."
//!
//! The division here is the same idea carried one step further: having the capability is not the
//! same as having exercised it deliberately.
````

Change 3 (L2, the heading)
````
//! ## One check, two producers
````
````
//! ## One check, three producers
````

Change 4 (L2 and L3). The line before it, which stays unchanged, ends "[`PreNamedApproval`] carries".
````
//! `--approve <value>`. Both funnel into [`check`], so there is exactly one comparison and no
//! second policy at the command line. A future SKP surface adds a third implementation and touches
//! nothing else — that is the seam, and it is why this is a trait rather than an inlined
//! `read_line`.
````
````
//! `--approve <value>`; the shell's `ShellPickerApproval` (in
//! `frontends/shell/src-tauri/src/publish.rs`) answers with the final path component of the
//! resolved destination picked in the shell's Save dialog, or with an empty string, which `check`
//! refuses, when the summary recomposed for the export has a digest other than the one the page
//! passed back. All three reach `check` through
//! [`boundary::execute`](crate::permission::boundary::execute), so exactly one comparison can
//! approve, at the command line and in the shell alike. That is the seam, and it is why this is
//! a trait rather than an inlined `read_line`.
````

Counts: 9 comment lines removed and 17 added, in 4 places. Two of those are one-for-one replacements (changes 1 and 3). Every Old occurs once in approval.rs by my reading and greps. Every line removed or added is a `//!` module-doc line, and no line other than a comment line changes. I counted widths by hand (at most 98 columns); nothing was machine-checked.

## Part 3. The clauses

Change 1 (the sentence is the unchanged opening line plus the New line):
- 1.1 "the one `docs/09` states without exemption": signed against docs/09 §Capability grants, whose "always" admits no exemption. Against the code: every product publish path goes through `boundary::execute` step 5. `publish_unguarded` (kernel/src/publish/mod.rs) has test callers only, by grep.
- 1.2 the quotation: signed. It is byte-equal to the docs/09 §Capability grants sentence, compared by reading, not by script.
- Not mine and not read: "ADR-006's third missing obligation" sits on the unchanged line, and ADR-006 is outside my read list.

Change 2:
- 2.1 "each has its own typed refusal": signed. kernel/src/permission/error.rs `PermissionError` has `NoGrant`, `GrantScopeMismatch` and `GrantExpired` for the grant, and `ApprovalRefused { reason: RefusalReason }` and `ApprovalUnavailable` for the approval.
- 2.2 "neither substitutes for the other": signed. `boundary::execute` runs `grants.find` at step 4, then `respond` and `check` at step 5, then `grants.find` again at step 6. Each returns `Err(finish(..))` before `publish_prepared`.
- 2.3 "`docs/09`, under Capability grants, says:" and the block quote: signed. The quote is byte-equal to the source sentence by reading, and the section name is docs/09's `## Capability grants`. The worker should confirm the bytes by script.
- 2.4 "The division here is the same idea carried one step further": signed as consistent, not as equal. docs/09: one capability is not implied by another. Code: an approval is not implied by a grant (2.2). The words state the extension as the module's own.
- 2.5 "having the capability is not the same as having exercised it deliberately": signed. A grant found at step 4 approves nothing, and only `check` returning `Ok` passes step 5.

Change 3:
- 3.1 "One check": signed. `approval::check` is the one comparison, and its one non-test caller is `boundary::execute`.
- 3.2 "three producers": signed. The three product `ApprovalSource` implementations are listed in Part 1, L2. docs/09: no passage applies.

Change 4 (docs/09: no passage applies to any of these clauses):
- 4.1 "`PreNamedApproval` carries `--approve <value>`": signed by publish-bundle.rs `run`, the `Some(a)` arm.
- 4.2 "the shell's `ShellPickerApproval` (in `frontends/shell/src-tauri/src/publish.rs`)": signed. `impl ApprovalSource for ShellPickerApproval` is in that file.
- 4.3 "answers with the final path component of the resolved destination picked in the shell's Save dialog": signed for the shipped (release) build.
  - `respond` returns `picked_phrase`. That is `boundary::confirmation_phrase(&resolved)`, where `resolved` is `grant::resolve_destination(&picked)`, and `picked` comes from commands.rs `binding_publish_export` `.save_file(...)`.
  - Named debug-only case: commands.rs `binding_publish_export_e2e_destination`, under `#[cfg(debug_assertions)]`, takes the destination from the page with no dialog. Under the wording-blocks rule it does not block. It goes in the sentence's source comment.
- 4.4 "or with an empty string, which `check` refuses, when the summary recomposed for the export has a digest other than the one the page passed back": signed.
  - In `export_with_progress`, `unchanged` is `compose_summary(inputs)`'s `summary_digest == summary_digest`.
  - `respond` gives `String::new()` when that is false.
  - `check` compares the trimmed "" with a phrase that is never empty: `file_name()` of a resolved destination, or the fallback `"(unnamed)"`. The result is `NotMatched`.
- 4.5 "All three reach `check` through `boundary::execute`": signed. publish-bundle.rs `run` and publish.rs `export_with_progress` each call `boundary::execute`, and step 5 calls `approval::check`.
- 4.6 "so exactly one comparison can approve": signed. The only path past step 5 is `check` returning `Ok`. A producer supplies only an answer, and the shell's digest test can only withhold one.
- 4.7 "at the command line and in the shell alike": signed (4.5).
- 4.8 "That is the seam, and it is why this is a trait rather than an inlined `read_line`": signed as to the code's shape. `PublishAttempt.approval` is `&dyn ApprovalSource`. The "why" is design intent (paraphrase).
- 4.9 the link target is public: signed (`pub mod permission`, `pub mod boundary`, `pub fn execute`). That the doc build then gives no private-link warning is Evidence the piece's worker must show by its `cargo doc` run. I ran nothing.

## Part 4. Substance

There is no disagreement in substance between the module doc and docs/09 beyond the cuts.
- With the qualifier restored, docs/09's sentence is about one capability not implying another.
- The module doc says plainly that its grant-versus-approval point carries that idea one step further. That is an extension, not a contradiction.
- Outside the module doc (not this node's question, and not judged):
  - The shell's operation is called "export" (`binding_publish_export`, `ExportOutcome`) but mints an `OperationKind::Publish` grant. kernel/src/permission/grant.rs's `OperationKind` has the single variant `Publish`.
  - Other modules carry altered docs/09 quotations of their own: kernel/src/permission/mod.rs's module doc, kernel/src/publish/mod.rs's module doc, and kernel/src/publish/error.rs's doc that joins two passages with `…`. These lie outside this one-module node.

## Part 5. Anything else

ANOTHER LEAD: "[`ApprovalSource`] has one method." The trait has two required methods, `respond` and `route` (approval.rs `ApprovalSource`). That sentence sits on the unchanged line before change 4, and I left it alone.

ANOTHER LEAD: "`std` has no `isatty`, so "not a terminal" is not a case this can name." std provides terminal detection through `std::io::IsTerminal` (paraphrase of the std docs, which are outside the repository; not checked against the toolchain here).

ANOTHER LEAD: the section "What must be typed, and why it is the basename" speaks only of the command-line routes. On the shell route nothing is typed at the comparison. The host computes the answer with the same `boundary::confirmation_phrase`, so there `check` establishes that the picker's resolution and the boundary's agree and that the summary is unchanged (publish.rs `export_with_progress`, `ShellPickerApproval`).

ANOTHER LEAD: "A full resolved absolute path is 40–80 characters" is a figure no code bounds and no source supports.

ANOTHER LEAD: "the grant is checked **twice** — once before the prompt, so an unauthorized operation is never even described to an operator". This holds for `boundary::execute`'s prompt. On the shell route, though, the operator is shown the summary (`binding_publish_summary`) and the Save dialog before the host mints any grant (publish.rs `export_with_progress`, step 5 of its doc). `ShellPickerApproval::respond` also ignores the kernel's prompt.

## Files read and searches

Files read (records under D:/wt/read-cov34-1216, everything else under D:/wt/kdoc):
- The ADV-2026-12-16-40 ruling: whole.
- state/consults/gates/2026-12-16-kernel-approval-module-doc-trim-sentence-build-architect.md: whole.
- state/consults/gates/2026-12-16-kernel-approval-module-doc-trim-sentence-build-reviewer.md: whole.
- kernel/src/permission/approval.rs: whole.
- docs/09_Security_and_Privacy.md: whole.
- frontends/shell/src-tauri/src/publish.rs: the module doc through `ShellPickerApproval` and its impl; `export_with_progress`'s doc tail and body up to the `Success` arm.
- kernel/src/permission/boundary.rs: `execute` steps 4 to 8; the tail of `finish`; `confirmation_phrase`.
- kernel/src/bin/publish-bundle.rs: `run`'s class-3 gate section up to the `boundary::execute` call; `ctrlc_handler`.
- frontends/shell/src-tauri/src/commands.rs: `binding_publish_export`'s body; `binding_publish_export_e2e_destination`'s doc tail, `cfg` and head.
- kernel/src/permission/audit/record.rs: `ApprovalRoute` and its doc.

Searches (Grep):
- In docs/09: `always require approval|never implied|distinct capabilit`.
- In kernel and in frontends/shell: `ApprovalSource|PreNamedApproval|StdinApproval|ShellPickerApproval|Approval::new`. In protocol: the same pattern plus `|approval`.
- In kernel/src/permission: `respond\(|approval::check|fn confirmation_phrase|pub fn execute|pub mod|mod approval`.
- In kernel/src: `ShellPicker|enum ApprovalRoute`.
- In kernel, protocol and frontends/shell (rs/ts/tsx/mjs): `ShellDialog`.
- In publish-bundle.rs: function definitions.
- In kernel, protocol and frontends/shell (*.rs): `boundary::execute\(|impl\s+\w*\s*ApprovalSource\s+for`.
- In kernel/src: `\bcheck\(`.
- In kernel/src: `enum RefusalReason|Timeout|is_terminal|IsTerminal`.
- In kernel, protocol and frontends/shell (*.rs): `publish_unguarded\(`.
- In frontends/shell/src-tauri/src: `save_file|FileDialog|pick_folder|blocking_save`.
- In kernel/src/lib.rs: `pub mod permission`.
- In frontends/shell/src-tauri/src: `fn binding_publish_export|pub async fn run_export|pub fn run_export|export_with_progress\(`.
- In kernel, protocol, frontends/shell and docs: `two producers|one-check-two|One check`.
- In kernel, protocol and frontends/shell (*.rs): `distinct capabilities|always require approval`. In kernel/src: the same pattern with context.
- In kernel/src/permission: `pub enum OperationKind`.
- In kernel/src/permission/error.rs: the variant pattern.

REPORT PATH: state/drafts/2026-12-16-kernel-approval-module-doc-quotations-of-docs-09-and-the-third-producer-words-architect.md

No call was refused.
