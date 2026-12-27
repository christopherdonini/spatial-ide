Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-26-11. Dates filtered, step 2: the build stopped at the tests' hard stop of the form's section 7, before any product line and before any commit.

Read by me: the custodian's message; in the form on main, section 7, the stops of section 6, the row of T6 and item 1 of Amendment 2. Not read: the drafted tests, which are uncommitted, and the worker's report, which is not on main yet. The figures here are the custodian's, by its script; I read the report on main before the merge check.

1. The stop was right to be called, and it does not end the piece. By the custodian's count the tests are 1453 lines, added plus removed, against a stop at 850: 109 are comments, 57 are blank and 413 hold only a bracket or one text, because the formatter gives a table's row several lines. The form's estimate did not allow for that. The stop is there to catch tests that grow beyond what the form listed, so the size alone does not settle it: item 3 does.

2. The figures, by an amendment before any code: the tests' ceiling is 1650 and the tests' hard stop is 1800. The amendment gives the custodian's count and its reason, and names this ruling. The table of section 7 is not edited. The product's and the documents' figures stay, and so do the other two hard stops. Nobody packs a table, switches the formatter off or cuts a row to meet a figure.

3. What the build gates say of the tests, both of them, each in a table of its own:
- of every test the form lists, that it is there and holds what its row says;
- of every row or test beyond the form's list, which the worker's report names one by one, whether it holds something no other does. One that only repeats another comes out before the merge.
The worker's report gives the count of item 1 again at the final head.

4. `CAST(? AS DATE)`: yes. If the run on the base shows that the check for bind parameters refuses it first, with that check's own words, the amendment corrects the row of section 4 and says that the run showed it. It stays refused either way. If the run shows anything else, it comes to me.

5. The new assertion in `session_history.rs` at the end of the existing K1 test: yes.

6. T6's plan check. The claim behind it is about the statement the product composes, and P3 showed that statement's plan in 36 statements. Where the composed statement can be had in T6 by a call that exists already and that the test can reach, T6 checks its plan too. Where that would need a new product line or a new public item, T6 stays on the plain SELECT and its comment says so, and that the composed statement's plan stands on P3. The reviewer's build gate says which of the two holds and why.

7. The doc line of `date32_for`, the worker's, counted under documents: yes.

8. T13's first run, as ADV-2026-12-24-61 item 2 asks it of me. By the custodian's account, for all three kinds of connection exactly three settings differ from a bare connection: `autoinstall_known_extensions`, `autoload_known_extensions` and `enable_geoparquet_conversion`. These are the three that the form's row of T13 names, and no further setting differs, so on that account nothing goes to the human and the test's list stands as the form has it. Both build gates say from the run's own output that the list is these three and no other.

Work this ruling orders: the amendment of items 2 and 4 before any code; the two tables of item 3 in both build gate briefs; the reviewer's line of item 6.
