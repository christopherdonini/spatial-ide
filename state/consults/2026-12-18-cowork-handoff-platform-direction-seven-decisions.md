**A lead, not gate evidence:** by the advisor's ruling ADV-2026-12-18-38, item 3 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-38-the-humans-platform-direction-filed-the-handoff-a-lead-one-architect-consult-after-the-tag.md`), this handoff is filed as a consult; no merge, gate or build waits for it.
*Custodian's filing note (2026-12-18): a summary written by the Cowork chat itself, not by a platform agent, of the readings it names, for the consult on the platform direction that the human asks for after the v0.2 tag (`state/directives/2026-12-18-the-humans-message-platform-direction-for-later-designs-a-workspace-made-by-doing-one-consult-after-the-tag.md`); a reading and not Authority. It was read for a personal matter before filing (ADV-2026-11-26-07) by a script's screen for names, accounts, addresses, paths and figures of the laptop; its note of correction names one reader by a first name the record does not know, and that one word is masked here to `<reader>` (line 5 of the file as found, the only change to it), as the ruling orders; the advisor asks the human whether it may stand. Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-18/HANDOFF-PLATFORM-DIRECTION-2026-12-18.md` (8851 bytes, sha256 a2c2233ca3820428cb5c6b6f455b0862a8e4f1f5e4a5bd0e2faec1dc97afef4b; modified 2026-12-18T17:22:00Z), named in that folder's INDEX.md under the heading The handoff; the INDEX.md as it stood at filing: 5663 bytes, sha256 3153571a33e38622d722732437aea8413514a129f7f27190e27546aed4734035, modified 2026-12-18T17:17:15Z.*

---

# Handoff: the readings behind the platform direction, 2026-12-18 (Cowork chat)

Provenance. Written by the Cowork chat (Fable) on 2026-12-18 from six reports in this folder. Each report is an independent agent's reading or run at the commit it names (fa36dc45 or 23048f31). The chat checked a few findings itself by reading at 11d71fc3; those are marked "checked". It ran none of them. This is a lead for a consult, not a gate and not a ruling. It proposes no node, no build and no change to the queue.

Corrected on 2026-12-18 at about 17:30Z after <reader>'s reading of it: the sentence on a renamed `id` and the sentence on run 6 were qualified, and decisions 1 and 5 were reworded so that they leave the answer open. Nothing else changed.

The numbers below are those of the directions in the human's message.

## What the readings establish

**Direction 1, made by doing** (`PRE-READ-RUNNING-THE-RECORD-AGAIN`).
- No step outlives a normal close. The session history is cleared at a normal end (checked: the head comment of `kernel/src/session_history.rs`), and a save writes the lineage as not kept (checked: `kernel/src/project/mod.rs:357`).
- Two actions are recorded: `filter.apply` and `style.set`. Open, select, inspect and export make no record.
- `docs/13_Workflow_IR_and_Notebooks.md` already governs replay: the IR is what lineage stores and replay executes (checked: its lines 9 and 17). ADR-036 keeps replay for pure transformations.

**Direction 3, binding** (the same report; `RUN-UNUSUAL-COLUMN-TYPES`; `REPRO-WIDE-DECIMAL-DUCKDB`).
- `dependencies` is written on every step and compared with nothing.
- The type it records is the one the engine holds after DuckDB has read the file (checked: `dependencies_json` in `kernel/src/session_history.rs` takes it from the open's schema). The type the file declares is recorded nowhere. A decimal above precision 38 would be recorded as Float64.
- On a changed file most steps would behave the same or be refused by name. The silent cases are few: a changed unit, a renamed or new category value, fixed class breaks, a CRS assertion applied again, a moved "current view", features picked by hand.
- Two ways to carry requirements: version 2 of the step record, or a separate statement beside version 1.

**Direction 9, comparable runs** (`PRE-READ-B-THE-SAME-FEATURE-ACROSS-VERSIONS`).
- How features were identified is recorded only for a mapped column. The file's own `id` and row position are both recorded as `null` (checked: `mapped_column` in `kernel/src/dataset_ref.rs`). The id column's type is seen at open and dropped.
- A file whose `id` was renamed opens by row position, and the reopen check reports no difference of identity, because both sides read as `null`. The file's observation may still report that the file changed.
- ADR-016's open item must be settled "before any identity is persisted or used to address a feature across sessions".
- A comparison by id alone is wrong with nothing to show it when an id is reused or when ids are renumbered over the same range. Comparing needs the earlier result or the earlier file to still exist, and no step writes a feature id.

**Directions 5 and 6, a label and one policy** (`PRE-READ-C-WHERE-A-DISCLOSURE-LABEL-COULD-LIVE`; `AUDIT-OUTBOUND-CONNECTIONS`).
- No classification of data exists. The nearest precedent is the licence a file declares, which already refuses an export (checked: `LicenseNotCarryable` in `kernel/src/publish/error.rs`).
- The permission boundary covers one act, the export of a bundle. Six built routes carry data, or text derived from it, outside the boundary with no audit record: the saved project (it holds filter predicates as typed), the Console with its copy button, the session log file, the session history and recovery files, refusal messages, and the loopback data-plane socket.
- "Class" already has two meanings in one audit line. A recorded act that lowers a label needs a "who", and a step names no user.
- Outbound: the application's own code opens no connection in the default build; five indirect ways exist, none pinned by a test. ADV-2026-12-18-31 item 4 already holds this for the human.

**Direction 8, explainable results** (`PRE-READ-E-EXPLAINING-A-FILTER-RESULT`).
- Nothing tells false from NULL for one feature. The inspector does not know whether its feature passes the filter. No path reads one feature by id.
- The smallest piece that answers all three questions is one engine query for one id, returning true, false or NULL for each card and for the whole filter. It needs a new SKP command.
- A shell-only slice can say passes, does not pass or not established, with the evidence, but not why.
- Run 5 found that a "greater than" filter on a float column returns its NaN rows; an explanation would have to say so.

**Export** (`RUN-EXPORT-READ-BACK`; KNOWN-LIMITATIONS item 8).
- In every case the run exercised, the bundle held the same rows, the same ids, the named attribute values and the same coordinates as its source, bit for bit, and the repository's verifier agreed. The cases were the command-line tool over the whole file and with `--bbox`. An export with a filter applied and the application's own current-view path were not run.
- The bundle cannot record a row filter (item 8). The command-line tool leaves columns out without naming them in the manifest.

## Where the readings disagree with each other or with earlier texts

- Run 7 says the dataset's observation differs on every new version. Pre-read B says that is not safe to rely on: an edit that keeps size and time is not detected (ADR-036:110).
- Pre-read B's question 3, to record how features were identified, goes against R7 of the architect's consult of 2026-11-24, which recommends accepting that as a limit. B did not look up whether R7 was ruled.
- That consult says a file-value id survives a reordering of rows. Nothing checks it.
- docs/09 says every action is attributable and logged; ADR-036 says a step never names a user.
- "No second evaluator in the frontend": a shell that writes probe predicates through `viewport_query` would be one in effect, and wrapping a card's text by hand may change its meaning (suspected, not run).
- The request for run 7 described ADR-024 as an approval dialog. The reading corrects it: ADR-024 is still Proposed, and the Save picker's accept is the approval.

## Not known

- Nothing in run 7 or in pre-reads B, C and E was run.
- Whether a save keeps the earlier observation of a file.
- What a count under a filter, or a query for one feature, costs. Nothing was measured.
- Whether the bundled DuckDB offers `json_deserialize_sql`.
- Whether the wide-decimal fault shows in a build of ours. That is asked apart, before the v0.2 tag.

## The decisions that seem to warrant the architect's attention

Each is small now and dearer later. Everything else in the reports can wait.

1. What is the smallest durable record that a reusable method needs, and when does it come? Today no step outlives a session, and a method must not depend on a session's history.
2. Requirements: version 2 of the step record, or a separate statement beside version 1?
3. Types: wherever a type is recorded, is the file's declared type recorded beside the engine's?
4. Identity: is the basis of identification, with the id column's type, recorded at open; and does comparing two versions count as addressing a feature across sessions under ADR-016's open item?
5. Label: reserve it by name in ADR-036 as the coordinate epoch was; say that "no label" is its own state and never "public"; fix three words (grant, effect class, label); keep one list of routes out, with controls in proportion, since keeping something on the machine, showing it locally and sending it outside are different events; say how the audit schema grows while ADR-024 is still Proposed.
6. Explanation: may a piece propose a new SKP command; and does "no second evaluator" also cover probe predicates written by the shell?
7. Export: does export become a registered action; and what must bundle version 2 carry so that "export what I filtered" can be verified (the row filter or the set of ids, and the columns left out by name)?

The reports end with 48 one-line questions for the maintainer. They stay in the reports until the consult says which of them matter.

## The files, all in this folder

`AUDIT-OUTBOUND-CONNECTIONS-2026-12-18.md`, `RUN-UNUSUAL-COLUMN-TYPES-2026-12-18.md`, `RUN-EXPORT-READ-BACK-2026-12-18.md`, `PRE-READ-RUNNING-THE-RECORD-AGAIN-2026-12-18.md`, `PRE-READ-B-THE-SAME-FEATURE-ACROSS-VERSIONS-2026-12-18.md`, `PRE-READ-C-WHERE-A-DISCLOSURE-LABEL-COULD-LIVE-2026-12-18.md`, `PRE-READ-E-EXPLAINING-A-FILTER-RESULT-2026-12-18.md`, `REPRO-WIDE-DECIMAL-DUCKDB-2026-12-18.md`. `INDEX.md` gives each one's session, cost and limit; `REQUESTS.md` gives what each agent was asked.
