*Draft, not in force: the first amendment of step 2 with the pairs of both narrow reads, for the advisor's word. The text begins after the next empty line and is 10991 bytes, sha256 4422cd00cfd43a7009011f4dd3818cfdd01002199b906eb0b1d66e79ccc9959b.*

### Amendment 1 (class 9, scope addition: `state/directives/2026-12-24-the-humans-message-adv-2026-12-24-49-approved.md`)

**What it rests on.** The probe runs P1 and P2 (`state/consults/2026-12-24-dates-filtered-step-2-probe-runs-p1-and-p2-tester-report.md`) met stop 1 of section 6: a date written like a call gives the approved node. ADV-2026-12-24-42 sent it to the human, after two narrow reads (`state/consults/gates/2026-12-24-dates-filtered-step-2-a-date-written-like-a-call-narrow-read-architect.md` and the reviewer's beside it). The human approved ADV-2026-12-24-49, whose text is in `state/consults/`. ADV-2026-12-24-58 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-58-dates-filtered-step-2-the-first-amendment-may-go-to-its-reads.md`) rules the points this amendment had left open. Stop 1 is answered by the approval and stands for anything further. No code exists yet.

**1. The change (section 2).** No line of code is added. `date_cast_text` stays as 2.1 has it: it judges the node, and the node is one for every admitted spelling below. No code reads the filter's text to tell the spellings apart. Two docs in `engine/src/predicate.rs` join the list of 2.3, because the approval makes them untrue of the text. Both say that a part the library drops beside a written date can stand in the text and was not walked. The doc of `bind_admit` then rests its safety on this: the first stage lets one `SELECT` pass, and the library drops the part again at the bind and at the scan. The doc of `AdmittedPredicate::referenced_columns` says that a column which only a dropped part names is not in it.

**2. What these words of the form now mean.**
- Section 0: the mandate is item 3 of ADV-2026-12-24-25 together with ADV-2026-12-24-49.
- The title, section 0 and C1: "one form" and "one construct" are said of the node that the library returns, not of the spelling. The table of section 0 does not list every spelling.
- C5: a text written `date('…')` or `TREAT('…' AS DATE)` holds no written cast and no longer gets today's answer. It is one of the texts C5 excepts.
- Section 4, the row that holds `date('…')`: that text leaves the row and is admitted. `current_date`, `today()`, `make_date(…)` and `date_trunc(…)` stay refused.
- Section 4, the row on a schema before `date`: true for a cast and for a typed literal. In a call and in `TREAT` the schema is dropped unread, so one that does not exist is admitted.
- Section 4, the row with `x'…'::DATE`: the constant is a text to the library and has the shape of 2.1. It is refused by 2.2, with S1, not with the word `CAST`.
- Section 4 has two more ways to the admitted node: a call named `date`, and `TREAT`. By the run of P1 `interval('…')` gives a cast node too, refused by its target; the reviewer's read has a function node for it, refused as every function is.
- T1: `date('…')` moves from the refused texts to the admitted ones, and T10 holds it with the others.
- Section 2.10, posture (a): changes, by both approvals. One construct joins the allowlist, and the rule on functions holds for what the library reads, not for how a text is spelled. (b) and (c) stay as they are.
- Section 8, item 10: item 3 is meant as ADV-2026-12-24-49 reads it, so that naming the spellings is not a statement wider than it.

**3. The spellings (added to section 4).** `D` is the text `2024-03-15`.

| Spelling | Answer |
|---|---|
| `DATE 'D'`, `CAST('D' AS DATE)`, `'D'::DATE`, in any case, quoted, with blanks or comments between | admitted |
| `CAST('D' AS main.date)`, `main.date 'D'`, `CAST('D' AS memory.main.date)` | admitted |
| `CAST('D' AS nosuch.date)`, `nosuch.date 'D'`, `CAST('D' AS pg_catalog.date)` | the node is admitted; refused by the binder |
| `date('D')`, `DATE ('D')`, `"date"('D')`, `date(('D'))`, `date($$D$$)` | admitted |
| `main.date('D')`, `pg_catalog.date('D')`, `nosuch.date('D')`, `nosuchcat.nosuch.date('D')`, `d.date('D')` | admitted; the prefix is dropped unread, also where a cast with the same prefix is refused |
| `date(DISTINCT 'D')`, `date(ALL 'D')`, `date(VARIADIC 'D')` | admitted; the word before the text is dropped |
| `date(x := 'D')`, `date(x => 'D')` | admitted; the name becomes the constant's `alias`, which 2.1 lets hold anything |
| `date('D' ORDER BY nosuch)`, `date('D') FILTER (WHERE zone = 'a')`, `date('D') EXPORT_STATE` | admitted; the clause is dropped |
| `TREAT('D' AS DATE)`, `TREAT('D' AS nosuch.date)`, `TREAT('D' AS DATE[])`, `TREAT('D' AS DATE(3))` | admitted; what stands round `DATE` is dropped |
| `CAST('D' AS SETOF date)` | admitted; a cast to a date with a word the library drops |
| each of the calls, `TREAT` and `SETOF` with `2024-3-15`; `date(x'…')`, whose constant is a text to the library as in 2 | refused, S1 |
| `date(d)`, `date(NULL)`, `date(20240315)`, `date(lower('D'))`, `date((SELECT 'D'))` | refused, construct `CAST` |
| `date('D', 1)`, `date()`, `date(*)` | refused by the parser, `Unparsable` |
| `date(?)`, `date('D' ORDER BY ?)` | refused, the construct of a bind parameter |
| `date('D') OVER ()` | refused, the construct of an unrecognized node class, `WINDOW` |
| `timestamptz('…')`, `datetime('…')`, `TREAT('…' AS TIMESTAMP)` | refused, the construct of a function call |
| `time('…')`, `timestamp('…')`, `interval('…')` | refused; the two probes differ on the stage. The run of P1 has the parser for the first two and construct `CAST` for the third, the reviewer's read a function call for all three. T10 takes the one it sees |

**4. Tests and mutations (added to section 5).**

| # | Test | File | Holds |
|---|---|---|---|
| T10 | `every_spelling_the_library_reads_as_the_one_date_is_admitted_and_its_neighbours_are_not` | `engine/tests/date_filter.rs` | the whole table of 3 through `AdmittedPredicate::admit`, each spelling at the right of `d >=`: for each refusal its variant, and for `ConstructNotAdmitted` the whole construct |
| T11 | `what_is_dropped_beside_a_date_never_reaches_the_rows_and_a_second_statement_is_refused` | same | over `write_date_column`, streamed as in T6: `d >= date('2024-03-15') FILTER (WHERE zone = 'a')` gives ids 9 to 15, the same as without the clause; beside it, as the control that the ids tell a dropped clause from a kept one, `d >= date('2024-03-15') AND zone = 'a'` gives 9, 11, 13, 15. Ids 9 to 15 also for a clause that names an unknown column, an unknown function, and `read_csv` of a file that does not exist, for `date('2024-03-15' ORDER BY nosuch)` and for `TREAT('2024-03-15' AS nosuch.date)`; `AdmittedPredicate::referenced_columns` names `d` alone. And a `FILTER` that holds a `PIVOT` without an `IN` list is refused by the first stage, before the walk: `FilterError::Unparsable`, whose detail holds `Only SELECT statements can be serialized to json!`, so that a text that is merely misspelled does not pass for it |
| T12 | `the_bundled_library_is_the_one_the_date_spellings_were_read_against` | same | `Dataset::duckdb_version`, which asks `SELECT version()` on a pool connection, gives `v1.5.5`; the message of the failure says that ADV-2026-12-24-49 item 4 sends a change of version to the human |
| T13 | `a_leased_connection_differs_from_a_bare_one_in_three_settings_and_no_other` | `engine/src/pool.rs`, its test module alone; it counts as a test and is no second product file | for each of the three lease classes, every name and value of `duckdb_settings()` on a connection created for the lease, beside those of a bare `Connection::open_in_memory()` (a value may be NULL): the rows that differ are `autoinstall_known_extensions`, `autoload_known_extensions` and `enable_geoparquet_conversion`, each `false`, and no other. The message of the failure names the row and says: if the library's parser reads this setting, ADV-2026-12-24-49 item 4 sends the change to the human; if not, it joins this list with its reason |

| # | Exact change | Red |
|---|---|---|
| M16 | `date_cast_text`: refuse a child whose `alias` is not empty | T10 (`date(x := 'D')`) |
| M17 | `Dataset::duckdb_version`, `engine/src/dataset.rs`: `SELECT version()` becomes `SELECT 'v1.5.6'` | T12, by its message |
| M18 | `parse_and_children`: skip the test of the payload's `error` | T11, the `PIVOT` text, by the words of `detail`: the text is still refused as `Unparsable`, because the payload has no `statements`, so the variant alone would stay green |
| M19 | `ConnectionPool::configure_new`: before `Ok(conn)` one more line, `apply_configuration(&conn, "SET integer_division=true")?;` | T13, by its list; T8 may fail too. `CONFIGURE_SQL` is unchanged by it, so a comparison of that text would stay green |

T8 stays as it is. Its oracle judges the node and forgives these spellings for the same reason.

**5. Documents (2.9).** docs/09, ADR-021 and section 7.4 of SKP-V0 say that the rule holds for what the library reads and not for how a text is spelled, and name the spellings, `SETOF` with the others. `KNOWN-LIMITATIONS.md` says that parts written inside or after a date written like a call are ignored without a message, with an example; its words cover also a schema name before `date` in a call, and what stands round `DATE` in `TREAT`. All words are the advisor's, fenced after the build gates. The proposed docs/09 paragraph of 2.9 is not to be used as it stands: its clause on functions is true of the node and not of the text.

**6. Unchanged, and what would undo it (section 6).** Everything section 6 declares unchanged stays so. This amendment falls if a spelling of the table gives another node or other rows, if a dropped part is bound, run or opened, or if any text reaches more than `DATE '2024-03-15'` does. The last two are stop 1, and go to the human. So does a change to any of the three conditions of the approval (its item 4): the first stage of the check in front, the version of the bundled library, the parser's options.

**7. Block on sight (added to section 8).** 12. A reader of the filter's own text, beside the library's, that tells the spellings apart. 13. The first stage of the check moved, skipped or made to accept more than one `SELECT`. 14. A parser option set on a pool connection. T13 sees one that is in force when the lease is handed out; this item alone holds one set after that by a statement of any module, and a parser extension registered with the library. 15. Another version of the bundled library in the same pull request.

**8. The app (added to R3).** Apply `d >= date('2024-03-15') FILTER (WHERE zone = 'a')`; open the Table: ids 9 to 15.

**9. Sizes.** Tests about 90 lines more, and about 35 for T13; T13 stands in the test module of `engine/src/pool.rs`, its lines count as tests, and no product line of that file changes; doc lines in `engine/src/predicate.rs` about 10; documents about 15. The ceilings of section 7 stay; an overrun is class 8.

**10. Order.** P3 waits for step 1 as before. The three reports section 4 asks for are named by a later amendment, with P3's. Nothing starts before that.
