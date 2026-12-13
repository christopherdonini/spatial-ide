*The architect's design consult of ADV-2026-12-06-07 item 3 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-07-g3-after-the-architects-read-2-what-i-report-to-the-human-a-design-consult-placed-and-what-stays-untouched-until-the-human-has-approved.md`), reading only, on the export of a new local folder after the human answer G3, read at main 329d166d380043c0a71c0f2bba754fd0a493e35b and at the sitting build 7402b64564ca9476664f7871716588335261aaa5 (release/v0.2) in two detached read checkouts. G3 stays reserved for the human (ADV-2026-12-06-07 item 2): nothing in this consult is decided, no string in it is final, and the advisor writes the one draft for the human after reading it (ADV-2026-12-06-10 item 5). Its dispatch is noted at 2026-12-06T01:46:05Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T01:56:29Z (date -u, the hold note), with the harness's two-space indent removed (31316 bytes, sha256 c2b6f53fe960f49d5f74b9d0898116e3d4ab9a62bf0c4ae2522fccc1daceeb85); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T01:46:01.436Z to 2026-12-06T01:55:03.289Z, the model claude-opus-5-5 only (141 records); tool_use items Read 88, Grep 86, Glob 8 as the script counts them over the records (the completion notice gave 91 tool uses; the two counts are not reconciled here); no call touched the main checkout; no call refused. It is a consult for the advisor, not a gate.*

---

G3 DESIGN: COMPLETE. Items 1 to 5 are each given with places, and item 6 lists the human's questions. Read at main @ 329d166d380043c0a71c0f2bba754fd0a493e35b (D:/wt/read-1206b) and release/v0.2 @ 7402b64564ca9476664f7871716588335261aaa5 (D:/wt/read-1206a). At release/v0.2 I spot-checked by Grep that the export's product symbols sit on the same lines as on main: commands.rs `binding_publish_prepare`/`save_file`, PublishDialog.tsx's header, warning and instruction, publish.rs `compose_outcome_summary`/`destination_display`/`ShellDialog`/`PENDING_ATTEMPT_TTL`.

Every quote below marked verbatim was copied from the Read or Grep tool's output, not by a script. No hash was computed, because I had no tool that could run one. Everything else is paraphrase. No string here is final, and nothing here is decided. The ruling ADV-2026-12-06-07 item 2 holds: nothing in the app changes before the human approves the advisor's draft.

## 1. The design: exporting to a new local folder, from the click to the audit record

The direction is the human's G3 answer (state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md, row G3). The single act that approves is **the click on the accept button of the native Save picker**. It approves one export only. Everything the export will contain is shown in the Export section before that click.

**S1. The Export section, before anything is clicked.**
- **What the user sees:** the existing scope choice (Whole dataset / Current view). Below it, a host-composed summary of what will be exported:
  - the row scope;
  - whether the active filter is included. It never is. The filter sentence shows under Current view with a filter on, and not under Whole dataset (the human's G8 answer, same file);
  - which columns go in;
  - one plain sentence on the outcome: a new folder on this computer holding the data partitions, the viewer page and a manifest. Nothing that exists is changed and nothing is sent anywhere;
  - the declared class in plain words (posture point 2).
  
  A collapsed Details part holds the raw class line, the style hash, the grantor, and the source hash when the dataset is already pinned. All of these words are not final and fall under P6.
- **What the user does:** chooses the scope and reads the summary.
- **Shell:** asks the host for the summary whenever the scope, style or filter changes, through a new binding-local, read-only command. It mints no grant, stashes no attempt and writes nothing.
- **Kernel/host:** composes the summary with the same functions the export itself uses: `PublishScope::row_scope_sentence`, `PublishScope::filter_scope_sentence`, and `compose_published_columns(style_attributes(..))` in publish.rs. It also runs the pin-free preflight here, so that a request the export would refuse (row filter, over-ceiling, geometry encoding, session identity) is refused before the picker, never after the approving act.
- **Seam risk:** `spatial_kernel::publish::preflight_pinless` takes a whole `PublishRequest`, and the request requires a `destination` (kernel/src/publish/mod.rs). Running it before the picker needs one of two things: a kernel signature without a destination, or a proof that `preflight_pinless_parts` never reads `destination`. Either must be written against that real signature and proven by one end-to-end test.
- **Governed by:**
  - ADR-024 Decision (binding-local, never SKP; "host composes, JS only renders");
  - ADR-017 Exposure review 2026-08-17, condition 1 (the plain outcome);
  - ADR-027 decision 4 (every registered command must be display-classified; lib.rs `refuse_to_start` doc);
  - docs/09 "Threats we design for" (class declared before approval);
  - P6 for strings.

**S2. The click on "Export interactive map…" (label not final).**
- **What the user sees:** the native Save picker opens. Its title can name the purpose, as the folder picker's does, because `set_title` is used on the same builder in commands.rs `binding_pick_project_folder`. Its suggested name is the dataset name, as today.
- **Shell/host:** one product command takes the dataset handle, the style text, the scope, `filter_active`, and the summary the panel showed (or its digest). It opens the picker host-side. The destination never comes from JS (ADR-024's two-command split; F-5).
- **Governed by:** ADR-024 Decision; kernel/PERMISSION-BOUNDARY.md "Human rulings on the two flagged findings" (F-5).

**S3. The picker's accept click: the approval.**
- **What the user sees:** nothing more is asked.
- **Host:**
  - (a) If the user dismissed the picker, return to idle as `PickerCancelled` does today.
  - (b) Resolve the destination (`permission::grant::resolve_destination`).
  - (c) **Existence pre-check** on the resolved path. If the path exists, mint no grant, stash no attempt and write no record. The panel says the name is taken, that nothing was written or replaced, and offers to choose another name (posture point 3).
  - (d) Compare the request against the summary shown in S1, as the panel's `executeInStagedScope` does for scope today. A mismatch is refused, not exported.
- **Governed by:**
  - ADR-006 class 3 (explicit approval);
  - docs/01 derived rule 6;
  - docs/09 "Capability grants";
  - ADR-017 Status condition and §15 (refusal, not replace).

**S4. Pin, preflight and grant.**
- **What the user sees:** a progress line with a Cancel, as "Preparing…" today, in the panel.
- **Host:**
  - runs `ensure_pinned_with_progress` (cancellable, progress-reported);
  - runs the full `publish::preflight`;
  - mints the `PublishGrant` host-side from the dataset's `ContentPin`, the picker's own answer and `Principal::from_environment()`. Its lifetime stays a declared number at or under `MAX_GRANT_LIFETIME`.
- **Governed by:** docs/01 principle 7; ADR-024 Decision ("the requester never mints the grant"); ADR-010 rule 6.

**S5. The boundary.**
- **What the user sees:** the export phases with a Cancel (the words "Cancel publish" are not final), in the panel. There is no dialog.
- **Host:** opens a fresh `AuditLog::open_for` (F-9) and calls `permission::boundary::execute` with a new shell `ApprovalSource`. That source holds the basename of the picker's own raw answer, captured at the act. It returns that answer from `respond` and reports a new `approval_route` value. The boundary then runs, unchanged:
  1. the intent record (source hash, style hash, class, reversibility, normalized destination);
  2. the grant check;
  3. `approval::check`, unchanged: here it is a consistency check that the destination being written is the one the act chose;
  4. the grant check again;
  5. `publish_prepared`, whose `DestinationExists` check and `Staging::finalize`'s check remain the authoritative second and third lines (ADR-017 §15, TOCTOU);
  6. the outcome record.
- **Governed by:**
  - kernel/PERMISSION-BOUNDARY.md "The model, in one pass";
  - kernel/src/permission/boundary.rs module doc;
  - approval.rs module doc ("One check, two producers");
  - ADR-036 §7 (export steps are external side effects, with the audit log linked from the step).

**S6. The result.**
- **What the user sees:** "Exported." (the human's word, round 66 item 4). Then the destination without the `\\?\` prefix, the rows and the partitions. A Details part holds the hashes, the grant, the route, and where the audit log is.
- **Host:** every path the export shows goes through one display function.
- **Governed by:** round 66 item 4; ADR-018 (no duration figure); P6.

**S7. The audit record.**
- **What is written:** the same 16-key outcome record and the same intent record. The one difference is the new route value. `publish-bundle --audit-show` (`reader.rs`) gains words for that value, because the reader rejects a value it does not know.
- **Governed by:** ADR-024 "`ApprovalRoute::ShellDialog` within `spatial-audit/1`"; DECISIONS-PENDING resolved entry 6 (its expiry clause).

**The dev-only test seam.** `binding_publish_prepare_e2e_destination` still stands in for the picker. It is compiled out of release builds. ADR-024's stated limitation remains: `tauri build --debug` keeps it. Under this design that seam supplies both the destination and the approving act, and this must be said in the ADR-024 note.

## 2. Posture section (the nine points of ADV-2026-12-06-07 item 3)

**1. Approval is explicit and names one execution.**
- **What the design does:**
  - The approval is the picker's accept click on an absent destination. One click means one export.
  - There is no standing approval, no remembered destination (the picker is asked fresh each time, ADR-024 "no default or last-used destination"), and no typed value crosses from JS.
  - What will be exported is shown in S1 before that click, and S3(d) refuses an export that differs from what was shown.
  - Against an in-page script this act is stronger than the DOM phrase: ADR-024 records that a script can derive the phrase from `destination_display`, and that WebView2's native save dialog has no CDP-reachable automation path. The page can ask for an export, but it cannot click the picker.
- **What allows it:** ADR-006, docs/01 derived rule 6, docs/09 and ADR-017's condition ask for explicit approval and do not say typed (read 2, D1 to D4).
- **Whose word:** whether a picker click is "explicit approval" is a reading of docs/09 (security posture) and ADR-017's condition. Both are the human's (AI_DEVELOPMENT.md §B; read 2 D3, D4).
- **Fallback if the human rules no:** a one-click confirm placed after the picker. That is two acts, which is against the G3 answer.

**2. The class is declared before the approval, in words true of a local folder.**
- **What the design does:**
  - The S1 summary states, in plain words that are not final:
    - that this is an export writing a new folder outside the project;
    - that the app cannot undo it;
    - that the folder can be deleted from this computer like any other folder, which does not recall copies made of it;
    - that nothing existing is replaced and nothing is sent.
  - The raw `publish-static-bundle — class 3 — irreversible` line moves under Details and stays in the intent record.
  - The words never say "undoable" (docs/01 derived rule 6).
- **What allows it:** ADR-017 §15 needs **no amendment**: `REVERSIBILITY_CLASS` stays `irreversible`. The `REVERSIBILITY_CLASS` doc in kernel/src/publish/mod.rs gives a reason that holds for a local folder: files written outside any transaction, in a location the operation does not own, which nothing in the app can undo. **Only other words in the dialog/panel** change.
- **Whose word:** whether the plain words, with the token under Details, satisfy docs/09's "declare their reversibility class (ADR-006) before approval" is security posture, so it is the human's.
- **If the human prefers `compensatable` for a new local folder:** that would be an ADR-017 §15 amendment and a per-destination class, proposed for the human. I do not recommend it (open point 8).

**3. An existing destination is refused before approval and never replaced.**
- **What the design does:**
  - S3(c) refuses the picker answer before it counts as approval. No grant, no attempt.
  - The panel asks the user to choose another name.
  - The kernel's checks in `publish_prepared` and `Staging::finalize` stay. No replace path is built.
- **What allows it:** ADR-017 §15 "typed refusal, not a replace"; the human's G3 answer.
- **Text that stays true:** boundary.rs's "Why `DestinationExists` is not hoisted up here" stays true of the boundary. The shell's pre-check is an added early line, not the authority.
- **What changes:** a name already taken leaves no audit record (it never became an attempt). This is a change from today, where it is audited as `DestinationExists`, so it is named here as one. Open point 10 and item 6 Q6 take it to the human.

**4. The requester never mints the grant.**
- **What the design does:** unchanged in kind. The host mints the grant from the `ContentPin`, the picker's answer and the environment principal. JS supplies a dataset handle, style text, a scope, `filter_active` and the shown summary. It no longer supplies any typed value at all.
- **What allows it:** ADR-017 "Clarification to the acceptance condition — 2026-08-07" (F-5); ADR-024 Decision.
- **Whose word:** verifying this on the changed surface is part of the human's exposure review (posture point 9).

**5. `publish-bundle`'s typed phrase stays.**
- **What the design does:** `StdinApproval`, `PreNamedApproval`, `approval::check`, `ApprovalPrompt::render` and `boundary::confirmation_phrase` are untouched. Only the shell adds a new `ApprovalSource` implementation. approval.rs's module doc anticipates exactly this. Verbatim: "A future SKP surface adds a third implementation and touches nothing else — that is the seam". The design shows no reason the phrase cannot stay.

**6. The audit record keeps the hashes and the grant's details.**
- **What the design does:** the `IntentRecord` and `OutcomeRecord` fields are unchanged (kernel/src/permission/audit/record.rs). The approval route needs **a new value**. Reusing `shell-dialog` would make new records false: the `ApprovalRoute::ShellDialog` doc describes a phrase typed into a host-composed DOM prompt.
- **Whose word:** the new value is a second widening of `spatial-audit/1`'s `approval_route` domain. The human approves it, on the expiry terms of DECISIONS-PENDING resolved entry 6 as ADR-024 records them.

**7. The destination is shown without its prefix.**
- **What the design does:** one host display function, applied to every path the export shows. It turns `\\?\C:\…` into `C:\…` and `\\?\UNC\…` into `\\…`. The grant and the comparison use the resolved path unchanged, and the audit record keeps its own normalization.
- **The case to name:** a path that only the verbatim form can address (beyond MAX_PATH, or a component ending in a dot or a space) then displays in a form Explorer may not open.
- **What changes:** ADR-024's "the full string" (it stays the full path, without the prefix) needs an appended note. approval.rs's "deliberately **not** normalized" doc stays true of the CLI, which keeps its prompt.

**8. Open point 13 is answered from the repository only.** See item 4, point 13. The design depends on neither unknown: the pre-check refuses a taken name whatever the OS dialog does, and the button keeps the OS's own label if it cannot be relabelled.

**9. The walkthrough rows that change.** Listed in item 5. The changed surface comes before the human as an exposure review at a sitting. It is a change of the surface passed on 2026-08-17, and it takes the typed check and the dialog away, so the human's own test from the message of 2026-11-13, item 7 ("takes nothing away") is not met (AI_DEVELOPMENT.md "Red lines": the ADR-017 exposure-surface review).

**The document change this needs: a proposed appended amendment to ADR-024 (Proposed), for the human. Skeleton only, not decided.**
- **Context:** the human's G3 answer. Read 2 found that no accepted text requires a typed confirmation.
- **Decision (proposed):**
  - For a new local folder exported from the shell, the native picker's accept click is the approval.
  - The summary is shown before the click.
  - A taken name is refused before approval.
  - A new `approval_route` value.
  - The prefix-free display.
  - The TTL note and the expiry sentence are superseded (they are the human's words, so the human's call).
  - The CLI is unchanged.
  - The class stays `irreversible`, declared in plain words.
- **Consequences:**
  - The approval moves from the DOM to native chrome.
  - In the shell, both the grant's destination and the approval rest on the one picker answer. This is already true of the grant today; state it as PERMISSION-BOUNDARY.md does for the CLI.
  - A name already taken leaves no record.
  - The dev-seam limitation now also covers the approving act.
  - The exposure review is owed again.

## 3. D1 to D13

| D | Effect | Reason (place) |
|---|---|---|
| D1 ADR-006 | leaves | The export stays class 3, with audit, explicit approval and a declared class. Whether the picker click is that approval is item 6 Q1 (ADR-006 §Decision). |
| D2 docs/01 rule 6 | leaves | The design's words never call the export undoable; deleting the folder is described as such, not as an undo (docs/01 §Derived rules). |
| D3 docs/09 | needs the human's word | The text is unchanged, but "declare … before approval" is now met in the panel, in plain words. That reading is security posture (AI_DEVELOPMENT.md §B). |
| D4 ADR-017 condition | needs the human's word | The text is unchanged. The discharge covers "this UI surface only" (Exposure review 2026-08-17), and the surface changes. |
| D5 ADR-017 §15 | leaves | `irreversible` stays declared on the API, and refusal-not-replace is kept. A `compensatable` class would be an amendment (item 6 Q4). |
| D6 Progress note | leaves | It records the 2026-08-07 machinery, which the CLI still is. The new shell route is recorded in the ADR-024 note, not here. |
| D7 Clarification (F-5/F-10) | needs the human's word | The text stays, but its review must be run on the changed surface (ADR-017 Clarification). |
| D8 Exposure review | needs the human's word | Condition 1's dialog, "alongside the provenance fields", no longer exists. Whether the panel summary plus Details meets it is the human's. |
| D9 ADR-024 | changes its text | By an appended amendment (Proposed ADR, red line). Its 2026-10-20 TTL note is the human's words. |
| D10 PERMISSION-BOUNDARY.md | leaves | Superseded as home of record. The CLI's phrase reasoning stays true. "Grant and approval are different questions" still holds (open point 4). |
| D11 Code | changes its text | Shell publish.rs, commands.rs, PublishPanel.tsx and PublishDialog.tsx; kernel audit record.rs and reader.rs (one route value). Kernel `check`, `REVERSIBILITY_CLASS` and the CLI are untouched. The behaviour change is the human's (§B), and the strings fall under P6. |
| D12 Round 66 item 4 | needs the human's word | Its words keep the approval dialog "as they are". The design removes the dialog, so the G3 answer must be read as superseding that clause. |
| D13 Style cut's D1 | leaves | Not touched. It may later read this design's local-folder posture for "Save style…" (state/cut-archive/DECISIONS-PENDING-2026-10-20.md, the style cut's D1). |

## 4. Read 2's fourteen open points

1. **Yes, on the conditions of posture point 1.** It is one deliberate native act that names the destination, comes after the summary, is unreachable by page script, and starts exactly one export. The reading is the human's (docs/09; ADR-017 Status; ADR-024's "Stated limitation").
2. **A change within the passed surface that needs a new exposure review at a sitting.** It removes the typed check and the dialog, so the test in the human's message of 2026-11-13, item 7 fails (AI_DEVELOPMENT.md "Red lines").
3. **Shell only:** a new `ApprovalSource` and route, with the kernel's `check` left unchanged. approval.rs's module doc designs the trait for exactly that, and the CLI keeps its phrase.
4. **It still holds.** There are two producers and two typed errors. The grant carries the source hash and the expiry; the approval is the act. In the shell the grant's destination half was already minted from the picker answer (publish.rs `prepare_with_query`), so state that plainly, as PERMISSION-BOUNDARY.md "The v0 single-user reality" does for the CLI.
5. **Yes, a new value.** It is a second widening of `spatial-audit/1`, which the human approves on entry 6's expiry terms. `reader.rs` needs an arm for it (record.rs `ApprovalRoute` doc; ADR-024).
6. **No.** The note governs a dialog that waits, and nothing waits now. The pending-attempt store and `APPROVAL_EXPIRY_SENTENCE` go, and the grant keeps a declared lifetime. The note is the human's words, so superseding it is theirs (ADR-024 note 2026-10-20).
7. **The user-visible word stays "export"** (round 66 item 4). The kernel operation stays `publish-static-bundle` / `OperationKind::Publish`, because the manifest's operation digest carries it (ADR-017 §8). docs/09's distinction between export and publish matters when a sharing route exists. Whether to ask for a distinct capability now is the human's (security posture).
8. **Keep `irreversible`, declared per operation.** Declaring the class per destination would need an ADR-017 §15 amendment. The plain words carry what is true of a local folder (kernel/src/publish/mod.rs `REVERSIBILITY_CLASS` doc).
9. **Only in part.** Before sharing, nobody else holds the folder. But §15 addresses the declaration to the caller, and the app neither can undo the export nor knows whether the folder will be served (walkthrough G7 serves one). mod.rs's reason holds regardless, so §15 needs no change.
10. **Yes, add a shell pre-check before the act counts as approval,** and keep the kernel's two checks as the authority (§15 TOCTOU). boundary.rs's reason stays true for what reaches the boundary. A name already taken is then not audited, which is named for the human (Q6).
11. **It takes something off the approval surface,** so by the G-7 test it "takes something away" and falls to the new exposure review. The hashes stay in the intent record and in Details. Before the click the source hash may not exist yet, because the pin runs after the picker (publish.rs `prepare_with_progress`).
12. **No.** Overwrite is not built: ADR-017 §15 keeps `--replace` out of v1, and ADR-024 "What this ADR does not decide" leaves it undecided. A11 is recorded as a constraint on any future replace or share design (its gate at least as strong as today's), and scheduling that design is the human's.
13. **From the repository:**
    - Versions held:
      - `tauri-plugin-dialog` 2.7.2 (frontends/shell/src-tauri/Cargo.lock; Cargo.toml asks "2");
      - `@tauri-apps/plugin-dialog` 2.7.2 (frontends/shell/package-lock.json; package.json asks "^2");
      - `rfd` 0.16.0 (Cargo.lock).
    - No vendored source or documentation of either is in the repository. Only lib.rs's `refuse_to_start` doc quotes two of the plugin's source lines, about `blocking_show`.
    - The code uses `set_file_name`, `save_file`, `set_title`, `add_filter` and `pick_folder` (commands.rs).
    - Whether the Save button can be labelled "Export here": **cannot say from the repository.**
    - Whether the OS dialog warns on an existing name: **cannot say from the repository.** If it does, and offers "replace", its words would promise what the app then refuses. That is for the sitting.
14. **Whose words the cited brief held.**
    - **What git shows** (ref/nextcut-trace.txt):
      - `NEXT-CUT.md` was added at 8a1f3eac and deleted at bc696489, both on 2026-08-06. The copy at 8a1f3eac is a different brief: style v0 and bundle (ref/NEXT-CUT-at-8a1f3eac.md).
      - Nothing else held that name in git until `state/NEXT-CUT.md` at 252585bf (2026-09-13). That commit's message says the file was "previously gitignored, never in the repository".
      - The publish code's cites entered at 3bd479bc and 211e712d (2026-08-16).
      - state/cut-archive/CUT-STATE-sqlfilter-panels-publish.md shows `?? NEXT-CUT.md` (untracked) throughout the publish cut, and says the custodian's own piece retires it.
      - So the publish-ui brief the code cites was never in git, and no copy survives. Only fragments quoted in code comments, the cut archive, ADR-024 and walkthrough Part G remain.
    - **Whose words:** most probably **the custodian's**, carrying **an architect agent's design consult**:
      - AI_DEVELOPMENT.md "The Custodian role — remote-operation protocol (2026-08-09)" gives the custodian the job of converting the human's intent into cut briefs;
      - ADR-024's "Drafted by" names the architect design consult for `cut/publish-ui` (2026-08-16);
      - the fragments cite that brief's "Design section", "Approval design paragraph" and "phase table".
      
      An advisor's authorship ("Fable", AI_DEVELOPMENT.md) cannot be excluded from the repository. No surviving fragment is marked as the human's words. The walkthrough's Part G calls its quote "verbatim and binding", but that is the walkthrough's own label, not an attribution to the human.
    - **Do any of its words bind today?** **None by themselves.** Its rules bind only where restated by an authority:
      - F-5's rule (the human, 2026-08-07, ADR-017 Clarification), which predates the brief;
      - the human's exposure review of 2026-08-17, which binds the surface as built, not the brief.
      
      ADR-024 records the rest, and ADR-024 is Proposed and binds nothing. The design should add no new cite of NEXT-CUT.md and should re-cite to ADR-024 or the human's rulings where it touches those comments. The round-14 untracked-Authority rule is dated non-retroactive, so the existing cites are history.

## 5. Walkthrough rows that change (frontends/shell/MANUAL-WALKTHROUGH.md)

The changed surface comes before the human as an exposure review at a sitting.

**Part G:**
- **G1:** the Export section adds the summary (scope, filter, columns, plain outcome, plain class words) and a Details part.
- **G2:** the picker's accept is the approval. The row adds the title (and the label, if possible) and the name-taken case.
- **G3:** "read the approval dialog" becomes reading the Export section's summary before the click. The hashes and grant are under Details.
- **G4:** the wrong-phrase refusal goes. The row becomes: pick an existing folder, see it refused before anything is written, be asked for another name, nothing replaced.
- **G5:** the export runs straight after the picker. Phases and Cancel are in the panel. The result shows the path without the prefix, and Details.
- **G6:** new records carry the new route value, `--audit-show` words it, and the hashes and grant are in the record.
- **G8:** the filter sentence is in the panel only, and the cancel is the picker's own dismissal. No dialog Cancel.
- **G10:** the decision question is rewritten for the changed surface. Its result log stays as history.
- **G7, G9 and G11 are unchanged.**
- **The automated table** (e2e/publish.mjs): APPROVED′ changes, REFUSED′ and EXPIRED′ retire or are replaced by a name-taken step, and FILTERED′ reads the panel.

**Rows elsewhere that walk the dialog**, by their text as read; each is to be re-read against the design:
- **F7:** names "its approval dialog".
- **H6:** item (2) reads the approval dialog.
- **J4:** the console entry names `binding_publish_prepare`, and the step clicks the dialog's Cancel. The command set and its ADR-027 classification change.
- **M8:** the plain-outcome sentence is read in the dialog on the packaged artifact.
- **S3, P4, T5:** "refused before any approval prompt" becomes refused before the picker.
- **Y2, Y3, Y4:** the Row scope numbers and sentence are read in the dialog; now in the panel.
- **AC5:** the columns line is in the dialog, and the step types the phrase and clicks Publish.
- **N5, R1:** walk the export; to be re-read.

## 6. What the design leaves for the human (questions only, none answered)

1. Is the picker's accept click, after the Export section has shown what will be exported, the explicit approval of ADR-006, docs/09 and ADR-017's condition for a new local folder? Or must a one-click confirm follow the picker? (Settles open points 1 and 4; D1 to D4.)
2. Is the changed surface sat as an exposure review at the next sitting? (Open point 2; D7 and D8.)
3. Do the plain class words in the Export section, with the raw class line under Details and in the audit record, meet docs/09's "declare … before approval"? (Posture point 2; D3.)
4. Keep `irreversible` for every destination, or declare a new local folder `compensatable` by an ADR-017 §15 amendment? (Open points 8 and 9; D5.)
5. Approve a new `approval_route` value in `spatial-audit/1`, on entry 6's expiry terms? (Open point 5.)
6. Does a pick of a name already taken leave an audit record? After it, does the app reopen the picker by itself or wait for a click? (Open point 10; ADR-024's "one prompt, no retry loop".)
7. Does ADR-024's 2026-10-20 TTL note retire with the dialog, and the expiry sentence with it? (Open point 6.)
8. Hashes and grant under Details: shown before the click (the source hash only if already pinned), or only after the export and in the audit record? (Open point 11; D8 condition 1.)
9. User-visible "export" while the kernel operation stays "publish": accept as is, or ask for a distinct export capability under docs/09? (Open point 7.)
10. Does the G3 answer supersede round 66 item 4's clause keeping the approval dialog as it is? (D12.)
11. May the page gain a read-only summary command, and the export's commands be merged (`binding_publish_execute` retired)? This changes what the page may call, which is security posture by ADV-2026-11-26-21 item 4 as read 2 records it.
12. Confirm that `publish-bundle` keeps its typed phrase. (Posture point 5.)
13. Is "stronger confirmation for overwriting or sharing" recorded as a constraint on a future replace or share design, with nothing scheduled now? (Open point 12.)
14. Should any word of the untracked publish-ui brief be re-adopted, since none binds by itself? (Open point 14.)

## Files read

- **D:/wt-data/read-1206c/ref/:** ADV-2026-12-06-07.md, nextcut-trace.txt, NEXT-CUT-at-8a1f3eac.md, SIZES.txt
- **D:/wt/read-1206b (main):**
  - Read 2 (state/consults/2026-12-06-g3-the-decisions-behind-the-typed-confirmation-and-the-class-3-label-of-a-local-export-architect-read.md)
  - state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md; state/directives/2026-11-13-advisor-session-…-toolchain-consult.md (Grep)
  - docs/adr/ADR-006, ADR-017 (Status, §15, Progress note through the end), ADR-024 (whole), ADR-036 (head, §7; Grep)
  - docs/09_Security_and_Privacy.md; docs/01_Principles.md (Grep)
  - kernel/PERMISSION-BOUNDARY.md; kernel/src/permission/approval.rs, boundary.rs (head, steps 4 to 8, `confirmation_phrase`), grant.rs (`resolve_destination`, Grep); kernel/src/permission/audit/record.rs (head to `OutcomeRecord`) and audit/ (Grep); kernel/src/publish/mod.rs (constants, `preflight_pinless_parts` head; Grep)
  - frontends/shell/src-tauri/src/commands.rs (pickers, publish section); publish.rs (1 to 450, 575 to 934; Grep); lib.rs (`refuse_to_start` doc); src-tauri/Cargo.lock (Grep, two ranges); capabilities/default.json (Grep)
  - frontends/shell/src/publish/PublishDialog.tsx; PublishPanel.tsx (240 to 783; Grep); frontends/shell/package-lock.json (Grep)
  - frontends/shell/MANUAL-WALKTHROUGH.md: Part G and G10 head; rows H6, J4, AC5 and M13; Grep over row ids; CANCELLATION-FACTS.md (100 to 190)
  - governance/AI_DEVELOPMENT.md (1 to 44, 440 to 457; Grep); PRE-PUBLIC-CHECKLIST.md (272 to 281); PUBLIC-AUDIENCE-AUDIT.md (Grep); governance/ (Grep)
  - state/cut-archive/CUT-STATE-sqlfilter-panels-publish.md (4525 to 4634; Grep); DECISIONS-PENDING-2026-10-20.md (3960 to 3979; Grep); DELETIONS.md (Grep)
  - Repository-wide Grep for NEXT-CUT authorship, Fable, publish-ui and the plugin dialog
- **D:/wt/read-1206a (release/v0.2):** Grep only, on commands.rs, publish.rs and PublishDialog.tsx

No call was refused.
