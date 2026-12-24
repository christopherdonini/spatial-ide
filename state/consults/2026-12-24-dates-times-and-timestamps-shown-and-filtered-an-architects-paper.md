DATES AND TIMES, A PAPER: smallest step show a date column as year-month-day, Feature tab and Table; steps 6; an accepted decision to widen ADR-021 (accepted), with ADR-023's accepted decision text, and ADR-017 only for exports; new dependency no; conversions that would be silent 4; to run first 6

Read at main @ b74c972024811d3a067c217944cf2de37c9f5279, by reading only; I ran nothing. RUN = the project's run of 2026-12-24. LEAD = the platform report of 2026-12-18, or my own knowledge, marked "mine". READ = the code or a document at that commit. Quotation marks are exact copies; the rest is paraphrase. Sizes are estimates in lines.

## 1. What a normal user needs
1. See the value for one feature. First.
2. See it in the Table. The same work: both places call `displayValue`.
3. Filter by a day or a span. Second. This is the reason most people have a date column.
4. The same two for a timestamp. Third. More kinds, and more ways to be wrong.
5. A time of day alone. Rare; last.
6. Colour by it. Can wait. Colour by takes text columns only, and a useful date colouring is by span, which style v0 does not have.
7. Find it in an export. Can wait. The app exports at most the Colour by column, and the bundle's list of types is closed.

## 2. Why these types are refused today
- **Code.** `admit_attribute_type` in engine/src/attributes.rs is the one gate for display, filter and publish. `is_admitted_scalar` repeats its list for a dictionary's value type. `duckdb_type_name` in engine/src/predicate.rs is the filter's own list.
- **It is a decision, not only code.** ADR-023 §2 refuses `Date32`, `Date64`, `Timestamp`, `Time*`, `Interval` and `Duration`: "Timestamps and dates stay refused for v0". It gives the reason: "A timestamp has a unit and a zone; carrying it without deciding how a consumer renders it is a silent conversion waiting at the display end."
- **Dates are already named as next,** by the human's ruling of 2026-09-14 recorded there: "the next type this allowlist takes up, whenever it is widened, is dates". Timestamps and times have no such word.
- ADR-023's Status is Proposed, but its Record line says the human accepted the decision text. ADR-021 is Accepted. Its Note 2026-09-24 takes the filter's types from ADR-023 §2, so **widening the display also widens the filter unless a note excludes the type by name**, as it does for dictionaries.
- ADR-021's Note 2026-09-30 item 1 refuses "a comparison of text with a non-text value". This forbids `day > '2022-01-08'`.
- ADR-017 §4 (Accepted) has its own list for the bundle: "a closed list — everything else is refused rather than converted".
- docs/01 principle 8 forbids an unsaid conversion. It does not forbid the types.
- **So:** no new ADR. Dated notes on ADR-023 and ADR-021 for display and filter. The bundle needs the decision on `bundle_version` 2, which is separate.

## 3. Showing a value without a conversion

| Kind | The file holds | The engine hands on | Text true of both |
|---|---|---|---|
| Date | days from 1970-01-01 | `Date32`, the same number (RUN) | `2022-01-08` |
| Timestamp, no zone, ms | a count of ms, not UTC-adjusted | `Timestamp(µs)` (RUN); the factor is exact | `2023-11-14 22:13:20.5`, trailing zeros dropped, no zone word |
| The same, µs or ns | the count | µs; ns stays `Timestamp(ns)` (LEAD) | the same, up to 9 digits |
| Timestamp with a zone | an instant, marked UTC-adjusted; the zone's name only in the `ARROW:schema` key | `Timestamp(µs, "UTC")` (RUN) | the instant, marked as UTC |
| The same, ns | an instant in ns | `Timestamp(µs, "UTC")` (LEAD) | **none, if the last three digits are not zero** |
| Time of day, ms or µs | a count from midnight | `Time64(µs)` (RUN for µs, LEAD for ms) | `12:00:00` |
| The same, ns | a count of ns | `Time64(µs)` (LEAD) | **none, as above** |

**The four conversions that would be silent if nothing were said:**
1. Zoned nanoseconds lose their digits below a microsecond. The change of type is a LEAD; the loss of digits is not run.
2. A time of day in nanoseconds: the same.
3. The largest and smallest stored numbers read as infinity. A run printed DuckDB's own text for i64::MAX and i64::MIN+1 as `infinity` and `-infinity`, for µs and for ns. That was a direct query, not a path of the app.
4. The zone's name is gone. The instant is right; "UTC" alone does not say the file named Europe/Paris.

The change from ms to µs is not in the count, because the value is exact. Only the type's name differs, and that belongs to the node on type names.

**The other cases:**
- **No zone.** The text must not carry "UTC", "Z" or an offset. The file does not say which place's clock it is.
- **Before 1970.** The numbers are negative, so the day must be found by dividing downward. Cutting toward zero gives a wrong day or second. It needs its own test.
- **Infinity.** Parquet has no infinity (mine). The word would say more than the file does, and a year of about 294,000 would say something the writer probably did not mean. I propose a plain sentence for a value outside the range. The words are the advisor's.
- **Years below 1 or above 9999.** The text needs a rule. JavaScript's own date object ends earlier than `Date32` does (mine), so the text should come from whole-number arithmetic, not from that object.
- **A time of day at or past 24 hours.** `24:00:00` is one stored number. Anything beyond it, or below zero, is no time of day: say so, never wrap it round.
- **Old calendars.** Some writers store days before 1582 in another calendar (mine). The number does not say so, and neither can the app.

**The means to catch 1 and 2 is already there.** `read_file_names` in engine/src/dataset.rs reads `logical_type` and `converted_type` for every column at each open. `record_declared_decimals` already uses them to refuse a decimal that is too wide. A column declared as zoned nanoseconds can be refused the same way, with no new statement. The declaration must come from there, not from `ARROW:schema`, which many files lack.

## 4. The way over the wire
**Recommended: the Arrow types cross as they are, and the shell makes the text.**

| | Arrow types as they are | A text made by the engine |
|---|---|---|
| Data plane | nothing; the payload is opaque to it | nothing |
| Engine | one arm in the gate, one in `attr_row_bytes` | a cast in the SELECT list, for every row |
| Decoder | nothing; `copyAttributes` asks `isReadableAttributeType` | nothing |
| `values.ts` | one new kind in `AttributeValue`, `readCell` and `displayValue` per type | nothing |
| The type | kept | lost: the column arrives as text and could become a Colour by key by accident |
| ADR-023 | kept | broken: its Note 2026-11-23 says "Nothing is cast, widened or stringified" |

- **One owner of the text:** `displayValue`. The Feature tab and the Table already use it and nothing else. A later client (the viewer, an adapter) makes its own text from the typed value, as it does for numbers.
- **Copies, in words.** As they are: fixed-width values in the one named copy the shell already makes, with text built only for cells that are shown. As text: one more pass over every streamed row, larger batches, and work for rows nobody looks at.
- **A trap in the decoder (mine, to run).** The Arrow library's `get` may return a timestamp as a floating number of milliseconds. That would lose nanoseconds and could throw at the extremes. `readCell` must read the stored 64-bit number.
- **A new literal?** No key and no refusal code is added. The ruling of 2026-09-04 in SKP-V0 §8 lets a new value in an existing key ride the current literal, but only while no outside reader exists. `skp/0.9` to `skp/0.11`, which widened the geometry kinds, each took a literal. An older reader would also throw on a `Date32` column it was told is projectable. I recommend taking the next free one.

## 5. The filter
**Literals today:** whole numbers, decimals, doubles, text and NULL (`literal_typed`). `DATE '2022-01-08'` is refused as `CAST` (LEAD, run at an earlier commit). The project's own run was stopped sooner, by the column's type.

**What a date literal would be:** `DATE '2022-01-08'` only.
- `walk_expr` gains one narrow arm: a cast whose child is a text constant, whose target is DATE, that is not a `TRY_CAST`, and whose text is digits in the form year-month-day.
- The digits matter. DuckDB also accepts words such as `infinity` or `epoch` (mine), and a word that means today would make a saved filter change its rows.
- The tree probably does not separate `DATE '…'` from `CAST('…' AS DATE)` (mine, to run). If so, both are admitted, and the document says so.
- Every other cast stays refused. SKP-V0 §7.4 calls the list "a docs/09 security boundary, not taste".

**Plain text beside a date** (`day > '2022-01-08'`): keep it refused. The Note of 2026-09-30 refuses it, and one form of literal is easier to explain. But this is what most people will type first, so the refusal must show the right form.

**Zoned against unzoned:**
- An unzoned literal beside a zoned column: refuse. The answer would depend on a zone nobody named.
- A zoned literal must carry an offset: `TIMESTAMPTZ '2022-01-08 00:00:00+01'`.
- An unzoned column takes an unzoned literal only.
- A date beside a timestamp: refuse at first. `BETWEEN DATE … AND DATE …` on a timestamp would leave out almost all of the last day without a word.
- The zone rules live in a DuckDB extension that engine/Cargo.toml does not name (it names `bundled`, `parquet` and `json`), and the engine turns autoload off (ADR-021, Amendment 2026-09-15). What works without it must be run.

**What a refusal says.** Engine facts: the column's type, the literal's type, and the form that is admitted. The five `reason` values can stay; only the sentence changes. Today's sentence on a date column speaks of publishing and does not help. It is pinned byte for byte by `a_filter_refusal_for_a_still_refused_type_keeps_todays_reason_byte_for_byte`.

**The documents:**
- SKP-V0 §7.3: which types join the namespace. §7.4: `CAST` leaves the plain refused list for this one form. §7.5: no new code; `operand_types` gains names. §7.6: the pairs. §9.3 and §9.5: the types a batch can carry.
- docs/10: nothing. It names topics and no types.
- The dialect stays `duckdb-expr/0`. ADR-021 decision 3 keeps a second name for a change of meaning, and no text admitted today changes meaning. The note should say this.

## 6. The other places
- **Colour by:** stays text only (`admitsMatchKeyType`; ADR-017 §5a, "`when` is a string only").
- **Table, columns and copy:** columns follow `projectable`, so a date column appears by itself. I found no copy or sort in the Table's components.
- **Preview and bundle:** `admit_bundle_format` in kernel/src/publish/mod.rs lets every type through except `Float32` and dictionaries. **Widening the gate without a new arm there would let a date into a version-1 bundle that ADR-017 §4 forbids.** The arm belongs in the same step.
- **A saved project:** the filter's text is kept and admitted again. ADR-036 has a step name the predicate's fields with their types, so `Date32` would be written. I found no comparison of that type in kernel/src/project; I did not read `dataset_ref.rs` or `recovery.rs` for it.
- **A recorded step replayed:** nothing is replayed today (docs/07 leaves it to Alpha). A date literal reads the same later; a word such as "today" would not.
- **An agent through MCP:** no adapter exists in the code. ADR-021 and ADR-023 grant no exposure, and this work must not.

## 7. The steps
Each is full form with both gates: the wire or a stated guarantee is touched, and there is new behaviour a user sees (AUTONOMY §21a and §21c). None fits the five-line form. No step needs a dependency.

| Step | A user gets | Modules | Record | Product / tests / documents |
|---|---|---|---|---|
| 1. Dates shown | `2022-01-08` in the Feature tab and the Table | engine, kernel (publish arm), shell | notes on ADR-023 and ADR-021; a literal | 110 / 260 / 70, and about 270 mechanical for the literal |
| 2. Dates filtered | `day >= DATE '2022-01-08'`, `BETWEEN`, `IN`, `IS NULL` | engine | note on ADR-021; SKP-V0 | 130 / 350 / 70 |
| 3. Timestamps with no zone shown | date and time, no zone word | engine, kernel, shell | note on ADR-023 | 90 / 250 / 50 |
| 4. Zoned timestamps shown | the instant, marked UTC; zoned nanoseconds refused by name | engine (footer declaration), kernel, shell | the same note, or a second | 120 / 280 / 60 |
| 5. Timestamps filtered | a span by timestamp literal | engine | note on ADR-021 | 110 / 380 / 60 |
| 6. Time of day shown and filtered | `12:00:00` | engine, kernel, shell | notes on both | 120 / 300 / 50 |

Whether steps 2 to 6 each take a literal follows from the answer on step 1. Later, and outside these six: Colour by (ADR-017 §5a, ADR-022) and exports (`bundle_version` 2).

**What each must not claim**
1. That a date can be filtered, coloured or exported; anything on speed; anything on calendars before 1582.
2. That a plain text works as a date; that a timestamp can be filtered.
3. Which place's clock the time is.
4. That the file's zone name is shown, or that the time is local.
5. That a whole day can be asked for by one date.
6. That nanoseconds are shown.

**The smallest step a user would notice is step 1.** Four facts for its form:
- **Placeholder text would come out.** If the gate alone is widened, a filter on a date reaches `filter_surrogate`'s fallback, whose text ends "[B1 close placeholder]". Step 1 must exclude dates by name in `filterable_column_type` and keep today's sentence. Then no filter string changes.
- **One sentence of the human's becomes incomplete:** the refusal that lists "Supported types: UTF-8 text, Boolean, 8/16/32/64-bit integers, Float32, Float64, or a dictionary over one of those types." (AC10). It is in the engine, a kernel test and a wire fixture.
- **`d32` is the project's example of a column not shown.** About 98 lines in 25 files name it or `Date32`, among them the shell e2e suite, the walkthrough and the wire fixture for a refused type. Each needs another refused column. That is why the tests outweigh the code.
- **The Feature tab's sentence is not touched.** A date column simply stops being named in it.

Steps 1 and 2 should follow each other closely. Between them the app shows a value it refuses to filter, and the `@` list keeps offering the column.

## 8. What meets it
- **Names piece 3:** changes the describe row, `fieldCompletion.ts` and the literal. No shared design, but the same files; step 1 goes after it.
- **A condition in the file's own spelling:** I read only its node in the plan; its form is not in this checkout. It works in the filter's name lookup, in the same file as step 2. One at a time, and it goes first.
- **The two `geo` keys:** no meeting in meaning. Step 4 and that work both edit engine/src/dataset.rs.
- **The duration's unit:** both ask what the file declared. The duration reads `ARROW:schema`; step 4 reads the Parquet declaration. The member the duration piece adds should not be named so narrowly that a zone's name would later need a second one. No member lands before its caller.
- **The covering work:** it changes what a batch carries and engine/src/stream.rs. Step 1 adds one arm to `attr_row_bytes`. Merge in turn; I see no conflict of rules.

## 9. What must be run before any form
A tester runs 1 to 5 in the engine and 6 in the shell.
1. **A second writer.** The tester found no pyarrow on the machine. DuckDB's own `COPY` is a second writer that is there already, in the bundled library. The platform run is a LEAD for pyarrow: it stored seconds as ms, and a 64-bit date as a 32-bit one.
2. **Lost digits.** Zoned nanoseconds and a time in nanoseconds whose last three digits are not zero: what the engine hands on.
3. **The extremes, in the Arrow batch and not only as DuckDB's text.** The largest and smallest stored numbers for dates and for timestamps; a count of ms too large for µs; negative values; whether a filter keeps the right rows when a row group's statistics hold these numbers. NaN went wrong in that place (ADR-021, Note 2026-12-19).
4. **Kinds that may arrive as a bare number.** My own lead: a timestamp in seconds and a 64-bit date from the arrow-rs writer. If it is true, the app shows such a column as a plain integer today. That would be a finding of its own, near the duration. Also the old 96-bit timestamp.
5. **The literals.** The parse tree of `DATE '…'` beside `CAST`; the words DuckDB accepts as a date; an impossible date such as 30 February; zoned comparisons with no extension loaded.
6. **The shell.** What the Arrow library's `get` returns for each kind and at the extremes; what the Feature tab, the Table and the `@` list show.

Runs 1, 3 and 5 concern steps 1 and 2; run 6 concerns every step that shows a value. Runs 2 and 4 can wait for step 3.

## 10. Posture
- **docs/09:** steps 1, 3 and 4 change nothing. Steps 2, 5 and 6 **change** it: the predicate allowlist is a boundary named there, and one form of cast passes it. No function, table or file becomes reachable.
- **How the data plane admits a consumer (ADR-019, Proposed; ADR-020, Accepted):** changes nothing. Same ticket, token and origin; no change under protocol/data-plane.
- **What the page may call:** changes nothing. No command is added.

## To the advisor
1. **Order.** I recommend dates before timestamps, and showing before filtering. The advisor's.
2. **The notes for dates.** The human already named dates as the next type. I recommend a dated note on ADR-023 and one on ADR-021. Whether the delegation of 2026-11-13 covers them, as it did on 2026-11-23, is the advisor's to say; if there is doubt, **the human's**.
3. **Timestamps and times.** No ruling admits them. The note must decide how each is shown, because that is the reason they were refused. **The human's.** Draft of its substance:
   - *Context:* ADR-023 §2 refuses them until rendering is decided.
   - *Decision:* the Arrow type crosses unchanged; no zone word where the file has none; an instant is marked UTC; a column whose stored digits the engine cannot carry is refused by name; a stored extreme is never shown as a date.
   - *Consequences:* the zone's name stays unshown and is a named limitation; bundles stay as they are.
4. **The human's sentence listing supported types.** Step 1 makes it incomplete. I recommend adding dates to its list and nothing else. **The human's.**
5. **Plain text beside a date.** I recommend keeping it refused, with a sentence that shows `DATE '2022-01-08'`. Admitting it would reverse an item the human accepted on 2026-09-30, so that choice is **the human's**. The sentence is the advisor's.
6. **The literal.** I recommend that step 1 takes the next free one, for the reasons in topic 4. The advisor's.
7. **The runs.** I recommend ordering 1, 3, 5 and 6 now, with run 4 beside them because it may show a wrong reading in today's app. The advisor's.

## Files read
- **From this task's inputs, earlier in this session:** the ruling, the tester's report, the run's log and the probe, in the folders the first brief names.
- **Under D:/wt/read-main-b74c9720, whole:** docs/01, 09, 10; ADR-023; ADR-021; frontends/shell/src/attributes/values.ts; frontends/shell/src/table/TableTab.tsx.
- **In part:** docs/07; ADR-004, 017, 019, 020, 036; protocol/skp/SKP-V0.md (§4, §7 to §10); governance/AUTONOMY.md §21; governance/PLAN.yaml (four nodes); KNOWN-LIMITATIONS.md; the names piece 3 form; the B1 form; engine/src/attributes.rs, predicate.rs, dataset.rs, stream.rs; kernel/src/publish/mod.rs, session_history.rs, skp.rs; kernel/tests/skp_projection.rs; frontends/shell/src/canvas/decodeBatch.ts; the platform report of 2026-12-18 (to its line 702); the probe report, run lines and test file of 2026-12-22; the earlier architect's paper of 2026-12-24.

## Not read
The Arrow and DuckDB libraries' sources (not in the checkout); ADR-012 and ADR-022; the covering forms; the form for a condition in the file's own spelling; the bundle viewer beyond one search; the release branch. The node for dates and times itself is not in this checkout; I worked from the brief and the ruling.

## Departures
- The brief ties "no silent conversion" to principle 8. Its heading is "No black boxes"; the phrase comes from the refusal's text.
- I counted silent conversions as those that lose or replace something a reader would rely on. The exact change from ms to µs is named but not counted.
- Six searches or reads named a path that does not exist or passed a size limit. I corrected or shortened them. None was a refusal by a hook or a check.
- I changed no file and wrote no report file.

REPORT PATH: state/consults/2026-12-24-dates-times-and-timestamps-shown-and-filtered-an-architects-paper.md

No call was refused.

---

*Filed whole by the custodian as it arrived, (20855 bytes, sha256 a508393b1c0eaed81ca363381f40eb7545bed0270de381fc67ce926aff423e47). A paper: it decides nothing and orders nothing.*
