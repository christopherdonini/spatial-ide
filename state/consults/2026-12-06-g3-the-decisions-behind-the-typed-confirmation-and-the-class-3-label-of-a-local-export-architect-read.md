*The architect's read 2 of ADV-2026-12-06-01 item 7 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-01-the-humans-block-iii-answers-nothing-is-withheld-at-filing-no-row-is-sat-again-on-my-word-and-nothing-is-recorded-as-void-or-fail-now.md`), reading only, on the human answer G3: the decisions behind the typed confirmation and the class 3 label of a new local export, read at main 4c949646322a764027067607f58af2e5a981dc32 and at the sitting build 7402b64564ca9476664f7871716588335261aaa5 in two detached read checkouts. G3 stays reserved for the human (ADV-2026-12-06-01 item 5); nothing in this read is decided. Its dispatch is noted at 2026-12-06T00:25:12Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T00:35:48Z (date -u, the hold note), with the harness's two-space indent removed (26336 bytes, sha256 b661e6790f8b9dd1b56887013338765defa6236fc2678bb0c4f58caf0fbdbfa0); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T00:25:06.175Z to 2026-12-06T00:34:00.571Z, the model claude-opus-5-5 only (123 records); tools Read 82, Grep 72, Glob 8; no call touched the main checkout; no call refused. It is a read for the advisor, not a gate.*

---

READ 2: COMPLETE — items 1 to 4 are answered from the reads, with places. No accepted text requires the confirmation to be typed. The typed phrase is in the kernel code, in a Proposed ADR, and in the surface the human passed at the exposure review | read at main @ 4c949646322a764027067607f58af2e5a981dc32 (D:/wt/read-1206b) and release/v0.2 @ 7402b64564ca9476664f7871716588335261aaa5 (D:/wt/read-1206a)

Quotes below marked "verbatim" were copied from the Read tool's output. They were not copied by a script, and their hashes were not computed, because I had no tool that could run one. Everything else is paraphrase.

## 1. The decisions

**D1. ADR-006, Decision table and Consequences** (docs/adr/ADR-006-lineage-undo-side-effects.md, §Decision)
- Whose words: an accepted ADR (2026-07-31).
- What it says, verbatim:
```text
| **External side effects** | export file, publish map, remote DB write, network request | Audit log; explicit approval; declared **reversible / compensatable / irreversible** |
```
  Also from §Consequences, verbatim: "- Workflow IR steps (13) declare their side-effect class; the permission system (09) gates class 3."
- Paraphrase: "export file" is in class 3 by name. Class 3 asks for explicit approval and a declared class. The ADR does not say whether the approval is typed. It does not declare that an export is irreversible; it requires one of three declarations to be made.
- Red line: yes. AI_DEVELOPMENT.md "Red lines" covers ADR status changes and amendments ("ADR status changes (accept/reject/amend)"), and §B covers "ADR statuses and amendments".

**D2. docs/01, derived rule 6, "Auditable beyond revertible"** (docs/01_Principles.md, §Derived rules)
- Whose words: the constitution.
- What it says, verbatim: "- **Auditable beyond revertible.** Pure transformations replay; workspace mutations are transactional; external side effects are approval-gated and declare their reversibility class (ADR-006). Users are never told something is undoable when it isn't."
- Paraphrase: the rule asks for approval. It does not say the approval is typed.
- Red line: docs/01's own head says amending it "requires an ADR explaining why a principle failed in practice". CLAUDE.md says never to edit docs/01. An ADR is a red line under D1's cite.

**D3. docs/09, "Capability grants" and "Threats we design for"** (docs/09_Security_and_Privacy.md)
- Whose words: the constitution. The human keeps what it covers: ADV-2026-11-26-21 item 4, an advisor draft the human approved on 2026-11-28 and 2026-11-29. Verbatim:
```text
4. **Security posture stays mine.** That is what `docs/09` covers, how the data plane admits a consumer (ADR-019, ADR-020), and what the page is allowed to call: the app's commands and the files under `capabilities/`.
```
- What it says, verbatim (a sub-line span): "**Export and publish are distinct capabilities**, never implied by "write." Class-3 side effects (ADR-006) always require approval."
- Also verbatim: "- **Irreversible actions.** Publishing, exports, and remote writes declare their reversibility class (ADR-006) before approval."
- Paraphrase: exports are listed under the heading "Irreversible actions", but the sentence only asks that their class be declared. Approval is required, and its form is not stated.
- Red line: yes. AI_DEVELOPMENT.md §B lists "security posture", and ADV-2026-11-26-21 item 4 says so.

**D4. ADR-017, Status block's acceptance condition** (docs/adr/ADR-017-static-bundle-format-and-publish-semantics.md, Status)
- Whose words: the human's condition, attached to an accepted ADR.
- What it says, verbatim:
```text
enforce a **scoped publish grant, explicit approval, and a redacted audit record** (the §15/§18
```
- Paraphrase: the condition says "explicit approval". It does not say typed.
- Red line: yes. "Red lines" covers acceptance conditions.

**D5. ADR-017 §15, Publish semantics** (same file, §15)
- Whose words: an accepted ADR, architect-blockable.
- What it says, verbatim:
```text
- **Re-publish over an existing destination is a typed refusal, not a replace.** Publishing is a
  class-3 external side effect (ADR-006), and `docs/09` gates irreversible actions. A directory swap
```
```text
  capability is deliberately **not** in v1; adding one needs an approval gate and a declared
  reversibility class, not a convenience flag.
```
```text
- **Reversibility class: `irreversible`.** It is declared **on the publish operation's own API**
  (a `REVERSIBILITY_CLASS` constant) and stated in this ADR. **It is not a manifest field**, and
  earlier drafts of this section wrongly said it was recorded in the manifest. ADR-006's declaration
  is addressed to the caller deciding whether to invoke the operation; a bundle's reader has already
  been handed the result and cannot undo it, so putting the class in the manifest would describe an
```
- Paraphrase: this is the only accepted text that declares the operation "irreversible".
- Red line: yes, as for D1 (amending an accepted ADR).

**D6. ADR-017, "Progress note — 2026-08-07"** (same file)
- Whose words: the document's own appended text. It is not the human's.
- What it says, verbatim:
```text
| explicit approval — **owed and absent** | implemented: a confirmation naming the destination, refusal the default on non-matching input and on EOF, two implementations behind one comparison |
```
- Paraphrase: the note describes the approval as built. It does not require that form.
- Red line: the note is part of an accepted ADR, so editing it is an amendment (D1's cite).

**D7. ADR-017, "Clarification to the acceptance condition — 2026-08-07, human decision"** (same file)
- Whose words: the human's ruling on F-10, recorded by the custodian. Also in kernel/PERMISSION-BOUNDARY.md, §"Human rulings on the two flagged findings".
- Paraphrase: any exposure surface must pass review, and that review checks that "the requester must never mint the grant". The clarification is about the grant. It says nothing about how the approval is entered.
- Red line: yes. "Red lines" lists "Gate approvals: the ADR-017 exposure-surface review".

**D8. ADR-017, "Exposure review — 2026-08-17, human decision" and "Exposure review completion"** (same file)
- Whose words: the human's decision, recorded by the custodian, verbatim only where quoted.
- What it says, verbatim:
```text
destinations, host-minted single-use attempts, DOM approval with the one comparison in
`approval::check`, per-attempt `spatial-audit/1` records — ADR-024 is the surface's record) end to
```
```text
1. **The approval dialog must state the plain outcome** — what will be written, where, and roughly
   what it contains (a folder of data partitions + the viewer page + a manifest), in one human
   sentence alongside the provenance fields. The dialog was found strong on provenance and weak on
```
- Paraphrase: the human walked Part G, including a wrong-phrase refusal. They passed the UI surface as built, typed phrase included, under two conditions. The discharge holds for that surface only.
- Red line: yes, the exposure-surface review (D7's cite).
- Related: the human's message of 2026-11-13, item 7 (state/directives/2026-11-13-advisor-session-from-advisor-live-human-clicks-until-then-publish-approval-answers-rust-ci-fix-filler-now-toolchain-consult.md). Verbatim: "G-7: the added line tells the operator more and takes nothing away, so my exposure review stands, and the line is sighted at the next sitting."

**D9. ADR-024, the whole Decision** (docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md)
- Whose words: a Proposed ADR. Verbatim (sub-line): "Proposed — **binds nothing until accepted.**"
- What it says, verbatim:
```text
excluded, never SKP), ADR-006 (operation classes — publishing is class 3, external side effect,
irreversible), `docs/09` "Capability grants" (scoped, expiring grants; export/publish distinct
```
```text
**Approval: DOM, one comparison, in Rust.** `PublishDialog.tsx` renders `PublishPromptData`'s own
informational fields verbatim, in a fixed order: `operation`/`class`/`reversibility` (the header
```
```text
has nothing to hand the page even if it wanted to. The dialog's own instruction tells the operator
to type "the destination's final path component"; the typed value carries back to the host
```
```text
about hosting architecture, not about confirmation — `docs/01`'s approval-gated rule for class-3
operations governs regardless, and this surface's one prompt is where it is discharged.
```
- Paraphrase: ADR-024 is where the typed phrase, the header line and "no default destination" are written down. It records that a DOM comparison guards against operator error only.
- Its appended notes are the human's words:
  - 2026-10-20, the TTL: words approved in state/directives/2026-10-20-ttl-open-1-a-five-line-form-both-gates-open-2-adr-024-note-words.md, corrected in …-adr-024-note-clause-corrected-….md. Verbatim: "The approval dialog states the expiry in one sentence and adds no countdown."
  - 2026-11-06, the filter sentence.
  - 2026-11-13, the columns line.
  - The `shell-dialog` value of `approval_route`, approved by the human on 2026-09-02 (resolved ledger entry 6, as ADR-024 records it).
- Red line: yes. ADR status and amendments, per AI_DEVELOPMENT.md "Red lines" and §B.

**D10. kernel/PERMISSION-BOUNDARY.md, §"Grant and approval are different questions"**
- Whose words: the document's own text, the architect's design for the 2026-08-07 cut. It has been superseded as home of record by ADR-024.
- What it says, verbatim:
```text
The division of labour is also what makes the confirmation phrase workable. The phrase is the
destination's **final path component**, which cannot distinguish `A/parcels` from `B/parcels` — and
```
- Red line: not by name. Its F-5 and F-10 rulings are part of the exposure review (D7).

**D11. Code**
- kernel/src/permission/approval.rs:
  - module doc, verbatim: `//! The confirmation phrase is the **final path component of the resolved destination**.`
  - `check` does a byte-exact comparison after trimming.
  - `ApprovalPrompt::render` carries "This cannot be undone. Nothing here can remove a published bundle."
- kernel/src/permission/boundary.rs:
  - `execute` step 5 calls `approval.respond` and then `approval::check`.
  - `confirmation_phrase` takes the resolved basename.
- kernel/src/publish/mod.rs:
  - `REVERSIBILITY_CLASS = "irreversible"`, whose doc reads, verbatim, "Nothing here can undo that, and nothing here will claim it can."
  - `OPERATION_CLASS = 3`
  - `OPERATION = "publish-static-bundle"`
- Whose words: code, a document's own text.
- Red line: not by itself. A change to what the user sees that has not been ruled is the human's under AI_DEVELOPMENT.md §B ("any change to user-visible behaviour not already ruled"), and the dialog's strings are under P6.

**D12. The human's message of 2026-10-07, round 66 item 4** (state/directives/2026-10-07-round-66-and-67-rulings.md)
- Whose words: the human's. Verbatim:
```text
map". The toggle labels, the empty-Inspector text and the console row statements
stay as markers until I have read their text. The Export section's heading is
"Export"; the button reads "Export interactive map…". The success headline
changes from "Published." to "Exported.", because the export writes a folder and
publishes nothing. Update the walkthrough rows that quote the old headline. The
approval dialog and the "Bundle written, but…" headline stay as they are.
```
- Paraphrase: the human kept the approval dialog as it was, while already saying that the export publishes nothing.
- Red line: no. It is the human's ruling on wording that the user sees.

**D13. governance/DECISIONS-PENDING.md, the style cut's "D1" entry ("Save style…" file write)**
- Whose words: the document's own text (a recommendation). It is archived in state/cut-archive/DECISIONS-PENDING-2026-10-20.md.
- Paraphrase: it calls a local Save-to-file an ADR-006 class-3 export that owes approval and an audit record. Its ruling was not traced in this read.

## 2. G3's asks

Copied verbatim from ref/block-iii-answers.md, row G3.

**A0, the felt verdict** (not an ask; context):
```text
G3: my felt verdict: the destination was clear. I had just chosen the folder, so typing its name again felt unnecessary. “Class 3 — irreversible” made me think I was publishing online or doing something I couldn’t undo. What I was actually doing was creating a local folder I can delete.
```

**A1.** "show me **what will be exported**"
- Changes: the content and order of the dialog. That bears on D8's condition 1 and on D9's fixed render order.
- Leaves: D1 to D7.
- Reaches:
  - PublishDialog.tsx `PublishDialog` render
  - publish.rs `compose_outcome_summary` and `PublishPromptData`
  - walkthrough G3

**A2.** "let me **choose where it goes**"
- Changes: nothing. The native Save picker already does this (commands.rs `binding_publish_prepare`, `save_file` with `set_file_name`).
- Reaches: walkthrough G2.

**A3.** "let the picker’s **Export here** button finish the job"
- Changes:
  - the typed phrase as the approval (D9, D10, D11);
  - D6's description, and D8's surface as walked.
- Leaves:
  - D1, D2 and D3, which require approval in some form;
  - D4, unless the picker click is not taken as explicit approval.
- Reaches:
  - PublishDialog.tsx: `nextPublishDialogState`, `handleSubmit`, `submitPublishAttempt`, the `publish-dialog-phrase` input, the instruction, the Publish button
  - publish.rs: `ShellApproval`, `execute_with_progress(typed_phrase)`, `PENDING_ATTEMPT_TTL`
  - PublishDialog.tsx: `APPROVAL_EXPIRY_SENTENCE`
  - commands.rs: `binding_publish_execute`, and `binding_publish_prepare`'s picker (it sets no button label today)
  - boundary.rs: `execute` step 5, `confirmation_phrase`
  - approval.rs: `check`, `ApprovalPrompt.confirmation_phrase`
  - audit: `ApprovalRoute::ShellDialog`
  - tests: PublishDialog.test.ts, e2e/publish.mjs (APPROVED′ and REFUSED′)
  - walkthrough rows G3 (instruction and expiry), G4 (whole row), G5, G6 (the ApprovalRefused pair), G8 (the dialog's Cancel) and G10's summary

**A4.** "Ask for the folder name once."
- Changes and reaches: the same as A3.

**A5.** "If the destination already exists, don’t silently overwrite it; ask me to choose another name."
- Changes: today nothing is overwritten (D5 is kept). The ask moves the check before approval and gives a way to choose again. The kernel holds the check inside `publish_prepared`, and boundary.rs's doc "Why `DestinationExists` is not hoisted up here" argues for keeping it there. ADR-024's "one prompt, no retry loop" (D9) also bears on it.
- Leaves: D5's refusal, if the check is kept.
- Reaches:
  - kernel/src/publish/mod.rs: `publish_prepared`, `Staging::finalize`
  - kernel/src/publish/error.rs: `PublishError::DestinationExists`
  - grant.rs: `resolve_destination`
  - publish.rs: `prepare_with_query` (no existence check today), `compose_outcome_summary`
  - PublishPanel.tsx: `nextStateFromDialogSettled`
  - formatRefusal.ts: `refusalGuidance` (no arm for this code)
  - walkthrough G4's last sentence and G5

**A6.** "Put the useful information up front: **current map view or whole dataset; whether my filter is included; which columns are included.**"
- Changes: the order of the fields (D9, and D8's "rendered first" sentence). Some of these strings are the human's own words:
  - the columns line (2026-11-12 item 4 (b));
  - the row-scope sentence (named so by the test `the_viewport_bbox_row_scope_sentence_is_the_humans_words_with_the_four_numbers`);
  - `FILTER_SCOPE_SENTENCE`, which is a P6 placeholder.
- Leaves: D1 to D7.
- Reaches:
  - publish.rs: `PublishScope::row_scope_sentence`, `filter_scope_sentence`, `compose_published_columns`
  - PublishDialog.tsx render
  - walkthrough G3 and G8

**A7.** "Keep hashes and grant details available under Details or in the audit record."
- Changes: D8 condition 1's "alongside the provenance fields", D9's render list, and the Style hash clause of ADV-2026-11-14-06 (an advisor ruling under the delegation).
- Leaves: the audit record, which already carries them.
- Reaches:
  - PublishDialog.tsx: `source_content_hash`, `style_hash`, `grantor`, `grant_remaining_s`
  - approval.rs: `ApprovalPrompt::render` (the CLI)
  - walkthrough G3

**A8.** Verbatim:
```text
Show an ordinary Windows path, without the `\\?\` prefix.
```
- Changes: D9's "the full string" for `destination_display`, and approval.rs's doc on `destination_display` ("deliberately **not** normalized").
- Leaves: the comparison. The phrase is the basename either way.
- Reaches:
  - grant.rs: `resolve_destination` (its parent is canonicalized)
  - publish.rs `prepare_with_query`: `destination_display`
  - publish.rs `compose_outcome_summary`: `parent_display`
  - walkthrough G3's Destination field

**A9.** "Please treat this as a requested **workflow change**, not another wording pass."
- Changes: none by itself. It places A3 to A8 outside the wording rule.

**A10.** "If an existing decision requires typed confirmation for a new local export, bring that decision back for review."
- Reaches: D6, D8, D9, D10 and D11. D1 to D4 require approval and do not say typed.

**A11.** "Keep stronger confirmation for actions with a genuinely different consequence, such as overwriting data or sharing it externally."
- Touches:
  - D5's `--replace` sentence: overwrite is not built, and it needs "an approval gate and a declared reversibility class";
  - ADR-024 "What this ADR does not decide": remote destinations and sharing are out of scope; `--replace` is still open.
- Reaches: no code today.

The label, from A0: see item 4.

## 3. What the app does today when the destination already exists (release/v0.2 @ 7402b645)

1. `binding_publish_prepare` opens the native Save picker (commands.rs). The code sets no overwrite option. What the OS dialog does when the user picks a name that already exists is not established from this repository's code.
2. `prepare_with_progress` and then `prepare_with_query` (publish.rs) do no existence check. They mint the grant and show the dialog. The outcome sentence then reads "This will create a folder named …", even though the folder already exists.
3. The operator types the phrase and clicks Publish. `binding_publish_execute` runs `execute_with_progress`, which calls `boundary::execute` (boundary.rs). The intent record is written, the grant is checked, and the approval is checked. A wrong phrase is refused here first, as `ApprovalRefused`.
4. `publish_prepared` (kernel/src/publish/mod.rs) checks `req.destination.exists()` and returns `PublishError::DestinationExists`. `Staging::finalize` checks a second time. The outcome record is `refused`, with error_kind `DestinationExists`. The audit reader (`reader.rs`) words it "the destination already exists".
5. The shell receives `ExecuteOutcome::Refused` with the code `publish.destination_exists`. The dialog closes. `PublishPanel` shows it through `RefusalBlock` (`formatPublishRefusal`), with no guidance line. Nothing is written, and the export has to be started again from the top, picker included.

The words, from kernel/src/publish/error.rs, `Display for PublishError`, verbatim:
```text
                "refused: `{path}` already exists. Publishing is an irreversible external side \
                 effect (ADR-006 class 3; docs/09), so an existing bundle is never replaced as a \
                 side effect of re-running a command — remove it, or publish elsewhere"
```
`{path}` is the path the picker returned, not the resolved one.

The test `a_grant_added_while_a_publish_runs_survives_that_publishs_consumption` (publish.rs) reaches this code through the shell's `execute`. No walkthrough row walks this case.

Main does not change any of this. In publish.rs every product symbol is at the same line in both trees. The 12 added lines are in `mod tests`: `a_publish_workspace_is_the_test_runs_own`, which is absent at 7402b645. In commands.rs every command is at the same line in both trees. The 11 added lines are in `mod tests`: `a_session_log_folder_is_the_test_runs_own`, which is also absent at 7402b645. I placed these by symbol positions, not by running git diff.

## 4. The label

**Where the words come from.**
- The header: PublishDialog.tsx renders `{prompt.operation} — class {prompt.class} — {prompt.reversibility}`. publish.rs `prepare_with_query` fills it from `publish::OPERATION`, `OPERATION_CLASS` and `REVERSIBILITY_CLASS` in kernel/src/publish/mod.rs. The app shows `publish-static-bundle — class 3 — irreversible`, with a lower-case "class" and no CSS text-transform. The human typed it as "Class 3 — irreversible".
- The warning: PublishDialog.tsx's `publish-dialog-irreversible-warning` reads "This cannot be undone. Nothing here can remove a published bundle." Its comment says it was copied from approval.rs `ApprovalPrompt::render` at the publish cut's reviewer gate.
- The refusals: G4's refusal and the DestinationExists refusal both name "ADR-006 class 3; docs/09" (kernel/src/permission/error.rs, `ApprovalRefused` `NotMatched`; kernel/src/publish/error.rs).

**Which documents give the class.**
- ADR-006 puts "export file" and "publish map" in class 3. It does not say an export is irreversible or not undoable. It requires one of reversible, compensatable or irreversible to be declared.
- ADR-017 §15 (accepted) declares this publish operation `irreversible`, on the grounds that a reader who has been handed the bundle cannot undo it.
- ADR-024 (Proposed) repeats "class 3, external side effect, irreversible".
- docs/09 lists exports under the heading "Irreversible actions", but only requires a declared class.
- No document in this read separates a local folder from a shared one in this class. ADR-024 builds local destinations only.

## 5. Open points

1. Does a click on the native picker's button count as the "explicit approval" of ADR-006, docs/09 and ADR-017's condition, or does explicit approval need a second act?
2. Is the approval-flow change a new exposure surface needing its own review (a red line), or a change within the surface the human passed on 2026-08-17?
3. Should the change be in the shell only, through a new `ApprovalSource` or route, or in the kernel's `approval::check`, which the `publish-bundle` CLI shares?
4. If the picker answer is both the grant's destination and the approval, does that still hold PERMISSION-BOUNDARY.md's "grant and approval are different questions"?
5. Would a new approval route need a new `approval_route` value? That would widen `spatial-audit/1`'s domain, which the human approved once on expiry terms.
6. Does ADR-024's TTL note, in the human's words, still apply if the dialog no longer waits for input?
7. Under docs/09's "export and publish are distinct capabilities", is "Export interactive map…" an export or a publish? The kernel runs `OperationKind::Publish`, and the human's 2026-10-07 words say it "publishes nothing".
8. Is a local folder the user can delete still declared `irreversible`, or `compensatable`? Is the class declared per operation or per destination?
9. Does ADR-017 §15's reason for `irreversible` (the reader cannot undo a bundle it was handed) apply before the folder is shared?
10. Must the check for an existing destination move before approval, and how would that sit with boundary.rs's reason for leaving it in `publish_prepared` (the attempt is audited)?
11. Does moving hashes and grant details under Details meet D8's condition "alongside the provenance fields", or does it "take something away" (the human's G-7 test)?
12. Does "stronger confirmation" for overwriting ask for an overwrite capability, which ADR-017 §15 and ADR-024 leave unbuilt and undecided?
13. Can the native Save dialog's button be labelled "Export here" by the dialog plugin the shell uses, and does the OS dialog itself warn on an existing name?
14. Whose words were the deleted publish-ui brief (NEXT-CUT.md) that the code cites for the typed-phrase rules, and do any of them bind?

## Files read

- D:/wt-data/read-1206a/ref/: ADV-2026-12-06-01.md, block-iii-answers.md, SIZES.txt
- D:/wt/read-1206b (main):
  - docs/adr/ADR-006-lineage-undo-side-effects.md, ADR-017-static-bundle-format-and-publish-semantics.md (whole, exposure review included), ADR-024-class-3-permission-boundary-and-first-exposure.md
  - docs/09_Security_and_Privacy.md; docs/01_Principles.md (derived rules)
  - kernel/PERMISSION-BOUNDARY.md; kernel/src/permission/approval.rs
  - governance/AI_DEVELOPMENT.md (Red lines, §B)
  - governance/DECISIONS-PENDING.md and state/cut-archive/DECISIONS-PENDING-2026-10-20.md, by Grep and short ranges
  - frontends/shell/src-tauri/src/commands.rs (publish section, tests); frontends/shell/src-tauri/src/publish.rs (symbol list and the region where the tests differ)
  - state/directives/: 2026-11-12-third-message-…publish-approval…md; 2026-11-13-advisor-session-…publish-approval-answers…md; 2026-10-20-ttl-open-1-…md; 2026-10-20-adr-024-note-clause-corrected-…md; 2026-10-20-232-redaction-…ttl-ten-minutes…md (Grep); 2026-10-07-round-66-and-67-rulings.md; 2026-10-17-placements-…unknown-attempt.md; 2026-11-14-advisor-ruling-adv-2026-11-14-06-…md; 2026-11-28-the-humans-message-adv-2026-11-26-21-…md; 2026-11-29-the-humans-message-adv-2026-11-26-21-…md; 2026-11-15-advisor-ruling-adv-2026-11-15-19-…md, 2026-10-11-open-11-a-…md and SHELL-MIGRATION-PLAN-2026-10-07.md (Grep only)
  - state/consults/2026-11-26-advisor-draft-adv-2026-11-26-21-…md
- D:/wt/read-1206a (release/v0.2):
  - frontends/shell/src/publish/PublishDialog.tsx; PublishPanel.tsx (Grep); formatPublishRefusal.ts
  - frontends/shell/src/admission/formatRefusal.ts (Grep); frontends/shell/src/styles.css (Grep)
  - frontends/shell/src-tauri/src/publish.rs (lines 1 to 979 and the DestinationExists test); commands.rs (publish section)
  - kernel/src/publish/error.rs; kernel/src/publish/mod.rs (constants, `publish_prepared`, `finalize`)
  - kernel/src/permission/boundary.rs (head and approval step); kernel/src/permission/error.rs (Grep); kernel/src/permission/grant.rs (`resolve_destination`)
  - frontends/shell/MANUAL-WALKTHROUGH.md, Part G rows G1 to G11 and G10

No call was refused.
