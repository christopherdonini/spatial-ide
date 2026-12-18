**A lead, not gate evidence:** by the human's two messages of 2026-12-18 on the second and third batches (`state/directives/2026-12-18-the-humans-message-the-second-batch-of-platform-runs-are-leads-the-wide-decimal-reproduced-g-vi-has-no-node.md`, `state/directives/2026-12-18-the-humans-second-message-on-the-platform-runs-the-wide-decimal-decided-before-the-tag-a-run-an-assessment-one-question.md`) and the advisor's rulings ADV-2026-12-18-35 item 2 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-35-the-second-batch-of-platform-runs-leads-g-vi-gets-a-node-the-wide-decimal-s1-v0-2s-items-104-and-105.md`) and ADV-2026-12-18-37 item 2 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-37-the-wide-decimal-decided-before-the-tag-a-run-at-release-v0-2-and-main-and-the-architects-assessment.md`), these reports are filed as consults in the way of the day's first batch, and no merge, gate or build waits for them; each is a lead.
*Custodian's filing note (2026-12-18): a Claude Platform session's report, filed under that message and that ruling; a reading and not Authority. By ADV-2026-12-18-35 item 8 it is filed and nothing is ordered on it. It was read for a personal matter before filing (ADV-2026-11-26-07) by a script's screen for the kinds that ruling names and for names, accounts, addresses, paths and figures of the laptop, with every line the screen flagged read, and by a search for the words ADV-2026-12-18-35 item 2 names; none was a personal matter. Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-18/PRE-READ-RUNNING-THE-RECORD-AGAIN-2026-12-18.md` (29010 bytes, sha256 c739e9f18e56459765261fd43a5f2eed4a5bbb1bdbf5afe11e1936bf7ceec243; modified 2026-12-18T16:34:56Z), named in that folder's INDEX.md as run 7: session sesn_01HomzUf3JwiFyo9z6mwmg53, agent spatial-ide-drift-sweeper (claude-fable-5-2, effort high), US$ 6.47 of a US$ 14.00 limit, 675 s active, ended on end_turn; the INDEX.md as it stood at filing: 5663 bytes, sha256 3153571a33e38622d722732437aea8413514a129f7f27190e27546aed4734035, modified 2026-12-18T17:17:15Z, which also names a handoff file written by the Cowork chat, not filed here.*

---

# Pre-read: running the record of steps again on the next version of a file, 2026-12-18 (Cowork chat)

Provenance. An independent agent on the Claude Platform (claude-fable-5-2, effort high; agent `spatial-ide-drift-sweeper` version 2, system prompt replaced for the session (SYSTEM-OVERRIDE-READ in REQUESTS.md)) cloned the public repository in a fresh cloud sandbox and worked at the commits its first lines name (main was efa079a6 when the first batch of the day started; the report names the commit it checked out). It changed nothing outside its sandbox, pushed nothing, opened nothing. The Cowork chat started the session (sesn_01HomzUf3JwiFyo9z6mwmg53) through the platform API at 2026-12-18T15:52Z at the human's request and fetched the agent's final message verbatim; nothing below the rule is edited. The session ended on `end_turn`: cost US$6.47 of a US$14.00 limit, 675 active seconds, 1 agent message(s) of which the last is filed. The request is in `REQUESTS.md` (run 7). The report below the rule: 27848 bytes, sha256 71dd438a54c6ebde5493f407bc5c85837c2370f77bb62a0ee432b263f3ad2378. It is a reading and a lead, not a gate and not a ruling.

---

Commit checked out: `fa36dc4591a1fa8702b176bad8ab2c9d4e14c490` (head of `main`, 2026-12-18).

# Pre-read: what the step record holds, and what a re-runnable method would need

Nothing was built, run or changed. Every cite is `path:line @ fa36dc4`. Each finding is marked **[read]** (confirmed by reading the code or document) or **[suspected]** (reasoned, not confirmed). I decide nothing; options and questions are at the end.

## The short version

1. **Nothing lasting holds steps today.** Steps go to a session history on the machine, which a normal close deletes. No lineage file is written: a save writes `not-kept` and refuses a project that records one. What survives a close is the project file's `workspace` (final filter, clauses, style, view) and the dataset entry. [read] (`kernel/src/session_history.rs:13-14`, `kernel/src/project/mod.rs:346,357`, `KNOWN-LIMITATIONS.md:455,553 @ fa36dc4`)
2. **Two actions are recorded, `filter.apply` and `style.set`.** Of the job's seven steps, three make a record. Open, select and inspect, and export make none, and graduated classes are neither built nor specified. [read]
3. **`dependencies` is written on every step and never compared with a dataset.** The reader checks its shape only. Every refusal today comes from admitting the filter or style again against the live file, not from the record. [read] (`kernel/src/session_history.rs:831-861,1015-1038`; recovery reads `intent` only, `kernel/src/recovery.rs:972-990 @ fa36dc4`)
4. **`data.identity.observed` cannot be what decides a re-run.** It differs on every new version of a file, so it either refuses everything or is only a notice. Today it is a notice. [read] (`kernel/src/dataset_ref.rs:321-349`, `frontends/shell/src/project/reopenNotices.ts:34 @ fa36dc4`)
5. **The silent cases are few and specific:** a unit change, a recorded CRS assertion applied again, a renamed category value, new categories folding into "Other", fixed class breaks, a view box over moved data, and hand-picked ids.

Corrections to the task's summary, each checked:

- **The brief.** Section 10 of the migration plan is no longer B2's brief. `state/directives/B2-BRIEF-2026-10-07.md:3` replaces it, and `governance/PLAN.yaml:1901` says so. On these points the two agree. [read]
- **A governing document not named.** `docs/13_Workflow_IR_and_Notebooks.md:9,17` governs replay: "The IR — not the notebook file — is what lineage stores and replay executes"; "Replay = re-execute the IR against pinned inputs". ADR-036 reserves replay for pure transformations (`ADR-036…md:188`). [read]
- **"A quantity with its unit".** The only one in a registered action is the outline width in `px` (`ADR-036…md:175`, `kernel/src/session_history.rs:743`). A filter's numbers sit inside the predicate text with no unit. [read]
- **"Fields by name and type".** Only the fields the step itself names are listed, not the dataset's schema (`ADR-036…md:177`, `kernel/src/session_history.rs:835-840`). [read]
- **ADR-024.** It is still Proposed, and the approval dialog is gone from the app: the Save picker's accept is the approval. What is shown first is the row scope, whether the filter is included, the columns, and what will be written (`docs/adr/ADR-024…md:318-326`). [read]

## 1. What is built

**The path of a step** [read]

- **Made.** Two call sites only: `commitFilterChange` sends one `filter.apply` with the combined filter and no clause, and `handleStyleCommit` sends one `style.set` per changed property (`frontends/shell/src/App.tsx:1130-1140, 2286-2294`).
- **Queued.** First in, first out, one call in flight, at most 64 waiting. A step not sent or not confirmed is shown, never silent (`frontends/shell/src/workspace/stepRecorder.ts:19,44-86`).
- **Sent.** `record_step {skp, dataset, intent}` (`frontends/shell/src/skp/client.ts:153-155`, `frontends/shell/src-tauri/src/commands.rs:194-205`).
- **Stored.** `StepRecorder::record_step` admits the intent, builds `dependencies` and `observed`, mints the id and time, and appends one flushed line (`kernel/src/session_history.rs:301-349, 98-123`). The file is `<data dir>/spatial-ide/sessions/<record>/history.jsonl`, with the path in `locations.json` beside it. The header is written at the first step, not at open (`:327-333, 655-669`).
- **Read back, three ways.**
  - Recover after a crash returns the last intent for each of five keys (filter, fill colour, outline colour, fill opacity, outline width) and the difference words. The shell applies them (`kernel/src/recovery.rs:937-990, 1109-1126`; `frontends/shell/src/App.tsx:1324-1350`).
  - A save compares what the steps reach with the workspace before writing a saved-here mark (`kernel/src/session_history.rs:202-214`, `kernel/src/project/mod.rs:470,1339`).
  - A lineage reader exists (`kernel/src/session_history.rs:1766`), with no writer.

**Every action the shell offers** (from `frontends/shell/src/console/surfaceRegistry.ts:85-418` and `frontends/shell/src/layout/actionRegistry.ts:71-91`) [read]

| Action | Record | Intent, params, dependencies |
|---|---|---|
| Apply or Clear filter; `/filter`; add, toggle or remove a card | yes | `filter.apply`, `{"filter":{"predicate","dialect":"duckdb-expr/0"}}` or `{"filter":null}`; `fields` = the predicate's columns with Arrow types |
| Fill colour, fill opacity, outline colour, outline width; Reset that changes something | yes | `style.set`, `{"property","value"}`; `fields` empty |
| Colour by (category) | yes | `style.set`, `fillColor`, value `{"match":{column,cases,on_null,on_unmatched}}`; `fields` = the match column |
| One colour | yes | `style.set`, `fillColor`, a literal |
| Open GeoParquet, CRS assertion, identity declaration, open by row position | no | The first step's header carries the dataset entry with the assertion and the declared identity column. The row-position choice is recorded nowhere. |
| Save project, Open project, Recover, Discard | no | A save writes a mark line and the project file |
| Pan, zoom, Zoom to layer, Zoom to selection, resize | no | |
| Navigate/Select tool, selection mode, click-select, clear selection, inspect, pin | no | |
| Table scope, Table cancel | no | |
| Export interactive map (summary, export, cancel) | no | An audit record and the bundle's manifest, no step |
| Layout toggles, tabs, sections, splitters, dismissals, Console and Notices toggles | no | |
| Reset with nothing to change; a card change the shell does not send | no | |

Every step also carries, from the kernel: `id`, `parent`, `at`, `kind`, `effect` (always `workspace-mutation`), `actor` (always `user`), `dependencies.crs` and `geometry_types`, `data`, `scope` (always `layer`) and `links` (always empty) (`kernel/src/session_history.rs:864-887`). [read]

**ADR-036 specifies, not built** [read]

- The lineage file's writer, and compaction (the collapse rules are "ADR text only", `kernel/src/session_history.rs:976-978`).
- Any action of kind `scope`, `snapshot` or `export`; any link; any actor but the user; the `content_hash` form of `data.identity`.
- The export's copy of its steps, withheld lines, restore (`restored` is a mark "no product code writes", `kernel/src/recovery.rs:287`), and the Snapshot column.
- A step from a later vocabulary "shown as recorded by a later version": the code offers the whole record for Discard only (section 6).

**Built, not described in ADR-036** [read]

- Recovery reduces the history to the last intent per key; the ADR speaks only of the longest valid prefix.
- Clauses are not in a step, so a recovered filter returns as one clause (`KNOWN-LIMITATIONS.md:573`).
- Colour by derives its cases from at most the first 1,000 filtered features and keeps the first 12 values (`frontends/shell/src/style/categoryCases.ts:96-105`, `KNOWN-LIMITATIONS.md:530`). The step holds the cases, not how they were derived.
- The reference check at a reopen compares the CRS only when it was caller-asserted; a file's own declared CRS is not compared (`kernel/src/dataset_ref.rs:324-332`).
- Neither the ADR nor the code says what `dependencies` is for at read time.

## 2. The job, step by step

The example is my illustration: `parcels.parquet`, polygons, declared EPSG:2056, columns `area` (Int64), `canton` and `landuse` (Utf8).

**Open — no step.** Nothing is recorded until the first step, when this header is written:

```
{"format":"spatial-steps","version":1,"purpose":"session-history","project":{"state":"not-yet-saved","basis":"this session has not saved a project"},"actions":2,"datasets":[{"resource":{"logical_uri":"spatial://dataset/ref/<32 hex>","content_hash":{"state":"not-taken",…},"source_revision":{"state":"none-pinned",…},"locators":[{"kind":"machine-recorded","at":"spatial://dataset/ref/<32 hex>"}],"cache_status":"linked","portability_policy":"linked-live-file"},"observed":{"byte_size":…,"modified_ns":"…","footer_length":…,"footer_sha256":"<64 hex>"},"admission":{"crs_assertion":null,"identity":null}}],"lineage":null}
```

Not held: the file name, schema, row count, extent, or which identity tier the open took. [read] (`kernel/src/dataset_ref.rs:264-304`)

**Filter on a number — recorded.** The user types `area > 5000`:

```
{"step":{"id":"step_<32 hex>","parent":null,"at":"2026-12-18T10:00:00Z","kind":"data","effect":{"class":"workspace-mutation"},"actor":{"kind":"user"},"intent":{"action":"filter.apply","params":{"filter":{"predicate":"area > 5000","dialect":"duckdb-expr/0"}}},"dependencies":{"fields":[{"name":"area","type":"Int64"}],"crs":{"identifier":"EPSG:2056","provenance":"crs:declared","definition":"sha256:<64 hex>"},"geometry_types":["Polygon"]},"data":{"dataset":"spatial://dataset/ref/<32 hex>","identity":{"observed":{…}}},"scope":{"kind":"layer"},"links":[]}}
```

No unit for `5000`, and no count of rows matched. [read] The spelling `Int64` is [suspected] by analogy; a test confirms `Utf8` (`kernel/tests/session_history.rs:193`).

**Filter on text — recorded.** A second card `canton = 'VD'` gives a new step whose predicate is the combination, `(area > 5000) AND (canton = 'VD')`, with both fields listed (`frontends/shell/src/workspace/filterClauses.ts:35-40`). [read]

**Colour by category — recorded.**

```
"intent":{"action":"style.set","params":{"property":"fillColor","value":{"match":{"column":"landuse","cases":[{"when":"farmland","then":"#a6cee3"},{"when":"forest","then":"#1f78b4"},{"when":"residential","then":"#b2df8a"}],"on_null":"#9e9e9e","on_unmatched":"#616161"}}}},
"dependencies":{"fields":[{"name":"landuse","type":"Utf8"}],…}
```

Not held: that the cases came from a sample, under which filter, how many values were found, or how many fold into Other. [read] (`frontends/shell/src/style/styleConstants.ts:10-32`)

**Colour by graduated classes — not built, and not in the ADR.** `style.set`'s value is a colour or a match on a text column (`ADR-036…md:175`). The renderer refuses `interpolate` as an expression language and admits text match keys only (`renderer/src/style.rs:60-76`, `renderer/src/compiled.rs:231-238`). The plan lists rule-based symbology as later and not planned (`SHELL-MIGRATION-PLAN-2026-10-07.md:413`). The ADR gives one rule that would bind such a record: a quantity is `{"value","unit"}` (`ADR-036…md:137`). [read]

**Select a feature and read its attributes — no record.** In memory only: feature id to kept box, captured row and the filter in force (`frontends/shell/src/workspace/selection.ts:33-48`). It is never saved (`ADR-036…md:161,252`; `KNOWN-LIMITATIONS.md:447`). [read]

**Export the current view — no step.** [read]

- The request is `{"kind":"viewport-bbox","bbox":{xmin,ymin,xmax,ymax}}`, plain numbers with no CRS named, and never the filter (`frontends/shell/src-tauri/src/publish.rs:77-112`).
- The audit record holds the attempt id, source name and content hash, destination, style hash, rows and manifest hash, but not the box (`kernel/src/permission/audit/record.rs:126-163`).
- The bundle's manifest holds the box (`kernel/src/bundle/mod.rs:435-470`).
- From the ADR, a step would have kind `export`, effect `{"class":"external-side-effect","reversibility":"irreversible"}` and links `[{"rel":"audit-record","ref":<attempt id>,"held":"machine"}]`. Its coordinates would have to name their space, or the action "is not registered" (`ADR-036…md:134-141,163`). No export action or params are defined.

## 3. The next version of the file

Three premises [read]:

- **Nothing replays today.** Recover and Open project are the only paths that apply recorded work to a file. Both open whatever is at the path, name the differences in a notice, and go on.
- **Which steps can run from the record alone.** The two filters and the category colouring can: each step carries the whole value it sets (`stepRecorder.ts:10`). Open can on this machine. The other three cannot.
- **Refusals** below come from live re-admission unless I say "record".

**(a) Rows only.** Filters: same. Category colours: same mapping. But the record does not say whether the cases are fixed or meant to be derived again; derived again, they could differ silently. Missing: that intent.

**(b) Column renamed.**

- Filter: refused, unknown column (`engine/src/predicate.rs:277`); `dependencies.fields[].name` would also decide.
- Colour by: refused and said at a reopen (`frontends/shell/src/style/document.ts:245`, `reopenNotices.ts:109`).
- Colour by on Recover: the recovered match is applied with no such check that I found (`App.tsx:1329-1349`), and the features would draw as Other. [suspected]
- The file's own `id` renamed: the file opens by row position (`KNOWN-LIMITATIONS.md:70`). The record has no field for the identity tier, and the reference check compares only a declared mapping (`kernel/src/dataset_ref.rs:333-340, 383-388`). Missing: the tier.
- Another column taking the old name: nothing in the file can tell.

**(c) Type changed.**

- Integer to float: the filter is admitted and means the same (float against a literal, `engine/src/predicate.rs:2291`). A strict comparison of the recorded `type` would refuse it wrongly.
- A number stored as text: refused, `text_with_non_text` (`:1422-1424`).
- Text to dictionary-encoded text: a code comment says the pinned DuckDB never surfaces a dictionary type, so nothing changes [suspected]; if one surfaced, both the filter and Colour by refuse by name (`:1266-1274`; `renderer/src/compiled.rs:227-238`).

**(d) Unit changed.** The filter succeeds and means something else, with nothing said. Nothing knows a column's unit: `FieldInfo` holds name, type, nullable and projectable only (`protocol/skp/src/v0/commands.rs:251-262`). Missing: a unit the user states. Even then the new file says nothing, so a re-run can only show the stated unit and ask, or apply a declared plausibility check.

**(e) CRS changed.**

- Attribute filters and colours do not depend on it. No registered action holds a coordinate (`ADR-036…md:163`). A strict gate on `dependencies.crs` would refuse them wrongly.
- A declared CRS that changed is not in the reopen's difference words. The saved view does compare, is not applied, and says so (`kernel/src/project/mod.rs:1187-1206`).
- A recorded CRS assertion is applied again without asking (`kernel/src/project/mod.rs:821-831`, `kernel/src/recovery.rs:1083-1091`, `KNOWN-LIMITATIONS.md:139`). If the new file still declares nothing but is in another CRS, it is read under the old assertion: silent. [suspected for the outcome; read for the mechanism] If the new file declares a CRS, the engine refuses the assertion (`engine/src/error.rs:323`).
- Same identifier, other definition text: the hash differs, and "unequal hashes decide nothing" (`ADR-036…md:145`). The only safe outcome is a refusal that may be wrong.
- An export box replayed as bare numbers would be silent. The ADR's rule turns that into a refusal.

**(f) Polygons to multipolygons.** The file opens; filters and colours are the same. Export is refused by name (`kernel/src/publish/mod.rs:522-529`). `geometry_types` would decide only when the file declares them; the engine's own encoding is known (`engine/src/dataset.rs:1028`) and not recorded.

**(g) Categories changed.**

- A new value draws as Other, and nothing says a category appeared.
- A renamed value empties its case into Other, and a text filter on the old value returns nothing; nothing is said in either case.
- An empty class keeps its legend entry: same.
- Missing: whether the case list is closed, and whether a filter matched anything when it was recorded.

**(h) Values shifted.** A threshold filter is the same rule. Fixed class breaks would silently put everything in one class. Missing: the break method and the value range at capture.

**(i) Ids differ.** Filters and colours: same, unless a predicate names `id`. Selection: section 5.

**(j) Moved or renamed.** The reference binds to a declared identity: a random URI minted for the open and kept by the project file, never derived from the path or the content (`ADR-036…md:71-73`, `kernel/src/dataset_ref.rs:93`). Two locators find it: a path relative to the project folder, and a path the machine records. The content hash is `not-taken` (`dataset_ref.rs:274`). A project offers a re-link and accepts the chosen file, naming differences; a session record whose file is gone can only be discarded (`KNOWN-LIMITATIONS.md:573`). On another person's machine only the folder-relative path can resolve. Nothing shows that a re-linked file is the next version of the same dataset.

**(k) Extent moved.** The saved view applies when the CRS is equal and shows the old place. An export of that box would hold other features, or none, with nothing said. [suspected for what the user sees] Nothing knows the data's extent at open (`kernel/src/skp.rs:2201-2206`, `KNOWN-LIMITATIONS.md:519`).

## 4. What a statement of requirements would need

| Field | Captured at | What knows it today | Cost |
|---|---|---|---|
| **From the file** | | | |
| A rule for comparing `dependencies.fields` (name; type by equality or by class) | exists on each step | `kernel/src/session_history.rs:831-840` | A reader and one ruling; no shape change |
| Identity tier (file `id`, mapped column, row position) | open | `engine/src/identity.rs:33-56` | One member in the dataset entry; a shape change |
| The engine's geometry encoding | open | `engine/src/dataset.rs:1028` | One member |
| Colour by: values found, values folded into Other, the sample bound, the filter in force | the Colour by step | `frontends/shell/src/style/categoryCases.ts:86-105` (computed, then dropped) | Params widen; a re-run check needs a distinct-values query, which nothing runs today |
| Whether a filter matched any row | the filter step | Nothing counts filtered rows [suspected] | A count is a scan, so a cost to measure first |
| Export: scope kind, box with its space, filter not included, columns, style hash, audit link | export | `frontends/shell/src-tauri/src/publish.rs:204-219`; `kernel/src/project/mod.rs:1242` | A new registered action |
| The data's extent, to compare with a view box | open or export | Nothing | A query |
| Value range of a classified field | the classify step (not built) | Nothing; the only min/max query is the identity scan (`engine/src/dataset.rs:2149`) | A scan |
| **Only the user can state** | | | |
| The unit of a numeric field and of its literal | the filter or classify step | Nothing | A question to the user; checkable later only by asking again |
| Whether a CRS assertion still holds for a changed file | re-run | The assertion is kept (`kernel/src/dataset_ref.rs:282-291`); the rule is missing | A rule, not a field |
| Categories closed (a new value refuses) or open (Other is fine) | the Colour by step | Nothing | One flag |
| "Current view": a fixed extent, or whatever the map shows | export | Nothing | One flag |
| "This file is the next version of that dataset" | re-link | The re-link is that act, unrecorded as a statement | Small |
| **Waits on ADR-016** | | | |
| Any recorded feature id; what pins identity to a revision; what a mismatch does | a selection scope | `docs/adr/ADR-016…md:171-176`; `ADR-036…md:223` | The OPEN item |

Two ways to carry them:

- **Extend the step record.** Any new member is a shape change, so version 2, which a version-1 reader refuses (`ADR-036…md:56,64-65`).
- **A separate statement** beside the record: the union of the steps' dependencies plus the user's statements. Version 1 stays as it is.

## 5. Selection and inspection

- **They are not steps, by design.** "A selection alone is not a step"; a selection scope is reserved by name; "no step writes a feature id until it is settled" (`ADR-036…md:161,223,225`). [read]
- **A method that depends on hand-picked features cannot be recorded today.** Under (i) nothing goes wrong, because nothing is kept. [read]
- **By the brief, any changed file would refuse.** A recorded selection is restorable "only where feature identity is stable: a declared identity column and unchanged data. Otherwise the step says that its selection could not be restored" (`B2-BRIEF-2026-10-07.md:121`). That is a refusal, not a silent case, if built as written. [read]
- **Recorded by bare id, change (i) would be silent.** The ids would point at other features. A row-position id has no meaning outside its open (`docs/adr/ADR-016…md:186-205`). [read]
- **Options:**
  - Refuse to make a method from work that used a selection.
  - Record the pick as a rule over a key column the user names, which makes it a filter with ordinary dependencies.
  - Record ids with the captured row, which the selection already keeps (`selection.ts:33-38`), and refuse when the row no longer matches. This still addresses a feature across sessions, which ADR-016 says must be settled first.

## 6. The vocabulary of actions

**By the ADR** [read] (`ADR-036…md:64-65,170`)

- The header carries `actions`; a reader knows every action up to its own number.
- An unknown action in a file with a higher number is kept byte for byte and shown as from a later version.
- An unknown action otherwise is refused.
- Any change of shape needs a `version` increment.

**By the code** [read]

- The same rule is in `check_intent` (`kernel/src/session_history.rs:1645-1656`).
- Recovery goes further: a history whose `actions` exceeds the build's is listed with Discard only (`kernel/src/recovery.rs:321`, `frontends/shell/src/project/RecoveryOffer.tsx:51-52`).

**The direction asked: an older record read by a later build.**

- Every action is known, and each is checked against the later build's one shape per action (`session_history.rs:979-998`).
- A later build that changed a shape refuses the old line by name, so that case is not silent. [read]
- A later build that changed what an action means without changing its shape would be silent: the step holds the word `duckdb-expr/0` and no engine version, though the bundle records the DuckDB version (`engine/src/dataset.rs:697-704`). [suspected; no instance found]

**Tests.**

- One covers a newer file read by an older reader (`session_history.rs:2091-2109`); recovery tests cover the Discard-only listing (`kernel/tests/recovery.rs:451-463`). [read]
- None covers an older record read by a later build. `ACTIONS` has been 2 since the first commit, and no frozen history file is kept as a fixture (a search of tracked files found none). [read]
- One precedent: the fill-colour match was added to `style.set` on 2026-11-11 without a change to `actions`. The ADR's table had registered it under 2 from acceptance. [read, from `git log -S`]

## 7. The table, the ranking, the questions

Cells assume a re-run that admits each recorded intent against the new file as today, and treats a changed `observed` as expected. "n/r" means not recorded today.

| Step | a | b | c | d | e | f | g | h | i | j | k |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Open | same | same¹ | same | same | **silent**² | same | same | same | same | refused: not found, re-link | same |
| Filter, number | same | refused: unknown column | same (int→float); refused (text) | **silent** | same | same | same | same | same³ | as Open | same |
| Filter, text | same | refused: unknown column | same⁴ | same | same | same | **silent** (renamed value) | same | same | as Open | same |
| Colour, category | same⁵ | refused, said⁶ | same⁴ | same | same | same | **silent** (new or renamed value) | same | same | as Open | same |
| Colour, graduated (not built) | same | refused | as number filter | **silent** | same | same | same | **silent** | same | as Open | same |
| Select and inspect (n/r) | n/r | n/r | n/r | n/r | n/r | n/r | n/r | n/r | **silent** if recorded by id; refused by the brief | n/r | n/r |
| Export view (n/r; as the ADR requires) | same | same | same | same | refused: the box's space | refused: geometry encoding | same | same | same⁷ | as Open | **silent** |

Notes:

1. A renamed declared identity column is refused [suspected]. A renamed file `id` opens by row position, with no field for it.
2. Only for a recorded CRS assertion over a file that still declares none. A declared CRS that changed opens as declared.
3. Silent if the predicate names `id`.
4. [suspected] From a code comment; refused by name if a dictionary type surfaces.
5. Same mapping; whether the cases should be derived again is not recorded.
6. Said at a reopen; on Recover [suspected] not checked.
7. Refused if the file now opens by row position (`kernel/src/publish/mod.rs:530-537`).

**Missing fields, ranked by silent cells closed**

1. A unit stated by the user: two cells (d, the number filter and the classes).
2. For Colour by, the closed-or-open flag with the values found: one cell (g), and note 5.
3. Whether a filter matched anything: one cell (g, the text filter).
4. Break method and value range: one cell (h), not built.
5. The meaning of "current view" and the data's extent: one cell (k).
6. A rule to ask again about a CRS assertion on a changed file: one cell (e).
7. Identity pinning under ADR-016: one cell (i).
8. The identity tier: the sub-case in note 1.

The counts are small and depend on which steps count. The largest gap is not a field: no reader compares `dependencies`, so no refusal yet comes from the record.

**Open questions for the maintainer**

1. Is a changed `observed` a refusal or only a notice when a method runs on a new version?
2. Are recorded field types compared by equality, or by class (integer to float allowed)?
3. Does `dependencies.crs` gate attribute-only steps, or only steps that hold coordinates?
4. Is a unit stated once per field of a dataset, or on each step that uses a number?
5. On a changed file, is a recorded CRS assertion applied again without asking, as today, or asked again?
6. Is a Colour by step a fixed list of cases, or a rule to derive again, and does a new value refuse?
7. Is "current view" in an export a fixed extent, or whatever the map shows?
8. Is a graduated value a new shape under `style.set` (a `version` step by the ADR's letter) or a new action?
9. Do requirements go into the step record as version 2, or into a separate statement?
10. May a method be made from a session that used a selection before ADR-016's open item is settled?
11. Does export become a registered action before methods are designed?
12. Does the lineage file come first, given that no step survives a normal close today?
13. Should a step name the engine version its predicate was admitted under?

**Not read, so not claimed:** `protocol/skp/SKP-V0.md` section 10, the 1a, 1b and 1c forms in full, `applyViewTransition`, where Console rows are kept, the engine's behaviour when a declared identity column is missing, and what an export of an empty box does. I had no cost meter; I stopped reading where I judged the guide near.