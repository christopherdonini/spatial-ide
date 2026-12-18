**A lead, not gate evidence:** by the human's two messages of 2026-12-18 on the second and third batches (`state/directives/2026-12-18-the-humans-message-the-second-batch-of-platform-runs-are-leads-the-wide-decimal-reproduced-g-vi-has-no-node.md`, `state/directives/2026-12-18-the-humans-second-message-on-the-platform-runs-the-wide-decimal-decided-before-the-tag-a-run-an-assessment-one-question.md`) and the advisor's rulings ADV-2026-12-18-35 item 2 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-35-the-second-batch-of-platform-runs-leads-g-vi-gets-a-node-the-wide-decimal-s1-v0-2s-items-104-and-105.md`) and ADV-2026-12-18-37 item 2 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-37-the-wide-decimal-decided-before-the-tag-a-run-at-release-v0-2-and-main-and-the-architects-assessment.md`), these reports are filed as consults in the way of the day's first batch, and no merge, gate or build waits for them; each is a lead.
*Custodian's filing note (2026-12-18): a Claude Platform session's report, filed under that message and that ruling; a reading and not Authority. A run of the third batch, filed the same way with no further ruling by ADV-2026-12-18-35 item 2; it reports no fault of the app. It was read for a personal matter before filing (ADV-2026-11-26-07) by a script's screen for the kinds that ruling names and for names, accounts, addresses, paths and figures of the laptop, with every line the screen flagged read, and by a search for the words ADV-2026-12-18-35 item 2 names; none was a personal matter. Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-18/PRE-READ-C-WHERE-A-DISCLOSURE-LABEL-COULD-LIVE-2026-12-18.md` (27403 bytes, sha256 736288e79ed00dc4aedb37571a508903e03c66ca46ec2affb5e6e2fbe804361e; modified 2026-12-18T17:10:16Z), named in that folder's INDEX.md as run 10: session sesn_01QECr5pHH1nRAwYxMuEjBsc, agent spatial-ide-drift-sweeper (claude-fable-5-2, effort high), US$ 4.31 of a US$ 9.00 limit, 635 s active, ended on end_turn; the INDEX.md as it stood at filing: 5663 bytes, sha256 3153571a33e38622d722732437aea8413514a129f7f27190e27546aed4734035, modified 2026-12-18T17:17:15Z, which also names a handoff file written by the Cowork chat, not filed here.*

---

# Pre-read C: where a disclosure label could live, 2026-12-18 (Cowork chat)

Provenance. An independent agent on the Claude Platform (claude-fable-5-2, effort high; agent `spatial-ide-drift-sweeper` version 2, system prompt replaced for the session (SYSTEM-OVERRIDE-READ in REQUESTS.md)) cloned the public repository in a fresh cloud sandbox and worked at the commits its first lines name (main was efa079a6 when the first batch of the day started; the report names the commit it checked out). It changed nothing outside its sandbox, pushed nothing, opened nothing. The Cowork chat started the session (sesn_01QECr5pHH1nRAwYxMuEjBsc) through the platform API at 2026-12-18T16:50Z at the human's request and fetched the agent's final message verbatim; nothing below the rule is edited. The session ended on `end_turn`: cost US$4.31 of a US$9.00 limit, 635 active seconds, 1 agent message(s) of which the last is filed. The request is in `REQUESTS.md` (run 10). The report below the rule: 26267 bytes, sha256 f7b908ea9ebbcffaa5189cfa1055be0414dd221fc0b156a2cd6ba6017071690e. It is a reading and a lead, not a gate and not a ruling.

---

**Commit read: 23048f316071c426bea52956589e836451c2a300 (head of main). Every citation below is at this commit, written `@ 23048f3`.**

# Pre-read: where a disclosure label could live

Marks: **(C)** confirmed by reading the cited lines; **(C-search)** confirmed by a search that found nothing; **(S)** only suspected. I built and ran nothing, and I decide nothing.

## The short version

- **Classification of data does not exist today.** Your quick search was right. (C-search)
- **Closest precedent:** the licence terms a file declares. The engine reads them from the file, the wire and the bundle carry them, and a `forbidden` redistribution term already refuses an export. (C)
- **The permission boundary covers one act:** export of a bundle. At least six built routes carry data, or text derived from data, outside it with no audit record. (C)
- **Every label location is a change of shape** under ADR-036's own rule. Reserving by name, as was done for the coordinate epoch, costs one appended paragraph. (C)
- **The audit reader would survive a new member; the project's own rule would not let it pass silently.** (C)

## Three things kept apart, and where the documents blur them

1. **Permission is defined by effect class.** "the permission system (09) gates class 3" (`docs/adr/ADR-006-lineage-undo-side-effects.md:26 @ 23048f3`); grants authorise "class-3 operation kinds" (`kernel/src/permission/grant.rs:45-52 @ 23048f3`). So "what may leave" is read today as "what is class 3". A save of a project is not class 3, yet it writes data-derived text to a folder. (C)
2. **A data property is refused in permission words.** The licence refusal says "docs/09 gates irreversible external side effects; this is one it does not permit" (`kernel/src/publish/error.rs:349-353 @ 23048f3`). (C)
3. **"Class" already means two things in one audit line:** `class` (the ADR-006 class) and `residual_classes` (redaction classes) (`kernel/src/permission/audit/record.rs:213,225 @ 23048f3`; `kernel/src/permission/audit/log.rs:90-96 @ 23048f3`). A third meaning would collide. (C)
4. **A sensitivity word sits inside a dataset name.** "A grant for `parcels` must not authorize publishing byte-identical data as `internal-parcels`" (`kernel/src/permission/grant.rs:118-119 @ 23048f3`). (C)
5. **`portability_policy` and `withheld` sound like labels and are not.** The first says whether bytes travel with the project (`docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md:83-92 @ 23048f3`); the second withholds steps of a recipe when sharing (same file, `:133,150 @ 23048f3`). (C)
6. **docs/09's grant list** mixes object ("read dataset A"), act ("cannot export") and destination ("network only to domain Y"). All are properties of a client; none is a property of the data (`docs/09_Security_and_Privacy.md:11-21 @ 23048f3`). (C)
7. **"Every action … is attributable and logged"** (`docs/09_Security_and_Privacy.md:5 @ 23048f3`) meets "A user is never named" in a step (`docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md:136 @ 23048f3`). A recorded lowering act needs a "who"; today the step record cannot hold one and the audit holds an unauthenticated OS name. (C)

## 1. What exists

**Classification of data: none.** (C-search)
- I searched docs/, the ADRs, `kernel/src`, `engine/src`, `protocol/skp`, `renderer/src` and the shell sources for sensitiv-, classif-, confidential, restricted, disclosure, personal data, PII and privacy.
- Every hit has another meaning: classifying errors, UI disclosure toggles, the "unrestricted" first look.
- `docs/09_Security_and_Privacy.md:63 @ 23048f3` lists what is "To be specified": retention, allowed domains, licensing and attribution. Classification is not on it. (C)

**Nearest existing structures.** (C)
- **Licence declared by the file.** Read verbatim and uninterpreted (`engine/src/dataset.rs:194-208 @ 23048f3`), in the same footer read as the `geo` key (`engine/src/dataset.rs:399-404 @ 23048f3`). It is on the wire in `describe` (`protocol/skp/src/v0/commands.rs:282-289,302 @ 23048f3`). In the bundle it is a claim carrying its claimant: `not-declared`, `declared-by-source`, `declared-by-operator` (`docs/adr/ADR-017-static-bundle-format-and-publish-semantics.md:420-430 @ 23048f3`). A `forbidden` term refuses the export (`engine/src/dataset.rs:204-206 @ 23048f3`; `kernel/src/publish/error.rs:62-66 @ 23048f3`).
- **A propagation rule of the same shape.** "a derived output's grade is the weakest among its inputs" (`docs/adr/ADR-005-resource-identity-reproducibility.md:20 @ 23048f3`).

**The boundary.** (C)
- Order: preflight, intent record, grant check, approval, grant check again, operation, outcome record (`kernel/src/permission/boundary.rs:4-19 @ 23048f3`).
- One operation kind, `Publish` (`kernel/src/permission/grant.rs:50-52 @ 23048f3`).
- Refusals before the intent record leave no record at all, including every preflight refusal (`kernel/src/permission/boundary.rs:39-60 @ 23048f3`).

**The grant, whole.** (C) `operation`, `source` (dataset name and content hash), `destination` (exact path or direct child of a folder), `granted_by` (kind and id), `granted_at`, `lifetime`, `granted_at_wall` (`kernel/src/permission/grant.rs:124-128,140-148,228-240 @ 23048f3`).
- The only principal kind is an unauthenticated OS user (`kernel/src/permission/grant.rs:62-71 @ 23048f3`).
- Grants die with the process (`kernel/src/permission/grant.rs:360-361 @ 23048f3`).
- ADR-024 is still Proposed (`docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md:3 @ 23048f3`).

**The approval.** (C)
- `ApprovalPrompt` fields: `operation`, `class`, `reversibility`, `source_name`, `source_content_hash`, `style_hash`, `destination_display`, `confirmation_phrase`, `grantor`, `grant_remaining_s` (`kernel/src/permission/approval.rs:87-105 @ 23048f3`).
- In the app, since 2026-12-10, the approval is the accept click on the Save picker; the command line keeps the typed phrase (`docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md:318-326 @ 23048f3`).

**What an export shows the user today.** (C)
- Shown: the row scope, the filter sentence when a filter is on, the columns, what will be written, plain class words. Under details: the class line, style hash, grantor and source hash (`frontends/shell/src/publish/PublishPanel.tsx:649-656 @ 23048f3`; fields at `frontends/shell/src-tauri/src/publish.rs:203-219 @ 23048f3`).
- The host binds the export to a digest of dataset name, row scope, filter flag, columns and style hash (`frontends/shell/src-tauri/src/publish.rs:322-328 @ 23048f3`).
- Nothing about the data's licence or sensitivity is shown.

**The two audit records, whole.** (C) Schema tag `spatial-audit/1` (`kernel/src/permission/audit/record.rs:52 @ 23048f3`).
- **Intent, 14 keys:** `schema`, `attempt`, `phase`, `at`, `operation`, `class`, `reversibility`, `principal_kind`, `principal_name`, `source_name`, `source_content_hash`, `destination`, `style_hash`, `residual_classes` (`kernel/src/permission/audit/record.rs:207-228 @ 23048f3`).
- **Outcome, 16 keys:** `schema`, `attempt`, `phase`, `at`, `outcome`, `error_kind`, `grantor_kind`, `grantor_name`, `grant_lifetime_s`, `grant_remaining_s`, `approval_route`, `operation_digest`, `manifest_hash`, `rows`, `partitions`, `residual_classes` (`kernel/src/permission/audit/record.rs:244-271 @ 23048f3`).
- `error_kind` is a variant name, never a message, because a message "interpolates its inputs" (`kernel/src/permission/audit/record.rs:147-153 @ 23048f3`).
- The log rotates at 8 MiB and deletes the oldest of 4 generations (`kernel/src/permission/audit/log.rs:58-59 @ 23048f3`). Retention is unspecified (`docs/09_Security_and_Privacy.md:63 @ 23048f3`).

## 2. Every way data leaves, or could

| Route | State | Passes the boundary today | Audit record | Cite (`@ 23048f3`) |
|---|---|---|---|---|
| Exported bundle, app | Built | Yes | Intent and outcome; none for a preflight refusal or a taken name | `kernel/src/permission/boundary.rs:321-463`; `docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md:322` (C) |
| Exported bundle, `publish-bundle` | Built | Yes | Yes | `kernel/src/permission/approval.rs:19-29` (C) |
| Snapshot of data | Reserved by name only; no plan node id contains "snapshot" | Not applicable | Not applicable | `docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md:92,227` (C; plan C-search) |
| Saved project | Built; `save_project` is an SKP command and the client names the folder | No | None | `protocol/skp/SKP-V0.md:1151`; `kernel/src/project/store.rs:27,67` is the only permission reference in the module (C-search) |
| Copy from the table or inspector | No copy feature; values are drawn as text | No | None | `frontends/shell/src/feature/FeatureTab.tsx:82`; ordinary select-and-copy probably works (S, not run) |
| Console | Built; shows each request as its JSON, with a Copy button to the clipboard; no persistence found | No | None | `frontends/shell/src/console/ConsolePanel.tsx:144-156`; `frontends/shell/src/console/render.ts:13-17` (C). That a filter's text appears there is (S) |
| Session log file | Built; `session-<time>.log`; takes page error text; only the session token is redacted; no length bound | No | None | `frontends/shell/src-tauri/src/state.rs:21-58,66`; `frontends/shell/src/diagnostics/errorHandlers.ts:60,66` (C) |
| Session history and recovery files | Built; on the machine; hold steps; `locations.json` holds an absolute path; kept after a crash | No | None | `docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md:207,209` (C) |
| Audit log itself | Built; holds dataset name, OS user name, normalised destination, hashes, row count | Not gated; refuses to sit inside a bundle | It is the trail | `kernel/src/permission/audit/record.rs:126-163`; `kernel/src/permission/boundary.rs:343-355` (C) |
| Refusal and error messages | Built; some quote file text, a path, or the engine's own text | No | Variant name only | `kernel/src/publish/error.rs:349-353`; `engine/src/stream.rs:2636-2647`; `frontends/shell/src/ErrorBanner.tsx:33` (C) |
| Printing; SVG, PDF, GeoJSON export | Planned, post-1.0; no print code found | Not applicable | Not applicable | `docs/03_UX.md:48` (C; code C-search) |
| To a model | Specified only; unscheduled; not licensed by ADR-024 | Not applicable | Not applicable | `docs/04_AI_and_MCP.md:9-12`; `governance/PLAN.yaml:1961-1966`; `docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md:272-274` (C) |
| Plugin as a protocol client | Specified only; unscheduled | Not applicable | Not applicable | `docs/12_Plugin_Runtime.md:5,9`; `governance/PLAN.yaml:1979-1984` (C) |
| Notebook | Specified only; unscheduled | Not applicable | Not applicable | `docs/13_Workflow_IR_and_Notebooks.md:9`; `governance/PLAN.yaml:1943-1948` (C) |
| *Added:* local data-plane socket | Built; loopback, token-gated; "not a boundary against local processes" | No | None | `docs/09_Security_and_Privacy.md:32-43` (C) |
| *Added:* an export's copy of its steps | Specified; storage left to piece 2; no writer found | Not applicable | Not applicable | `docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md:211-213` (C; code C-search) |
| *Added:* derived tier files in the app cache | Engine code exists; no command builds one | No | None | `engine/src/lod.rs:9-14`; `kernel/src/skp.rs:2420` (C) |

**Does the project file hold data-derived text? Yes.** (C)
- Filter predicate, and each clause "byte for byte as typed" (`docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md:246-247 @ 23048f3`; `kernel/src/project/file.rs:82-95 @ 23048f3`).
- Style document with the match column and each `when` value (`docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md:175,248 @ 23048f3`).
- Map centre and zoom (`:249`); field names and types in steps (`:138,177`); a project-relative path when the data is inside the folder (`:95,100`).
- Never an absolute path, OS user name or credential (`:59`).
- The ADR itself says "A project file arrives from another person as often as from this machine" (`:60`).

## 3. Where a label could live

ADR-036's rule: closed key sets, "a reader refuses an unknown key", and "a change of shape increments the version" (`docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md:56,64 @ 23048f3`). (C)

| Place | Existing structure that would carry it | Change of shape? |
|---|---|---|
| Dataset entry, new member | `{"resource","observed","admission"}` (`:81`), written in the licence's claim-with-claimant form | Yes, version step |
| Inside `admission` | Claims the open was admitted under, recorded "without attribution" (`:113-115`) | Yes; and a lowering needs attribution, which this member excludes |
| Seventh member of `resource` | ResourceRef has "exactly the six members the bundle writes … and no seventh" (`:83`) | Yes, and it changes the bundle format too |
| Reusing `portability_policy` | Closed value set in version 1 (`:92`) | Yes, and it overloads another meaning |
| Column | None in the project file. Columns appear only as `{"name","type"}` in a step (`:138`) and as `FieldInfo` on the wire, which refuses unknown fields (`protocol/skp/src/v0/commands.rs:249-261 @ 23048f3`; `protocol/skp/SKP-V0.md:312 @ 23048f3`) | Yes, in the file and in the protocol version |
| Step's result | None. A step records an intent on an input (`:127-141`); "processing steps (none exist yet)" (`:185`) | Yes if stored. Not if always computed from the inputs' labels and the lowering steps |

**Declared by the file, or stated by the user.** (C)
- A file's declaration could be read where the licence keys are read (`engine/src/dataset.rs:399-404 @ 23048f3`).
- A user's statement has the `declared-by-operator` form, with `by` and `at` (`docs/adr/ADR-017-static-bundle-format-and-publish-semantics.md:430 @ 23048f3`).
- When source and operator both declare a licence, the code refuses rather than resolves (`kernel/src/publish/error.rs:68-70 @ 23048f3`). A label rule needs its own answer here.

**The lowering act as a step.** (C)
- A new registered action raises `actions`, not `version`. An older reader keeps it byte for byte and never merges it (`docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md:65 @ 23048f3`).
- The five `kind` words are a closed list (`kernel/src/session_history.rs:1137 @ 23048f3`) and none fits. A new kind is a change of shape.
- The collapse rules would have to exempt it: "A run that returns to its starting value disappears" (`docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md:166 @ 23048f3`).

**Can it be reserved by name, as the coordinate epoch was? Yes.** (C)
- The epoch's reservation is one bullet (`docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md:226 @ 23048f3`). It does three things: names the fact, says "a version-1 file's silence is not a statement", and says adding it is a version step that a version-1 reader refuses.
- Cost: one appended note to an Accepted ADR, which is append-only (`CLAUDE.md:7 @ 23048f3`). No code, no version step.
- What it commits: the name, the meaning of silence, and the version-step route.
- The version-step route has one useful property here: an older app refuses a labelled project instead of opening it and exporting it unlabelled.
- A bundle is in the same position. Version 1's one schema exception is spent (`docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md:55-57 @ 23048f3`), so a label in a manifest belongs to bundle version 2.

## 4. Propagation under "the strictest of the inputs"

| Operation | State | Output label |
|---|---|---|
| filter (`filter.apply`) | Registered | The input's. A subset is not lower. |
| style (`style.set`) | Registered | The input's. A match style lists category values, so the style document carries the label of the column it lists. |
| selection | Not a step, not saved (`docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md:161,252 @ 23048f3`) | The input's. |
| export | Built | The strictest of what is written: the dataset or, with column labels, the published columns; the style; later, the copy of the steps. |
| join | Not built | The strictest of both sides. Per column, each keeps its source's label; the matched row set carries the stricter. |
| mask | Not built | As a clip by a shape: the stricter of data and mask, because the mask's outline shows. As hiding values: a candidate lowering, so only by the explicit act. I could not tell which is meant. |
| aggregate | Not built | The strictest of the inputs; the rule says aggregation never lowers. |

**Gap:** I did not find joins, masks or aggregates as plan nodes. `governance/PLAN.yaml` has no hit for "spatial join", "masks" or "aggregates" (C-search). The nearest text is `docs/03_UX.md:6`, `docs/05_Data_Engine.md:9,87` and `docs/adr/ADR-021-row-filter-on-viewport-query.md:172` (`@ 23048f3`).

**The hard cases, and where each is today.**
- **A count.** In `describe` (`protocol/skp/src/v0/commands.rs:264-269 @ 23048f3`), and written to disk as `rows` in every successful audit outcome (`kernel/src/permission/boundary.rs:449 @ 23048f3`). (C) So the audit log already holds a figure derived from the data.
- **An extent.** `describe`'s extent is always null in v0 (`protocol/skp/src/v0/commands.rs:271-280 @ 23048f3`). The project file's `view` centre and zoom say where the data is (`docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md:249 @ 23048f3`). (C) The bundle manifest's `bounds` (`docs/adr/ADR-017-static-bundle-format-and-publish-semantics.md:309 @ 23048f3`). (S, context not read)
- **A legend or style listing category values.** The project file's `workspace.style` and each `style.set` step (`docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md:175,248 @ 23048f3`); the legend on screen (`frontends/shell/src/style/Legend.tsx:14 @ 23048f3`); the bundle's style (`docs/03_UX.md:41 @ 23048f3`). The audit holds only its hash. (C)
- **A filter predicate with a literal.** The project file, the lineage file and the session history (`docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md:174,246-247 @ 23048f3`); the tests' own example is `zone = 'civic'` (`kernel/src/session_history.rs:1927 @ 23048f3`). (C) Never in a version-1 bundle, since a filtered export is refused (`docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md:219-222 @ 23048f3`). (C)
- **An error message quoting a value.** The licence refusal quotes the file's own string (`kernel/src/publish/error.rs:349-353 @ 23048f3`). Engine query failures keep the engine's text, except the out-of-range class, which got a fixed detail (`engine/src/stream.rs:2636-2647 @ 23048f3`). (C) A proposed plan node says other details repeat a slice of the composed SQL and leaves the decision to the human (`governance/PLAN.yaml:3546-3547 @ 23048f3`). (C) Page errors reach the session log file (`frontends/shell/src/diagnostics/errorHandlers.ts:60,66 @ 23048f3`). (C) Which engine errors take that path: (S).
- **A file name.** The dataset name is the file's stem (`frontends/shell/src-tauri/src/publish.rs:1088-1093 @ 23048f3`). It goes into the audit intent on disk (`kernel/src/permission/boundary.rs:366 @ 23048f3`), the grant scope and the bundle's logical URI (`kernel/src/permission/grant.rs:347-350 @ 23048f3`), and the recovery offer (`frontends/shell/src/project/RecoveryOffer.tsx:35,118 @ 23048f3`). (C)

## 5. Reaching the approval and the audit

**Exists.** (C)
- A prompt built as plain strings, so that a future protocol request is "a *transcription* of this struct" (`kernel/src/permission/approval.rs:82-85 @ 23048f3`).
- A summary bound by digest (`frontends/shell/src-tauri/src/publish.rs:322-328 @ 23048f3`). A label line would have to enter that digest, or the label shown is not the label held to.
- A link from a step to an audit record, in the format (`docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md:141 @ 23048f3`).

**Absent.** (C)
- Any label field on the prompt, the summary, the intent or the outcome.
- Any record for an act other than an operation attempt. The intent requires a destination, a source hash and a style hash (`kernel/src/permission/audit/record.rs:126-139 @ 23048f3`), so it cannot say "label lowered from X to Y, by whom, why".
- An authenticated "who" (`docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md:231-234,279 @ 23048f3`).
- A producer of the step-to-audit link: only two actions are registered and export is not one (`kernel/src/session_history.rs:54,979-986 @ 23048f3`).

**Can the audit schema take a new member without breaking a reader?**
- **The reader: yes.** It reads by key and ignores the rest (`kernel/src/permission/audit/reader.rs:186-222 @ 23048f3`). It shows an unknown route or error kind as itself (`:243-252,258-260`). (C)
- **The reader breaks visibly on two things:** another schema tag, and another `phase` word. Each such line is reported CORRUPT (`kernel/src/permission/audit/reader.rs:100-108,142-146 @ 23048f3`). (C)
- **The project's rule: not silently.** The key sets are pinned by a test (`kernel/src/permission/audit/record.rs:318-344 @ 23048f3`). ADR-024 allowed its two widenings because "the outcome record's 16 keys are unchanged" and only "as long as nothing outside this log's own writer and its own reader reads it" (`docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md:180-195,324 @ 23048f3`). (C)
- **Old lines stay.** Generations "coexist in one file forever" (`kernel/src/permission/audit/record.rs:47-51 @ 23048f3`), so lines without the member remain and absence needs a meaning. (C)
- **One document differs from the code.** ADR-024 and `record.rs` say this crate's reader is not tolerant of an unrecognised `approval_route` (`docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md:185-186 @ 23048f3`; `kernel/src/permission/audit/record.rs:91-92 @ 23048f3`). The reader's fallback arm shows it as itself (`kernel/src/permission/audit/reader.rs:251 @ 23048f3`). (C) That the sentence predates the reader: (S).

## 6. The smallest decisions worth taking now

| # | Decision | Why later costs more | Touches |
|---|---|---|---|
| 1 | Reserve the label by name in ADR-036, in the epoch's three sentences | Version-1 files accumulate; without the sentence, silence gets read as "public" | One appended note to ADR-036 |
| 2 | State once that no label is its own state, never "public" | Every project file, audit line and bundle written meanwhile must be interpreted after the fact | One sentence in docs/09 |
| 3 | Fix the three words: grant (who may act), effect class (what kind of effect), label (how sensitive); keep "class" off the third | Names get baked into audit keys, protocol fields and screen strings; "class" is already used twice | Wording in docs/09 |
| 4 | Keep one list of routes out, which each new route must join | "One policy and one audit trail" needs the inventory; six built routes are already outside the boundary; each unlisted one is a retrofit | A table in docs/09; later a check |
| 5 | Say how the audit schema grows (a member within `/1`, or `/2`) while ADR-024 is still Proposed | After acceptance it is amendment-only; the file is append-only; the widening so far rests on "no external reader" | ADR-024's text |
| 6 | Let the label ride version steps already coming: the project format's next one (Snapshot, epoch, analysis settings) and bundle version 2 | Otherwise one extra version step per format, for the label alone | A line in each of those designs |
| 7 | Say whether predicates, style cases and file names count as derived from the data, before the export's copy of its steps and the sharing defaults are designed | A shipped default that sends literals out with a bundle | The forms for pieces 2 and 5 (`docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md:213,222 @ 23048f3`) |
| 8 | Weigh the open question on engine error text with labels in mind | It is already waiting for the human; deciding it twice costs a round | `governance/PLAN.yaml:3546-3547 @ 23048f3` |

**Safe to wait** — nothing built today forecloses any of these:
- the levels and how many;
- dataset-level or column-level (reserve both by name);
- the file's metadata key;
- who may authorise a lowering (there is no authentication to build on);
- the shape of the lowering record;
- the propagation engine (no join, mask or aggregate exists);
- enforcement for model, plugin and notebook (none built);
- screen design;
- audit retention.

## 7. Questions for the maintainer

1. Is an unlabelled dataset "not stated", or public?
2. Dataset-level first, with column-level reserved by name?
3. May a user lower a label the file itself declares, or only through the recorded act?
4. Does saving a project count as data leaving the application?
5. Which of these inherit the label: predicates, style cases, counts, extents, file names?
6. Is the audit log itself labelled data, given it holds names, a user name and row counts?
7. Is a lowering recorded in the project's steps (it travels), in the machine's audit log (it rotates away), or both, linked?
8. Until there is authentication, is "the OS user at the keyboard" enough to authorise a lowering?
9. Does "mask" mean a clip by a shape, or hiding values?
10. Does the screen count as a way out (copy, screenshot), or does the rule start at files and wires?
11. Is the local data-plane socket inside the application for this rule?
12. Does the rule reach caches and machine stores (tier files, session history, `locations.json`)?
13. Where is the list naming joins, masks and aggregates? I did not find it at head.

## Gaps in this read

- **Not read whole:** ADR-017, ADR-021, ADR-022, ADR-023, ADR-027; docs/02, 05, 08, 14; `SKP-V0.md`; `kernel/src/project/mod.rs`; `recovery.rs`; the console recorder.
- **Searched for terms only, not read:** `governance/AUTONOMY.md`, `PRECEDENTS.md` and `DECISIONS-PENDING.md`.
- **Not searched for prior discussion:** state/ and governance/forms/.
- **Not run:** anything.
- I stopped at about the cost guide. No file was written to the outputs folder; this message is the report.