# Preregistration: text-id-opens-for-the-session-by-row-position (full form)

*Committed by the custodian on 2026-11-23 from the architect's draft (`state/consults/2026-11-23-text-id-opens-for-the-session-by-row-position-architect-form-draft.md`; the hand-back 36191 bytes, sha256 785a85bd353262b7a77ea20db06c5d7943d95fca354282d759b3f3116393c85f): its text from the title to the line before its end mark, byte for byte, with this note put after the title. The note after the end mark stays in the consult. Read the last amendment first.*

**Status.** This form is drafted, and its gates run, on an unapproved draft: the architect's draft of ADR-016 Amendment 3 (`state/consults/2026-11-23-text-id-opens-for-the-session-by-row-position-adr-016-amendment-architect-draft.md`, 22052 bytes, sha256 598373a26126c28a0e27dfb354f880570c09ade77ff05fc24184023386e63a22, the sha256 as the custodian's brief gives it). The human has not approved that draft. The build is not dispatched before the human approves it (ADV-2026-11-23-33 item 5). If the approved text differs from the draft, this form takes an amendment, and the gate reads what changed.

- **Proposed path:** `governance/forms/frontends/TEXT-ID-OPENS-FOR-THE-SESSION-BY-ROW-POSITION-PREREGISTRATION.md`
- **Node:** `text-id-opens-for-the-session-by-row-position` (`governance/PLAN.yaml:5038-5054` @ a2d58940).
- **Authority:**
  - the human's message of 2026-11-23 (`state/directives/2026-11-23-the-humans-message-text-id-files-open-for-the-session-by-row-position-ahead-of-the-recovery-offer-and-a-bbox-consult.md`), items 1 to 3 and 5. Its requirements are at `:10` and are referenced here, not reproduced.
  - ADV-2026-11-23-33 (`state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-33-the-text-id-piece-placed-second-the-adr-016-draft-filed-as-a-draft-the-recovery-offer-build-held-on-bases.md`), items 2, 4, 5, 6 and 9.
  - The class rule: ADV-2026-11-16-06 item 2 (a).
  - ADV-2026-11-23-15 items 4 and 5.
  - ADV-2026-11-23-26 items 1 to 3.
- **Reuse index:** output byte for byte, from tools/reuse.mjs in the read-only reuse clone at 89bbac37, run by the custodian on 2026-11-23:
  `No prior art recorded for "open a file for the session by row position when its text id column cannot serve". Research it before planning an implementation.`
  This is a miss. Nothing is reused, and the mechanism below is drafted from this repository's code alone.
- **Evidence, not Authority:**
  - the tester's probe (`state/consults/2026-11-23-text-id-opens-for-the-session-by-row-position-probe-tester-report.md`, run at f0718827, kernel only, asserting nothing);
  - the architect's ADR draft named above.
- **Drafted by:** the architect, reading only at a2d58940d283be8eb050730216f0e90b6084a0fd. Every `path:line` in this form is at that commit unless it names another.
- **Gates:** architect and reviewer. Two gates, a full form.

## §0 Disclosure: the draft read against the code

The draft's readings hold against the code:
- File A is refused at `engine/src/identity.rs:333-344`, with an empty candidate list (`:304`).
- File B is refused and lists `parcel_key` (`identity.rs:299-315`).
- File C takes the early return to the session tier (`engine/src/dataset.rs:2008-2010`).
- The identity-alias rule is Mapped-only (`engine/src/predicate.rs:1132-1144`). So on a session-tier open of a file that has its own `id`, a predicate naming `id` would be admitted and would filter the file's column (`engine/src/stream.rs:1438-1440`, `:1475-1478`).
- The reserved name is refused (`engine/src/attributes.rs:468`).
- A session-tier open saves `"identity": null` (`kernel/src/dataset_ref.rs:216-233`, `:282-298`, `:383-388`).
- Publish refuses the tier (`kernel/src/publish/mod.rs:513-520`).
- A reopen refusal opens no form (`frontends/shell/src/admission/AdmissionPanel.tsx:276-277`).
- Item 3's stale cites are real (`KNOWN-LIMITATIONS.md:68`).

Where this form adds to the draft or departs from it, each finding first:
- **F1 (operator-visible).** The refusal Display beside which the new button appears (`engine/src/error.rs:359-364`) ends: "Synthesizing a row ordinal instead is the hazard ADR-010 rule 2 exists to prevent". Shown beside a button that opens by row position, that sentence contradicts the offer. This goes to the advisor as OPEN-A2.
- **F2 (a further cost of the narrow reading).** The shell cannot tell a text-type refusal from the other refusals of `id` without parsing the prose detail. The refusal's fields are `column`, `detail` and `candidate_columns` (`kernel/src/skp.rs:2223-2237`). Under the broad reading, the shell's offer condition is exactly the engine's acceptance set:
  - refusal `engine.identity_unusable`;
  - field `column` equal to `id`;
  - no declaration in the attempt.
  For a native `id`, "no such column" is unreachable (`dataset.rs:1998-2010`), and so is "not addressable" (comment at `dataset.rs:2013-2018`). Under the narrow reading the shell either needs a new refusal field (a wire change) or offers a button the engine then refuses.
- **F3.** The choice cannot travel inside the wire `IdentityDeclaration`, because that type is also what a project records (`kernel/src/dataset_ref.rs:36`, `:216-233`). It is therefore a new member on `OpenDatasetRequest`.
- **F4.** S-4 cannot be told apart by `source_column` alone: a mapped identity may be declared from a file column literally named `file_row_number`. So `FilterError::IdentityAliasAmbiguous` (`predicate.rs:285`, Display `:352-357`) gains a field that names the tier.
- **F5.** Decision 1 requires a carried-choice line, and the draft words none. This form adds S-5 as a draft for the advisor.
- **F6.** The engine messages for Decision 2's three by-name refusals are unworded in the draft. This form adds S-6a to S-6c as drafts for the advisor.
- **F7.** Under Amendment 2, declaring from a row-position open must not carry the choice into the new attempt, or the engine refuses the combination. Test S-T6 below covers it.

## §1 Claims and class

- **Claim:** under the draft's Decisions 1 to 6, a file whose own `id` column cannot serve opens on the session tier only when the user chooses it, and the summary says so. Nothing of the choice reaches a project file, a session history or a publish.
- **Class: full.** This is ADV-2026-11-23-33 item 5. Of ADV-2026-11-16-06 item 2 (a), the piece meets:
  - anything on the wire;
  - an ADR;
  - what the user is told about the state of their data (a refusal, and a new choice beside it);
  - a piece that crosses a seam between modules (engine, kernel, protocol and shell);
  - a piece over 260 changed lines.
  It also touches persistence, by proving that nothing new is written.
- **No performance claim is made** (docs/08). The broad reading re-runs the uniqueness scan for an `id` refused for its values. Its cost is stated, not measured.

## §2 The mechanism (drafted for OPEN-H1 broad, OPEN-H2 C2, OPEN-H3 Decision 5)

**Engine**
1. `engine/src/dataset.rs`:
   - A new `pub fn Dataset::open_cancellable_setting_aside_file_id(path, assertion, declared_identity, cancel, connections)`. Its only product caller is item 5 below. It calls `open_inner` with `set_aside_file_id: true`. The existing `open_cancellable` (`:296-310`) passes `false`, and its signature does not change.
   - `admit_identity` (`:1961-2106`) gains `set_aside_file_id: bool`. When it is true, the function:
     - (a) refuses by name if `declared` is `Some`, before any lookup or scan (S-6b);
     - (b) refuses by name if the file has no `id` column (S-6c);
     - (c) otherwise runs the existing native path unchanged: the type check, then for an admitted type the whole-column scan, cancellable;
     - (d) if (c) returns `EngineError::IdentityUnusable`, returns `DatasetIdentity::new_session_ordinal(candidate_identity_columns(schema))`, marked as set aside;
     - (e) if (c) admits the column, refuses by name (S-6a). Nothing opens.
   - Any other error from (c) passes through unchanged: `Cancelled` (`:2071-2073`), and `Query`.
   - The partitioned refusal still comes first (`:327-329`).
   - The doc of `identity_verification_scans` (`:78-86`) names N-3's test among its callers, as the instrument exemption requires.
2. `engine/src/identity.rs`:
   - `DatasetIdentity` (`:186-279`) records the set-aside, private, and gains `pub fn set_aside_column(&self) -> Option<&'static str>`, which returns `Some("id")` only on such an open.
   - Its product callers are the describe at item 6 and `predicate.rs` at item 4.
   - The session statement (`:150-154`) does not change (Decision 3).
3. `engine/src/error.rs`:
   - A new `EngineError::IdentitySetAsideRefused { detail }`, with an engine-fact Display (S-6a to S-6c).
   - Under OPEN-A2's recommendation, the last sentence of the `IdentityUnusable` Display (`:359-364`) is removed.
   - Regions: the new variant beside `:182-189`, and `:359-364`. These are disjoint from the partitioned refusal's `:182-188` and `:386-391` (its form's Scope).
4. `engine/src/predicate.rs`:
   - `identity_alias_ambiguity` (`:1132-1144`) gains an arm: a session-ordinal identity whose `set_aside_column()` is `Some` returns `("id", "file_row_number")`, with a tier flag.
   - `FilterError::IdentityAliasAmbiguous` gains `by_row_position: bool`, set at `:1184-1187`. The Display at `:352-357` takes S-4 when the flag is true.
   - The wire code `skp.filter_identity_alias_ambiguous` is unchanged.

**Kernel**
5. `kernel/src/lib.rs`: a new `Catalog::open_cancellable_setting_aside_file_id`, beside `:219-236`, with the same shape as `open_cancellable`. Its product caller is item 6.
6. `kernel/src/skp.rs`:
   - `open_under` (`:1139`) branches at `:1205-1207` on `req.set_aside_file_id`.
   - `error_of` (`:2138`, no wildcard) gains the arm `engine.identity_set_aside_refused`, field `detail`.
   - The describe `IdentityInfo` build (`:2034-2052`) sets `set_aside_column`.
   - `filter_error_of` (`:2340-2350`) and its test constructor (`:2879-2884`) take the new field.
7. `kernel/src/project/mod.rs` (C2):
   - `open_project` (`:701-707`) gains `set_aside_file_id: bool` and passes it into the request literal at `:819-825`.
   - `open_project_command` (`:894-915`) reads it from the request.
   - What is recorded does not change (`dataset_ref.rs` is untouched).

**Wire (SKP)**
8. `protocol/skp/src/v0/commands.rs`:
   - `OpenDatasetRequest` (`:19-40`) gains `set_aside_file_id: bool`. It is required and has no serde default, so the member is always present.
   - `IdentityInfo` (`:190-222`) gains `set_aside_column: Option<String>`, present and null except on such an open.
   - `OpenProjectRequest` (`:784-794`) gains `set_aside_file_id: bool` (C2).
   - `protocol/skp/src/v0/mod.rs` gains the new literal (`:136`; OPEN-A3).
9. `protocol/skp/SKP-V0.md`:
   - the three members;
   - the error-table row for `engine.identity_set_aside_refused`;
   - one sentence in the `filter_identity_alias_ambiguous` paragraph (`:512-519`) for the session tier;
   - the literal.

**Shell**
10. `src/skp/types.ts` (`:43`, `:131-146`, `:387`) and `src/skp/client.ts`:
    - `openDataset` (`:82-95`) gains `setAsideFileId = false`;
    - `openProject` (`:165-172`) gains it as well (C2).
11. `src/admission/admitDataset.ts`: `AdmitOptions` (`:35-39`) gains `setAsideFileId?: true`, passed through by `admitDataset` (`:48-75`). `src/project/openProject.ts`'s `admitProject` (`:62-78`) passes it (C2).
12. A new `src/admission/RowPositionChoice.tsx` holds S-1 and S-2. Its one caller is `AdmissionPanel.tsx`, which renders it:
    - in the refused identity block beside `IdentityDeclarationForm` (`:572-576`), when all of these hold:
      - the refusal is `engine.identity_unusable`;
      - `fieldValue(refusal, "column") === "id"` (`formatRefusal.ts:44-45`);
      - `options.identity` is unset;
      - `options.setAsideFileId` is unset;
    - (C2) on a reopen refusal with the same condition. That case alone renders the choice while `formFamily` stays null (`:276-277`); no declaration form is shown.
    - Choosing re-runs `runAdmitPath` (`:216-292`) with `{...options, identity: undefined, setAsideFileId: true}`. A reopen keeps its `answer` and `relink`.
    - The CRS block's carried line (`:552-557`) gains S-5 when the options carry the choice.
    - `openLivenessText` (`:167-173`) is unchanged ("Opening…" stays true for the choice).
    - The identity route's `declarationOptions` (its Amendment 2) drops `setAsideFileId`. If that function is not in a Scope file at the base, it is a class-9 addition, declared before code.
13. `src/admission/describeSummaryText.ts` (`:37-39`, `:56-58`) and `DescribeSummary.tsx` (`:65-70`): S-3 is shown beside the session statement when `set_aside_column` is not null.

**Strings.** Every one is a draft, shown with where it goes and whose it is. S-1 to S-4 are the draft's words, copied from the draft's section 8, unchanged; the code shows no clause of them untrue.
- **S-1 (advisor; button, `RowPositionChoice.tsx`):** "Open for this session by row position"
- **S-2 (advisor; beside S-1):** "This file's own id column cannot serve as its identity. You can open it as a file with no id column opens: features are identified by their position in the file, for this session only. Nothing of this choice is saved or published, and opening the file again asks again. If the column was refused for its values, it is checked across the whole file again first."
- **S-3 (advisor; summary, `describeSummaryText.ts`):** "You chose to open this file by row position: its own id column is not its identity."
- **S-4 (advisor; engine Display, `predicate.rs:352-357`):** "refused: `id` is ambiguous — this dataset is identified by row position for this session, and the file also carries its own column named `id`; a predicate cannot say which one it means"
- **S-5 (advisor; new, the carried line in the CRS block):** "Carried into this attempt: open for this session by row position."
- **S-6a/b/c (advisor; new, engine Displays, `error.rs`):**
  - a: "refused: the file's own `id` column serves as its identity, so it cannot be set aside"
  - b: "refused: setting aside the file's `id` column cannot be combined with a declared identity column"
  - c: "refused: the file has no column named `id` to set aside"
  Each states an engine fact. S-6a and S-6b are reachable only if the file changes between attempts, or through a client other than the shell.
- **K-1 and K-2 (the human's sentences, `KNOWN-LIMITATIONS.md:70`; they go to the human):** the draft's section 8 words, unchanged. The human answers under the wording-blocks rule.
- **D-1 cites fix inside Scope.** `KNOWN-LIMITATIONS.md:68` is corrected to `engine/src/identity.rs:324-346` and `engine/src/error.rs:359-364`, as those lines stand at the base.

## §3 Fixtures

Every file is generated; none is copied from the lab folder (item 5 of the human's message).
- **File A:** `IdentityMode::StringIds` (`engine/src/fixture.rs:530-569`, `:754-783`): a text `id` and no integer column. For e2e, a new generator `generate_the_text_id_no_integer_refusing_fixture` writes `text-id-no-integer-refused.parquet` (in `kernel/tests/manual_walkthrough_fixtures.rs`, beside `:503-516`).
- **File B:** `IdentityMode::StringIdsBesideParcelKey`; for e2e, the existing `string-id-refused.parquet` (`:503-516`).
- **A repeating integer `id`:** `IdentityMode::DuplicateIds`; for e2e, the existing `dupkey-refused.parquet` (`:531-544`).
- **A negative `id`:** `IdentityMode::NegativeIds`.
- **No `id`:** `IdentityMode::ForeignKeyColumn`; for e2e, `no-id-column.parquet` (`:483-496`).
- **An `id` that serves:** the default spec.

## §4 Tests

**How red is read.** Red is read at a skeleton commit. There, the new entry points and members exist, and they forward to today's behaviour:
- the set-aside open behaves as a plain open;
- `set_aside_column` is always null;
- the shell renders no choice.

So each test fails for its named reason, never for a compile error. Green is read at the head. Each test has one mutation in the named set **M-TEXTID**, run by `verify-mutation`. A `verify-mutation` run is reported as a run of the mutation set, never as an observation of a mutation.

**Engine:** `engine/tests/text_id_set_aside_session_tier.rs` (new)

| id | test | red at skeleton because | mutation (M-TEXTID) |
|---|---|---|---|
| N-1 | `file_a_text_id_with_no_integer_column_opens_on_the_session_tier_when_set_aside`. A plain open is refused (control); a set-aside open is session-ordinal, `set_aside_column()==Some("id")`, statement unchanged. | refused `IdentityUnusable` | M-1: arm (d) returns the refusal |
| N-2 | `file_b_set_aside_opens_by_row_position_and_lists_parcel_key`. The source is `file_row_number`, never `mapped:parcel_key`; the candidates are `["parcel_key"]`. | refused | M-2: (d) maps the first candidate |
| N-3 | `a_repeating_integer_id_is_scanned_again_then_set_aside`. Session tier; `identity_verification_scans()` delta exactly 1. | refused not-unique | M-3: (d) skips the scan and admits on the type alone (delta 0) |
| N-4 | `a_negative_integer_id_is_set_aside_after_its_scan` | refused negative | M-4: (d) admits only a refusal whose detail names "type" |
| N-5 | `the_set_aside_is_refused_by_name_for_a_file_with_no_id_column`. `IdentitySetAsideRefused`, scans delta 0. | opens on the session tier | M-5: (b) removed |
| N-6 | `the_set_aside_is_refused_by_name_when_the_id_serves`. Nothing opens. | opens `file:id` | M-6: (e) admits native |
| N-7 | `a_set_aside_with_a_declared_column_is_refused_before_any_scan`. Scans delta 0. | opens `mapped:parcel_key` | M-7: (a) moved after the scan |
| N-8 | `a_predicate_naming_id_on_a_set_aside_open_is_refused_as_ambiguous`. Control: file C refuses `id` as an unknown column. | admitted | M-8: the new arm removed |
| N-9 | `a_cancelled_rescan_ends_cancelled_and_opens_nothing`. A pre-cancelled token on file A beside DuplicateIds. **A guard:** it is green at the skeleton, and its proof is its mutation. Declared as such. | (guard) | M-9: (d) admits on any `Err` |

**Kernel**

| id | file / test | red because | mutation |
|---|---|---|---|
| K-1 | `skp_admission_remediation.rs`: `an_open_setting_aside_a_text_id_describes_the_session_tier_with_set_aside_column_id`. Through `SkpHost::open_dataset`: `set_aside_column == "id"`, `session_statement` present, schema `id` `projectable:false`; a plain session open has `set_aside_column` null. | refused | M-10: describe sets null |
| K-2 | same file: `the_set_aside_refusals_reach_the_wire_by_name`. Code `engine.identity_set_aside_refused`, field `detail`, for N-5 to N-7's inputs. | opens | M-11: `error_of` maps it to `engine.identity_unusable` |
| K-3 | same file: `a_filter_naming_id_on_a_set_aside_open_is_refused_as_ambiguous_through_skp`. `source_column:"file_row_number"`, S-4's text. | admitted | M-12: `by_row_position` false |
| K-4 | `kernel/tests/text_id_set_aside_not_saved_or_published.rs` (new): `a_project_file_after_a_set_aside_open_records_identity_null_and_no_choice`. `Projects::save` as at `no_generation_in_persisted_artifacts.rs:965-1018`; the bytes hold `"identity": null` and none of `set_aside`, `file_row_number`, `session-ordinal`; each scan has a positive control. | open refused | M-13: `DatasetRef::linked` writes `"set_aside_file_id": true` |
| K-5 | same file: `a_session_history_after_a_set_aside_open_records_no_choice` | open refused | M-14: the history's admission object gains the member |
| K-6 | same file: `publish_refuses_a_set_aside_open_as_session_tier`. Pattern as `publish_identity_tier.rs:246-302`; `SESSION_REFUSAL_CODE`. | open refused | M-15: the publish check exempts a set-aside |
| K-7 (C2) | same file: `a_project_saved_after_a_set_aside_open_refuses_on_reopen_and_opens_only_when_asked_again`. `open_project(..., false)` refuses `engine.identity_unusable` with column `id`; `(..., true)` opens with `set_aside_column` `id`. | second call refused | M-16: `project/mod.rs` drops the flag |

**Wire**
- **W-1** (`protocol/skp/tests/fixtures.rs`): round-trips new `v0-open_dataset-request-set-aside.json` and `v0-describe-response-session-ordinal-set-aside.json`, and refuses an `open_dataset` request that lacks `set_aside_file_id`. Red: unknown field (`deny_unknown_fields`). M-17: `#[serde(default)]` on the member.

**Shell**

| id | file / test | red because | mutation |
|---|---|---|---|
| S-T1 | `AdmissionPanel.test.ts`: `an_identity_refusal_naming_id_with_no_declaration_offers_row_position`. Not offered when declared, when the column is not `id`, or on the partitioned refusal. | no offer | M-18: offer ignores `options.identity` |
| S-T2 | same: `choosing_row_position_sends_set_aside_true_and_no_identity` | no button | M-19: also sends `identity:{column:"id"}` |
| S-T3 | `describeSummaryText.test.ts`: `the_summary_says_the_user_chose_row_position` (S-3 only when the member is non-null) | absent | M-20: shown for any session tier |
| S-T4 (C2) | `AdmissionPanel.test.ts`: `a_reopen_refused_for_its_own_id_offers_only_row_position`. No declaration form; same answer and relink. | no offer | M-21: the reopen re-run drops `relink` |
| S-T5 | same: `a_carried_choice_is_shown_in_the_crs_block` (S-5) | absent | M-22: line hidden |
| S-T6 | same: `declaring_from_a_row_position_open_carries_no_set_aside` | sends it | M-23: `declarationOptions` keeps the flag |
| T-1 | `client.test.ts`: `openDataset` sends `set_aside_file_id:false` by default and `true` when asked | member absent | M-24: default `true` |

**End to end:** E-1, `e2e/admission-remediation.mjs`, a new step `TEXTID'`, through the real app.
- (a) File A by Open GeoParquet: the refusal, S-1, and no candidates. Choose it: it opens, the summary shows S-3 and the statement, and features draw. The filter `id = 'key-1'` is refused with `filter_identity_alias_ambiguous`.
- (b) `dupkey-refused.parquet`: S-1 is offered; chosen, it opens.
- (c) `no-id-column.parquet`: it opens with no S-1 and no S-3.
- (d) Save the project for (a). Read `project.spatial` from disk: `"identity": null`, and no `set_aside`. Open the project: refused, only S-1 offered. Choose it: it opens with S-3.

Red at the skeleton: no button. M-25: `RowPositionChoice` is not rendered.

**Proof that nothing is saved or published:** K-4, K-5, K-6, K-7, and E-1 (d).

## §5 Predictions and invalidators

- Every test above is red at the skeleton for its named reason, and green at the head.
- Every mutation in M-TEXTID fails its own test. A mutation that survives is a stop, recorded in the closing with its time.
- If the approved Amendment 3 differs from the draft, an amendment to this form comes before any code (ADV-2026-11-23-33 item 5).
- If any test needs a fixture or file outside §7, the code stops; that is class 9, declared before its code.

## §6 Instruments

- `identity_verification_scans` (`dataset.rs:87`) is existing; its doc gains N-3's name.
- No new instrument accessor and no new `pub` item without a product caller: each new `pub fn`'s product chain runs from `SkpHost::open_under` or the describe build. A test-only caller does not count.

## §7 Ceilings and Scope

- **Size:** at most 1,950 changed lines, insertions plus deletions, over at most 80 files.
- **Estimate:**

| part | lines |
|---|---|
| the literal (as the identity route's, its §7 at `IDENTITY-DECLARATION-ROUTE-FOR-SESSION-TIER-PREREGISTRATION.md:236`) | ~190 |
| the request member in 46 Rust literals, 2 JSON and conformance | ~65 |
| engine product | ~150 |
| kernel product | ~80 |
| protocol code and docs | ~90 |
| shell product | ~140 |
| tests | ~1,090 |
| words and the ADR append | ~70 |
| **total** | **~1,875** |

- **Scope, exactly:**
  - **engine:**
    - `engine/src/dataset.rs`
    - `engine/src/identity.rs`
    - `engine/src/error.rs`
    - `engine/src/predicate.rs`
    - `engine/tests/text_id_set_aside_session_tier.rs` (new)
  - **kernel:**
    - `kernel/src/lib.rs`
    - `kernel/src/skp.rs`
    - `kernel/src/project/mod.rs`
    - `kernel/tests/text_id_set_aside_not_saved_or_published.rs` (new)
    - `kernel/tests/skp_admission_remediation.rs`
    - `kernel/tests/manual_walkthrough_fixtures.rs`
    - and, for the request member, each file that holds `OpenDatasetRequest {` at a2d58940: `kernel/tests/{dataset_ref, describe_crs_unit, no_generation_in_persisted_artifacts, project_lock_crash, project_reopen, project_reopen_skp, project_save, project_save_skp, record_step_crs, record_step_match, session_end_event, session_history, session_history_crash, session_reference, single_file_bracket_name_open, source_watch_ordering, source_watch_windows, typed_terminal_codes, watcher_first_read_windows}.rs`
    - and, only if it holds that literal at the base, `kernel/tests/project_relink_inside_folder_skp.rs` and `kernel/tests/partitioned_refusal_offers_no_declaration.rs`
  - **protocol:**
    - `protocol/skp/src/v0/commands.rs`, `protocol/skp/src/v0/mod.rs`, `protocol/skp/SKP-V0.md`, `protocol/skp/tests/fixtures.rs`
    - the 14 data fixtures of the identity route's §7 (its `:230`)
    - new `v0-open_dataset-request-set-aside.json` and `v0-describe-response-session-ordinal-set-aside.json`
    - `protocol/skp/tests/conformance/` `fixtures/requests-accept.json`, `fixtures/refusals-at-deserialize.json`, `fixtures/refusals-any-layer.json`, `README.md`
    - under the identity route's Amendment 4 D-1 rule, a doc comment that names a version stays
  - **shell:** `frontends/shell/`
    - `src/skp/types.ts`, `src/skp/client.ts`, `src/skp/client.test.ts`, `src/skp/__tests__/fixtures.test.ts`
    - `src/project/saveProject.test.ts`, `src/project/openProject.ts`
    - `src/admission/admitDataset.ts`, `admitDataset.test.ts`, `RefusalBlock.test.tsx`, `AdmissionPanel.tsx`, `AdmissionPanel.test.ts`, `RowPositionChoice.tsx` (new), `describeSummaryText.ts`, `describeSummaryText.test.ts`, `DescribeSummary.tsx`
    - `e2e/admission-remediation.mjs`, `e2e/README.md`
  - **documents:**
    - `KNOWN-LIMITATIONS.md` item 3
    - `frontends/shell/MANUAL-WALKTHROUGH.md` (a new Part)
    - `docs/adr/ADR-016-stable-feature-identity-admission.md`: append only, the approved Amendment 3 text byte for byte
- **Counting:** `git diff --numstat <base>..<head> -- . ':!<this form>' ':!governance/PLAN.yaml' ':!governance/CUSTODIAN-QUEUE.*' ':!site/**' ':!state/**'`, where `<base>` is the recorded base commit (ADV-2026-11-23-15 item 4), read at a named commit.
- An overrun is class 8, and this line is never edited to match.

## §8 Overlap, base and merge order

**Base (proposed; the advisor rules it under ADV-2026-11-23-33 item 6).** The base is the identity route's head, which takes in the partitioned refusal's head (ADV-2026-11-23-32) and the heads its own base line names. Two more heads come in by merge commits:
- PR 364, which shares `engine/src/predicate.rs`;
- PR 361, which shares `kernel/src/project/mod.rs` (C2).

The commit after the last merge is the base, and it is recorded. This piece is never built on the recovery offer's head.

**Protocol place (rule (00)).**
- This piece's `protocol/` changes are:
  - the three members;
  - the error row;
  - the `§7.5` sentence;
  - the literal and its fixtures.
- At a2d58940, the place is held by the identity route: ADV-2026-11-23-26 item 3, order A, `skp/0.15`. PR 363 (`SKP-V0.md`, `commands.rs`) and PR 353 (`protocol/data-plane/`) are held PRs in the same place.
- Building on the identity route's head meets rule (00) (ADV-2026-11-23-15 item 4).
- The recovery offer also wants the place, so ADV-2026-11-23-33 item 6's "share no file and no `protocol/` place" does not hold.
- **Proposed literal:** `skp/0.16`, with the future-version fixture at `skp/0.17`. The recovery offer's `skp/0.16` (ADV-2026-11-23-29) would then move. Pending the advisor's ruling (OPEN-A3).

**Shared paths.** KNOWN-LIMITATIONS items and walkthrough Parts count as separate paths.

| held piece / form | shared with this Scope |
|---|---|
| PR 350 | none (its `engine/tests/` files are not this piece's new file) |
| PR 353 | the `protocol/` place only |
| PR 356, 362 | none |
| PR 358 | `KNOWN-LIMITATIONS.md` (the file; not item 3) |
| PR 359 | `e2e/README.md` |
| PR 360 | `admission/admitDataset.ts` and its test, `project/openProject.ts`, `kernel/tests/project_reopen_skp.rs` |
| PR 361 | `kernel/src/project/mod.rs` |
| PR 363 | `AdmissionPanel.tsx` and its test, `SKP-V0.md`, `commands.rs`, `e2e/README.md`, `KNOWN-LIMITATIONS.md`, `MANUAL-WALKTHROUGH.md` (separate Parts); possibly `project_relink_inside_folder_skp.rs` |
| PR 364 | `engine/src/predicate.rs` (its regions to be named at the base; this piece's are `:285`, `:352-357`, `:1132-1144`, `:1184-1187`) |
| partitioned refusal | `engine/src/error.rs` (disjoint regions, §2 item 3); possibly `partitioned_refusal_offers_no_declaration.rs` |
| colour-by-refill | `kernel/tests/manual_walkthrough_fixtures.rs`, `e2e/README.md` |
| milestone 5 | `MANUAL-WALKTHROUGH.md`, `e2e/README.md`, `KNOWN-LIMITATIONS.md` (the files); PR A may touch `e2e/admission-remediation.mjs` |
| scale display | `e2e/README.md`, `MANUAL-WALKTHROUGH.md` (separate rows) |
| identity route | `commands.rs`, `mod.rs`, `SKP-V0.md`, `fixtures.rs`, the 14 data and 4 conformance files, `kernel/src/skp.rs`, `skp_admission_remediation.rs`, `engine/src/identity.rs`, `types.ts`, `client.test.ts`, `fixtures.test.ts`, `saveProject.test.ts`, `admitDataset.test.ts`, `RefusalBlock.test.tsx`, `AdmissionPanel.tsx`/`.test.ts`, `e2e/admission-remediation.mjs`, `e2e/README.md`, KNOWN-LIMITATIONS item 3, `MANUAL-WALKTHROUGH.md`, ADR-016 |
| recovery offer | `protocol/` place, `SKP-V0.md`, `commands.rs`, `mod.rs`, conformance fixtures, the literal files, `kernel/src/lib.rs`, `skp/client.ts`, `types.ts`, `client.test.ts`, `e2e/README.md`, `MANUAL-WALKTHROUGH.md` |

**Merge.** After the tag, by ADV-2026-11-23-15 item 5: 350, 353, 356, 358, 359, 360, 361, 362, then the new pieces. This piece merges after every head in its base: the identity route and all it takes in, plus PR 361 and PR 364. Its PR stays a draft until its bases are on main.

**If the advisor rules another base:**
- **On main without the identity route:**
  - Amendment 3 lands after the Note 2026-11-09, and its references to Amendment 2 and to the Note 2026-11-23 are dropped by an amendment to this form.
  - The candidate-list assertions in N-2 and K-1 are removed.
  - The literal becomes whichever one the advisor assigns.
  - The ADR's end, KNOWN-LIMITATIONS item 3 and `AdmissionPanel.tsx` conflict with the identity route, and the two merges are ordered by ruling.
- **On a base without PR 361 (C1 or C4):** that head is not taken in.

The Scope is otherwise unchanged.

## §9 Block on sight

- Code before the human's approval of Amendment 3.
- Any path outside §7.
- A choice taken without the user's act, or a default of `true`.
- Any byte of the choice in a project file, a session history or a bundle.
- A declaration form on a reopen.
- `identity` and `set_aside_file_id` sent together by the shell.
- A base that holds the recovery offer's head.
- A test whose red is a compile error.
- Any lab-folder content in the repository.
- Any number from the human's item 1 stated anywhere.

## §10 Gates, seams, guarantees, operator Part

**Seams.** Each is proven end to end from the real shape, by E-1 and K-1/K-7:
- engine to kernel: the new `Dataset` fn, `set_aside_column`, `IdentitySetAsideRefused`;
- kernel to wire: three members, one code;
- wire to shell: `types.ts`, `client.ts`;
- kernel project to engine (C2).

**Guarantees touched:**
- ADR-016 §1 and §3: no silent fallback (N-5 to N-7, S-T1);
- Amendment 1 item 1: the session tier claims no stability (statement unchanged);
- ADR-010 rule 2: the identity stays generation-scoped;
- the publish session refusal (K-6);
- the G-A4 no-generation scans (K-4, K-5);
- cancellation: docs/01, never block the canvas (N-9).

**KNOWN-LIMITATIONS:** item 3 only (K-1, K-2, the `:68` cites).

**Operator Part:** the walkthrough's new Part follows E-1 (a) to (d) on the packaged build, with the session statement, S-3 and the reopen offer each read by eye.

## OPEN questions

**The human's (the amendment's choices; ADV-2026-11-23-33 item 9 reserves them)**

- **OPEN-H1: Decision 2, broad or narrow.** Recommendation: broad, which follows the human's "cannot serve" (`:10`) and F2.
  - Narrow removes N-3, N-4 and E-1 (b), and S-2's last sentence.
  - Narrow adds:
    - (i) a refusal field naming the type class on `engine.identity_unusable` (`commands.rs`, `SKP-V0.md`, `error_of`, `error.rs`, a fixture, and the test `the_refusal_names_a_text_type`), or else (ii) accepts that the button can be refused, through S-6;
    - N-3′ `a_repeating_integer_id_refuses_the_set_aside_by_name_with_no_scan`, with its mutation;
    - a named text set (`DataType::Utf8 | LargeUtf8 | Utf8View`).
- **OPEN-H2: (c) C2, C1 or C4.** Recommendation: C2.
  - **C1** removes:
    - the `OpenProjectRequest` member;
    - `kernel/src/project/mod.rs` and `kernel/tests/project_reopen.rs` and `project_lock_crash.rs`'s call edits (they stay only for the request literal);
    - `openProject.ts`;
    - K-7, S-T4, and E-1 (d)'s second half, which becomes "refused, nothing offered";
    - PR 361 from the base.
    Under C1, S-2's "opening the file again asks again" holds for Open GeoParquet only, and K-2's "or the project" is false.
  - **C4** removes the same items, and adds:
    - a save refusal in `kernel/src/project/mod.rs` with a new code and an SKP-V0 row;
    - `src/project/saveProject.ts`'s shown refusal;
    - K-7′ `a_save_with_a_set_aside_open_is_refused_by_name` and S-T4′, each with a mutation;
    - a new string, S-7 (advisor).
- **OPEN-H3: Decision 5.** Recommendation: refuse as ambiguous.
  - The alternative (today's behaviour, `id` filters the file's column) removes `predicate.rs`, N-8, K-3, S-4, the `§7.5` sentence and PR 364 from the base, and makes K-2's "cannot be filtered on" false.
- **OPEN-H4: K-1 and K-2** (the human's wording), answered yes, with their own words, or accepted as it stands.

**The advisor's (strings, base, literal)**

- **OPEN-A1:** S-1 to S-6c as drafted. Recommendation: as drafted.
- **OPEN-A2:** F1. Recommendation: remove the sentence "Synthesizing a row ordinal instead is the hazard ADR-010 rule 2 exists to prevent" from `error.rs:359-364`. It is an engine message; item 3's quotation (`KNOWN-LIMITATIONS.md:65-66`) ends before it, with "…". If the advisor keeps it, `error.rs:359-364` leaves Scope.
- **OPEN-A3:** the base (§8) and the literal `skp/0.16`. Recommendation: as proposed. The alternative of riding `skp/0.15` saves about 190 lines but binds two merges into one; not recommended.
- **OPEN-A4:** D4's "For a file that opened this way with Open GeoParquet" stays true but no longer covers the new way of opening. Recommendation: the advisor rewords it, or confirms it as it stands.

## §11 Amendments

None yet.

## Amendment 1 — 2026-11-23 — at the first commit: the authority on main, the node's gate, the span hashes, the OPEN items

*Written by the custodian at the form's first commit, before any code and before any gate. References and hashes only. The words "None yet." in §11 are the draft's.*

1. **Authority on main.** The human's message of 2026-11-23 on files refused for a text `id` is filed at `state/directives/2026-11-23-the-humans-message-text-id-files-open-for-the-session-by-row-position-ahead-of-the-recovery-offer-and-a-bbox-consult.md`, and the advisor's ruling ADV-2026-11-23-33 at `state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-33-the-text-id-piece-placed-second-the-adr-016-draft-filed-as-a-draft-the-recovery-offer-build-held-on-bases.md`. The ADR-016 Amendment 3 draft this form is drafted on is filed, as a draft, at `state/consults/2026-11-23-text-id-opens-for-the-session-by-row-position-adr-016-amendment-architect-draft.md` (23103 bytes, sha256 3d1e6181d7f5918a581ec0ae92a529938aece3f53d312eec1a3ea92f184eb668, at 8dad2a6c); the tester's probe at `state/consults/2026-11-23-text-id-opens-for-the-session-by-row-position-probe-tester-report.md`. The form's Status paragraph stands: no code before the human approves the amendment (ADV-2026-11-23-33 item 5).
2. **The node's gate.** In the same commit the PLAN node `text-id-opens-for-the-session-by-row-position` names this form as its gate. Its class is full, with both gates, by ADV-2026-11-23-33 item 5, as its §1 says. The path is the one the draft proposes.
3. **Span hashes.** Every `path:line` cite above is read at a2d58940d283be8eb050730216f0e90b6084a0fd. Each entry below names the file and lines a cite is read as, the sha256 of those lines at that commit (each line with its LF, computed by script), and the sections that cite it. A short name is read as the one tracked file it names; a bare `:n` as the file named before it in the same passage; an entry marked (r) was read by the custodian against the file its sentence or list names.

- `governance/PLAN.yaml:5038-5054` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:1123658afa5c87a24e34c7d9e6e2ef2da43b51a7bd5ebc65c1909c30fc162b63 — the header
- `state/directives/2026-11-23-the-humans-message-text-id-files-open-for-the-session-by-row-position-ahead-of-the-recovery-offer-and-a-bbox-consult.md:10` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:69f9f094805f6ddc7054256d11c73da3bd61017391250c3367a8e9f5c860d949 — the header, OPEN questions; as written `:10` (r)
- `engine/src/identity.rs:333-344` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:4da1bd581a768e875fbba4b76435003c057ca0146ec906c52ee1d43314bc0994 — §0
- `engine/src/identity.rs:304` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:6dd3cea3d2ebe3f8ba6c1a7d2712fba86b2cc0bce9370ee9de81e52f4a0b770e — §0; as written `:304`
- `engine/src/identity.rs:299-315` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:00334befa0cd36cbaab55c0af1041c8b0ecaf1ad888451639a42d3bc33f00a76 — §0; as written `identity.rs:299-315`
- `engine/src/dataset.rs:2008-2010` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:07b48a8af49482611299f990bde132d11400abb386d17389f185c652fc7a31e5 — §0
- `engine/src/predicate.rs:1132-1144` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:c2d4e3f1abd06fe4eaa80ec75fbe93521a938a26cb7aecd31d2ab4c65f32812a — §0, §2, §8; as written `:1132-1144`
- `engine/src/stream.rs:1438-1440` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:eac73efc99df3f0cb16be172116b0f3f445b038a71ed860715766fae3dd41dd5 — §0
- `engine/src/stream.rs:1475-1478` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:c03d77740fa81031c2aff68025326303f8ae43eaaebe10f1bcde2a21ab942b1d — §0; as written `:1475-1478`
- `engine/src/attributes.rs:468` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:31daa486e378640c550d81d21715f7759b86961bd943226761e6c24b3fc8ee8a — §0
- `kernel/src/dataset_ref.rs:216-233` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:8151d92edcb5e4d86c7c0e37c8aac195028af2ee4ec7629adf23cd744879786f — §0; as written `:216-233`
- `kernel/src/dataset_ref.rs:282-298` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:5ae41a89c18f31d02a204cf24be87bb091619166051436d83e7a7eff0a45ebf3 — §0; as written `:282-298`
- `kernel/src/dataset_ref.rs:383-388` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:dc52cd82469654e15a48343c2df45336f96fc425846d6bfa2735042e977b0e50 — §0; as written `:383-388`
- `kernel/src/publish/mod.rs:513-520` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:beb3db4083cd8a45ff9b86b8cb599e0a59ee0ed5c038ae6f42d91be3a4e1c4cf — §0
- `frontends/shell/src/admission/AdmissionPanel.tsx:276-277` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:8ff8bf40ed5c0c8544ce321a65d7048669249e8b3983dd6efdab6a7ff3b70d9d — §0, §2; as written `:276-277` (r)
- `KNOWN-LIMITATIONS.md:68` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:2af2b6c0d1c97370bdb64a20b1ea1a1911628b9522f07e9f81624f615a4f4e00 — §0, §2, §10; as written `:68` (r)
- `engine/src/error.rs:359-364` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:57abd97d919b2173a9adf0f3667163ff2480dc07a1550aa60667f4339aaf32fa — §0, §2, OPEN questions; as written `:359-364`, `error.rs:359-364`
- `kernel/src/skp.rs:2223-2237` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:480cec6bbd415318979d3063b8d0a7d1f14066748568046a91298d714895c2fd — §0
- `engine/src/dataset.rs:1998-2010` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:b5ab650fdc2070a10509eb7f8f4dbfef01f2ab15f70c5d152be76f30427300d2 — §0; as written `dataset.rs:1998-2010`
- `engine/src/dataset.rs:2013-2018` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:33a21fcecfe9e14e4282aed4c37ba9d1e94c0fd87ddef6ce61a8d81df2c092a9 — §0; as written `dataset.rs:2013-2018`
- `kernel/src/dataset_ref.rs:36` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:a55cc39e85e338a2fa6a1a1d2cfed226de35a5d8a5664d2b7dc05576a5666073 — §0
- `engine/src/predicate.rs:285` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:0cf5bd4c36b86daf7e3eedff79a571a0f58ff56af7afee47b5fc407bfb0ca989 — §0, §8; as written `predicate.rs:285`, `:285`
- `engine/src/predicate.rs:352-357` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:bd41792b1a4079ec07d5e0f7d74ca4ba098a68ef684ad329bdaa71599c842f8d — §0, §2, §8; as written `:352-357`, `predicate.rs:352-357`
- `engine/src/dataset.rs:296-310` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:61aa1593e6e4d807c9f8427f4c0338d878b005ccaccc42a9396869de249d62bb — §2; as written `:296-310`
- `engine/src/dataset.rs:1961-2106` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:6a48ab5371fbd9de99992680c638e77a6665bc7929fb0c2d48efe7db30cc9ff6 — §2; as written `:1961-2106`
- `engine/src/dataset.rs:2071-2073` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:bb98dabe01b8c4954873c482bf62b1d161ba611aae9f7a4eb442a763cac23ad7 — §2; as written `:2071-2073`
- `engine/src/dataset.rs:327-329` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:d1a7cf72b1130653d6da62a02413e06cdd3eb53a0711b3f1b1d4f85a02fd6b16 — §2; as written `:327-329`
- `engine/src/dataset.rs:78-86` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:b0a7a1421ff7bee6a62b3bd1bb90f5264e1083da33c0cf2c047070bfae8193fa — §2; as written `:78-86`
- `engine/src/identity.rs:186-279` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:7d32453f7f773f6570ab05edbf4e0afb25d1471172318d3cfe9c355a6ca3f95f — §2; as written `:186-279`
- `engine/src/identity.rs:150-154` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:28a68b00bbb25d41a8db11f43758147c37b773871174c1d6f1f200e059d56e8a — §2; as written `:150-154` (r)
- `engine/src/error.rs:182-189` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:98e033ad48c99cbe5935d4581bea2cf5c8d5e4226246816ccf04e4f6d74803ad — §2; as written `:182-189`
- `engine/src/error.rs:182-188` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:fa5bd32d05c6b08903add29e1b49d25a266a376164d815c8aaff64c17483a25d — §2; as written `:182-188`
- `engine/src/error.rs:386-391` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:26ebfe880888e518236a7338f573806b639a7a585a25aa1612b4217c48fdf6d4 — §2; as written `:386-391`
- `engine/src/predicate.rs:1184-1187` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:e3f01d17d95e1bbeb94645c8b688163cb8101eb9d377a9b10d463c2030057e6c — §2, §8; as written `:1184-1187`
- `kernel/src/lib.rs:219-236` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:e0768faecf854f9370f48a60b0f11a6d2c30f21ef846b3073a2b32ff6dd279da — §2; as written `:219-236`
- `kernel/src/skp.rs:1139` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:ebbc9e535638177140ae48040ac7295bb8caa9b72f17cbd97c32ecad7fdb3389 — §2; as written `:1139`
- `kernel/src/skp.rs:1205-1207` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:fff4b87012c2b5fd2b980119d47b0d3cbe10a021d8033874a0715d0f7c1c2ff3 — §2; as written `:1205-1207`
- `kernel/src/skp.rs:2138` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:7e5c7ea042572d29b45fe707dc3168663420f138a89d801f16db10a4d7b7797d — §2; as written `:2138`
- `kernel/src/skp.rs:2034-2052` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:f12288ab960f4590ec84638333532d0d9982bf54e803fbc3e484bec0f54c9062 — §2; as written `:2034-2052`
- `kernel/src/skp.rs:2340-2350` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:10091b420d532d3c68a40c222f0abf1b8536b4f43f77e6d1e5f234bfe81ee0e7 — §2; as written `:2340-2350`
- `kernel/src/skp.rs:2879-2884` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:6fdfc178c0c89334165be27a3c7f939c7469ae8fb52fe4e595acf5f157eb322f — §2; as written `:2879-2884`
- `kernel/src/project/mod.rs:701-707` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:4ff866cddf8fb2d673fefc238c9516603b18a1f36f0098ab0515f8844bcaf56d — §2; as written `:701-707`
- `kernel/src/project/mod.rs:819-825` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:4c3f591d22d855d28e5e8304bd07b349f6e5ecddb2c168f097726837a9c92643 — §2; as written `:819-825`
- `kernel/src/project/mod.rs:894-915` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:43498198fb372df6326891d7eeccca360312644970fcea9109f3ef6a2a4a3a0b — §2; as written `:894-915`
- `protocol/skp/src/v0/commands.rs:19-40` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:2959e1920629c2a9fe7aa9886a0a100676050aa4f751034469246235d91a3a57 — §2; as written `:19-40`
- `protocol/skp/src/v0/commands.rs:190-222` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:1be65decbd5a7c93d6a65b284236f37b64a6d1146509ac7ffc0da31ee13ab910 — §2; as written `:190-222`
- `protocol/skp/src/v0/commands.rs:784-794` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:4b9627dc4d84d36b07889735c5fff2bd4851e8c78f09facefbf13acbd2bda4cc — §2; as written `:784-794`
- `protocol/skp/src/v0/mod.rs:136` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:882a5865fce789fe6efebc9b9ae98c9c0436eea3cd8c78f6137e8b0e6b4112fc — §2; as written `:136`
- `protocol/skp/SKP-V0.md:512-519` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:51b7de7fb18bdc9bda4c729910ce143d63b2e068d895efebf79d171c4facda47 — §2; as written `:512-519`
- `frontends/shell/src/skp/types.ts:43` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:5a51f47d1b5966aad7bf96cd8a44f7d3d8e55c64f16420d45af1cb2049169f4f — §2; as written `:43`
- `frontends/shell/src/skp/types.ts:131-146` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:f6f9eba9fb470459e1e637b5c39e2cc95b0c10ae13afaa50d970096dd3052ce3 — §2; as written `:131-146`
- `frontends/shell/src/skp/types.ts:387` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:c04b7110ad77298d39ba12474c7b7c3bbc9d849a4d25d0e500ddf23de54e0afc — §2; as written `:387`
- `frontends/shell/src/skp/client.ts:82-95` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:e1fb350ede4f363fa8188e6d4c39dd1e9229756eaa765d88159630bab90f568d — §2; as written `:82-95`
- `frontends/shell/src/skp/client.ts:165-172` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:fdc9f59605d22037a9bbf0a239e64be6d81d383bb3598e68fc8d13b71d704738 — §2; as written `:165-172`
- `frontends/shell/src/admission/admitDataset.ts:35-39` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:51bdb2d291f40d1f2e60eedc190b4f336f60cb62c416b0644fc709f2610f24db — §2; as written `:35-39`
- `frontends/shell/src/admission/admitDataset.ts:48-75` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:dc685c6f6b7aec3eaac516e7f91b6e177ed2533e041fa2d6a2b0be53c10dd03b — §2; as written `:48-75`
- `frontends/shell/src/project/openProject.ts:62-78` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:4bc6cab4aea0a004b8dca31ebca5ffacdee2ec6a0b034962c7867c68eb523b3c — §2; as written `:62-78`
- `frontends/shell/src/admission/AdmissionPanel.tsx:572-576` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:ee2ef3644602d7aba4142a33e83538c911629afe82d923d9d5dc646fb2907038 — §2; as written `:572-576`
- `frontends/shell/src/admission/formatRefusal.ts:44-45` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:676fe97ae38b6f27aef5e50e0668a6a6cb5ced02f4d25ed8d8bbb1de04c24f85 — §2; as written `formatRefusal.ts:44-45`
- `frontends/shell/src/admission/AdmissionPanel.tsx:216-292` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:8dae2de4b24fe44eece874a654331f015ae9f1a37c10dfec625bf08d3f118bd2 — §2; as written `:216-292` (r)
- `frontends/shell/src/admission/AdmissionPanel.tsx:552-557` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:295c4a853967302702d7e4bc009e6075c15fd7aabce43c551d02dff9df274923 — §2; as written `:552-557` (r)
- `frontends/shell/src/admission/AdmissionPanel.tsx:167-173` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:5ec13222898b76fc357ab5200fcf2640bcbff2c6748950dffe97a3f588c5387f — §2; as written `:167-173` (r)
- `frontends/shell/src/admission/describeSummaryText.ts:37-39` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:a7b706d94115feca6380e7e980ccba0c93ed2d4732bb8b52c10310ad37ef43cd — §2; as written `:37-39`
- `frontends/shell/src/admission/describeSummaryText.ts:56-58` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:b8e59b54770820be1a0bc943fab27f5da2377c5c159cc57c4d2a20306031c8a5 — §2; as written `:56-58`
- `frontends/shell/src/admission/DescribeSummary.tsx:65-70` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:c87049458e02a89cebe1810c305ff86d22b078487acaadf7cb23f5187007187f — §2; as written `:65-70`
- `KNOWN-LIMITATIONS.md:70` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:db65b22f2d1b9feab39c447cfaca4fdceff706f4a04f1dd318959f1827afca2a — §2
- `engine/src/identity.rs:324-346` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:094e022adbecebeda8af5f5c0a9563730be17f58ea5b163d2172e97887ca49b0 — §2
- `engine/src/fixture.rs:530-569` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:61c00f73f41fdbccbd383b67ca2e86f069bb1e9be980b15beb30b30e3ff55b76 — §3
- `engine/src/fixture.rs:754-783` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:8f6c11a4fb9e6ea7a1ae1df7d7b22f90378231440adb5dfba4c0143f1c071054 — §3; as written `:754-783`
- `kernel/tests/manual_walkthrough_fixtures.rs:503-516` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:89b26c816a11fabb111c61a051fe476037dd196785981742ceb27de341853552 — §3; as written `:503-516`
- `kernel/tests/manual_walkthrough_fixtures.rs:531-544` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:2952099cdf5e3a5fc9f5485cefa077cc3c7f0df8914ae8f26d23ae96e503394e — §3; as written `:531-544`
- `kernel/tests/manual_walkthrough_fixtures.rs:483-496` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:e20cca0093249a0b2309a98bc73910d79d6ff238e822354fd038d50e69e363e2 — §3; as written `:483-496`
- `kernel/tests/no_generation_in_persisted_artifacts.rs:965-1018` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:0b0e83cc72f37df75c9cb18f78defef0f273f93396503ada097110aad701e87b — §4; as written `no_generation_in_persisted_artifacts.rs:965-1018`
- `kernel/tests/publish_identity_tier.rs:246-302` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:df507a1cfd68cc78f72afecb99fcc1800682203669998eeaef769c05e7cfbbbd — §4; as written `publish_identity_tier.rs:246-302`
- `engine/src/dataset.rs:87` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:275a40ed081864c527d12fa8a50309deae991ce3bccc253c4b6e2976b19f58e7 — §6; as written `dataset.rs:87`
- `governance/forms/frontends/IDENTITY-DECLARATION-ROUTE-FOR-SESSION-TIER-PREREGISTRATION.md:236` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:8d310231f663d9780238552d2c3677a9f14502ecdc6d5a4321f0dd65c0250602 — §7; as written `IDENTITY-DECLARATION-ROUTE-FOR-SESSION-TIER-PREREGISTRATION.md:236`
- `governance/forms/frontends/IDENTITY-DECLARATION-ROUTE-FOR-SESSION-TIER-PREREGISTRATION.md:230` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:d49dc48548410e9207ef695f7d3a191a911ae3b02d67a4766cae27cf11515d44 — §7; as written `:230` (r)
- `KNOWN-LIMITATIONS.md:65-66` @ a2d58940d283be8eb050730216f0e90b6084a0fd sha256:c366a88db2e4df87451aa20dfaafa1b3d20fabf88a8c4d6394fad5296755ddac — OPEN questions

4. **OPEN items.** OPEN-H1 to OPEN-H4 (the amendment's choices, reserved to the human by ADV-2026-11-23-33 item 9) and OPEN-A1 to OPEN-A4, with the note's items 1 to 7, go to the advisor in one message. Their answers come as later amendments; the gates do not wait for them.

Read the last amendment first.

Nothing above is edited.

## Amendment 2 — 2026-11-23 — the custodian's, under ADV-2026-11-23-35 and ADV-2026-11-23-36: the base and the literal; the refusal's last sentence removed, with three paths added to the Scope (class 9); the strings and D5 held by reference; a text named as found

*Written by the custodian before any code. References and hashes only: the advisor's words are not copied here, and the build takes them from the rulings' files. Every check named below was made by script at 14d2fc717c671134e4029f1459046e49e79595f2.*

1. **Authority.** The advisor's rulings ADV-2026-11-23-35 (`state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-35-the-bases-identity-route-then-text-id-then-recovery-offer-each-the-next-unused-literal-recovery-build-held-until-a-green-head.md`) and ADV-2026-11-23-36 (`state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-36-the-text-id-forms-open-a1-to-a4-strings-worded-the-refusals-last-sentence-removed-pr-360-in-the-base-d5-added.md`), under the human's delegation of 2026-11-13. Neither is the human's words. All of ADV-2026-11-23-36 rests on the human approving ADV-2026-11-23-34 with no added word; if the approval adds `narrow` or `C4`, its item 6 holds.
2. **The base and the literal**, in place of §8's proposed literal and OPEN-A3:
   - The base is the one ADV-2026-11-23-36 item 1 gives: the identity route's head, with PR 364, PR 361 and PR 360 taken in by merge commits. PR 360 is taken in unless the identity route's line already holds it.
   - At the base, this Scope is compared with the changed paths of every unmerged head, as rule (00a) counts them (ADV-2026-11-23-15 item 4). Each head that shares a path is taken in, and the recorded base names them all.
   - Milestone 5's PR A and `e2e/admission-remediation.mjs` are settled by that ruling's item 1.
   - The literal is the next unused one after the identity route's (ADV-2026-11-23-35 item 2; ADV-2026-11-23-36 item 1). That is `skp/0.16` while the identity route takes `skp/0.15`.
   - §8's clause that the recovery offer's `skp/0.16` would then move is replaced: the recovery offer takes the next unused literal after this piece's.
3. **OPEN-A2.** The `IdentityUnusable` Display ends as ADV-2026-11-23-36 item 2 gives it.
   - At 14d2fc71, the sentence beginning `Synthesizing a row ordinal instead` is held outside `state/` and `governance/` by six paths.
   - Two of them are in §7's Scope already: `engine/src/error.rs` and `frontends/shell/e2e/admission-remediation.mjs`.
   - Three are added to the Scope, class 9, for that sentence alone:
     - `protocol/skp/tests/data/v0-error-identity_unusable-with-candidates.json`;
     - `frontends/shell/e2e/regression.mjs`;
     - `frontends/shell/MANUAL-WALKTHROUGH.md` row I4 of Part I (admission remediation), besides the new Part that §7 names. In that row only the quoted message changes; no past run record is touched.
   - `engine/ADMISSION-RESULTS.md` is a dated record of results and is not edited.
   - The worker runs the same search at the base before code. A path that holds the sentence there and is not named here is a stop.
   - §7's ceilings are not changed.
4. **OPEN-A1.** The words of ADV-2026-11-23-36 item 3 hold in place of §2's drafted S-1 to S-6c, byte for byte, without the placeholder mark. S-2 and S-5 differ from the drafts, for the reasons in its item 4. The merge check compares each string with that file (its item 8).
5. **OPEN-A4.** In KNOWN-LIMITATIONS item 3:
   - D4 of ADV-2026-11-23-26 item 2 stays byte for byte;
   - D5 of ADV-2026-11-23-36 item 5 is added where that item places it;
   - the item's comment says that D5 is the advisor's.
6. **Named as found and not changed** (ADV-2026-11-23-35 item 7; ADV-2026-11-23-36 item 7): the refusal text at `engine/src/attributes.rs:253-256`, unless a gate asks for it. It is pinned below. The stale cites in item 3's comment (`engine/src/identity.rs:196-217`, `engine/src/error.rs:234-238`) are corrected in the piece.

- `engine/src/attributes.rs:253-256` @ 14d2fc717c671134e4029f1459046e49e79595f2 sha256:b5faaa344b7bc943b6ab2be3b51ec3ae40c8d84ba9f7fc51181205cf7a9f5c13 — each line with its LF, computed by script

7. **No further attempt of the form's gate is asked for these words alone** (ADV-2026-11-23-36 item 8). The form gate, attempt 1, reads this amendment. The build's gates check every string and sentence clause by clause, and a finding on a word of the advisor's goes to the advisor.
8. **Next:** the form gate, attempt 1, on the unapproved draft. No code is written before the human approves ADV-2026-11-23-34 and the gate passes. Nothing of this piece builds, tests or starts the app from 05:00Z on 2026-11-24 until the sitting is over.

Read the last amendment first.

Nothing above is edited.

## Amendment 3 — 2026-11-24 — the custodian's, under ADV-2026-11-24-05: the form gate's words by reference; the file ceiling 84 and the line ceiling 2,100, restated before code; the detail's second sentence and S-8 by reference, with two paths added to the Scope (class 9)

*Written by the custodian before any code. References only: the advisor's and the gate's words are not copied here, and the build takes them from their files. The search named in item 5 was made by script at 4630fa09bec7d7c66a15393de0bd13d64537a9a1.*

1. **Authority.** The advisor's ruling ADV-2026-11-24-05 (`state/directives/2026-11-24-advisor-ruling-adv-2026-11-24-05-text-id-after-the-form-gate-fail-q1-the-file-ceiling-84-before-code-q2-the-advisors-words-q3-nothing-more-to-the-human-q4-yes.md`), under the human's delegation of 2026-11-13. It is not the human's words. It answers the custodian's four questions after the architect's form gate, attempt 1 (FAIL, gate-log row 889, `state/consults/gates/2026-11-23-text-id-opens-for-the-session-by-row-position-form-gate-architect.md`).
2. **The gate's words, by reference** (ADV-2026-11-24-05 item 6). The replacement words of row 889's report hold in place of the form's text they name, byte for byte:
   - E1: §4's row N-9, and the new row N-S in its own new file;
   - E2: rows N-3, N-5 and N-7, and the two lines on `identity_verification_scans` in §2 item 1 and §6;
   - E3: the red reasons of W-1, T-1 and K-7;
   - C1: §7's shell Scope;
   - C2: §2 item 12, `refusedDeclarationOptions`;
   - C3: §2 item 10, the optional `set_aside_column`;
   - C4: §2 item 1 (d), with `id` removed from the candidates, and M-3b in N-3's row (E2's words);
   - D1: the Status paragraph;
   - D2: §2's line on the D-1 cites.

   The build takes them from that file.
3. **The file ceiling: 84** (ADV-2026-11-24-05 item 1), declared before code. The reason, by count:
   - 76 paths in §7, by the gate's count (its Notes, the ceilings);
   - 2 added by Amendment 2, item 3: the wire fixture and `frontends/shell/e2e/regression.mjs` (the walkthrough is in §7 already);
   - 2 added by C1: `frontends/shell/e2e/console.mjs` and `frontends/shell/src/console/renderTruth.test.ts`;
   - 1 added by E1 and E2: `engine/tests/text_id_set_aside_scan_counts.rs` (new);
   - 2 added by item 6 below: `frontends/shell/src/project/reopenNotices.ts` and `frontends/shell/src/project/reopenNotices.test.ts`.

   That is 83 paths. The 84th is the place for a wire fixture that holds the detail, if item 5's search at the base finds one outside the Scope. §7's counting command and its overrun rule are unchanged.
4. **The line estimate again, and the line ceiling: 2,100** (ADV-2026-11-24-05 item 1), declared before code. §7's estimate of ~1,875, with these additions, as the custodian estimates them:

| addition | lines |
|---|---|
| Amendment 2 item 3 and item 5 below: the Display's last sentence and the detail's second sentence, in the paths that pin them (one changed line where both sit in one string) | ~16 |
| C1: the two open_dataset key sets | ~5 |
| E1: N-9 in `dataset.rs`'s own test module, with its recorded mutation | ~25 |
| E1 and E2: N-S in its own file, less the deltas moved out of N-3, N-5 and N-7 | ~60 |
| C2 and item 8: `refusedDeclarationOptions`, its submit line, S-T6b and M-23b | ~28 |
| C4: `id` removed from the candidates, and M-3b | ~9 |
| item 6: S-8, the shell telling the two reopen attempts apart, its test and its mutation | ~34 |
| the counter's doc naming N-S, and a wire fixture if one is found | ~8 |
| **total, with §7's ~1,875** | **~2,060** |

   The estimate passes 1,950, so the line ceiling is restated to 2,100, the bound ADV-2026-11-24-05 item 1 sets for a restatement that needs no further ruling. §7's size line is not edited; this item stands in its place.
5. **The type refusal's detail** (ADV-2026-11-24-05 item 2 (a)). Its second sentence becomes the words of that item, byte for byte; its first sentence stays.
   - At 4630fa09, outside `state/` and `governance/`, the sentence that item names is held by `engine/src/identity.rs` (line 341), `frontends/shell/MANUAL-WALKTHROUGH.md` (line 598, row I4 of Part I), `frontends/shell/e2e/admission-remediation.mjs` (line 82) and `frontends/shell/e2e/regression.mjs` (line 115), and by `engine/ADMISSION-RESULTS.md`, which is not edited. No path under `protocol/` holds it there.
   - All four are in the Scope (§7 and Amendment 2, item 3). In row I4 only the quoted message changes; no past run record is touched.
   - The worker runs the same search at the base before code, and every place that pins the sentence there changes in this piece, a wire fixture included (that item; item 2 of ADV-2026-11-23-36).
6. **The line beside an engine refusal at a reopen** (ADV-2026-11-24-05 item 2 (b)).
   - `ENGINE_REFUSAL_NOTICE` (`frontends/shell/src/project/reopenNotices.ts`, line 100 at 4630fa09) stays for a reopen attempt that carries no choice.
   - S-8, in that item's words, stands beside an engine refusal of a reopen attempt that carried the choice. It is held as S-1 to S-6c are (Amendment 2, item 4).
   - `reopenNotices.ts` and its test join the Scope, class 9, before code (item 3 above).
   - Where the shell tells the two attempts apart, and S-8's test and mutation, are the architect's to word in the form gate, attempt 2, as that item says.
7. **Nothing more goes to the human now** (ADV-2026-11-24-05 item 3).
   - K-2's correction to "the app then offers a second choice" is settled by the advisor under item 6 of ADV-2026-11-23-34 once the human has approved it.
   - Attempt 2 reads every clause of the draft of ADR-016's Amendment 3, as Amendment 1 item 1 names it, against the form as this amendment leaves it. It gives replacement words for each clause that no longer holds, the Consequences sentence on the candidate list among them (C4). Those words go to the advisor.
8. **Q4** (ADV-2026-11-24-05 item 4): `refusedDeclarationOptions` with S-T6b and M-23b (C2), and the optional `set_aside_column` (C3), are inside this amendment, under item 3's count.
9. **D5 and S-5** (ADV-2026-11-24-05 item 5): D5 holds only with C4's fix, which item 2 carries. S-5 stays as worded.
10. **Next:** the form gate, attempt 2, a read, which may run during the sitting. No code is written before the human approves ADV-2026-11-23-34 and the gate passes. Nothing of this piece builds, tests or starts the app from 05:00Z on 2026-11-24 until the sitting is over.

Read the last amendment first.

Nothing above is edited.

## Amendment 4 — 2026-11-24 — the custodian's, after the architect's form gate, attempt 2 (FAIL, gate-log row 895): that gate's replacement words for C5, E4 and D3, and its section 2 item 14 for S-8, carried byte for byte

The words below are the architect's, from row 895's report (`state/consults/gates/2026-11-24-text-id-opens-for-the-session-by-row-position-form-gate-architect-attempt-2.md`). Each item names the place, then the Old text it replaces and the New text, each exactly as the report gives it. Nothing above is edited. Like the form, they bind nothing until ADV-2026-11-23-34 is approved (ADV-2026-11-23-33 item 5).

The file ceiling stays 84 (ADV-2026-11-24-05 item 1). With item 1 below, the 84th path is `engine/tests/identity.rs`, and a wire fixture found at the base is a stop. The report's check 6 words, for the ADR-016 Amendment 3 draft, are not in this form: they go to the advisor (ADV-2026-11-23-34 item 6).

1. **C5, Amendment 3, item 3 (the 84 count).**

   Old:

```text
That is 83 paths. The 84th is the place for a wire fixture that holds the detail, if item 5's search at the base finds one outside the Scope.
```

   New:

```text
That is 83 paths. The 84th is `engine/tests/identity.rs`, class 9, declared before code: its test `a_declared_mapping_to_a_non_integer_column_is_refused_not_hashed` asserts that the type refusal's detail contains `synthesized`, which the new second sentence does not hold, and that assertion changes to the new sentence's `no stable identity`. A wire fixture that holds the detail, if item 5's search at the base finds one outside the Scope, would be an 85th path: that is a stop, and the file ceiling goes to the advisor before code.
```

2. **C5, Amendment 3, item 5 (the four places).**

   Old:

```text
All four are in the Scope (§7 and Amendment 2, item 3).
```

   New:

```text
All four are in the Scope (§7 and Amendment 2, item 3). A fifth place pins a part of the sentence and is not found by that search: `engine/tests/identity.rs`, whose test asserts that the detail contains `synthesized` (item 3).
```

3. **C5, Amendment 3, item 5 (the search at the base).**

   Old:

```text
The worker runs the same search at the base before code, and every place that pins the sentence there changes in this piece, a wire fixture included (that item; item 2 of ADV-2026-11-23-36).
```

   New:

```text
The worker runs the same search at the base before code, and also searches `engine/`, `kernel/`, `protocol/` and `frontends/` for the parts `synthesized`, `ADR-016 refuses` and `is not a mapping`, since a test may pin a part of the sentence and not the whole. Every place that pins the sentence, or a part of it that the new words do not hold, changes in this piece, a wire fixture included (that item; item 2 of ADV-2026-11-23-36). `engine/ADMISSION-RESULTS.md` is not edited.
```

4. **E4, section 4, the shell table: the S-T6 row, followed by the rows S-T6b and S-T8.**

   Old:

```text
| S-T6 | same: `declaring_from_a_row_position_open_carries_no_set_aside` | sends it | M-23: `declarationOptions` keeps the flag |
```

   New:

```text
| S-T6 | same: `declaring_from_a_row_position_open_carries_no_set_aside` | sends it | M-23: `declarationOptions` keeps the flag |
| S-T6b (C2) | same: `a_declaration_after_a_refused_set_aside_carries_no_set_aside`. `refusedDeclarationOptions` over options that carry `setAsideFileId: true` and a `crsAssertion` returns the declared `identity` and the `crsAssertion`, and no `setAsideFileId`. | sends both: at the skeleton `refusedDeclarationOptions` exists and returns `{ ...options, identity }` | M-23b: `refusedDeclarationOptions` keeps the flag |
| S-T8 (S-8) | `src/project/reopenNotices.test.ts`, with `../skp/client` and `../diagnostics/log` mocked the way `openProject.test.ts` mocks them: `a_reopen_refused_after_the_choice_names_the_choice`. With `options.setAsideFileId: true`, `admitProject` refused `engine.identity_set_aside_refused`, and refused `engine.query`, each has S-8's constant as its owner; the same refusals without the choice have `ENGINE_REFUSAL_NOTICE`; with the choice, `engine.cancelled` has no owner and an `skp.*` code keeps its own place. It compares constants, never words. | the owner is `ENGINE_REFUSAL_NOTICE` with the choice: at the skeleton S-8's constant is exported and `admitProject` takes the owner from `reopenRefusalPlace` alone | M-26: `admitProject` takes the owner from `reopenRefusalPlace` alone, whatever `options.setAsideFileId` is |
```

5. **D3, Amendment 3, item 5 (the four places by name).**

   Old:

```text
is held by `engine/src/identity.rs` (line 341), `frontends/shell/MANUAL-WALKTHROUGH.md` (line 598, row I4 of Part I), `frontends/shell/e2e/admission-remediation.mjs` (line 82) and `frontends/shell/e2e/regression.mjs` (line 115)
```

   New:

```text
is held by `engine/src/identity.rs` (`admit_column_type`'s detail), `frontends/shell/MANUAL-WALKTHROUGH.md` (row I4 of Part I), `frontends/shell/e2e/admission-remediation.mjs` (`STRING_ID_MESSAGE`) and `frontends/shell/e2e/regression.mjs` (`STRING_ID_MESSAGE`)
```

6. **D3, Amendment 3, item 6 (the reopen notice).**

   Old:

```text
(`frontends/shell/src/project/reopenNotices.ts`, line 100 at 4630fa09)
```

   New:

```text
(`frontends/shell/src/project/reopenNotices.ts`, R-ENG)
```

7. **Check 4, section 2: item 13, followed by the new item 14 (S-8, ADV-2026-11-24-05 item 2 (b)).**

   Old:

```text
13. `src/admission/describeSummaryText.ts` (`:37-39`, `:56-58`) and `DescribeSummary.tsx` (`:65-70`): S-3 is shown beside the session statement when `set_aside_column` is not null.
```

   New:

```text
13. `src/admission/describeSummaryText.ts` (`:37-39`, `:56-58`) and `DescribeSummary.tsx` (`:65-70`): S-3 is shown beside the session statement when `set_aside_column` is not null.
14. `src/project/openProject.ts` and `src/project/reopenNotices.ts` (S-8, ADV-2026-11-24-05 item 2 (b)). The shell tells the two reopen attempts apart in `admitProject`, the one place that holds both the refusal and the attempt's options: when `reopenRefusalPlace(refusal, heldProject)` returns `ENGINE_REFUSAL_NOTICE` and `options.setAsideFileId` is true, the owner is S-8 instead. `reopenRefusalPlace` keeps its signature, so its other callers and its test do not change. S-8 is a new exported constant beside `ENGINE_REFUSAL_NOTICE`, and its one product caller is `admitProject`; `ENGINE_REFUSAL_NOTICE` stays for a reopen attempt that carries no choice. Three doc comments this makes untrue are corrected in the piece: `ENGINE_REFUSAL_NOTICE`'s, which places it beside every engine refusal at a reopen; `openProject.ts`'s header, which says the owner place is chosen from the code alone; and `reopenNotices.test.ts`'s header, which says each test there checks a builder's slots. S-T8 tests it (M-26).
```

Read the last amendment first.

Nothing above is edited.

## Amendment 5 — 2026-11-24 — the custodian's, after the architect's form gate, attempt 3 (PASS WITH NOTES, gate-log row 897): that gate's replacement words for D4, D5 and D6, carried byte for byte

The words below are the architect's, from row 897's report (`state/consults/gates/2026-11-24-text-id-opens-for-the-session-by-row-position-form-gate-architect-attempt-3.md`). Each item names the place, then the Old text it replaces and the New text, each exactly as the report gives it. Nothing above is edited. Like the form, they bind nothing until ADV-2026-11-23-34 is approved (ADV-2026-11-23-33 item 5).

The file ceiling stays 84 (ADV-2026-11-24-11 item 1). Item 4 below carries ADV-2026-11-24-11 item 5 into the form. The report's paragraph headed ADV-2026-11-24-11 item 4 changes nothing here: it goes to the advisor, who chooses between the gate's words for Decision 1 and that change.

1. **D4, section 2 item 14, as Amendment 4 item 7 gives it: where the shell tells the two reopen attempts apart.**

   Old:

```text
The shell tells the two reopen attempts apart in `admitProject`, the one place that holds both the refusal and the attempt's options:
```

   New:

```text
The shell tells the two reopen attempts apart in `admitProject`, where the owner place is chosen today and which holds both the refusal and the attempt's options:
```

2. **D4, the same item: `reopenRefusalPlace` and its test.**

   Old:

```text
`reopenRefusalPlace` keeps its signature, so its other callers and its test do not change.
```

   New:

```text
`reopenRefusalPlace` keeps its signature, so its test in `openProject.test.ts` does not change; `admitProject` is its one product caller.
```

3. **D4, the same item: the doc comments this makes untrue.**

   Old:

```text
Three doc comments this makes untrue are corrected in the piece: `ENGINE_REFUSAL_NOTICE`'s, which places it beside every engine refusal at a reopen; `openProject.ts`'s header, which says the owner place is chosen from the code alone; and `reopenNotices.test.ts`'s header, which says each test there checks a builder's slots.
```

   New:

```text
Six doc comments this makes untrue are corrected in the piece: `ENGINE_REFUSAL_NOTICE`'s, which places it beside every engine refusal at a reopen; `openProject.ts`'s header, which says the owner place is chosen from the code alone; `reopenRefusalPlace`'s, which calls its result the owner's place beside a reopen refusal; in `AdmissionPanel.tsx`, the `owner` member's, which names `reopenRefusalPlace` as the owner place's source, and `runAdmitPath`'s, which says a reopen's claims are the project file's and not the user's; and `reopenNotices.test.ts`'s header, which says each test there checks a builder's slots.
```

4. **D5, Amendment 3 item 2: E1's row N-S.**

   Old:

```text
   - E1: §4's row N-9, and the new row N-S in its own new file;
```

   New:

```text
   - E1: §4's row N-9, and the new row N-S in its own new file; N-S also asserts, before its scan counts, that N-3's input opens on the session tier, so that its red at the skeleton is the reason its row names;
```

5. **D6, Amendment 4 item 1's New: the stop at the base.**

   Old:

```text
A wire fixture that holds the detail, if item 5's search at the base finds one outside the Scope, would be an 85th path: that is a stop, and the file ceiling goes to the advisor before code.
```

   New:

```text
Any place that item 5's search at the base finds outside the Scope, a wire fixture included, would be an 85th path: that is a stop, and the file ceiling goes to the advisor before code.
```

6. **D6, Amendment 4's preamble: the stop at the base.**

   Old:

```text
With item 1 below, the 84th path is `engine/tests/identity.rs`, and a wire fixture found at the base is a stop.
```

   New:

```text
With item 1 below, the 84th path is `engine/tests/identity.rs`, and any place outside the Scope that item 5's search finds at the base, a wire fixture included, is a stop.
```

Read the last amendment first.

Nothing above is edited.

## Amendment 6 — 2026-11-24 — the architect's, under ADV-2026-11-24-12 item 2: (A), a retry after a question or a not-found reply does not carry the choice

1. **Authority.** The advisor's rulings ADV-2026-11-24-12 (`state/directives/2026-11-24-advisor-ruling-adv-2026-11-24-12-text-id-a-the-retry-does-not-carry-the-choice-one-architect-amendment-before-code-decision-1-as-drafted-ceiling-2150.md`), items 1, 2 and 4, and ADV-2026-11-24-15 (`state/directives/2026-11-24-advisor-ruling-adv-2026-11-24-15-text-id-amendment-6-oq-1-a-declared-guard-meets-item-2-oq-2-the-architects-words-the-estimate-stated.md`), items 1 to 4, under the human's delegation of 2026-11-13. They are not the human's words.

2. **Section 2 item 12: the choice's re-run, and a retry after a question or a not-found reply.**

   Old:

```text
    - Choosing re-runs `runAdmitPath` (`:216-292`) with `{...options, identity: undefined, setAsideFileId: true}`. A reopen keeps its `answer` and `relink`.
```

   New:

```text
    - Choosing re-runs `runAdmitPath` (`:216-292`) with `{...options, identity: undefined, setAsideFileId: true}`. A reopen keeps its `answer` and `relink`. A retry after a question or a not-found reply does not carry the choice: it carries the answer and the re-link, as today, and if the retry is refused for the file's `id` column again, the choice is offered again (ADV-2026-11-24-12 item 1; ADV-2026-11-24-15 item 2).
```

3. **Section 4, the shell table: a new row S-T9, after the row S-T8 that Amendment 4 item 4 adds.**

```text
| S-T9 ((A)) | `AdmissionPanel.test.ts`: `a_retry_after_a_question_or_a_not_found_reply_does_not_carry_the_choice`. `reopenRetryOptions`, an exported pure function, builds a reopen's retry options from the run's options and the retry's answer or re-link. Its product callers are the question block's two answers and `handleRelink`, each through `reopenPath`, which runs `runAdmitPath` with the options it is given. The run's options are `{ reopen: { answer: "copy", relink: <a path> }, setAsideFileId: true }`. Over them, an answer gives exactly `{ reopen: { answer, relink: <that path> } }`, and a re-link gives exactly `{ reopen: { answer: "copy", relink } }`. Neither has `setAsideFileId`. | (guard): green at the skeleton, because at 7a07ca1c `reopenPath` builds a retry's options from the reopen alone, which is (A). Its proof is its mutation. Declared as such. | M-27: `reopenRetryOptions` spreads the run's options, so the retry carries the choice |
```

4. **The line ceiling** (ADV-2026-11-24-12 item 4; ADV-2026-11-24-15 item 3). The line ceiling is restated to 2,150, before code. The architect's estimate is about 2,110 to 2,131 lines. The file ceiling stays 84. Section 7's line is not edited; an overrun at the head is class 8.

Read the last amendment first.

Nothing above is edited.

## Amendment 7 — 2026-11-26 — the custodian's, under ADV-2026-11-26-20: the five corrections of wording carried by reference; the block appended to ADR-016; the merge check; the build's base and place

*Pre-code amendment, written by the custodian. References only. The words it carries are the architect's, from its form gate, and were settled by the advisor under the human's delegation of 2026-11-13. None are the human's. Nothing above is edited.*

1. **Authority.**
   - The human approved ADV-2026-11-23-34 on 2026-11-26, as filed at `state/directives/2026-11-26-the-humans-message-adv-2026-11-23-34-and-adv-2026-11-26-01-approved-two-additions-release-v0-2-into-main-once-the-architect-reads-what-assumes-main-two-text-id-lab-facts.md`.
   - ADV-2026-11-23-34 is filed at `state/consults/2026-11-23-advisor-draft-adv-2026-11-23-34-for-the-humans-approval-adr-016-amendment-3-every-case-and-c2-not-the-humans-words.md`.
   - The advisor's ruling ADV-2026-11-26-20 is filed at `state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-20-text-id-five-corrections-of-wording-the-form-records-them-by-an-amendment-the-build-ahead-of-b.md`.
   - By ADV-2026-11-26-20 item 1, items 2 to 4 of ADV-2026-11-23-34 stand as drafted. By its item 2, Decision 1 stays as drafted (ADV-2026-11-24-12 item 3).
2. **The five corrections, carried by reference** (ADV-2026-11-26-20 items 2 and 5).
   - Their text is ADV-2026-11-26-20 item 2's five four-backtick text blocks, (1) to (5). It is not retyped here.
   - Each holds in place of the text that item 2 names for it:
     - (1) KNOWN-LIMITATIONS item 3, the second sentence of ADV-2026-11-23-34 item 5;
     - (2) Amendment 3 of ADR-016, Decision 3, whole;
     - (3) that amendment's Decision 4, its second sentence, with the first sentence standing;
     - (4) that amendment's Consequences, the bullet on the engine;
     - (5) that amendment's Consequences, the bullet on the candidate list.
   - Two items of Amendment 3 above are settled. Its item 7's K-2 correction is (1). Its item 7's replacement words for the draft's clauses are (2) to (5), the Consequences sentence on the candidate list (C4) among them.
3. **The block appended to ADR-016** (ADV-2026-11-26-20 item 3).
   - It is the draft's block in `state/consults/2026-11-23-text-id-opens-for-the-session-by-row-position-adr-016-amendment-architect-draft.md`, from its heading to the words that item 3 names as its end, with corrections (2) to (5) in place.
   - The draft file was checked by script at this amendment's commit: 23103 bytes, sha256 3d1e6181d7f5918a581ec0ae92a529938aece3f53d312eec1a3ea92f184eb668. These are the figures item 3 names.
   - The heading is item 3's first bullet, byte for byte.
   - The line in italics under the heading, and the acceptance line at the block's end, are the worker's words. They say what item 3's second and third bullets list. The build's gates read them for truth, and so does the advisor at the merge check.
4. **ADR-016's Note 2026-11-26** (ADV-2026-11-26-20 item 4). It widens the candidate list, but Decision 3 and correction (5) name that list by its function, so neither needs another word.
5. **The merge check** (ADV-2026-11-26-20 item 6). The advisor compares the five texts with item 2 byte for byte, the heading with item 3, and the rest of the appended block with the draft file.
6. **The build** (ADV-2026-11-26-20 item 7).
   - ADV-2026-11-23-34 item 7 is met.
   - The piece is built on the identity route's head with PRs 364, 361 and 360 (ADV-2026-11-23-36), so it starts once that head exists.
   - In the order of builds it stands ahead of `reload-ends-the-old-pages-opens` (B).
   - Its e2e runs wait under ADV-2026-11-26-19.
7. **Nothing else changes.** No ceiling is restated: the file ceiling stays 84, and the line ceiling stays 2,150 (Amendment 6 item 4). By ADV-2026-11-26-20 item 8, nothing in that ruling is reserved.

## Amendment 8 — 2026-11-27 — the custodian's: the recorded base, the heads it takes in, and the reads made at it

*Pre-code amendment, written by the custodian. References and hashes only. Every hash and ancestry check below was taken by script (git rev-parse, git merge-base --is-ancestor, gh pr view) when this amendment was filed. The reads in item 4 are the base worker's, made at 2ed0af4e123263b6b3df5615c71cdf2a1309013e and reported in its hand-back; the custodian checked the parts that the last merge could move. Nothing above is edited.*

1. **The recorded base** (§8; Amendment 2 item 2) is 83812fd5ee7e211ea6c241321981132117851f0f on `cut/text-id-opens-for-the-session-by-row-position`, pushed. It is the identity route's built head 767033a25b0d2f231e91966378d874c58f56787f with three merge commits, each made with no conflict:
   - PR 364's head 50c7c3314fe9d9b5afe7fd78417c5afd0c7992ba, merged as 6d22355bcf42656fb7b26e93f23937ffa3f56302 by the base worker;
   - PR 361's head 0922c90a38ad91bf7922cf9a6baf0f8ed1344397, merged as 2ed0af4e123263b6b3df5615c71cdf2a1309013e by the base worker;
   - the identity route's words commit 912b3a2c204ac6613c10e75f09c39fb29663671c (ADV-2026-11-26-28), now that route's head, merged as 83812fd5ee7e211ea6c241321981132117851f0f by the custodian. Its diff from 2ed0af4e123263b6b3df5615c71cdf2a1309013e equals the words commit's diff from 767033a25b0d2f231e91966378d874c58f56787f, index lines aside, and touches four files.
   - The base is therefore the identity route's head as it now stands. The strings this piece's tests meet carry no placeholder mark.
2. **PR 360** is already in the identity route's line: its head 8d1f2f4ee6cef58ef5975ebfc6c2d8790d2fbcfb is an ancestor of 767033a25b0d2f231e91966378d874c58f56787f. It is not merged again (Amendment 2 item 2).
3. **Rule (00a) at the base.**
   - Of the twelve open PRs 350, 353, 356 and 358 to 366, every head is an ancestor of the base except PR 356 (88ce3c6575a81f248bcc0a203355c3a49a86ca30) and PR 362 (3469e439159372f0d435262a2d9265ce2af824b5).
   - PR 356 changes the shell's `src-tauri` commands and publish files. PR 362 changes the command bar and its test. Neither path is in §7's Scope or any amendment's class-9 additions, so neither is taken in.
   - PR 350 is in the base through PR 364's head, not through the identity route's.
   - **A correction to the custodian's own record.** The base worker's first read of the heads compared them with main, not with the base. PR 359 (the e2e console script and the e2e README) and PR 358 (KNOWN-LIMITATIONS item 68) then showed as sharing paths. The custodian took PR 359 in and left PR 358 out under rule (00a). At the base, both heads are already ancestors of 767033a25b0d2f231e91966378d874c58f56787f, as is PR 353. The merge of PR 359 found nothing to merge and made no commit, so that decision changes nothing.
4. **The reads at the base**, which are the worker's and fit the form:
   - **The Scope.** It has 84 paths. 78 are present, and the 6 that are absent are the new files §7 names.
   - **The literal.** `SKP_VERSION` is `skp/0.15`, the identity route's. `skp/0.16` is held only by the future-version fixture's three places, all in the Scope, and no code holds `skp/0.17`. This piece's literal `skp/0.16` and its future-version fixture `skp/0.17` stand (Amendment 2 item 2).
   - **The conformance set.** Under `protocol/skp/tests/conformance/` there are 68 occurrences of `skp/0.15` and 2 of `skp/0.16`.
   - **The sentence.** Amendment 2 item 3's sentence is held by the six paths that item names and by no other path, so there is no stop.
   - **`OpenDatasetRequest`.** Every file holding `OpenDatasetRequest {` is in the Scope. `declarationOptions` is in a Scope file, and `refusedDeclarationOptions` does not exist yet, so no class-9 addition is needed.
   - **The D-1 ranges and §10's seams** have moved by lines only, and their shapes are as the form describes. The words commit changes `AdmissionPanel.tsx` in one hunk of 11 lines for 11, so no seam there moves.
   - **The invalidators.** Nothing in §5 or §9 that can be read before code fires. There is no recovery-offer code, and there is no text-id e2e file.
5. **Suites at 2ed0af4e123263b6b3df5615c71cdf2a1309013e.** Each started nothing and ran in a shared hold:
   - shell: typecheck exit 0, then 1681 tests passed;
   - kernel: 527 passed, 48 ignored;
   - skp: 63 passed, with conformance 1;
   - engine: 508 passed, 20 ignored;
   - fmt clean in both workspaces;
   - clippy at exit 0 with 19 warning lines, for information only.

   The words commit's shell suites passed at 912b3a2c204ac6613c10e75f09c39fb29663671c (typecheck exit 0, 1681 tests). The build's first run of its suites is at the base.
6. **Counting** (§7). `<base>` is 83812fd5ee7e211ea6c241321981132117851f0f. The file ceiling stays 84 and the line ceiling stays 2,150.
7. **The node** goes in progress with its branch as evidence.
8. **Next:** the build, phase 2 (the code), on the recorded base. Its e2e runs wait under ADV-2026-11-26-19.

## Amendment 9 — 2026-11-27 — budget overrun, §7 not edited: class 8, the size at the code's head, before the gates

*Written by the custodian after the code and before its gates are dispatched. References and counts only; every count below was taken by script with §7's own counting command. §7 is not edited, and nothing above is edited.*

1. **The figures.**
   - Declared: §7's 1,950 changed lines over 80 files; the line ceiling restated to 2,100 (Amendment 3 item 4) and then to 2,150 (Amendment 6 item 4); the file ceiling 84 (Amendment 4; Amendment 6 item 4).
   - Final, by §7's command at ebf961d31fe959fc4dc42cef6827f78152aca0db, with `<base>` 83812fd5ee7e211ea6c241321981132117851f0f (Amendment 8 item 6): 2313 insertions and 221 deletions, 2534 changed lines over 84 files.
   - The files meet the ceiling. The lines run 384 over 2,150.
   - This is class 8 (`docs/PREREGISTRATION-TEMPLATE.md`, class 8). It opens no gate route, since the piece is under full gating. No line is cut to meet the ceiling.
2. **The estimate, with the count beside each part.** The counts are insertions plus deletions, by file group. §7's rows for the literal and for the request member have no files of their own: their lines sit in the files of the other rows.

   | Part | Estimated (about) | Counted |
   |---|---|---|
   | engine product (`engine/src/`, 4 files; `dataset.rs`'s own test module included) | 150 | 225 |
   | kernel product (`kernel/src/`, 3 files) | 80 | 74 |
   | protocol code and docs (`protocol/skp/src/`, `SKP-V0.md`, the conformance README; 4 files) | 90 | 85 |
   | shell product (`frontends/shell/src/`, tests apart; 9 files) | 140 | 197 |
   | the literal, and the request member in the Rust literals and the JSON | 190 and 65 | not apart; the protocol data and conformance fixtures, 20 files, count 338; the 21 engine and kernel test files of 8 lines or fewer count 41 |
   | tests: engine and kernel (27 files) | | 1007 |
   | tests: `protocol/skp/tests/fixtures.rs` | | 61 |
   | tests: the shell's unit tests and e2e scripts (12 files) | | 468 |
   | tests, all three rows | 1,090 | 1536 |
   | words and the ADR append (4 files) | 70 | 79 |
   | Amendment 3 item 4's additions | about 185 | in the rows above |
   | total | about 2,060; the architect's 2,110 to 2,131 (Amendment 6 item 4) | 2534 |
3. **Where the lines beyond the estimate sit.**
   - **Tests:** 1536 against about 1,090. The four new engine and kernel test files hold 912: `kernel/tests/text_id_set_aside_not_saved_or_published.rs` 367, `engine/tests/text_id_set_aside_session_tier.rs` 260, `kernel/tests/skp_admission_remediation.rs` 190 and `engine/tests/text_id_set_aside_scan_counts.rs` 95. In the shell, `AdmissionPanel.test.ts` counts 132 and `e2e/admission-remediation.mjs` 122.
   - **Engine product:** 225 against about 150, of which `dataset.rs` counts 138.
   - **Shell product:** 197 against about 140, of which `AdmissionPanel.tsx` counts 86 and the new `RowPositionChoice.tsx` 39.
   - **The worker's own account** (`state/consults/2026-11-27-text-id-opens-for-the-session-by-row-position-build-worker-report-phase-2.md`) gives the same total. Its figure for `engine/tests/text_id_set_aside_scan_counts.rs` is 94; the script counts 95.
4. **The reason,** for the gates to check: the overrun sits mostly in the tests, and then in the engine and shell products. Whether it is the declared design in more lines or a design that grew is the question of item 5.
5. **The question both gates answer in so many words,** as ADV-2026-11-27-06 item 3 put it for B: is every product item of the engine, the kernel, the protocol and the shell, and every test, inside §2 with its amendments as gated? A gate that finds an item §2 does not describe names it, and that item goes to the advisor before anything else.
6. **The worker's departures, for the gates** (the report's own list, by its numbers): 2, the scan-count test's input changed in its own commit after M-7 first came back not red; 6, K-6 covers R1 only, and M-13 and M-14 follow the tests' own doc comments; 7, `engine/ADMISSION-RESULTS.md`, outside the Scope, keeps the old refusal text; 9, the cites in `KNOWN-LIMITATIONS.md` item 3. No skeleton commit was made, so no red at a skeleton was observed. M-25, the e2e step, is not observed: E-1 waits for the port (ADV-2026-11-26-19).
7. **The identity route's head moved after the base.** That head is now 09dfe6b1de7b8b602ef4d67efa41a7d8e36ddcf9, which merges PR A's head d6c2daf69eb500027197945f5a4302f0508e0f69 (that form's Amendment 10). It is not in this branch. What it brings changes 5 files, and this piece changes one of them, `frontends/shell/e2e/README.md`. By ADV-2026-11-27-01 item 7, if the route's head moves at its build gates, this piece takes the new head in before its own gates. It comes in by a merge commit, with the reviewer's narrow read (ADV-2026-11-23-15 item 4).
8. **Next:** the build gates, after the route's head is in (item 7). Whether they go in two parts, and which of the route's heads they wait for, go to the advisor.

## Amendment 10 — 2026-11-27 — the custodian's: the build gates in two parts, the route's head before them, and what the architect's read part gives on R-ENG (ADV-2026-11-27-11; ADV-2026-11-27-12), before either gate

*References and hashes only. Nothing above is edited.*

1. **The rulings.** ADV-2026-11-27-11 (`state/directives/2026-11-27-advisor-ruling-adv-2026-11-27-11-text-id-takes-the-routes-head-after-its-read-part-corrections-its-gates-in-two-parts-class-8-the-port-order.md`) and ADV-2026-11-27-12 (`state/directives/2026-11-27-advisor-ruling-adv-2026-11-27-12-the-line-beside-an-engine-refusal-at-a-reopen-what-text-ids-architect-read-part-gives-before-the-words-are-ruled.md`). They settle what Amendment 9 item 8 left to the advisor.
2. **Two parts** (ADV-2026-11-27-11 item 2, on the terms of ADV-2026-11-27-08 item 3).
   - **The read part, now.** Each gate reads or runs everything that starts no app: the diff against this form; the unit tests and their mutations, observed again inside the machine's holds; the clause checks of every ruled string and document; Amendment 9 item 5's question; and item 5 below. Its report is filed as the read part, with its findings and no gate-log verdict.
   - **The run part, when the port has served it.** Each gate reads the tester's series, E-1 with its step TEXTID' and M-25, and then gives its verdict.
   - **Findings of the read part are corrected before the series runs.** A correction that changes code is read by the same gate in its run part.
   - §10's suites that start no app stay green before the read part. Only the e2e series moves in time.
3. **The route's head comes first** (ADV-2026-11-27-11 item 1). The route's two read parts end, and their corrections are committed on the route's branch. This piece then takes that head in by a merge commit, and its read parts start on the result.
   - The one shared path, `frontends/shell/e2e/README.md`, is named in both read parts' briefs. A resolution made by hand is read line by line in the reviewer's read part.
   - If the route's head moves again at its run part, it comes in with the reviewer's narrow read (ADV-2026-11-23-15 item 4).
4. **Class 8** (ADV-2026-11-27-11 item 3; Amendment 9). The gates go on, and both answer Amendment 9 item 5's question in so many words. The custodian's read by name found nothing outside §2 (ADV-2026-11-27-12 item 5).
5. **R-ENG, `ENGINE_REFUSAL_NOTICE`** (ADV-2026-11-26-05 item 10; ADV-2026-11-27-11 item 5; ADV-2026-11-27-12 items 2 to 5).
   - The architect's read part gives the advisor the five things of ADV-2026-11-27-12 item 3, (a) to (e). It also says whether `engine/ADMISSION-RESULTS.md` is a record of a past run or a description of what the engine does today (that ruling's item 5).
   - Both read parts check R-ENG's sentences against the new arm. A clause found untrue goes to the advisor unreworded.
   - The string is not changed until the advisor rules. If item 3 (c) of that ruling is yes, the new words land in this piece as class 9, recorded before their code and before the run part.
6. **The port.** This piece's series is seventh in ADV-2026-11-27-11 item 4's order.
7. **Next:** the route's read parts and their corrections; the merge of the route's head; then both read parts, at that merge.

## Amendment 11 — 2026-11-27 — the custodian's: the route's corrected head comes in, its one conflict and ADV-2026-11-27-19, before the merge commit

*References and hashes only. Nothing above is edited.*

1. **The merge** takes the identity route's corrected head 7fa66a68a811cc20e09bf3251d0cb34d422fc81e (that form's Amendment 13) into this branch's ebf961d31fe959fc4dc42cef6827f78152aca0db, as Amendment 10 item 3 has it.
   - From their merge-base 912b3a2c204ac6613c10e75f09c39fb29663671c, the route brings 13 files, 151 lines added and 32 deleted.
2. **The trial,** by `git merge-tree --write-tree`, in memory; nothing was written in the worktree. It was noted before 2026-11-27T07:49:39Z (date -u).
   - One conflict, in `KNOWN-LIMITATIONS.md`: item 3's "On `main`" paragraph and the comment under it, one hunk.
   - Seven files that both sides change merge cleanly: `engine/src/identity.rs`, `frontends/shell/MANUAL-WALKTHROUGH.md`, `frontends/shell/e2e/README.md`, `frontends/shell/src/admission/AdmissionPanel.tsx`, `frontends/shell/src/skp/types.ts`, `protocol/skp/SKP-V0.md`, `protocol/skp/src/v0/mod.rs`.
3. **Both sides' lines,** each with its newline:
   - this branch at ebf961d3: the paragraph at line 70, 1342 bytes, sha256 3886afa613504631b768948cdd83ebd92cfc173ff74e9cdbf1f4dc98084d297e; the comment at line 71, 1105 bytes, sha256 4f689ba764303fe4503a4d5bd007a23c953f5d981172aa6765212f9535689d75;
   - the route at 7fa66a68: the paragraph at line 70, 865 bytes, sha256 98daa021c2e13ae7369883665edcef3c8b3c8bd2fe7c63c90a34cf5e2310aee9, which is the merge-base's line 70; the comment at line 71, 584 bytes, sha256 ae5a2417f31f232aba85ac67d233de26183c8179814db4305d950e9a2188bf74, which carries ADV-2026-11-27-15 item 3's span.
4. **The ruling** (`state/directives/2026-11-27-advisor-ruling-adv-2026-11-27-19-text-ids-merge-of-the-routes-corrected-head-the-paragraph-text-ids-the-comment-by-three-spans-the-reviewers-read-part-reads-the-merge.md`):
   - The paragraph is this branch's, unchanged (item 1).
   - The comment is this branch's line with item 2's three spans, each Old standing once in it, and nothing else of the line changed. Composed by script, the resolved line is 1207 bytes with its newline, sha256 ae4194485b13a1609d12c817c9536cb4a9f680701e68db674434ae4ae1a3252c.
   - The merge commit holds that resolution and nothing else beyond the merge (item 3).
5. **The reviewer's read part reads the merge** (item 4), and no separate narrow read is made:
   - the two parents, and that the merge brings the route's corrections and nothing else;
   - the resolution against items 1 and 2, byte for byte;
   - the three places of ADV-2026-11-27-15 item 7: D2 in `AdmissionPanel.tsx` and in row AG2, and row I8's note. In the trial they hold items 1 and 2 of that ruling.
   - If the route's head moves again at its run part, another merge commit takes it in, with its narrow read then.
6. **At the merge check** (item 5): the advisor compares the comment's three New texts with item 2. The route's comment stays as ADV-2026-11-27-15 item 3 has it.
7. **Next:** the merge worker; then both read parts at the merge commit, when the Opus places allow.

## Amendment 12 — 2026-11-27 — the custodian's: the merge commit, at fc6d4b00

*References and hashes only. Nothing above is edited.*

1. **The merge commit** is fc6d4b0098a08bc554f7f3ce15a1aa89564925cb. Its parents are ebf961d31fe959fc4dc42cef6827f78152aca0db and 7fa66a68a811cc20e09bf3251d0cb34d422fc81e.
   - Against ebf961d3 it changes 13 files, 151 lines added and 32 deleted.
   - The worker's report is filed at `state/consults/2026-11-27-text-id-opens-for-the-session-by-row-position-merge-in-worker-report.md`.
2. **The resolution** (Amendment 11 item 4): the only conflict was in `KNOWN-LIMITATIONS.md`. The comment line at the head is the line composed by script, sha256 ae4194485b13a1609d12c817c9536cb4a9f680701e68db674434ae4ae1a3252c, by the custodian's git. The paragraph line is unchanged.
3. **The worker's checks at the head:**
   - The three places of ADV-2026-11-27-15 item 7 hold items 1 and 2.
   - cargo fmt, verify-cites, verify-quotes, the shell's typecheck and tests (1697 passed), and cargo check of the workspace all exited 0.
   - The worker's departures on the holds are in its report. The reviewer's read part reads them.
4. **Next:** both read parts at fc6d4b00 (Amendment 10 item 2; Amendment 11 item 5), when the Opus places allow.

## Amendment 13 — 2026-11-27 — the custodian's: the architect's read part at fc6d4b00, and §9 item 10's check

*References and hashes only. Nothing above is edited.*

1. **The architect's read part** at fc6d4b0098a08bc554f7f3ce15a1aa89564925cb is filed at `state/consults/gates/2026-11-27-text-id-opens-for-the-session-by-row-position-build-gate-architect-read-part.md`, with no gate-log row.
2. **Its findings, by its own labels:**
   - **C1**, Correctness, for the advisor. A project reopen whose project file records a declaration of the file's `id` column is offered the row-position choice, and the engine then refuses it as S-6b.
   - **R-ENG** (Amendment 10 item 5): the five things of ADV-2026-11-27-12 item 3, (a) to (e). Its item 3 (c) is answered yes, by reading. R-ENG's second sentence is found untrue and goes to the advisor unreworded. On its item 5, `engine/ADMISSION-RESULTS.md` is a record of a past run.
   - **D1 to D3**, Documentation, each with no code change:
     - D1 is a pair for the `IdentitySetAsideRefused` doc in `engine/src/error.rs`;
     - D2 is the range of the closing count;
     - D3 is SKP-V0's skp/0.16 entry, with no pair.
   - **E1**, Evidence, for the run part.
   - **Amendment 9 item 5's question:** nothing lies outside §2. **Class 8:** the declared design in more lines.
3. **§9 item 10,** which the read part left to the custodian.
   - The custodian searched the added lines of 83812fd5...ebf961d3 and of ebf961d3..fc6d4b00 by pattern, with a positive control. None of the counts in item 1 of the human's message (`state/directives/2026-11-23-the-humans-message-text-id-files-open-for-the-session-by-row-position-ahead-of-the-recovery-offer-and-a-bbox-consult.md`) stands in them.
   - The numbers are not written here.
4. **Nothing is changed yet.** The reviewer's read part comes first. Then both go to the advisor together, with any places where the two gates' words differ (ADV-2026-11-27-10 item 2).
5. **Next:** the reviewer's read part; the advisor's ruling; the corrections; then the series in this piece's port turn.

## Amendment 14 — 2026-11-27 — the custodian's: the reviewer's read part at fc6d4b00, and where the two read parts differ

*References and hashes only. Nothing above is edited.*

1. **The reviewer's read part** at fc6d4b0098a08bc554f7f3ce15a1aa89564925cb is filed at `state/consults/gates/2026-11-27-text-id-opens-for-the-session-by-row-position-build-gate-reviewer-read-part.md`, with no gate-log row. It is also the merge read of Amendment 11 item 5.
2. **What it observed:**
   - the merge brings the route's corrections and nothing else, and the resolution meets ADV-2026-11-27-19 items 1 and 2;
   - nothing lies outside §2 (Amendment 9 item 5);
   - the 29 mutations of the code worker's driver are each red at an assertion, with no compile error;
   - the suites that start no app, and CI at the head, are green.
3. **Its findings, by its own labels:**
   - **C-1:** R-ENG's second sentence is untrue, unreworded.
   - **C-2:** S-8's same clause, for `engine.query`, unreworded.
   - **E-a:** the skeleton's red was never observed.
   - **E-b:** M-14's place, with a pair for K-5's doc.
   - **E-c:** K-6 runs R1 only, in one scope.
   - **D-a:** the N- and M- ids of the engine tests and of N-9, with pairs.
   - **D-b:** the second M-24 label, with a pair.
   - It also reports three departures of its own.
4. **Where the two read parts' words differ** (ADV-2026-11-27-10 item 2), each for the advisor:
   - **§9 item 8.** The architect reads it as not shown either way, since no skeleton was built. The reviewer reads it as true, since no mutation's red was a compile error.
   - **S-8.** The architect names the refusals S-8's clause meets with the choice, and gives words. The reviewer names `engine.query` only, and gives none.
   - **R-ENG's second sentence.** Both find it untrue. The architect gives words under ADV-2026-11-27-12 item 3 (d); the reviewer gives none.
   - **§7's range.** The architect counts from the recorded base, three-dot; the reviewer counts from the merge-base 912b3a2c. Both give 2534 lines over 84 files.
   - **C1** (the architect's: the reopen with a recorded declaration of `id`) has no counterpart in the reviewer's read part. The reviewer's E-b, E-c, D-a and D-b have none in the architect's.
5. **Nothing is changed until the advisor rules.** Both read parts go to the advisor in one message.
6. **Next:** the advisor's ruling; the corrections it names, with their count; then the series in this piece's port turn.

## Amendment 15 — 2026-11-27 — the custodian's: ADV-2026-11-27-22 filed, and the corrections it names, before their commits

*References only. Nothing above is edited. The ruling's bytes govern every Old and New.*

1. **The ruling** is ADV-2026-11-27-22, filed at `state/directives/2026-11-27-advisor-ruling-adv-2026-11-27-22-text-ids-seven-questions-r-eng-and-s-8-one-sentence-each-c1-a-gap-closed-by-a-follow-up-piece-the-closing-count-e-c-added.md`. It answers the seven questions on Amendment 14's read parts.
2. **Class 9** (ADV-2026-11-27-12 item 4; the ruling's item 10):
   - item 1, R-ENG's second sentence, and item 2, S-8's, in `frontends/shell/src/project/reopenNotices.ts`;
   - item 3: R-ENG's doc and S-8's doc in that file, and row AH7 in `frontends/shell/MANUAL-WALKTHROUGH.md`;
   - item 9's second place, if the worker takes it: `kernel/tests/publish_identity_tier.rs`, beside K-U1. This form names that file only as a pattern (§4, K-6), so it is outside §7. The overlap check at main aca0b05fb358b3f591c66864fed628faed1e7f61: `git diff --quiet origin/main...<branch>` on that file, over every `origin/cut/` branch that main does not hold, found none that changes it.
3. **Class 2:**
   - **item 4 (C1).** §2's sentence that S-6b is reached only if the file changes between attempts, or through another client, does not hold, and it is not edited. This is a gap in the form, and one case where the shell departs from ADR-016 Amendment 3, Decision 1. No code changes in this piece for it.
     - A follow-up piece closes it, with a full form and both gates. Its form is drafted on this piece's corrected head by this form's drafter.
     - At this piece's merge check, either that piece is ready to merge directly behind it, or the advisor rules a KNOWN-LIMITATIONS sentence first.
   - **item 6.** §9 item 8 did not fire. No skeleton commit exists, so §4's "How red is read" and the first half of §5's first prediction were not carried out. Neither line is edited, and no skeleton is built after the fact. Nothing of this piece says that a test was written before its code.
4. **Item 5:** the advisor's words for D1, in the `IdentitySetAsideRefused` doc in `engine/src/error.rs`, and one sentence more in `rowPositionOffer`'s doc in `frontends/shell/src/admission/AdmissionPanel.tsx`.
5. **Item 7, the closing count:** two ranges, added together, 83812fd5..ebf961d3 and fc6d4b00 to the closing head. The merge commit is counted in neither. Its one resolved line, the comment under KNOWN-LIMITATIONS item 3, is named in a sentence.
6. **Item 8:**
   - E-b, D-a and D-b go in as the reviewer filed them;
   - D3 is the advisor's span, in `protocol/skp/SKP-V0.md`'s skp/0.16 entry;
   - the closing amendment says that M-24b is a mutation beside T-1 that §4 does not list.
7. **Item 9 (E-c)**, test code only, with no new mutation owed. For a dataset opened by the choice:
   - R1 in the second scope;
   - R2 in both scopes, with no destination, no staging folder and no audit record, as K-U1 has them.
   They go in K-6's file or beside K-U1, whichever takes fewer lines.
8. **The commits** hold items 1, 2, 3, 5, 8 and 9 and nothing else (item 10). At fc6d4b00 the two old sentences stand only in `reopenNotices.ts` and in two filed records, a consult and a directive. Those records stay as they are, and so does `engine/ADMISSION-RESULTS.md`, so no check of the repository pins either old text.
9. **Then:**
   - the suites that start no app, green at the corrected head, before the series;
   - each gate reads the corrections in its run part, and the reviewer runs M-15 again there;
   - the architect's E1 is for the run part, and no test is added for the owner line on item 1's path.
   The overrun stays class 8. The reviewer's three departures go into the closing amendment (item 11).

## Amendment 16 — 2026-11-27 — the custodian's: the corrections at 2df8b4ae, and the C1 piece's node

*References only. Nothing above is edited.*

1. **The corrections** (ADV-2026-11-27-22 item 10; Amendment 15) are two commits on `cut/text-id-opens-for-the-session-by-row-position` from fc6d4b0098a08bc554f7f3ce15a1aa89564925cb, pushed:
   - 01206b20a10673644ae87e8fa5d6ce4c85e7046a, the words of items 1, 2, 3, 5 and 8;
   - 2df8b4aeeba1d3820ec0ba9e9f2bcd4ee7338a3e, item 9's test, now the head.
   - The worker's report is filed at `state/consults/gates/2026-11-27-text-id-opens-for-the-session-by-row-position-correction-worker-report.md`.
2. **Checked by git,** fc6d4b00..2df8b4ae: 93 insertions and 13 deletions over 11 files.
   - Item 9's test is beside K-U1, in `kernel/tests/publish_identity_tier.rs` (67 lines added). That is the path outside §7, class 9 (Amendment 15).
   - The closing count stays ADV-2026-11-27-22 item 7's.
3. **The suites that start no app,** at the head, by the worker's report (ADV-2026-11-27-22 item 10):
   - These were green: cargo fmt, the workspace's cargo tests, the shell's typecheck and tests, verify-cites, verify-quotes, verify-test-claims, verify:plan and CI's `node --test`.
   - `verify-mutation` from 83812fd5 exited 1, with 5 of 36 new tests named by no recorded mutation. By git blame at the head:
     - two are on PR A's branch and came in by the merge commit fc6d4b00;
     - three are this piece's build commits: two tests, and one fixture generator marked `#[ignore]`.
   - The script sees only a preregistration changed in the same diff, and this form is on main. Its run is a run of the mutation set, never an observation (§4). The gates read the failure in their run parts.
4. **Next:**
   - the series at the port, turn 7;
   - then each gate's run part reads the corrections, and the reviewer runs M-15 again (ADV-2026-11-27-22 item 10).
5. **C1's follow-up piece** (ADV-2026-11-27-22 item 4) is PLAN node `text-id-reopen-with-a-recorded-declaration`, proposed, with no gate yet.
   - Its full form is drafted now by this form's drafter, the architect, on 2df8b4ae.
   - At this piece's merge check, either that piece is ready to merge directly behind it, or a KNOWN-LIMITATIONS sentence is ruled first.

## Amendment 17 — 2026-11-27 — the custodian's: a shared path with A, under ADV-2026-11-27-27 (class 2)

*References only. Nothing above is edited.*

1. **The ruling** is ADV-2026-11-27-27, filed at `state/directives/2026-11-27-advisor-ruling-adv-2026-11-27-27-the-c1-pieces-shared-path-with-a-in-saveproject-test-ts-counts-met-by-the-order-route-text-id-c1-then-a-the-form-commits-now.md`.
2. **Class 2.** This form's base comparison under ADV-2026-11-23-15 item 4 named `frontends/shell/src/project/saveProject.test.ts` against the identity route only. Piece A (`a-second-save-is-announced`, in progress) changes that file too, so it is a shared path under rule (00) (the ruling's items 1 and 3).
3. **It is met by the order** (its item 2): the identity route, this piece, the C1 follow-up piece `text-id-reopen-with-a-recorded-declaration`, then A. A takes main in by a merge commit, with the reviewer's narrow read of that file. No head is merged into A now, and A's runs at the port are not moved.

## Amendment 18 — 2026-11-27 — the custodian's: ADV-2026-11-27-31, before the correction of `TEXTID'` (d)

*References only. Nothing above is edited. Written before the correction's code.*

1. **The ruling** is filed at `state/directives/2026-11-27-advisor-ruling-adv-2026-11-27-31-both-e2e-steps-corrected-before-the-port-textid-d-and-e-r1-no-gate-runs-again-the-readme-section-replaced-whole.md`. It rules that this piece's step `TEXTID'` (d) and the C1 piece's E-R1 are both corrected before the port serves them.
2. **Class 9, on the ruling's item 2: E-1 (d) gains an act.**
   - After (d) has read `project.spatial`, and before it reopens, the step opens another file that admits (`no-id-column.parquet`). It then waits for the close of (a)'s open.
   - The fault is the form's: its §4 row has the save, the read of `project.spatial` and the reopen, and no act that ends (a)'s open.
3. **The wait** is the close's own signal, as the ruling's item 2 defines it, polled to a harness bound that fails the step by name.
   - It is one function in the suite's file, and the C1 piece's step calls the same one.
   - The reopen is not retried.
   - No assertion of the step is removed or loosened.
   - A signal other than the ruling's, or an assertion that must change, goes to the advisor before the commit.
4. **The words:** the step's doc comment and clause (d) of the e2e README's section "Row-position spec" gain the act, in the worker's words.
5. **The route:** one correction commit on 2df8b4ae, on this piece's branch.
   - No gate runs again. Each gate reads the correction in its run part, with the run.
   - The suites that start no app and `node --check` of the file are green at the new head.
   - Its lines count in this piece's closing count.
6. **Unchanged** (the ruling's items 2 and 10): M-25, rows AH5 and AH6, and the port order.
7. **At the merge check** (the ruling's item 11): that (d)'s wait is the ruling's item 2's, and that no assertion of the step went.

## Amendment 19 — 2026-11-27 — the custodian's: one line under ADV-2026-11-27-32

*References only. Nothing above is edited.*

1. **Class 2** (`state/directives/2026-11-27-advisor-ruling-adv-2026-11-27-32-the-two-hooks-caller-lines-b-alone-brings-both-current-after-it-takes-main-in.md`, item 5): `e2e/admission-remediation.mjs` calls both hooks `e2eSaveProjectToFolder` and `e2eOpenProjectFolder`, and neither declaration at this piece's head names it. The piece B (`reload-ends-the-old-pages-opens`) names the file under that ruling, and this piece does not edit the lines.

## Amendment 20 — 2026-11-27 — the custodian's: the correction of `TEXTID'` (d) at b7a3dae6

*References only. Nothing above is edited.*

1. **The correction commit** is b7a3dae6b9f5c29262bc7472b1b4f1bd8ca024d2, on 2df8b4ae, as Amendment 18 recorded before it. The worker's report is filed at `state/consults/gates/2026-11-27-text-id-opens-for-the-session-by-row-position-correction-31-worker-report.md`. It changes two files: `frontends/shell/e2e/admission-remediation.mjs` and `frontends/shell/e2e/README.md`. That is 71 insertions and 4 deletions, which count in this piece's closing count.
2. **The wait,** by the report: one function, `openAnotherAndWaitForClose`, in the suite's file, with a Console reader beside it.
   - Its signal is a new `close_dataset` row at `ok` in the Console, whose request is not among those read before the open. Its bound is 30 s, and it fails the step by name.
   - The reopen is not retried, and no assertion of the step was removed or loosened.
   - The function also collapses the Console again if it expanded it. That is the worker's own choice; `reopen.mjs` leaves the Console open.
3. **The departures,** by the report:
   - the step's pass note for (d) also gains the act. It is a note, not an assertion;
   - the function's doc comment names the C1 piece's step as a caller to come;
   - one light check started outside a hold.
4. **The checks at the head,** by the report:
   - `node --check` of the file: green;
   - the shell's typecheck and tests: green, 1697 tests;
   - the verify scripts and the scripts' `node --test`: green.
   - No Rust file changes. The branch's CI is read at the head.
5. **Next:**
   - Each gate reads the correction in its run part, with the run. At the merge check, the advisor checks that (d)'s wait is the ruling's item 2's and that no assertion went.
   - The port order does not change.

## Amendment 21 — 2026-12-01 — the custodian's: the series at b7a3dae6

*References only. Nothing above is edited.*

1. **The series** ran at b7a3dae6b9f5c29262bc7472b1b4f1bd8ca024d2, at the port. The tester's report is filed at `state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-series-at-b7a3dae6-tester-report.md`.
   - E-1: `admission-remediation` gave 13 steps of 13 green, `TEXTID'` among them, after one warm-up start that ended at the attach wait on the fresh target.
   - M-25: `TEXTID'` failed at its (a), the choice not offered, as the step's own comment predicts. The other 12 steps passed, and the file was reverted to a clean tree.
2. **The fixture.** The suite reads `text-id-no-integer-refused.parquet` from the shared fixtures folder under the main checkout's target, where it was not. The tester made it with this piece's generator at the head, and copied that one new file into the shared folder, as its brief allowed: 25267 bytes, sha256 b7b11a297ad35fa344b0c5cc8e79ba74eabdd21f5f4a0f750a7871fb63cfba7b. Nothing else in the folder changed.
3. **One departure,** by the report: the tester's own waits for its runs checked in a loop, which its brief forbade. They ran nothing heavy and held no hold.
4. **Next:** the run part of each gate, reading the correction (Amendment 20 item 5) and this series. The C1 piece takes the port for its E-R1.

## Amendment 22 — 2026-12-01 — the custodian's: the route's head 50a6b0f5 comes in at 00159bd8, and its narrow read

*References only. Nothing above is edited.*

1. **The merge.** The identity route's head moved by one commit, 50a6b0f50830ad44d533fed6d8acec914b11f45e. As Amendment 10 item 3 has it, a worker took it in by a merge commit, 00159bd8a3234a23e029347b43d466f43594ccd0, over b7a3dae6b9f5c29262bc7472b1b4f1bd8ca024d2, with no conflict. Its report is filed at `state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-merge-00159bd8-worker-report.md`.
2. **The narrow read** of that merge, by the reviewer, is filed at `state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-merge-00159bd8-reviewer-narrow-read.md`. It held. The merge brought the route's commit only: three files, comment, doc and walkthrough lines, none of them executable. This piece's own diff is unchanged. The posture changes nothing for (a), (b) and (c). It has no finding.
   - So the series at b7a3dae6 (Amendment 21) stands for 00159bd8.
3. **Next:** the run part of each gate at 00159bd8, reading the correction (Amendment 20 item 5), the series (Amendment 21), and this merge with its narrow read.

---
## Amendment 23 — 2026-12-01 — the custodian's: the architect's run part at 00159bd8, BLOCK

*References only. Nothing above is edited.*

1. **The architect's run part** at 00159bd8a3234a23e029347b43d466f43594ccd0 gave BLOCK, the gate log's row for this node, architect, attempt 4. Its report is filed at `state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-build-gate-architect-run-part.md`.
   - The corrections settle. The merge changes nothing. §9 and §10 stand. The posture changes nothing for (a), (b) and (c).
   - E-R1 (Evidence, blocking; test code, no product code): two checks of `TEXTID'`, at (a) that no candidate is listed and at (d) that no declaration form is offered, read an element that renders only in the admitted state. Neither can fail in the refused state where the step runs it, so §4's E-1 rows (a) and (d) on those points were not observed. The product property stands on S-T4 and the code.
   - The report gives the correction and one re-run of E-1 at the port. It names two choices for the advisor: whether a mutation run is owed, and whether the claims are instead reduced to what the step checks.
   - D-R1 and D-R2 (Documentation, unruled words, no code): the step's comment on the packaged build, and the README's sentence on M-25, each with an Old and New pair.
   - D-R3 (Documentation, record): the closing amendment records the file over §7's ceiling as class 8, with §7 not edited, and carries D2's two ranges.
2. **Next:** the reviewer's run part at 00159bd8 is running. Then both run parts' findings go to the advisor together, before any correction, because E-R1 names choices that are the advisor's.

---
## Amendment 24 — 2026-12-01 — the custodian's: the reviewer's run part at 00159bd8, BLOCK; where the two run parts' words differ; a record correction

*References only. Nothing above is edited.*

1. **The reviewer's run part** at 00159bd8a3234a23e029347b43d466f43594ccd0 gave BLOCK, the gate log's row for this node, reviewer, attempt 1. Its report is filed at `state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-build-gate-reviewer-run-part.md`.
   - M-15 was observed red, and the test of ADV-2026-11-27-22 item 9 is red under it too. The checks that start no app are green. `verify-mutation`'s exit 1 is read as a run of the mutation set; its 5 unnamed tests are Amendment 16's, none of them a §4 row.
   - The corrections settle. The merge changes nothing. The posture changes nothing for (a), (b) and (c).
   - E-1 (Evidence, blocking; test code only) is the architect's E-R1: the checks of `TEXTID'` at (a), no candidate listed, and at (d), no declaration form offered, cannot fail in the refused state where they run.
   - E-2 (Evidence; not blocking on its own): at (b), "chosen, it opens" is met by (d)'s summary and canvas, which stay on screen through the dupkey refusal. The session log shows (b) opening. The reviewer has it corrected in E-1's commit.
   - D-1 (Documentation, record): the closing amendment records the §7 overrun as class 8, with §7 not edited: 85 files against 84, and 2715 lines by ADV-2026-11-27-22 item 7's ranges against 2,150, where Amendment 9 recorded 384 over. It says whether the merge's 11 lines are counted.
2. **Where the two run parts' words differ** (ADV-2026-11-27-10 item 2), for the advisor before any correction:
   - (a): the architect counts candidates inside `.identity-declaration-form`; the reviewer asserts no candidate under `.admission-panel` and the form present.
   - (d): both assert no `.identity-declaration-form`; the reviewer scopes it to `.admission-panel`, after the reopen's refusal renders.
   - After the correction: the architect asks one re-run of E-1, and names for the advisor a mutation run in which a reopen's refusal gets `formFamily` `"identity"`. The reviewer asks `TEXTID'` and M-25 again, and names no new mutation.
   - If the claims are reduced instead: the reviewer gives the README's and the pass note's words; the architect gives none.
   - E-2 is the reviewer's alone. D-R1 and D-R2 (the step's comment on the packaged build; the README's sentence on M-25) are the architect's alone.
   - The closing amendment's §7 record: both ask the file overrun as class 8. The reviewer adds the line count and the merge's 11 lines; the architect adds D2's two ranges.
3. **A record correction.** The gate log's row for this node, architect, attempt 4, names this piece "(PR 364)", and so do the ledger's entries 1201h to 1201j. That is wrong. PR 364 is `cut/large-utf8-and-utf8-view-attribute-columns`, one of the bases §8 names. This piece has no PR of its own, and both run parts read its CI from the branch's push runs (ADV-2026-11-28-10 item 1).
4. **Next:** both run parts' findings go to the advisor together, as a question needing a ruling, before any correction.

---
## Amendment 25 — 2026-12-01 — the custodian's: ADV-2026-12-01-02: `TEXTID'` is corrected; the two corrected reads, (b)'s wait as class 9, and the route

*References only. Nothing above is edited.*

1. **The ruling** is ADV-2026-12-01-02, filed at `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-02-text-id-step-corrected-with-the-reviewers-words-each-check-red-under-a-mutation-the-closing-count.md`. The step is corrected, and its claims are not reduced (item 2).
2. **The two corrected reads** (item 3). They are the advisor's approval of the changed assertions under ADV-2026-11-27-31 item 2:
   - (a): once the refusal's form is on the page, no `.identity-declaration-candidate` under `.admission-panel`, and a `.identity-declaration-form` under `.admission-panel`. The wait for the form has a harness bound and fails the step by name.
   - (d): once the reopen's refusal is rendered with the choice's button present, no `.identity-declaration-form` under `.admission-panel`.
3. **(b)'s wait, class 9 on this ruling** (item 4; the reviewer's E-2): after the click, the step waits for the close of (d)'s open, a new `close_dataset` row at `ok`, read as (d)'s wait reads it. Only then does it read the summary.
4. **The route** (items 4 to 7):
   - One correction commit on 00159bd8: the step, its doc comment in the worker's words, and D-R1 in the architect's words. `node --check` and the suites that start no app are green at the new head.
   - Then the reviewer's narrow read, alone. It names one mutation of one line under which the new (a) check is red at its own line.
   - Then one series at the port, four runs of `admission-remediation`: E-1 whole; M-25; the architect's mutation for (d); the narrow read's for (a). A mutation run in which the named check is not red comes to the advisor before anything further runs.
   - Then each gate's short second run part. D-R2 goes in after the series, in a words-only commit.
   - The closing amendment carries D-R3 and D-1: 2,715 lines against 2,150 and 85 files against 84, class 8, with the route's merge's 11 lines not counted and this ruling's commits counted.
5. **The port** (item 8): text-id's four runs come ahead of the recovery offer's series. C1 (PR 369) takes the corrected head in at its turn (item 9).
6. **Next:** the correction worker.

---
## Amendment 26 — 2026-12-01 — the custodian's: the correction commit at 8acd4015; the reviewer's narrow read next, alone

*References only. Nothing above is edited.*

1. **The correction commit** is 8acd4015624bd32d2c58f652795d22e09039427e, over 00159bd8, under ADV-2026-12-01-02 items 3, 4 and 7. It changes one file, `frontends/shell/e2e/admission-remediation.mjs`, 27 lines in and 10 out, by git. The worker's report is filed at `state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-correction-at-8acd4015-worker-report.md`.
2. **Its checks,** by the worker: `node --check` of the file, `npm run verify` and `verify-cites` each exited 0. CI at the head, by its push runs: Ported notices (push) 46582392523, Product CI — shell (push) 46582392350, all successful.
3. **D-R1,** by the custodian's byte check: the architect's New text is in the file once, and its Old text is not.
4. **The worker's departures,** from its report: it made the edits with one node script, not Edit calls; one wait command was refused by a hook and did not run; and its report leaves out the whole diff that its brief asked for. Its line numbers and its Old and New sentences are in the report.
5. **Next:** the reviewer's narrow read of the commit, alone (item 4). It names the mutation for (a) and the exact line for the architect's (d). Then the four runs at the port (item 5).

---
## Amendment 27 — 2026-12-01 — the custodian's: the narrow read of 8acd4015 held; the four runs started; E-N1 asked

*References only. Nothing above is edited.*

1. **The narrow read** (ADV-2026-12-01-02 item 4) is filed at `state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-correction-at-8acd4015-reviewer-narrow-read.md`. It held. (a), (d) and (b) each meet item 3, no assertion is removed or loosened, and D-R1 is byte-equal. Its posture answers are `changes nothing` for all three.
2. **The mutations it names,** each one line of `AdmissionPanel.tsx`: for (a), its line 712, showing the form-present half; for (d), the architect's, its line 393. The other half is shown live by `MAP'` and `DECLARE-SESSION'`. The custodian copied each Old and New from the read by bytes into D:/wt-data/textid/mut-1201, with M-25's, and checked each Old once and each New absent at 8acd4015:
   - Ma-old.txt 47 bytes, sha256 3f70c5a0c81454ae964585b5ef1b86ecb00b31476c0146123398ceada6b97c31;
   - Ma-new.txt 131 bytes, sha256 189f7164a3cab85266c817636c8e1d54f53b183f0f586ff4254229a18272be8c;
   - Md-old.txt 108 bytes, sha256 d49d8f5116c105df1b437dc9976053afc72bfb6652fdf117b70d987ff1e465ff;
   - Md-new.txt 70 bytes, sha256 4d175830310903a47d07a155bb026b0bbb5d7a691ee1819f03fc7523a72184a8;
   - M25-old.txt 23 bytes, sha256 fa8f2e63facabab660a69103aca6edacaaebe9217bfc9d4c0191445837f1fbc2;
   - M25-new.txt 32 bytes, sha256 8c0167c212663bf4b6fae6928697df824744a7de724376c1b1563f7f43c4540d;
3. **The four runs** (item 5) started at the port at 2026-12-01T05:44:16Z (the hold note): E-1, M-25, M-d and M-a, at 8acd4015. A run that ends otherwise than named stops the series and goes to the advisor.
4. **E-N1** (Evidence, not blocking): (b) reads its known close rows without the helper's wait for the Console to expand. It went to the advisor as a question, with the custodian's recommendation to close it after the series, since the mutation runs fail before (b).
5. **Next:** the series' report; then each gate's short second run part (item 6).

---
## Amendment 28 — 2026-12-01 — the custodian's: the four runs ended as named; ADV-2026-12-01-03: E-N1 closed by one commit, and the route

*References only. Nothing above is edited.*

1. **The four runs** at 8acd4015 (ADV-2026-12-01-02 item 5): the tester's report is filed at `state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-series-2-at-8acd4015-tester-report.md`, and its first line is the series' line. Each run ended as named. E-1 was green, with `TEXTID'` passing. In M-25, M-d and M-a, `TEXTID'` failed at its own line, and no step before it failed. The worktree was clean after each.
2. **The ruling** is ADV-2026-12-01-03, filed at `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-03-text-id-e-n1-closed-after-the-four-runs-b-waits-for-the-console-recovery-f3-to-the-s3-node.md`. E-N1 holds, and it is closed after the four runs (items 2 and 3). The changed assertion it approves is in its item 4. The commit changes only lines that run when `choose` waits for a close.
3. **The route** (item 5): one commit, test code only, with one line of the custodian's in the next amendment. Then the reviewer's narrow read of it, alone, and E-1 once more, whole, at the new head, at the port. Then each gate's second run part, naming the head of each run, and D-R2's words commit.
4. **Next:** the correction worker.

---
## Amendment 29 — 2026-12-01 — the custodian's: E-N1's commit 4fa563aa

*References only. Nothing above is edited.*

1. **The commit** (ADV-2026-12-01-03 item 5, the custodian's line): 4fa563aa4d3131813de5146d8e8a784a05f151c1, over 8acd4015, test code only, one file, 10 lines in and none out. Its worker's report is filed at `state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-e-n1-commit-4fa563aa-worker-report.md`, with the push runs at the head as they stood when it was filed.
2. **Next:** the reviewer's narrow read of it, alone, dispatched as logged at 2026-12-01T06:21:59Z (the hold note). Then E-1 once more at the new head, at the port, at the next boundary between two suites of the recovery offer's series.

---
## Amendment 30 — 2026-12-01 — the custodian's: the narrow read of 4fa563aa held; E-1 at the new head waits for the port

*References only. Nothing above is edited.*

1. **The narrow read** (ADV-2026-12-01-03 item 5) is filed at `state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-e-n1-commit-4fa563aa-reviewer-narrow-read.md`. It held. It says the commit keeps within item 4, and that the three mutation runs at 8acd4015 stand for the new head. Its posture answers are `changes nothing` for all three. It names no finding. On the guard line, the read's item 1 is the record: (a) and (d) evaluate it, to false, with no effect.
2. **E-1 at 4fa563aa4d3131813de5146d8e8a784a05f151c1** (item 5): the custodian made the port's pause file as logged at 2026-12-01T06:42:43Z, and a tester was dispatched as logged at 2026-12-01T06:44:08Z (the hold note). It starts once the recovery offer's tester has paused at a boundary between two suites.
3. **Next:** each gate's second run part (ADV-2026-12-01-02 item 6), reading the four runs at 8acd4015 and the new one, each with its head; then D-R2's words commit.

---
## Amendment 31 — 2026-12-01 — the custodian's: E-1 at 4fa563aa ended as named

*References only. Nothing above is edited.*

1. **E-1 at 4fa563aa4d3131813de5146d8e8a784a05f151c1** (ADV-2026-12-01-03 item 5) ended as named: `admission-remediation` 12 of 12 green, `TEXTID'` passing, no warm-up, the worktree clean. Its tester's report is filed at `state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-e-1-at-4fa563aa-tester-report.md`. It ran at the port while the recovery offer's tester waited at a boundary; the custodian removed the pause file as logged at 2026-12-01T06:55:17Z (the hold note).
2. **Next:** each gate's second run part (ADV-2026-12-01-02 item 6), reading the four runs at 8acd4015 and this run, each with its head; then D-R2's words commit, its cite naming the report of the run that M-25 was in.

---
## Amendment 32 — 2026-12-01 — the custodian's: ADV-2026-12-01-04's order and count; the architect's second run part at 4fa563aa, PASS WITH NOTES; D-R2's words commit dispatched

*References only. Nothing above is edited.*

1. **The ruling** ADV-2026-12-01-04 is filed at `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-04-recovery-debug-build-before-suite-1-text-id-architect-words-commit-reviewer-the-count-thirteen.md`. Its item 5 sets the order: the architect's second run part, then D-R2's words-only commit, then the reviewer's second run part, which reads that commit with the rest. ADV-2026-12-01-03 item 5 is read as item 5 has it. Item 7 notes the four runs at 8acd4015 and E-1 at 4fa563aa.
2. **The count of steps** (item 6). Each run of the step's suite has thirteen steps: `TEXTID'` and the twelve others. Amendment 31 item 1's "12 of 12" is read as thirteen. The filed reports are not changed.
3. **The architect's second run part** at 4fa563aa4d3131813de5146d8e8a784a05f151c1 gave PASS WITH NOTES, the gate log's row for this node, architect, attempt 5. Its report is filed at `state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-build-gate-architect-run-part-2.md`.
   - E-R1 and D-R1 are settled. Neither narrow read changes its verdict. The five runs bear out §4 and §5, and the three mutation runs at 8acd4015 stand for 4fa563aa. The posture changes nothing for (a), (b) and (c).
   - D-R2 (Documentation, unruled words, no code): its Old and New are in the report's section 4. The New names the report of the series at 8acd4015, `state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-series-2-at-8acd4015-tester-report.md`.
   - D-R3 (Documentation, record): carried by the closing amendment with the reviewer's D-1 (ADV-2026-12-01-02 item 7). The report's section 4 lists what it owes.
   - D-N1 (Documentation, record): the closing amendment carries one row on the count, by item 2 above.
4. **D-R2's words commit** is dispatched to a worker, as logged at 2026-12-01T07:36:53Z (the hold note). It changes one sentence of the e2e README, the architect's Old and New byte for byte.
5. **Next:** the words commit; then the reviewer's second run part (ADV-2026-12-01-02 item 6), which reads the correction, both narrow reads, the five runs with their heads, the words commit and its first part's findings; then the closing amendment.

---
## Amendment 33 — 2026-12-01 — the custodian's: D-R2's words commit aac98c7a

*References only. Nothing above is edited.*

1. **The commit** (ADV-2026-12-01-02 item 7; ADV-2026-12-01-04 item 5): aac98c7a7381588874d9500be9945b487f4674fb, over 4fa563aa. It is words only: one line of the e2e README, 1 line in and 1 out. Its worker's report is filed at `state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-d-r2-words-commit-aac98c7a-worker-report.md`, with the push runs at the head as they stood when it was filed.
   - The custodian's check: the README at the head holds the architect's New text once, and its Old text nowhere.
   - Item 7's condition held before the commit: M-25 failed at (a), with the choice not offered (Amendment 32 item 3).
2. **Next:** the reviewer's second run part at aac98c7a, dispatched as logged at 2026-12-01T07:56:44Z (the hold note); then the closing amendment.

---
## Amendment 34 — 2026-12-01 — the custodian's: the reviewer's second run part at aac98c7a, PASS WITH NOTES; both gates pass; the closing amendment next

*References only. Nothing above is edited.*

1. **The reviewer's second run part** at aac98c7a7381588874d9500be9945b487f4674fb gave PASS WITH NOTES, the gate log's row for this node, reviewer, attempt 2. Its report is filed at `state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-build-gate-reviewer-run-part-2.md`.
   - E-1 and E-2 are settled. Neither narrow read changes its verdict. The five runs bear out §4 and §5 and stand for aac98c7a.
   - The words commit lands as ruled, so D-R2 is settled. Both push runs at aac98c7a succeeded. The posture changes nothing for (a), (b) and (c).
   - D-1 (Documentation, record) is carried by the closing amendment, with the architect's D-R3 and D-N1. The report's section 5 gives the figure at aac98c7a, as locators.
   - The 4fa563aa narrow read and the tester reports count 7 steps after `TEXTID'`, where each log has 6. D-N1's row covers this.
2. **Both gates now stand at PASS WITH NOTES:** the architect's at 4fa563aa (Amendment 32) and the reviewer's at aac98c7a. The architect read before the words commit; that commit carries the words its D-R2 gave.
3. **Next:** the closing amendment (D-R3, D-1 and D-N1; ADV-2026-12-01-02 item 7; ADV-2026-12-01-04 item 6), then the merge request to the advisor.

---
## Amendment 35 — 2026-12-01 — the custodian's: ADV-2026-12-01-05 items 8 and 9; the merge request at its turn

*References only. Nothing above is edited.*

1. **The ruling** ADV-2026-12-01-05 (`state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-05-recovery-c-floor-two-webview-caches-may-go-series-from-suite-3-text-id-merge-request-at-its-turn.md`), items 8 and 9:
   - Both second run parts are noted. The advisor reckons the count at the merge check.
   - The merge request comes at its turn. The branch holds the identity route, and through it milestone 5's PR A and the heads of PR 365 and PR 366, and a head of PR 364. None of these is on main.
   - The closing amendment is written now. What the final candidate needs is ruled when its bases are on main.
2. **Next:** the closing amendment (Amendment 34 item 3); the merge request when its bases are on main.

---
## Amendment 36 — 2026-12-01 — the custodian's: the closing amendment (D-R3, D-1 and D-N1)

*References only. Nothing above is edited.*

1. **The size: class 8, with §7 not edited** (ADV-2026-12-01-02 item 7; the architect's D-R3 in `state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-build-gate-architect-run-part-2.md`; the reviewer's D-1 in `state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-build-gate-reviewer-run-part-2.md`). Counted by git at 2026-12-01T08:49:12Z, by section 7's rule (Amendment 9 item 6), at the final head aac98c7a7381588874d9500be9945b487f4674fb:
   - 83812fd5 to ebf961d3: 84 files, 2313 lines in and 221 out, 2534 lines;
   - fc6d4b00 to b7a3dae6: 13 files, 164 lines in and 17 out, 181 lines;
   - the piece's own commits after the route's merge, 00159bd8 to aac98c7a (8acd4015, 4fa563aa, aac98c7a): 2 files, 38 lines in and 11 out, 49 lines. 4fa563aa, made under ADV-2026-12-01-03, is counted by the same rule;
   - not counted: the route's merge 00159bd8, b7a3dae6 to 00159bd8: 3 files, 8 lines in and 3 out, 11 lines.
   - **In all:** 2764 lines against 2,150 (Amendment 6 item 4), 614 over; 85 distinct files against 84.
   - ADV-2026-12-01-02 item 7's 2,715 was the figure at the head of its day. Amendment 9's 384 is superseded.
   - Section 7 is not edited.
2. **CI at the final head,** by its push runs (ADV-2026-11-28-10 item 1), read by gh at 2026-12-01T08:49:12Z: Ported notices (push) 46600506056, success; Product CI — shell (push) 46600506063, success.
3. **D-N1: the count of steps** (ADV-2026-12-01-04 item 6; the architect's D-N1). Each log of the five runs has thirteen step lines, `TEXTID'` and the twelve others, at lines 9 to 21: `TEXTID'` is at line 15, with six steps after it at lines 16 to 21. The logs are the E-1 run at 4fa563aa (e1n-07 in D:/wt-data/textid/e1n-1201, every step PASS) and the four runs at 8acd4015 (ts2-15, ts2-20, ts2-24 and ts2-28 in D:/wt-data/textid/ts2-1201). Where Amendment 31, the tester reports and the narrow read of 4fa563aa say 12 steps, or 7 after `TEXTID'`, they are read as thirteen and six.
4. **Both gates' findings are now met:**
   - D-R1 is in 8acd4015;
   - D-R2 is in aac98c7a (Amendment 33);
   - D-R3, D-1 and D-N1 are met here.
   No finding of either gate is open.
5. **Next:** the merge request to the advisor at its turn, once the identity route, milestone 5's PR A, the heads of PR 365 and PR 366, and PR 364's head are on main (ADV-2026-12-01-05 item 9).

---
## Amendment 37 — 2026-12-10 — the custodian's: outcomes were seen before this was written (both gates' verdicts and the confirming read at aac98c7a); a declaration before the commit, with no class: eleven pairs of words and one test (ADV-2026-12-10-26)

*Nothing above is edited. No line of the commit below exists yet.*

1. **What was seen.** Both build gates passed at aac98c7a7381588874d9500be9945b487f4674fb (Amendment 36). The reviewer's confirming read of the platform review at that head found six leads true. None is in what the piece does. The report: `state/consults/gates/2026-12-10-text-id-opens-for-the-session-by-row-position-confirming-read-of-the-platform-review-at-aac98c7a-reviewer.md`, sha256 d122853c7933c12adaee62326dc9acb1a531f4f50bb881a2b4a9d5c3821ae6f0.
2. **The words,** each by its label in that report and its file. The fences are the report's, byte for byte, but for D-1 and F-2:
   - 1a, `protocol/skp/SKP-V0.md`: the list of what may be declared, section 1;
   - 1b, `protocol/skp/SKP-V0.md`: where the refusal carries the list, section 1;
   - 1c, `frontends/shell/src/skp/types.ts`: the list in the page's types;
   - 1d, `engine/src/identity.rs`: the doc of the list;
   - 1e, `engine/src/identity.rs`: the doc of the list on the session tier;
   - 1f, `protocol/skp/src/v0/commands.rs`: the doc of the wire field;
   - 1g, `protocol/skp/SKP-V0.md`: the skp/0.16 entry of section 8;
   - D-1, `KNOWN-LIMITATIONS.md`: the comment of item 3;
   - N-2, `frontends/shell/e2e/README.md`: the suite's store;
   - F-1, `frontends/shell/e2e/admission-remediation.mjs`: the comment on an attached app's store;
   - F-2, `engine/src/identity.rs`: the doc's list of callers.
   - D-1's Old is taken from the head, because the filed report writes its two cites in another form. Its New and the pair of F-2 are the fences of items 2 and 5 of the ruling.
   - ADR-016 and the skp/0.15 entry of section 8 do not change.
3. **The test,** S-T10, in `frontends/shell/src/admission/AdmissionPanel.test.ts`: `a_plain_open_of_the_same_file_after_the_choice_does_not_carry_it`. It starts from an admitted state whose describe carries `set_aside_column: "id"` and whose options carry the choice. It calls `runAdmitPath` on the same path with empty options, where the admit refuses `engine.identity_unusable` with the column `id`. It asserts that the options the admit received equal the empty options, and that `rowPositionOffer` of the resulting state is not null.
4. **Its mutation, M-28,** applied alone and reverted: `runAdmitPath` merges the prior state's options when the path is the same. **Predicted:** S-T10 fails at the assertion on the options the admit received. The test carries one line that names the mutation, and one dated line that says what was observed and at which commit.
5. **What refutes it:** S-T10 red without the mutation, or the mutation not failing at that assertion. The worker then stops, and it goes to the advisor.
6. **One commit on aac98c7a** holds items 2 and 3 and nothing else. No product code changes but in comments. The suite's behaviour stays as it is.
7. **N-3 is read and left.** The closing amendment names it with the reviewer's reason (item 6 of the ruling).
8. **N-4 is answered by PR 371** (item 7 of the ruling), read by the custodian at its head 73f95dd82070c6f50ecf4c3831e0b4a02b49de37. There the scan counts the values that are not null, and a null is refused before the check for repeats. One null among 100 otherwise unique integers in a file's own `id` gives the detail that the column is null in 1 of 100 rows. Its test `a_single_null_in_an_otherwise_unique_integer_id_is_refused_by_name_as_a_null`, in `engine/tests/identity_null_refusal.rs`, asserts that detail, the column `id`, and that the words on a shared identity are absent. No part of the case is left over, so no node is proposed. The closing amendment of this form says so.
9. **After the commit** (item 8 of the ruling):
   - main is merged in once, after PR 399 is on main if that is a matter of hours;
   - every conflict goes to the advisor before the merge commit, with both sides and the proposed resolution;
   - one narrow read by the reviewer covers the commit and the merge, with the points that item 8 names, among them `runAdmitPath` as merged, the sentence for section 22 of `governance/AUTONOMY.md` and the three posture sentences;
   - if a resolution writes or drops a line of code that neither side holds, or the merged code does something neither piece does alone, both build gates give an addendum, and that goes to the advisor first;
   - then E-1's series once at that head, the closing amendment, the pull request and the merge request.

The ruling: `state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-26-text-id-the-confirming-reads-pairs-stand-one-test-and-the-order-with-three-additions.md`.

## Amendment 38 — 2026-12-10 — the custodian's: the closing amendment at 13ef1a77, after Amendment 36; what Amendment 36 left out

*References only. Nothing above is edited.*

1. **Amendment 36 was written before the steps of Amendment 37** (ADV-2026-12-10-26 item 8). What it says of the head, the count and CI is true of aac98c7a. This amendment gives them at the final head, 13ef1a778b8b496f4624cf1d09a6dbd6560ac9bb.
2. **The commits since aac98c7a7381588874d9500be9945b487f4674fb:**
   - 6bc36d2fa63a256caa180f2f29f3a21a54d3fe2f: the eleven pairs and the test S-T10 (Amendment 37);
   - 515431e8d9d4586a9ad0604e65ddc12c4f51313e: main at dd201a86 merged in, with the three resolutions of ADV-2026-12-10-28;
   - 13ef1a778b8b496f4624cf1d09a6dbd6560ac9bb: three request literals in `frontends/shell/src/admission/RefusalBlock.test.tsx`. Main holds them at skp/0.15, and this piece's wire is skp/0.16. They are a commit of their own so that the merge commit can be checked against both sides by script (ADV-2026-12-10-28 item 5).
3. **The size: class 8, with section 7 not edited.** By section 7's rule, counted by git:
   - the three ranges of Amendment 36 item 1: 2764 lines;
   - aac98c7a to 6bc36d2f: 8 files, 29 lines in and 11 out, 40 lines;
   - 515431e8 to 13ef1a77: 1 file, 3 lines in and 3 out, 6 lines;
   - not counted: the merges fc6d4b00, 00159bd8 and 515431e8.
   - **In all:** 2810 lines against 2,150, 660 over; 85 distinct files against 84.
4. **What ADV-2026-11-27-22 asks of the closing amendment and Amendment 36 left out:**
   - **Item 8, D-b.** M-24b, in `frontends/shell/src/admission/admitDataset.test.ts`, is a mutation beside T-1 that section 4 does not list.
   - **Item 6, class 2.** No skeleton commit exists. So section 4's "How red is read" and the first half of section 5's first prediction were not carried out. The mutations' reds do not show that a test was written before its code, and this form does not say so.
   - **Item 11.** The reviewer's three departures, accepted as disclosed in `state/consults/gates/2026-11-27-text-id-opens-for-the-session-by-row-position-build-gate-reviewer-read-part.md`, "My own departures": a stray file made and removed at once; a hold call that began with another command before its `cd`; the test log polled in place of waiting for the notice.
   - **Item 7.** The merge fc6d4b0098a08bc554f7f3ce15a1aa89564925cb has one resolved line, the comment under item 3 of `KNOWN-LIMITATIONS.md`.
5. **N-3 is read and left** (ADV-2026-12-10-26 item 6). The reviewer's reason: the list of `admission` records claims, a file's own `id` is not a claim, and the user learns of the change by the refusal, the summary line and the line on what differs.
6. **N-4 is answered by PR 371** at its turn, and no node is proposed (Amendment 37 item 8).
7. **The narrow read of 6bc36d2f, 515431e8 and 13ef1a77 holds,** and both gates' verdicts carry forward: `state/consults/gates/2026-12-10-text-id-opens-for-the-session-by-row-position-the-words-and-main-merged-in-narrow-read-reviewer.md`, sha256 d0da73f9d6a3ac0f2137cbfc42c3bd5c0b3f3f9aa087ca62a58024df9b14de89.
8. **E-1's series at the final head:** the first start was a VOID, the app not built within the launcher's attach wait (`state/consults/gates/2026-12-10-text-id-opens-for-the-session-by-row-position-series-of-e-1-at-13ef1a77-tester-report.md`). Under ADV-2026-12-10-33 (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-33-text-id-e-1-a-void-not-a-failure-a-warm-up-build-first-then-the-suites-own-start-once.md`) a warm-up build came first, and then the suite's own start once: exit 0, and each of its 13 steps printed PASS, CANCELOPEN′ among them (`state/consults/gates/2026-12-10-text-id-opens-for-the-session-by-row-position-series-of-e-1-at-13ef1a77-warm-up-and-second-start-tester-report.md`, sha256 da5d97051eea47ffaad7fcadd53aafaa9615500d506b541723833b3948784a7d). The suite's launch rebuilt the app once more although the overlay's bytes were unchanged; that is main's launcher (ADV-2026-12-10-33 item 7), and nothing of this piece changes for it.
9. **CI at the final head,** by its push runs, read by gh at 2026-12-10T21:03:20Z:
   - Governance CI — plan, queue, site: run 48606694148, success
   - Ported notices: run 48606693895, success
   - Product CI — Rust workspace: run 48606694488, success
   - Product CI — shell: run 48606694165, success
   - Rust fmt: run 48606694261, success
10. **C1, ADV-2026-11-27-22 item 4:** that item has main not hold the gap unrecorded: at text-id's merge check either PR 369 is ready to merge directly behind it, or the advisor rules a sentence of `KNOWN-LIMITATIONS.md` first (paraphrase). At this amendment PR 369 is not yet ready: its worker is taking this head in and applying the 21 ruled pairs (ADV-2026-12-10-32 items 7 and 8), and its narrow read and its two runs at the port follow. The choice is the advisor's, at the merge check.
11. **CONFLICT′ until PR 369 merges** (ADV-2026-12-10-32 item 6, `state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-32-pr-369-the-correction-pairs-stand-x1-in-c1-text-ids-head-merged-in-now-on-four-conditions.md`), in the ruling's words, verbatim: from text-id's merge until this piece's, CONFLICT′ reads its guidance line from the whole page while the Console is expanded, so a Console row could satisfy that one check if the panel showed no line; PR 369 closes it.
12. **Next:** the pull request and the merge request to the advisor.

## Amendment 39 — 2026-12-11 — the custodian's, under ADV-2026-12-11-12 and ADV-2026-12-11-13: four claimed test names pinned by the superseded path; line 1380 left to PR 371

*Written after text-id merged as d2ddf04c, when the turn of its node to done found five claimed test names that are not on main. References only. Nothing above is edited.*

1. **Authority.** The advisor's rulings ADV-2026-12-11-12 (`state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-12-text-ids-five-claimed-tests-four-pinned-in-amendment-39-the-fifth-waits-for-pr-371.md`) and ADV-2026-12-11-13 (`state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-13-the-three-choices-not-taken-pinned-by-the-superseded-path-no-withdrawn-row.md`), which replaces item 2 of the first; the human's delegation of 2026-11-13.
2. **Line 176, N-9, is superseded:** `governance/forms/frontends/TEXT-ID-OPENS-FOR-THE-SESSION-BY-ROW-POSITION-PREREGISTRATION.md:176` @ 47f489d57a9ddae6c0ce6377814aa52a04db9fb5 sha256:8546b53241c1680c8972e5ecffbb917ddebfd25e58b01c9ed65f3dcfa69b9b98. Its test is `a_set_aside_passes_cancelled_and_query_through_unchanged` in `engine/src/dataset.rs`'s own test module, named in the replacement words of row 889's report (`state/consults/gates/2026-11-23-text-id-opens-for-the-session-by-row-position-form-gate-architect.md`, its line 38), which Amendment 3 item 2 (E1) holds in place of §4's row N-9.
3. **Line 369 is superseded:** `governance/forms/frontends/TEXT-ID-OPENS-FOR-THE-SESSION-BY-ROW-POSITION-PREREGISTRATION.md:369` @ 47f489d57a9ddae6c0ce6377814aa52a04db9fb5 sha256:c001976c274f1ae6caa0cc5732204881d3efb6f0946b5c8b932f3322011966b8. The line states what a choice not taken would have added: the narrow reading of OPEN-H1. The choice taken is the other one, by the human's approval of ADV-2026-11-23-34 on 2026-11-26, as ADR-016 Amendment 3's acceptance line cites it (`state/directives/2026-11-26-the-humans-message-adv-2026-11-23-34-and-adv-2026-11-26-01-approved-two-additions-release-v0-2-into-main-once-the-architect-reads-what-assumes-main-two-text-id-lab-facts.md`), broad; its tests are on main by name: N-3 `a_repeating_integer_id_is_scanned_again_then_set_aside` and N-4 `a_negative_integer_id_is_set_aside_after_its_scan`.
4. **Line 370 is superseded:** `governance/forms/frontends/TEXT-ID-OPENS-FOR-THE-SESSION-BY-ROW-POSITION-PREREGISTRATION.md:370` @ 47f489d57a9ddae6c0ce6377814aa52a04db9fb5 sha256:6130e7a3b6e4926efa0f0817607329e0cf2c051beb1f31ccafd7232871b289ee. The line states what a choice not taken would have added: N-3′ of the narrow reading of OPEN-H1. The choice taken is the other one, by the human's approval of ADV-2026-11-23-34 on 2026-11-26, as ADR-016 Amendment 3's acceptance line cites it (`state/directives/2026-11-26-the-humans-message-adv-2026-11-23-34-and-adv-2026-11-26-01-approved-two-additions-release-v0-2-into-main-once-the-architect-reads-what-assumes-main-two-text-id-lab-facts.md`), broad; its tests are on main by name: N-3 `a_repeating_integer_id_is_scanned_again_then_set_aside` and N-4 `a_negative_integer_id_is_set_aside_after_its_scan`.
5. **Line 383 is superseded:** `governance/forms/frontends/TEXT-ID-OPENS-FOR-THE-SESSION-BY-ROW-POSITION-PREREGISTRATION.md:383` @ 47f489d57a9ddae6c0ce6377814aa52a04db9fb5 sha256:98c0551460f30fddd03d59c59fbebe136258e448b5c420e0da8b2719fef7a6c2. The line states what a choice not taken would have added: K-7′ of C4 under OPEN-H2. The choice taken is the other one, by the human's approval of ADV-2026-11-23-34 on 2026-11-26, as ADR-016 Amendment 3's acceptance line cites it (`state/directives/2026-11-26-the-humans-message-adv-2026-11-23-34-and-adv-2026-11-26-01-approved-two-additions-release-v0-2-into-main-once-the-architect-reads-what-assumes-main-two-text-id-lab-facts.md`), C2; its test is on main by name: K-7 (C2) `a_project_saved_after_a_set_aside_open_refuses_on_reopen_and_opens_only_when_asked_again`.
6. **Line 1380 takes no pin** (ADV-2026-12-11-12): its test is PR 371's, on that branch. The node stays in progress and goes done in the records commit after PR 371's merge, if the checker then passes.
