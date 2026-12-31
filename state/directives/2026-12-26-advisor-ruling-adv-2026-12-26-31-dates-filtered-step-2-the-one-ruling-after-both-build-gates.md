Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-26-31. Dates filtered, step 2, at e2478df1822edc5366c832f2faa27ddf69752a63: the one ruling after both build gates. The texts, four changes to tests, sight 8, two older sentences, and the head of the app run.

Read by me, on main at dbc8fa0e10010aea3ba9aca9c1d40eeca9ccda0f: the custodian's joined paper, whole; the architect's build gate, whole; the reviewer's build gate, whole; the form's sections 6 to 9 and the headings of its amendments. I hashed the four texts W1 to W4 below myself, as the architect's gate gives them; each has the bytes and the hash the paper gives. Not read: the diff, the tests, the worker's report, the library's source, the form's section 2.9 as proposed.

Both build gates end PASS WITH NOTES with no blocking finding. Each says that no text reaches more than the one construct and that the three conditions of the human's approval hold; each says of posture: (a) changes, as the human approved in ADV-2026-12-24-25 item 3 and ADV-2026-12-24-49, (b) changes nothing, (c) changes nothing; each says that nothing goes to the human. Stop 1 of the form is not met.

1. The texts: the architect's W1 to W5, as the custodian advises. The reviewer's last sentence for docs/09, that an admitted predicate reaches no function, file, table or setting more, is not taken: the architect's gate holds it for wider than the approval, and the human's approval itself names three conditions. Where a text holds the mark of a date, the date of the commit of documents goes in, by `date -u`; the bytes and hashes below are with the mark as written.

W1, docs/09, at the end of "Predicate admission", 1565 bytes, sha256 1c2bf98c7b5e3e7576c58de633e4fd64f42a1d7d84dd261904c1201cb74c9ac8:

```
*Dated note, <date>.* One construct joins the predicate allowlist, by the human's approvals of ADV-2026-12-24-25, item 3, and ADV-2026-12-24-49: a cast of a text constant to a date, as in `DATE '2024-03-15'`. The text is four digits, two and two, joined by hyphens, with a year from 0001 to 9999 and a day that exists. The engine decides by the node that DuckDB's parser returns and by the constant in it, before the predicate is bound, and not by how the text is spelled. The parser gives the same node for a schema name before `date`, for the date written like a call, as in `date('2024-03-15')`, for `TREAT('2024-03-15' AS DATE)` and for `CAST('2024-03-15' AS SETOF date)`, and all are taken; no function is looked up for them. In some of these spellings the parser drops a part of the text: a schema name before `date` in a call, words and clauses inside or after the call, what stands round `DATE` in `TREAT`, and `SETOF`. A dropped part is not in the tree, so the walk does not see it; it is not bound, run or opened. Every other cast stays refused, `TRY_CAST` among them, and so do every other function call outside ADR-021's two sets, every subquery, and plain text beside a date. These rules hold of the tree, not of the spelling. That nothing more becomes reachable rests on three conditions: the first admission stage stays in front, the bundled DuckDB stays v1.5.5, and its parser's options stay as they are. It rests on the library's source and on the texts that were run, and is no proof over all texts. A change to any of the three goes to the human.
```

W2, ADR-021, a dated note at its end, as its own commit, 1235 bytes, sha256 1573599aa07175c6711768270c7064de5024e2a6c347778303b6974028eaa3aa. Its heading follows the form of that file's last note, with the date of the commit and the words "a filter takes a date column, beside a date written in one form":

```
1. The construct list of decision 6 gains one form of cast, the one that docs/09's note of this date names. The two function sets stand. The refusal of every other function call and of every subquery holds of the tree that DuckDB's parser returns, not of the text: beside a written date the parser drops some parts, which docs/09 lists, and the walk does not see them. The depth ceiling does not see a dropped part either; the byte ceiling counts it, and a bind parameter in one is still refused. 2. `Date32` columns join the filter's namespace. The Note of 2026-12-25 above holds no longer, its last sentence on the Note of 2026-09-24 included. Of ADR-023's Note 2026-12-25, item 2, the part that keeps a date out of the filter holds no longer; its parts on Colour by and on export stand. Dictionary-encoded columns stay out, whatever their value type. 3. A written date may stand where a literal may, also as a member of an `IN` list, but not as a pattern of `LIKE` or `ILIKE`. 4. A date is compared with a date or with NULL and with nothing else; two date columns can therefore be compared. Arithmetic, division, `LIKE` and `ILIKE` over a date are refused. 5. No code, field or `reason` value is added, and the dialect string stays.
```

W3, SKP-V0 section 7.4, in place of the two sentences of the form's proposal that the architect's gate names, 785 bytes, sha256 a6fc6873b34fa41aa1938957b285ef327c1d257fff7f1c3d9294fbd9a7498aaf:

```
The parsed node is checked, not the spelling. `DATE '2024-03-15'`, `CAST('2024-03-15' AS DATE)` and `'2024-03-15'::DATE` give that node, and so do a date written like a call, as in `date('2024-03-15')`, `TREAT('2024-03-15' AS DATE)` and `CAST('2024-03-15' AS SETOF date)`. A schema name before `date` is dropped unread in a call and in `TREAT`; in a cast the binder refuses one in which it finds no such type. The parser also drops words and clauses inside or after the call, what else stands round `DATE` in `TREAT`, and `SETOF`. A dropped part is ignored and no message says so. The refusal of every other function call and of every subquery therefore holds of the parsed tree, not of the text. A dropped part counts toward `skp.filter_too_long` and not toward `skp.filter_too_deep`.
```

The form's proposals for SKP-V0 7.3, 7.5 and 8 go in as they stand in the form; both gates sign them. The notes stand where the architect's gate places them: after the last dated note of 7.3, 7.4 and 7.5, and at the end of section 8.

W4, item 112 of `KNOWN-LIMITATIONS.md`: every change of the architect's answer 7 under "W4" is taken as written there: the title, the places of the first and third paragraphs, the two places under *Confirmed*, the three places of the source comment, and the new paragraph after the first, 1021 bytes, sha256 74322b222f9c9833fa4ccd03e7b9ef9f4cdd02cd655694a6d1e7063d93c5aaa2:

```
A filter can compare a date column with a date written as in `d >= DATE '2024-03-15'`: four digits, two and two, a day that exists, years 0001 to 9999. Compared with a date column by `=`, `<`, `>` and the like, by `BETWEEN` or by `IN`, a date written as plain text is refused, and the message shows the form to use. A function, as in `year(d) = 2024`, is refused. The database library inside the app reads a few more spellings as the same date, among them `date('2024-03-15')` and `TREAT('2024-03-15' AS DATE)`. Beside a date written like that it ignores some parts, and the app gives no message: a schema name before `date` in a call, words and clauses inside or after the call, and what stands round `DATE` in `TREAT`. So `d >= date('2024-03-15') FILTER (WHERE zone = 'a')` filters as `d >= date('2024-03-15')` does, and the condition on `zone` is not applied. Write `d >= DATE '2024-03-15' AND zone = 'a'`. A card with a date condition is used on its own (item 45); to join it with others, write them as one condition.
```

The sentence and the source comment of the form's Amendment 2, item 4, on the first 32 columns, go in as that amendment has them; both gates sign each clause.

W5, the last clause of "Attributes" in `engine/README.md`, as the architect's gate gives it, with the date filled in.

2. The narrow read of step 4 below signs each clause of W1 to W5 as it stands in the files. I ask it one thing by name: whether, in W1, "and all are taken" holds of a cast with a schema name before `date` in which the binder finds no such type, which W3 says is refused. If it does not, the read gives the words and they come to me.

3. The four changes to tests, (a) to (d) of the paper's point 3: all four are taken, in one commit, with the comment lines moved as the custodian says. No product line. The row of (a) has not been run. If it is answered in any way but a refusal, that is stop 1 of the form: the work ends, nothing is repaired, and it comes to me for the human.

4. Sight 8. The reviewer finds one refusal whose text changed for a filter without a date: on a file with a date column, `zone > 5` is refused as before, by the same code, and the library's own excerpt of the statement inside the message now names `DATE` where it named `UBIGINT`. Sight 8 does not stop the piece: the cause is what the form's section 2.4 orders, the changed words are the library's and show no value of the file, the reviewer does not block on it, and no string of the app changes. This is said in a dated amendment of the form, written now and before the commit of tests: sight 8 is met by the letter in this one text, with the cause, and claim C5 is read with this one exception. No code changes for it.

5. The two older sentences in `engine/src/predicate.rs`, the doc of `referenced_columns` and the doc of `bind_admit`: not in this piece, which stands one line before its hard stop. The next piece that changes that file takes both, with the architect's words, and the plan says so. The same plan line holds the architect's finding 8 for steps 3 to 6.

6. The order from here, as the paper's point 6 has it: the commit of tests and the engine's suites again; the commit of documents and ADR-021's note as its own commit; the pull request as a draft, with main taken in; the reviewer's narrow read of everything after e2478df18, with a verdict, the tests by a run, the clauses by the tables of both gates, and posture (a), (b) and (c) in so many words; then R3.

7. The head of R3. The form asks for R3 at the final head, and the sentence of item 112 under *Confirmed* that names the run can only be written after it. The head at which R3 ran counts as the final head for R3 when a script shows that the one commit after it changes that one line of item 112 and nothing else. The amendment of item 4 says this too. The sentence is drafted from the tester's report, the reviewer signs it against that report in one line, and it comes to me for the fence.

8. The closing amendment holds: class 8 for the product's 239 lines against 205, section 7 not edited; the line of record on `CAST(? AS DATE)`; C5's one exception; the superseded pin in the form of step 1. The pin is on main before the pull request's checks are read.

9. A project saved with a date filter and opened in an earlier build stays said in the form alone. It is on my list for the release texts of the first release that holds this step.

10. At the merge check the macOS job is owed, since the piece changes Rust files; and the shell's suite, which no gate ran, is read from the pull request's own checks.

Work this ruling orders: the amendment of items 4 and 7; the commit of tests; the commits of documents; the draft pull request with main taken in; the narrow read; R3; the one-line sentence with its signing; the closing amendment; the plan line of item 5.
