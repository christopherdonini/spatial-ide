REPAIR B, a failed load says its cause, at 0158ad4acb3630fe78bbda0afb99da24b52f401d: both build gates joined for the advisor, by the custodian

Both gates end PASS WITH NOTES, no finding blocks, and both sign every clause of LF-1 and LF-2. This paper lists the places that wait for a fence and says, for each, where the two gates agree, where they differ in fact and where only in wording. The texts themselves stand whole in the two reports; nothing is copied here but what is needed to tell them apart. Paraphrase unless marked verbatim. The custodian ran nothing for it.

- The architect's report: state/consults/gates/2026-12-25-a-failed-load-says-its-cause-build-gate-architect.md, sections 6.3 to 6.6 and the findings.
- The reviewer's report: state/consults/gates/2026-12-25-a-failed-load-says-its-cause-build-gate-reviewer.md, section 7 and the findings.

## 1. The texts to fence

| Place | They agree | They differ |
|---|---|---|
| Item 113, first paragraph | The same three sentences of the item fall: that neither the strip nor Problems lists the failure; that only a changed or unwatched file makes the strip speak; that a failed first load is told only in the session log. | **In shape.** The architect replaces the paragraph from its second sentence on and quotes LF-1 and LF-2 whole. The reviewer changes three places and adds one paragraph that describes the two sentences without quoting them. |
| Item 113, when a code may be told again | Once for each code; a new first load makes it possible again. | **In fact.** Architect: until a new first load "starts", with the addition that one that is then refused counts too. Reviewer: until the app "asks for" one, because its probe P8 saw a new look refused at the query and the code told a second time. Both describe the same code; "asks for" needs no addition. |
| Item 113, bullet 3 | The clause on the session log falls. | **In fact.** Architect: the failure is told in the strip or in Problems until its report goes. Reviewer: the same, unless the code was already reported since that load was asked for, and the log has it in every case. The second covers a case the first leaves out. |
| Item 113, bullet 4 (Cancel) | True as it stands. | The architect adds one sentence, that the strip says so if the load then fails. The reviewer asks for no change and says the strip does tell it. |
| Item 113, the file that changed | The strip says that instead of the report (items 23 and 57). | Architect: the app ends the session. Reviewer: then the status bar says nothing of loading. |
| Item 113, exports | The architect alone: no text of the item may say that an export stops at a feature that is too large, since an export carries other columns (item 59). | The reviewer's paragraph speaks of loads only, so it does not say it. |
| Item 107, one clause after its sentence on the same row stopping it again | Both propose it, with the same content. | "until a new first load starts" against "until the app asks for a new first load". |
| ADR-028, the dated note | The same sentence of the note on a failed first look becomes untrue; three lines in the pattern of the notes before it; ADR-006 class 1, no wire change, no performance claim; the same condition to reopen. | Heading and extent. The architect's also says when the report is raised (before a plan, after one, after a Cancel that left the look running), when it goes, that a tile refused before its stream starts is told only in the log, and that a report can stand beside the complete sentence. The reviewer's says that the end of the session keeps its own block and that the status sentence still advises a pan or a zoom over such a row. |
| The walkthrough's new Part | Two files, broken in the first and in the last row; the same acts: the report, Dismiss, the open again, Apply and Clear, a pan over the same row. | **The letter:** AP is the next free one on main; the architect's AO is a stand-in and is taken. **The files:** the architect uses them where the generator writes them; the reviewer copies them into a new scratch folder first. **The rows:** five against four; the reviewer puts Dismiss and Problems in one row. The architect asks in the result log for the wording the human wants in place of either sentence, or "keep". |

## 2. The walkthrough's row AN3

Both gates find it, and the form did not foresee it: after AN2's Clear the strip shows the load's report, the report comes before the lines of a save, so the saved line stands in Problems alone and the row waits for something that never comes. Two ways out are proposed:
- **The reviewer:** the step begins with a Dismiss of the report; the rest stays as it is.
- **The architect:** the report stays; the step clicks the button that ends in `more in Problems` and reads the saved line there.

No ruling has named this row yet, and it is not the human's wording. The reviewer's leaves the row's expected outcome as it stands.

## 3. Comments and records, no behaviour

| What | From | Words given |
|---|---|---|
| `candidateArmSession.ts`, the manager's `onTerminal`: the comment names a rule 8 of ADR-010, which has seven; the one meant is rule 7 | architect, D-4 | yes |
| the same file, the doc comment of `failedCoveringTerminals`: the look's failure is now also told to the App | architect, D-5 | yes |
| the same file, the comment of `tellLoadFailure`: it leaves out an end of the session that only the App knows | reviewer, D5 | yes |
| two new tests without a recorded mutation near their names: the second test LF-U1 and the second V1 test. The reviewer made the mutation for the second V1 test and saw it red; the one for LF-U1 is the recorded one, seen red | reviewer, check 9; architect, D-6 | one comment line for each |
| `App.tsx` holds the same slip on rule 8 in two places the piece does not change | custodian's search | none; not of this piece |
| Section 7: the unit tests are 823 lines against at most 800 and a stop at 1000; the two comment lines above make them 825. Class 8 in the closing amendment | both | the custodian writes it |
| Fourteen files, not the thirteen of the worker's first line; the pull request's body says fourteen | both | the custodian writes it |

## 4. For a later piece

- **LB7** is owed by the covering piece (P-B), not here: the covering half is in neither the base nor main. The architect's section 5 lists what that branch must do when it takes this piece in.
- **The covering statement's own failure:** by that form it shows the status bar's sentence with no cause on the screen. The architect leaves it to a later ruling.
- **The engine's messages that carry a placeholder mark** can now reach the strip; they wait for the human's sight, as ADV-2026-12-24-53 has it.

## 5. What the custodian asks the advisor to fence

1. Item 113 whole or by its places; item 107's clause; ADR-028's note; the new Part AP; row AN3.
2. The three source comments and the two mutation comments, or a word that the gates' words go in as given.

Then one commit of words and comments by a worker; main is taken in, because KNOWN-LIMITATIONS.md has changed since this branch's base; the reviewer reads that narrowly; then the closing amendment and the merge request. The merge of this piece is what the build of the Cancel piece waits for.

REPORT PATH: state/consults/2026-12-25-a-failed-load-says-its-cause-both-build-gates-joined-for-the-advisor.md

---

*The custodian's own paper, (7391 bytes, sha256 b65a205b3648a08f962952826ebdf96224a8afecac903968a321addc90ad7d85); the two gates' reports are the source, and where this paper and a report differ the report stands.*
