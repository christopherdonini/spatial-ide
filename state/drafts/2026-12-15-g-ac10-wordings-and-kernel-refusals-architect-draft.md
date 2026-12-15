# The strings piece G-AC10 (strings-g-ac10-wordings-and-kernel-refusals): the architect's first draft of the full form, at main 3155382e

*Filed by the custodian. The architect's report (Opus), a draft and no ruling, read in a worktree at main 3155382e83a7509541c399b1be473ffd6141574a. By the facts script its first call was at 2026-12-15T07:44:47.735Z and its last at 2026-12-15T07:58:12.566Z, on claude-opus-5-5 alone, its calls Read 146, Grep 127, SubagentHandback 1; the script lists no call into the main checkout. Received before 2026-12-15T08:00:01Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (34624 bytes, sha256 9c1e4644679b9e4cd0336dcf67860a66e733cbb47bba80aca369bdb25142c002). Its New texts, the human's preamble, its fragments and its Old code spans are checked by script in the span check beside it (`state/consults/2026-12-15-the-strings-piece-g-ac10-the-span-check-at-3155382e-by-the-custodians-script.md`). Its two untrue clauses and its open points go to the advisor once, with the span check, before any form is committed (ADV-2026-12-06-40 item 3; ADV-2026-12-12-08 items 1 and 3). Its departures are in its own words under its heading for them.*

---

G-AC10 DRAFT AT 3155382e: strings 20; untrue clauses 2; places on main 28; open points 14; full form: yes; split: yes

I read main at 3155382e83a7509541c399b1be473ffd6141574a, read-only, in D:/wt/read-gac10-1215. This is a draft, not a gate. I propose no new words, because the brief says so. The wording-blocks rule in my definition is for gates.

Source of every New: `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md`. Wordings 1 to 20 are on lines 58 to 96, every second line (1 on line 58, n on line 56 + 2n). The AC10 preamble is on line 56. That preamble reads, verbatim: `AC10: 7 stands. My wording for the others follows. For messages with optional parts, show only the parts that apply.` I computed no hashes because I have no hashing tool. The custodian's script computes them.

Typing, which applies to every block: the human typed curved apostrophes (U+2019) in 2, curved quotes (U+201C/U+201D) around names in 13 to 17 and 20, U+2026 inside 8's `{…}`, and U+2400 (␀) in 16. Each stays as typed (ADV-2026-12-06-01 item 9). Old 5 has a straight apostrophe. Its New has none.

Main against the sitting. The readers' part-2 inventory found the span groups of 1 to 3, 5 and 8 to 20 identical in files and counts on MAIN and V02. G3 (PR 402) changed none of the sitting's strings (ADV-2026-12-12-06). The sitting's rows at ad2088a8 (`state/consults/2026-11-21-operator-sitting-queue-sitting-script-2026-11-24-split-worker-report.md`, rows 42, 52, 54, 56, 57, 80 to 83) match main's text for 1, 2, 3, 4, 5, 8, 9, 10 and 11. One difference: the selection-ended notice that frames 12 carried a `[P6 placeholder] ` mark at the sitting (see the recorded-mutation comment in `FeatureTab.test.tsx` above the coverage-lost test) and carries none on main. 12's own Old, the `ENDED_BECAUSE` value, is unchanged. I cannot say which piece removed the mark, because the limits forbid reading history.

Olds 4 and 6, which ADV-2026-12-06-40 item 3 recorded as found nowhere, are now found: 4 is `ATTRIBUTE_NULL_MARKER` in `frontends/shell/src/attributes/values.ts`, and 6 is the class-C `feature.inspect` row's `statement` in `frontends/shell/src/console/surfaceRegistry.ts`. This goes to the advisor under that item.

Reading of "placeholder-free" in the fragments below: free of value slots (`${…}`, `{…}`). The fragments for 4 and 7 keep the `[P6 placeholder]` mark, because the remaining words alone are not unique. Each fragment lists every hit I know of in product, tests, e2e, docs and fixtures. Records under `state/` also hold copies.

## 0. The strings

**1.** Old (verbatim): `FeatureTab.tsx`, `NO_COLUMN_PROJECTED_TEXT`: `[P6 placeholder] No attribute column is projected for this dataset.`
- New (verbatim, line 58): `No attribute fields are shown for this dataset.`
- Open points: none.
- Fragment (verbatim): `No attribute column is projected for this dataset.` The only hit is `FeatureTab.tsx`. `FeatureTab.test.tsx` holds a shorter span.

**2.** Old (verbatim): `FeatureTab.tsx`, `NOT_HELD_TEXT`: `[P6 placeholder] Attributes are not held for this feature: the resident attribute limit was reached.`
- New (verbatim, line 60): `This feature’s attributes aren’t available in this view. The app reached its memory limit for attributes.`
- Open points: none.
- Fragment (verbatim): `Attributes are not held for this feature: the resident attribute limit was reached.` The only hit is `FeatureTab.tsx`.

**3.** Old (verbatim): `FeatureTab.tsx`, `unprojectedLine`. It has two parts:
- part (a), when `notProjected` is non-empty: `` `Not projected: ${summary.notProjected.join(", ")}` ``
- part (b), when `leftOut > 0`: `` `${summary.leftOut} projectable ${summary.leftOut === 1 ? "column" : "columns"} left out over the limit of ${ATTRIBUTE_PROJECTION_MAX}` ``
- The parts are joined as `` `[P6 placeholder] ${parts.join(". ")}.` ``. The line is null when neither part applies.

New (verbatim, line 62): `Fields not shown in this view: {columns}.` For the count, when present: `Additional fields left out: {n}. The map can show up to 32 attribute fields at a time.`

Optional parts: the code can leave out either part, as today:
- part (a) when `projectionSummary(...).notProjected` is empty;
- part (b) when `leftOut` is 0.

What the rule asks of the code: emit each sentence only when it applies. This is beyond a literal: a template change in `unprojectedLine`, still two conditional parts.

Open points:
- the join of `{columns}`;
- whether `32` is typed or taken from `ATTRIBUTE_PROJECTION_MAX`;
- whether "Additional" stands when part (a) is absent (open point 3).

Fragments (verbatim): `Not projected: ` and `left out over the limit of `. Hits: `FeatureTab.tsx`, `FeatureTab.test.tsx` and `App.attributes.test.tsx` (the first fragment only).

**4.** Old (verbatim): `values.ts`, `ATTRIBUTE_NULL_MARKER`: `[P6 placeholder] NULL`. It is shared by the Feature tab and by the Table tab's cells (`displayValue`, called from `TableTab.tsx`).
- New (verbatim, line 64): `No value recorded`
- Open point: whether it applies to the Table as well (open point 9).
- Fragment (verbatim): `"[P6 placeholder] NULL"`. Hits: `values.ts`, `TableTab.test.tsx` and `e2e/attributes.mjs` (`NULL_MARKER`).

**5.** Old (verbatim): `App.tsx`, `ATTRIBUTES_NOT_HELD_TEXT`: `[P6 placeholder] Some features' attributes were not held since this dataset was opened: the resident attribute limit was reached.`
- New (verbatim, line 66): `Since this dataset was opened, the app reached its memory limit for attributes and could not keep attribute values for some features.`
- Open points: none.
- Fragment (verbatim): `Some features' attributes were not held since this dataset was opened: the resident attribute limit was reached.` The only hit is `App.tsx`.

**6.** Old (verbatim): `surfaceRegistry.ts`, the class-C row whose `action` is `"feature.inspect"`, field `statement`: `[P6 placeholder] no API equivalent exists -- inspecting the feature under a click, and the attribute values it shows, is pure view state for this session: the values came with the batches the map already holds, and nothing is sent to the kernel.`
- New (verbatim, line 68): `Inspected the clicked feature using attribute values already loaded with the map. This affects only the current view. No request was sent to the kernel, and there is no equivalent API command.`
- Open points: ADR-027's phrase (open point 10). Its first clause is untrue (section 1).
- Fragment (verbatim): `inspecting the feature under a click, and the attribute values it shows, is pure view state for this session`. The only hit is `surfaceRegistry.ts`.

**7.** Old (verbatim): `FeatureTab.tsx`, `attributesSection`, the section's `aria-label`: `[P6 placeholder] Attributes`
- New (verbatim, line 70): `Attributes` (the human: "stands").
- Under OPEN-5 (a) (ADV-2026-12-12-08 item 2), the mark goes, so Old and New differ on main.
- Fragment (verbatim): `aria-label="[P6 placeholder] Attributes"`. The only hit is `FeatureTab.tsx`.

**8.** Old (verbatim): `decodeBatch.ts`, `UnexpectedProjectionError`'s message. It is two template lines: `` `[P6 placeholder] batch schema names attribute_columns ${declared ?? "(absent)"} and fields ${JSON.stringify(fieldNames)}; ` + `this open projects ${JSON.stringify(expected)} -- refusing rather than reading columns by position` ``
- New (verbatim, line 72): `Cannot read this batch safely. Its attribute list is {…}, its fields are {…}, and this view requested {…}. The lists do not match; the app will not guess which field is which from its position.`
- Optional parts: the `(absent)` case, when `attribute_columns` is missing, has no words of the human's.
- Open point: the formatting of the three lists (open point 2).
- Fragment (verbatim): `-- refusing rather than reading columns by position`. The only hit is `decodeBatch.ts`.

**9.** Old (verbatim): `decodeBatch.ts`, `copyAttributes`' throw: `` `[P6 placeholder] attribute column ${JSON.stringify(field.name)} has type ${String(field.type)}, which the shell does not read` ``
- New (verbatim, line 74): `Cannot read attribute field {name}: the map does not support its type ({type}).`
- Open point: how `{name}` is quoted (open point 2).
- Fragment (verbatim): `, which the shell does not read`. The only hit is `decodeBatch.ts`.

**10.** Old (verbatim): `values.ts`, `readCell`'s throw: `` `[P6 placeholder] attribute column of type ${String(type)} is not readable` ``
- New (verbatim, line 76): `Cannot read this attribute value: the map does not support type {type}.`
- Fragment (verbatim): `attribute column of type `. The only hit is `values.ts`.

**11.** Old (verbatim): `HoverReadoutView.tsx`, `HOVER_SESSION_COVERAGE_LOST_TEXT`: `[P6 placeholder] The source watch lost coverage of the file while it was open, so what was on the canvas was cleared and features here can no longer be identified — reopen the dataset to continue.` It is shown in the hover readout and in the Feature tab's last-click line through `sessionEndedText`.
- New (verbatim, line 78): `The app could no longer monitor the source file. The map was cleared, and its features can no longer be identified. Reopen the dataset to continue.`
- Fragment (verbatim): `The source watch lost coverage of the file while it was open`. The only hit is `HoverReadoutView.tsx`.

**12.** Old (verbatim): `FeatureTab.tsx`, `ENDED_BECAUSE["coverage-lost"]`: `the source watch lost coverage of the file`. It is used in `noticeText` (`The selection ended: ${dropped}, because ${because}.`), in the Feature tab and in the status bar.
- New (verbatim, line 80): `the app could no longer monitor the source file`
- Fragment (verbatim): `"coverage-lost": "the source watch lost coverage of the file",`. The only hit is `FeatureTab.tsx`. The shorter span also hits `FeatureTab.test.tsx` and walkthrough row AC10.

**Strings 13 to 20.** These are given as patterns with their values named (ADV-2026-12-06-01 item 9). The patterns are my reading of where each value sits. They are not the human's text, and they choose no rendering.
- Each Old is the rendered text in the committed fixture, line 3 (`protocol/skp/tests/data/v0-error-projection_<code>.json`, verbatim).
- The source is the `Display` arm of `engine::attributes::ProjectionError`, except 18, which comes from `kernel::skp::viewport_query_build_error_of`.
- The fixtures' messages are not compared with live output by any test (section 2).

**13.** Old (verbatim): `` refused: `zone` is named twice in the declared projection `` (arm `ColumnDuplicated`).
- New (verbatim, line 82): `refused: the attribute list includes “zone” twice. Include it only once.`
- Value: “zone” is `column`.
- Fragment (verbatim): `is named twice in the declared projection`. Hits: `attributes.rs` and the fixture.

**14.** Old (verbatim): `` refused: `geometry` is the geometry column; it already travels as GeoArrow `` (arm `ColumnIsGeometry`).
- New (verbatim, line 84): `refused: “geometry” is already included as the feature geometry (GeoArrow). Leave it out of the attribute list.`
- Value: `column`.
- Fragment (verbatim, with the leading backtick): `` ` is the geometry column; it already travels as GeoArrow ``. Hits: `attributes.rs` and the fixture. Publish's text "this is the geometry column…" has no backtick and does not match.

**15.** Old (verbatim): `` refused: `id` is this dataset's identity column; it already travels as `id`, and a second identity-shaped column is two names for one fact `` (arm `ColumnIsIdentity` when `column == id_column`).
- There is a second arm (`column != id_column`, the reserved `id` under a mapped identity). Its source text is verbatim, joined at its Rust continuation: `` refused: `{column}` is the name reserved for the identity column in every batch; this dataset's identity is mapped from `{id_column}` ``
- New (verbatim, line 86): `refused: “id” is already included as the feature ID. Leave it out of the attribute list.`
- Value: `column`.
- Open point: whether the New replaces one arm or both (open point 4).
- Fragment (verbatim): `is this dataset's identity column; it already travels as`. Hits: `attributes.rs` and the fixture. Publish says "the dataset's" and does not match.

**16.** Old (verbatim): `` refused: `nu\\u0000l` is not addressable — the resident name `nu\\u0000l` is not addressable: DuckDB's Arrow export reports this position as `nu`, a different name than the one DESCRIBE binds it by, so no SELECT list built from either name can be trusted to reach it `` (JSON-escaped, as in the fixture).
- The source is arm `ColumnNameNotAddressable`. Its detail is `NotAddressableFact::render()` in `engine/src/addressability.rs`, which has two arms: one with an exported name, and one where the name contains U+0000 and there is no exported name.
- New (verbatim, line 88): `refused: the field name “nu␀l” contains a hidden null character (U+0000). DuckDB recognizes the full name but reports it as “nu” in its Arrow output. The app cannot reliably select the intended field.`
- Values: “nu␀l” is `column` (its rendering is open; the code renders `\u0000` through `render_visible_escape`). “nu” is the exported name, which the variant does not carry.
- Optional parts: the U+0000 sentence applies when `column` contains U+0000. The DuckDB sentence applies only in render's exported arm.
- What the rule asks of the code goes beyond a literal: the variant must carry the exported name (or the fact itself). `render()` is shared with the filter, describe and covering texts and must not change.
- Fragment (verbatim, with the leading backtick): `` ` is not addressable — ``. Hits: `attributes.rs` and the fixture. `identity.rs`'s comment "that is not addressable —" does not match.

**17.** Old (verbatim): `` refused: `nope` is not a column this dataset carries (it has: id, geometry, area, zone) `` (arm `ColumnUnknown`). Its optional part, in source (verbatim): `; {omitted} name(s) containing a comma omitted`
- New (verbatim, line 90): `refused: this dataset has no field named “nope”. Available fields: id, geometry, area, zone.`
- Values: `column`, and the rendered `known_columns` without the names that contain a comma.
- Optional part: the comma-omission part has no words of the human's (open point 6).
- Fragment (verbatim): `is not a column this dataset carries (it has: `. Hits: `attributes.rs` and the fixture. The filter's text in `predicate.rs`, the e2e suites, `App.test.ts`, KNOWN-LIMITATIONS item 5's neighbour and walkthrough row E-247 all lack "(it has:" and do not match.

**18.** Old (verbatim): `` refused: an empty projection (`columns: []`) is not admitted; the wire's own no-projection value is `columns: null` `` (`kernel::skp::viewport_query_build_error_of`).
- New (verbatim, line 92): `refused: columns cannot be an empty list ([]). To request no attribute fields, use columns: null.`
- Values: none.
- Fragment (verbatim): `refused: an empty projection (`. Hits: `skp.rs` and the fixture.

**19.** Old (verbatim): `refused: the declared projection names 33 column(s), over the declared ceiling of 32` (arm `TooManyColumns`).
- New (verbatim, line 94): `refused: 33 attribute fields were requested. The maximum is 32.`
- Values: 33 is `saw`; 32 is `limit`.
- Fragment (verbatim): `the declared projection names `. Hits: `attributes.rs` and the fixture.

**20.** Old (verbatim): `` refused: `d32` is Date32 — [B1 close placeholder] type is Date32; not in the admissible set for a live projection (utf8, boolean, the 8/16/32/64-bit integers, float32, float64, or a dictionary over one of those) ``
- The source is arm `TypeNotAdmitted`, with its detail from `type_check`. The fixture's `fields.detail` repeats the detail.
- New (verbatim, line 96): `refused: “d32” has type Date32, which is not supported for live attribute display. Supported types: UTF-8 text, Boolean, 8/16/32/64-bit integers, Float32, Float64, or a dictionary over one of those types.`
- Values: `column` and `arrow_type`.
- Open point: what the `detail` wire field carries afterwards (open point 7).
- Fragment (verbatim): `not in the admissible set for a live `. Hits: `attributes.rs` and the fixture (2 lines). Publish's "for a published" does not match. The `Display` frame itself has no unique fragment free of value slots.

## 1. Clauses against main's code

Untrue (2). These go to the advisor before any form (ADV-2026-12-12-08 item 3).
- **U1. String 6, "Inspected the clicked feature using attribute values already loaded with the map."** `clickEffect` in `feature/clickEffect.ts` also records the `feature.inspect` row when a Navigate click on nothing clears an unpinned inspected feature (the `clears` case). No feature was inspected there, and no values were used. A click on a feature whose row is `null` (no column projected) or `"not-held"` uses no values either. Ordinary use reaches both cases.
- **U2. String 17, "Available fields: …".** The list is `known_columns`, which is every name in `file_schema`. It includes the geometry and identity columns, which strings 14 and 15 refuse, and every column with `projectable` false. Read as "fields you may request", the clause is untrue. Read as "fields the dataset has", it is true. Only another SKP client reaches it (see section 2).

Cannot say. These are named for the advisor.
- **6, "This affects only the current view."** The inspection outlives camera moves: `STATUS_TEXT` "Not drawn: outside the view." and pinning. The clause is true if "view" means view state and untrue if it means the camera's view.
- **6, "there is no equivalent API command".** It is true against `protocol/skp/src/v0/commands.rs`, which has no inspect request. Whether it discharges ADR-027 decision 2's explicit "no API equivalent exists" is open point 10.
- **5, "could not keep attribute values for some features".** The New inherits the Not-covered case in the comment on `ATTRIBUTES_NOT_HELD_TEXT`. On the shipped candidate arm, `withinAttributes` reports before `ingestTileBatch` evicts, trims or deduplicates, so a batch whose every feature is already resident from another tile can set the item. I cannot say whether ordinary use reaches that case once the 268,435,456-byte limit is passed.
- **16, the no-U+0000 exported arm.** Whether any file reaches `render()`'s exported arm without U+0000 in the name is not established here; `engine/src/dataset.rs`'s reconciliation was not read this session. If it can, the U+0000 sentence must be left out there (an optional part).
- **11 and 12, "could no longer monitor".** `sessionEndReasonOf` in `App.tsx` maps every session-end code except `engine.source_changed` to `coverage-lost`. Whether any code other than `engine.source_coverage_lost` arrives was not traced.
- **8, "this view requested {…}".** `expected` is the open's projection, fixed for the open (`projectionFor`). Each view's request carries it, so the clause is true if "view" means the request.

True (by file and symbol):
- **1:** a `null` row occurs only when `projectionFor` gives null, that is, when the open projects no column.
- **2:** `readRow` gives `"not-held"` past `RESIDENT_ATTRIBUTE_MAX_BYTES` (`canvas/limits.ts`, `withinAttributeCeiling`), and also for a kept `"match"`. "Its memory limit for attributes" is the 256 MiB of copied attribute bytes; a kept match column has no bound of its own (KNOWN-LIMITATIONS item 51). "In this view" holds, because a reloaded batch is read again.
- **3:** `{columns}` is `notProjected`. "Up to 32 … at a time" is `ATTRIBUTE_PROJECTION_MAX`, which equals the engine's `MAX_PROJECTED_ATTRIBUTES`, per open.
- **4:** `displayValue` for kind null.
- **5:** "since this dataset was opened" holds: the item stays until the next open.
- **6:** "No request was sent to the kernel" holds.
- **8:** "the app will not guess …" holds: the batch is refused rather than read by position.
- **9:** `isReadableAttributeType`.
- **10:** `readCell`.
- **11, "The map was cleared":** true on both arms. Baseline: `endSession` then `clearResidency`. Candidate, the shipped default: `endCandidateSession` then `clearAllTiles`.
- **11, "can no longer be identified":** the latched hover readout.
- **11, "Reopen the dataset to continue":** the latch holds until reopen.
- **12:** as for 11.
- **13:** the refusal fires at the second occurrence.
- **14:** the geometry column travels as GeoArrow.
- **15:** true for both arms (the batch's `id` is the feature ID).
- **18:** `columns: null` is the wire's no-projection value (`ViewportQueryRequest.columns`; SKP-V0.md §9, skp/0.6).
- **19:** the count is checked first (`admit_projection`; SKP-V0.md §9.4 step 2).
- **20:** the list matches `admit_attribute_type`: Utf8, Boolean, Int8–64 and UInt8–64, Float32, Float64, and a dictionary over an admitted scalar. LargeUtf8 and Utf8View are refused, but the product connection exports text only as Utf8 (`engine/tests/large_utf8_and_utf8_view_admission.rs`).
- **16:** "DuckDB recognizes the full name …" and "cannot reliably select" are true in the exported arm.

## 2. Places G-AC10 changes

**Product (20).**

Shell (12):
- `feature/FeatureTab.tsx`: 1, 2, 3, 7 and 12;
- `attributes/values.ts`: 4 and 10;
- `App.tsx`: 5;
- `console/surfaceRegistry.ts`: 6;
- `canvas/decodeBatch.ts`: 8 and 9;
- `canvas/HoverReadoutView.tsx`: 11.

Engine (7): `engine/src/attributes.rs`, the `Display` arms for 13, 14, 15, 16, 17, 19 and 20, and `type_check`'s detail. Item 16 also changes the `ColumnNameNotAddressable` variant and the sites that build it.

Kernel (1): `kernel/src/skp.rs`, item 18 and its X17 comment. `kernel/src/dataset_ref.rs`, which the custodian's table named, holds no AC10 text. Its only hit is "declared ceiling" in another message.

**Fixtures (8).** The `message` of the eight `v0-error-projection_*.json` files, and `fields.detail` in the `name_not_addressable` and `type_not_admitted` files.

**Comments that state the Old or its placeholder status:**
- `values.ts`: "(a P6 placeholder)";
- `App.tsx`: the comment on `ATTRIBUTES_NOT_HELD_TEXT`;
- `HoverReadoutView.tsx`: "No test asserts it verbatim";
- `skp.rs`: X17, "never an instruction";
- `attributes.rs`: the comment over `ColumnUnknown` (round 17 item 4), if the comma part changes;
- `decodeBatch.ts`: the comment near `UnexpectedProjectionError`, to be read in the form.

**Tests that pin an Old now and must change:**
- `FeatureTab.test.tsx`: the coverage-lost notice sentence, `toContain("lost coverage")`, the `Not projected: d32. 3 projectable columns …` literal, `toContain("not held")`, and `toContain("No attribute column is projected")`;
- `App.attributes.test.tsx`: the `Not projected: d32.` literal and `toContain("not held")`;
- `App.lateResult.test.tsx`: `toContain("lost coverage")`;
- `HoverReadoutView.test.tsx`: `toContain("lost coverage")`;
- `TableTab.test.tsx`: the `"[P6 placeholder] NULL"` literal;
- `e2e/attributes.mjs`: `NULL_MARKER`;
- `engine/src/attributes.rs`, test `the_reserved_id_refusal_states_the_reserved_name_on_the_wire_and_keeps_publishs_text`, only if arm 2 of 15 changes.

Recorded-mutation comments that quote Old text are history and stay.

**Tests to add:**
- each New, asserted verbatim (round-5 precedent: a rewording breaks a test);
- a shell test of the `feature.inspect` statement;
- `decodeBatch.test.ts`: the message of each throw (today it asserts the class only);
- an engine unit test per `Display` arm, with values;
- a kernel test that runs every `skp.projection_*` refusal live and asserts `message` and `fields.detail` equal the fixture's. None exists: `every_projection_refusal_matches_its_committed_error_fixture_shape` compares the code and the key set only, and `fixtures.rs` round-trips each fixture against itself.

**Places that stay:**
- the filter's "is not a column this dataset carries" (`engine/src/predicate.rs`, `e2e/filter.mjs`, `e2e/filter-panel.mjs`, `App.test.ts`, KNOWN-LIMITATIONS near item 5, walkthrough row E-247);
- publish's texts (`From<ProjectionError> for EngineError`, O1 and O2);
- `NotAddressableFact::render`;
- ADR-023's text, which is accepted and immutable;
- `refusalGuidance`'s coverage-lost placeholder, which is not AC10's.

**Walkthrough and KNOWN-LIMITATIONS.** None quotes an AC10 string. Each Old below is verbatim; the proposed New is unchanged (open point 13):
- KNOWN-LIMITATIONS item 51: `Inspecting a feature of such a batch shows that its attributes are not held, and the column it kept is not shown there.` and `From the first such batch until the next dataset is opened, the status bar says that some features' attributes were not held.`
- Walkthrough rows AC2, AC10 and AC12, and e2e README's colour-refill paragraph, paraphrase the same strings.

**How 13 to 20 travel.** SKP `viewport_query`, then `build_viewport_query` and `admit_projection`, then `projection_error_of` (or the boundary mint for 18), which produces `SkpError{code, message: e.to_string(), fields}`. The reply is synchronous, before any lease or mint. From there:
- On the untiled first look, `reportViewportOutcome` passes it through `formatRefusal`, which keeps `message` verbatim, to the canvas strip.
- A tile request's refusal goes to the session log only (`logMintRefused`, by KNOWN-LIMITATIONS item 56's comment; not read here).

The shell never sends a refused projection in ordinary use: `projectionFor` uses describe's `projectable`, caps at 32, and sends null, never `[]`. So all eight are reached only by another SKP client or a dev hook. No MCP adapter consumes `viewport_query`. Publish and the CLI render their own `EngineError` texts. The bundle carries none of these.

Strings 8, 9 and 10 are thrown inside sink callbacks and become a `SinkPoisoned` terminal (`streaming/adapterWs.ts`). Where the operator sees that detail was not traced.

**Mutations.** Each is caught by the test named. No record calls a `verify-mutation` run an observation of a mutation.
- Shell: restore `NOT_HELD_TEXT`'s Old. The verbatim Feature tab test catches it.
- Engine: restore `ColumnDuplicated`'s Old. The new engine `Display` test catches it.
- Engine, item 16: always emit the U+0000 sentence. The engine test on the exported arm catches it.
- Kernel: restore 18's Old. The live-against-fixture kernel test catches it.
- Protocol: revert one fixture's message. The same kernel test catches it.

**Estimate:**
- shell: about 14 files and 110 lines;
- engine, kernel and protocol: about 13 files and 190 lines;
- total: about 27 files and 300 lines.

**Shape of the piece:**
- **Full form: yes.** Main gives no reason against it. It gives reasons for: 16 is code beyond a literal, the change spans three modules, and wire fixtures change.
- **Split: yes, recommended.** The shell piece takes 1 to 12, 7 included; the wire piece takes 13 to 20 across engine, kernel and fixtures together, because the live-against-fixture test spans them. My reason: ADV-2026-12-06-01 item 9 (paraphrase) makes 13 to 20 a piece of their own with both gates. ADV-2026-12-06-40 lists one node. Open point 1.

## 3. Security posture

**docs/09: changes nothing, on the code read.** No new data and no new path. 17 already lists names. 16 must keep names escaped: `fixtures.test.ts` asserts that no raw U+0000 appears. docs/09's own text was not read for this draft, so the form gate should confirm.

**ADR-019 and ADR-020 admission: changes nothing.** Codes, field keys, order, and the pre-lease, pre-mint placement are unchanged (SKP-V0.md §9.4). 16's variant change must not move the check. The ADRs' text was not read.

**What the page may call: changes nothing.** No command is added, and no `capabilities/` file is touched. The folder was not read.

**Is changing a refusal's text a wire-contract change?** SKP-V0.md §5 makes `message` the engine's `Display` text, verbatim, and "the refusal UX". `fields` carry the machine contract. §1 item 13 makes "any field change" a new version string. A message text change, and a change to the `detail` value, is not a field-set change, so by the document's words no new literal is needed. What it asks:
- the fixtures change in the same commit;
- a dated note in SKP-V0.md §9;
- §9.5's sentence that the `message` states the comma omission is honoured or noted (open point 6);
- the advisor confirms (open point 12).

docs/04: Grep found no matching text, and it was not read.

## 4. The twin

I expect release/v0.2 to hold the same Olds. The readers found identical files and counts for both span groups, and the sitting's rows at ad2088a8 match main. Olds 4 and 6 were not searched on V02. On v0.2, 13 to 20 change what the kernel sends (ADV-2026-12-06-14 item 7). The twin is its own node after the merge (ADV-2026-12-06-40 item 5).

## 5. Open points

None of these is answered by ADV-2026-12-06-01, -14, -34 or -40, or by ADV-2026-12-12-06, -07 or -08.

1. **Split.**
   - Place: the node.
   - Choices: one piece; two pieces (shell, wire); three pieces (by module).
   - Recommendation: two pieces (reasons in section 2).
2. **Rendering of value slots.**
   - Place: 3 `{columns}`, 8's three lists and the `(absent)` case, 9 `{name}`, 13 to 17 and 20's curved quotes around the rendered name, and 16's ␀ against `\u0000`.
   - Choices: plain text or JSON; `render_visible_escape` or raw.
   - Recommendation: keep the escape wherever it exists today, for docs/09.
3. **String 3.**
   - Place: `unprojectedLine`.
   - Choices: whether "Additional" stands when part (a) is absent; a typed `32` or `ATTRIBUTE_PROJECTION_MAX`.
   - Recommendation: the constant, rendering 32.
4. **String 15's second arm.**
   - Choices: the New replaces both arms, or only `column == id_column`.
   - Recommendation: both. The reserved-arm test changes, and publish's text stays.
5. **String 16.**
   - Choices: carry `NotAddressableFact` on the variant, or the exported name and a U+0000 flag.
   - Recommendation: carry the fact; `render()` unchanged.
6. **String 17's comma-omission part.** The human gave no words, and SKP-V0.md §9.5 requires the message to state the omission.
   - Choices: keep the Old part words; ask the human; amend §9.5 with a dated note.
   - Recommendation: send it to the advisor.
7. **`detail` values for 16 and 20.**
   - Choices: the New's sentence, the Old detail, or the detail without its mark.
   - Recommendation: the advisor rules. It is a wire field value.
8. **Round 7 rule ("Engine messages state engine facts; owners state consequences") against the instructions in 13, 14, 15 and 18, and "The app" in 16.**
   - Recommendation: the human's own words stand. Rewrite X17 to cite AC10. The advisor confirms that 16's last sentence states an engine fact (the engine does the selecting).
9. **String 4 in the Table.**
   - Choices: shared or Feature tab only.
   - Recommendation: shared (one constant).
10. **String 6 against ADR-027 decision 2's explicit "no API equivalent exists".** Every other class-C row starts with that phrase.
    - Recommendation: the advisor rules. I cannot amend the ADR.
11. **Fixtures.**
    - Choices: values as the human typed them, or what the live kernel emits.
    - Recommendation: what the live kernel emits, proven by the new live-against-fixture test.
12. **SKP version.**
    - Choices: no new literal plus a dated note; or a bump.
    - Recommendation: no bump (§1 item 13 is about fields).
13. **KNOWN-LIMITATIONS 51, walkthrough rows AC2, AC10 and AC12, and e2e README.**
    - Recommendation: unchanged (true paraphrase). The AC10 row stays as the sight record.
14. **Test style.**
    - Choices: verbatim, or `toContain`.
    - Recommendation: verbatim for each New (round-5 precedent).

## Files read

Directives and consults:
- `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md`
- the ADV-2026-12-06-01, -34 and -40 directives
- the ADV-2026-12-07-05 directive
- the ADV-2026-12-12-06, -07 and -08 directives
- the three advisor drafts awaiting the human (ADV-2026-12-14-02, -07, -13)
- the approved ADV-2026-12-06-14 draft
- the custodian table (2026-12-06)
- the readers' part-2 inventory
- `state/drafts/sitting-script-2026-11-24.md`
- `state/consults/2026-11-21-operator-sitting-queue-sitting-script-2026-11-24-split-worker-report.md` (Grep)
- `governance/forms/frontends/G-N2-N2-TO-N6-AND-THE-EXTENT-ROW-PREREGISTRATION.md`

Shell, under `frontends/shell/src`:
- `feature/FeatureTab.tsx`, `feature/FeatureTab.test.tsx`
- `feature/clickEffect.ts`, `feature/clickEffect.test.ts` (Grep)
- `attributes/values.ts`, `attributes/projection.ts`
- `App.tsx` (parts), `App.attributes.test.tsx` (part)
- `canvas/decodeBatch.ts`, `canvas/limits.ts`, `canvas/WorkingCanvas.tsx` (parts), `canvas/HoverReadoutView.tsx`
- `streaming/adapterWs.ts` (part)
- `table/TableTab.tsx`
- `console/surfaceRegistry.ts` (parts), `console/consoleLanguage.test.ts`
- `admission/formatRefusal.ts`
- `skp/__tests__/fixtures.test.ts` (parts)

Shell, other:
- `frontends/shell/MANUAL-WALKTHROUGH.md`: Part AC and Grep hits
- `frontends/shell/e2e`: Grep hits

Engine, kernel and protocol:
- `engine/src/attributes.rs` (parts and tests)
- `engine/src/addressability.rs`
- `kernel/src/skp.rs` (parts)
- `kernel/tests/skp_projection.rs` (parts)
- `protocol/skp/tests/data/` (the eight fixtures)
- `protocol/skp/tests/fixtures.rs`
- `protocol/skp/src/v0/commands.rs`
- `protocol/skp/SKP-V0.md`: §1 items 8 and 13, §5, §9 (skp/0.6 and skp/0.7), §9.4, §9.5

Docs:
- `KNOWN-LIMITATIONS.md`: items 51 to 57 and the Grep hits
- `docs/adr/ADR-027-action-console-and-display-truth.md`: Decision
- `kernel/src/dataset_ref.rs`: Grep only

## Paths needed and not given

docs/04, docs/09, ADR-019, ADR-020, the `capabilities/` folder, `engine/src/dataset.rs` (exported-name reconciliation), `streaming/tileViewportStreamManager.ts`, `table/tableSource.ts`, the shell's display of a `SinkPoisoned` detail, and release/v0.2.

## Departures

- I read files beyond the table's list (engine, console, click, table, protocol) to find each Old.
- I used Grep over records under `state/consults` to compare with the sitting.
- My reading of "placeholder-free" is as given above (value slots).
- I computed no hashes.
- I proposed no words, as the brief asks, although my definition's wording-blocks rule would have me draft words.
- I made one Read of a guessed path, `docs/04_Kernel_Protocol.md`, against the rule against looking for paths not given. It returned "Path does not exist". I then grepped `docs` with the glob `{04_*,10_*}` and found no match.

REPORT PATH: state/drafts/2026-12-15-g-ac10-wordings-and-kernel-refusals-architect-draft.md
No call was refused.
