# G3, the export of a new local folder: the reviewer's form gate, attempt 1 (FAIL: C1 and C2, E1 to E4, D1 to D7, words before code)

*Filed by the custodian through a script from the final message of the reviewer (Opus), asked for the form committed at 2ead2703 under ADV-2026-12-07-06 items 6 to 10 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-06-amendment-79-of-the-recovery-offer-g3s-four-questions-and-the-marks-on-block-vi.md`). Gate-log row 1039, FAIL. Its proposed amendment goes to the advisor with the architect's form gate (gate-log row 1038) before anything is appended to the form (ADV-2026-11-27-10 item 2); by the facts script its first call was at 2026-12-07T04:01:10.830Z and its last at 2026-12-07T04:13:08.348Z, on claude-opus-5-5 alone, its calls Bash 122, Read 30, SubagentHandback 1; the 61 calls the script lists under the main checkout are the Bash tool's starting folder, not a command into it. Received before 2026-12-07T04:14:55Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (30326 bytes, sha256 7195e6c44798d98e3b94fc2466d798c1451a27cf17269c1a875c6cc77d2088f5). Nothing is changed.*

---

VERDICT: FAIL — form `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md` @ 2ead2703a5f44ad3fda07be3f0766e79260b6ab0 (read at detached a1d6124ed424b81d298ed6bef244def1d94c0c20). There are two Correctness findings and four Evidence findings. Each one can be fixed in words by a §10 amendment before any code. The amendment's words go to the advisor first (ADV-2026-11-27-10 item 2).

Gate: reviewer form gate, PLAN node `g3-export-of-a-new-local-folder`, attempt 1. I built nothing, ran no tests and changed no file in the checkout. My check scripts and their output are under D:/wt-data/g3-formgate-rv (check1.mjs, check2.mjs, check3.mjs, check3b.mjs, check7.mjs, olds.mjs, and the .out files).

---

## Check 1. The commit, rebuilt by script

`check1.mjs` takes the revised draft from its line 13 (`# G3: the export …`) to the end. It parses Edits 1 to 19 from the edits draft and applies Edits 3 to 19 as written. Each Old was found exactly once. It then diffs the result against the committed form line by line. None of the three files has CR bytes. Four differences:

1. **Added at form Header, Authority, the "Made from" bullet.** It is not in the draft, and that matches ADV-2026-12-07-06 item 7. The added bytes begin `  - **Made from** two filed drafts, under ADV-2026-12-06-41, ADV-2026-12-06-43 and ADV-2026-12-07-06 items 6 to 10: …` and end `… The read basis below is filled by the custodian's rev-parse.`
2. **Read basis filled.**
   - Draft: `… D:/wt/read-1206ae (`<custodian fills>`).`
   - Form: `… D:/wt/read-1206ae (`a9660b48d9884c97fe662e3f3dae53e744cc350f`).`
   - Declared in the Made from bullet.
3. **Edit 8 cut to its reference** (ADV-2026-12-07-06 item 8). Declared.
   - Edit 8 as written: `…the custodian copies them by script, with the one replacement ADV-2026-12-06-43 item 3 rules, byte-copied from that item: "the host's check shows that" becomes `the boundary's check shows that`. Nothing else of the fence changes.`
   - Form: `…the custodian copies them by script, with the one replacement ADV-2026-12-06-43 item 3 rules. Nothing else of the fence changes.`
4. **The draft's last two lines are dropped.**
   - The draft ends `…for the files in §7.\n\nRefusals: none\n`.
   - The form ends `…for the files in §7.\n`.
   - This is the architect's report line, not form text. The Made from bullet does not name the drop (finding D1).

There are no other differences.

## Check 2. The form's quotes of code, byte for byte

Checked by `check2.mjs` and `check3b.mjs` (node, exact substring).

| Form text | File, symbol | Result |
|---|---|---|
| S-3 `{prompt.operation} — class {prompt.class} — {prompt.reversibility}` | PublishDialog.tsx, `publish-dialog-header` div | found, once |
| S-4 `Style hash`, `Grantor`, `Source content hash` | PublishDialog.tsx, the `<dt>` elements | each found once as `<dt>…</dt>` |
| S-10 `Preparing…` | PublishPanel.tsx, `PublishControls` (button label and phase fallback) | found |
| S-15 `Preparing stopped — nothing was written.` | PublishPanel.tsx, `PublishControls` | found, once |
| S-11 clause `named \"{basename}\" at {parent_display}` | src-tauri publish.rs, `compose_outcome_summary` | found in the raw literal |
| S-11 sentence | `compose_outcome_summary`, rendered (the `\`-newline continuation collapsed, `\"` read as `"`), with the clause replaced by "named in the Save picker" | equal to the form's S-11 sentence |
| `REVERSIBILITY_CLASS = "irreversible"`, `OPERATION_CLASS = 3`, `OPERATION = "publish-static-bundle"` | kernel/src/publish/mod.rs, consts | match |
| `"csp": null` | tauri.conf.json | found |
| `dialog:default` | capabilities/default.json | found |
| `set_file_name(&default_name).save_file` | commands.rs, `binding_publish_prepare` | not found as one string: the call is chained across two lines. The form does not mark it verbatim, so it is a paraphrase and not a defect. |

None of the texts marked verbatim differs from its source.

## Check 3. The strings against ADV-2026-12-06-43 items 1 to 4 (`check3.mjs`)

- S-1, S-2, S-3, S-4, S-6, S-7, S-9, S-10, S-12, S-13 and S-15 are byte-identical lines to the revised draft ("stand as proposed").
- S-8: the form equals the draft with "Nothing was written." replaced by "No folder was written.". True.
- S-11: today's sentence with only the destination clause replaced (check 2). True.
- S-17: equal to the item 1 fence line of ADV-2026-12-06-43. True.
- S-5, S-14 and S-16 are gone from the list. True.
- ADV-2026-12-06-41's fence holds "the host's check shows that" exactly once, so item 3's replacement is unambiguous.

## Check 4. §4, row by row

None of the new test names exists today. I grepped for `PinlessFacts`, `ShellPicker`, `binding_publish_summary`, `binding_publish_export` and `EXPORT_GRANT_LIFETIME`, with no hits. Every named file exists.

**Rows that hold.** Each can be broken by one change, and the test would fail under it:
- K1, K2, K4, K5;
- R2, R3, R4, R5, R6, R8, R9, R10;
- C1, C2;
- P1, P2, P3, P4, P6;
- E-TAKEN′.

R3, for example: with the pre-check deleted, `boundary::execute` writes the intent, then `publish_prepared` refuses `DestinationExists` and `finish` writes the outcome, so the line-count assertion fails.

**Rows that do not hold as written:**
- **K3.** The mutation text does not compile. `PublishError::DestinationExists` has a `path` field and is not in scope by its bare name. A compile failure is not a failure by name (E4).
- **R1.** Under H-a, the summary takes only the four inputs and may not touch `grants`. So "call `grants.add` in the summary" needs a new parameter and a changed caller, which is not one anchored change (E4).
- **R7.** Not buildable as named (E2).
  - The picker and its cancel arm live in the Tauri command. The doc of `binding_publish_prepare` in commands.rs says that command needs a live Tauri app to reach.
  - H-c starts the shared inner function after step 1, so no publish.rs test reaches the cancel arm.
  - "Falls back to the last destination" needs new state kept across calls, which is not one anchored change.
- **P5.** Its mutation, "re-render `<PublishDialog>`", needs the deleted file restored, which is not one change (E4).
- **E-APPROVED′.** Its mutation builds `ShellApproval`, which H-f deletes, so it is not one change (E4).
- **E-CHANGED′.** As written it cannot reach the host (E3).
  - The page keeps `checkStagedScope` (§2, what changes).
  - `ScopeChange` in `workspace/scope.ts` includes `"filter"`.
  - So a filter changed between the summary and the export is refused on the page side by `scopeChangedOutcome` before the host is called. The predicted pair is never written, and the mutation (skip the digest comparison) leaves the outcome unchanged.
- **E-FILTERED′.** "Its earlier mutation is re-run" does not name the mutation (Documentation nit).

## Check 5. §2 against the code

**Kernel:**
- `preflight_pinless` returns `Result<(), PublishError>`. Its product caller is `prepare_with_progress` in the shell's publish.rs. Its test callers are in `kernel/tests/publish.rs` (22 hits), `publish_identity_tier.rs` (7) and `skp_projection.rs` (7).
- `PreflightPinless` is private. `preflight_pinless_parts` reads no `req.destination`: the only `req.destination` reads are in `publish_prepared` and later.
- `ApprovalRoute` has three variants and `as_str` exists in record.rs. The outcome key set is 16 keys, pinned by `both_shapes_declare_a_fixed_key_set_in_a_fixed_order`.
- In reader.rs, `plain_route` has a catch-all arm, and `plain_reason`'s `"ApprovalRefused"` arm is used by `render_pair`'s refused branch.
- In boundary.rs:
  - `execute` sets `ctx.approval_route` before `respond`.
  - `approval::check` compares `given.answer().trim()` with `prompt.confirmation_phrase`.
  - `error_kind` gives `"ApprovalRefused"` and `outcome_of` gives `Refused`.
  - `confirmation_phrase` is the final component, and `resolve_destination` refuses a path with none.
- `AuditLog::path()` and `display_path()` exist. `display_path` calls `normalize_destination`, which turns `\\?\` into a plain path.
- `MAX_GRANT_LIFETIME` is 20 min and `PENDING_ATTEMPT_TTL` is 600 s.

**Shell:**
- Every symbol H-f names exists in the shell's publish.rs.
- `binding_publish_prepare`, `binding_publish_execute`, `binding_publish_cancel` and the `#[cfg(debug_assertions)]` `binding_publish_prepare_e2e_destination` exist in commands.rs. All are registered in lib.rs `generate_handler!`, the last behind `#[cfg(debug_assertions)]`. `PendingAttempts` is registered by `app.manage` in lib.rs.
- `capabilities/default.json` is the only capability file. build.rs is `tauri_build::build()` alone.

**Page:**
- PublishPanel.tsx holds: the `dialog` variant, `nextStateFromDialogSettled`, `handleDialogSettled`, `attemptIdRef`, `runExecute`, the `publishExecute` hook, `executeInStagedScope` with `checkStagedScope`, `PublishControls`, `CURRENT_VIEW_DISABLED_REASON`, `EXPORT_SELECTION_SENTENCE` and "Exported.".
- client.ts holds `publishPrepare`, `publishExecute`, `publishPrepareWithDestination` and `publishCancel`, each with `recordNamed`.
- types.ts holds `PublishPromptData` and the `prompt` variant.
- styles.css holds the `.publish-dialog*` rules. surfaceRegistry.ts holds the four class B publish rows.
- `RefusalBlock` is in `admission/RefusalBlock.tsx`. `formatPublishRefusal.ts` exists.

**Gaps:**
- The client.ts removal list names only `publishExecute`. `publishPrepare` and `publishPrepareWithDestination` also lose their commands (D5).
- The registry's `effect` text is shown to the operator: `ConsolePanel.tsx` renders `vm.effect` in `console-entry-prose`. The three new rows' effect texts are user-visible strings that are not in the S-list (D4).

## Check 6. §5 predictions and invalidators

- Every prediction and falsifier can be checked by a gate from the commits, the suites or a reading of the code. None is chosen after a result.
- Invalidators 1 and 2 are design conditions, decidable before an outcome.
- Invalidator 3 ("the Windows picker returns without the human's accept in any observed case") names no instrument or row. Only the operator can observe it, at the sitting (D-2), which may come after the merge. Item 9 allows the merge before the sitting. The form does not say what "stop the piece" means then (D7).

## Check 7. §7 line counts (wc -l at a1d6124e; no drift from a9660b48, per the custodian's diff)

All eleven files match the form:

| File | Lines |
|---|---|
| publish.rs | 3769 |
| commands.rs | 874 |
| lib.rs | 610 |
| PublishDialog.tsx | 333 |
| PublishDialog.test.ts | 236 |
| PublishPanel.tsx | 782 |
| PublishPanel.test.ts | 512 |
| client.ts | 201 |
| client.test.ts | 211 |
| types.ts | 134 |
| e2e/publish.mjs | 677 |

**The removal ceiling is below the form's own plan** (`check7.mjs`). The whole items §2 removes add up to 947 lines, doc comments included:
- in the shell's publish.rs: `PENDING_ATTEMPT_TTL` 8, `ShellApproval` and its two impls 20, `PendingAttempt` 23, `PendingAttempts` and its impl 38, `mint_attempt_id` 10, `PublishPromptData` 46, `prepare` 50, `execute` 26;
- in commands.rs: `binding_publish_prepare` 154, `binding_publish_execute` 57, `binding_publish_prepare_e2e_destination` 112;
- `PublishDialog.tsx`, whole, 333;
- the `.publish-dialog*` rules in styles.css, 70.

That is before the panel, client, types, registry, hook and lib.rs removals and the rewritten prepare and execute bodies. §7's "product lines removed: 350 to 700" is therefore a certain class-8 overrun (E1).

## Check 8. The suites §9 names (nothing run)

- `frontends/shell/package.json` has `test` (vitest run, with `pretest` running the build), `e2e:publish`, `e2e:colour`, `e2e:console`, `e2e:export-view`, `e2e:selection` and `e2e:command-bar`.
- surfaceCompleteness is `src/console/surfaceCompleteness.test.ts`, run under vitest.
- The cargo suites have no package.json script. §9 names no cargo command or crate (Documentation nit).

## Check 9. Posture (ADV-2026-11-29-06 item 2)

Posture (a): docs/09 changes nothing.
- The class is still declared before approval: S-1 in plain words, S-3 under Details, pinned by P2.
- Class-3 approval is still required: the picker accept, under the human's item 1.
- On "export and publish are distinct capabilities": the word "export" does not make that sentence untrue.
  - The capability model keeps one `OperationKind::Publish`, and no export capability is created (the human's item 8).
  - The app's word is not new with this piece: the button label `Export interactive map…` and "Exported." are in PublishPanel.tsx today.
- Under the form, this answer goes to the human.

Posture (b): ADR-019 and ADR-020 change nothing.
- No SKP command, admission ticket, data-plane listener, origin or CSP changes.
- ADR-020's Consequences bullet naming `commands::binding_publish_prepare_e2e_destination` as "the dormant-but-present shape" will name a removed command. That is a docs-lane lead, not a posture change (D3).

Posture (c): what the page may call and the app's commands change.
- Three commands go and two come in, and the debug seam is renamed and widened.
- The files under capabilities/ change nothing: `default.json` is the only file, and `dialog:default` stays.
- No page script imports `@tauri-apps/plugin-dialog`. It is only a package.json dependency.

The eight posture points, read from the form's text. Each changes the security posture as stated, and nothing else in the form changes it:
1. **Changes.** The picker accept replaces the typed phrase.
2. **Changes.** The destination and the approval rest on one picker answer. As worded, the point overclaims what the approval's check alone proves (C1).
3. **Changes.** A taken name is refused before approval with no record. Today it is refused after approval, as an audited `DestinationExists`.
4. **Changes.** A new digest refusal goes through the boundary and leaves the refused pair with route `"shell-picker"`.
5. **Changes.** One `approval_route` value is added. `grant_lifetime_s` carries 60 in place of 600, which is not a new domain.
6. **Changes.** The command set changes.
7. **Changes in shape.** The debug seam now stands in for the click. Today the page already supplies the phrase in a debug build (§0 disclosure 3).
8. **Changes.** 600 s becomes 60 s.

Checked against the form's plan, the clauses of the ADR-024 note hold. One exception: "the boundary's check shows that the destination executed is the destination picked" holds only if the grant's exact scope is minted from the picked destination. H-b step 5 does not say that (C1, item B).

---

## Findings

**C1 — Correctness.** A claim of a guarantee that the code does not support. Must be fixed before code; words only.
- Posture point 2 says "The approval's check proves that the destination executed is the destination picked". H-b says "*What the check now proves:* the destination executed is the one picked".
- `approval::check` compares only the final component. approval.rs's module doc ("What must be typed") says a basename does not tell `A/parcels` from `B/parcels`, and that this is the grant's job.
- The full path is proven only by the grant's `DestinationScope::Exact` (`GrantSet::find` in grant.rs). H-b step 5 does not say from which destination the grant is minted.
- R6 can show `ApprovalRefused` only if the test holds a grant for the other destination and that destination has a different final component. Otherwise step 4 refuses first with `NoGrant` or `GrantScopeMismatch`, or the approval holds.
- This is the architect's wording, not the human's. Fix: amendment items A, B, C and D.

**C2 — Correctness.** Must be fixed before code. The form's words are the fix, and the handling goes to the advisor.
- `approval::check` trims the answer but not `confirmation_phrase`. A picked name whose final component begins or ends with ASCII whitespace therefore never matches, even with equal digests.
- H-b maps "any other boundary result … as today". That shows the kernel's `ApprovalRefused` Display ("the confirmation did not name the destination. Expected exactly …", error.rs). The CLI reader would then print S-17's "no longer matched what was shown", which is untrue for this case.
- Whether the Windows Save picker returns such a name I cannot say from the code. If it does, ordinary use reaches this.
- The same defect exists today on the typed path. Fix: amendment item E.

**E1 — Evidence.** Must be fixed before code. §7 "product lines removed: 350 to 700" is below the 947-line floor of the items §2 removes whole (check 7). This is a predictable class-8 overrun. Fix: amendment item F. The ceiling number is a proposal for the advisor.

**E2 — Evidence.** Must be fixed before code. R7 cannot be built as named, and its mutation is not one anchored change (check 4). Fix: amendment item G. It changes the inner function's signature, so it goes to the advisor.

**E3 — Evidence.** Must be fixed before code. E-CHANGED′ as written is refused on the page side, by `checkStagedScope`'s `"filter"`, before the host's digest check runs. Its prediction (two audit lines) and its mutation cannot be observed. The form also does not say when the page stages the scope or refreshes the summary. Fix: amendment item H. It changes something the page does not watch (the style), and passes the kept digest through the hook.

**E4 — Evidence.** Must be fixed before code; words only. Four mutations cannot be made by one anchored change, or do not compile: K3, R1, P5 and E-APPROVED′ (check 4). Fix: amendment items I, J, K and L.

**D1 — Documentation.** Must be fixed before the merge. The Made from bullet does not name the dropped draft lines (an empty line and `Refusals: none`). Fix: amendment item N.

**D2 — Documentation.** Must be fixed before the merge. §4 lists KNOWN-LIMITATIONS "items 5, 8, 42, 58 and 66". By script, item 58 does not name the approval dialog and item 59 does (in its source comment, at `compose_published_columns`). Items 5, 8, 42 and 66 do. Fix: amendment item M.

**D3 — Documentation.** Must be fixed before the merge. The docs-lane leads leave out two documents that the piece makes stale:
- ADR-020's Consequences bullet on `commands::binding_publish_prepare_e2e_destination`;
- docs/README.md's ADR-024 index line ("DOM approval").

Fix: amendment item O.

**D4 — Documentation.** Must be fixed before code, or §8 item 9 trips. The form's strings list leaves out two kinds of user-visible text:
- the three new class B `effect` texts, which the Console renders;
- the page's `scopeChangedOutcome` words, which `checkStagedScope` keeps. They say "after it was prepared … Prepare it again", but no Prepare step exists after this piece.

The words go to the advisor (ADV-2026-12-06-41 item 12). Fix: amendment item P.

**D5 — Documentation.** Must be fixed before the merge. client.ts's removals leave out `publishPrepare` and `publishPrepareWithDestination`. Fix: amendment item Q.

**D6 — Documentation nit.** S-9's "Cancelling" is today's text (PublishPanel.tsx and PublishDialog.tsx, the cancel button). It is reused without the byte-copy mark the strings intro promises. Fix: amendment item R.

**D7 — Documentation.** Must be fixed before the merge. Invalidator 3 names no row, and does not say what stopping means if it is observed after the merge. Fix: amendment item S.

**Suggestions** (not blocking; for the advisor):
- Say that the summary command's work runs under `spawn_blocking`, as prepare does today (docs/01 principle 7).
- Say that the export's cancel key is made by the host, as `prepare_cancel_key` is today, not passed by the page.
- Say that one token covers both step 4 and step 6, so S-9's "Cancel export" reaches the boundary phase.
- Say when the page recomputes the summary (scope, filter, style, view), so that a pan between the summary and the click does not routinely end in S-8 or the page's refusal.

**Rulings needed (to the advisor; I do not choose):**
- C2's handling: which words, and whether gap D-6 is declared.
- E2's signature change.
- E1's ceiling number.
- D4's string words.
- Whether posture point 2's new words are taken.

The ADR-024 note's words are the advisor's. With item B they hold against the form as written, and the note needs no change.

### Proposed §10 amendment (whole text; each Old was checked by `olds.mjs` to stand exactly once)

```text
### Amendment 1 (form gate, before any code; no outcome has been seen)

Touches §2 H-b, §4, §5, §7, §9 posture point 2, the Header's Made from bullet and the strings list. Invalidates nothing.

A. §9, posture point 2.
Old: "    2. The approval's check proves that the destination executed is the destination picked. The destination and the approval rest on the one picker answer."
New: "    2. The boundary's checks prove that the destination executed is the destination picked: the grant, minted by the host for the resolved destination the picker returned, covers exactly that path, and the approval's answer is that path's final component (`approval::check` compares the final component only). The destination and the approval rest on the one picker answer."

B. §2 H-b, step 5.
Old: "  5. Mint the grant on the host side, with `EXPORT_GRANT_LIFETIME` (§7). Only the host mints it (F-5)."
New: "  5. Mint the grant on the host side, with `EXPORT_GRANT_LIFETIME` (§7), for the source's pin and `DestinationScope::exact` of the destination the picker returned (step 2). Only the host mints it (F-5)."

C. §2 H-b.
Old: "- *What the check now proves:* the destination executed is the one picked, and the export matches the digest that the page returned. It no longer proves that a person typed anything."
New: "- *What the checks now prove:* the destination executed is the one picked (the grant's exact scope, with the approval's final-component match), and the export matches the digest that the page returned. They no longer prove that a person typed anything."

D. §4, row R6.
Old: "(the boundary is given a destination other than the picked one, and refuses with `ApprovalRefused`)"
New: "(the boundary is given a destination other than the picked one, with a different final component and a grant for that other destination, and refuses with `ApprovalRefused`)"

E. §2 H-b, step 6 (for the advisor's ruling).
Old: "     - Any other boundary result is mapped as today."
New: "     - Any other boundary result is mapped as today.\n     - **Digests equal, refused all the same:** a picked name whose final component begins or ends with ASCII whitespace never matches, because `approval::check` trims the answer and not the phrase. The host never shows the kernel's `ApprovalRefused` text for a `\"shell-picker\"` approval; this case is declared as gap D-6, and its words are a placeholder the advisor rules."

F. §7, Budget (ceiling for the advisor's ruling).
Old: "  - product lines removed: 350 to 700;"
New: "  - product lines removed: 950 to 1600 (from 947, the whole items §2 removes, counted by script at a1d6124e);"

G. §4, row R7 (for the advisor's ruling; the shared inner function takes the picker's answer).
Old: "| R7 | same · `a_dismissed_picker_after_a_success_exports_nothing` | does not compile | the picker-cancel arm falls back to the last destination |"
New: "| R7 | same · `a_dismissed_picker_exports_nothing` (the shared inner function takes the picker's answer as `Option<PathBuf>`; `None` returns `PickerCancelled` with no grant, no audit line and no file) | does not compile | the `None` arm continues with `PathBuf::from(&default_name)` |"

H. §4, row E-CHANGED′.
Old: "| E-CHANGED′ (new; the summary is taken, then the filter is changed, then the export is called with the old digest) | same | the step is absent | skip the digest comparison (the destination appears) |"
New: "| E-CHANGED′ (new; the summary is taken and its digest kept, then the style is changed — a change `checkStagedScope` does not watch — then `publishExportWithDestination` is called with the kept digest) | same | the step is absent | skip the digest comparison (the destination appears) |"

I. §4, row R1, mutation.
Old: "| call `grants.add` in the summary |"
New: "| the summary creates its host-made destination (`std::fs::create_dir_all`); the grant clause is structural: the summary's inner function takes no `GrantSet` |"

J. §4, row P5, mutation.
Old: "| re-render `<PublishDialog>` in the panel |"
New: "| render an `<input className=\"publish-dialog-phrase\">` in `PublishControls` |"

K. §4, row E-APPROVED′, mutation.
Old: "| the seam builds the old `ShellApproval` |"
New: "| `ShellPickerApproval::route` returns `ShellDialog` |"

L. §4, row K3, mutation.
Old: "add `if req.destination.exists() { return Err(DestinationExists) }` in `preflight_pinless_parts`"
New: "add `if req.destination.exists() { return Err(PublishError::DestinationExists { path: req.destination.display().to_string() }); }` in `preflight_pinless_parts`"

M. §4, KNOWN-LIMITATIONS.
Old: "items 5, 8, 42, 58 and 66 name the approval dialog"
New: "items 5, 8, 42, 59 and 66 name the approval dialog"

N. Header, Made from (added): the draft's last two lines, an empty line and `Refusals: none`, the architect's report line, also fall as not the form.

O. §4, documents.
Old: "  - `docs/02_Architecture.md` and `docs/adr/ADR-026-…`: a lead for the docs lane after the piece merges (ADV-2026-12-06-41 item 10). An ADR is only ever appended to."
New: "  - `docs/02_Architecture.md`, `docs/adr/ADR-026-…`, ADR-020's Consequences bullet on `commands::binding_publish_prepare_e2e_destination`, and `docs/README.md`'s ADR-024 index line: a lead for the docs lane after the piece merges (ADV-2026-12-06-41 item 10). An ADR is only ever appended to."

P. Strings (added; words for the advisor): S-18, S-19 and S-20, the Console's `effect` texts for the class B rows `binding_publish_summary`, `binding_publish_export` and `binding_publish_export_e2e_destination`; S-21, the page's scope-changed refusal (`scopeChangedOutcome` in `PublishPanel.tsx`), whose words today name a Prepare step that no longer exists.

Q. §2, page, what goes.
Old: "- In `client.ts`: `publishExecute`."
New: "- In `client.ts`: `publishPrepare`, `publishExecute` and `publishPrepareWithDestination`."

R. Strings, S-9.
Old: "- **S-9** (executing phase and its cancel, moved to export wording): Exporting… · Cancel export · Cancelling"
New: "- **S-9** (executing phase and its cancel, moved to export wording): Exporting… · Cancel export · Cancelling (the last kept unchanged; verbatim, `frontends/shell/src/publish/PublishPanel.tsx`, `PublishControls`: `Cancelling`)"

S. §5, invalidator 3 (added): it is observed at walkthrough rows G1 to G6 and G12 at the sitting; if it is observed after the merge, the piece stays in no release and the human is told.
```

---

## Files read

All under D:/wt/read-1207a.

**Read whole:**
- governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md
- state/drafts/2026-12-07-g3-the-export-of-a-new-local-folder-form-edits-to-adv-2026-12-06-43-architect.md
- state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-41-g3-the-fourteen-open-points-of-the-export-flows-form-draft-and-adr-024s-appended-note.md
- state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-43-g3s-three-open-points-and-three-strings-ruled-the-shell-halfs-invalidator-4-confirmed-and-pr-370s-comment-line-taken.md
- state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-06-amendment-79-of-the-recovery-offer-g3s-four-questions-and-the-marks-on-block-vi.md
- state/consults/2026-12-06-advisor-draft-adv-2026-12-06-11-for-the-humans-approval-on-g3-the-export-of-a-new-local-folder-not-the-humans-words.md

**Read by script, whole:** state/drafts/2026-12-06-g3-the-export-of-a-new-local-folder-full-form-architect-draft-revised-to-adv-2026-12-06-41.md (lines 1 to 40 and the tail also by eye).

**Code, read in part:**
- frontends/shell/src-tauri/src/publish.rs: the module doc to `execute_with_progress`, and the test-module index.
- frontends/shell/src-tauri/src/commands.rs: the publish commands and the e2e seam.
- frontends/shell/src-tauri/src/lib.rs: `generate_handler!` and the managed state.
- kernel/src/permission/boundary.rs: the module doc to `confirmation_phrase`.
- kernel/src/permission/approval.rs: the module doc to the first test.
- kernel/src/permission/audit/record.rs: `ApprovalRoute` and the key-set tests.
- kernel/src/permission/audit/reader.rs: `plain_route`, `plain_reason`, `render_pair` and the fixture.
- kernel/src/permission/audit/log.rs: `open_for`, `display_path` and `path`.
- kernel/src/permission/audit/normalize.rs: `normalize_destination` and `normalize_with`, the prefix step.
- kernel/src/permission/grant.rs: `OperationKind`, `DestinationScope`, `resolve_destination`, `MAX_GRANT_LIFETIME`, `remove_matching` and `find`.
- kernel/src/permission/error.rs: `ApprovalRefused` and its Display.
- kernel/src/publish/mod.rs: the consts, `PublishPreflight`, `PreflightPinless`, `preflight_pinless`, `preflight_pinless_parts`, `preflight` and the head of `publish_prepared`.
- frontends/shell/src/publish/PublishPanel.tsx: the opening section, `runPrepare`, `runPrepareWithDestination`, `executeInStagedScope`, `runExecute`, and grep hits.
- frontends/shell/src/console/surfaceRegistry.ts: the publish rows.
- frontends/shell/e2e/publish.mjs: the header and grep hits.
- docs/09_Security_and_Privacy.md: grep hits and the CSP paragraph.
- docs/adr/ADR-020-data-plane-origin-admission-for-an-embedded-consumer.md: the seam bullet.
- KNOWN-LIMITATIONS.md: items 58 and 59 by script.

**Grep hits only:**
- PublishDialog.tsx, client.ts, client.test.ts, types.ts, styles.css, e2e-test-surface.ts, recorder.ts;
- ConsolePanel.tsx, consoleViewModel.ts, workspace/scope.ts, admission/RefusalBlock.tsx;
- capabilities/default.json (whole), build.rs (whole), tauri.conf.json, Cargo.toml, package.json scripts;
- kernel/tests (counts), kernel/src/bin/publish-bundle.rs, ADR-024's Status line and appended-note headings;
- docs/README.md, QUICKSTART.md, kernel/PERMISSION-BOUNDARY.md, MANUAL-WALKTHROUGH.md (rows by script).

REPORT PATH: state/consults/gates/2026-12-07-g3-export-of-a-new-local-folder-form-gate-reviewer.md

No call was refused.
