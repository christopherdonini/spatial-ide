DATES FILTERED, STEP 2: both build gates joined for the advisor

At `e2478df1822edc5366c832f2faa27ddf69752a63`, range from `3eca28ce166873faad51bc73feff73bc5542907c`. The architect: PASS WITH NOTES. The reviewer: PASS WITH NOTES. Blocking findings: 0 and 0. Below, "A" is `state/consults/gates/2026-12-26-dates-filtered-step-2-build-gate-architect.md` and "R" is `state/consults/gates/2026-12-26-dates-filtered-step-2-build-gate-reviewer.md`.

## 1. What both gates say alike

- No text reaches more than the one construct. The architect by reading; the reviewer by reading the bundled source and by running 170 texts of their own.
- The three conditions of the human's approval hold, and none changes. Nothing goes to the human.
- Posture (a) changes, as approved; (b) and (c) change nothing.
- The strings S1 to S3 stand byte for byte. The day check agrees with a second way over 3652059 days. The mutations of the form are red as named, 19 of 19.
- T13's list, from the run's own output, is the three settings and no other, for each kind of connection.
- Beyond the form's list neither gate finds a test that only repeats another, so none comes out.
- Product lines are 239: over the ceiling of 205, under the hard stop of 240. One more line stands before the stop, so nothing below asks for a product line.

## 2. For your ruling: the texts. The gates differ

A writes whole texts, W1 to W5 (its answer 7). R writes one paragraph for docs/09, one sentence for the two protocol places, and one paragraph for item 112 (its check 10). None is the human's wording.

| Place | A | R | Where they differ |
|---|---|---|---|
| docs/09 | W1, 1565 B, 1c2bf98c7b5e | 1310 B, 33cab645aa34 | R ends: "An admitted predicate reaches no function, file, table or setting that it could not reach without this construct." A calls that sentence wider than the approval, and W1 ends with the three conditions and "is no proof over all texts". R names the two ceilings here; A names them in W2 |
| ADR-021, a note at its end | W2, 1235 B, 1573599aa071 | one sentence, 381 B, ae38709d1c40 | W2 says what the sentence says, and also which earlier notes hold no longer, and what a date is compared with |
| SKP-V0 7.4 | W3, 785 B, a6fc6873b34f, in place of two sentences of the proposal | the same sentence of 381 B, added | W3 says also what a schema name before `date` does in a cast |
| SKP-V0 7.3, 7.5 and 8 | the form's proposals as they stand | true | nothing |
| item 112 | W4: the title, four places, and a new paragraph of 1021 B, 74322b222f9c | a paragraph of 424 B, ca2c51d421a7 | both name the dropped parts with the same example. W4 also covers the two places of R's finding D3 |
| `engine/README.md` | W5: "the filter takes a date column, beside a date written as `DATE '2024-03-15'` (ADR-021's note of <date>), and leaves a dictionary out by name." | "the filter takes a date column and compares it with a date or with NULL alone (ADR-021's note on dates in a filter)" | W5 keeps the part on dictionaries and does not name NULL or two date columns; R's words do the reverse |

The bytes and the first twelve digits of the sha256 are of the quoted text alone, without the mark at its start and without a newline.

**What I would take:** W1 to W5. In docs/09 the narrower end is the safer one, since the approval itself says that reading and runs are no proof. For W1 and W3, on a schema name in a cast: the test T10 has `CAST('2024-03-15' AS main.date)` admitted and `CAST('2024-03-15' AS nosuch.date)` refused by the binder.

**One clause of W4 stands on a probe alone:** "a date written as plain text is refused, and the message shows the form to use", for a text that is no date, such as `d > 'abc'`. Point 3 (d) gives it a test.

**A sentence of W4 waits for a run.** The *Confirmed* part is to name the run of the app, R3, which comes at the final head. See point 6.

## 3. For your ruling: four small changes to tests

No product line. The tests stand at 1504 of 1650; these are about 14 lines.

| | Change | From | Why |
|---|---|---|---|
| (a) | a row in T11: `1=1); SELECT 1 WHERE (1=1` answers `NotASingleExpression` | R, E1 | no test names two `SELECT`s in one text. With the count line weakened the four suites R ran stayed green; by reading, the comparison of the two sentinels still refuses such a text. It is condition 1 of the approval |
| (b) | the campaign's `is_written_date` also asks that the text does not begin with a hyphen | R, E2 | the oracle would forgive an admitted `-949-07-11`; the product refuses it. The list, the seeds and the counts are not touched |
| (c) | six rows of T1 assert the whole construct | A, finding 6 | they assert less than section 4's row says |
| (d) | a row in T1: `d > 'abc'` answers S2 | A, finding 7 | the probe P2 alone shows it today |

**What I would do:** take all four in one commit, with the comment lines moved that keep five new tests from being paired with their mutations by `scripts/plan/verify-mutation.mjs` (A, finding 9, says none is needed; no workflow runs that check). The row in (a) has not been run. If it is answered in any other way than a refusal, that is stop 1: the work ends and it goes to the human through you.

## 4. For your ruling: one text's words changed (R, E3)

On a file with a date column, `zone > 5` is refused as before, by the same code. The library's own excerpt inside the message ended `CAST(NULL AS UBIGINT...` and now ends `CAST(NULL AS DATE...`, because the date column joins the statement the app gives to the binder and sorts first. No value of the file is shown.

By the letter this meets sight 8 of the form ("An existing refusal's text changed for a filter without a date") and is an exception to claim C5. R does not block on it; A's list has sight 8 clear and does not name the case. It follows from what section 2.4 orders. **What I would do:** no change of code; the closing amendment names it as C5's one exception. The word that sight 8 does not stop the piece is yours.

## 5. For your ruling: two older sentences in the code

Both are older than this piece, and both are over the hard stop here.
- The doc of `referenced_columns` names one product caller of two (both gates; each gives words).
- The doc of `bind_admit` says "every column", which is not so where no column can be filtered (A, finding 5).

**What I would do:** the next piece that changes `engine/src/predicate.rs` takes both, with A's words, and the plan says so. The same line of the plan holds A's finding 8 for steps 3 to 6: a new column type that gets an `EngineType` passes `type_of_division` and the first rule of `is_admitted_comparison` without a word.

## 6. The order from here

1. The commit of tests (point 3), then the suites of the engine again.
2. The commit of documents with your fences, and ADR-021's note as its own commit.
3. The pull request, as a draft. Main is taken in: this piece shares `KNOWN-LIMITATIONS.md` with what has merged since.
4. The reviewer's narrow read of everything after `e2478df18`: the tests by a run, each clause of the texts by the tables of both gates.
5. R3, the app, by the tester at that head, with the row of Amendment 1 item 8.
6. The sentence of item 112 on that run, as a last commit of one line. **Your word is needed here:** the form asks for R3 at the final head, and this line can only be written after it. I would take the run's head as the final head for R3, when a script shows that the last commit changes that one line and nothing else.
7. The closing amendment: class 8 for the product's 239 lines; the line of record on `CAST(? AS DATE)`, which is refused as a bind parameter (T1 holds it); C5's exception; and the pin that says the removed test's claim in the form of step 1 is superseded.

## 7. Two things said plainly

- **A project saved with a date filter and opened in an earlier build.** Both gates name it: the earlier build refuses the condition and marks it as not applied to the map. That is said only in the form. A says that words for a user need a read of the released build first. I would leave it in the form until a release that holds this step is prepared.
- **The shell's suite did not run in the gate.** The checkout has no installed packages and the gate may not install. The range changes no file of the shell. The pull request's own checks will say what ran.

REPORT PATH: state/consults/gates/2026-12-26-dates-filtered-step-2-both-build-gates-joined-for-the-advisor.md

---

**The custodian's paper for the advisor's ruling on the texts, four small changes to tests, one changed message and two older sentences. It decides nothing.**
