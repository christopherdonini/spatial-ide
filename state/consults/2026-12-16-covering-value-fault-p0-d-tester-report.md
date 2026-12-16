COVERING P0-D AT 6e6b8923: N the account's line; E the account's line; E-P the account's line; FILES unchanged; BOX ROWS all present (all four members have a row in every file; my own BOXMEMBER marker and its "BOX-MEMBER-WITH-NO-ROW" text are a harness defect, see section 7, so I marked the rows by hand)

Observer: I am Sonnet 5.5 (from the harness note). There was no model override and no context handoff. No usage figures are at hand.

Four failure classes, as they apply to this harness:
- The harness uses the interface the product exposes: configured_connection, the engine's own helpers (today_text, term_text, keep_text, run_text), and the engine's read_parquet text.
- Every result claim below points to a log that exists in D:/wt-data/covp0-1216/pd.
- Every operator-facing line says what was measured at this commit. That commit is 6e6b8923 plus the untracked test.
- The functions print and assert nothing, so there is no assertion to reach. I read the run's prints against Amendment 1 item 2 by hand. The reading is mine, not a test result.

## 0. Files: no difference (point 7)
All sixteen files have the same size and sha256 as section 4 of the P0 report, before and after the run. See d-04-start.log and d-12-end.log below.

## 1. The reading, per file (Amendment 1 item 2, point 5)

Step-on (c) equals P0-3's printed lines on all three files. For the columns below, "account" and "H-2" are the lines Amendment 1 item 2 gives for step-off (c).

| File | Step-on (c) | Step-off (c) | Reads |
|---|---|---|---|
| N | today [0,1], term [0,1], keep-alone [] (the same as P0-3's q2 line) | today [0], term [0,1], keep-alone [1] | the account's line (the account has [0], [0,1], [1]; H-2 has [0,1], [0,1], []) |
| E | today [0], term [0,2], keep-alone [] (the same as P0-3) | [0], [0], [] | the account's line (H-2 has [0], [0,2], []) |
| E-P | today [0], term [0,2], keep-alone [] (the same as P0-3) | [0], [0], [] | the account's line (H-2 has [0], [0,2], []) |

The log lines behind it are the `c` lines:
- P0D|N|step-on|c, P0D|N|step-off|c
- P0D|E|step-on|c, P0D|E|step-off|c
- P0D|E-P|step-on|c, P0D|E-P|step-off|c

Footers (b), as I read them (full lines in section 5):
- N: xmin min = max = 2600000.0. xmax runs 2600300.0 to 2601300.0. ymin is 1200000.0 and ymax is 1200300.0. Null count is 0 on all four. No NaN appears as a minimum or maximum. This is as the account has it.
- E: xmin 2600000.0, ymin 1200000.0, xmax 2600300.0, ymax 1200300.0. Each has min = max, and null count 1.
- E-P: xmin and xmax 2600150.0, ymin and ymax 1200150.0. Each has min = max, and null count 1.
- Every footer matches the account's line for its file.

Plans (a): one point is not settled by the log, and I do not decide it.
- N, step-on: today has no Filters on the scan. The term has READ_PARQUET and no FILTER operator in the term plan. keep-alone is EMPTY_RESULT with no scan. This is as the account has it.
- E and E-P, step-on:
  - Today keeps its scan Filters.
  - The term has a FILTER operator, and constant_or_null appears in it (the term's today branch).
  - keep-alone has scan Filters that contain constant_or_null and no FILTER operator.
- The account's words for E and E-P are "keep-alone keeps a FILTER". The log does not say whether that means the scan's Filters entry or a FILTER operator. If it means a FILTER operator, keep-alone does not show one. This goes to the advisor. I cannot say whether a plan refutes the account for E and E-P.
- Step-off plans: today keeps its scan Filters. The term has a FILTER operator with plain struct_extract comparisons in place of constant_or_null. keep-alone has scan Filters, as with the step on. N's step-off keep-alone is a scan with Filters, not EMPTY_RESULT.

I draw no conclusion beyond this. By point (5), the run shows the account only if no plan refutes it, and the E and E-P plan point is open.

## 2. Start checks, log d-04-start.log (whole)
```
HEAD 6e6b8923cd06d5a8e0abd76df7ae579050cff517 OK
PORCELAIN "?? engine/tests/covering_value_p0.rs\n"
TEST size=56545 sha256=d4175c45f7b48950c7e9642b04a4df2ab9e1f5d78af60d1a1dbc6d742aa084f7 OK
SECTION4 rows=16
ON-DISK parquet count=16
FILE file-a-nullable-covering.parquet size=4977 sha256=de9ce22a3b284544b3fe5904261dfd630abf6e75170b77d213980621fd986002 OK
FILE file-b-fixture-rows-with-bounds.parquet size=4779 sha256=3e634fb00b3684273bb35f6ef6a98fdf6baf9926b64388bda47b39c201131a3a OK
FILE file-n-nan-member.parquet size=4666 sha256=cb898e73623bba7c0b2ef90346aed64b8536c5a13b40f2b3771635ebbacc66cd OK
FILE p0-1-geom-binary.parquet size=4875 sha256=aa1dd3657ba4653bbbf7fa288a2dfac6f2ce703a40535e08bd7ffce7e2340775 OK
FILE p0-1-geom-binaryview.parquet size=4875 sha256=f92d6c1f68af3a2a66f745c2b44a67bc3639ef8a6e86f34f4e5d8e0b1a5c94ad OK
FILE p0-1-geom-largebinary.parquet size=4875 sha256=0e1b2517c7979f529f91c6d3c83cd6d0b085d9c67c76f24cef0c3de8707d502f OK
FILE p0-1-leaf-dec183.parquet size=5172 sha256=e2dbc8b6730434d0bb83a6afd90538d041e2c4405b5b418cddbd7d7b1c11def0 OK
FILE p0-1-leaf-f32.parquet size=4984 sha256=829c8d3b7b4b579edb6f22d12fca42299d737de6fb8a2522aec26719833f15da OK
FILE p0-1-leaf-f64.parquet size=5116 sha256=d9a9bb3e6734985d8506a2f8664b68a8ba1b8be553e737fd8605420454b46011 OK
FILE p0-1-leaf-i32.parquet size=4984 sha256=69fcc603ddea2c48576201612db65a4dffb17db5bda18443d302a4a20122c3d4 OK
FILE p0-1-leaf-i64.parquet size=5116 sha256=fc5efdf3dfaacd9d464708b291adf4aeb3f0cf45ccf6a4c0530ffcb76b92a507 OK
FILE p0-file-e-mp-multipolygon-declared.parquet size=4726 sha256=3a875d67672a3e22c97f59cbc81db4d867a103fa9c833c29e1716c61f73b625c OK
FILE p0-file-e-mpt-point-declared.parquet size=4566 sha256=d5de260e2927e75a26057f08257e907c842a0a0904b5cc5ce04bf4c10919bab2 OK
FILE p0-file-e-p-point-declared.parquet size=4611 sha256=2702c61c871a55d29108ef7a068ee06129843eda9a7a5a4516a9ecc28f0f71dc OK
FILE p0-file-e-polygon-declared.parquet size=4712 sha256=a3bb24db4aee574c082379fafb99a61b23ab58f998a407fead0ecf5e97ebea43 OK
FILE p0-file-e-r3-polygon-declared.parquet size=4703 sha256=469e31ed8756461947aa4117979a02bc4fbdc6e291ff109226c05012899c2d57 OK
BAD=0
node rc=0
Filesystem     1M-blocks   Used Available Use% Mounted on
D:                476923 285606    191318  60% /d
C:                486679 387852     98828  80% /c
rc=0
```

## 3. The append (d-05-append.rs, d-06-append.mjs, d-07-append.log)
- Test before: 56545 bytes, sha256 d4175c45f7b48950c7e9642b04a4df2ab9e1f5d78af60d1a1dbc6d742aa084f7.
- Appended text: d-05-append.rs, 6395 bytes, sha256 45dafc4193867062c99a0195ea4c0472b9e41333160f1c1d3b3c6d9c239fba15.
- Test after: 62940 bytes, 1674 lines, sha256 54e76d9ed6fd23a68f051e0c3ed93477d6e1f52ed0d552250d688d7f42f6ce8b.
- The tail equals the append: true.
- Prefix check: the first 56545 bytes hash to d4175c45f7b48950c7e9642b04a4df2ab9e1f5d78af60d1a1dbc6d742aa084f7. MATCH, and the end script repeated it with the same result.

The appended functions are whole in D:/wt-data/covp0-1216/pd/d-05-append.rs, which is the byte-identical tail of the test. They are pd, pd_explain, pd_footers, pd_results, pd_plans and pd_file, plus the tests p0d_e, p0d_e_p and p0d_n. I did not paste them inline, which departs from the brief's fenced-block request (section 9). Points of the code that matter:
- EXPLAIN is prepared as `EXPLAIN {SELECT_FROM} WHERE <text>`, with run_text's binds.
- (b) runs `SELECT CAST(row_group_id AS VARCHAR), path_in_schema, stats_min, stats_max, stats_min_value, stats_max_value, CAST(stats_null_count AS VARCHAR) FROM parquet_metadata(?)`. It has no WHERE.
- The SET runs through execute_batch: `SET disabled_optimizers = 'statistics_propagation'`.
- The marker in pd_footers compared path_in_schema to "bbox.xmin" and the like.

## 4. Heavy runs
- Build (hold m-d1-hold.txt):
  - Command: `CARGO_TARGET_DIR=D:/wt-targets/covp0 TMP=D:/wt-data/covp0-1216/pd/tmp TEMP=D:/wt-data/covp0-1216/pd/tmp timeout 1800 cargo test -p spatial-engine --test covering_value_p0 --no-run`.
  - Exit code 0. Log d-08-build.log, sha256 f983890bb362393fb721302d9d29390114169829b6c86dad871ad80ee508c597.
  - Last lines: `Compiling spatial-engine v0.0.0 (D:\wt\covp0\engine)`, `Finished test profile [unoptimized + debuginfo] target(s) in 12.94s`, `Executable tests\covering_value_p0.rs (D:/wt-targets/covp0\debug\deps\covering_value_p0-0617c8a0157f4607.exe)`, `rc=0`.
  - The hold waited behind another holder, then ran: MACHINE_HOLD, then MACHINE_RELEASED. No exit code 96 to 99.
- Run (hold m-d2-hold.txt):
  - Command: `PREFIX timeout 600 cargo test -p spatial-engine --test covering_value_p0 -- p0d_ --nocapture --test-threads=1`.
  - Exit code 0. Log d-09-run.log, 52959 bytes, sha256 f1530dba318c88a5dea69ecd3aae4c33015bb320f84eb4fe275ee30ca6c71417.
  - Result line: `test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 4 filtered out; finished in 0.35s`. The three that ran were p0d_e, p0d_e_p and p0d_n; the 4 filtered out are the P0 and R0 functions.
  - The run was made once.

## 5. The P0D lines
The log has 69 lines beginning `P0D|`. The non-plan lines are verbatim below. The 36 plan lines (output (a); I counted 33 plan lines plus END lines in the log) are 1 to 2.5 KB each, with box-drawing text. They are whole in d-09-run.log, which is the source of record; I reproduce none of them here (section 9).

Rows of the four box members are marked `<== BOX` (by me, by hand; the log's own BOXMEMBER=- is the defect in section 7). Their path_in_schema reads `bbox, xmin` and so on.
```
P0D|E|-|-|START path=D:/wt-data/covp0-1216/files/p0-file-e-polygon-declared.parquet area=[2599500, 1199500, 2600800, 1200800]
P0D|E|step-on|b|row 1 BOXMEMBER=- row_group_id=<0> path_in_schema=<id> stats_min=NULL stats_max=NULL stats_min_value=<0> stats_max_value=<2> stats_null_count=<0>
P0D|E|step-on|b|row 2 BOXMEMBER=- row_group_id=<0> path_in_schema=<geometry> stats_min=NULL stats_max=NULL stats_min_value=<\x01\x03\x00\x00\x00\x00\x00\x00\x00> stats_max_value=<\x01\x03\x00\x00\x00\x01\x00\x00\x00\x05\x00\x00\x00\x00\x00\x00\x00 \xD6CA\x00\x00\x00\x00\x80O2A\x00\x00\x00\x00\xB6\xD6CA\x00\x00\x00\x00\x80O2A\x00\x00\x00\x00\xB6\xD6CA\x00\x00\x00\x00\xACP2A\x00\x00\x01> stats_null_count=<0>
P0D|E|step-on|b|row 3 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, xmin> stats_min=<2600000.0> stats_max=<2600000.0> stats_min_value=<2600000.0> stats_max_value=<2600000.0> stats_null_count=<1>   <== BOX
P0D|E|step-on|b|row 4 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, ymin> stats_min=<1200000.0> stats_max=<1200000.0> stats_min_value=<1200000.0> stats_max_value=<1200000.0> stats_null_count=<1>   <== BOX
P0D|E|step-on|b|row 5 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, xmax> stats_min=<2600300.0> stats_max=<2600300.0> stats_min_value=<2600300.0> stats_max_value=<2600300.0> stats_null_count=<1>   <== BOX
P0D|E|step-on|b|row 6 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, ymax> stats_min=<1200300.0> stats_max=<1200300.0> stats_min_value=<1200300.0> stats_max_value=<1200300.0> stats_null_count=<1>   <== BOX
P0D|E|step-on|b|END rows=6 box-rows-seen xmin=0 xmax=0 ymin=0 ymax=0 BOX-MEMBER-WITH-NO-ROW
P0D|E|step-on|c|area=[2599500, 1199500, 2600800, 1200800] today=ok[0] term=ok[0, 2] keep-alone=ok[]
P0D|E|step-off|set|SET disabled_optimizers = 'statistics_propagation' OK
P0D|E|step-off|c|area=[2599500, 1199500, 2600800, 1200800] today=ok[0] term=ok[0] keep-alone=ok[]
P0D|DONE file=E
P0D|E-P|-|-|START path=D:/wt-data/covp0-1216/files/p0-file-e-p-point-declared.parquet area=[2599650, 1199650, 2600650, 1200650]
P0D|E-P|step-on|b|row 1 BOXMEMBER=- row_group_id=<0> path_in_schema=<id> stats_min=NULL stats_max=NULL stats_min_value=<0> stats_max_value=<2> stats_null_count=<0>
P0D|E-P|step-on|b|row 2 BOXMEMBER=- row_group_id=<0> path_in_schema=<geometry> stats_min=NULL stats_max=NULL stats_min_value=<\x00\x00\x00\x00\x01\x7F\xF8\x00\x00\x00\x00\x00\x00\x7F\xF8\x00\x00\x00\x00\x00\x00> stats_max_value=<\x01\x01\x00\x00\x00\x00\x00\x00\x00k\xD6CA\x00\x00\x00\x00\x16P2A> stats_null_count=<0>
P0D|E-P|step-on|b|row 3 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, xmin> stats_min=<2600150.0> stats_max=<2600150.0> stats_min_value=<2600150.0> stats_max_value=<2600150.0> stats_null_count=<1>   <== BOX
P0D|E-P|step-on|b|row 4 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, ymin> stats_min=<1200150.0> stats_max=<1200150.0> stats_min_value=<1200150.0> stats_max_value=<1200150.0> stats_null_count=<1>   <== BOX
P0D|E-P|step-on|b|row 5 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, xmax> stats_min=<2600150.0> stats_max=<2600150.0> stats_min_value=<2600150.0> stats_max_value=<2600150.0> stats_null_count=<1>   <== BOX
P0D|E-P|step-on|b|row 6 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, ymax> stats_min=<1200150.0> stats_max=<1200150.0> stats_min_value=<1200150.0> stats_max_value=<1200150.0> stats_null_count=<1>   <== BOX
P0D|E-P|step-on|b|END rows=6 box-rows-seen xmin=0 xmax=0 ymin=0 ymax=0 BOX-MEMBER-WITH-NO-ROW
P0D|E-P|step-on|c|area=[2599650, 1199650, 2600650, 1200650] today=ok[0] term=ok[0, 2] keep-alone=ok[]
P0D|E-P|step-off|set|SET disabled_optimizers = 'statistics_propagation' OK
P0D|E-P|step-off|c|area=[2599650, 1199650, 2600650, 1200650] today=ok[0] term=ok[0] keep-alone=ok[]
P0D|DONE file=E-P
P0D|N|-|-|START path=D:/wt-data/covp0-1216/files/file-n-nan-member.parquet area=[2599500, 1199500, 2601800, 1200800]
P0D|N|step-on|b|row 1 BOXMEMBER=- row_group_id=<0> path_in_schema=<id> stats_min=NULL stats_max=NULL stats_min_value=<0> stats_max_value=<1> stats_null_count=<0>
P0D|N|step-on|b|row 2 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, xmin> stats_min=<2600000.0> stats_max=<2600000.0> stats_min_value=<2600000.0> stats_max_value=<2600000.0> stats_null_count=<0>   <== BOX
P0D|N|step-on|b|row 3 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, ymin> stats_min=<1200000.0> stats_max=<1200000.0> stats_min_value=<1200000.0> stats_max_value=<1200000.0> stats_null_count=<0>   <== BOX
P0D|N|step-on|b|row 4 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, xmax> stats_min=<2600300.0> stats_max=<2601300.0> stats_min_value=<2600300.0> stats_max_value=<2601300.0> stats_null_count=<0>   <== BOX
P0D|N|step-on|b|row 5 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, ymax> stats_min=<1200300.0> stats_max=<1200300.0> stats_min_value=<1200300.0> stats_max_value=<1200300.0> stats_null_count=<0>   <== BOX
P0D|N|step-on|b|row 6 BOXMEMBER=- row_group_id=<0> path_in_schema=<geometry> stats_min=NULL stats_max=NULL stats_min_value=<\x01\x03\x00\x00\x00\x01\x00\x00\x00\x05\x00\x00\x00\x00\x00\x00\x00\x14\xD8CA\x00\x00\x00\x00\x80O2A\x00\x00\x00\x00\xAA\xD8CA\x00\x00\x00\x00\x80O2A\x00\x00\x00\x00\xAA\xD8CA\x00\x00\x00\x00\xACP2A\x00\x00\x00> stats_max_value=<\x01\x03\x00\x00\x00\x01\x00\x00\x00\x05\x00\x00\x00\x00\x00\x00\x00 \xD6CA\x00\x00\x00\x00\x80O2A\x00\x00\x00\x00\xB6\xD6CA\x00\x00\x00\x00\x80O2A\x00\x00\x00\x00\xB6\xD6CA\x00\x00\x00\x00\xACP2A\x00\x00\x01> stats_null_count=<0>
P0D|N|step-on|b|END rows=6 box-rows-seen xmin=0 xmax=0 ymin=0 ymax=0 BOX-MEMBER-WITH-NO-ROW
P0D|N|step-on|c|area=[2599500, 1199500, 2601800, 1200800] today=ok[0, 1] term=ok[0, 1] keep-alone=ok[]
P0D|N|step-off|set|SET disabled_optimizers = 'statistics_propagation' OK
P0D|N|step-off|c|area=[2599500, 1199500, 2601800, 1200800] today=ok[0] term=ok[0, 1] keep-alone=ok[1]
P0D|DONE file=N
```
The plan lines are the `P0D|<file>|step-on|a|...` and `P0D|<file>|step-off|a|...` lines of d-09-run.log, for today, term and keep-alone on each file.

## 6. End script, d-12-end.log (the file lines and the other checks, whole), and df
```
SECTION4 rows=16
(sixteen FILE lines, every one ending SAME; sizes and sha256 as in section 4 of the P0 report, the same as the start log above)
TEST size=62940 sha256=54e76d9ed6fd23a68f051e0c3ed93477d6e1f52ed0d552250d688d7f42f6ce8b
PREFIX first 56545 bytes sha256=d4175c45f7b48950c7e9642b04a4df2ab9e1f5d78af60d1a1dbc6d742aa084f7 MATCH
HEAD 6e6b8923cd06d5a8e0abd76df7ae579050cff517
PORCELAIN "?? engine/tests/covering_value_p0.rs\n"
FILES-DIFFERENT-COUNT=0
rc=0
```
df in MB available (D: and C:):
- At the start: D: 191318, C: 98828.
- After the run (d-11-df-after-run.log): D: 191254, C: 98652.
- At the end (in d-12-end.log): D: 191254, C: 98652.
The floors (D: 30,720 MB, C: 35,840 MB) held at all three checks.

## 7. Defect in my harness, and its consequence
My BOXMEMBER marker in pd_footers matched `bbox.xmin` and the like. DuckDB's path_in_schema reads `bbox, xmin`, so the marker never fired and printed `BOX-MEMBER-WITH-NO-ROW`. That text is wrong. By hand, every file has a row for each of bbox xmin, ymin, xmax and ymax. No member lacks a row. I did not run again, per the brief. The advisor decides whether this label needs a rerun.

## 8. Files read
- D:/wt-data/covp0-1216/pd/d-01-form.md (the form at MAIN, read from lines 640 to 703)
- D:/wt-data/covp0-1216/pd/d-02-p0-report.md (read in part: section 0 and section 4 lines, plus the P0-3 lines of section 10 by grep)
- D:/wt/covp0/engine/tests/covering_value_p0.rs (header, helpers and run_text)
- D:/wt/covp0/engine/src/fixture.rs (configured_connection, by grep)
- The logs in pd.

Everything I wrote is in D:/wt-data/covp0-1216/pd:
- d-03-start.mjs, d-04-start.log
- d-05-append.rs, d-06-append.mjs, d-07-append.log
- d-08-build.log, d-09-run.log
- d-10-end.mjs, d-11-df-after-run.log, d-12-end.log
- m-d1-hold.txt, m-d2-hold.txt

Outside pd, my only writes were the append to D:/wt/covp0/engine/tests/covering_value_p0.rs and the build's writes to D:/wt-targets/covp0.

Paths needed and not given: none.

## 9. Departures from the brief or the form
- Plan lines (output (a)) are not reproduced inline; they are whole in d-09-run.log, sha256 f1530dba318c88a5dea69ecd3aae4c33015bb320f84eb4fe275ee30ca6c71417. The appended functions are likewise whole in d-05-append.rs, not in a fence here.
- Output (b) casts row_group_id and stats_null_count to VARCHAR in SQL. This was my choice, so that every column prints as text.
- The marker defect in section 7.
- Each of the three functions prints its own `P0D|DONE file=<name>` line instead of a single `P0D|DONE`.
- Amendment 1 item 4 (the three empty-part files) was not run, as the brief says.
- I made no cause, fix or performance claim.

REPORT PATH: state/consults/2026-12-16-covering-value-fault-p0-d-tester-report.md

No call was refused.

## Custodian's note (ADV-2026-12-16-53 items 4 and 5), appended at filing

The label is false. The harness's marker compared `path_in_schema` with a path spelled with a dot, where the database prints it with a comma, so each file's footer printed `BOX-MEMBER-WITH-NO-ROW` while all four members have a row. The run printed every footer row unfiltered, so the rows are in the log whatever the label says; nothing in the run's results rests on the label (ADV-2026-12-16-53 item 4). Below, verbatim, copied by script from the tester's log (`D:/wt-data/covp0-1216/pd/d-09-run.log`, 52959 bytes, sha256 f1530dba318c88a5dea69ecd3aae4c33015bb320f84eb4fe275ee30ca6c71417): for each file, the four members' rows as printed with the step on, then the false label line.

```
P0D|E|step-on|b|row 3 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, xmin> stats_min=<2600000.0> stats_max=<2600000.0> stats_min_value=<2600000.0> stats_max_value=<2600000.0> stats_null_count=<1>
P0D|E|step-on|b|row 4 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, ymin> stats_min=<1200000.0> stats_max=<1200000.0> stats_min_value=<1200000.0> stats_max_value=<1200000.0> stats_null_count=<1>
P0D|E|step-on|b|row 5 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, xmax> stats_min=<2600300.0> stats_max=<2600300.0> stats_min_value=<2600300.0> stats_max_value=<2600300.0> stats_null_count=<1>
P0D|E|step-on|b|row 6 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, ymax> stats_min=<1200300.0> stats_max=<1200300.0> stats_min_value=<1200300.0> stats_max_value=<1200300.0> stats_null_count=<1>
P0D|E|step-on|b|END rows=6 box-rows-seen xmin=0 xmax=0 ymin=0 ymax=0 BOX-MEMBER-WITH-NO-ROW
P0D|E-P|step-on|b|row 3 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, xmin> stats_min=<2600150.0> stats_max=<2600150.0> stats_min_value=<2600150.0> stats_max_value=<2600150.0> stats_null_count=<1>
P0D|E-P|step-on|b|row 4 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, ymin> stats_min=<1200150.0> stats_max=<1200150.0> stats_min_value=<1200150.0> stats_max_value=<1200150.0> stats_null_count=<1>
P0D|E-P|step-on|b|row 5 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, xmax> stats_min=<2600150.0> stats_max=<2600150.0> stats_min_value=<2600150.0> stats_max_value=<2600150.0> stats_null_count=<1>
P0D|E-P|step-on|b|row 6 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, ymax> stats_min=<1200150.0> stats_max=<1200150.0> stats_min_value=<1200150.0> stats_max_value=<1200150.0> stats_null_count=<1>
P0D|E-P|step-on|b|END rows=6 box-rows-seen xmin=0 xmax=0 ymin=0 ymax=0 BOX-MEMBER-WITH-NO-ROW
P0D|N|step-on|b|row 2 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, xmin> stats_min=<2600000.0> stats_max=<2600000.0> stats_min_value=<2600000.0> stats_max_value=<2600000.0> stats_null_count=<0>
P0D|N|step-on|b|row 3 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, ymin> stats_min=<1200000.0> stats_max=<1200000.0> stats_min_value=<1200000.0> stats_max_value=<1200000.0> stats_null_count=<0>
P0D|N|step-on|b|row 4 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, xmax> stats_min=<2600300.0> stats_max=<2601300.0> stats_min_value=<2600300.0> stats_max_value=<2601300.0> stats_null_count=<0>
P0D|N|step-on|b|row 5 BOXMEMBER=- row_group_id=<0> path_in_schema=<bbox, ymax> stats_min=<1200300.0> stats_max=<1200300.0> stats_min_value=<1200300.0> stats_max_value=<1200300.0> stats_null_count=<0>
P0D|N|step-on|b|END rows=6 box-rows-seen xmin=0 xmax=0 ymin=0 ymax=0 BOX-MEMBER-WITH-NO-ROW
```

Filed beside this report, copied by script byte for byte from the tester's logs, after the scan for a profile path (ADV-2026-12-16-53 item 5). The logs stay on D: (ADV-2026-12-16-34 item 7).
- The plan lines (output (a)): the 36 lines of the log that begin with a file, a step and `a`, in the log's order, each with its newline: `state/consults/2026-12-16-covering-value-fault-p0-d-plan-lines-from-the-testers-log.txt`, 46866 bytes, sha256 d969bfa9c727290d2699e942ad3b52d67839bc3e34768df31446901defbab633.
- The appended test code: `D:/wt-data/covp0-1216/pd/d-05-append.rs` whole: `state/consults/2026-12-16-covering-value-fault-p0-d-appended-test-code-from-the-testers-log.rs.txt`, 6395 bytes, sha256 45dafc4193867062c99a0195ea4c0472b9e41333160f1c1d3b3c6d9c239fba15.
