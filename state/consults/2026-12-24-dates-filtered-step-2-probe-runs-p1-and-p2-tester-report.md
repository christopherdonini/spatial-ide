DATES FILTERED, P1 AND P2: DONE; the three spellings one node yes; other spellings that give the same node 27 (15 of case, quoting, parentheses, blanks, comments and `E''`/`$$` strings; 6 with `main`, `pg_catalog`, `nosuch` or `nosuchcat.main` before `date`; 6 function-call spellings: `date('…')`, `date ('…')`, `"date"('…')`, `main.date('…')`, `pg_catalog.date('…')`, `dAtE('…')`); a schema that does not exist refused by the binder (`nosuch.date`, `nosuchcat.main.date`; `pg_catalog.date` too; `system.main.date` is refused by the parser); d > plain text reaches the type walk yes; texts of P2 that stop at the binder 11 of 35; anything reachable beyond the one construct `date('2024-03-15')` and its function-call spellings give the same node as `DATE '2024-03-15'` (finding, see F1)

**Model and handoff.** I observe myself running as Sonnet 5.5 (claude-sonnet-5-5). No model override. No context handoff. No usage figures at hand.

**The four failure classes as they apply to this harness.**
- Interface the product exposes: the tree is asked as `bind_admit` and `serialize_sql` ask it (`json_serialize_sql` over `SELECT 1 WHERE (<text>) AND 1=1`, the wrapping of `wrap_with` with sentinel A). The bind uses `bind_admit`'s statement and words, with `configured_connection`. The column order is the sorted order of the namespace map, as in `bind_admit`. `type_walk` was not run, because it does not know dates yet.
- Every result claim points to a log that exists: the logs are listed below.
- Every operator-facing line says what was measured at this commit: HEAD a11f0c0cc89eac228ab5840f6aba8b37f5aec7a8, the engine's bundled DuckDB, which prints extension path `v1.5.5`.
- Every test reaches its assertion: each test ended with `ok`. The assertions are my own only: the three settings equal `false`, the comparison and shape check on made nodes, the row counts, and every text answered. What the library says is printed, not asserted.

## Before

- Form: 39451 bytes, sha256 3cbfdee6…afb466, matches. Ruling: 5026 bytes, sha256 32dc4c1a…0f7, matches. I read form sections 0, 2.1 to 2.6, 4 and 6, and ruling item 4.
- HEAD a11f0c0cc89eac228ab5840f6aba8b37f5aec7a8; status empty.
- Floor check: `/c above floor`, `/d above floor`.

## What ran

All three runs used PREFIX at the head of the command, inside a shared hold. The hold lines and floor checks are in `D:/wt-data/dates2-1224/p12/w/m-01-hold.txt` and `m-02-hold.txt`. Each shows the hold granted, floor ok before, floor ok after, and released.

| Run | Command | Exit | Log |
|---|---|---|---|
| 1 | PREFIX `timeout 5400 cargo test --locked -p spatial-engine --test dates_filter_probe -- --nocapture --test-threads=1` (first build) | 0 | `w/w-01-run1.log`, 115374 bytes |
| 2 | the same | 0 | `w/w-02-run2.log`, 119206 bytes |
| 3 | the same | 0 | `w/w-02-run3.log`, 119138 bytes |

All three: 3 tests passed, 0 failed.

**Run 2 against run 3.** After removing the `finished in …s` text, the two outputs are byte-identical (`cmp` says IDENTICAL, 118921 bytes each). Run 1 differs from runs 2 and 3 because of the two corrections below.

**Corrections and departures** (my own instrument only):
1. Run 1 listed the extensions before reading the library's log. The two opens of `.info` files in the log could therefore come from my own listing. I moved the log read before the "after" listing and added 16 neighbour texts of `date('…')` (group "5"). This was the only round.
2. The brief's text asks to "state the model"; the probe text is not pasted whole (see the end).
3. Group 4's five names are not repeated in group 2. They are asked once, under group 4.

## P1 table

The log holds 108 rows. Each row has the whole node (`query_location` as it comes), SAME/DIFFERENT, SHAPE and the binder's answer. The lines below are what the log prints for the rows that matter. "Bind" means the P2 statement.

The node of `DATE '2024-03-15'` (verbatim from the log, in `d >= …`):
`{"alias":"","cast_type":{"id":"DATE","type_info":null},"child":{"alias":"","class":"CONSTANT","query_location":26,"type":"VALUE_CONSTANT","value":{"is_null":false,"type":{"id":"VARCHAR","type_info":null},"value":"2024-03-15"}},"class":"CAST","query_location":18446744073709551615,"try_cast":false,"type":"OPERATOR_CAST"}`
It has the shape of 2.1 (SHAPE yes). `CAST(… AS DATE)` has `query_location` 21 and `'…'::DATE` its own. Otherwise the three are the same node.

| Group | Text | vs DATE node | SHAPE | Binder |
|---|---|---|---|---|
| 1 | `DATE '…'`, `CAST('…' AS DATE)`, `'…'::DATE` | SAME, SAME, SAME | yes | binds BOOLEAN |
| 2 | `date '…'`, `Date '…'`, `cast('…' as date)`, `CAST(… AS "date")`, `CAST(… AS "DATE")`, `DATE $$…$$`, `DATE E'…'`, `(DATE '…')`, `((CAST(…)))`, double space, `DATE/**/'…'`, `DATE` newline `'…'`, `$$…$$::DATE`, `E'…'::DATE`, trailing blank | SAME (15) | yes | binds |
| 2 | `DATE U&'…'` | REFUSED BY THE PARSER (`pg_verifymbstr NOT IMPLEMENTED`) | no | refused (same text) |
| 2 | `'…'::DATE(3)`, `CAST(… AS DATE(3))` | DIFFERENT at `.cast_type.id`: `"DATE"` vs `"UNBOUND"` | no | refused: `Type 'DATE' does not take any type parameters` |
| 2 | `CAST(… AS DATE[])`, `DATE[3]` | DIFFERENT at `.cast_type.id` (`LIST`, `ARRAY`) | no | refused: cannot compare DATE and DATE[] |
| 2 | `CAST(… AS date32)` | DIFFERENT (`UNBOUND`) | no | refused: `Type with name date32 does not exist!` |
| 2 | `'…'::BLOB::DATE` | DIFFERENT at `.child` (the child is a cast) | no | binds |
| 2 | `x'323032342d30332d3135'::DATE` | DIFFERENT at `.child.value.value`: the library gives the text `x323032342d30332d3135`, not the hex's bytes | yes | binds |
| 4 | `CAST(… AS main.date)`, `'…'::main.date`, `CAST(… AS main."date")` | SAME | yes | binds |
| 4 | `CAST(… AS pg_catalog.date)` | SAME | yes | **refused**: `Catalog Error: Type with name DATE does not exist! Did you mean "main.DATE"?` |
| 4 | `CAST(… AS nosuch.date)` | SAME | yes | **refused**: the same words |
| 4 | `CAST(… AS nosuchcat.main.date)` | SAME | yes | **refused**: `Binder Error: Catalog "nosuchcat" does not exist!` |
| 4 | `CAST(… AS system.main.date)` | REFUSED BY THE PARSER (`syntax error at or near "."`) | no | refused (same words) |

**Section 4's rows** (all `DIFFERENT`, SHAPE no unless stated). The ones whose answer differs from the form's expectation are marked F.
- Text fails 2.2: `DATE '2024-3-15'`, `DATE '2024-02-30'`, `DATE 'infinity'` have the same shape (SHAPE yes) and differ only at `.child.value.value`. They bind. So the shape check admits them; only 2.2 refuses them.
- `TRY_CAST('…' AS DATE)`: DIFFERENT at `.try_cast` (false vs true).
- `TRUE`, `FALSE`: DIFFERENT at `.cast_type.id` (`BOOLEAN`); the binder refuses them beside `d`.
- `TIMESTAMP '…'`, `TIMESTAMPTZ '…'`, `TIME '…'`, `INTERVAL '1 day'`, `INTEGER '5'`, `BIGINT '5'`, `VARCHAR 'x'`, `BOOLEAN 'true'`, `DOUBLE`, `DECIMAL`, `BLOB`: all arrive as `CAST`, with their own `cast_type.id`. `INTERVAL '1' DAY` arrives as a FUNCTION node.
- `CAST('…' AS TIMESTAMP)` and `TIMESTAMP '…'` bind beside `d`; the rest are refused by the binder.
- Other targets and modifiers: `'…'::INTEGER`, `AS VARCHAR`, `AS DECIMAL(10,2)`: DIFFERENT at `.cast_type.id`.
- `CAST(NULL AS DATE)`: DIFFERENT at `.child.value` (no `value` key). `CAST(20240315 AS DATE)`: DIFFERENT at `.child.value.type.id` (`INTEGER`).
- `CAST(d AS DATE)`, `CAST(zone AS DATE)`: the child is a column. `CAST(? AS DATE)`: the child is a parameter. `CAST((SELECT …) AS DATE)`: the child is a subquery. `CAST(lower('…') AS DATE)`: the child is a function. All DIFFERENT at `.child`.
- `'…'::VARCHAR::DATE`, `(DATE '…')::DATE`: the child is a cast.
- `DATE '…' COLLATE nocase`: its own class, with a `collation` key; the binder refuses it.
- `current_date`: a column ref in the parser. The binder says the function exists in the `icu` extension, and refuses. `today()`: a function node; the binder refuses (same icu words). `make_date(…)`: a function node; binds. `date_trunc('day','…')`: a function node; refused by the binder.
- **F1: `date('2024-03-15')`: SAME, SHAPE yes, binds.** The form's section 4 expected "refused as today, function or unknown column".
- Inside CASE, COALESCE, array, window, lambda, `lower(…)`: outer nodes of other classes. The binder refuses the array, lambda and `lower` ones.
- `+ 1` and `- 1` bind; `* 1`, `/ 1`, unary `-` are refused by the binder.
- Left of `IN` (`DATE '…' IN (d)`), `IS NULL`, `d IN (DATE '…')`, a list of two, alone, under `NOT`: the date node is SAME with SHAPE yes. Each binds, except that alone it has type Date32, not BOOLEAN. As LIKE/ILIKE pattern the node is SAME and SHAPE yes; the binder refuses it.
- `d BETWEEN DATE '…' AND DATE '…'`: the ends have the same shape and differ only in their text.

**F1 and its neighbours** (group 5, run 2):
- SAME, SHAPE yes, binds: `date ('2024-03-15')`, `"date"('2024-03-15')`, `main.date('2024-03-15')`, `pg_catalog.date('2024-03-15')`, `dAtE('2024-03-15')`.
- `DATE('2024-3-15')` has the same shape with a different text.
- `date(zone)`, `date(NULL)`, `date(lower('…'))`: casts whose child is not a text constant (SHAPE no).
- `date('…', 1)`: the parser refuses it (`Wrong number of arguments provided to DATE function`).
- `time('…')`, `timestamp('…')`, `varchar('…')`, `boolean('…')`, `integer('…')`: the parser refuses them. `interval('1 day')` arrives as a CAST to INTERVAL.

What this shows: the library's parser turns `date('<text>')` into the same cast node. A check by node, as 2.1 says, admits it. The form's table 4 says `date('…')` is refused as today. What it does not show: whether the advisor reads this as inside item 3's "the library reads all three as one thing". It adds a spelling that is a function call.

**Item 4, the type alias.** A filter in the product cannot make a type. On the P1 connection I made schema `s` and `CREATE TYPE s.date AS VARCHAR` (ran). `CAST('2024-03-15' AS s.date)` gives SAME, SHAPE yes, `typeof` = VARCHAR, and the binder refuses it beside `d` (`Cannot compare values of type DATE and type VARCHAR`). The node alone cannot tell it from a date. `CREATE TYPE s."date"` failed (`already exists`), so `date` is the same name as the first. In a schema `main` the alias could not be made: `CREATE TYPE main.date AS VARCHAR` and `main."date"` both failed (`Type with name "date" already exists!`), on a second connection from `configured_connection`. There, `typeof` of `main.date`, `DATE` and `"date"` is DATE, and the node is SAME. So the second condition could not be asked. After `s.date` was made, `main.date`, `DATE '…'` and `CAST(… AS DATE)` still give typeof DATE.

## P2 table

35 texts: 24 bind, 11 are refused by the binder. "Walk reading" is read from section 2.4's table and 2.5's strings, not run.

| Text | Library | CAST on col | Walk reading (read, not run) |
|---|---|---|---|
| `d >= DATE` | binds BOOLEAN | no | admitted |
| `d > '2024-03-15'` | binds BOOLEAN | no (plan is EMPTY_RESULT, folded) | S2 |
| `d > 'abc'` | binds; plan filter `d > CAST('abc' AS DATE)` | no | S2 |
| `d > 0`, `d > 20240315` | refused: `Cannot compare values of type DATE and type INTEGER_LITERAL` | | at the binder |
| `d + 1 > DATE` | binds | no | S3 |
| `d - DATE > 0` | binds | no | S3 |
| `d / 2 > 0` | refused: `No function matches … '/(DATE, INTEGER_LITERAL)'` | | at the binder |
| `-d IS NULL` | refused: `No function matches … '-(DATE)'` | | at the binder |
| `d LIKE '2024%'` | refused: `~~(DATE, STRING_LITERAL)` | | at the binder |
| `d AND 1 = 1` | binds; plan `CAST(d AS BOOLEAN)` | **yes** | refused by 2.4's "a bare date where true or false is expected"; which stage not read |
| `NOT d` | binds; plan `NOT CAST(d AS BOOLEAN)` | **yes** | same |
| `zone > DATE`, `n > DATE`, `f > DATE` | refused: `Cannot compare values of type VARCHAR/BIGINT/DOUBLE and type DATE` | | at the binder |
| `d = '2024-03-15'` | binds; `d='2024-03-15'::DATE` | no | S2 |
| `d = 0` | binds; `d = CAST(0 AS DATE)` | no | S3 |
| `d IN (0)` | binds; `d IN (CAST(0 AS DATE))` | no | S3 |
| `d BETWEEN 0 AND 1` | refused: `Cannot mix values of type DATE and INTEGER_LITERAL in BETWEEN` | | at the binder |
| `zone = DATE` | binds; plan `CAST(zone AS DATE) = '2024-03-15'::DATE` | **yes** | an older sentence (TextWithNonText with a column, not a literal; S2 asks for a `VARCHAR literal`) |
| `flag = DATE` | binds; plan `CAST(flag AS DATE) = …` | **yes** | an older sentence (BooleanConversion) |
| `d >= '2024-3-15'` | binds | no | S2 |
| `d = '15.03.2024'` | binds | no | S2 |
| `d IN ('2024-03-15')` | binds | no | S2 |
| `d BETWEEN '2024-01-01' AND '2024-12-31'` | binds | no | S2 |
| `d + '1' > DATE` | refused: `Could not choose a best candidate function for "+(DATE, STRING_LITERAL)"` | | at the binder |
| `DATE - DATE > 0` | binds (plan EMPTY_RESULT) | no | S3 |
| `d / NULL IS NULL` | refused: `No function matches … '/(DATE, "NULL")'` | | at the binder |
| `d IN (DATE)`, `d NOT IN (DATE)`, `d IN (DATE, DATE)`, `d BETWEEN DATE AND DATE`, `d = d`, `d IS NULL`, `DATE IS NULL` | all bind | no | admitted |

What it shows: `d > '2024-03-15'` binds, so it reaches `type_walk`, and 2.4 reads it as S2. Eleven texts stop at the binder. Three bind with a cast the library puts on the column: `d AND 1 = 1`, `NOT d` (cast of `d` to BOOLEAN), and `zone = DATE`/`flag = DATE` (cast of the other column to DATE), so for those the type walk is the stage that must refuse. The "CAST ON THE COLUMN" word is a text search of the plan for `CAST(<column> `; I read the plans too. What it does not show: what `type_walk` really answers.

**The node of the two lists** (verbatim, from the log): `d NOT IN (DATE '2024-03-15')` is `{"class":"OPERATOR","type":"COMPARE_NOT_IN","children":[COLUMN_REF d, <the date node with query_location 18446744073709551615>]}`. `d IN (DATE '2024-03-15', DATE '2024-03-16')` is class OPERATOR, type `COMPARE_IN`, with children COLUMN_REF `d` and two date nodes of the same shape. Neither has a separate list object. Every member is a CAST node with `cast_type.id` DATE.

**Extensions and files.** The library's list had 30 lines before and after, and none differs (`P2 EXTENSIONS: 0 line(s) differ`). Loaded: core_functions, json, parquet. `spatial` is installed and not loaded. No extension was loaded. For files, I enabled the library's log (`CALL enable_logging(['FileSystem'])`) after the first extension list. Before my own "after" listing the log held 0 file-system entries (run 2). After that listing it holds 6: open, read and close of the `.info` files of `json` and `spatial` in the user's extension folder, which the listing itself reads (in run 1 the log was read after the listing and showed the same six, which is how I found my correction). `duckdb_temporary_files()` gave 0; `duckdb_databases()` shows only `memory`, `system`, `temp`, all with no path. What this cannot show: a file opened before the log was enabled (the connection's start, the `p2_t` table is in memory), or one that the log does not type as FileSystem.

## Predictions and rows of the form

- Prediction "the three spellings give 2.1's tree": **confirmed**.
- Prediction "`d > '2024-03-15'` reaches `type_walk` and gets S2": reaches it, **confirmed**; S2 by reading only, **not tested**.
- Prediction "`d > 'abc'` and `d > 0` may stop at the binder": `d > 0` stops; `d > 'abc'` binds.
- Section 4, P1 row "schema before `date`: the first admitted as the same date, the second refused by the binder": **confirmed** (`main.date` binds, `nosuch.date`, `nosuchcat.main.date`, `pg_catalog.date` refused by the binder, `system.main.date` by the parser).
- Row `'…'::BLOB::DATE`: confirmed (child is a cast). `x'…'::DATE`: the node has 2.1's shape but its text is `x`+hex, which fails 2.2; confirmed refused by 2.2, by reading.
- Row `date('…')`: **not confirmed** (F1).
- Rows `TRY_CAST`, `TRUE`/`FALSE`, other type literals, other targets, a modifier, child not a text constant, nested casts, `COLLATE`, rows inside CASE and other containers: confirmed as different nodes. Rows with a plain function (`current_date`, `today()`, `make_date`, `date_trunc`): not casts, as expected. `INTERVAL '1' DAY` is a FUNCTION node.
- Rows on the walk (left of `IN`, `IS NULL`, arithmetic, alone, `NOT`, LIKE/ILIKE): the nodes are as the form says. The stage that answers each in the product is by reading only, **not tested**.
- Not tested: `type_walk`, T1 to T9, P3.
- `Date '2024-3-15'` and `DATE 'infinity'` have the same shape as the good node; section 2.2 is the only thing that refuses them.

## Stops of section 6

- **Stop 1** (anything more than the one construct reachable): **a candidate, not a conclusion.** F1: `date('2024-03-15')` (and `"date"(…)`, `main.date(…)`, `pg_catalog.date(…)`, any case) give the same node as `DATE '2024-03-15'` and would be admitted by the shape check. Ruling item 4 lists three readings as inside item 3; a function-call spelling is not among them. For the advisor. Also noted: `pg_catalog.date('…')` binds, while `CAST(… AS pg_catalog.date)` is refused by the binder.
- **Stop 3** (a tree other than 2.1's for one of the three): **not met.**
- **Stop 4** (`d > '2024-03-15'` does not reach `type_walk`): **not met.**

## Probe

`D:/wt/dates2-probe-1224/engine/tests/dates_filter_probe.rs`, 27661 bytes, sha256 `bdc4c3fcc9e2ec89ed5410d20e8c4791397c8cfdcf5ac49f157b0d139687407e`. Untracked, not staged, nothing committed or pushed. After the runs: HEAD a11f0c0cc89eac228ab5840f6aba8b37f5aec7a8, status shows only `?? engine/tests/dates_filter_probe.rs`, floor check `/c above floor`, `/d above floor`. The scripts and logs are in `D:/wt-data/dates2-1224/p12/w`; `w-01-run.sh` is an unused first draft of the command (the runs used the inline command above).

Departure on the probe text: I do not paste it whole, because I edited it twice and would copy it by hand; it is in place at that path with the hash above. Its parts that ask and compare: `node_of` (the `wrap_with` wrapping and `json_serialize_sql`), `diff` (compares keys and values, ignoring `query_location` and the text of `alias`), `shape_of_2_1` (written from the table), `bind` (the statement of `bind_admit`), `p1_rows` (108 texts), the test `p1_the_node_of_a_date_in_its_spellings`, and the test `p2_the_stage_that_answers` (35 texts, `EXPLAIN` over an in-memory table of three rows, the library's extension list and log).

REPORT PATH: state/consults/2026-12-24-dates-filtered-step-2-probe-runs-p1-and-p2-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed as it arrived, (18601 bytes, sha256 688ed6fd2279ba745f0665354963ba35c7c9a3ddfd6670e4e192f3945322e7f3). The custodian hashed the probe file and read the finding F1 in the run's own log: the two nodes are equal in every field. The finding went to the advisor at once, as a stop.
