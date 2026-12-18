READING: [B1 close placeholder] on release/v0.2 at 270ab47f — places 4 (2 make a text at run time); reach the screen 1; reached in ordinary use 0; only under a condition 1; cannot say 0

Status: partial. I traced the code to the shell's refusal renderers and stopped there. I did not open the Console's input path (whether a user can hand-type a `viewport_query` with a `columns` list), TableTab.tsx, the map strip, or the ruling's item 4. The ruling file was not read. The place list came from the brief and my own Grep.

The Grep over the whole checkout, excluding target and node_modules, also hit records and data files. None of these makes a text at run time:
- `governance/forms/engine/LARGE-UTF8-AND-UTF8-VIEW-ATTRIBUTE-COLUMNS-PREREGISTRATION.md`
- `state/cloud/wave2/W2-A1.md`
- `state/consults/*` files
- `protocol/skp/tests/data/v0-error-projection_type_not_admitted.json` (a wire fixture whose message and `detail` carry the mark)

I found no other place under engine/src, kernel/src or frontends/shell/src.

## 1. engine/src/attributes.rs, `type_check` (the production place)

```
            detail: format!(
                "[B1 close placeholder] type is {}; not in the admissible set for a live \
                 projection (utf8, boolean, the 8/16/32/64-bit integers, float32, float64, or a \
                 dictionary over one of those)",
                field.data_type()
            ),
```

- **Value built:** `ProjectionError::TypeNotAdmitted { column, arrow_type, source_type, detail }`. It is built when `admit_attribute_type(name, field.data_type())` returns Err (`map_err`).
- **Message:** `impl Display for ProjectionError` writes `refused: `{column}` is {arrow_type} — {detail}`. So the mark is in the message text as well as in `detail`.
- **Wire:** `kernel/src/skp.rs`, `projection_error_of`, builds `SkpError::protocol_with_fields("projection_type_not_admitted", message, [column, arrow_type, detail])`. The mark therefore travels in `message` and in the field `detail`. I did not open protocol/skp/SKP-V0.md; the code gave the field names.
- **Publish path:** `From<ProjectionError> for EngineError` discards `detail` and renders its own text. The mark does not reach the publish path.
- **Shell reader:** `frontends/shell/src/admission/formatRefusal.ts`, `formatRefusal`, copies `code` and `message` whole. It also copies every field, sorted by name, so `detail` is kept. Nothing drops, shortens or replaces `message` or `detail`.
- **Shell renderer:** `frontends/shell/src/admission/RefusalBlock.tsx`, `RefusalBlock`. It shows the code, then `refusal.message` in a `p`, then each field (`detail` included) in a `dl`. `refusalGuidance` has no case for this code.
- **Where `RefusalBlock` is mounted** (by import, from the Grep):
  - `console/ConsolePanel.tsx`, as `RefusalBlock refusal={formatRefusal(vm.refusal)}`. This is the Console.
  - `App.tsx`, `setViewportRefusal(formatRefusal(e.skpError))` at line 1623. I did not open the component that shows the viewport refusal, so I cannot name its part of the window.
  - `filter/FilterPanel.tsx`, `filter/ClauseCards.tsx`, `command/CommandBar.tsx` and the admission and publish panels.
- **Condition (guard):** a `viewport_query` whose `columns` names a column that resolves, is not geometry, not identity and not a duplicate, and whose Arrow type `admit_attribute_type` refuses. That means a type outside utf8, boolean, the integers, float32, float64, LargeUtf8, Utf8View, or a dictionary over one of those. Date32 is the example in the fixture. The call comes through `kernel/src/skp.rs`, the `ViewportQueryBuildError::Projection` arm.
- **Shell's own requests:** the shell sends `columns` from `projectionFor` (`attributes/projection.ts`). That function keeps only schema rows with `projectable: true`. The kernel computes `projectable` from `admit_projection_column(...).is_ok()` in `describe`, in `kernel/src/skp.rs`. The shell's viewport, tile, first-look and Table requests all pass those columns (`viewportStreamManager.ts`, `tileViewportStreamManager.ts`, `candidateArmSession.ts`, `tableSource.ts`). A column of a refused type is never named by them.
- **Answers:**
  1. Yes, it can reach the screen.
  2. In a `RefusalBlock` (message and the `detail` field). Which window part shows it depends on the caller. The Console is one confirmed route, and the viewport refusal at `App.tsx:1623` is another, whose component I did not open.
  3. Reached only when a request names a column of an unadmitted type. The shell's own requests do not. Whether a user can send such a request by hand through the Console: cannot say.

## 2. engine/src/attributes.rs, two `detail` values, in the test module

The enclosing function is `from_projection_error_renders_a_dictionary_sources_own_text_and_the_final_arm_otherwise`, a `#[test]` at lines 903 and 925.

```
            detail: "[B1 close placeholder]".to_string(),
```

- Each builds a `ProjectionError::TypeNotAdmitted` as a test input, one with a Dictionary source type and one with Date32.
- Each is passed through `EngineError::from`. The result is `EngineError::AttributeUnpublishable`, whose `detail` is rebuilt without the mark; the test asserts this.
- **Answers:**
  1. Does not reach the screen. It exists only in the test run.
  2. No window part.
  3. Not reached.

## 3. engine/src/predicate.rs, `filter_surrogate`

The text is a `format!` message, at lines 1267 to 1268. It is the `reason` of `FilterError::ColumnNotFilterable`. It is not a comment or a doc string.

```
            "type is {emitted}, which this namespace admits but has no DuckDB surrogate type to \
             bind against — [B1 close placeholder]"
```

- **Branch condition:** `duckdb_type_name(&emitted)` returns `None`.
- **Why it is not taken:** `duckdb_type_name` returns `Some` for every type `admit_attribute_type` admits as a scalar: Utf8, LargeUtf8, Utf8View, Boolean, the eight integer types, Float64 and Float32. `filterable_column_type` refuses a Dictionary by name before the gate, so it never reaches this branch. From the code I read, `filter_surrogate` cannot take this branch for any real column.
- **Other filter refusals:** `filterable_column_type` renders `admit_attribute_type`'s error as the `reason`. That text is the published-attribute text and carries no mark.
- **Downstream:** I did not trace the kernel's `filter_column_not_filterable` mapping. grep of frontends/shell/src for `filter_column_not_filterable` found no match, so no shell code is keyed to that code.
- **Answers:**
  1. No, as far as I read: the branch cannot fire.
  2. No window part. A `RefusalBlock` in `FilterPanel` would carry it if the branch ever fired.
  3. Not reached.

## 4. kernel/tests/skp_projection.rs, comment

It is a `//` comment inside a test comment block, at lines 1027 to 1032, before the test `a_filter_refusal_for_a_still_refused_type_keeps_todays_reason_byte_for_byte`. It quotes the mark as a recorded-mutation note. It makes no text at run time.
- **Answers:**
  1. No.
  2. No window part.
  3. Not reached.

## Table

| Place | Reaches the screen | Part of the window | Ordinary use |
|---|---|---|---|
| attributes.rs `type_check` | yes | `RefusalBlock` (message and field `detail`); the Console is a confirmed route; other mounts not opened | only when a request's `columns` names an unadmitted-type column; the shell's own requests do not; hand-sent via Console: cannot say |
| attributes.rs two test `detail` values | no | none | no |
| predicate.rs `filter_surrogate` | no (branch cannot fire as read) | none | no |
| skp_projection.rs comment | no | none | no |

## Files read

- `engine/src/attributes.rs`, lines 180 to 510, 850 to 950, and `admit_attribute_type` (lines 78 to 117 by Grep).
- `engine/src/predicate.rs`, lines 1150 to 1318.
- `kernel/src/skp.rs`, lines 1835 to 1885 and 2050 to 2080.
- `kernel/tests/skp_projection.rs`, lines 1015 to 1040.
- `frontends/shell/src/admission/formatRefusal.ts` and `RefusalBlock.tsx`, whole.
- `frontends/shell/src/attributes/projection.ts`, lines 1 to 50.
- Grep hits only (no further reading): KNOWN-LIMITATIONS.md, frontends/shell/src (console, table, skp/client, App.tsx), engine/src and kernel/src callers.
- The ruling file was not read.

## Unresolved

- Whether a user can type a `viewport_query` with an arbitrary `columns` list in the Console.
- Which component shows the viewport refusal at `App.tsx:1623`.
- How the Table tab and the map strip show a refused query. TableTab.tsx and tableSource.ts were not opened.
- What the ruling's item 4 says.
- KNOWN-LIMITATIONS.md item 94 text and its neighbours.

REPORT PATH: state/consults/2026-12-18-b1-close-placeholder-places-on-release-v0-2-evidence-reader.md

No call was refused.
