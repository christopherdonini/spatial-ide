VERDICT: PASS WITH NOTES — dates shown, step 1, at 8fcd5c480, architect: beyond the approved piece nothing; one admission function yes; a later type slips into filter or bundle: not into the filter, into the bundle check yes, at the last arm of `admit_bundle_format`; a dictionary over dates can reach the engine no; the stored day changed on its way no; ADR notes true yes, another owed no; untrue clauses 2; sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: cut/dates-shown-step-1 @ 8fcd5c480080df3eedf08aefd1b15ecb15669922 (range BASE...HEAD, BASE 750fc688f0e2302a767e6d4f37349dbe66d6e705)

By class: Correctness, none. Evidence, none. Architecture, one note (F7). Documentation, six (F1 to F6), to be fixed in this pull request before the merge. I ran no test and no build: I have read-only tools. Every result named below comes from the brief, the worker's report or the tester's report, and I say which.

## 1. Beyond the approved piece

Nothing. The range is 9 commits and 51 files.

- **Six product files, as ordered:** `engine/src/attributes.rs`, `engine/src/predicate.rs`, `engine/src/stream.rs`, `kernel/src/publish/mod.rs`, `frontends/shell/src/attributes/values.ts`, `frontends/shell/src/workspace/selection.ts`.
- **The literal's own:** `protocol/skp/src/v0/mod.rs`, `frontends/shell/src/skp/types.ts` (literal and comment).
- **Comment only:** `kernel/src/skp.rs`. `engine/src/fixture.rs` is fixture code.
- There is no seventh product file. I found no product line that §2.1 to §2.5 does not order.
- No file that the form declares unchanged is in the numstat.
- Worker's counts against the ceilings: product 162 of 170, tests 891 of 1,000, documents 76 of 130, literal 244 of 350. No class 8.

## 2. One admission function

Yes. `admit_attribute_type` is still the only place that admits a type for display. The other places ask it or narrow it.

| Place | Date32 | Date64 | timestamp | dictionary over dates |
|---|---|---|---|---|
| `admit_attribute_type` | admitted | refused | refused | refused (last arm; `is_admitted_scalar` leaves dates out) |
| `type_check`, and through it `admit_projection`, `admit_projection_column` (`describe`'s `projectable`) | true | false | false | false |
| `filterable_column_type` | refused by name, today's text | refused by the gate | refused by the gate | refused by name, as a dictionary |
| `duckdb_type_name` | no name; not reached | no name | no name | not reached |
| `admit_bundle_format` | refused by name | **let through** | **let through** | refused as a dictionary |
| `resolve_projection`, before it on the publish path | passes | refused | refused | refused |
| `isReadableAttributeType` (shell) | readable (`DateUnit.DAY` only) | not readable, the decode throws | same | same |
| `admitsMatchKeyType` (style-ts), `admit_match_type` (renderer): colour by | no, text only | no | no | no |
| `admit_column_type` (`engine/src/identity.rs`) | no, integers only | no | no | no |
| `fieldOptions` (the `@` list) | offered; it does not look at the type | offered | offered | offered |

**Would a type admitted for display later slip in without a word?**
- **Filter: no.** `duckdb_type_name` returns `None` for a type it does not know, and `filter_surrogate` refuses it. The refusal would carry the `[B1 close placeholder]` mark. The binding is therefore safe, and only the words would be poor.
- **Bundle check: yes.** The last arm of `admit_bundle_format` is `Ok(())`. Only its doc, ADR-023's note item 2 and the hand-written list of T7 stand against it. T7 stays green if the later author does not touch that list.
- **What still stops it in the app:** `style_attributes` sends at most the style's one match column, and both match rules take text only. The kernel's own publish program could carry it. See F7.

## 3. A dictionary over dates

**No. A source that the engine opens cannot hand it a dictionary over dates.**
- The path is `Dataset::open`, then `probe_schema`. The types come only from the Arrow export of DuckDB's `read_parquet`.
- Parquet's dictionary encoding is a page encoding and is no type there. The docs of `filterable_column_type` and `decode_dictionary_chunk_column` record that the pinned reader never reports an Arrow `Dictionary` (H2, confirmed).
- The engine does not read the file's embedded Arrow schema on any path the app reaches. `write_tier` in `engine/src/lod.rs` uses another reader, but only tests call `build_tiers`.
- The refusal therefore guards a case that cannot be reached, and T1 proves it on a constructed type. The narrower reading of ruling item 3 costs no user anything today.

## 4. Nothing is converted

The way of one stored day:
1. `probe_schema`: the column is `Date32`.
2. `build_sql`: the quoted name alone, with no cast.
3. The chunk loop of `stream.rs`: `decode_dictionary_chunk_column` passes it through, then a check that the type equals the declared one.
4. `attr_row_bytes` (4 bytes), `push_attr_run`, `flush`, `TaggedBatch::assemble`, the IPC stream, the socket: `Date32` throughout.
5. `decodeBatch.copyAttributes` copies the column.
6. **The one change of unit, in `readCell`:** the apache-arrow library multiplies the day by 86,400,000 and hands over milliseconds. `readCell` divides by the same number in whole numbers and has the day back. The result is exact for every 32-bit day.
7. `dateText`, `displayValue`, then `FeatureTab.attributesSection` and the Table's `capturedText` and `cellAt`: text.

The stored value has one type to the shell, then is a JavaScript number of days, then text. No `Date` object, time zone or locale is used. This keeps to docs/01 and to ADR-023 §2. Proofs: T4 (engine), T5 (the real socket), T10 (the real `decodeBatch`, both ends of the range), and A1 and A2 (the app). I worked day 19797 by hand: 2024-03-15.

## 5. The wire

- **No new key.** No request or reply gains or loses a member. The conformance and data fixtures I read change the literal only, apart from one error fixture whose refused column is now `Decimal128(10, 2)`.
- **The batch layout is the same.** A column of a further Arrow type can stand in it.
- **No other client meets a date.** No MCP adapter exists, and the bundle viewer is not a client of SKP. The control plane carries no value of the column, so ADR-004's split holds.
- **The literal moved once,** `skp/0.21` to `skp/0.22`, all of it in commit 121ace4cf. MAIN stands at `skp/0.21`, so `skp/0.22` was the next free one.
- **The reason holds.** An older shell would ask for the column, because `describe` now calls it projectable, and would then fail on the whole batch. With the moved literal it is refused at its first call as an unsupported version (`skp.version_unsupported`).
- **SKP-V0.md:** the §8 entry, §4 item 3 and the dated notes are true. Six sections further down were left at the old literal: F1.

## 6. The notes of ADR-023 and ADR-021

- Both say only what the code does. Both stand at the end of their file under an authority line, and no earlier text is edited.
- **ADR-023:** without the note, three earlier places would mislead: §2's lines that refuse dates, its rule on dictionaries, and its clarification of 2026-09-24. Item 3 of the note names all three.
- **ADR-021:** without the note, item 1 of its Note 2026-09-24 would mislead. The new note names it.
- **No other note is owed.** ADR-017 §4 is unchanged and still true: its closed list holds no date. ADR-023 stays Proposed, and the note says so.

## 7. The clause tables

### The fenced texts

| Text | Clause | Verdict | Shown by |
|---|---|---|---|
| ADR-023 note, item 1 | `Date32` admitted and emitted as `Date32` | true | `admit_attribute_type`, T1, T4 |
| | the stored day travels unchanged | true | answer 4, T5 |
| | the Feature tab and the Table make the text | true | `dateText`, `displayValue`, A2 |
| | a day outside 1 to 9999 is a sentence with its number | true | `dateText`, T9, A2 |
| item 2 | the filter and version-1 bundles do not follow | true | `filterable_column_type`, `admit_bundle_format`, T2, T6, T7 |
| item 3 | a dictionary over dates stays refused; which earlier lines the note replaces | true | `is_admitted_scalar`, T1; §2 and the clarification read |
| ADR-021 note | the filter leaves a date out by name, with today's text | true | `filterable_column_type`, T2, A2 |
| Sentence for an outside day | the number, "outside the years 1 to 9999", counted from 1970-01-01 | true | `dateText`, A2 |
| Item 112 | title | true | A1, A2 |
| | both panels show a date as year, month, day | true | A1, A2 |
| | outside days as a sentence; a missing one as "No value recorded" | true | `displayValue`, A2 |
| | filter, Colour by and export leave dates out | true | `filterable_column_type`, `admitsMatchKeyType`, `admit_bundle_format` |
| | the `@` list offers the column | true | `fieldOptions`, A2 |
| | other time types are neither shown nor filtered | true | `admit_attribute_type` |
| | "Confirmed 2026-12-24" paragraph | true as dated | its later sentence is ruled to come |
| | comment | true | the symbols it names |
| List of supported types | the old list, then "or dates" | true | `admit_attribute_type`; equal in the wire fixture |
| Item 46, as the human approved it | each clause | true | `fieldOptions`, `filterable_column_type` |

The worker's script found the fences byte-equal, 4 of 4. By my eye they are equal.

### The worker's words

| Text | Verdict | Shown by |
|---|---|---|
| SKP-V0 §8, entry `skp/0.22` | true. Its lead counts one value and one message; its own bullets then name the admission, the batch type and `detail` as well. No correction asked. | `SKP_VERSION`, T5 |
| SKP-V0 §4 item 3 | true | `SKP_VERSION` |
| SKP-V0 dated notes in §7.3, §9.3 and §9.5 (two there) | true | `admit_projection_column`, the error fixture |
| **SKP-V0 §§10.1, 11.1, 12.1, 13.1, 14.1, 15.1**, the literal compared against | **untrue: F1** | `SKP_VERSION` |
| Walkthrough AC1, AC2 | true: order `zone`, `area`, `f32`, `i64`, `flag`, `d32`, `text`; the line names `bbox` | A1 |
| README of the suites, `e2e/attributes.mjs` | true | the script's `PROJECTED` and its `bbox` / `d32` check |
| `engine/README.md`, "Attributes" | true, the dictionary exception included | `admit_attribute_type`, `admit_bundle_format` |
| Conformance README, last paragraph | true | the fixtures |
| `attributes.rs`: module doc, `admit_attribute_type`, `is_admitted_scalar` | true | the code |
| `attributes.rs`: `not_publishable` | true, badly worded: F5 | four product callers |
| `attributes.rs`: `admit_projection_column` | left behind, incomplete: F3 | `admit_bundle_format` |
| `predicate.rs`: the arm for dates, `namespace_admit` | true | the code |
| `predicate.rs`: module doc stage 2, `ColumnNotFilterable`, `filter_surrogate` | incomplete: F3 | `filterable_column_type` |
| `stream.rs`: the byte count of a date | true | `attr_row_bytes` |
| `publish/mod.rs`: `admit_bundle_format` | true | the code |
| `publish/mod.rs`: comment in `preflight_pinless_parts` | incomplete: F3 | the code |
| `values.ts`: `dateText`, `isReadableAttributeType` | true | the code |
| **`values.ts`: the bracket on exactness in `readCell`** | **untrue: F2** | arithmetic |
| `selection.ts`: `cellBytes`, "a date 8" | true | the code |

Untrue clauses: two (F1, one sentence form standing in six sections; F2). The texts of F3 say too little; I do not count them as untrue.

## 8. The Table's cell

From what the tester saw at 8fcd5c480:
- The cell's text in the page is whole, for example `Day 2147483647, outside the years 1 to 9999 (counted from 1970-01-01)`.
- **It is drawn cut, with an ellipsis.** The cell is 160 px wide, and the sentence needs 401 to 429 px. The row stays 24 px high. The cell has no title, and a column cannot be widened.
- The Feature tab shows the sentence whole.
- The report does not write out which letters stay visible. By my estimate, which nobody has seen, they are about the first 24, so the number would be among them.

**Can the cut sentence be read as a date? No.** It begins with the word "Day" and a bare number. It never has the shape year-month-day. What the cut hides is why the number stands there. The ruling's purpose is met.

## 9. What a user can still take wrongly

| Case | Said where a user looks? |
|---|---|
| A date before 1582 | **Only in the form (§1) and in the doc of `dateText`.** The text is today's calendar carried back, equal to DuckDB's own text (T4 compares seven days). |
| The cut sentence in the Table | **Only in the form.** |
| More than 32 columns that can be shown | Partly. Item 58 gives the limit, and the Feature tab counts what is left out (`leftOut` in `projectionSummary`). That a date now takes one of the 32 places, and can push a later column out, is only in the form. |
| A project saved with a colouring that then drops out | Yes, in general terms: the limitation list says that Colour by is restored only when the data still offers its column, and the app shows a line. That a date can cause it is only in the form. |
| The `@` list offers a date that the filter refuses | Yes, in items 112 and 46, and the refusal says it at the moment of use. |

None blocks. I propose two sentences to the advisor; see "To the advisor".

## 10. What else became untrue

- **ADRs:** nothing without a note (answer 6).
- **docs/:** I searched docs/ outside ADR-021 and ADR-023 for dates as a column type. No sentence.
- **SKP-V0.md:** six sections (F1). Search: `skp/0.21` over the file.
- **Comments:** those of F3. Search: "Float32" near "dictionary" and "dictionary exclusion", in engine, kernel, protocol and shell.
- **Limitation items:** 3, 9, 46, 58, 59, 65, 104, 111 and 112 stay true (3 and 9 judged by their first lines). Search: "date", "Table", "Supported types", "32".
- **Test data:** the shell mock `App.nameInFile.test.tsx` still names `d32` as a column that is not shown. It is a fixed `describe` reply that shows how the line looks, and no claim about the kernel. No change asked.

## 11. Section 8, sight by sight

1. Clear: T6, T7, M5.
2. Clear: T2, M3, A2.
3. Clear: `FeatureTab.tsx` is not in the numstat.
4. Clear: T8, T11, M7.
5. Clear: no `Date` object, locale or time zone in `dateText` or `readCell`.
6. Clear.
7. Clear: T1, M2.
8. Clear: the worker's script, byte-equal in all three places.
9. Clear: the literal and its fixtures are in one commit. The error fixture whose column moved is in 6f9ebf992 and carries no literal.
10. Clear: moved to `Decimal128(10, 2)` with the same assertions.
11. Clear.

F1 stands under no sight. The form's §2.6 names only §4 item 3, so this is a hole in the form and no slip of the worker's.

## 12. The pieces beside it: where a clean merge could still be wrong

**Step 2, the filter**
- It must remove the `Date32` arm of `filterable_column_type`, T2 and M3 together. An arm left standing refuses before the new code runs.
- The words that the filter leaves dates out also stand in the module doc and `admit_attribute_type`'s doc in `attributes.rs`, `namespace_admit`'s doc, `engine/README.md`, SKP-V0 §7.3 and §8, and item 112. After F3, in three more docs of `predicate.rs`.
- The doc of `not_publishable` counts four callers; step 2 takes one away.
- `is_admitted_scalar` must stay as it is, or a dictionary over dates is let in.

**The condition in the file's own spelling**
- It has no literal of its own. A request text it wrote at `skp/0.21` merges cleanly and is then refused.
- Its note in SKP-V0 §7 can land out of date order beside this one.

**The covering piece P-A**
- If it also took `skp/0.22`, the equal lines merge without a conflict, and two versions share one number.
- The fixture for an unsupported future version now names `skp/0.23`. It must move when P-A takes that number.
- §§10.1 to 15.1 must move again.
- This piece's new T5 request and the shell mocks lack P-A's new request member.

**Types and units**
- The new `describe` row member for a `Date32` column must follow that form's rule for a plain type (`null`).
- Items 111 and 112 with their comments, `types.ts` and every `describe` fixture are edited by both.

## 13. The human's three rules

- **A count beside an operation's button:** not touched. The piece adds no operation and no button.
- **Scrolling changes nothing:** not touched. The Table only draws one more kind of text.
- **Opening a tool leaves the map where it is:** not touched. No tool, view or camera code is in the range.

## 14. Posture

Posture (a): docs/09 — changes nothing. No filter construct, function, file access or network access is added, and every export still refuses a date.
Posture (b): the data plane's admission of a consumer (ADR-019, ADR-020) — changes nothing. Ticket, token and origin are untouched, and `protocol/data-plane/` has no difference.
Posture (c): the page's calls, its commands and capabilities/ — changes nothing.

## Findings

None blocks. No wording below is the human's. F1 to F6 change comments and documents only.

**F1. Documentation, must fix.** `protocol/skp/SKP-V0.md`, sections 10.1, 11.1, 12.1, 13.1, 14.1 and 15.1. Each says that `skp` is compared against `"skp/0.21"`, and ends its list of §8 entries there. The host compares with `skp/0.22` (`SKP_VERSION`). Sections 7.1 and 9.1 carry a note that points to §4 item 3; these six do not. Whole words, in each of the six:
- `"skp/0.21"` becomes `"skp/0.22"`;
- "`skp/0.20` and `skp/0.21` entries" becomes "`skp/0.20`, `skp/0.21` and `skp/0.22` entries".

Not blocking: §4 item 3 is right, and the app and its kernel ship together.

**F2. Documentation, must fix.** `frontends/shell/src/attributes/values.ts`, comment in `readCell`: "(86,400,000 is 1024 x 84,375, so the product stays below 2 to the power 48)". The product, a 32-bit day times 86,400,000, reaches about 2 to the power 57. Whole words:
"(86,400,000 is 1024 x 84,375, and a 32-bit day times 84,375 stays below 2 to the power 48, so the product fits a double without rounding)".
Clause check: 1024 x 84,375 = 86,400,000; 2^31 x 84,375 is about 1.8 x 10^14, below 2^48 (about 2.8 x 10^14); a factor of 1024 moves only the exponent. Not blocking: the conclusion is true, T10 tests it at both ends, and no user sees the comment.

**F3. Documentation, must fix.** Comments that still leave dates out.
- `engine/src/attributes.rs`, doc of `admit_projection_column`: "a projectable `Float32` or dictionary column is still refused" becomes "a projectable `Float32`, dictionary or `Date32` column is still refused".
- `protocol/skp/src/v0/commands.rs`, doc of `FieldInfo::projectable`: "a projectable `Float32` or dictionary-encoded column" becomes "a projectable `Float32`, dictionary-encoded or `Date32` column".
- `kernel/src/publish/mod.rs`, comment in `preflight_pinless_parts`: "now admits `Float32` and a dictionary-over-an-admitted-value-type; ADR-017 §4 still refuses both in a *published* bundle" becomes "now admits `Float32`, a dictionary over an admitted value type and `Date32`; ADR-017 §4 still refuses all three in a *published* bundle".
- `engine/src/predicate.rs`, module doc, stage 2: "whose type fails [`crate::attributes::admit_attribute_type`]" becomes "that is dictionary-encoded or a `Date32` (both excluded by name) or whose type fails [`crate::attributes::admit_attribute_type`]".
- The same file, doc of `FilterError::ColumnNotFilterable`: "a column whose type fails [`crate::attributes::admit_attribute_type`]" becomes "a dictionary-encoded or `Date32` column (both excluded by name), or a column whose type fails [`crate::attributes::admit_attribute_type`]".
- The same file, doc of `filter_surrogate`: "the dictionary exclusion, then" becomes "the exclusions of dictionaries and of dates, then".

The comment lines may need wrapping anew.

**F4. Documentation, must fix.** The `// OBSERVED AT` line stands in the middle of the RECORDED MUTATION sentence at T4 (`engine/tests/live_projection.rs`, `a_date_column_streams_as_date32_with_the_stored_days`) and at T5 (`kernel/tests/skp_projection.rs`, `a_date_column_crosses_the_seam_with_its_stored_days`). Move it below the line that closes the bracket, as 8fcd5c480 did for T6.

**F5. Documentation, must fix.** `engine/src/attributes.rs`, doc of `not_publishable`: "its text kept byte for byte, and stood once here for its four callers" becomes "its text kept byte for byte, and standing once, here, for its four callers".

**F6. Documentation, must fix.** M6 has no RECORDED MUTATION comment beside its test, `every_live_projection_refusal_equals_its_committed_error_fixture`; only the worker's report records it. The form's §4 asks for the comment. The worker takes its text from the recorded run: the changed line, the failing test and the commit.

**F7. Architecture, a note, does not block.** The last arm of `admit_bundle_format` lets through any type that nobody named, although ADR-017 §4 is a closed list. This is the approved arrangement, and today nothing wrong can pass, because `resolve_projection` refuses first. The next type admitted for display could reach a bundle from the kernel's publish program without a failing test. Proposal below.

## To the advisor, in one place

1. **Item 112, the calendar (the advisor's wording, not the human's).** After the sentence on a stored day outside the years:
   "A date before 15 October 1582 is written in today's calendar carried back, as the database library inside the app writes it, so an old source can give another day for it."
   Clause check: carried back, by `dateText`; as the library writes it, by T4 on seven days; another day, a fact of the older calendar.
2. **Item 112, the cut cell.** After the same sentence:
   "The Table cuts that sentence at its cell's edge; the Feature tab shows it whole."
   Clause check: both halves seen in A2.
3. **F7, for a later piece:** `admit_bundle_format` names ADR-017 §4's closed list and refuses every other type, so that a later admission fails closed. It is best placed before the next type is admitted for display.
4. **Ruling item 3's question is answered:** no source that the engine opens can hand it a dictionary over dates.
5. **For the next form that moves the literal:** §2 should name every section of SKP-V0.md that carries the current literal, as P-A's form does (F1).

## Checks, and by whom

- **Brief:** CI at HEAD, nine of nine jobs green. The local red of `verify-quotes` names no line of this piece.
- **Worker:** suites, clippy and fmt exit 0; 13 of 13 mutations red; `verify-cites`, `verify-test-claims` and `verify-mutation` pass. R1 ran at b80f79c6c and not at HEAD; the server's run covers HEAD.
- **Tester, at 8fcd5c480:** A1, 2 PASS and 0 FAIL. A2, Feature tab 5 of 5 and Table 9 of 9; Colour by offers `zone` and not `d`; `d > 0` is refused with `skp.filter_column_not_filterable` and today's reason.

## Files read

- **Whole:** the numstat, the log, both reports; the form; ADV-2026-12-24-37, -16 and -25 (the approved draft); both form gates; ADR-021 and ADR-023; docs/01 and docs/09; `values.ts`; `projection.ts`.
- **In part, by symbol or section:** the diff to its line 2719; `attributes.rs`, `predicate.rs`, `stream.rs`, `dataset.rs`, `identity.rs`, `lod.rs`, `fixture.rs`; `publish/mod.rs`, `kernel/src/skp.rs`; the shell's `publish.rs`; `commands.rs`; `selection.ts`, the Table, the Feature tab, the style panel, `fieldCompletion.ts`; both match rules; the named tests; ADR-017 §§3 and 4; SKP-V0.md §§1, 4, 7.1 to 7.3, 8 (0.20 to 0.22), 9, 10.1 to 15.1; KNOWN-LIMITATIONS by item; the walkthrough rows; the three READMEs; step 2's form up to its §3, and the forms of the three neighbouring pieces by search.
- **Status lines:** ADR-004 Accepted, ADR-019 Proposed, ADR-020 Accepted.
- **Not read:** the diff after its line 2719 (the last request fixtures); the body of ADR-004 beyond its headings; docs/04 beyond a search for column types and dates (no hit); the tester's pictures (off limits).

## Departures

- One Glob over the brief's folder also listed the names of files in its `r` and `tmp` folders, which are the reviewer's. I opened none of them.
- One read of the whole diff exceeded the tool's size limit, and one search pattern had a syntax error; I narrowed both. Two long search outputs were saved by the tool; I did not open the copies. None of these was a refusal of permission.
- My context was summarized during the work. The findings rest on reads made before and after that. I did not open the transcript.

REPORT PATH: state/consults/gates/2026-12-25-dates-shown-step-1-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as it arrived, (24581 bytes, sha256 4e4127de2980cb5851eb86dcf9b6e36ef3d29718d40ff15932d29734a1efdbcd). Its corrected words go to the advisor together with those of the reviewer's build gate.*
