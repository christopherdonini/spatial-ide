# The advisor's draft ADV-2026-12-24-25, for the human's approval, not the human's words and not in force: dates are shown and filtered, timestamps and times of day come after

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders. It is not in force: it holds only when the human types its approval in the custodian's session, and no form of the steps it names is committed before that (ADV-2026-12-24-16 item 4). One word of the file as received, the human's first name on its line 1, is masked here to `<user>`, the only change (the file as received: 3684 bytes, sha256 e46927dc04235f41e78795a486ad1d848404d70fc66ef038731150d103664f4d).*

Draft for `<user>`'s approval.

To the custodian, 2026-12-24. On columns of dates, times of day and timestamps. The advisor drafted this; it is mine once I approve it.

What was found, as the advisor read it in the tester's report on runs 1 to 5 and in the architect's two papers, all filed on main: the app neither shows nor filters a column of dates, times of day or timestamps. ADR-023 refused them for v0 and named dates as the next type to take up. In runs of the engine on main, on small files from two writers, every date came through as the same stored number, 14 of 14; and over the earliest and latest values a filter on a date column and on a timestamp column gave no wrong row in 136 comparisons, with the database library asked directly.

1. Date columns are shown. The Feature tab and the Table show a date as year, month and day, as in `2024-03-15`. Nothing is converted. A date stays out of Colour by and out of every export. ADR-023 gains a dated note that says so, in the advisor's words.

2. My sentence that lists the supported types gains dates and nothing else. It reads: "refused: “{column}” has type {arrow_type}, which is not supported for live attribute display. Supported types: UTF-8 text, Boolean, 8/16/32/64-bit integers, Float32, Float64, a dictionary over one of those types, or dates."

3. A filter may compare a date column with a date written in one form: `DATE '2024-01-01'`, with four digits, two and two, a year from 0001 to 9999 and a day that exists. The same date written as `CAST('2024-01-01' AS DATE)` or as `'2024-01-01'::DATE` is taken too, because the database library reads all three as one thing. This changes the filter's allowlist, which docs/09 covers: one construct joins it, a cast of a text constant in this form to a date. Every other cast, every function, and plain text beside a date stay refused. docs/09 and section 7.4 of SKP-V0 say so, in words the advisor rules from the gates. If a gate finds that anything more than this one construct becomes reachable, the piece comes back to me.

4. Timestamps and times of day come after dates, each step as its own piece, and are shown so:
   - a timestamp with no time zone in the file as `2024-03-15 12:34:56.123456`, with no zone word;
   - a timestamp with a time zone in the file as the same with `UTC` after it. The zone the file names, such as Europe/Paris, is not shown;
   - a time of day as `12:34:56.123456`;
   - a column whose last digits the app cannot carry is refused whole, by name: a timestamp with a time zone in nanoseconds, a time of day in nanoseconds, and the old 96-bit timestamp;
   - a stored value that stands for no real day or time is never shown as a date; a plain sentence stands in its place.

5. Item 46 of `KNOWN-LIMITATIONS.md`, which is my wording, is untrue in its last sentence in one case: a filter that uses a function, or today a date written as in item 3, is refused for that form before its columns are looked at, and the message does not name the column. The run showed it. The sentence "A column the filter cannot use is refused by name when the condition is applied." becomes: "A column the filter cannot use is refused by name when the condition is applied, unless the condition is refused first for its form, for example because it uses a function; that message does not name the column." No other word of the item changes.

6. Some files hold a timestamp, a date or a time of day as a plain whole number. The app shows those as numbers today, and nothing here changes that. The advisor's piece on the unit of a duration will say beside the number what the file says it is.

7. This is for main. `release/v0.2` is not touched by it.
