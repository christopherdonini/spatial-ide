VERDICT: FAIL — two limitation items, narrow read at 93b623f70: phrase of the first kind true no; phrase of the second kind true yes; the rest equal to the fences yes; numbers and references right yes; checks 2 of 2 at exit 0; a clause untrue of a file that stores seconds without a mark none in the body, item 111's bold title if read alone.

`cut/known-limitations-durations-and-dates @ 93b623f7014458440177b34507aec0bec7893be4`, base 4787a250e43b58ce10a7560ebea242991f0c13b7. HEAD is as named, the status is empty, and one file changed (13 added, 0 removed). The ruling is 14729 bytes and its sha256 matches.

Two sentences block, both Correctness and both words only. No code changes. Both are the advisor's wording, not the human's. Replacement words are under "Blocking".

## 1. The two phrases

**First phrase (text order): not true as an ordinary reader takes it.**

Strictly, "can come out wrong unless X" says only that breaking X is risky, and that is true. An ordinary reader also takes it to say that keeping X is safe, and that is false. I ordered sample texts by their bytes in a scratch script. I did not run DuckDB.

The engine side is read from the code. `CONFIGURE_SQL` in engine/src/pool.rs sets no collation, and `walk_expr` in engine/src/predicate.rs refuses any node class it does not list, COLLATE among them.

These meet the condition and still order wrongly:
- **The clock set back.** `2026-10-25 02:30:00+02` is earlier than `2026-10-25 02:15:00+01`, but sorts after it. Both are Paris time, in the same form, largest part first, with leading zeros. Timestamps in local time are ordinary data, so ordinary use reaches this. It is the reason the sentence blocks.
- **Years before 1, written with a minus.** `-0100-01-01` sorts after `-0044-03-15`.
- **Month names.** `2026-Apr-01` sorts before `2026-Jan-01`. "Leading zeros" and the example hint at digits, but the condition does not say so.

These order wrongly, but they break the condition, so they are no fault of the phrase:
- **After 9999.** `10000-01-01` sorts before `9999-12-31`. With the leading zero the condition asks for (`09999`), the order is right.
- **Digits left out.** `…10:00:00.5Z` sorts before `…10:00:00Z`.
- **Two separators.** `2026-12-24T09:05:00` sorts after `2026-12-24 10:00:00`. This also bites when the limit typed in the filter differs from the column. "Every value" can be read to cover the typed one.

These break the condition and are always right:
- Spaces in place of leading zeros (`2026- 9- 1`).
- A fraction of a second left out where nothing follows it (`10:00:00` beside `10:00:00.5`).

That direction is harmless, because the phrase says "can".

**Second phrase (date literal or function): true.**
- **Neither was run.** The tester's report says typed-literal forms were not tested (its line under the table on null and negative rows). Its item 5 of what was not done limits filters on refused columns to IS NOT NULL and equality forms.
- **The code refuses both.** `walk_expr` has a "CAST" arm, which is what a date literal parses to. Its "FUNCTION" arm refuses every function that is not one of the admitted operators. `structural_admit` runs before `namespace_admit`, so the message names the construct and not the column.
- **With today's run on record.** Run 5 of w-03-run.log refused `d > DATE '2024-01-01'` as CAST, and `year(d) = 2024` as a function call (`year`). It refused `d > '2024-01-01'` with the column's name and type. engine/src/predicate.rs is identical at b74c97202, 714fcac7b and this head.
- **Why it stays true.** The phrase speaks of "the same run", the one the item names, and the refusal was read from the code. The new run confirms it. The phrase now understates the evidence, which is not a fault. I found no filed report of the new run in this tree or at 1a303000c, so the item has nothing to cite yet.

## 2. The rest against the two fences

Equal, by my own script (D:/wt-data/kltwo-1224/r/cmp.mjs). It printed:
- new starts with the whole old file: true
- item 110 with its two numbers opened equals fence 1: true
- item 111 with its two numbers opened equals fence 2: true
- tail rebuilt from the fences equals the tail: true

Each fence holds each open number once.

## 3. Numbers, references and place

- **Numbers.** The highest item on the base is 109, and 110 and 111 were unused. KNOWN-LIMITATIONS.md is the same at 1a303000c, so they are still free there.
- **References in item 110.** 58 is the cap of 32 columns, 111 is the item on dates (for structures), and 59 is the one attribute column in a bundle. All are right.
- **References in item 111.** 59 is as above, 3 is identity, 104 is decimals, 9 is `covering.bbox`, and 110 is the unit. All are right.
- **Item 104.** It says that decimals of precision above 38 are shown, as floating-point numbers. So "treated in the same way" in item 111 holds for the other decimals, and the reference leads to the exception. Not a finding.
- **Place.** Both items stand last, under "On main since v0.1.0". The old file is an untouched prefix, there are no carriage returns, and the file ends with one newline.

## 4. The checks

Both ran in the foreground, from D:/wt/kltwo-1224.

| Command | Exit | Result |
|---|---|---|
| `node scripts/plan/verify-cites.mjs --files D:/wt/kltwo-1224/KNOWN-LIMITATIONS.md` | 0 | PASS "across 0 file(s)": it checked nothing |
| `node scripts/plan/verify-cites.mjs --files KNOWN-LIMITATIONS.md` | 0 | PASS "across 1 file(s)": the result I count |
| `node scripts/plan/verify-quotes.mjs D:/wt/kltwo-1224/KNOWN-LIMITATIONS.md` | 0 | PASS, 0 quotes checked, 14 ruling cites resolved |

`--files` is a glob over the repository's tracked paths, so the absolute path in the brief matches nothing and passes empty. The worker's own cites.txt shows 1 file, so that run was real. Future briefs should give the relative path.

## 5. The form's five lines and the posture

The form is kept: one file, 13 lines added (at most 14), none removed, and nothing out of scope touched. Item 46, the quickstart, the walkthrough and the refusal wordings are unchanged.
- docs/09: changes nothing.
- ADR-019 and ADR-020: changes nothing.
- The page's calls and `capabilities/`: changes nothing.

## 6. A file that stores seconds without a Parquet mark

Run 4 confirms the case. `timestamp_s`, `timestamp_s_utc` and `date64` open as Int64, and `time32_s` opens as Int32. All four are projectable, delivered as numbers, and admitted by a filter.
- **Item 110:** it speaks of durations, so no clause is untrue of such a file.
- **Item 111, body:** no clause is untrue. It limits itself to a column "whose type in the file is" one of these kinds, and here the file's own type is a plain whole number. Its sentence "A file may already hold its dates or times in this way; the app then does not say what they are." covers the case.
- **Item 111, bold title:** read alone, by someone whose program called the column a timestamp, both of its clauses are untrue of such a file. The values are shown, and a filter is accepted. The body corrects this, so I do not block on it.

## Blocking (Correctness, words only)

**B1. Item 111, the sentence on text order.** Old, found once, 256 bytes, sha256 7775cf42dcf2fa6a4d269e3039c4082f05328dba98194f3a9be302a42a8446df:
```
A filter on text compares text, character by character, so earlier and later can come out wrong unless every value is written in the same way, in one time zone, from the largest part to the smallest and with leading zeros, as in `2026-12-24` or `09:05:00`.
```
New, 400 bytes, sha256 402e06b9e4670243193ab51f322c41524c56039013b169acf4deafa5309c49a4:
```
A filter on text compares text, character by character, so earlier and later can come out wrong unless every value is written in the same way, in numbers, in one time zone, from the largest part to the smallest and with leading zeros, as in `2026-12-24` or `09:05:00`. Even then they can come out wrong for years before 1, and for local times in the stretch that repeats when the clocks are set back.
```
Clause check:
- "in numbers" removes the month-name case.
- "years before 1" is the `-0100` and `-0044` case.
- "local times in the stretch that repeats" is the `02:30:00+02` and `02:15:00+01` case. It holds without the offset too, since the text then cannot tell the two passes apart.
- The other clauses are unchanged.

**B2. Item 110, the type given after @.** This is outside the two phrases, but it is untrue of ordinary files. The item is about durations stored "as whole numbers", and says the type is given as `Int64`. `describe_dataset` in kernel/src/skp.rs sends `data_type().to_string()`, and `fieldOptions` passes it on unchanged. A travel time stored as a 32-bit whole number is therefore given as `Int32`, and run 4 shows a 32-bit column opening as `Int32`. Old, found once, 106 bytes, sha256 2e090e4e69f6099020b55fd64a71ae72361889e0db872826fd23d82c15e58827:
```
The field names offered after @ in /filter give the column's type as `Int64`, as for a plain whole number.
```
New, 119 bytes, sha256 d4e775930a04b3cefa4deba35c4d5bd8e6c25404dc8c59ec16219e1b206dc469:
```
The field names offered after @ in /filter give the column's type as that of a plain whole number, for example `Int64`.
```
Clause check: `admit_attribute_type` admits all eight whole-number types under their own names, and `Int64` is what the run's duration columns gave.

## Documentation (must-fix before the merge, does not block)

Both are in item 111's comment, and today's run has overtaken both.

**D1.** The clause can be read as "never run for a date", which is no longer so. Old, found once:
```
by the name of the construct and not of the column, which was not run for a date;
```
New:
```
by the name of the construct and not of the column, which was not part of that run for a date;
```

**D2.** Run 4 tried this case, and the column came as a plain whole number. Old, found once:
```
(a timestamp in seconds is a case to try)
```
New:
```
(a timestamp in seconds is one)
```

## Not read, not done

- I built and ran nothing. The app was not run, and no text comparison was run in DuckDB.
- In w-03-run.log I read the head, runs 4 and 5, and a search for refusals. Runs 1 to 3 and the Z files I did not read whole.
- I searched the tester's report and the earlier reviewer's read, and did not read either whole. I did not open the architect's draft or the paper on dates.
- The sentences on the window were compared with the ruling's text, not checked again in the shell's code, except the type shown after @.
- Scratch files: D:/wt-data/kltwo-1224/r/cmp.mjs, old.mjs, cites.txt and quotes.txt.

REPORT PATH: state/consults/gates/2026-12-24-known-limitations-a-duration-without-its-unit-and-dates-not-shown-reviewer.md

No call was refused.

---

*Filed whole by the custodian as it arrived, (10772 bytes, sha256 d88da024ea6848c8976ab91089b6223b9122f61d10acffc7b1a062046da7d61d). Its pairs go to the architect who changes the items by ADV-2026-12-24-19 item 2, and then to the advisor.*
