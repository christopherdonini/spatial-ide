*The probe's fourth part on the node open-path-hive-key-and-footer-column-alignment, under the advisor's ruling ADV-2026-12-03-23 item 2 (`state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-23-the-open-path-form-a-fourth-probe-part-first-then-the-amendment-then-both-gates-again.md`), run by the tester of parts 1 to 3 in its scratch code alone. Filed by the custodian from the tester's hand-back message, its text byte for byte with the harness's two-space indent removed (9687 bytes, sha256 3a3653675a23657ed91db12f1854146cefd7cfa03b4ef3ee2f7fce41649e9346); the tester wrote no file. Received before 2026-12-03T18:16:41Z (date -u, the hold note). Its facts went to the advisor by message before this filing, and ADV-2026-12-03-25 (`state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-25-the-first-branch-applies-hive-partitioning-0-the-clause-of-adv-2026-12-03-23-item-3-reworded.md`) rules on them; it is filed ahead of the amendment so that lead-data words the FROM rule from it (that ruling, item 4). Facts only; nothing in it is a ruling.*

---

PROBE 4: FALSE CAST (the right side is a CAST to BOOLEAN of a VARCHAR CONSTANT "f"); ZERO CONSTANT (an INTEGER constant 0); ZERO PREPARED yes; ZERO HIVE OFF: file's own in all; FORBIDDEN-CLASS NODES: false [TABLE_FUNCTION (type) at from_table, FUNCTION (class) at from_table.function, CAST (class) at from_table.function.children[1].right], 0 [TABLE_FUNCTION (type) at from_table, FUNCTION (class) at from_table.function]

No stop rule fired. Both spellings parsed, `hive_partitioning = 0` prepared, and no fixture showed a key column or a folder value. Every fact is from p-09-run4.log and engine/tests/admission_property_campaign.rs, both in the paths named.

**Versions and way**
- I am Sonnet 5.5 (claude-sonnet-5-5), with no override and no handoff.
- Engine checkout D:/wt/read-1203d: `git rev-parse HEAD` printed 9770826330b7ed72539641bb4b0f69a70e7996c5, as required.
- DuckDB `SELECT version()`: v1.5.5.
- The connection is configured by a copy of the engine's statement, because `configure_connection` in engine/src/pool.rs is `pub(crate)`. The statement, verbatim, is `SET autoinstall_known_extensions=false; SET autoload_known_extensions=false; SET enable_geoparquet_conversion=false`.

**The four failure classes**
1. **Interface:** the parse and the bound reads go through the duckdb crate on a connection configured with the copied statement. I did not run the engine's own admission code, only its oracle's logic as I read it.
2. **Results exist:** p-09-run4.log.
3. **Lines describe this commit:** the checkout above.
4. **Assertions:** the probe asserts nothing. It reached every printing step, including the flag lines.

**Item 1: the parse** (`json_serialize_sql('SELECT * FROM read_parquet(?, <option>)')`, error flag `false` for both)

*Spelling `hive_partitioning = false`.* The from_table, byte for byte from the log, re-printed compact by serde_json:
```
{"alias":"","column_name_alias":[],"function":{"alias":"","catalog":"","children":[{"alias":"","class":"PARAMETER","identifier":"1","query_location":18446744073709551615,"type":"VALUE_PARAMETER"},{"alias":"","class":"COMPARISON","left":{"alias":"","class":"COLUMN_REF","column_names":["hive_partitioning"],"query_location":30,"type":"COLUMN_REF"},"query_location":48,"right":{"alias":"","cast_type":{"id":"BOOLEAN","type_info":null},"child":{"alias":"","class":"CONSTANT","query_location":50,"type":"VALUE_CONSTANT","value":{"is_null":false,"type":{"id":"VARCHAR","type_info":null},"value":"f"}},"class":"CAST","query_location":18446744073709551615,"try_cast":false,"type":"OPERATOR_CAST"},"type":"COMPARE_EQUAL"}],"class":"FUNCTION","distinct":false,"export_state":false,"filter":null,"function_name":"read_parquet","is_operator":false,"order_bys":{"orders":[],"type":"ORDER_MODIFIER"},"query_location":14,"schema":"","type":"FUNCTION"},"query_location":14,"sample":null,"type":"TABLE_FUNCTION","with_ordinality":"WITHOUT_ORDINALITY"}
```
Every JSON object in it (11), path, class, type:
- `from_table`: class none, type TABLE_FUNCTION.
- `from_table.function`: class FUNCTION, type FUNCTION, function_name read_parquet, is_operator false.
- `from_table.function.children[0]`: class PARAMETER, type VALUE_PARAMETER.
- `from_table.function.children[1]`: class COMPARISON, type COMPARE_EQUAL.
- `...children[1].left`: class COLUMN_REF, type COLUMN_REF.
- `...children[1].right`: class CAST, type OPERATOR_CAST, cast_type {"id":"BOOLEAN","type_info":null}, try_cast false.
- `...children[1].right.cast_type`: no class or type of its own.
- `...children[1].right.child`: class CONSTANT, type VALUE_CONSTANT, value {"is_null":false,"type":{"id":"VARCHAR","type_info":null},"value":"f"}.
- `...right.child.value`: no class; its value is "f".
- `...right.child.value.type`: no class or type.
- `from_table.function.order_bys`: no class, type ORDER_MODIFIER.

*Spelling `hive_partitioning = 0`.* The from_table, byte for byte, compact:
```
{"alias":"","column_name_alias":[],"function":{"alias":"","catalog":"","children":[{"alias":"","class":"PARAMETER","identifier":"1","query_location":18446744073709551615,"type":"VALUE_PARAMETER"},{"alias":"","class":"COMPARISON","left":{"alias":"","class":"COLUMN_REF","column_names":["hive_partitioning"],"query_location":30,"type":"COLUMN_REF"},"query_location":48,"right":{"alias":"","class":"CONSTANT","query_location":50,"type":"VALUE_CONSTANT","value":{"is_null":false,"type":{"id":"INTEGER","type_info":null},"value":0}},"type":"COMPARE_EQUAL"}],"class":"FUNCTION","distinct":false,"export_state":false,"filter":null,"function_name":"read_parquet","is_operator":false,"order_bys":{"orders":[],"type":"ORDER_MODIFIER"},"query_location":14,"schema":"","type":"FUNCTION"},"query_location":14,"sample":null,"type":"TABLE_FUNCTION","with_ordinality":"WITHOUT_ORDINALITY"}
```
Objects (9): the same as above, except that the right side is `...children[1].right`: class CONSTANT, type VALUE_CONSTANT, value {"is_null":false,"type":{"id":"INTEGER","type_info":null},"value":0}. There is no CAST node. Its sub-objects are `...right.value` (value 0) and `...right.value.type` (no class or type).

**Item 2: the node classes the oracle reports**
The lines of `forbidden_in` at D:/wt/read-1203d/engine/tests/admission_property_campaign.rs that name classes or types (verbatim):
```
                "FUNCTION" => {
                    let name = m
                        .get("function_name")
                        .and_then(Value::as_str)
                        .unwrap_or("?");
                    let is_op = m
                        .get("is_operator")
                        .and_then(Value::as_bool)
                        .unwrap_or(false);
                    if !(is_op && ADMITTED_OPERATOR_FUNCTIONS.contains(&name)) {
                        out.push(format!("function `{name}` (is_operator={is_op})"));
                    }
                }
                "SUBQUERY" | "CAST" | "LAMBDA" | "STAR" | "COLLATE" | "CASE" | "WINDOW" => {
                    out.push(format!("node class {class}"))
                }
                "PARAMETER" => *params += 1,
```
and
```
            if matches!(ty, "TABLE_FUNCTION" | "SUBQUERY" | "BASE_TABLE" | "JOIN") {
                out.push(format!("table ref {ty}"));
            }
```
Mapping to item 1's lists (paraphrase):
- `hive_partitioning = false`:
  - `from_table` (type TABLE_FUNCTION) is a table ref type named in the second block.
  - `from_table.function` (class FUNCTION, is_operator false) is named by the first arm and, as is_operator is false, would be pushed.
  - `...children[0]` (class PARAMETER) is counted as a parameter, not pushed.
  - `...children[1].right` (class CAST) is named in the third arm.
  - Not named: COMPARISON, COLUMN_REF, CONSTANT, and the rest.
- `hive_partitioning = 0`:
  - `from_table` (TABLE_FUNCTION) is named.
  - `from_table.function` (FUNCTION, is_operator false) is named by the first arm.
  - `...children[0]` (PARAMETER) is counted.
  - There is no CAST node.
  - `...right` (CONSTANT, value 0) is not named.
- The oracle walks every object of the whole statement. I applied its logic only to the from_table, so the lists above are for that FROM node alone. I did not look up the contents of ADMITTED_OPERATOR_FUNCTIONS, and it does not change the FUNCTION result because is_operator is false.

**Item 3: bound read with `hive_partitioning = 0`** (prepared as `SELECT * FROM read_parquet(?, hive_partitioning = 0)`, path bound as a parameter, connection configured as above, bind via query_arrow)

| Fixture | Prepared | Bound names and types, in order | Count vs footer | Key column's first five |
|---|---|---|---|---|
| T1 | ok | id UInt64, geometry Binary, zone Utf8 | 3 vs 3 | `col0-row0 | ... | col0-row4`, equal to the file's own |
| T2 | ok | same as T1 | 3 vs 3 | same, equal to the file's own |
| T3 | ok | id UInt64, geometry Binary | 2 vs 2 | `0 | 1 | 2 | 3 | 4`, equal to the file's own |
| T4 | ok | id UInt64, geometry Binary | 2 vs 2 | WKB hex `010300000001000000040000000000000020d64341...`, equal to the file's own |
| T5 | ok | id UInt64, geometry Binary, bbox Struct(xmin, ymin, xmax, ymax Float64) | 3 vs 3 | the struct `{xmin: 2600000.0, ymin: 1200000.0, xmax: 2600001...`, equal to the file's own |
| CC-6 | ok | id UInt64, geometry Binary, bbox Struct | 3 vs 3 | no `year` column in the bound result; the file has none |
| DEEP | ok | id UInt64, geometry Binary, zone Utf8 | 3 vs 3 | `col0-row0 | ... | col0-row4`, equal to the file's own |

**Logs and exit codes**
- p-08-build4.log: exit 0, cargo reports 24.39s.
- p-09-run4.log: exit 0.
- Hold durations: not recorded. Earlier logs p-01 to p-07 were not touched.

**Bounds**
- The build line ran under `timeout -s KILL 1200` and the run under `timeout -s KILL 900`. Neither bound was reached, so no process list was needed and I stopped no process.

**Departures**
- I added `serde_json = "1"` to the scratch Cargo.toml, to walk the parse tree. It is already in the lock through the engine, and no other change was made to Cargo.toml.
- The fixtures are the ones part 3 wrote under fixtures3, rewritten by the probe at the start of the run. No new fixture folder was made.

**df**

| Moment | C: free (MB) | D: free (MB) |
|---|---|---|
| Before the build hold | 43018 | 49089 |
| After the build, before the run | not read separately; the run-start read was next | 48983 |
| After the run | 42982 | 48983 |

Both are above the floors. Nothing in or under C:/dev/spatial-ide was opened. No git writes. No transcript or background output file was read. No messages were sent.

REPORT PATH: state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-4-tester-report.md
