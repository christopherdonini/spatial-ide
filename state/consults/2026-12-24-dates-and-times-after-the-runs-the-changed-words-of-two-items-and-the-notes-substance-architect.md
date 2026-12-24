DATES AND TIMES AFTER THE RUNS: pairs for item 110 13, for item 111 11; sentences of the two items that no longer hold 8 (5 in the text, 3 in the comments); questions for the human 3; points of the paper confirmed 6, changed 3, open 3

By reading only; I ran nothing. "Run n" is the tester's report. I took B1, B2 and D2 as the reviewer has them or inside a wider pair; D1 now says what run 5 showed.

# PART 1. THE WORDS

## Item 110, pairs

1. Title
```
A column of durations that a file stores as whole numbers is shown as those numbers, and the app does not say their unit.
```
```
A column of durations, dates or times that a file stores as plain whole numbers is shown as those numbers, and the app does not say what they count.
```
2. The three kinds
```
A 90000 can then stand for seconds, milliseconds, microseconds or nanoseconds.
```
```
A 90000 can then stand for seconds, milliseconds, microseconds or nanoseconds. Other kinds can be written in this way too: a timestamp in seconds as the seconds since the start of 1970 (in UTC, if it has a time zone), a 64-bit date as the milliseconds since then, and a time of day in seconds as the seconds since midnight. In the check, 15 March 2024 at 12:34:56 came as 1710506096, the date alone as 1710460800000, and the time alone as 45296.
```
3. B2, as the reviewer has it
```
give the column's type as `Int64`, as for a plain whole number.
```
```
give the column's type as that of a plain whole number, for example `Int64`.
```
4.
```
Unless the column's name gives the unit, a reader can take milliseconds for seconds,
```
```
Unless the column's name tells, a reader can take milliseconds for seconds, or a date for a quantity,
```
5.
```
To find the unit, ask
```
```
To find out what the numbers are, ask
```
6.
```
and a duration's unit. The app does not show it; a tool that reads it can. Not every file carries one, and without it the file may not say the unit anywhere.
```
```
and the unit of a duration or a time. The app does not show it; a tool that reads it can. Not every file carries one, and without it the file itself may not say what the numbers are.
```
7. What was run
```
by a run of the engine on `main`, on two small files written for the check by one program, with durations in each of the four units.
```
```
by two runs of the engine on `main`, on small files written for the check with arrow-rs, the Parquet library for the Rust language: durations in each of the four units, and then (run 4 of the runs on dates and times) the other three kinds. The database library inside the app, tried as a second writer, wrote no such file: it marked every date, time of day and timestamp it was given in Parquet's own way.
```
8.
```
Files from other programs, and durations stored in another way than as whole numbers, were not tried.
```
```
A file from another program was not tried, and neither were durations stored in another way than as whole numbers, except Parquet's own interval type, which the app does not show.
```
9. Comment
```
ruled in ADV-2026-12-24-15 on
```
```
ruled in ADV-2026-12-24-15 and changed as ADV-2026-12-24-19 item 2 orders, on
```
10. Comment
```
and file B without it.
```
```
and file B without it. The other three kinds: run 4 of state/consults/2026-12-24-dates-and-times-runs-1-to-5-and-empty-shapes-in-a-real-file-tester-report.md, main at 714fcac7bea1bac86d4b4c5044a6262ca11953dd: a timestamp in seconds, with a zone and without, and a 64-bit date opened as Int64, a time of day in seconds as Int32, each projectable and delivered as stored, with the kind only in ARROW:schema; on each, IS NOT NULL was admitted and a comparison was not run. The second writer is run 1 of that report.
```
11. Comment
```
which gives Int64; read_kv_metadata in the same file fetches every footer key, and no product code reads ARROW:schema; admit_attribute_type in engine/src/attributes.rs admits Int64;
```
```
which gives Int64, or Int32 for a time of day in seconds; read_kv_metadata in the same file fetches every footer key, and no product code reads ARROW:schema; admit_attribute_type in engine/src/attributes.rs admits both;
```
12. Comment
```
binds the column as BIGINT.
```
```
binds the column as BIGINT or INTEGER.
```
13. Comment
```
Parquet's own interval type was not run.
```
```
Parquet's own interval type opens as Interval(MonthDayNano) and is not projectable (run 1).
```

## Item 111, pairs

1. Title. It is now true when read alone.
```
The values of a column of dates, times of day or timestamps are not shown,
```
```
The values of a column that a file marks in Parquet's own way as dates, times of day or timestamps are not shown,
```
2.
```
A column whose type in the file is a date, a time of day or a timestamp, with or without a time zone, is none of these.
```
```
A column that the file marks in Parquet's own way as a date, a time of day or a timestamp (with or without a time zone, or in the old 96-bit form) is none of these. A file can also hold such values as plain whole numbers without that mark; those are shown, as numbers (item 110).
```
3. B1, as the reviewer has it
```
is written in the same way, in one time zone, from the largest part to the smallest and with leading zeros, as in `2026-12-24` or `09:05:00`.
```
```
is written in the same way, in numbers, in one time zone, from the largest part to the smallest and with leading zeros, as in `2026-12-24` or `09:05:00`. Even then they can come out wrong for years before 1, and for local times in the stretch that repeats when the clocks are set back.
```
4. What was run
```
by a run of the engine on `main`, on two small files written for the check by one program, with a date, a time of day, a timestamp without a time zone and one with.
```
```
by two runs of the engine on `main`, on small files written for the check, with a date, a time of day, a timestamp without a time zone and one with, and in the second run the old 96-bit timestamp. The files were written with arrow-rs, the Parquet library for the Rust language, and in the second run also with the database library inside the app.
```
5. Run 5
```
in the same run; a date rewritten as text was not part of it, and neither was a filter with a date literal or a function, whose refusal is read from the code. Files from other programs were not tried.
```
```
in the first run. In the second, a filter with a date literal and one with a function were run on a date column, and both were refused as said above. A date rewritten as text was not tried, and neither were files from other programs.
```
6. Comment: the same Old and New as pair 9 of item 110.
7. Comment
```
and dec, lst and fsb.
```
```
and dec, lst and fsb. The second run: state/consults/2026-12-24-dates-and-times-runs-1-to-5-and-empty-shapes-in-a-real-file-tester-report.md, main at 714fcac7bea1bac86d4b4c5044a6262ca11953dd: run 1 (two writers), run 4 (the 96-bit timestamp has a storage type of its own and no other mark, opens as Timestamp(µs) and is refused) and run 5 (the filter forms).
```
8. Comment, D1
```
and not of the column, which was not run for a date;
```
```
and not of the column (run 5, on a date column);
```
9. Comment, the grounds of B1
```
and a COLLATE in a filter is not admitted.
```
```
and a COLLATE in a filter is not admitted. By the same rule, not run: 2026-10-25 02:30:00+02 is earlier than 2026-10-25 02:15:00+01 and sorts after it, and -0100-01-01 sorts after -0044-03-15.
```
10. Comment
```
and a column of Parquet's interval type.
```
```
and a column of Parquet's interval type, which is refused too (run 1).
```
11. Comment, D2
```
(a timestamp in seconds is a case to try); such a column is shown as that number, as the item's last sentence says.
```
```
(run 4: a timestamp in seconds, a 64-bit date and a time of day in seconds, from arrow-rs); such a column is shown as that number (item 110).
```

## Every other sentence, for a file with bare whole numbers

**Item 110**
- *Holds unchanged:* a program can write a duration; Feature tab and Table show the number alone; the numbers are the file's; a filter compares the same whole numbers; the app does not show the schema; what the window shows is read from the code.
- *No longer holds:* the type after @ (pair 3; a time in seconds is `Int32`); what was not tried (pair 8; the interval was).
- *True but too narrow, widened:* pairs 1, 2, 4, 5, 6, 7.

**Item 111**
- *Holds unchanged, since each speaks of the marked column:* what the app shows and filters; the Feature tab's line (the human's words); the Table; Colour by; the names after @; the refusal of plain text or a number; the refusal of a literal or function, now run; nothing of a refused filter is applied; the features; `id`; decimals, lists and binary data.
- *Holds unchanged, the rest:* writing the file again; what the app then shows; what is lost; the whole number without unit or first day; a file may already hold its dates in this way; what the window shows is read from the code.
- *No longer holds:* the title read alone (pair 1); text order (pair 3); the line on the literal and the function (pair 5).
- *Made exact:* pairs 2 and 4.

**Comments no longer true:** 110 pair 13; 111 pairs 8 and 11.

**For the piece:** both comments now name the tester's report. It must be on the branch, so main comes in first, or the cite check fails.

## Item 110, whole
```
110. **A column of durations, dates or times that a file stores as plain whole numbers is shown as those numbers, and the app does not say what they count.**
    A program can write a duration, such as a travel time, as a whole number. A 90000 can then stand for seconds, milliseconds, microseconds or nanoseconds. Other kinds can be written in this way too: a timestamp in seconds as the seconds since the start of 1970 (in UTC, if it has a time zone), a 64-bit date as the milliseconds since then, and a time of day in seconds as the seconds since midnight. In the check, 15 March 2024 at 12:34:56 came as 1710506096, the date alone as 1710460800000, and the time alone as 45296. Where the Feature tab and the Table show such a column (item 58), they show the number alone. The field names offered after @ in /filter give the column's type as that of a plain whole number, for example `Int64`. The numbers are exactly those in the file. Unless the column's name tells, a reader can take milliseconds for seconds, or a date for a quantity, and nothing in the app warns of that. A filter on the column compares the same whole numbers, so a limit has to be written in the file's own unit: one hour is 3600 in seconds and 3600000 in milliseconds.
    To find out what the numbers are, ask whoever made the file. The program that wrote it may also have stored an Arrow schema in the file's footer, which gives each column's type and the unit of a duration or a time. The app does not show it; a tool that reads it can. Not every file carries one, and without it the file itself may not say what the numbers are.
    *Confirmed 2026-12-24 by two runs of the engine on `main`, on small files written for the check with arrow-rs, the Parquet library for the Rust language: durations in each of the four units, and then (run 4 of the runs on dates and times) the other three kinds. The database library inside the app, tried as a second writer, wrote no such file: it marked every date, time of day and timestamp it was given in Parquet's own way. What the Feature tab, the Table and /filter show is read from the code; the app was not run on such a file. A file from another program was not tried, and neither were durations stored in another way than as whole numbers, except Parquet's own interval type, which the app does not show.*
    <!-- [the comment as it stands, with pairs 9 to 13 in] -->
```

## Item 111, whole
```
111. **The values of a column that a file marks in Parquet's own way as dates, times of day or timestamps are not shown, and a filter that names such a column is refused.**
    The app shows and filters columns of text, whole numbers, floating-point numbers and true-or-false values. A column that the file marks in Parquet's own way as a date, a time of day or a timestamp (with or without a time zone, or in the old 96-bit form) is none of these. A file can also hold such values as plain whole numbers without that mark; those are shown, as numbers (item 110). For an inspected feature, the Feature tab names the column in the line that begins *"Fields not shown in this view:"*, and gives neither its type nor the reason. The Table leaves the column out and does not say so. Colour by does not offer it, so a bundle exported from the app does not carry it (item 59). The field names offered after @ in /filter do include it, with its type, for example `Date32`, `Time64(µs)` or `Timestamp(µs)`, but a filter that names it is refused. A filter that compares the column with plain text or a plain number, as in `d > '2024-01-01'`, is refused with the column's name and type. One that uses a date literal or a function, as in `d > DATE '2024-01-01'` or `year(d) = 2024`, is refused for that form, and the message does not name the column. Nothing of a refused filter is applied, also where its other conditions could be, and the filter applied before it stays.
    The features are not touched: the file opens, and no feature is left out or drawn differently because of such a column. A column named `id` is an exception: the app takes a feature's identity from it, so a file whose `id` is of such a type is refused, and item 3 says what the app then offers. Columns of decimal numbers (item 104), of lists or structures, and of binary data other than the geometry are treated in the same way.
    What you can do today is have the file written again, as GeoParquet, with the date or time as text or as a whole number and with everything else kept, its `covering.bbox` included (item 9), and open the new file. The app then shows and filters that text or that number. What is lost is that it is a date. A whole number says neither its unit nor the day it counts from (item 110). A filter on text compares text, character by character, so earlier and later can come out wrong unless every value is written in the same way, in numbers, in one time zone, from the largest part to the smallest and with leading zeros, as in `2026-12-24` or `09:05:00`. Even then they can come out wrong for years before 1, and for local times in the stretch that repeats when the clocks are set back. A file may already hold its dates or times in this way; the app then does not say what they are.
    *Confirmed 2026-12-24 by two runs of the engine on `main`, on small files written for the check, with a date, a time of day, a timestamp without a time zone and one with, and in the second run the old 96-bit timestamp. The files were written with arrow-rs, the Parquet library for the Rust language, and in the second run also with the database library inside the app. What the app's window shows is read from the code; the app was not run on these files. A column of plain whole numbers was read and filtered by the engine in the first run. In the second, a filter with a date literal and one with a function were run on a date column, and both were refused as said above. A date rewritten as text was not tried, and neither were files from other programs.*
    <!-- [the comment as it stands, with pairs 6 to 11 in] -->
```
The bracketed comment lines are mine, not text to commit. Printed whole, the comments would break the length limit; their changes are all in the pairs.

# PART 2. THE SUBSTANCE OF THE NOTE

**1. Dates are shown**
- *Seen:* the Feature tab and the Table show `2024-03-15`. Today the Feature tab only names the column as not shown.
- *Lost:* nothing. All 14 stored values came back as the same number (run 3a), and both writers gave the same type (run 1).
- *Not shown as a date:* a stored extreme, or a day outside the years 1 to 9999. A plain sentence stands there (the advisor's words).
- *Still refused:* a filter until question 2; Colour by; exports.
- *The sentence:* "Supported types: UTF-8 text, Boolean, 8/16/32/64-bit integers, Float32, Float64, a dictionary over one of those types, or dates."
- *Why dates stand last:* before the dictionary clause, the sentence would also promise a dictionary of dates, which stays refused.
- **Recommendation: yes.** Dates are the type the human named as next, and nothing is converted.

**2. A filter takes a date in one form**
- *Seen:* `seen >= DATE '2024-01-01'` is taken. Today: "refused: CAST is not on the admitted construct list — the no-subquery, no-function-call rules are a docs/09 security boundary, not taste".
- *The form:* `DATE '` + four digits, hyphen, two, hyphen, two + `'`, years 0001 to 9999, a day that exists.
- *Comes with it:* `CAST('2024-01-01' AS DATE)` and `'2024-01-01'::DATE`. The parse tree is the same for all three (run 5), so the document says so. `TRY_CAST` has its own mark in the tree and is refused.
- *The seven other ways* are refused by our own check of the literal's text, before the library reads it: `2024-1-1`, `2024/01/01`, a date with a time, `infinity`, `-infinity`, `epoch`, spaces round it.
- *Infinity and epoch:* the first is no day; the second is a word for one. Neither has the digits.
- *Digits alone are not enough:* the library reads `0000-01-01` as a year before 1, hence the range. It refuses `2024-02-30` itself; our check should do so first, in our words.
- *Still refused:* plain text beside a date, with a sentence showing the right form; every other cast; every function.
- *The change to name:* one construct joins the list, a cast of a text constant in this form to DATE. docs/09 names the boundary; the list itself is in SKP-V0 §7.4. Both say it, with a note on ADR-021.
- *Evidence:* 0 of 136 comparisons wrong over extremes (run 3b, small files, the library asked directly; skipping of row groups not observed).
- **Recommendation: yes.** Without it a user sees dates and cannot ask for a span. No function, table or file becomes reachable.

**3. How a timestamp and a time of day are shown**
- *Seen, no zone in the file:* `2024-03-15 12:34:56.123456`, no zone word. *An instant:* `2024-03-15 12:34:56.123456 UTC`. *A time of day:* `12:34:56.123456`.
- *Kept:* the type, unchanged from the engine to the window; all nine digits of a nanosecond timestamp without a zone (run 2).
- *Lost:* the zone's name. "UTC" does not say the file named Europe/Paris.
- *Refused by name, because the library drops the last three digits:* a zoned timestamp in nanoseconds, a time of day in nanoseconds (run 2), the old 96-bit timestamp (run 4).
- *The price:* the whole column is refused, also where those digits are all zero, because the footer gives the unit and not the values.
- *Does the footer tell the open?* For the first two yes: it names nanoseconds. The run read that with the Parquet library, not with the open's own statement, so that is still to run. The 96-bit one has only its storage type, which that statement does not ask for: one more column in the same statement.
- *A stored extreme:* the batch holds the plain number; "infinity" is only the library's text (run 3a). The app tests the number and shows a plain sentence, never a date.
- *Milliseconds too large for microseconds:* one such value makes the whole column unreadable: "Conversion Error: Could not convert Timestamp(MS) to Timestamp(US)" (run 3a). The app reads features and columns in one statement, so the features would probably fail with it. Not run.
- *Condition for the step that shows timestamps:* such a value may cost the column, named, and never the map.
- **Recommendation: yes to all of it, after dates.** The other way, showing cut digits with a remark, is a conversion on every value.

**The clause.** Some files hold these kinds as plain whole numbers (a timestamp in seconds, a 64-bit date, a time of day in seconds), and the app shows them today as numbers. Nothing above changes that; the piece on the duration's unit says kind and unit beside the number.

## Part 3 of the paper after the runs

**Confirmed (6)**
1. A date crosses as the same number.
2. Microseconds, and nanoseconds without a zone, cross unchanged.
3. An instant arrives as `Timestamp(µs, "UTC")`.
4. Zoned nanoseconds lose three digits.
5. A time of day in milliseconds or microseconds arrives exact, as `Time64(µs)`.
6. A time of day in nanoseconds loses three digits.

**Changed (3)**
1. *Milliseconds to microseconds is exact* only within range. One value too large refuses the column, and the largest number and the smallest but one arrive unscaled.
2. *Extremes read as infinity* only in the library's text. The app gets a plain number and must test it itself. Dates have such extremes too.
3. *The footer catches lost digits* for two kinds, not for the 96-bit timestamp. That one is a fifth silent loss beside the paper's four. It rounds down before 1970, where the zoned one cuts toward zero.

**Open (3)**
1. The zone's name: not tested in these runs; the earlier run of the same day showed it gone.
2. The text itself: days before 1970, years outside 1 to 9999, 24:00:00. This is run 6, the shell's half.
3. Old calendars before 1582: not run.

**Outside the paper's table:** the three bare kinds. It lists only columns with a mark. The paper had them as a lead for run 4, and run 4 confirmed them for arrow-rs.

**Departures**
- The whole items are printed without their comments, for length.
- I read the tester's log in part and the paper whole.
- One read of my own differs from the tester's report: it says the nanosecond declaration is there at the open's read; its probe never calls `parquet_schema`, which the open uses.

REPORT PATH: state/consults/2026-12-24-dates-and-times-after-the-runs-the-changed-words-of-two-items-and-the-notes-substance-architect.md

No call was refused.

---

*Filed whole by the custodian as it arrived, (21854 bytes, sha256 f9b1b3c2e4ebba8c05a1ae97c34ee442ea7ec1ecd09565593ce3e2deebcd710a). Part 1 answers ADV-2026-12-24-19 item 2 and goes to the reviewer, who signs each changed clause; part 2 answers ADV-2026-12-24-16 item 4 and is for the advisor, who writes the one draft for the human.*
