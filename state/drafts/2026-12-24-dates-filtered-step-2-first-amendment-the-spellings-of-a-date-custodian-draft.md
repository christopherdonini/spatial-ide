DRAFT, not in force: the first amendment of the form of dates step 2, drafted by the custodian for the advisor's word and for whichever reads the advisor orders. The form is governance/forms/engine/DATES-FILTERED-STEP-2-FULL-PREREGISTRATION.md. The text to append begins under the line.

REPORT PATH: state/drafts/2026-12-24-dates-filtered-step-2-first-amendment-the-spellings-of-a-date-custodian-draft.md

Open points for the advisor, not part of the text:
- O-1. `CAST('2024-03-15' AS SETOF date)` gives the approved node and binds (the reviewer's read, answer 2). The human's message names the three spellings, the same with a schema name, the call and `TREAT`; it does not name `SETOF`. The check cannot tell it apart. The draft puts it in the table as admitted and says that it is not named. Is it inside item 1 of the message, or does it go back to the human?
- O-2. The type inside `TREAT` loses its brackets and its number: `TREAT('…' AS DATE[])` and `TREAT('…' AS DATE(3))` are read as a plain date (the same read). The draft counts them under `TREAT` and as dropped parts.
- O-3. The three conditions of the reads: the draft holds the first by a test (T11) and the second by a test that names the library's version (T12). For the third, the parser's options, it has only a sentence in the block-on-sight list, because no option is set today and there is no one place to test.
- O-4. The sizes. The form's ceilings stay; the draft gives an estimate of what is added and says that an overrun is class 8.
- O-5. Who reads it before it is appended. The custodian proposes one narrow read by each gate, since the piece is security posture.

---

### Amendment 1 (class 9, scope addition: `state/directives/2026-12-24-the-humans-message-adv-2026-12-24-49-approved.md`)

**What it rests on.** The probe runs P1 and P2 (`state/consults/2026-12-24-dates-filtered-step-2-probe-runs-p1-and-p2-tester-report.md`) met stop 1 of section 6: a date written like a call gives the approved node. ADV-2026-12-24-42 sent it to the human, after two narrow reads (`state/consults/gates/2026-12-24-dates-filtered-step-2-a-date-written-like-a-call-narrow-read-architect.md` and the reviewer's beside it). The human approved ADV-2026-12-24-49, whose text is in `state/consults/`. Stop 1 is answered by it and stands for anything further. No code exists yet.

**1. The change (section 2).** No product line is added. `date_cast_text` stays as 2.1 has it: it judges the node, and the node is one for every spelling below. No code reads the filter's text to tell the spellings apart.

**2. What these words of the form now mean.**
- Section 0, the table, and C1: "exactly one construct" is said of the node that the library returns, not of the spelling.
- C5: a text written `date('…')` holds no written cast and no longer gets today's answer. It is one of the texts C5 excepts.
- Section 4, the row that holds `date('…')`: that text leaves the row and is admitted. `current_date`, `today()`, `make_date(…)` and `date_trunc(…)` stay refused.
- Section 4, the row on a schema before `date`: true for a cast and for a typed literal. In a call and in `TREAT` the schema is dropped unread, so one that does not exist is admitted.
- Section 4, the row with `x'…'::DATE`: the constant is a text to the library and has the shape of 2.1. It is refused by 2.2, with S1, not with the word `CAST`.
- Section 4 has three more ways to a cast node: a call named `date`, `TREAT`, and `interval('…')`, which is refused by its target.
- T1: `date('…')` moves from the refused texts to the admitted ones, and T10 holds it with the others.

**3. The spellings (added to section 4).** `D` is the text `2024-03-15`.

| Spelling | Answer |
|---|---|
| `DATE 'D'`, `CAST('D' AS DATE)`, `'D'::DATE`, in any case, quoted, with blanks or comments between | admitted |
| `CAST('D' AS main.date)`, `main.date 'D'` | admitted |
| `CAST('D' AS nosuch.date)`, `nosuch.date 'D'`, `CAST('D' AS pg_catalog.date)` | the node is admitted; refused by the binder |
| `date('D')`, `DATE ('D')`, `"date"('D')` | admitted |
| `main.date('D')`, `nosuch.date('D')`, `nosuchcat.nosuch.date('D')` | admitted; the prefix is dropped |
| `date(x := 'D')`, `date(DISTINCT 'D')`, `date(ALL 'D')`, `date(VARIADIC 'D')` | admitted; the word before the text is dropped |
| `date('D' ORDER BY nosuch)`, `date('D') FILTER (WHERE zone = 'a')`, `date('D') EXPORT_STATE` | admitted; the clause is dropped |
| `TREAT('D' AS DATE)`, `TREAT('D' AS nosuch.date)`, `TREAT('D' AS DATE[])` | admitted; what stands round `DATE` is dropped |
| `CAST('D' AS SETOF date)` | admitted; the human's message does not name it |
| each of the calls and `TREAT` with `2024-3-15` | refused, S1 |
| `date(d)`, `date(NULL)`, `date(20240315)`, `date(lower('D'))`, `date((SELECT 'D'))`, `date(x'…')` | refused |
| `date('D', 1)`, `date()`, `date(*)`, `date(?)`, `date('D' ORDER BY ?)`, `date('D') OVER ()` | refused |
| `time('…')`, `timestamp('…')`, `timestamptz('…')`, `datetime('…')`, `interval('…')`, `TREAT('…' AS TIMESTAMP)` | refused |

**4. Tests and mutations (added to section 5).**

| # | Test | File | Holds |
|---|---|---|---|
| T10 | `every_spelling_the_library_reads_as_the_one_date_is_admitted_and_its_neighbours_are_not` | `engine/tests/date_filter.rs` | the whole table of 3 through `AdmittedPredicate::admit`: for each refusal its variant, and for `ConstructNotAdmitted` the whole construct |
| T11 | `what_is_dropped_beside_a_date_never_reaches_the_rows_and_a_second_statement_is_refused` | same | over `write_date_column`: `d >= date('2024-03-15') FILTER (WHERE zone = 'a')` gives ids 9 to 15, the same as without the clause, and not 9, 11, 13, 15; the same rows for a clause that names an unknown column, an unknown function, and `read_csv` of a file that does not exist; `AdmittedPredicate::referenced_columns` names `d` alone. And a `FILTER` that holds a `PIVOT` without an `IN` list is refused by the first stage, before the walk |
| T12 | `the_bundled_library_is_the_one_the_date_spellings_were_read_against` | same | `SELECT version()` on a pool connection is `v1.5.5`; the message of the failure says that ADV-2026-12-24-49 item 4 sends a change of version to the human |

| # | Exact change | Red |
|---|---|---|
| M16 | `date_cast_text`: refuse a child whose `alias` is not empty | T10 (`date(x := 'D')`) |
| M17 | T11's own clause text changed so that the condition stands outside the call, `AND zone = 'a'` | T11, by its ids: shows that the ids tell a dropped clause from a kept one |
| M18 | `parse_and_children`: skip the test of the payload's `error` | T11, the `PIVOT` text, by the variant |

T8 stays as it is. Its oracle judges the node and forgives these spellings for the same reason.

**5. Documents (2.9).** docs/09, ADR-021 and section 7.4 of SKP-V0 say that the rule holds for what the library reads and not for how a text is spelled, and name the spellings. `KNOWN-LIMITATIONS.md` says that parts written inside or after a date written like a call are ignored without a message, with an example. All words are the advisor's, fenced after the build gates. The proposed docs/09 paragraph of 2.9 is not to be used as it stands: its clause on functions is true of the node and not of the text.

**6. Unchanged, and what would undo it (section 6).** Everything section 6 declares unchanged stays so. This amendment falls if a spelling of the table gives another node or other rows, if a dropped part is bound, run or opened, or if any text reaches more than `DATE '2024-03-15'` does. The last is stop 1, and goes to the human.

**7. Block on sight (added to section 8).** 12. A reader of the filter's own text, beside the library's, that tells the spellings apart. 13. The first stage of the check moved, skipped or made to accept more than one `SELECT`. 14. A parser option set on a pool connection. 15. Another version of the bundled library in the same pull request.

**8. The app (added to R3).** Apply `d >= date('2024-03-15') FILTER (WHERE zone = 'a')`; open the Table: ids 9 to 15.

**9. Sizes.** Tests about 90 lines more, documents about 15. The ceilings of section 7 stay; an overrun is class 8.

**10. Order.** P3 waits for step 1 as before. The three reports section 4 asks for are named by a later amendment, with P3's. Nothing starts before that.

---

*Filed by the custodian, who wrote it, (8334 bytes, sha256 8107a8c91dff71cfc45c5fe4ddefeac4bca34918cb5d34ba85a0fd61d63c13bf). It is a draft: nothing of it is in the form, and the five open points at its head are for the advisor.*
