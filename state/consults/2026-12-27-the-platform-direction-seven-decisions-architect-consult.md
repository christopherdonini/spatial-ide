CONSULT: the platform direction, seven decisions: recommend now 5, wait 2; the human's 2, the advisor's 5; leads that do not hold 6.

Read at main, commit b4b10b39, by reading alone. Nothing was run. This is a consult: it decides nothing, promises no release, and no node, build or change to commitments follows from it. "Paraphrase" marks my own words for a text; quotation marks hold byte-copied text only.

Status of what I lean on: ADR-006, ADR-016 (with Amendments 1 to 3) and ADR-036 (with Amendments 1 to 4) are Accepted. **ADR-024 is Proposed and binds nothing.**

**The gist**
- The next stage of B2, the lineage file, is where four of the seven decisions meet (1, 3, 4, and half of 7).
- That file will be the first lasting record of steps. If it is written in today's shape, it will never say what type a file declared or how its features were identified.
- So I recommend one change of format version, made before the first lineage file is written, and not several later.

# 1. The seven decisions

## Decision 1. The smallest durable record. Recommend now. The advisor's.
**Recommendation.** The lineage file that ADR-036 section 8 already specifies, written at Save project, is the smallest durable record. Build no other. A method is later compiled from it into docs/13's workflow form, in Alpha.

**Reason**
- Today no step outlives a normal close. `kernel/src/session_history.rs` clears the history at a normal end, and a save in `kernel/src/project/mod.rs` writes the lineage as not kept.
- The direction says: "A reusable method must not depend on transient session history." (the human's message of 2026-12-18, item 1). The lineage file meets that. The session history cannot.
- **One seam needs a ruling before Alpha.** docs/13, "The IR", says: "The IR — not the notebook file — is what lineage stores and replay executes." ADR-036 stores step records instead, and its section 7 says: "Replay stays reserved for pure transformations." Filter and style are workspace mutations. My reading: the lineage file is the source, and the workflow form is compiled from it. A filter in a method is then a step of that form, not a replayed workspace step.

**Cost of deferring.** Each session closed until then loses its steps for good. A project saved meanwhile must say that its lineage starts later.

**Earliest piece.** `briefb-b2-save-reopen`, stage 2 (the node is blocked today).

## Decision 2. Requirements: version 2 of the step, or a separate statement? Wait. The advisor's.
**Recommendation.** A separate statement, beside the step record. Do not write it until a method exists.

**Reason**
- They are different facts. A step's `dependencies` (ADR-036 section 6) says what was observed on one dataset. A requirement says what any input must meet, and holds things nobody observed: a unit the user states, a permitted range, a renamed column.
- In one record, a reader could not tell "this was so" from "this must be so".

**Cost of deferring.** None, if decisions 3 and 4 are taken. A requirement can be drafted later from recorded facts, but not from facts never recorded.

**Earliest piece.** `notebooks-record-replay` (Alpha, unscheduled).

## Decision 3. The declared type beside the engine's type. Recommend now. The advisor's.
**Recommendation.** Yes, wherever a type is kept. It enters the step record with the one version change of stage 2. Until then the piece already formed carries the declared kind and unit to the screen, with its scope unchanged.

**Reason**
- The human has in effect answered this: "The source's declared type and the engine's interpreted type are separate facts, and both are checked before a conversion is called safe." (same message, item 3).
- `dependencies_json` in `kernel/src/session_history.rs` takes the type from the engine's schema only.
- Each field there is a closed pair of name and type, and ADR-036 section 3 says "a change of shape increments the version". So it cannot be slipped in.

**Cost of deferring.** Every lineage file written before it lacks the fact. It can be recovered only while the same source file still exists.

**Earliest piece.** `type-names-and-units-shown-otherwise-than-written` (its form is committed, not built), then stage 2 of `briefb-b2-save-reopen`.

## Decision 4. The basis of identity. Recommend now. The advisor's.
**Recommendation, in three parts**
1. **Yes, record it.** The dataset entry records the basis (own `id`, a declared column, or row position), the column and its type, with the same version change.
2. **Yes, comparing two versions counts.** Matching ids across two versions of a file is addressing a feature across sessions. ADR-016's open item says this must be "settled before any identity is persisted or used to address a feature across sessions".
3. **At once, one appended sentence in ADR-036:** in version 1, an `identity` of `null` means that no column was declared, and does not say which basis was used.

**Reason**
- `mapped_column` in `kernel/src/dataset_ref.rs` gives a value only for a declared column. The file's own `id` and row position both become `null`.
- Unique ids in each of two files do not show that one id means the same thing in both. That needs the data publisher's or the user's word, recorded as such. Row position can never serve.
- R7 of the consult of 2026-11-24 advised accepting this gap with no version step, and is unruled. Its ground was that nothing kept depends on the identity. Comparing versions would end that ground. I would keep R7 for version 1 only.

**Cost of deferring.** Every project saved meanwhile keeps the ambiguous `null`. The source file can still answer, unless it has changed, and that is the very case where a comparison is wanted.

**One price to see.** The dataset entry is also in the project file, so that file changes version too. A build that knows only version 1 will refuse the newer project. That is why one change is better than several. Stage 3 already needs one for snapshots (ADR-036 section 5); its form or stage 2's says whether they can be joined.

**Earliest piece.** Stage 2 of `briefb-b2-save-reopen`.

## Decision 5. The disclosure label. Recommend now, words only. The human's: it is security posture.
**Recommendation.** Reserve the label by name, build nothing, and fix these words:
- **No label is its own state.** It never means public. ADR-036 section 11 has the pattern, for the coordinate epoch: "a version-1 file's silence is not a statement that it is not stated".
- **Three words, three meanings.** A *grant* is a permission to act. An *effect class* is how far an act can be undone (ADR-006). A *label* is a restriction on data. None stands in for another.
- **One list of routes out,** in docs/09, in three groups: kept on this machine, shown on this machine, sent outside. Only the third needs approval and an audit entry each time.
- **How the audit record grows.** Under ADR-024 as proposed, a new value is allowed only while nothing outside the log's own writer and reader reads it. I would add: a new member always means a new version of the record.

**Reason.** The direction says results inherit the restrictions of their inputs, and that only an explicit, recorded act lowers one (paraphrase, item 5). That cannot be built later on files whose silence was read as permission.

**Cost of deferring**
- Small today, because no label exists.
- It rises with each new route: a filter text inside a bundle (decision 7), project sharing (B2 stage 5), then outside programs.
- The audit rule comes due first. The B2 brief, section 8, says the export's copy of its steps needs a second version of the audit schema, and that is stage 2.

**Earliest piece.** Stage 2 of `briefb-b2-save-reopen` for the audit record; `briefb-b3-publish-v2` for the first new route.

## Decision 6. Explaining a result. Wait. The advisor's.
**Recommendation.** Wait to build. The two questions can be answered now:
- **May a piece propose a new SKP command? Yes.** Pieces have done so: `recover_session` and `list_recoverable` are in `protocol/skp/SKP-V0.md`. The migration plan of 2026-10-07 asked for the human's ruling. Since the delegation of 2026-11-13 the advisor can give it.
- **May the shell write probe predicates? Not to explain a result.** The direction says: "The engine alone evaluates." Joining whole cards by the fixed rule of ADR-036 Amendment 1 is allowed and stays. Rewriting a card's text to find out why it failed gives the shell a say in its meaning.

When wanted, the right shape is one engine query for one feature, returning true, false or not known for each card and for the whole filter.

**Cost of deferring.** Nothing is recorded, so nothing is lost. The user goes on without a "why".

**Earliest piece.** None exists for it. The nearest in subject is `ac2-the-two-markers-do-not-say-why-a-field-is-left-out`.

## Decision 7. Export. Recommend now. The human's: it says what an export contains.
**Recommendation, in two parts**
1. **Export becomes a registered action, with stage 2.** ADR-036 section 6 already has the `export` kind and the link to the audit record. Only the registry's row is missing. Recording an export never permits repeating it.
2. **Bundle version 2 carries,** beside the scope and source hash it has today:
   - the row filter as text, with its dialect and the engine's version;
   - the number of rows;
   - the names of the columns left out;
   - whether the columns the filter uses are in the bundle.

**Reason**
- A set of ids adds nothing: the bundle already holds its rows' ids. Ids show which rows are there, not why.
- With the filter and the source hash, whoever holds the source can run it again and compare. Someone with the bundle alone can check only if the filter's columns are inside, so the bundle must say whether they are.
- A filter's text and a column's name can themselves be sensitive. Both must be shown before the approving click.

**Cost of deferring.** Until then the app exports without the filter and says so (KNOWN-LIMITATIONS item 8). Fixing the bundle format before decision 5 would open a route with no rule for it.

**Earliest piece.** `briefb-b3-publish-v2` for the bundle; stage 2 of `briefb-b2-save-reopen` for the action. ADR-024 leaves the timing of filtered bundles to the human.

# 2. The reference job

Every new dependency named here is the human's decision. "In the tree" means already in `Cargo.lock`.

**What each step needs**

| | File conversion | Two coordinate systems together | Geometry operations | Image support |
|---|---|---|---|---|
| **Step 1:** open each file and explore it | Yes, for both | Not needed | None | None |
| **Step 2:** both together, find systematic differences | As step 1 | Two datasets at once: not there. A transform: only if the files differ | Nearest-vertex distances | None |
| **Step 3:** select parcels by share of area and offset | As step 1 | Both in one metric system | Intersection, area, offset | None |

## Step 1. Open each file and explore it
- **Conversion**
  - Outside the app: nothing to add. This is the short way.
  - Inside the app: docs/05 allows Shapefile as an import source only. Reading it needs a new dependency: a Shapefile reader, or DuckDB's spatial extension, which `engine/Cargo.toml` does not include. GeoJSON could be read with what is in the tree, but no such code exists.
- **What the converted file must have**
  - Lambert-93 declared with easting first. `admit` in `engine/src/crs.rs` takes the system a file declares. Nobody has run such a file.
  - A bounding-box column declared as `covering.bbox`. Without one the file opens, but asking for an area of the map is refused (KNOWN-LIMITATIONS item 9). The lead does not mention this.
- **Opening a file is not transforming it.** Parcels in degrees also open, as degrees.
- **Text ids.** An `id` column that holds text is refused; the app then offers to open the file by row position, for that session only. INAO's ids repeat, by the lead, so they cannot serve either.
- **The rule** is kept: nothing is matched or changed.
- **Working and cancel.** Jobs shows map loading and exports. Opening a file is not listed (item 81).
- **Earliest piece.** None if converted outside; `data-doctor-legacy-imports` (Alpha) if inside.

## Step 2. Show both together and find systematic differences
- **Two datasets at once is the real gap.** The kernel's catalog can hold several; the app holds one, and a project holds one. ADR-036 section 11 puts projects with several datasets outside B2.
- **Coordinate systems, two ways**
  - **Both files in Lambert-93. Recommended:** no new dependency. By the lead, the official cadastre is published that way.
  - **A transform.** docs/05 requires the exact PROJ pipeline to be recorded, so this means PROJ itself: a new and large dependency. A small substitute would not meet docs/05.
  - Even in one system, the app must decide that two definitions are the same. docs/05 forbids deciding by name. Without PROJ only equal definition text is safe, and one converter for both files should give that.
- **Geometry.** Distances and a spatial index: `geo` and `rstar` are in the tree. No product code measures displacement today.
- **The rule.** Show the displacement by group, its spread, and how many vertices found no partner. Draw the proposed correction as a preview. Neither source changes.
- **What it must be able to find.** By the lead, six regional polygons lie about 1.3 m north of the parcels, while 21 others fit within millimetres. One average for the whole layer would hide that.
- **Earliest piece.** None exists. `reference-job-reconciling-boundaries-that-should-correspond` only holds the job in sight.

## Step 3. Select parcels by their relation to an appellation
- **Geometry.** Intersection and area are in `geo`, with `i_overlay` beneath it, both in the tree. By reading, no new dependency. No product code calls them. Their accuracy and speed on these files are unmeasured, so nothing may be claimed.
- **Where.** In the engine, in metres. docs/01 makes "area in degrees²" unrepresentable, so parcels in degrees must be refused here.
- **The rule**
  - Show the share inside, the square metres inside and outside, and the offset, for every parcel.
  - A tolerance is an input the user states. It may sort parcels into "whole within the tolerance", never into "whole".
  - The lead shows why: of 1,370 parcels at 99.9% or more, 88 still have 1 m² or more outside.
  - Correcting a boundary is a separate operation.
- **Earliest piece.** `notebooks-record-replay`, because this would be the first pure transformation (ADR-006), the first step that can truly be replayed.

## What the parcels' text ids mean for a lasting identity
- **Merged since the consult of 2026-11-24:** opening by row position after a refusal (ADR-016 Amendment 3). It lasts one session and is never saved.
- **Still unruled:** R1 to R5, R7 and R8. A text id that lasts needs R1's model and an amendment to ADR-016.
- **When it starts to matter.** Steps 1 to 3 work without it inside one session. It is needed from step 4 (copy details with every relationship kept), then for 6 (record decisions) and 8 (run again on a newer file).
- An outside workaround is a whole-number column added at conversion, with the text id kept beside it. It lasts only as long as that numbering is kept.

## The later steps, in one line each
- **5, orthophoto:** the first step that needs images. The drawing library can draw a picture; nothing in the tree reads orthophoto formats. Fetching one needs a network grant (docs/09).
- **9, finished map:** today a MultiPolygon file and a file in degrees are both refused at export (items 32 and 21). `briefb-b3-publish-v2` covers the first.

## The lead's section "Where today's application would stop", line by line (second version)

| Line | Holds? |
|---|---|
| Opens GeoParquet only; both files need converting | Yes |
| Lambert-93 should open if declared easting first; there is no transform | Yes. One clause does not: see section 4, lead 6 |
| Text ids: row position on main after a refusal, nothing saved | Yes for main. I did not check the v0.2 branch |
| Multi-part polygons are read | Yes. But they cannot be exported |
| One dataset at a time; step 1 in reach, step 2 is the stop | Yes for the app. Step 1 also needs the bounding-box column |

# 3. Which is dearer to defer, and which can wait
1. **Dearest: decision 4,** with 3 beside it. Saved projects already carry the ambiguous `null`, and a changed source file cannot repair it.
2. **Next: decision 1,** since each close loses its steps, and **decision 5,** which must come before any new route out.
3. **Can wait with no cost: 6,** and **2** once 3 and 4 are taken. Decision 7 can wait as long as filtered exports do.

# 4. Leads that do not hold
1. **Handoff, direction 3:** a decimal above precision 38 "would be recorded as Float64". No longer so on main. Such a column is now recorded by its declared type, and a filter on it is refused (KNOWN-LIMITATIONS item 104, the paragraph on main).
2. **Handoff, disagreements and decision 6:** "No second evaluator in the frontend" stands in quotation marks like a rule. I found it in no governing document, only in the handoff and pre-read E. The human's own sentence is "The engine alone evaluates."
3. **Handoff, the decisions:** "Each is small now and dearer later." Not true of decisions 2 and 6.
4. **Pre-read C:** a filter text is never in a bundle "since a filtered export is refused". The result is right, the reason is wrong for the app: the app exports without the filter and says so (item 8). The refusal is the kernel's, for a caller that sends one.
5. **The measured lead, finding 7:** its polygons "match vertex for vertex". Its own figures say 55% to 73% of vertices are exactly on a cadastral vertex, and 79% to 99% within 1 mm.
6. **The measured lead, the Lambert-93 line:** that the two built-in systems serve a file that declares none. On main, a GeoParquet 1.0.0 or 1.1.0 file with no `crs` key opens as longitude and latitude by the format's rule. The built-in two serve only where the app asks the user (item 2).

**Not an error, but easy to misread.** docs/09 says every action is attributable; ADR-036 says a step never names a user. Both can stand: a step records the kind of actor, and the audit log records who approved an export.

# Files read
- **Whole:** the human's message of 2026-12-18; ADV-2026-12-18-38; ADV-2026-12-19-25, -28, -31 and -33; ADV-2026-11-24-23; the handoff; pre-reads running-the-record-again, B, C and E; the reports on outbound connections and on the export read back; docs/01, 07, 09 and 13; ADR-006, ADR-016 and ADR-036; the text-id consult of 2026-11-24; the B2 brief and the delegation of 2026-11-13; `engine/Cargo.toml`.
- **In part:** docs/05; ADR-024; the measured lead, second version (its prose whole, its scripts in part); the report on unusual column types; `governance/PLAN.yaml`; `KNOWN-LIMITATIONS.md`; the migration plan; the form for types and units; `engine/src/crs.rs` and `engine/src/dataset.rs`; `kernel/src/dataset_ref.rs`, `session_history.rs` and `project/mod.rs`.
- **By search only:** the lock files, the engine's other sources and the shell's.
- **Not read:** the report on unusual GeoParquet files; the wide-decimal reproduction; the measured lead's first version, beyond its section on where the app would stop; the sources of `geo`, `i_overlay` and deck.gl; the v0.2 branch.

REPORT PATH: state/consults/2026-12-27-the-platform-direction-seven-decisions-architect-consult.md

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged. A consult: nothing is built, planned or promised on it (ADV-2026-12-18-38 item 4).**
