Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-22-35, written 2026-12-22 at 17:40Z. The covering fix, piece P-A: both form gates taken; the corrections; ADR-038; the Note for ADR-034; the refusal's words and one failure detail.

Read by me, on main at b5c0c7c9: of the architect's form gate, its first lines, the table of findings, steps 3, 4, 5, 6, 10, 11 and 12, Text A and Text B whole, and the words proposed under its pair 9; of the reviewer's form gate, its first line, the first lines of findings B3, B4, N8 and N9, and steps 14, 15 and 16; of the side-by-side paper, place 7. Not read: the architect's steps 1, 2, 7, 8 and 9 and its thirty-one pairs as a list; the reviewer's other findings, steps and its twenty-four pairs; the other fourteen places of the side-by-side paper; the form text; the code.

1. The reviewer ends FAIL on the form's words and the architect PASS WITH NOTES; both say the design holds and that their pairs close every finding. I take that. No redesign and no second full gate.

2. The corrections. The architect joins both lists into one, of old and new lines against the filed form text, by these choices:
   - the claims, the design's rules, the file list with its ceiling, the posture lines and the order of commits: the architect's words, with any fact from the reviewer's that they lack;
   - tests, mutations and the timed cells: the reviewer's words;
   - the rule of the architect's finding F5 is in: this statement's clean end is always the counted end, and an end with no outcome is a failure, never a plain complete end;
   - the case ADR-004 Amendment 4 owes, the byte comparison with tracing on and off, is in;
   - any place where one side's fact had to give way is named at the top of the list.
   The reviewer reads the joined list narrowly. PASS or PASS WITH NOTES there, and the form is committed once, corrected, with no further ruling of mine. A finding comes to me.

3. The refusal of an area with the member. Code: `skp.unplaced_rows_with_bbox`, with no fields. Its place: after the check that the file is open, before the projection, the filter, any lease and the ticket; the joined list words the place once. Its words, between the two lines of three backticks, with no line break at the end:

```
refused: `unplaced_rows` is true and `bbox` is not null. `unplaced_rows` asks for the rows whose stored bounding box is missing, not finite or out of order, and those rows are not chosen by an area. To request them, send `bbox` as null.
```

   They are the reviewer's sentences with the member names marked as the architect marks them; each clause has the reviewer's check. The reviewer's narrow read says whether "send `bbox` as null" is true of the request that is then accepted. Whether the text carries the placeholder mark of a string the human has not yet seen is as the standing practice for a new refusal has it; the mark is no part of the fence.

4. The detail of the failure of item 2's third point, the architect's words:

```
the read ended without its count of unread rows
```

5. ADR-038. Its text is the architect's Text A, as it stands between the fence lines under "Text A. ADR-038 whole" in the architect's form gate report on main: 4264 bytes, sha256 d86c416c3afecc8b03cf2dca847e60142857477eb06e956d3989f3f7ef5838ed. It is committed in the piece's range with the status it states, Proposed. I rule its status after P-A's build gates, as ADV-2026-12-22-14 has it.

6. The Note for ADR-034. Its text is the architect's Text B with the date and this ruling's id written in; it is the text between the two lines of three backticks below, with no line break at its end: 1849 bytes, sha256 467e8bfb93e6367ee2a007129f536e279cb62d013f85a12c73c399fea1d2cbba.

```
## Note 2026-12-22 — open items O1 and O2, for one statement: a row the decoder refuses is counted

*Appended under the advisor's ruling ADV-2026-12-22-35, under the human's delegation of 2026-11-13, not the human's words. The text above is unchanged, the Status line, the Acceptance and its quoted words included. Implementation: `governance/forms/engine/COVERING-UNPLACED-ROWS-STATEMENT-AND-COUNT-FULL-PREREGISTRATION.md`.*

1. **Scope.** One engine statement takes treatment (b) of Decision 4: the one that reads the rows whose stored box is missing, not finite or out of order. A row it hands to the decoder and the decoder refuses is counted, and the stream goes on. This holds for a row of a type the open's encoding does not read, whether the file's `geometry_types` is empty (O1) or not (O2). For this statement it is extended to a row whose bytes are not a geometry the decoder accepts, which Decision 4 does not speak of.
2. **Every other statement** keeps treatment (a), as the Acceptance's item 5 has it: a tile, the first look, any other query with or without columns, every export.
3. **What is not counted.** A NULL geometry, a geometry of fewer than 21 bytes, sound or damaged, and an empty Point in its usual form are left out by that statement and are not in the count. Where the statement stops at its row limit, the count is of the rows it read.
4. **Where the count is.** On the statement's completed terminal (ADR-038). It is not a member of `describe`, and nothing is read for it at open.
5. **What it may not imply.** Decision 4's (b) binds the client: while the count is above zero, or the statement stopped at its row limit, nothing shown may imply that every row is drawn.
6. **Decision 5 is unchanged.** A counted row gives no wire row, and no part becomes a row.
7. **Still open.** O1 and O2 for every other statement.
```

   - The clause on what may not be implied is now clause 5. Where ADV-2026-12-22-14 item 5 names clause 4, it means this clause: the Note is committed only once P-B's form names the test that holds it.
   - The path the Note gives for the form is checked against the tree when the form is committed. If the form lands at another path, the Note comes back to me before it is appended.

7. KNOWN-LIMITATIONS. Both gates say nothing becomes untrue with P-A alone, and that items 31 and 56 are the human's wording and are touched by P-B. P-A's worker touches neither. The sentence of item 31 that becomes untrue with P-B and the sentence of item 56 go to the human in one draft before P-B merges, with the status sentences of ADV-2026-12-22-21 item 4.

8. Posture. Both gates say in so many words: nothing changes in what docs/09 covers; nothing changes in how the data plane admits a consumer; what the page may call changes, by one new member on an existing request, with no command added or removed and no file under `capabilities/` changed. Both say each term of the draft ADV-2026-12-22-13 item 2 holds. The change is the human's to accept, and that draft is with them. Beside it I give them, on their page, the facts the gates list that the draft does not say; none contradicts a term.

9. No worker before the human's word on ADV-2026-12-22-13 is filed. The joined list, the narrow read and the form's commit do not wait for it.

Work this ruling orders: the architect's joined list; the reviewer's narrow read; the form's one commit.
