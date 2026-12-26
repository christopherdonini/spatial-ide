VERDICT: PASS WITH NOTES — two limitation items, the changed words: clauses signed 48 of 49; untrue 0; not settled 1; other sentences that no longer hold 1; pairs 4

`cut/known-limitations-durations-and-dates @ 93b623f7014458440177b34507aec0bec7893be4` is the text before the change. The text I sign is items-110-111-v2.md, 12584 bytes, sha256 800e37390f5dfebbdbf383f268b4ffc1e0419f2fa982e013f53e9850ee466e24. My own script put the 24 pairs into the branch's text and got this file byte for byte.

Nothing is untrue and nothing blocks. I advise taking the four pairs in part 5 before the advisor fences the items again. N1 matters most.

"Report" below is the tester's report. The copy filed on main (e6b517bf8) is the one I read, plus the custodian's note at its end. Product code is identical at the runs' commit 714fcac7b and at the branch head.

## 1. Each changed or added clause

**Item 110, text (18)**

| # | Clause | Verdict | Against |
|---|---|---|---|
| 1 | Title: durations, dates or times stored as plain whole numbers; the app does not say what they count | true | run 4; first run (durations); `describe_dataset` carries no unit |
| 2 | A timestamp in seconds as the seconds since the start of 1970 | true | run 4: 1710506096 is 2024-03-15 12:34:56, by my own calculation |
| 3 | "(in UTC, if it has a time zone)" | **not settled** for a zone other than UTC | run 4 used the zone UTC only. Beyond that it is the Arrow format's own rule, which I know but did not look up. See N4 |
| 4 | A 64-bit date as the milliseconds since then | true | run 4 |
| 5 | A time of day in seconds as the seconds since midnight | true | run 4 |
| 6 | 15 March 2024 at 12:34:56 came as 1710506096 | true | run 4, with and without a zone |
| 7 | The date alone as 1710460800000 | true | run 4; it is 2024-03-15 00:00 |
| 8 | The time alone as 45296 | true | run 4; 12×3600 + 34×60 + 56 |
| 9 | The type after @ is that of a plain whole number, for example `Int64` | true | run 4 (Int64, and Int32 for the time); `fieldOptions` passes `arrow_type` on |
| 10 | "Unless the column's name tells … or a date for a quantity" | true | code: no text of the app warns |
| 11 | "To find out what the numbers are, ask" | true | advice, no claim |
| 12 | The schema gives "the unit of a duration or a time" | true | first run (four units); run 4 (`Timestamp(s)`, `Time32(s)`) |
| 13 | Without it the file itself may not say | true | first run, file B: no key, nothing else names the unit |
| 14 | Two runs on `main`, small files, arrow-rs | true | both reports |
| 15 | Durations in four units, then the other three kinds in run 4 | true, but hard to follow | see N2 |
| 16 | The database library marked every date, time of day and timestamp it was given | true | run 1: date, time, and timestamps in s, ms, µs, ns and with a zone all carry a mark. The timestamp in seconds came out marked as microseconds |
| 17 | A file from another program was not tried, nor durations stored in another way | true | both reports; pyarrow was not on the machine |
| 18 | Except Parquet's own interval type, which the app does not show | true | run 1: `Interval(MonthDayNano)`, not projectable |

**Item 110, comment (9), all true**

| # | Clause | Against |
|---|---|---|
| 19 | Changed as ADV-2026-12-24-19 item 2 orders | the ruling; see the note at the end of part 5 |
| 20 | The three kinds open as Int64, Int64 and Int32 | run 4 |
| 21 | Projectable, delivered as stored, the kind only in ARROW:schema | run 4 and its footer lines |
| 22 | IS NOT NULL was admitted, a comparison was not run | run 4; I searched the log and found no comparison on these columns |
| 23 | The second writer is run 1 | run 1 |
| 24 | DuckDB gives Int64, or Int32 for a time in seconds | run 4 |
| 25 | `admit_attribute_type` admits both | engine/src/attributes.rs |
| 26 | Bound as BIGINT or INTEGER | `duckdb_type_name`, engine/src/predicate.rs |
| 27 | The interval type opens as `Interval(MonthDayNano)`, not projectable | run 1 |

**Item 111, text (13), all true**

| # | Clause | Against |
|---|---|---|
| 28 | Bold title, read alone | runs 1, 4 and 5. It now speaks only of marked columns, so a file with bare numbers no longer contradicts it |
| 29 | A marked column, with or without a zone, is none of the shown kinds | run 1, first run |
| 30 | "in the old 96-bit form" | run 4: refused for display and for a filter. Its footer has no converted or logical mark, only the storage type INT96. The words hold because that type is Parquet's own; the comment says so |
| 31 | Bare whole numbers are shown, as numbers | run 4 delivers them; the display is read from `displayValue` |
| 32 | "in numbers" | byte order: `2026-Apr-01` sorts before `2026-Jan-01` |
| 33 | Years before 1 can come out wrong | byte order of `-0100-01-01` and `-0044-03-15` |
| 34 | Local times that repeat when the clocks are set back | byte order of the two Paris times |
| 35 | Two runs, with the four kinds | first run (`dt`, `tm`, `ts_ms`, `ts_paris`); run 1 |
| 36 | The 96-bit timestamp in the second run | run 4 |
| 37 | Written with arrow-rs, and in the second run also with the database library | run 1; the 96-bit file came from the same library's low-level writer |
| 38 | Plain whole numbers read and filtered in the first run | first run, column `ctl` |
| 39 | The date literal and the function ran on a date column, "refused as said above" | run 5: `d > DATE '2024-01-01'` is refused as CAST and `year(d) = 2024` as a function call. Neither message names `d`, exactly as the item says above |
| 40 | A date as text and files from other programs were not tried | both reports |

**Item 111, comment (9), all true**

| # | Clause | Against |
|---|---|---|
| 41 | Changed as ADV-2026-12-24-19 item 2 orders | the ruling |
| 42 | The second run, its path and commit; run 1, two writers | the report on main |
| 43 | Run 4, the 96-bit timestamp | run 4 |
| 44 | Run 5, the filter forms | run 5 |
| 45 | D1: refused by the construct's name (run 5, on a date column) | run 5; `walk_expr` |
| 46 | The two sorting examples, "not run" | byte order, by my script; DuckDB was not asked |
| 47 | The interval type is refused too | run 1: display and filter both refused, in the log |
| 48 | D2: the three kinds, from arrow-rs | run 4 |
| 49 | Shown as that number (item 110) | run 4, and code for the display |

## 2. Every other sentence, for a file with bare whole numbers

**Item 110: yes to all.**
- A program can write a duration as a whole number, and the 90000 example.
- The Feature tab and the Table show the number alone.
- The numbers are exactly those in the file (run 4: stored equals delivered).
- A filter compares the same whole numbers. "The file's own unit" is enough, because the new sentences say where the count starts.
- The app does not show the schema. No product code names `ARROW:schema`, by my search.
- Not every file carries a schema.
- The window is read from the code and was not run.
- The rest of the comment.

**Item 111: yes to all but one.**
- **A change, N1:** "the Feature tab names the column in the line…". It now stands right after the new sentence on bare numbers, so "the column" reads as the bare one. That one is shown and is not named there.
- **Yes, since they speak of the marked column:** the Table, Colour by, the names after @, both refusal sentences, nothing of a refused filter applied, the features not touched, and `id`. A bare whole-number `id` is not "of such a type".
- **Yes, the rest:** what the app shows and filters; decimals, lists and binary data; having the file written again; what the app then shows; what is lost; "A whole number says neither its unit nor the day it counts from"; "A file may already hold its dates or times in this way"; the window read from the code; the rest of the comment.

## 3. The advisor's two phrases as they now stand

- **Text order: no, it does not say more than was read.** With "in numbers" and the added sentence I find no remaining way of writing that meets the condition and sorts wrongly without being named. It rests on DuckDB's own rule, and the comment says that was not run.
- **Date literal and function: no.** It says what run 5 showed, on the kind of column run 5 used.

## 4. Can a user who is no programmer follow it

Yes, with three exceptions:
- **"the column" (item 111):** it points at the wrong kind. N1.
- **"two runs … (run 4 of the runs on dates and times)" (item 110):** a reader is told of two runs and then of a run 4. N2.
- **"a 64-bit date" (item 110):** nothing tells the reader that this is a technical name. N3.

"Timestamp" is not explained, but the example beside it makes it clear. "Marks in Parquet's own way" is clear enough, because item 111 sets it against "plain whole numbers without that mark".

## 5. The pairs

Each Old stands once in items-110-111-v2.md.

**N1, item 111, text.** Old:
```
the Feature tab names the column in the line that begins
```
New:
```
the Feature tab names the marked column in the line that begins
```
The Feature tab's quoted words, which are the human's, are untouched.

**N2, item 110, text.** Old:
```
durations in each of the four units, and then (run 4 of the runs on dates and times) the other three kinds.
```
New:
```
durations in each of the four units in the first, and the other three kinds in the second (in the part its report calls run 4).
```
It still names run 4, as ADV-2026-12-24-19 item 2 asks.

**N3, item 110, text.** Old:
```
a 64-bit date as the milliseconds since then,
```
New:
```
a date of the kind called 64-bit as the milliseconds since then,
```

**N4, item 110, comment.** It records what is not settled in clause 3; the visible words stay. Old:
```
a timestamp in seconds, with a zone and without, and a 64-bit date opened as Int64,
```
New:
```
a timestamp in seconds, with the zone UTC and without, and a 64-bit date opened as Int64 (that another zone's seconds count in UTC too is the Arrow format's own rule and was not run),
```

**For the fence and the piece, no pair:**
- Both comments name ADV-2026-12-24-15 and -19. The ruling that fences the final words will be a later one, so the advisor may want it named there.
- Both comments name the tester's report, which is on main and not on the branch. Main should come into the branch first. By its own description, `verify-cites` reads only references with a line number, so it would not catch this path as missing.

## Not read, not done

- I built and ran nothing: no app, and no text comparison in DuckDB. The sorting examples were ordered by bytes in a scratch script.
- I did not look up the Arrow format's rule on zones in its source.
- In the log I read runs 4 and 5 whole, and the interval case and table of run 1. Runs 2, 3 and Z I took from the report.
- The unchanged sentences on the window I judged from the code named in the comments and my first read. I opened only `unprojectedLine` again.
- Scratch files: D:/wt-data/kltwo-1224/r/v2.mjs, v2pairs.mjs and main-report.md.

REPORT PATH: state/consults/gates/2026-12-24-known-limitations-a-duration-without-its-unit-and-dates-not-shown-the-changed-words-reviewer.md

No call was refused.

---

*Filed whole by the custodian as it arrived, (11152 bytes, sha256 38e7dee6ffb8971081c4f2a53433c3cc2d6ddb81e062760b760d9403d8680124). Its four pairs are in the joined text the custodian filed beside it for the advisor.*
