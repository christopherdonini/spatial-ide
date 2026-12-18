# kernel: the approval module's doc, its two quotations of docs/09 made equal to their source, its producers named as three, its link made public (kernel-approval-module-doc-quotations-of-docs-09-and-the-third-producer) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main b0340e1dbf83eabb651ad7b92e7ea9b8d9b92b15. Everything below is paraphrase unless it is marked verbatim; the fenced texts are byte-copied by script from the architect's draft (changes 1 to 4, which ADV-2026-12-16-49 item 1 takes as drafted) and from the ruling's item 2 (change 5), and their sizes and sha256 are computed by the same script. Rulings are cited by id and item; each is the advisor's under the delegation of 2026-11-13, not the human's words. The words are the architect's and the advisor's, not the human's.*

## The five lines

Authority: ADV-2026-12-16-49 items 1 to 3 (`state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-49-kernel-doc-words-four-changes-taken-a-fifth-the-piece-when-free-of-s2-a-lead-node-for-three-other-module-docs.md`), on the architect's draft (`state/drafts/2026-12-16-kernel-approval-module-doc-quotations-of-docs-09-and-the-third-producer-words-architect.md`, its Parts 2 and 3); ADV-2026-12-16-40 items 2 and 3 (`state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-40-kernel-approval-doc-three-leads-one-s3-words-only-node-the-architect-drafts-the-words.md`). The words of changes 1 to 4 are the architect's and of change 5 the advisor's, not the human's.
Scope: one file, `kernel/src/permission/approval.rs`, the five places of its module doc (`//!` lines) named below, and nothing else. Declared ceiling: 30 changed lines by numstat (the planned count is 10 removed and 17 added). Over it, a second file, or a changed line that is not a `//!` line of the module doc, and the piece stops.
Change: one commit on a branch cut from main at or after this form's commit, by a worker. Changes 1, 2 and 3: each Old block below becomes its New block, byte for byte. Changes 4 and 5, in the paragraph under the heading change 3 names: change 4's Old block becomes its New block; in the line before it, change 5's Old sentence becomes its New sentence; that line and the next are wrapped again as the width needs, with no other word changed (ADV-2026-12-16-49 item 2) and no line wider than the widest `//!` line of the module doc at the base (101 characters at main b0340e1d). The worker's script shows: each Old gone; each New block of changes 1 to 3 found once as whole lines; the paragraph of changes 4 and 5, its lines joined with their `//! ` prefixes taken out and one space between, equal to the joined text below byte for byte; that paragraph's lines from its third on equal to change 4's New lines from its second on, byte for byte; every changed line of the diff a `//!` line; the widths; and each of the two quotations equal byte for byte to its source sentence in `docs/09_Security_and_Privacy.md` at the head (item 3 of ADV-2026-12-16-49).
Tests+mutation: no test and no mutation: words only, comment lines of one module (ADV-2026-12-16-40 item 2). The checks: `cargo fmt --all -- --check`, `cargo test -p spatial-kernel --lib`, `cargo doc -p spatial-kernel --no-deps` at the base and at the head (the base's log shows rustdoc's warning that the public documentation for `approval` links to the private item `check`; the head's log shows it no more and shows no unresolved link for the module), and `node scripts/plan/verify-cites.mjs`, each with its exit code, in shared holds under the machine's rules.
Out-of-scope: `docs/09_Security_and_Privacy.md` (not touched; ADV-2026-12-16-40 item 3); `check`, `confirmation_phrase` and every line that is not a `//!` line; any test; the two further leads of ADV-2026-12-16-49 item 4, which stay in the node's record; the three matters of its item 5, which go to the human in the advisor's note and for which nobody drafts; the three other module docs of its item 6 (node `kernel-module-docs-other-altered-quotations-of-docs-09`); `release/v0.2`.

## The texts, verbatim

Each Old is found once in `kernel/src/permission/approval.rs` at main b0340e1d as whole lines (change 5's Old as a sentence inside the line before change 4's Old).

Change 1, Old (62 bytes without a final newline, sha256 `6d2beed45727219d757f7bca00f6da0fd229cce07cf9545a79c5c235cb68689f`):

````text
//! exemption: "Class-3 side effects always require approval."
````

Change 1, New (72 bytes without a final newline, sha256 `fd90d4eac75c6f8fa872b568ef2f246aa05397924d27a38e9b9d4216f7e36acc`):

````text
//! exemption: "Class-3 side effects (ADR-006) always require approval."
````

Change 2, Old (274 bytes without a final newline, sha256 `2167c18581d2bc8cc41f89ec1865ab86671fb908abfcf729e2caa55293eed3d0`):

````text
//! each has its own typed refusal, and neither substitutes for the other. `docs/09`'s "export and
//! publish are distinct capabilities, never implied" is the same idea carried one step further:
//! having the capability is not the same as having exercised it deliberately.
````

Change 2, New (354 bytes without a final newline, sha256 `9ed60cda599cb09b2a7a1454b85f840ea5a3285a4a27df04a36c947dabe76f25`):

````text
//! each has its own typed refusal, and neither substitutes for the other. `docs/09`, under
//! Capability grants, says:
//!
//! > **Export and publish are distinct capabilities**, never implied by "write."
//!
//! The division here is the same idea carried one step further: having the capability is not the
//! same as having exercised it deliberately.
````

Change 3, Old (31 bytes without a final newline, sha256 `b6bf45947cef880e803390578eee93b5ab4755afa36edc155ffcb435ba855724`):

````text
//! ## One check, two producers
````

Change 3, New (33 bytes without a final newline, sha256 `8afdd5a77ecca31f9b302cf9e013caa086c691b654d439a8278e8d7a535b4147`):

````text
//! ## One check, three producers
````

Change 4, Old (303 bytes without a final newline, sha256 `54dfcf54a07ac7b08fbe23eb9e7dd4d92e1e7b3771afb2e38d2b073ac3c358d8`):

````text
//! `--approve <value>`. Both funnel into [`check`], so there is exactly one comparison and no
//! second policy at the command line. A future SKP surface adds a third implementation and touches
//! nothing else — that is the seam, and it is why this is a trait rather than an inlined
//! `read_line`.
````

Change 4, New (640 bytes without a final newline, sha256 `25e1107cbf4efe9c02aa3b7a35c51c20c05c78126a57221c18b80b9b3f6c52e4`):

````text
//! `--approve <value>`; the shell's `ShellPickerApproval` (in
//! `frontends/shell/src-tauri/src/publish.rs`) answers with the final path component of the
//! resolved destination picked in the shell's Save dialog, or with an empty string, which `check`
//! refuses, when the summary recomposed for the export has a digest other than the one the page
//! passed back. All three reach `check` through
//! [`boundary::execute`](crate::permission::boundary::execute), so exactly one comparison can
//! approve, at the command line and in the shell alike. That is the seam, and it is why this is
//! a trait rather than an inlined `read_line`.
````

Change 5, Old sentence, from ADV-2026-12-16-49 item 2 (34 bytes without a final newline, sha256 `81315f74d251702ad1b35ec5e65ffe929c88783dc04670bd3a0d8d3a303e25d2`):

````text
[`ApprovalSource`] has one method.
````

Change 5, New sentence, from the same item (58 bytes without a final newline, sha256 `846a39fadd9b15bbccc83e8494644dcc30c0c78aad3723a7996c7490bf8be405`):

````text
[`ApprovalSource`] has two methods, `respond` and `route`.
````

The paragraph of changes 4 and 5 after the change, joined (its lines' `//! ` prefixes taken out, one space between lines), computed by the same script from the line before change 4's Old at main b0340e1d with change 5 made in it and from change 4's New (728 bytes without a final newline, sha256 `fa0e64a42bbeee021f3df4175bb86b62ece5af997fce332cce75679639159ff6`):

````text
[`ApprovalSource`] has two methods, `respond` and `route`. [`StdinApproval`] asks a human; [`PreNamedApproval`] carries `--approve <value>`; the shell's `ShellPickerApproval` (in `frontends/shell/src-tauri/src/publish.rs`) answers with the final path component of the resolved destination picked in the shell's Save dialog, or with an empty string, which `check` refuses, when the summary recomposed for the export has a digest other than the one the page passed back. All three reach `check` through [`boundary::execute`](crate::permission::boundary::execute), so exactly one comparison can approve, at the command line and in the shell alike. That is the seam, and it is why this is a trait rather than an inlined `read_line`.
````

The two quotations' sources, each found once in `docs/09_Security_and_Privacy.md` at main b0340e1d (A: 55 bytes without a final newline, sha256 `96dcac2d78652e2f757f2cfc716177257483de4f73a074f37a3209cd807ff5ef`; B: 75 bytes without a final newline, sha256 `d3cda62cffe183c9547c3a776350513937e71ec12665c8194eef266df65d6ba3`):

````text
Class-3 side effects (ADR-006) always require approval.
````

````text
**Export and publish are distinct capabilities**, never implied by "write."
````

## The custodian's readings

- **Who wraps.** ADV-2026-12-16-49 item 2 has the architect wrap the line of change 5 and the next. The architect has no tool that writes; this form reads it as: the worker wraps them by the rule above, and the architect's build gate signs the wrap and the clause.
- **The debug-only case.** The draft's clause 4.3 names a destination taken from the page with no dialog in debug builds only (`binding_publish_export_e2e_destination` under `#[cfg(debug_assertions)]`), to go in the sentence's source comment. The draft's Part 2 adds no such line, its counts say every line added is a `//!` line, and item 1 takes the four changes as drafted: so no source comment is added. The case is named here, and each build gate names it at clause 4.3.

## The gates and the posture

- **Both build gates,** the architect's and the reviewer's (ADV-2026-12-16-40 item 2; ADV-2026-12-16-49 item 3). Each signs every clause of the five changes against the code at the head by symbol and against `docs/09_Security_and_Privacy.md` as it stands (the draft's Part 3 lists the clauses of changes 1 to 4; change 5's clause: the trait `ApprovalSource` has the two methods `respond` and `route`), and says in so many words that the diff changes comment lines only.
- **Each gate gives the posture** (ADV-2026-11-29-06; ADV-2026-12-15-16): docs/09; how the data plane admits a consumer (ADR-019, ADR-020); what the page may call (the app's commands and `capabilities/`), each as changes nothing, changes or cannot say; and whether the change reaches an integration binary. If either gate does not say changes nothing three times, the piece stops and comes to the advisor.
- The piece takes a place only when none of the S2 work can use it, and displaces nothing at its gates (ADV-2026-12-16-40 item 2; ADV-2026-12-16-49 item 3).

### Amendments

*(Opens empty; append-only.)*
