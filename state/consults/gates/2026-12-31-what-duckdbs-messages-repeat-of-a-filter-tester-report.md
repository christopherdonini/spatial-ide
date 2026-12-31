WHAT DUCKDB'S MESSAGES REPEAT OF A FILTER: of 8 filters, DuckDB's own text repeats the whole filter in 5 and a part in 1, while the engine's text repeats the whole filter in none, the marked word in 2 (filters 1 and 4) and a value of the file in none, at 1f9ce67a5

The text column is `zone` (the order's `name`). Filter 6 is `i64 * i64 > 0 AND zone <> 'ZQXMARK'`. Fixture: `AttributeMode::FilterWitness`, 13 features.

| # | Kind | D (DuckDB's text) repeats | E (engine's text) repeats | E code or type |
|---|---|---|---|---|
| 1 | parse, open quote | whole filter; marked word; column's name (`zone`); a path (tail, in the excerpt) | a part (from the open quote, with the engine's added `) AND 1=1`); marked word | `Filter(Unparsable)` |
| 2 | parse, `AND AND` | whole filter; marked word; column's name; a path (tail) | a part (the word `AND`) | `Filter(Unparsable)` |
| 3 | parse, long | a part (the excerpt is cut; no marked word, no path); column's name `id` | a part (the word `AND`) | `Filter(Unparsable)` |
| 4 | bind, unknown name | whole filter; marked word; a column's name from the file (`bbox`, as candidate); a path (tail) | marked word (the typed column name) | `Filter(UnknownColumn)` |
| 5 | bind, text to number | whole filter; marked word; column's name (`id`); a path (tail) | nothing (the operator `=` and the types) | `Filter(TypeNotAdmitted)` |
| 6 | run time, overflow | a value of the file (both operands) | nothing | `Query`, the fixed out-of-range detail |
| 7 | run time, cast | whole filter; marked word; column's name (`zone`); a value of the file (`civic`); a path (tail) | a part (the word `CAST`) | `Filter(ConstructNotAdmitted)` |
| 8 | run time, cut file | a path (whole, and the test's own `SELECT` line, cut before the `WHERE`) | a path (whole) | `SourceChanged` |

The path in D's excerpts is there because the test's own `SELECT` names the file.

```
1 D| Parser Error: unterminated quoted string at or near "'ZQXMARK"
1 D| 
1 D| LINE 1: ...-1231/tmp/zz-filter-messages/witness.parquet') WHERE zone = 'ZQXMARK
1 D|                                                                        ^
1 E| refused: the predicate did not parse (unterminated quoted string at or near "'ZQXMARK) AND 1=1")
1 E-fields| Filter(Unparsable { detail: "unterminated quoted string at or near \"'ZQXMARK) AND 1=1\"" })
2 D| Parser Error: syntax error at or near "AND"
2 D| 
2 D| LINE 1: ...-filter-messages/witness.parquet') WHERE zone = 'ZQXMARK' AND AND id = 1
2 D|                                                                          ^
2 E| refused: the predicate did not parse (syntax error at or near "AND")
2 E-fields| Filter(Unparsable { detail: "syntax error at or near \"AND\"" })
3 D| Parser Error: syntax error at or near "AND"
3 D| 
3 D| LINE 1: ... id >= 0 AND id >= 0 AND id >= 0 AND id >= 0 AND id >= 0 AND AND id = 1
3 D|                                                                         ^
3 E| refused: the predicate did not parse (syntax error at or near "AND")
3 E-fields| Filter(Unparsable { detail: "syntax error at or near \"AND\"" })
4 D| Binder Error: Referenced column "ZQXMARK" not found in FROM clause!
4 D| Candidate bindings: "bbox"
4 D| 
4 D| LINE 1: .../duckmsg-1231/tmp/zz-filter-messages/witness.parquet') WHERE ZQXMARK = 1
4 D|                                                                         ^
4 E| refused: `ZQXMARK` is not a column this dataset carries
4 E-fields| Filter(UnknownColumn { column: "ZQXMARK", read_under: [] })
5 D| Conversion Error: Could not convert string 'ZQXMARK' to UINT64
5 D| 
5 D| LINE 1: ...-1231/tmp/zz-filter-messages/witness.parquet') WHERE id = 'ZQXMARK'
5 D|                                                                      ^
5 E| refused: `=` over UBIGINT and VARCHAR literal: a comparison of text with a non-text value (docs/01 principle 8)
5 E-fields| Filter(TypeNotAdmitted { construct: "=", operand_types: ["UBIGINT", "VARCHAR literal"], reason: TextWithNonText })
6 D| Out of Range Error: Overflow in multiplication of INT64 (-9223372036854775808 * -9223372036854775808)!
6 E| query: [P6 placeholder] a value computed while this query ran was out of range for its type; the row values and the query text are withheld
6 E-fields| Query("[P6 placeholder] a value computed while this query ran was out of range for its type; the row values and the query text are withheld")
7 D| Conversion Error: Could not convert string 'civic' to INT32 when casting from source column zone
7 D| 
7 D| LINE 1: .../duckmsg-1231/tmp/zz-filter-messages/witness.parquet') WHERE CAST(zone AS INTEGER) = 1 OR zone = 'ZQXMARK'
7 D|                                                                         ^
7 E| refused: CAST is not on the admitted construct list — the no-subquery, no-function-call rules are a docs/09 security boundary, not taste
7 E-fields| Filter(ConstructNotAdmitted { construct: "CAST" })
8 D| Invalid Input Error: No magic bytes found at end of file 'D:/wt-data/duckmsg-1231/tmp/zz-filter-messages/witness-cut.parquet'
8 D| 
8 D| LINE 1: SELECT * FROM read_parquet('D:/wt-data/duckmsg-1231/tmp/zz-filter-messages...
8 D|                       ^
8 E| refused: the source file changed while it was open ({the source could not be re-read: source: D:\wt-data\duckmsg-1231\tmp\zz-filter-messages\witness-cut.parquet does not end with the parquet magic bytes}). This check does not establish snapshot consistency, cannot detect every in-place modification, and may detect a change during a query only after that query has finished reading
8 E-fields| SourceChanged { detail: "{the source could not be re-read: source: D:\\wt-data\\duckmsg-1231\\tmp\\zz-filter-messages\\witness-cut.parquet does not end with the parquet magic bytes}" }
```

Stages: D failed at prepare (1 to 4, 8) and at execute (5 to 7). E was refused by the engine's check for 1 to 5 and 7. For 6 the check let it through and the stream failed before any batch. For 8 the check let it through and the stream's start refused. The cut succeeded, 13148 to 6574 bytes.

**Not established:** what the kernel, the wire or the session log do with these texts; other error classes, data or DuckDB settings; whether an overflow met at the fetch step is withheld the same way; anything on macOS or Linux.

**Run:** one hold, 18:26:45 to 18:42:42Z on 2026-12-31 (asked 18:26:40Z); test 1 passed, exit 0; release exit 0. `libduckdb-sys` was compiled again in this folder (finished in 15m 49s); I let it end. `spatial-ide-shell.exe` kept its file time.
**Floor:** passed before the hold and inside it (and once more after the test).
**Worktree:** 1f9ce67a5, `git status --porcelain` empty. The test is at `D:/wt-data/duckmsg-1231/logs/zz_filter_messages.rs`; output at `D:/wt-data/duckmsg-1231/logs/test.log`.
**Model:** claude-sonnet-5-6; no override known to me; no handoff. The test asserts nothing on the texts, and every filter reached its print.

REPORT PATH: state/consults/gates/2026-12-31-what-duckdbs-messages-repeat-of-a-filter-tester-report.md

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
