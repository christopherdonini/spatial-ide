# G-AC10, the wire piece: the human's wordings 13 to 20 as the eight `skp.projection_*` refusal messages (engine, kernel, wire fixtures, wire document). Full-form preregistration

**PLAN node:** `strings-g-ac10-wire-refusals-13-to-20` (lane kernel-protocol).

**Authority, by id and path. Each is cited by item and never by line, except where a line is named in words below.**
- The human's AC10 line and their wordings 13 to 20, in block (iii) of their sitting answers: `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md`. The AC10 line is that file's line 56. Wording n is on line 56 + 2n, so 13 to 20 are on its lines 82, 84, 86, 88, 90, 92, 94 and 96.
- ADV-2026-12-06-14 item 4, as the human approved it. The draft is `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-for-the-humans-approval-on-all-the-strings-of-the-sitting-so-far-not-the-humans-words.md`. The approval is `state/directives/2026-12-06-the-humans-message-adv-2026-12-06-32-14-and-11-approved-the-toolchain-stays-the-results-of-labs-10-and-11-as-leads-for-the-advisor.md`.
- ADV-2026-12-15-07: `state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-07-g-ac10-two-pieces-shell-and-wire-wording-6-held-out-for-the-human-full-forms.md`. It is the advisor's ruling under the delegation, not the human's words.
- ADV-2026-12-17-53 item 4: `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-53-the-docs-only-form-stands-the-five-twins-all-wait-the-three-unbuilt-main-pieces-go-first.md`.
- ADV-2026-12-06-40 items 1, 3, 4 and 5: `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-40-the-strings-pieces-the-seven-groups-and-their-order-span-checks-before-each-form-and-the-twins-after-each-merge.md`.
- ADV-2026-12-06-01 item 9 and ADV-2026-12-12-08 items 2 and 3, by id.

**Grounds:** architecture (ADV-2026-11-18-02 item 2 (b)).

**Drafted by:** the architect agent (Opus 5.5). The reviewer alone gates this form (ADV-2026-12-15-07 item 21).

**Made from:**
- the architect's first draft, `state/drafts/2026-12-15-g-ac10-wordings-and-kernel-refusals-architect-draft.md`;
- the custodian's span check at 3155382e, `state/consults/2026-12-15-the-strings-piece-g-ac10-the-span-check-at-3155382e-by-the-custodians-script.md`;
- ADV-2026-12-15-07.

**Read at:** main 85f2124dd98ca69e8dc7d9f2dba454bc6e73eccc. Every Old, symbol and test name below is as it stands at that commit.

**Base:** main at this form's commit. The piece is cut from main (ADV-2026-12-06-40 item 1).

**Order:**
1. This form is committed.
2. The custodian runs a span check at its commit.
3. The reviewer alone gates this form (ADV-2026-12-15-07 item 21).
4. The build follows.

No code is written before those three steps.

**Append-only:** after its commit this form changes only by amendments appended to §11.

**What this piece does not carry:**
- wordings 1 to 12 of AC10 (the shell piece, and wording 5's piece);
- wording 6 and point 10, which wait for the human (ADV-2026-12-15-07 items 1 and 14);
- the twin on `release/v0.2`, which is its own node, `strings-g-ac10-wire-refusals-twin-on-release-v0-2` (§9.7).

---

## §0 Disclosure

### 0.1 Conventions

- "Verbatim" marks text copied byte for byte from the source named beside it. "The same words" marks text copied with marks added. Everything else in this form is the architect's words: paraphrase where it reports a source, and proposal where it says what the build does.
- "New n" is the text of the human's wording n: what stands between the first and the last backtick of block (iii)'s line 56 + 2n.
- "The fixture value" of a slot is the value the slot holds in New n as the human typed it. The committed fixture holds the same value.
- The human's preamble on the AC10 line, verbatim from block (iii)'s line 56:

  ```text
  AC10: 7 stands. My wording for the others follows. For messages with optional parts, show only the parts that apply.
  ```

  This preamble governs 16's three sentences and 17's list sentence (§0.2).

### 0.2 The eight strings

The build worker copies each New **by script from the filed block (iii)**. It never copies one from this form or from a ruling.

Every byte outside a value slot is the human's, their curved quotation marks included (ADV-2026-12-15-07 item 6; ADV-2026-12-06-01 item 9). Each slot is filled as the code fills it today: in 13 to 17 and in 20, what stands between the backticks today stands between the human's curved quotation marks. In 16 the name keeps the engine's visible escape (`render_visible_escape`, in `engine/src/addressability.rs`). The human typed the null character as U+2400. The message shows it as the six characters `\u0000`, as it does today (item 6).

`message` alone changes. No key and no value of `fields` changes, in the code or in a fixture (item 11).

**13: `skp.projection_column_duplicated`.**
- Old, verbatim whole lines from `engine/src/attributes.rs`, `impl std::fmt::Display for ProjectionError`, the `ColumnDuplicated` arm:

  ```text
              Self::ColumnDuplicated { column } => {
                  write!(
                      f,
                      "refused: `{column}` is named twice in the declared projection"
                  )
              }
  ```

- New 13, verbatim from block (iii)'s line 82:

  ```text
  13. `refused: the attribute list includes “zone” twice. Include it only once.`
  ```

- Slot: “zone”. Its expression is the arm's `column`, raw, as today.

**14: `skp.projection_column_is_geometry`.**
- Old, verbatim, the same `Display`, the `ColumnIsGeometry` arm:

  ```text
              Self::ColumnIsGeometry { column } => write!(
                  f,
                  "refused: `{column}` is the geometry column; it already travels as GeoArrow"
              ),
  ```

- New 14, verbatim from block (iii)'s line 84:

  ```text
  14. `refused: “geometry” is already included as the feature geometry (GeoArrow). Leave it out of the attribute list.`
  ```

- Slot: “geometry”, which is `column`, raw.

**15: `skp.projection_column_is_identity`, the first arm alone (item 8).**
- Old, verbatim, the `ColumnIsIdentity { column, id_column } if column == id_column` arm:

  ```text
              Self::ColumnIsIdentity { column, id_column } if column == id_column => write!(
                  f,
                  "refused: `{column}` is this dataset's identity column; it already travels as \
                   `id`, and a second identity-shaped column is two names for one fact"
              ),
  ```

- New 15, verbatim from block (iii)'s line 86:

  ```text
  15. `refused: “id” is already included as the feature ID. Leave it out of the attribute list.`
  ```

- Slot: “id”, which is `column`, raw.
- The second arm, `ColumnIsIdentity { column, id_column }` with no guard, keeps its text. Its test `the_reserved_id_refusal_states_the_reserved_name_on_the_wire_and_keeps_publishs_text` stays (item 8).

**16: `skp.projection_column_name_not_addressable`.**
- Old, verbatim, the `ColumnNameNotAddressable` arm:

  ```text
              Self::ColumnNameNotAddressable { column, detail } => write!(
                  f,
                  "refused: `{}` is not addressable — {detail}",
                  crate::addressability::render_visible_escape(column)
              ),
  ```

- New 16, verbatim from block (iii)'s line 88:

  ```text
  16. `refused: the field name “nu␀l” contains a hidden null character (U+0000). DuckDB recognizes the full name but reports it as “nu” in its Arrow output. The app cannot reliably select the intended field.`
  ```

- Slots:
  - “nu␀l” is `render_visible_escape(column)`, which shows `nu\u0000l`;
  - “nu” is `render_visible_escape(exported)`, the same expression `NotAddressableFact::render()` uses today for the exported name.
- **The variant carries the fact (item 9).** `ProjectionError::ColumnNameNotAddressable` becomes `{ column: String, exported: Option<String>, detail: String }`.
  - `column` is the fact's bound name, as today.
  - `exported` is `NotAddressableFact::exported`, taken in `check_geometry_and_identity` as `fact.exported.clone()`.
  - `detail` is `fact.render()`, unchanged. The shared `render()` is not changed.
  - **This is the form's reading of "carries the fact".** The struct `NotAddressableFact` is `pub(crate)` in the `pub(crate)` module `addressability`. Putting it on a variant of the `pub` enum would expose a crate-private type: Rust's `private_interfaces` lint fires on it, and `-D warnings` fails the build. Making the struct `pub` would add a `pub` item with no product caller outside the crate. So the variant carries the fact's members.
  - The field `exported` has a product caller: this `Display` arm, which `kernel/src/skp.rs`'s `projection_error_of` renders through `e.to_string()`.
- **Which sentence shows in which arm (item 9; the preamble):**
  - sentence 1, `the field name “…” contains a hidden null character (U+0000).`, shows when `column` holds U+0000;
  - sentence 2, `DuckDB recognizes the full name but reports it as “…” in its Arrow output.`, shows when `exported` is `Some`;
  - sentence 3, `The app cannot reliably select the intended field.`, always shows.
  - The message is `refused: ` followed by the sentences that show, joined by one space. `refused: ` stays in every arm, because each of the eight messages opens with it.
  - The three arms and what each reads:

    | arm | reached on the pinned DuckDB | message |
    |---|---|---|
    | U+0000, with an exported name | yes (§0.4) | sentences 1, 2, 3 |
    | U+0000, with no exported name | no (§0.4; D-2) | sentences 1, 3 |
    | no U+0000, with an exported name | no (§0.4; D-1) | sentences 2, 3 |

**17: `skp.projection_column_unknown`.**
- Old, verbatim, the `ColumnUnknown` arm's writes:

  ```text
                  write!(
                      f,
                      "refused: `{}` is not a column this dataset carries (it has: {}",
                      crate::addressability::render_visible_escape(column),
                      kept.join(", ")
                  )?;
                  if omitted > 0 {
                      write!(f, "; {omitted} name(s) containing a comma omitted")?;
                  }
                  write!(f, ")")
  ```

- New 17, verbatim from block (iii)'s line 90:

  ```text
  17. `refused: this dataset has no field named “nope”. Available fields: id, geometry, area, zone.`
  ```

- Slots:
  - “nope” is `render_visible_escape(column)`, as today;
  - the list is `kept.join(", ")`, as today: every `known_columns` name without a comma, each through `render_visible_escape`.
- **The comma part is the advisor's words, not the human's** (ADV-2026-12-15-07 item 10). When `omitted > 0`, this sentence follows the list after one space. Verbatim from that ruling's fenced line under item 10:

  ```text
  Not listed: {omitted} field name(s) containing a comma.
  ```

  The slot is today's `omitted`.
- **The empty list (item 10's question).** `kept` is empty only when every name of the dataset holds a comma. Then `omitted` is at least 1, because the geometry column is always in `file_schema`. Under the human's preamble the "Available fields" sentence does not apply and is left out. The message reads `refused: this dataset has no field named “nope”. Not listed: 1 field name(s) containing a comma.`, with the count in its slot. This needs no new words, so nothing goes to the advisor. Ordinary use does not reach it (D-3).

**18: `skp.projection_empty_list` (a kernel literal, no slot).**
- Old, verbatim, from `kernel/src/skp.rs`, `viewport_query_build_error_of`, the `ViewportQueryBuildError::ProjectionEmptyList` arm:

  ```text
              "refused: an empty projection (`columns: []`) is not admitted; the wire's own \
               no-projection value is `columns: null`",
  ```

- New 18, verbatim from block (iii)'s line 92:

  ```text
  18. `refused: columns cannot be an empty list ([]). To request no attribute fields, use columns: null.`
  ```

**19: `skp.projection_too_many_columns`.**
- Old, verbatim, the `TooManyColumns` arm:

  ```text
              Self::TooManyColumns { limit, saw } => write!(
                  f,
                  "refused: the declared projection names {saw} column(s), over the declared ceiling \
                   of {limit}"
              ),
  ```

- New 19, verbatim from block (iii)'s line 94:

  ```text
  19. `refused: 33 attribute fields were requested. The maximum is 32.`
  ```

- Slots: 33 is `saw` and 32 is `limit`, as today.

**20: `skp.projection_type_not_admitted`.**
- Old, verbatim, the `TypeNotAdmitted` arm:

  ```text
              Self::TypeNotAdmitted {
                  column,
                  arrow_type,
                  detail,
                  ..
              } => {
                  write!(f, "refused: `{column}` is {arrow_type} — {detail}")
              }
  ```

- New 20, verbatim from block (iii)'s line 96:

  ```text
  20. `refused: “d32” has type Date32, which is not supported for live attribute display. Supported types: UTF-8 text, Boolean, 8/16/32/64-bit integers, Float32, Float64, or a dictionary over one of those types.`
  ```

- Slots: “d32” is `column`, raw. Date32 is `arrow_type`, as today: `field.data_type().to_string()` in `type_check`.
- `detail` leaves the message. It stays in `fields`, unchanged, its `[B1 close placeholder]` text included (item 11; D-7).

**The round 7 rule gives way** for these eight messages and for no other (item 12). §2.2 gives the comments that say so and name AC10.

### 0.3 The span check

- The custodian's check at 3155382e found each Old fragment of 13 to 20 on main. It also found them on `release/v0.2` (53067778), and none in PR 413.
- It found `ColumnNameNotAddressable` in six files:
  - `engine/src/attributes.rs`
  - `engine/tests/b1_projection_hostile_names.rs`
  - `kernel/src/skp.rs`
  - `kernel/tests/publish.rs` (in a comment only)
  - `kernel/tests/skp_projection.rs`
  - `protocol/skp/SKP-V0.md`
- A second span check runs at this form's commit (Order, step 2). Every Old above must be found where §0.2 names it, and nowhere else outside `state/`, `governance/`, `site/` and `spikes/` (§2.4 names the texts that only look alike). If any is not, the build waits and the finding goes to the advisor.

### 0.4 The settlement of wording 16 (ADV-2026-12-15-07 item 4)

**The question:** whether a name without U+0000 can reach the arm with an exported name.

**The answer: it cannot, on the pinned DuckDB. Clause 16 is true there.** The grounds, by file and symbol, at 85f2124d:
- The exported arm needs `EXPORTED_NAME_KEY` (`spatial.exported_name`) on the field. `not_addressable_for_field` reads it in `engine/src/addressability.rs`.
- `probe_schema` in `engine/src/dataset.rs` sets that key only at a position where DuckDB's Arrow export name differs from DESCRIBE's name. Where the two lists differ in length, it refuses the open with `InternalInconsistency`.
- The mechanism the engine documents for such a difference is the Arrow export cutting the name at its first U+0000:
  - the doc of `ProjectionError::ColumnNameNotAddressable`;
  - the module doc of `engine/tests/b1_projection_hostile_names.rs`;
  - SKP-V0.md §9.5's `skp/0.7` note.
- `the_schema_probe_classifies_by_position_and_keeps_duckdbs_own_renames` (N-15) shows the key present exactly at the positions whose name holds U+0000. DuckDB's own renames of names without U+0000 are the same in both reads and carry no key:
  - an empty name becomes `C2`;
  - names that collide after case folding take a `_1` suffix.
- The `hostile_names_*` tests in the same file read back, unchanged, names with:
  - quotes and backslashes;
  - commas and newlines;
  - keywords and `;--`;
  - spaces;
  - a Unicode confusable;
  - case folding.
- The arm with U+0000 and no exported name is not reached either: N-15 shows the export cuts every name that holds U+0000.

**Declared:** the rule is positional. A DuckDB build whose Arrow export differed from DESCRIBE for another reason would reach the exported arm with a name that has no U+0000. This form gives that arm its message (§0.2, sentences 2 and 3), names it in the arm's source comment, and declares it as gap D-1 and invalidator I-1.

---

## §1 What the piece may and may not claim

**It may claim, once its gates pass:**
- the eight `skp.projection_*` messages read as the human worded them, with each slot filled as today;
- the comma part of 17 is the advisor's;
- each committed error fixture is what the live kernel sends;
- no code, key, value of `fields`, order of the checks, or place of the checks before any lease or mint changed.

**It may not claim:**
- that an operator sees any of the eight in ordinary use. The shell's `projectionFor` (`frontends/shell/src/attributes/projection.ts`) sends only `describe`'s projectable names, at most `ATTRIBUTE_PROJECTION_MAX` (32), and `null` when there are none (D-6).
- that `detail` is hidden from the user. The Console shows it (§12, OP-1).
- that 16's arms without U+0000, or without an exported name, were reached by a file.

---

## §2 Clauses, places and comments

### 2.1 Each clause checked against the code at 85f2124d

All 19 clauses are true. Each is true in the arms named, with the gaps declared in §5.5.

| # | clause | true because (file, symbol) |
|---|---|---|
| 13a | the attribute list includes “{column}” twice | `admit_projection`'s pass 2 refuses `ColumnDuplicated` at the second occurrence of a name already seen (`engine/src/attributes.rs`). A list naming it three or more times is refused at the second occurrence and does include it twice (D-4). |
| 13b | Include it only once. | An instruction. A list without the repeat passes this check (the same pass). |
| 14a | “{column}” is already included as the feature geometry (GeoArrow) | `check_geometry_and_identity` refuses when `name == geometry_column`. The geometry travels in every batch as GeoArrow; `ColumnIsGeometry`'s own doc says so. |
| 14b | Leave it out of the attribute list. | An instruction. Without it the check passes and the geometry still travels. |
| 15a | “{column}” is already included as the feature ID | The first arm needs `column == id_column`. `id_column` is `identity().source().source_column()` (`Dataset::admit_projection` in `engine/src/stream.rs`), the column that `build_sql` reads `AS "id"`. It is `id` for a native identity, the mapped column under a declaration, and `file_row_number` on the session tier (D-5). |
| 15b | Leave it out of the attribute list. | An instruction, as 14b. |
| 16a | the field name “{escaped}” contains a hidden null character (U+0000) | Shown only when `column` holds U+0000 (§0.2). The escape renders it as `\u0000`. |
| 16b | DuckDB recognizes the full name | DESCRIBE binds the full name. `probe_schema` names the field by DESCRIBE's name. |
| 16c | but reports it as “{exported}” in its Arrow output | Shown only when `exported` is `Some`, which is the Arrow export's name at that position (`probe_schema`, `EXPORTED_NAME_KEY`). |
| 16d | The app cannot reliably select the intended field. | `NotAddressableFact::render()` says no SELECT list built from either name can be trusted to reach it, and the check refuses before any statement. |
| 17a | this dataset has no field named “{escaped}” | `admit_projection`'s pass 1 refuses `ColumnUnknown` when the name is not in `file_schema` (DESCRIBE names). `id` is taken first as identity. |
| 17b | Available fields: {list}. | `known_columns` holds every `file_schema` name. The list holds those without a comma (ADV-2026-12-15-07 item 2: "Available fields" is the fields the dataset has). |
| 18a | columns cannot be an empty list ([]) | `build_viewport_query` refuses `Some(names) if names.is_empty()` as `ProjectionEmptyList`. |
| 18b | To request no attribute fields, use columns: null. | `columns: null` is the wire's no-projection value (`ViewportQueryRequest.columns`; SKP-V0.md §9). |
| 19a | {saw} attribute fields were requested | `saw` is `names.len()`. |
| 19b | The maximum is {limit}. | `limit` is `MAX_PROJECTED_ATTRIBUTES` (32), checked before any name (`admit_projection`). |
| 20a | “{column}” has type {arrow_type} | `arrow_type` is the field's Arrow type rendered (`type_check`). |
| 20b | which is not supported for live attribute display | `TypeNotAdmitted` is raised exactly when `admit_attribute_type` refuses the type. |
| 20c | Supported types: UTF-8 text, Boolean, 8/16/32/64-bit integers, Float32, Float64, or a dictionary over one of those types. | `admit_attribute_type` and `is_admitted_scalar` admit `Utf8`, `Boolean`, `Int8` to `Int64`, `UInt8` to `UInt64`, `Float32` and `Float64`, and a `Dictionary` whose value type is one of those. `LargeUtf8` and `Utf8View` are refused, but the product connection exports text only as `Utf8` (`engine/tests/large_utf8_and_utf8_view_admission.rs`, `exported_zone_field`). |

**The advisor's sentence**, `Not listed: {omitted} field name(s) containing a comma.`: `omitted` is the count of `known_columns` names holding a comma, and `known_columns_wire_field` leaves out exactly those. SKP-V0.md §9.5's sentence that the refusal's own `message` states the omission stays true.

### 2.2 Product files: the places that change, with each comment's Old and New

**`engine/src/attributes.rs`**
- `ProjectionError::ColumnNameNotAddressable` gains `exported: Option<String>`.
  - Old doc: unchanged.
  - New: one doc sentence is appended, in the architect's words: "`exported` is the name DuckDB's Arrow export reports at this position when it differs from the bound name (`NotAddressableFact::exported`); `detail` is the fact's `render()`, unchanged."
- `check_geometry_and_identity` builds the variant with `exported: fact.exported.clone()`.
- `impl From<ProjectionError> for EngineError`: the arm's pattern becomes `{ column, detail, .. }`. Publish's text does not change.
- `impl std::fmt::Display for ProjectionError`: the seven arms of §0.2. 16's shape is in §0.2. 17's: write sentence 17a; write " Available fields: {list}." if `kept` is not empty; write the advisor's sentence after one space if `omitted > 0`.
- **Comments.** None exists at 85f2124d where these go (Old: none).
  - Above the `impl` (New, the architect's words): `// The operator-visible-text rule (RULED 2026-09-16, round 7, item 1) gives way for the messages of the arms marked AC10 below, and for no other (AC10; ADV-2026-12-15-07 item 12).`
  - Inside each changed arm, on its own line, item 20's words and no more, verbatim from ADV-2026-12-15-07 item 20: `// the human's own wording at their sitting (AC10; approved with ADV-2026-12-06-14 item 4)`. The changed arms are 13, 14, 15's first arm, 16, 17, 19 and 20.
  - In 17's arm, one line is added after the existing comment (New, the architect's words): `// The sentence for names left out is the advisor's words, not the human's (ADV-2026-12-15-07 item 10).`
  - In 16's arm (New, the architect's words): `// Sentences 2 and 3 alone, or 1 and 3 alone, are not reached on the pinned DuckDB (its Arrow export differs from DESCRIBE only at U+0000); see the G-AC10 wire form, §0.4.`
- **Comments beside a changed string, each checked for a clause that becomes untrue:**
  - the `ColumnUnknown` arm's comment ("… so this Display states that rather than silently listing a superset …") stays true and is unchanged;
  - the second identity arm's `C-c` comment stays true and is unchanged;
  - the `ColumnIsGeometry` doc stays true and is unchanged;
  - the `ColumnIsIdentity` doc ("[`std::fmt::Display`] states whichever fact applies") stays true and is unchanged;
  - the `From` arm's 12.1(e) comment stays true and is unchanged.

**`kernel/src/skp.rs`**
- `viewport_query_build_error_of`: the 18 literal.
- The X17 comment changes. Its Old, verbatim whole lines:

  ```text
              // X17 (Amendment 5, row 5.6): states a kernel fact, never an instruction — the
              // operator-visible-text rule (RULED 2026-09-16, round 7, item 1). The former text told
              // the caller what to send; this states what the wire already is.
  ```

  Its New is item 20's line, verbatim, then the architect's words:

  ```text
              // the human's own wording at their sitting (AC10; approved with ADV-2026-12-06-14 item 4)
              // X17 (Amendment 5, row 5.6) had this message state a kernel fact only, under the
              // operator-visible-text rule (RULED 2026-09-16, round 7, item 1); that rule gives way
              // for the eight `skp.projection_*` messages and for no other (AC10; ADV-2026-12-15-07 item 12).
  ```

  The Old clause "never an instruction" becomes untrue, so it goes.
- `projection_error_of`: the `ColumnNameNotAddressable` pattern becomes `{ column, detail, .. }`. The fields it builds are unchanged. Its 12.1(f) comment stays true and is unchanged.

### 2.3 Test files

- `engine/tests/b1_projection_hostile_names.rs`: the pattern in `a_nul_in_a_name_renders_as_a_visible_escape_in_every_engine_message_and_detail` (N-1a) has no `..`. It gains `exported: _,` and nothing else. Its assertions stay; they hold under the New (the message still carries `\u0000` and no raw U+0000).
- `kernel/tests/skp_projection.rs`: the new test of §3.

### 2.4 Places that stay, each with its reason

- The publish texts in `impl From<ProjectionError> for EngineError` stay byte for byte. Publish never renders the `Display`.
- `NotAddressableFact::render()` and every `detail` stay (items 9 and 11).
- The second `ColumnIsIdentity` arm and its test stay (item 8).
- These look like the Olds but stay: they are other messages, not the eight.
  - `FilterError::UnknownColumn`'s "refused: `{column}` is not a column this dataset carries" and the filter geometry text "this is the geometry column; it already travels as GeoArrow, …", both in `engine/src/predicate.rs`.
  - Uses of "over the declared ceiling" in `engine/src/descriptor.rs`, `engine/src/predicate.rs`, `kernel/src/dataset_ref.rs` and `frontends/shell/e2e/residency-harness.mjs`.
  - The filter message where `frontends/shell/MANUAL-WALKTHROUGH.md`, `KNOWN-LIMITATIONS.md`, `frontends/shell/src/App.test.ts`, `frontends/shell/e2e/filter.mjs` and `frontends/shell/e2e/filter-panel.mjs` quote it.
- `type_check`'s `detail` text, `[B1 close placeholder]` mark included (item 11).

### 2.5 The walkthrough, KNOWN-LIMITATIONS and the e2e README

Each is checked for a sentence that quotes or describes one of the eight. None of them becomes untrue, and none changes (ADV-2026-12-15-07 item 17).
- `frontends/shell/MANUAL-WALKTHROUGH.md`, row AC10: "The P6 sight of every new string of PR A, and of B1's eight projection refusal messages from their committed error fixtures (`protocol/skp/tests/data/v0-error-projection_*.json`, OPEN-14)…". This stays true: the fixtures carry the New. The result-log line "AC10 (the strings; the eight refusal messages)" stays true.
- `KNOWN-LIMITATIONS.md`: Grep finds no sentence quoting or describing the eight. Its "not a column this dataset carries" in item 85's comment is the filter's message (§2.4).
- `frontends/shell/e2e/README.md`: Grep finds no hit.

---

## §3 Fixtures and the wire document

### 3.1 The eight fixtures

The fixtures are under `protocol/skp/tests/data/`, named `v0-error-projection_<code tail>.json`.
- Each fixture's `message` value becomes New n with its fixture values, which is what the live kernel sends (ADV-2026-12-15-07 item 15).
- In 16's file, the name is the six characters `\u0000` between `nu` and `l`, written `\\u0000` in the JSON text. The `fields` member `column` keeps its raw `\u0000` JSON escape.
- No other line of any fixture changes. Each fixture's diff is one deletion and one insertion, both on its `"message"` line.

### 3.2 The new test that proves the fixtures are what the live kernel sends

**Name:** `every_live_projection_refusal_equals_its_committed_error_fixture` (new), in `kernel/tests/skp_projection.rs`.

**Setup.** As `every_projection_refusal_matches_its_committed_error_fixture_shape` (X9, which stays):
- the multitype dataset;
- the hostile dataset with the column `nu\0l`;
- **one more dataset**, written with `write_hostile_names(path, "id", &[area, zone])` from `engine/src/fixture.rs`. Its file schema is `id, geometry, area, zone`, so the live `known_columns` is the fixture's `id,geometry,area,zone`. The multitype dataset's names differ.

**Cases.** The same columns as X9's eight cases. The `column_unknown` case queries the new dataset.

**Compares.** For each case:
- the live `SkpError` from `SkpHost::viewport_query`, whole: `code`, `message` and every key and value of `fields`;
- equals the fixture deserialized as `spatial_skp::v0::SkpError` (`PartialEq`);
- and its `message` equals the test's own literal for that case, which is New n with its fixture values.

**Also asserts:** each hostile fixture file is unchanged by the run (X9's sha256 pattern).

### 3.3 The wire document

- **No new version** (item 16). §4 item 13 of `protocol/skp/SKP-V0.md` makes "any field change" a new version string. No member of `SkpError` is added, removed or renamed, and no key or value of `fields` changes.
- **A dated note is added at the end of §9.5, in the architect's words (not the human's):**

  ```text
  > **Dated note (<the build commit's date, date -u +%F>; no literal change).** The `message` of each of the eight `skp.projection_*` codes now reads as the human worded it at their sitting (AC10); `skp.projection_column_unknown`'s sentence for names left out for a comma is the advisor's (ADV-2026-12-15-07 item 10). No code, no key or value of `fields`, and no order of the checks changes, and each check still runs before any lease or mint. The eight error fixtures under `protocol/skp/tests/data/` carry the new messages; `protocol/data-plane/` has an empty diff. No member of `SkpError` is added, removed or renamed, so the literal §4 item 3 states stands (§4 item 13).
  ```

- Each build gate confirms this from the document's own words (item 16). A gate that reads it otherwise takes it to the advisor.

---

## §4 Tests and mutations

### 4.1 Tests that stay

These stay unchanged and pass:
- `every_projection_refusal_matches_its_committed_error_fixture_shape` (X9);
- `every_projection_refusal_is_synchronous_typed_and_pre_mint` (K-2);
- `a_projection_naming_a_nul_named_column_is_refused_synchronously_typed_and_pre_mint` (N-4);
- `projectable_and_admission_agree_on_a_nul_named_column` (N-3);
- `describe_projectable_agrees_with_viewport_query_admission_for_every_column` (K-5);
- `the_reserved_id_refusal_states_the_reserved_name_on_the_wire_and_keeps_publishs_text`;
- `each_projection_refusal_is_its_own_variant`;
- `the_count_ceiling_is_checked_before_any_name_is_resolved`;
- `the_multi_failure_order_is_count_then_names_then_per_column_rules`;
- `a_nul_in_a_column_name_is_refused_by_admission_before_any_stream_opens` (N-1);
- `the_schema_probe_classifies_by_position_and_keeps_duckdbs_own_renames` (N-15);
- `every_new_projection_error_fixture_round_trips` (`protocol/skp/tests/fixtures.rs`);
- the Vitest test "a projection_column_name_not_addressable refusal carries column and detail (skp/0.7)" (`frontends/shell/src/skp/__tests__/fixtures.test.ts`).

At 85f2124d no test asserts the text of 13, 14, 15's first arm, 16, 17, 18, 19 or 20. No test literal of the Olds changes.

### 4.2 Tests changed and added

- **Changed:** `a_nul_in_a_name_renders_as_a_visible_escape_in_every_engine_message_and_detail` (N-1a). Its pattern gains `exported: _,` (§2.3).
- **Added (kernel):** every_live_projection_refusal_equals_its_committed_error_fixture (§3.2). It asserts each New verbatim with its fixture values (item 18), as the live message and as the fixture.
- **Added (engine, the test module of `engine/src/attributes.rs`), for the arms no fixture reaches:**
  - the_not_addressable_message_shows_only_the_sentences_that_apply. It builds the variant directly in each of 16's three arms and asserts each whole message verbatim: with U+0000 and an exported name; with U+0000 and none; with an exported name and no U+0000.
  - the_unknown_field_message_states_the_names_left_out_for_a_comma. It asserts verbatim the message with a list and one name left out, and the message whose list is empty (§0.2, 17).

### 4.3 Mutations: one per string, each observed at the build commit and recorded with it

- **Method.** Edit the product text back to its Old at the build commit. Run the named tests. Record the failing test names and their first assertion line. Revert. Show the tree is clean by `git status --porcelain`.
- Each is recorded as observed by that edit and run. A `verify-mutation` run, if one is made, is recorded as a check of a recorded mutation and never as an observation of one (Round 25 item 2).

| M | mutation (restore the Old of) | tests expected to fail |
|---|---|---|
| M-13 | the `ColumnDuplicated` arm | every_live_projection_refusal_equals_its_committed_error_fixture (the duplicated case) |
| M-14 | the `ColumnIsGeometry` arm | the same test (the geometry case) |
| M-15 | the first `ColumnIsIdentity` arm | the same test (the identity case) |
| M-16 | the `ColumnNameNotAddressable` arm | the same test (the not-addressable case); the_not_addressable_message_shows_only_the_sentences_that_apply |
| M-17 | the `ColumnUnknown` arm | the same kernel test (the unknown case); the_unknown_field_message_states_the_names_left_out_for_a_comma |
| M-18 | the `ProjectionEmptyList` literal | the same kernel test (the empty-list case) |
| M-19 | the `TooManyColumns` arm | the same kernel test (the too-many case) |
| M-20 | the `TypeNotAdmitted` arm | the same kernel test (the type case) |

### 4.4 The byte check by script, from the filed block (iii)

- The worker writes a script in a file and runs it. The script reads block (iii)'s lines 82 to 96 and takes each New n between the first and the last backtick. For 16 it replaces U+2400 with the six characters `\u0000`.
- It compares, and prints EQUAL or DIFFER with the source and the byte count of each:
  - (a) each fixture's parsed `message` against New n;
  - (b) each of the kernel test's eight literals, as the compiler reads them, against New n;
  - (c) the 18 product literal, joined across its `\` continuation, against New 18;
  - (d) each other product format string against New n, with each fixture value replaced by the arm's placeholder (`{column}`, `{saw}`, `{limit}`, `{arrow_type}`, or `{}` for an escaped name). For 16 and 17 it compares the format string span by span: each fixed span equals the same span of New n.
  - (e) the advisor's sentence against the fenced line under item 10 of ADV-2026-12-15-07.
- Every line must read EQUAL. The run's whole output goes in the PR body.

### 4.5 No e2e series

No e2e suite asserts any of the eight, and the shell does not change. The CI suites run as on every PR.

---

## §5 Predictions, declared unchanged, invalidators, falsification, declared gaps

### 5.1 Predictions

1. Every test of §4.1 and §4.2 passes at the build head.
2. Each mutation of §4.3 fails the tests it names.
3. Every line of §4.4 reads EQUAL.
4. `git diff` of each fixture against the merge base shows its `"message"` line only.

### 5.2 Declared unchanged

These do not change:
- the eight codes;
- every key and value of `fields`;
- the order of the checks (count, then names, then the per-column rules);
- the place of every check before any lease or mint;
- `render()`, `known_columns_wire_field` and publish's texts;
- the second identity arm;
- the SKP literal;
- `protocol/data-plane/`;
- every file under `frontends/`.

### 5.3 Invalidators

- I-1: A DuckDB change under which the Arrow export differs from DESCRIBE at a name without U+0000. N-15's key positions would change, and 16's arm reading reopens.
- I-2: `projectionFor` comes to send a name that is not projectable, or an empty list. Ordinary use would then reach the eight (D-6, OP-1).
- I-3: `admit_attribute_type`'s set changes, or the connection comes to export text as `LargeUtf8` or `Utf8View` (20c).
- I-4: `MAX_PROJECTED_ATTRIBUTES` or the count-first order changes (19).
- I-5: what `source_column()` names, or what `build_sql` reads `AS "id"`, changes (15a).
- I-6: a held branch changes one of the eight strings (§9.6).

### 5.4 Falsification

Any of these falsifies the piece:
- the kernel test of §3.2 fails on any case;
- any §4.4 line reads DIFFER;
- a fixture diff touches a line other than `"message"`;
- a `fields` value differs from the merge base's;
- the §7 count exceeds its ceiling.

### 5.5 Declared gaps

- D-1: 16's arm with an exported name and no U+0000 is not reached on the pinned DuckDB (§0.4). Its message is tested on a built variant only.
- D-2: 16's arm with U+0000 and no exported name is not reached through `probe_schema` on the pinned DuckDB. It is tested on a built variant only.
- D-3: 17 with an empty list needs a dataset whose every field name holds a comma. It is tested on a built variant only; no file was tried.
- D-4: 13 says "twice" for a list that names the field three or more times. Such a list is refused at its second occurrence, and the clause reads as "includes it twice", which holds. Ordinary use sends no repeat.
- D-5: 15's first arm on the session tier, for a file that holds its own column literally named `file_row_number`. That the file's column is what `build_sql` reads `AS "id"` rests on the observation recorded in the comment above `an_identity_with_no_column_of_its_own_in_the_file_is_refused_and_no_tier_is_written` (`engine/tests/lod_tier_builder.rs`: "a tier read from the file's own `file_row_number`"). This piece does not run it.
- D-6: no one of the eight is reached in ordinary use (§1). Row AC10 reads them from the fixtures.
- D-7: 20's `detail` keeps its `[B1 close placeholder]` text in `fields`, and the Console shows it beside the New message (OP-1).

---

## §6 Instruments

- The engine and kernel crates' tests and the protocol `skp` tests, by `cargo test` (the shell's Vitest fixture test runs in CI).
- `cargo clippy` with `-D warnings`, and `cargo fmt --check`.
- The §4.4 byte-check script, in a file.
- `git diff --numstat` (§7).
- `node scripts/plan/verify-cites.mjs` and `verify:quotes` before the gates. These are a floor and not the proof.
- The span check at this form's commit, by the custodian's script.

---

## §7 Declared values and ceilings

- **Ceiling: at most 240 changed lines over at most 16 files** (ADV-2026-12-15-07 item 23). This form and the records are not counted.
- **Count:** insertions plus deletions by `git diff --numstat $(git merge-base origin/main HEAD) HEAD`.
- An overrun is recorded as class 8. This line is never edited to match.
- **Files (13 expected):**
  - `engine/src/attributes.rs`
  - `engine/tests/b1_projection_hostile_names.rs`
  - `kernel/src/skp.rs`
  - `kernel/tests/skp_projection.rs`
  - the eight fixture files of §3.1
  - `protocol/skp/SKP-V0.md`
- **Estimate:**

  | file | lines (ins + del) |
  |---|---|
  | `engine/src/attributes.rs`: the arms, the field, its construction, the `From` pattern and the comments | about 80 |
  | `engine/src/attributes.rs`: the two engine tests | about 35 |
  | `engine/tests/b1_projection_hostile_names.rs` | 1 |
  | `kernel/src/skp.rs` | about 14 |
  | `kernel/tests/skp_projection.rs` | about 80 |
  | the eight fixtures | 16 |
  | `protocol/skp/SKP-V0.md` | about 3 |
  | **total** | **about 229** |

---

## §8 Block-on-sight

1. A New in a product literal, a test literal or a fixture that was typed, or copied from this form or a ruling, and not copied by script from block (iii).
2. Any byte outside a slot that differs from block (iii). The curved quotation marks are included.
3. Any change to a code, to a key or value of `fields`, to the order of the checks, or to their place before any lease or mint.
4. Any change to `render()`, to a `detail`, or to publish's texts.
5. Any change to the second identity arm's text or its test.
6. An attribution clause that says more or other than item 20's words. Another sentence of the same comment, true against the code, is not blocked by this item.
7. A version literal bump.
8. A record that calls a `verify-mutation` run an observation of a mutation.
9. Code before the form's commit, its span check and its form gate.
10. A non-empty diff under `frontends/` or `protocol/data-plane/`.
11. The advisor's sentence presented as the human's.
12. An overrun of §7 not recorded as class 8, or §7's line edited to match.
13. A test-text span on an unmerged branch pinned by hash at a branch commit, or named without its commit id.
14. A `pub` item added with no product caller.

---

## §9 Gates

**9.1 The form gate.** The reviewer alone gates this form (ADV-2026-12-15-07 item 21).

**9.2 The span check.** The custodian's script runs at this form's commit (§0.3).

**9.3 The build gates.** Both are full: the architect's and the reviewer's (item 21). Each reads the build whole and checks:
- every clause of §2.1;
- the §4.4 output;
- the mutation records of §4.3;
- the comments of §2.2;
- the test of §3.2;
- the note of §3.3.

Each says in so many words:
- whether the codes, the keys, the order and the place of the checks before any lease are unchanged;
- whether the app shows `detail` to the user anywhere (item 11). If it does, that goes to the advisor (OP-1).

**9.4 Three posture sentences, in so many words, from each build gate.** Any sentence other than "changes nothing" goes to the advisor.
- (a) docs/09: the names already stood in these messages, and the visible escape is kept.
- (b) Data-plane admission (ADR-019, ADR-020).
- (c) What the page may call (app commands and `capabilities/`), and whether the change reaches an integration binary. The form's reading: the messages reach the page only through the Tauri `viewport_query` command (`frontends/shell/src-tauri/src/commands.rs`). Grep at 85f2124d finds no other binary's source naming `viewport_query`.

**9.5 The checks before the gates.** Before any gate, the worker runs:
- the §6 instruments;
- `verify-cites`;
- the PR's CI, green at the head the gates read.

**9.6 ADV-2026-12-06-14 item 6.** This piece goes in on main now, ahead of held pieces that change the same files. Each held piece takes the change when it next merges main. Before the merge request, the custodian lists the open branches that change any of the eight strings or their files. Where a held piece changes one of the eight strings, the advisor brings that string to the human before the held piece merges (ADV-2026-12-06-40 item 4).

**9.7 The twin.** `strings-g-ac10-wire-refusals-twin-on-release-v0-2` is its own node, after this piece merges (ADV-2026-12-15-07 item 25). Its draft first searches `release/v0.2` for the Olds of §0.2. The span check at 3155382e found the 18 literal there in `kernel/src/skp.rs`.

**9.8 The paths check before the merge request** (item 24). The piece's paths are compared with main's changes since the merge base. A shared path means a main-in and a narrow read first.

---

## §10 The three rules (ADV-2026-12-17-39 item 4)

Verbatim, lines 20 to 22 of `state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md`:

```text
- An operation says which records it will use, and how many when that is known, beside its button.
- Scrolling never changes a control that is not open.
- Opening a tool never moves the map.
```

1. **Not touched.** The piece adds and changes no operation, button or count. It changes the text of eight refusal messages and no control (§5.2: no file under `frontends/`).
2. **Not touched.** No scroll handler and no control changes.
3. **Not touched.** No tool and no camera code changes. A refusal is synchronous and pre-mint, and moves nothing.

Both build gates read this section.

---

## §11 Amendments

(Opens empty.)

---

## §12 Open points

- **OP-1 (ADV-2026-12-15-07 item 11): the app shows `detail` to the user.**
  - Where: the Console's class-A row for `viewport_query` (`frontends/shell/src/console/surfaceRegistry.ts`) renders `RefusalBlock` (`frontends/shell/src/admission/RefusalBlock.tsx`), through `ConsolePanel` (`frontends/shell/src/console/ConsolePanel.tsx`). `RefusalBlock` shows every field, `detail` included.
  - For 20, that `detail` is `[B1 close placeholder] type is Date32; not in the admissible set …`, beside the New message.
  - The viewport-refusal strip of `ConditionView` shows the code and the message only.
  - None of this is reached in ordinary use (D-6).
  - Item 11 sends this to the advisor. The architect proposes nothing; `detail` stays unchanged under this form.

---

## §11 Amendments, continued (appended at the file's end, the form being append-only)

### Amendment 1 — the form gate, attempt 1 (the reviewer's words, not the human's)

1. §4.3, M-16: the variant gains `exported` (§0.2), so the Old arm's first line, `Self::ColumnNameNotAddressable { column, detail } => write!(`, does not compile at the build commit. M-16 restores the Old's format string and its two arguments only, in an arm whose pattern is `Self::ColumnNameNotAddressable { column, detail, .. }`, and its record says so. The other seven mutations restore their Olds as §0.2 quotes them.
2. §3.2 writes `every_live_projection_refusal_equals_its_committed_error_fixture` in backticks. No test of that name exists at c943ade8; it is the name the build adds, as §4.2 writes it.
3. §0.2's "and `-D warnings` fails the build" does not hold of the build of record at c943ade8: no `[lints]` table, `rustflags`, crate-level `deny`, clippy step or `-D warnings` exists in `Cargo.toml`, `engine/Cargo.toml`, `kernel/Cargo.toml`, `.cargo/config.toml`, `engine/src/lib.rs` or `.github/workflows/`. The conflict fails §6's `cargo clippy -D warnings` instrument; the build of record was not compiled at the form gate. The caller rule counts a product caller inside the crate, so the choice between the struct and its members goes to the advisor under ADV-2026-12-15-07 item 9.
4. §9.4: each build gate gives (d), whether the change reaches an integration binary, as a sentence of its own. The form predicts "reaches": the engine's and the kernel's changed sources are compiled into the shell app, where the messages reach the page through the Tauri `viewport_query` command, and into those crates' cargo integration-test binaries, two of whose files the piece changes (§2.3).
5. §2.2, 16's arm comment, its New replaced: `// Sentences 2 and 3 alone, or 1 and 3 alone, are not reached by the files the engine's tests write (N-15, the hostile_names_* tests): on those names the pinned DuckDB's Arrow export differs from DESCRIBE only at U+0000; see the G-AC10 wire form, §0.4.`
6. §2.1, row 16d: `render()` states the fact in both of its arms, in its exported arm as "no SELECT list built from either name can be trusted to reach it" and in its U+0000 arm as "no SQL statement can address an identifier carrying it" (each the text the arm renders).
7. §2.5: the filter message that KNOWN-LIMITATIONS quotes stands in item 85's paragraph beginning "**On `main` (not the v0.1.0 artifact above).**", not in a comment.

### Amendment 2 — ADV-2026-12-17-55, items 1, 2, 4 and 5 (the custodian's words, not the human's; the ruling is filed at `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-55-the-wire-form-gate-fail-the-variant-carries-the-facts-members-d-5-a-corner-amendments-1-and-2-ceiling-300-no-second-gate.md`)

1. **Item 9, A-1, and the choice Amendment 1 item 3 sends to the advisor.** The variant does not carry the struct `NotAddressableFact`, and the struct does not become `pub`. The variant carries the fact's members, each taken from the fact in `check_geometry_and_identity`: `column`, the fact's bound name; `detail`, the fact's `render()`, unchanged; `exported`; and `nul_offset`. Sentence 1 shows when `nul_offset` is `Some`, sentence 2 when `exported` is `Some`, and sentence 3 always. The `Display` arm does not look into `column` for U+0000. Each build gate says in so many words whether any line of the piece outside `not_addressable` tests a name for U+0000.
2. **D-5 stands as a declared corner,** kept as gap D-5 and invalidator I-5. Wording 15 is not held out. One lead, graded S3, goes on the ledger for after v0.2: a test that settles what the session tier reads as the feature ID from a file that holds its own column named `file_row_number`.
3. **M-16b and M-17b join §4.3,** as the gate report describes them. For M-16b, sentence 1 is written without reading `nul_offset`. Each is observed at the build commit and recorded like the eight.
4. **The ceiling** for this piece is 300 changed lines in place of the 240 of §7; the 16 files stay. §7's own line is not edited. An overrun of 300 is recorded as the form has it.

### Amendment 3 — ADV-2026-12-17-58, items 1, 3 and 4, and ADV-2026-12-17-59, items 1 and 2 (the custodian's words, not the human's; the rulings are filed at `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-58-the-wire-worker-resumed-from-step-4s-check-clippy-read-against-the-base-a-doc-line-for-nul-offset.md` and `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-59-the-wire-overrun-recorded-as-class-8-the-build-goes-on-the-nul-offset-doc-line-stays-above-the-member.md`)

1. **Clippy is read against the base.** §6 names `cargo clippy` with `-D warnings`. At the base c943ade8 that command itself fails, on findings in files the piece does not touch (spatial-renderer). Until the base's own findings are cleared, which is not this piece's work, the instrument for this piece is this: the command with `-D warnings`, and the same command without it, each run at the base and at the head. No finding may stand in a head log that its base log does not hold. A finding absent from the base stops the work. Both build gates read the four logs. The worker's base run without `-D warnings` is that baseline.
2. **The doc line for `nul_offset`** stands above that member, in the advisor's words: `/// The byte offset of the first U+0000 in the bound name, where it carries one, as the engine's fact gives it.` This replaces the condition of ADV-2026-12-17-58 item 4 on a doc line for `exported`, which does not exist. The sentence for `exported` is the one §2.2 appends to the variant's doc, and it stays there. Both gates read the member's line against the doc of the struct `NotAddressableFact`. For the variant's four members and N-1a's pattern, item 1 of Amendment 2 stands.
3. **The overrun is recorded as class 8, and the build goes on as it stands.** The change has 343 changed lines against the 300 of Amendment 2 item 4, in 13 of the files §7 names. Most of it is the new kernel test, at 153 lines added against an estimate of about 80, and the engine's file, at 127 added and 30 removed. No test is cut or reshaped to meet the count. The piece keeps its class, and both build gates read the whole diff (`state/consults/2026-12-17-strings-g-ac10-wire-refusals-13-to-20-build-worker-attempt-2-stopped-at-step-5-on-the-line-ceiling.md`).
4. **The build worker's second attempt was stopped in its step 4 by the custodian's message,** not by the worker (`state/consults/2026-12-17-strings-g-ac10-wire-refusals-13-to-20-build-worker-attempt-2-stopped-in-step-4-by-the-custodians-message.md`). It was resumed from that step's check, and no third attempt is started without the advisor's word.

### Amendment 4 — ADV-2026-12-18-01, items 1 to 4 (the custodian's words, not the human's; the ruling is filed at `state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-01-its-base-log-reads-as-the-bases-two-logs-the-same-wire-worker-resumes-with-the-rest-of-step-8.md`)

1. **The clippy comparison of ADV-2026-12-17-58 item 3 reads its base log as the base's two logs together.** At the build commit 1e9180f1 the head run with `-D warnings` held two engine findings that the base run with `-D warnings` never reached, since that run stopped first in the renderer's crate; the base run without `-D warnings` holds both, at the same files and lines, and neither is in a file the piece changes. In place of the last clause of that item's second sentence, the comparison that binds the piece is this: each finding in either head log stands in one of the two base logs at least, by its lint, its file and its text, and the two runs without `-D warnings`, base and head, hold the same findings. Each build gate reads the four logs and says so in its own words, naming this reading. The base's own findings are not this piece's work. The same worker resumed with the rest of step 8 (`state/consults/2026-12-17-strings-g-ac10-wire-refusals-13-to-20-build-worker-attempt-2-stopped-at-step-8-on-the-clippy-comparison.md`).
