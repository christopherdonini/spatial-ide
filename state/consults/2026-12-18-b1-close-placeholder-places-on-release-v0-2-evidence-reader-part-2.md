READING PART 2: [B1 close placeholder] on release/v0.2 at 270ab47f — points answered 3 of 5 (points 1, 2 and 4 answered; point 3 partly; point 5 mostly not); Console can send an unadmitted column no (from the ConsolePanel read; no input path found, input code in the console folder not read in full); strip shows the message yes; Table shows detail cannot say (the refusal path is confirmed, which `columns` it sends is not); admitted types left out of the type text 1 (Utf8View)

Status: partial. Stopped by the turn limit.

Point 1. The Console's row.
- ConsolePanel.tsx (frontends/shell/src/console/) holds the Console. It renders a disclosure button, a header, group rows and a Copy button. The only handlers I saw are `onClick` ones that toggle view state or copy text (`console.togglePanelExpanded`, `console.toggleGroupExpanded`, `navigator.clipboard.writeText`). I saw no text input and no code that sends a request.
- `ConsoleRow` in ConsolePanel.tsx shows entries the shell has already recorded. Its `class-a` case shows `vm.commandLabel`, `ClassACopyBlock`, the outcome, and, when `vm.outcome === "refused"`, `<RefusalBlock refusal={formatRefusal(vm.refusal)} />`.
- I did not read consoleViewModel.ts, recorder.ts or surfaceRegistry.ts in full. I only saw their Grep hits.
- Answer: no, by the component read. The Console renders recorded entries and offers no input path that names columns. `RefusalBlock` is the component that renders the refusal in the Console's row (`ConsoleRow`, `class-a`).

Point 2. The map's strip.
- App.tsx line 1623 holds `setViewportRefusal(formatRefusal(e.skpError))`, and line 945 holds the state.
- The strip renders in App.tsx as the `"attention.viewportRefusal"` slot. It is a `div.canvas-refusal` with `role="alert"`.
- Verbatim lines, App.tsx 2519 to 2521:
```
          <div className="canvas-refusal" role="alert">
            <div className="admission-refusal-code">{viewportRefusal.code}</div>
            {viewportRefusal.message}
```
- A Dismiss button follows. The strip shows the code and the message. It does not show the fields. It is suppressed while `sessionEnded` is set.
- Answer: the strip shows the code and the message and no fields. The message can carry the mark, because `Display` puts `detail` into the message (from part 1, not re-read here).

Point 3. The Table tab.
- tableSource.ts calls `viewportQuery(this.opts.dataset, null, null, encodeDecU64(BigInt(TABLE_MAX_ROWS)), filter, this.opts.projection)` (line 135). `opts.projection` is `string[] | null`, "the open's projection set (`attributes/projection.ts`)" (line 85 comment).
- `TableSource.refuse` (line 262) sets `this.refusal = formatRefusal(err.skpError)` and `phase = "refused"` for a `SkpCallError`. Any other error becomes the code `table-failed`.
- TableTab.tsx line 145 reads `{scope === "filtered" && snapshot.refusal !== null && <RefusalBlock refusal={snapshot.refusal} />}`. That confirms the draft's claim by symbol.
- I did not trace how `projectionFor` builds the projection. I did not check whether it only names `projectable` columns.
- Answer: the refusal path holds. Whether the Table's `columns` can name an unadmitted column is cannot say.

Point 4. The type refusal's list against what the branch admits (engine/src/attributes.rs).
- `type_check` `detail`, verbatim, lines 488 to 490:
```
                "[B1 close placeholder] type is {}; not in the admissible set for a live \
                 projection (utf8, boolean, the 8/16/32/64-bit integers, float32, float64, or a \
                 dictionary over one of those)",
```
- The final arm of `admit_attribute_type` has a text, lines 112 to 113 (verbatim). It is an `AttributeUnpublishable` detail, and `type_check` discards it:
```
                "type is {other}, which is not in the admissible set for a published attribute \
                 (utf8, boolean, the 8/16/32/64-bit integers, float64)"
```
- Types admitted by `admit_attribute_type` and `is_admitted_scalar` (the two lists are the same):
  - Utf8, LargeUtf8, Utf8View
  - Boolean
  - Int8, Int16, Int32, Int64
  - UInt8, UInt16, UInt32, UInt64
  - Float64, Float32
  - A Dictionary whose value type is one of those scalars. It is emitted as the value type.
- The `type_check` text names "utf8", boolean, the 8/16/32/64-bit integers, float32, float64 and "a dictionary over one of those". If "utf8" is read as the string types, it leaves out nothing except that LargeUtf8 and Utf8View are not named separately. Counting by Arrow type name, it leaves out LargeUtf8 and Utf8View.
- The final-arm text names utf8, boolean, the 8/16/32/64-bit integers and float64. It leaves out Float32 and the dictionary. It also does not name LargeUtf8 or Utf8View separately.
- Header count: 1 counts Utf8View only, as a stricter reading than the one above. By my own reading above, the figure is cannot say. This is a naming question I did not settle.

Point 5. KNOWN-LIMITATIONS.md.
- Grep for `^9[345]\. ` found nothing. The `^[0-9]+\. \*\*` Grep (offset 60) listed items 65 to 77 on lines 528 to 576. Another Grep counted 2 lines starting with a number from 77 up. I did not see a numbered item 94 in this file on this branch.
- `[P6 placeholder]` hits are on lines 118, 286, 408, 411, 459, 503 and 507, some with long lines omitted. Line 286 is "both texts are `[P6 placeholder]` text", inside an item I did not identify.
- Item 94 quote and the first lines of items 93 and 95: cannot say. They were not found.
- `[B1 close placeholder]` in KNOWN-LIMITATIONS.md: count 0 (Grep, "No matches found").

Other `[B1 close placeholder]` hits, from the engine/src Grep: attributes.rs lines 488, 903 and 925, and predicate.rs line 1268. I did not read lines 903, 925 or 1268.

Files read:
- Grep over frontends/shell/src (excluding tests), for `setViewportRefusal`, `viewport_query`, `viewportRefusal` and `RefusalBlock`.
- KNOWN-LIMITATIONS.md: Grep only, plus lines 404 to 413.
- engine/src/attributes.rs lines 70 to 139 and 478 to 503.
- frontends/shell/src/App.tsx lines 2514 to 2529.
- frontends/shell/src/console/ConsolePanel.tsx lines 60 to 189.
- frontends/shell/src/table/tableSource.ts: Grep, plus lines 258 to 273.
- Grep only: consoleViewModel.ts, and surfaceRegistry.ts through the `viewport_query` hits.
- Glob of the console folder.
- Not read: TableTab.tsx beyond its Grep hit, and the rest of the Console's code.

REPORT PATH: state/consults/2026-12-18-b1-close-placeholder-places-on-release-v0-2-evidence-reader-part-2.md

No call was refused.
