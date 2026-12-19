Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-19-26. The NaN containment's form gates, attempt 2, both FAIL: one Amendment 3 from the two proposals, and one ceiling.

Read by me, on main at 0a5aa045: in each gate's report of attempt 2, its verdict line, its findings and its proposed amendment whole; in the reviewer's, also its step on the ceilings; in the architect's, also its check of T12 part (i) and of T10's added assertion. That the form on main is the form as committed with my Amendments 1 and 2 after it, byte for byte: 446 lines, 48574 bytes. Not read: the gates' other steps and their scripts; the stream source's lines the gates cite for the batch counts.

1. **Both gates are right.** The fault both fail on is mine: Amendment 2 put item 2's assertion into T10 beside item 6's run of T10 on main, and I did not read the two together. Neither gate finds a fault in the planned code.

2. **The choices.**
   - T10 on main: the architect's item, with the reviewer's words that the left-out assertion is recorded as not compiling.
   - T9's bound: the architect's "plus two". Its reason stands unanswered: the producer checks the token before a send and not after, so a producer held at its last batch ends without the cancel. The reviewer's "plus one" was Amendment 2's own word, and a larger file costs the test nothing.
   - T12 part (i)'s bound: both gates give the same one.
   - Posture (d): the architect's sentence with the reviewer's last words.
   - The reviewer's four word fixes, on the comment's place, on step 4's removal, on the sentences the failed-RESET case reaches, and on R4's count: each taken as proposed.

3. **One ceiling, before any code.** Both gates read 360 for the engine's stream source as tight, and the reviewer shows why: the unit tests need a writer of their own. It reads 480; total 2,322 over 9 files. This is the amendment's item 8.

4. **What follows.** The fence at the end of this ruling is appended to the form's end, byte for byte, beginning with its empty line: 20 lines, 3374 bytes, by script. Then attempt 3 of both gates, narrow as attempt 2 was: each reads Amendment 3 with the form, says of each of its attempt-2 findings whether it is closed, reads the other gate's items for anything untrue or that cannot be built, and says the posture sentences and its two readings again. A finding that changes only words of the form, where both gates otherwise pass, comes to me as words and needs no fourth attempt.

5. **Nothing is built before both gates pass.**

Work this ruling orders: the amendment's commit; attempt 3 of both form gates.

````

### Amendment 3

Made after the two form gates, attempt 2, each FAIL (state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-gate-architect-2.md and state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-gate-reviewer-2.md), and before any code; no build, run or mutation outcome has been seen. A declaration before any code; no class of the template's list is claimed. The findings and most of the words are the two gates'; the choice between them, and item 8, are the advisor's (ADV-2026-12-19-26); none is the human's.

1. T10 on main. Amendment 2 item 2's assertion reads the dataset's fact through the accessor of §2.3, which main does not have, so T10 with that assertion does not compile on main. For R2 that one assertion is left out, with T1, T6, T11 and T12 (Amendment 2 item 6), and is recorded as not compiling on main; T10 without it is observed green on main. §4's "Main: green" for T10, §5's prediction for T10 and Amendment 2 item 6 are read of T10 without that assertion. M11 turns T10 red by that assertion, in R4.

2. The batch counts. `flush` checks the token before its send and not after, and `produce` returns `Ok` after its last flush, so a producer blocked sending its last batch ends its stream `Ok` after a cancel. T9's file therefore gives more batches under its filter than `MAX_QUEUED_BATCHES` plus two, the one batch its consumer takes before the cancel counted; Amendment 2 item 14's "plus one" reads "plus two". T12 part (i)'s file gives more batches under its filter than `MAX_QUEUED_BATCHES` plus one, so its terminal is `Cancelled` and its connection discarded in every order of the cancel and the producer.

3. §9 posture (d), as Amendment 2 item 9 reads it, also names the unit-test binaries of the engine, the kernel and frontends/shell/src-tauri, which link the code; the engine's runs T1, T6 and T9 to T12 and takes the path.

4. Amendment 2 item 10's last sentence reads: §2.7's comment of `produce` is both comments there that name that span: the one above the `PRODUCER_STARTED` mark and the one between `conn.prepare` and the `SQL_PREPARED` mark.

5. Amendment 2 item 4's second sentence reads: Its removal changes no row of a file whose stored boxes hold no NaN, and on any other file only the rows §2.10's item 90 fact names, and leaves no setting on a later lease, since item 3's undo then runs; only that first statement's plan would show it, and no test here reads a plan.

6. The sentences Amendment 2 item 5 says hold except in the case of a failed step-4 RESET also include: §3's "keeps today's plan", after the narrowing; §3's "that columns with no NaN are untouched", among what the advisor's Note needs; and §5's "the rows of every stream outside §2.10's In list", among the declared unchanged, where in that case only the rows §2.10's item 90 fact names can change.

7. §6's R4 runs M1 to M11, one rebuild and one narrow test run each.

8. (ruled before any code, on both gates' reading that 360 is tight and the reviewer's that the unit tests need a GeoParquet writer of their own in the test module; not class 8, no overrun exists) §7's ceiling for `engine/src/stream.rs` reads 480; the other eight files as Amendment 2 item 15 has them. Total 2,322 over 9 files. An overrun of any of them is class 8, as §7 says.
````
