DATES SHOWN, STEP 1: both build gates joined, for the advisor's words

Head of the branch: 8fcd5c480080df3eedf08aefd1b15ecb15669922. Both gates end PASS WITH NOTES and nothing blocks. The reviewer's suites and thirteen mutations came out as the form names them, and the custodian compared the counts with the logs. The two reports are the source: `state/consults/gates/2026-12-25-dates-shown-step-1-build-gate-reviewer.md` and `…-build-gate-architect.md`.

What is asked: a yes or a no to the words of sections 1 to 4, which are comments and documents and hold no wording of the human's; the words of section 5; and an answer to the first point of section 7. Each old text below was counted at the head, comment wraps taken out, and each new one was found in the gate that proposes it.

## 1. Both gates, the same words

**1a.** `protocol/skp/SKP-V0.md`, 6 places
- Old: `` compared against `"skp/0.21"` ``
- New: `"skp/0.22"`

**1b.** `protocol/skp/SKP-V0.md`, 6 places
- Old: `` `skp/0.20` and `skp/0.21` entries ``
- New: `` `skp/0.20`, `skp/0.21` and `skp/0.22` entries ``

In 1a only the number in the quotation marks changes. The six places are the "Version" sections 10.1, 11.1, 12.1, 13.1, 14.1 and 15.1: older sentences that this piece made untrue.

**1c.** `engine/tests/live_projection.rs` at T4 and `kernel/tests/skp_projection.rs` at T5: the line that begins `// OBSERVED AT baf555170 (M1` stands inside the sentence before it. It moves below that sentence's last line. No word changes.

## 2. Both gates, different words

**2a, the architect's.** `frontends/shell/src/attributes/values.ts`
- Old: `(86,400,000 is 1024 x 84,375, so the product stays below 2 to the power 48)`
- New: `(86,400,000 is 1024 x 84,375, and a 32-bit day times 84,375 stays below 2 to the power 48, so the product fits a double without rounding)`

The reviewer's ends after "48". I propose the architect's: it also says what follows from it.

**2b, the architect's.** `engine/src/attributes.rs`
- Old: `and stood once here for its four callers`
- New: `and standing once, here, for its four callers`

The reviewer's has no commas. I propose the architect's.

**2c.** M6 has no recorded comment beside its test, `every_live_projection_refusal_equals_its_committed_error_fixture`. The architect leaves the words to the worker; the reviewer gives them, from the reviewer's own run at the head, whose log holds the quoted message. I propose the reviewer's:

```
// RECORDED MUTATION (M6, DATES-SHOWN-STEP-1-FULL-PREREGISTRATION.md section 4): in the Display of `ProjectionError::TypeNotAdmitted`, put the old ending back. Expected failure: the live refusal differs from the committed fixture.
// OBSERVED AT 8fcd5c480 (M6, applied alone, run, reverted): red: "v0-error-projection_type_not_admitted: the live refusal must equal the committed fixture".
```

## 3. The reviewer finds untrue what the architect signed

A filter with a date literal, or a function on the column, is refused before its columns are looked at, with another code. The reviewer ran both. The human approved the same correction for item 46. I propose the reviewer's words for all three places.

**3a, the note in section 7.3.** `protocol/skp/SKP-V0.md`
- Old: `A predicate that references one is refused`
- New: `A predicate that references one, unless it is refused first for its form, is refused`

**3b, the entry `skp/0.22` in section 8.** `protocol/skp/SKP-V0.md`
- Old: `a filter naming a date column is refused`
- New: `a filter naming a date column, unless it is refused first for its form, is refused`

**3c, the lead of the same entry.** `protocol/skp/SKP-V0.md`
- Old: `One value and one message change.`
- New: `` What changes is which columns a projection admits, one value in `describe`, and the text of one refusal. ``

On 3c the architect says that the entry's own bullets name the admission and `detail` as well, and asks for no correction.

## 4. One gate only, comments and one document that say too little

**4a, the reviewer's.** `engine/README.md`
- Old: `shown as year, month and day)`
- New: `shown as year, month and day, or for a day outside the years 1 to 9999 as a sentence with its number)`

**4b, the architect's, as the next five.** `engine/src/attributes.rs`
- Old: `` a projectable `Float32` or dictionary column is still refused ``
- New: `` a projectable `Float32`, dictionary or `Date32` column is still refused ``

**4c.** `protocol/skp/src/v0/commands.rs`
- Old: `` a projectable `Float32` or dictionary-encoded column ``
- New: `` a projectable `Float32`, dictionary-encoded or `Date32` column ``

**4d.** `kernel/src/publish/mod.rs`
- Old: `` now admits `Float32` and a dictionary-over-an-admitted-value-type; ADR-017 §4 still refuses both in a *published* bundle ``
- New: `` now admits `Float32`, a dictionary over an admitted value type and `Date32`; ADR-017 §4 still refuses all three in a *published* bundle ``

**4e.** `engine/src/predicate.rs`, module doc, stage 2
- Old: `` whose type fails [`crate::attributes::admit_attribute_type`] ``
- New: `` that is dictionary-encoded or a `Date32` (both excluded by name) or whose type fails [`crate::attributes::admit_attribute_type`] ``

**4f.** `engine/src/predicate.rs`, doc of `FilterError::ColumnNotFilterable`
- Old: `` a column whose type fails [`crate::attributes::admit_attribute_type`] ``
- New: `` a dictionary-encoded or `Date32` column (both excluded by name), or a column whose type fails [`crate::attributes::admit_attribute_type`] ``

The words of 4e stand a third time in the file, in the doc of `namespace_admit`, where they are already right and stay.

**4g, doc of `filter_surrogate`.** `engine/src/predicate.rs`
- Old: `the dictionary exclusion, then`
- New: `the exclusions of dictionaries and of dates, then`

The reviewer calls the doc comments of these files true. They are; they leave dates out. I propose all seven.

## 5. Item 112, two sentences the architect proposes; the wording is yours

Item 112 today, its title and first paragraph:

> 112. **The values of a column that a file marks in Parquet's own way as times of day or timestamps are not shown, and a filter that names such a column, or a date column, is refused.**
>
> The app shows and filters columns of text, whole numbers, floating-point numbers and true-or-false values. It also shows a column that the file marks in Parquet's own way as a date, as year, month and day, for example `2024-03-15`, but does not filter by it. A stored day outside the years 1 to 9999 is shown as a sentence with its stored number. A column marked as a time of day or a timestamp (with or without a time zone, or in the old 96-bit form) is neither shown nor filtered. Item 58 says how many columns are shown. A file can also hold dates or times as plain whole numbers without that mark; those are shown, as numbers (item 111). For an inspected feature, the Feature tab names a time or timestamp column in the line that begins *"Fields not shown in this view:"*, and gives neither its type nor the reason. The Table leaves such a column out and does not say so. Colour by offers neither a date column nor a time or timestamp column, so a bundle exported from the app carries neither (item 59). The field names offered after @ in /filter include all three, with the type, for example `Date32`, `Time64(µs)` or `Timestamp(µs)`, but a filter that names one is refused. A filter that compares such a column with plain text or a plain number, as in `d > '2024-01-01'`, is refused with the column's name and type. One that uses a date literal or a function, as in `d > DATE '2024-01-01'` or `year(d) = 2024`, is refused for that form, and the message does not name the column. Nothing of a refused filter is applied, also where its other conditions could be, and the filter applied before it stays.

Place of both: after the sentence on a stored day outside the years.

**5a** (170 bytes, sha256 6dc745674906ee270c25203aac028ecc7a2400e96bf2009fb03e34de1f738b41): `A date before 15 October 1582 is written in today's calendar carried back, as the database library inside the app writes it, so an old source can give another day for it.`

**5b** (80 bytes, sha256 1c02ae8ef4226cd814d5242a0e539e5de9a8b8fbc299d2150b3ee65cff43a868): `The Table cuts that sentence at its cell's edge; the Feature tab shows it whole.`

What the gates show for the clauses. 5a: the reviewer compared the shown text of all 3,652,059 days of the years 1 to 9999 with the database library's own text of the same days: the two hash to the same value. That an old source can give another day is a fact of the older calendar and was not run. 5b: seen in the app by the tester: the cell is 160 px wide, the sentence needs 401 to 429 px, and the Feature tab holds it whole. "That sentence" points to the sentence for an outside day, so 5b must stand directly behind it, and 5a behind 5b. I propose both, in that order.

## 6. Your questions of ADV-2026-12-24-37, answered by both

- **A dictionary over dates cannot reach the engine from any source it opens.** The reviewer wrote a file whose Arrow column has that type: it opens as plain dates and shows them rightly. The refusal is a guard on the type.
- **The Table's cell** cuts the sentence for an outside day. What is left begins with "Day" and a bare number, and cannot be read as a date.
- **Every fenced text** is byte for byte in its place, and every clause of each is signed true by both.
- **Posture (a), (b), (c):** changes nothing, from both. **Blocking findings:** none, from both.

## 7. For later, not this piece

- **The architect's F7.** The last arm of `admit_bundle_format` lets through any type that nobody named, although ADR-017 section 4 is a closed list. Nothing wrong passes today. The next type admitted for display could reach a bundle without a failing test. The architect proposes a small piece in which it names the list and refuses the rest, before the next type is admitted for display. I ask for a yes or a no to a node of its own, and its place against step 2 of dates, which admits no new type for display.
- **For the next form that moves the literal:** it names every section of the protocol document that carries the current one. I put this on that form's list.

## 8. What follows your words

One commit of words by the custodian or the worker, with no code line changed; then main is taken in. Main has since changed six files of this piece: `KNOWN-LIMITATIONS.md`, `engine/README.md`, `engine/src/predicate.rs`, the walkthrough, `kernel/src/skp.rs` and the protocol document. The literal `skp/0.22` is still the next free one. Then the reviewer's narrow read, run R3 in the app at the final head, your sentence for the paragraph "Confirmed 2026-12-24" with the day of that run, and the merge request.

REPORT PATH: state/consults/gates/2026-12-25-dates-shown-step-1-both-build-gates-joined-for-the-advisor.md

---

*The custodian's paper, made by a script from the two gate reports and the branch, (10889 bytes, sha256 af60cd8ee61c574ed146e9ded3ca7f419da5b7c3f162e9afdd1d39b17d3f7d18). It holds no ruling.*
