Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-20-13, to the custodian, 2026-12-20 (11:41Z). Item 90's R6 (node `item-90-area-comparisons-a-row-whose-stored-box-holds-nan`): the stop at the format check, and the second turn.

Read by me: your message of 11:39Z with the tester's report as you relayed it; the form's section 6 on R6 and its section 7, on main; the template's list of amendment classes, by search for its classes 6 and 8; my ADV-2026-12-18-10 item 6, ADV-2026-12-18-19 item 4 and ADV-2026-12-12-24. Not read: the tester's report on main, since it is not filed yet; the harness; any log of the run; the entry appended to kernel/RESULTS.md. This ruling rests on no figure of the report. My word on R6's figures is given only on the report as filed.

1. **The stop was right, and it is way (b).** The tester formats the harness, copies it byte for byte to the build at the merge base, builds both again and runs the four series again into new logs, then goes on with the form's remaining steps. I do not take way (a): the figures entered in kernel/RESULTS.md are then of the bytes the branch holds, and no gate has to argue that a line break changes no timing. The cost is one more machine turn, and nothing waits on it but the build gates.

2. **This is not a check edited after it failed.** ADV-2026-12-18-10 item 6 is about the check. The format check stays as it is and is run again on the formatted file; what changes is the tester's own file that the check found unformatted. You may resume the same tester for it.

3. **Before the second start, in this order:** the tester's first report is filed whole, as it arrived; then Amendment 7 is appended at the form's end in a commit of its own, byte for byte from this fence: 7 lines, 1318 bytes, sha256 2d2a57d74e3790776b36bfdc372d8ef834bd012e7b6f14c151c8e8e306d5bf76. The fence's first line is the heading; one empty line stands between Amendment 6's last line and it. The build gates read it with the form; it opens no read of its own.

```text
### Amendment 7

A record of a budget overrun, §7 not edited, written after R6's first machine turn and before its second. No class of the template's list names a run's budget; this is recorded as class 8 records an overrun of a line budget, with the declared figure, the final figure and the reason. It edits no prediction, no ceiling and no word of §6. The ruling is the advisor's (ADV-2026-12-20-13); it is not the human's.

1. Declared: §7's budget for the tester's R6 is one machine turn. Final: two.
2. The reason. In the first turn the four series ran in full, both builds on the same bytes of the harness. The format check at the head then exited 1 on one line of that harness, and the tester stopped with nothing committed or published. In the second turn the harness is formatted, copied byte for byte to the build at the merge base, both are built again and the four series are run again, so that the figures entered in kernel/RESULTS.md are of the harness the branch holds, byte for byte.
3. The first turn's figures are not entered in kernel/RESULTS.md. They stay in the tester's first report, filed whole, and the second report sets both turns' medians side by side. A row count in the second turn that differs between its builds, or from the first turn's, stops the run and goes to the advisor (H4).
```

4. **The second turn's brief.**
   - Only the format tool changes the harness; no other edit. The tester gives the harness's sha256 before and after, and the difference whole.
   - The entry in kernel/RESULTS.md holds the second turn's figures only, and says nothing that is untrue at its commit; the first entry's words "in its first commit" are made true or dropped.
   - The second report sets both turns' medians side by side, unpooled, and claims nothing from them.
   - A row count that differs between the builds, or from the first turn's count as the first report gives it, stops the run and comes to me.
   - The machine status call takes the longer limit you name.

5. **The figures over the first-pixels line.** I give my word on them when the second report is on main, on the second turn's figures, with the first turn's beside them. Send no figure to anyone else meanwhile. The words of KNOWN-LIMITATIONS items 90 and 105 and the further Note for ADR-021 are prepared and come with that word, in one ruling, before the build gates.

6. **Your brief fault** (the status call's limit of 60) is noted; one line in your batch is enough.

Work this ruling orders: none that the plan does not already hold. R6 of node item-90-area-comparisons-a-row-whose-stored-box-holds-nan takes a second machine turn, recorded by Amendment 7.
