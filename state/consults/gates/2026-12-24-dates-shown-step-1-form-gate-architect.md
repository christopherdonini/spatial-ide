VERDICT: PASS WITH NOTES — dates shown, step 1, form gate, architect: blocking 2; corrections 10; one admission function yes; clauses true 15 of 15 of the ADR-023 note, 5 of 6 of the ADR-021 note, 13 of 16 of item 112; places a date reaches 15, holes 2; for the human 1; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form-draft-1.md against main at 1341f694

By reading only; I ran nothing. "True" means true with the change applied as the form describes it.

REPORT PATH: state/consults/gates/2026-12-24-dates-shown-step-1-form-gate-architect.md

# What blocks
Both are words. Pairs A1 and A2 close them, and no redesign is needed.

1. **Item 46 (Correctness: a false statement about a limit).** The form says item 46 "stays true and is not touched", and point 5 says its last sentence stays true. Item 5 of the approved text says that sentence is untrue in one case: a filter with a date literal or a function is refused for its form, and the message does not name the column. That case is a filter on a date column. A1.
2. **The ADR-023 note (Correctness: red-line text left contradicting the code).** What the note says is true, but it leaves out two things. A2.
   - The approval's "Nothing is converted", which item 1 wants the note to say.
   - The exception to ADR-023 §2's rule that a dictionary is admitted "if and only if its **value** type is admitted by the rules above". Once `Date32` is admitted, that rule would admit a dictionary over dates, which the form refuses.

# 1. The mandate
- **Item 1:** done, but narrower in one respect. The approval says a date is shown as year, month and day, with no range. The form shows days outside the years 1 to 9999 as a sentence, and some of those are real days (10000-01-01). The range appears only in item 3, for the filter literal. It is a sensible limit, since four digits cannot hold those years and DuckDB stores "infinity" there. It is still a limit the human has not seen.
- **Item 2:** done, word for word, in all three places the sentence stands.
- **Items 3 to 5:** nothing of them is built. Item 5 is misreported (blocking 1).
- **The human's to decide:** one thing, the range limit with its sentence. The change to ADR-023's scope is covered by the approval. The ADR-021 note keeps the filter as it is, so it is the advisor's under the delegation, as earlier notes there were.
- **ADV-2026-12-24-16 item 5, the four blocks:**

| Block | Proven by | Answer |
|---|---|---|
| 1. No date in a version-1 bundle | 2.3, T6, T7, M5 | yes; A7 makes T7 stronger |
| 2. No placeholder text; dates out of the filter by name | 2.2, T2, M3, and the kernel's existing byte-for-byte test | yes |
| 3. Fields-not-shown sentence untouched | empty diff of `FeatureTab.tsx` | yes |
| 4. One function, whole-number arithmetic | 2.5, T8, T11, M7 | yes |

# 2. ADR-023 and the one admission function
- **Is `Date32` the next admission foreseen?** Yes. §2 names dates as the declared next admission.
- **Sentences that change:**
  - §2's lines that refuse dates.
  - §2's dictionary rule, which becomes untrue for dates.
  - The clarification of 2026-09-24 that the bundle check refuses `Float32` and dictionaries, which becomes incomplete.
  - §8's shared type gate and §11.3 stay true.
- **One function?** Yes. `admit_attribute_type` alone decides admission. `filterable_column_type` and `admit_bundle_format` only take away from what it admits, and both already do that for dictionaries.
- **Which arrangement would I choose?** The drafted one. The bundle check is the format's own restriction and the filter's exclusion is the namespace's own. A "for which use" parameter would move both policies into the gate.
- **The weak side.** The two callers fail differently for a type nobody named. The filter fails closed, because `duckdb_type_name` gives `None`. The bundle check ends in `_ => Ok(())`, so it fails open for every later admission. A7 pins it to ADR-017 §4's list.

# 3. ADR-021, ADR-017 §4, ADR-004, docs/01
- **ADR-021, Note 2026-09-24:** kept with the note, broken on paper without it.
- **ADR-017 §4:** kept. The closed list holds no date and "everything else is refused rather than converted"; 2.3 does that.
- **ADR-004:** kept. Values cross as Arrow on the data plane, and JSON carries only `describe` and errors.
- **docs/01 on conversion:** kept. **"Nothing is converted" is true.** The bytes cross as `Date32` unchanged. The Arrow library multiplies by 86,400,000 and `readCell` divides by it. Both are exact for every 32-bit day (fact 5; I checked the reasoning). `BigInt(raw)` throws on a fraction, so a wrong unit fails loudly instead of rounding. The comment at `readCell` should say this in one sentence.

# 4. The wire
- **New literal:** right. The keys do not change, but an answer now makes an older shell ask for a column it cannot decode. SKP-V0 took a literal for widened geometry kinds in the same way.
- **An older shell:** told truly as the reason. The form does not say what happens afterwards: with `==`, that shell is refused at its first call as an unsupported version. App and kernel ship together, so ordinary use does not meet it. A6.
- **MCP or another client:** none meets a date. No MCP adapter exists in the code, and the bundle viewer is not a client of the protocol. The form does not say so. A6.

# 5. The two texts
**A day outside the years 1 to 9999.** The drafted sentence is true and plain, but the number comes too late. A Table cell is 10rem wide and cuts its text with an ellipsis, with no `title` (`TableGrid.tsx`, `styles.css`). I estimate the Table would show about "Outside the years 1 to…", so the number is not seen there. Proposed:

`Day {n}, outside the years 1 to 9999 (counted from 1970-01-01)`

Clause check:
- The number: `days`, unchanged (T9).
- Outside the years: step 1 of `dateText`.
- Counted from 1970-01-01: what `Date32` means (fact 3).

**The `detail` list.** Good as drafted: it follows the order of the human's sentence and keeps the mark. It does not reach the window, because the shell asks only for projectable columns.

# 6. Places a date reaches

| # | Place | Answer |
|---|---|---|
| 1 | Feature tab, value and fields-not-shown line | named |
| 2 | Table, the view's rows | named |
| 3 | Table, captured rows of a selection | named (`cellBytes`); same `displayValue` |
| 4 | Limit of 32, on display | named |
| 5 | Limit of 32, on Colour by and a saved project | **hole**, A3 |
| 6 | Attribute bytes, engine and shell | named |
| 7 | A saved project's filter on a date | harmless, unnamed; refused as before |
| 8 | Screen reader | harmless, unnamed; the cell's whole text is in the page |
| 9 | `@` list | named |
| 10 | Colour by | named; its evidence is not (A10) |
| 11 | Export of the view, published bundle | named |
| 12 | The kernel's own publish program | harmless, unnamed; same preflight |
| 13 | Table cell that cuts the sentence | **hole**, A4 or the words of topic 5 |
| 14 | A date column named `id` | harmless; the file is still refused |
| 15 | MCP | unnamed; none exists (A6) |

**Hole 5 in full.** `colourColumns` is drawn from the 32 projected columns. If a date pushes a text column out of them, that column also leaves Colour by. A project saved with that colouring then opens with the notice that Colour by was not restored.

# 7. The clause table

**ADR-023 note, 15 of 15 true, but incomplete**

| Clause | Answer | Shown by |
|---|---|---|
| admitted for display | true | T1 |
| emitted as `Date32` | true | T4, T5 |
| the next admission §2 names | true | ADR-023 §2 |
| both places, year-month-day | true | T11 |
| made from the stored day | true | T8, T10 |
| outside 1 to 9999: a sentence | true | T9 |
| holds its number | true (cut in the Table) | T9 |
| never as a date | true | T9, M9 |
| out of the filter | true | T2 |
| out of Colour by | true | `admitsMatchKeyType`, text only |
| out of every export | true | T6 |
| each refuses by name | true | 2.2, 2.3 |
| the function stays one | true | topic 2 |
| `Date64`, timestamps, times, intervals, durations refused | true | the gate's last arm |
| dictionary over dates refused | true | T1, M2 |

A later reader must also know the four things this version adds: nothing is converted; the dictionary exception; which older sentences are read with the note; and that a later admission must be named in both callers. Proposed whole:

> 1. A column of Arrow type `Date32` is admitted for display and emitted as `Date32`; it is the next admission that section 2 names. Nothing is converted: the stored day travels unchanged, and the Feature tab and the Table make the text from it, as year, month and day, as in `2024-03-15`. A stored day outside the years 1 to 9999 is shown as a sentence that holds its number, never as a date.
> 2. A date stays out of the filter, out of Colour by and out of every export. The filter and the bundle check each refuse it by name. The admission function stays one. A later admission has to be considered in both places by name: the bundle check lets through a type it does not name.
> 3. `Date64`, timestamps, times of day, intervals and durations stay refused, and so does a dictionary over dates: section 2's rule that a dictionary follows its value type does not hold for dates. Section 2's lines that refuse dates, and its clarification of 2026-09-24 on what the bundle check refuses, are read with this note.

**ADR-021 note, 5 of 6 true**

| Clause | Answer | Shown by |
|---|---|---|
| ADR-023 admits `Date32` for display | true | T1 |
| the filter does not follow | true | T2 |
| left out by name, as a dictionary is | true | `filterable_column_type` |
| refused with the code and text it had | true | T2, the kernel's byte-for-byte test |
| no new code | true | `ColumnNotFilterable` |
| "A later note says when dates can be filtered." | cannot be said: no such note exists | |

Replace the last sentence with: "This holds until a later note says otherwise. Item 1 of the Note of 2026-09-24 is read less `Date32`."

**Item 112, 13 of 16 true.** The three that fail are points 5's statements on parts of the item.

| Clause | Answer | Shown by |
|---|---|---|
| Title: times and timestamps not shown | true | the gate |
| Title: a filter naming one, or a date, is refused | true | T2 |
| the kinds shown and filtered | true | unchanged |
| a date shown as year, month and day | true | T11 |
| not filtered | true | T2 |
| the sentence with its number | true | T9 |
| time or timestamp neither shown nor filtered | true | the gate |
| Feature tab names a time or timestamp column | true | `unprojectedLine` |
| Table leaves it out | true | `projectionFor` |
| rewriting needed for a date only to filter | true | T2, T11 |
| advice for a time stays | true | the gate |
| confirmed paragraph kept for times | true | runs 1 to 5 |
| its filter refusals stay true | true | run 5, T2 |
| its Colour by sentence stays true | **untrue as placed**: "it" would now mean only a time or timestamp column | |
| its `@` sentence stays true | **untrue as placed**: same, yet it gives `Date32` as an example | |
| "What is lost is that it is a date." becomes untrue | **wrong**: it stays true of a rewritten file | |

The draft first paragraph also drops a needed sentence, the one on plain whole numbers without the mark (item 111).

Proposed first paragraph, up to the filter examples; the rest of it stays, with "compares the column" as "compares such a column":

> The app shows and filters columns of text, whole numbers, floating-point numbers and true-or-false values. It shows a column that the file marks as a date, as year, month and day, but does not filter by it. A stored day outside the years 1 to 9999 is shown as a sentence with its stored number. A column that the file marks as a time of day or a timestamp (with or without a time zone, or in the old 96-bit form) is neither shown nor filtered. A file can also hold dates and times as plain whole numbers without such a mark; those are shown, as numbers (item 111). For an inspected feature, the Feature tab names a time or timestamp column in the line that begins *"Fields not shown in this view:"*, and gives neither its type nor the reason. The Table leaves such a column out and does not say so. Colour by offers neither a date column nor a time or timestamp column, so a bundle exported from the app carries none of them (item 59). The field names offered after @ in /filter do include all of them, each with its type, for example `Date32`, `Time64(µs)` or `Timestamp(µs)`, but a filter that names one is refused.

The other changed parts:
- **Second paragraph.** "because of such a column" becomes "because of a date, time or timestamp column", and "whose `id` is of such a type" becomes "whose `id` is of one of these types". "are treated in the same way" becomes "are neither shown nor filtered either", because dates are now shown.
- **Advice.** It begins: "To filter by a date, or to see or filter by a time or a timestamp, what you can do today is have the file written again," and goes on unchanged. "What is lost is that it is a date." becomes "What is lost is that it is a date or a time."
- **Confirmed paragraph.** "What the app's window shows is read from the code; the app was not run on these files." stays for those files. Add after R3: "How a date is shown was seen in the app, on another file written for the check." A9 gives that sentence its place in the order.
- **Source comment.** The one list is for display; the filter leaves out dates by name. `projectable` is false for times and timestamps, true for dates.

**SKP-V0, all as the form describes them: true.**
- §7.3: dates left out of the filter by name (T2).
- §9.3: `Date32` emitted as `Date32` (T4, T5), and a dictionary over dates refused (T1). This note must say it is an exception, because §9.3 also says a dictionary is admitted exactly when its value type is.
- §9.5: publishing refuses a date too (T6).
- §4 item 3 and §8: the literal.

**Walkthrough.** AC1 true: the fixture's column order is `zone`, `area`, `f32`, `i64`, `flag`, `d32`, `text`. AC2 true: `bbox` is then the column not shown.

**Item 46** does not stay wholly true (blocking 1). Items 58 and 59 do.

# 8. Sections 5 to 9
- **Runs:** enough. A1 and A2 cover both places, both signs, a missing value and both ends. A2 should also note what the Table's cell visibly shows for the two ends, because reading the page's text alone passes even when the cell is cut.
- **Stops:** right. Stop 6 is the important one.
- **Order:** 478, then 481, then this step, unless 474's shell half is already at its gates. One gap: item 112's date confirmation cites R3, but section 9 runs R3 at the final head, after the documents. A9.
- **Later gates must confirm:**
  - each new kind is considered by name in the filter and in the bundle check;
  - the literal is the next one free;
  - item 112 is fenced before each merge.
- **Step 2 must undo more than the form lists.** A8.
- **The node:** the heading says step 1 of 2, but times of day and timestamps stay under this node's title. It must not be marked done after step 2.

# 9. The six points
1. **ADR-023 note:** yes, with the additions of topic 7, because without them §2's dictionary rule contradicts the code.
2. **ADR-021 note:** yes, with a new last sentence, because the drafted one promises a note that does not exist.
3. **The sentence:** the advisor rules it, number first, because the Table cuts the end. The human is told of the range limit.
4. **`detail`:** yes, because left alone the list would be untrue.
5. **Item 112, walkthrough, SKP-V0:** yes with the words of topic 7; item 46 no, because the approval says its last sentence is untrue in one case. This piece already edits that file, so it can carry the approved replacement.
6. **Order:** agree, because this step is small, approved, and waits only on 481.

# 10. Posture
- (a) docs/09: changes nothing. No filter construct, function, file or network access becomes reachable.
- (b) ADR-019 and ADR-020: changes nothing. Tickets, token and origin are untouched.
- (c) What the page may call, `capabilities/default.json`: changes nothing. No command or permission is added.

# The pairs

**A1** — section 2.6, `KNOWN-LIMITATIONS.md`. BLOCKING
OLD
```
- **`KNOWN-LIMITATIONS.md`:** the item that ADV-2026-12-24-24 fences on dates, times of day and timestamps, on main by then through pull request 478. Its new words are the advisor's fence. Item 46 stays true and is not touched.
```
NEW
```
- **`KNOWN-LIMITATIONS.md`:** the item that ADV-2026-12-24-24 fences on dates, times of day and timestamps, on main by then through pull request 478. Its new words are the advisor's fence. This step does not change whether item 46 is true: its last sentence is already untrue in one case, as item 5 of the approved text says. The approved replacement goes in with this piece or with another, as the advisor rules.
```

**A2** — section 2.6, ADR-023. BLOCKING
OLD
```
- **ADR-023**, a dated note at its end, the advisor's fence. Substance: `Date32` is admitted for display and emitted as itself, which is the next admission §2 names; both places show it as in `2024-03-15`; nothing is lost; a day outside the years 1 to 9999 is shown as a sentence with its stored number; the filter and version-1 bundles refuse a date by name, and Colour by does not offer it; a dictionary over dates, timestamps, times and `Date64` stay refused; one admission function remains.
```
NEW
```
- **ADR-023**, a dated note at its end, the advisor's fence. Substance: `Date32` is admitted for display and emitted as itself, which is the next admission §2 names; both places show it as in `2024-03-15`; nothing is converted and nothing is lost; a day outside the years 1 to 9999 is shown as a sentence with its stored number; the filter and version-1 bundles refuse a date by name, and Colour by does not offer it; timestamps, times and `Date64` stay refused; a dictionary over dates stays refused too, as an exception to §2's rule that a dictionary follows its value type; §2's lines that refuse dates, and its clarification of 2026-09-24 on what the bundle check refuses, are read with the note; one admission function remains, and a later admission has to be considered by name in the filter and in the bundle check.
```

**A3** — section 1, the limit of 32. NOT BLOCKING
OLD
```
- The shell asks for the first 32 columns it can show. In a file with more than 32, a date now takes a place, and a later column that was shown before can drop out.
```
NEW
```
- The shell asks for the first 32 columns it can show. In a file with more than 32, a date now takes a place, and a later column that was shown before can drop out. If that is a text column, Colour by no longer offers it either, and a project saved with that colouring opens with the notice that Colour by was not restored.
```

**A4** — section 1, disclosures. NOT BLOCKING
OLD
```
- Date values add to the attribute bytes a batch holds.
```
NEW
```
- Date values add to the attribute bytes a batch holds.
- The years 1 to 9999 are a limit of this form for what is shown as a date. Item 1 of the approved text states no range. Some days outside it are real days, such as 10000-01-01.
- The Table cuts a text that is wider than its cell. The sentence for a day outside those years is whole in the Feature tab and can be cut in the Table.
```

**A5** — section 2.1, the docs. NOT BLOCKING
OLD
```
- The module's doc and the docs of both functions name dates, and say that the filter and the bundle format keep them out by name.
```
NEW
```
- The module's doc and the docs of both functions name dates, and say that the filter and the bundle format keep them out by name. The three sentences there on dictionaries (the module's doc, the comment on the dictionary arm, the doc of `is_admitted_scalar`) gain the exception: a dictionary over dates is refused although dates are admitted.
```

**A6** — section 2.4, `describe`. NOT BLOCKING
OLD
```
- **`describe`:** no new key. A date column's row keeps `arrow_type` `Date32`, and `projectable` turns from false to true.
```
NEW
```
- **`describe`:** no new key. A date column's row keeps `arrow_type` `Date32`, and `projectable` turns from false to true.
- **Other clients:** none meets a date. No MCP adapter exists in the code, and the bundle viewer is not a client of this protocol. A shell of an earlier literal is refused at its first call as an unsupported version.
```

**A7** — section 4, T2, T6, T7. NOT BLOCKING
OLD
```
- **T2, T6, T7:** the whole text, written out in the test and not built from `not_publishable`. T6 also: the destination is not written.
```
NEW
```
- **T2, T6, T7:** the whole text, written out in the test and not built from `not_publishable`. T6 also: the destination is not written. T7 also: of a written-out list of every plain type `admit_attribute_type` admits, and one dictionary, `admit_bundle_format` lets through exactly the types of ADR-017 §4's closed list. Its last arm lets through what it does not name, so a later admission must add its type to this list.
```

**A8** — section 9, step 2. NOT BLOCKING
OLD
```
5. Step 2, the filter, follows close behind on a form of its own. It replaces 2.2's exclusion, T2 and M3.
```
NEW
```
5. Step 2, the filter, follows close behind on a form of its own. It replaces 2.2's exclusion, T2 and M3, and the kernel's byte-for-byte test on `d32`; it gives `duckdb_type_name` a date; and it changes the words of the ADR-021 note's subject (by a later note), SKP-V0 §7.3, the limitation item and the filter step of run A2. `not_publishable` then keeps two callers. The node stays open after it, for times of day and timestamps.
```

**A9** — section 9, the last runs. NOT BLOCKING
OLD
```
4. R1 and R2; both build gates; repairs; the last main-in; R3 at the final head; the pull request.
```
NEW
```
4. R1 and R2; both build gates; repairs; the last main-in; R3 at the final head; the pull request. The limitation item says that dates were seen in the app only after R3: that sentence is a commit of words alone after R3, changes no code or test, and does not ask for R3 again.
```

**A10** — section 1, C4. NOT BLOCKING
OLD
```
- **C4.** A date enters no version-1 bundle and no Colour by. *Falsified by* a bundle written with a date column, or a date column in the Colour by list.
```
NEW
```
- **C4.** A date enters no version-1 bundle and no Colour by. *Falsified by* a bundle written with a date column, or a date column in the Colour by list. The Colour by half needs no new test: `StylePanel.test.tsx` and `renderer/tests/style_agreement.rs` already hold a `Date32` case, and run A2 sees it in the app.
```

# For the advisor, in one place
1. Apply A1 and A2 before the commit; the other eight pairs in the same edit.
2. Fence the ADR-023 note, the ADR-021 note and item 112 (topic 7).
3. Rule the sentence for a day outside the years 1 to 9999. I recommend the number first (topic 5).
4. Tell the human of the one limit the approval does not state: days outside the years 1 to 9999, some of them real days, are shown as a sentence.
5. Say which piece carries item 46's approved replacement. This one can.
6. Rule this step's place against pull request 474.

# Files read
- **The form and its points:** `D:/wt-data/dates1-1224/form-draft-1.md` and `D:/wt-data/dates1-fgate-1224/a/points.md`, both whole.
- **Under `D:/wt/read-main-1341f694`, engine and kernel:** `engine/src/attributes.rs`, `predicate.rs`, `stream.rs`, `fixture.rs`, `identity.rs`, `error.rs`; `kernel/src/publish/mod.rs`; `kernel/tests/skp_projection.rs`, `manual_walkthrough_fixtures.rs`. Read at the parts that concern dates.
- **Shell:** `values.ts`, `projection.ts`, `selection.ts`, `FeatureTab.tsx`, `TableTab.tsx`, `TableGrid.tsx`, `styles.css`, `App.tsx`, `reopenNotices.ts`, `StylePanel.tsx`, `tableConstants.ts`, `e2e/attributes.mjs`, `capabilities/default.json`. In part.
- **Documents:** docs/01; docs/09 whole; ADR-004 (first 60 lines); ADR-017 §3 and §4; ADR-019 and ADR-020 (first 90 lines each); ADR-021 and ADR-023; `SKP-V0.md`, `KNOWN-LIMITATIONS.md` and the walkthrough at the parts named.
- **State:** the approval and its draft; ADV-2026-12-24-16, -19 and -24; the paper; the architect's consult after the runs; the report on run 6; the report on runs 1 to 5 by search only.

# Not read
The Arrow library's source; the rest of ADR-019 and ADR-020; docs/10; pull requests 474, 478 and 481 themselves. The Table's visible cut is my estimate from the style rules, not seen in the app.

# Departures
- The day arithmetic: I took the custodian's script for the full range, and checked T8's days, M7 and M8 by hand.
- Two proposals of topic 7 are not pairs, as the brief has it, though A2 carries the substance of the first.
- My context was condensed once during the work. I re-read the form, the points, ADV-2026-12-24-24 and the texts for posture after that; the code findings come from my notes of the first reading.
- One search named a file that does not exist (a wrong name for docs/09). I found the right file and read it.

No call was refused.

---

*Filed by the custodian as it arrived, (25150 bytes, sha256 44b69845113b50c9b7fcdd8a1124f19da00c08472e841dd21b1764c4c2123b6b). The custodian's script finds each of the ten pairs once in the draft; one place is changed by both gates (the reviewer's R3 and this gate's A5). The draft is not committed as a form. The words of topics 5 and 7 are the architect's proposals and wait for the advisor.*
