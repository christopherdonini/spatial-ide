**A consult, not gate evidence:** the architect's writing notes for the NaN containment's form, written whole under ADV-2026-12-19-19 item 4; the form itself is at `governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md`.

*Custodian's filing note (2026-12-19): the architect's hand-back arrived as one message. Its first line and its notes follow byte for byte. The text between its lines `FORM BEGINS` and `FORM ENDS` is the form, filed byte for byte at `governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md` (40187 B, sha256 cc0a3fa1d9bb59ec1ffd9c55196628d86ea7f4435a601e6d0b6a76cb3fc94080) and not repeated here. The three points of the notes' section 4, each marked open in the form, go to the advisor.*

NAN FORM WRITTEN AT d432ca8d: lines 398; sections 13; tests 13; mutations 9; ruled strings 3; ruling points placed 10 of 10; additions placed 2 of 2; references to the draft 0; marked open sentences 3

NOTES

**1. The ten points and the two additions, with the form's sections that hold them**
- Point 1 (the fact on the open file; behind the wide decimal; form now, build after that merge on a branch cut after it): §2.3 "Where it lives"; header Order item 4; §11 first bullet; the span check section.
- Point 2 (paid in the first stream's producer; admission not touched): §2.3 "Where it is paid"; §8 item 5.
- Point 3 (a check failing without a cancel ends the stream with its error; nothing stored; the next stream checks again): §2.3 "When it is stored"; §2.5 last bullet.
- Point 4 (R6's NaN file in filter-witness mode on the reference geometry spec; fixture unchanged; tester stops if the mode cannot give it; row and group counts reported): §6 R6, "The column holding NaN"; §5 invalidator 6.
- Point 5 (the three ruled strings, before DuckDB's text, a change goes to the advisor): §2.6 (the fence, given once); §2.4 steps 2 and 3; §8 item 9.
- Point 6 (item 90's clause, the advisor's words, with item 105's rewrite before the build gates): §11 KNOWN-LIMITATIONS bullet; header Order item 9. The 12-line ceiling stands. My own arithmetic, which is not a measurement: replacing item 105's three lines and item 90's paragraph and comment lines comes to about 10 insertions plus deletions. An overrun is class 8.
- Point 7 (no new mark; the declaration; the results page says so beside R6's figures): §2.7; §6 "Where the figures go"; §1 "The trace"; §8 item 8.
- Point 8 (the risk accepted before R6 and declared; R6's first-stream figures go to the advisor before the build gates): §3 "The accepted risk"; header Order item 8; §6.
- Point 9 (one item, item 105, holding the whole-file read; no new number): §11 KNOWN-LIMITATIONS bullet; §3 change 2.
- Point 10 (no new public item; a gate that wants otherwise goes to the advisor): §2.9; §8 item 6.
- Addition 1 (no promise when statistics are wrong in another way): §1, third bullet.
- Addition 2 (the first stream's time apart from the check for the NaN-free column, where the trace allows it, otherwise a statement that it cannot): §6 R6, "The first stream apart from the check".
- Ruling item 4 (the cost figures only in the disclosure section, marked as the report's; the Note and the KNOWN-LIMITATIONS words after R6 and before the build gates): §0 D-17 (the only figures); §3 "The cost, in words" (no figures); header Order item 9; §11.
- Ruling item 5 (posture: each gate states whether the check's statement changes anything in docs/09's predicate admission; the human if yes or cannot say): §9 "The check's statement".

**2. Departures from the draft other than by the ruling, and why**
1. Posture (a) leaves out the check's statement, and §9 says that the drafter's reading of it is not in the form. The brief puts that reading in these notes. The draft's (a) had answered the question with "changes nothing".
2. §9 adds that each gate says whether it reads ADR-021 decision 3 as §3 does. This is ADV-2026-12-19-10 item 5, written in from the draft's section 5. The draft's §9 did not carry it.
3. §2.3 names how the fact is shared: behind an `Arc`, read through one `pub(crate)` accessor. Two reasons: the producer closure holds no `&Dataset` (D-2), and a private field declared in engine/src/dataset.rs cannot be read from the sibling module engine/src/stream.rs. The draft said only "a shared map" and "no new pub".
4. §4 adds a third item under "Declared without a mutation or a test": a SET or a check that fails without a cancel. This states the tests' reach. It adds no test.
5. §0 re-reads the draft's facts by symbol at d432ca8d and writes them out as D-1 to D-15. D-13 (the filter-witness and multi-type columns) and D-16 (the wide decimal form's §8 item 3) are new. D-16 is marked as a reading of a sight, not of code.
6. §2.4 step 4 reads "if the SET was made and every named float column is now known to hold no NaN". The draft had "RESET if no NaN". Step 3 now names the check's phase word.
7. §5 is written in full: the declared-unchanged list, invalidators 3 to 6, the falsification list and the declared gaps. The draft held only the two invalidators. Invalidators 5 and 6 come from K1's stop and from point 4. The gaps come from the draft's section 7, items 4, 7, 8 and 9.
8. M4 is renamed "the RESET after the statement removed", because the form now has two RESETs.
9. Out-of-scope item 3 in §2.10 adds "apart from the check its first stream makes".
10. The out-of-scope bullet "files from other writers" names the arrow-rs writer and DuckDB's `COPY` as the writers that were tried.
11. The Authority list gains ADV-2026-12-19-14 item 3 and ADV-2026-12-18-50 item 2. The draft cited both in its body.
12. §10 names the human's directive path and says the form does not quote it. This follows the wide decimal form's Amendment 1 item 8 on labels read as quotations.
13. §9 adds a "Runs" line and five "Drafter's checks" bullets, modelled on the wide decimal form. They are checks, not rules.

**3. My reading of the ruling's item 5 question (docs/09, predicate admission): changes nothing**
Grounds:
- docs/09's section "Predicate admission (control-plane filter parsing)" speaks only of the admission parser. It says the parser (`json_serialize_sql`) is statically linked and build-time-resident, and that admission performs no runtime extension fetch.
- The check's statement does not run at admission. It runs on the stream's own lease, after admission (§2.3), and admission's code is untouched (§8 item 2 blocks engine/src/predicate.rs).
- Its text is engine-written. The one variable part is a column name that admission has already matched, exactly, to a file-schema field (`referenced_columns`, D-8). Names that do not round-trip were already left out of the filter namespace (`filterable_column_type`'s addressability check, engine/src/predicate.rs). `quote_ident` quotes the name and doubles any quote inside it, so no caller text can add SQL.
- `isnan` is a core function. That it is compiled in is a reading: `CONFIGURE_SQL`'s doc names `core_functions` as compiled in, and I did not read DuckDB's sources. If it were not compiled in, autoload and autoinstall are off (D-10), so the check would fail closed with an error, and nothing would be fetched.

Nothing in what docs/09 says of predicate admission is made untrue. The one thing I cannot prove by reading is where `isnan` lives inside the bundled DuckDB, and the fail-closed setting covers that case.

**4. Points the ruling does not settle**
1. How the producer handles a failure of the RESET it runs before the statement (§2.4 step 4), for a filter whose float columns turn out to hold no NaN. The ruling says a failed RESET gives no message. It does not say whether the statement then runs under the setting with its connection discarded after it, or something else happens. Marked open in §2.4.
2. `SPAN_STATEMENT_PREPARE`'s doc in engine/src/trace.rs. It says the span holds `conn.prepare()` and the cancel check, and after the piece it would leave out the setting, the check and the RESET for a stream in scope. engine/src/trace.rs is not in §7. The ruling says only that the form declares this and that the results page says so. Marked open in §2.7.
3. R6's filter texts, and which column each names. S′ has two NaN-free float columns, `area` and `f32`. The filter-witness file has two columns that both hold NaN, `f32` and `f64`. Neither the draft nor the ruling names a column or a text, so a measured run would choose its own filter. Marked open in §6.

**5. Files read** (all in D:/wt/read-main-d432ca8d at d432ca8d)
- Whole: state/drafts/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-architect-draft.md.
- Whole: the directives ADV-2026-12-19-19, ADV-2026-12-19-16, ADV-2026-12-19-14 and ADV-2026-12-19-10, at the paths the brief gives.
- Whole: state/consults/2026-12-19-nan-containment-cost-run-tester-report.md. The form uses only its SET texts, its table and its measurement 3, in §0 and §2.1.
- docs/09_Security_and_Privacy.md: the heading list, and the section "Predicate admission (control-plane filter parsing)" whole.
- KNOWN-LIMITATIONS.md: items 90 and 105 with their comments, and the comment of item 88 above them.
- governance/forms/engine/WIDE-DECIMAL-ABOVE-PRECISION-38-SET-ASIDE-BY-NAME-FULL-PREREGISTRATION.md: from its opening to the start of §0; from its mutations to the end, including Amendments 1 and 2; a heading search.
- docs/adr/ADR-021-row-filter-on-viewport-query.md: a heading search only.
- engine/src/stream.rs: `stream_inner` whole; the opening of `produce` through `EXECUTE_RETURNED`; `classify`; `quote_ident`; searches for the entry points and for `tx.send` and `Cancelled`.
- engine/src/dataset.rs: `Dataset`'s struct opening; the end of `open_inner` (the `Self` it builds); `lease_for_stream`; searches.
- engine/src/pool.rs: `CONFIGURE_SQL` and its doc; `Lease`'s accessors, `release_healthy`, `Drop` and `verify`; searches for `MAX_STREAM_CONNECTIONS`, `acquire`, `idle` and `open_in_memory`.
- engine/src/cancel.rs: `execute_guarded`'s opening; `is_cancelled`.
- engine/src/predicate.rs: `sql_text`, `referenced_columns`, the opening of `filterable_column_type`, `duckdb_type_name`.
- engine/src/trace.rs: `mark`, `is_enabled`, `start`; the event and span constants from `SQL_BUILT` to `SPAN_LEASE_TO_FIRST_ROW`'s opening.
- engine/src/fixture.rs: the `AttributeMode` variants `MultiType` and `FilterWitness`; the witness lists; `area_for`; the schema and writer arms for both modes.
- engine/src/lib.rs: a module search.
- kernel/src/lib.rs: a search for `open_engine_stream` and its two stream calls.
- Globs: state/consults (the NaN reports); the three-rules directive; ADR-021; and the test and results files the form names.

REPORT PATH: state/consults/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-architect-writing-notes.md

No call was refused.
