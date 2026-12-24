Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-16. Dates, times of day and timestamps: the order, the runs, and what goes to the human and when.

Read by me, on main at 714fcac7bea1bac86d4b4c5044a6262ca11953dd: the architect's paper on dates, times and timestamps, whole. Not read: the ADRs and the code it names, the platform report it calls a lead.

The paper is a reading; nothing was run for it. It decides nothing, and this ruling orders no code.

1. The order. Dates before timestamps, and showing before filtering, as the architect recommends. Step 1 (a date shown as year, month and day in the Feature tab and the Table) and step 2 (a date filtered by one form of literal) are the node's first two pieces, class (a), placed behind the pieces already placed and built close together. Steps 3 to 6 are not placed.

2. The runs, now. Runs 1 to 5 of the paper's part 9, all in the engine, by one tester, in one test file made from main, in a free place behind the pieces in work: nothing committed or pushed, no dependency, nothing installed. The second writer is the bundled library's own `COPY`. Run 2 goes with them because the draft of item 4 needs it. Run 5 also holds the two filter forms of ADV-2026-12-24-15 item 5: a date literal and a function, each on a date column, with the refusal's text whole. Run 6, the shell's half, is made when the first form is drafted.
- If run 4 shows that a timestamp in seconds, a 64-bit date or the old 96-bit timestamp arrives as a bare whole number, that is a finding about today's app and comes to me by itself, at once.

3. What is mine, and what is not.
- The protocol literal: step 1 takes the next free one at its main-in, for the architect's reasons. It then stands under the rule of one piece at a time under `protocol/`.
- Plain text beside a date stays refused, as the note of 2026-09-30 has it. The sentence that shows the admitted form is mine to rule at step 2's form. Admitting plain text would reverse what the human accepted, and I do not propose it.
- The widening itself. The human named dates as the next type on 2026-09-14, and ADR notes are mine under the delegation. But the decision text they accepted says that dates stay refused, the paper asks whether the delegation covers the note, and a doubt about what the delegation covers is not mine to settle. The human is asked, in the draft of item 4, which needs their word in any case.
- Step 2 changes posture (a) by the paper's own reading: one form of cast passes the predicate allowlist of docs/09. Security posture is the human's, so step 2 is theirs to allow.
- Step 1 makes one sentence of the human's incomplete, the refusal that lists the supported types. A change to it is theirs.
- How timestamps and times of day are shown is the human's: it is the reason ADR-023 gave for refusing them.

4. One draft for the human, not now. It is written when runs 1 to 5 are reported and the architect has turned part 3 of its paper into the note's substance with those results. It asks, once:
- that date columns are shown, with the supported-types sentence gaining dates and nothing else;
- that a filter may take a date literal in the one form, as a named change to the allowlist of docs/09;
- how a timestamp and a time of day are shown, in the architect's substance: the type crosses unchanged, no zone word where the file has none, an instant marked as UTC, a column whose stored digits cannot be carried refused by name, a stored extreme never shown as a date.
Until the human answers, no form of steps 1 to 6 is committed. The form of step 1 may be drafted and gated meanwhile; it is not held for a slot.

5. For step 1's form, from the paper, each as a block on sight:
- a date never enters a version-1 bundle: the arm in the publish path is in the same step;
- no placeholder text reaches the window: dates are excluded by name from the filter until step 2, and today's sentence stays byte for byte;
- the Feature tab's sentence on fields not shown is not touched;
- the text is made from whole-number arithmetic in the one function both places use, with its own test for days before 1970.

6. For the form of the duration's unit, noted from part 8: the describe row's new member is not named so narrowly that a zone's name would later need a second one. That form's gates say whether it is so.

7. The plan's node for dates takes steps 1 and 2 as its first pieces, with the line that they wait for the human's word of item 4.

Work this ruling orders: runs 1 to 5 by one tester in a free place, with the report to me; after it, the architect's note substance for the draft; the plan's lines of item 7. The draft for the human is mine and follows the report.
