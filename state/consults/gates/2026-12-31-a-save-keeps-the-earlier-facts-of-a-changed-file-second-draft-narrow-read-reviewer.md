VERDICT: FAIL — the second draft, form cde298d2, read at main 0832f1d21: the design holds and my twelve findings are closed, but the new sentence of section 15 tells the human that their line goes in one case, and it goes in two.

REPORT PATH: state/consults/gates/2026-12-31-a-save-keeps-the-earlier-facts-of-a-changed-file-second-draft-narrow-read-reviewer.md

One finding blocks (F1). It is one sentence, not the human's wording, and the words are below. The case left out is harmless. No code changes, and by AUTONOMY section 31 the words can go in without another read. Everything was read; nothing was run.

## Answers

**1. My findings.** F1 to F12: closed. A rest of F12 stands in the form's first line (F2 below).

**2. The 23 places.**
- Untrue: section 15 (F1); row 18 in one mixed case (F4).
- True but incomplete: row 13 (F3); row 22 and section 5 (b) (F5); K5, whose added half has no mutation (F6); section 12's neighbour row, which the size table did not follow (F7).
- Right: row 4, row 24, "All cards are one filter", 3.1, `answerSteps`, `coloursUnanswered`, L1 and its "Untrue when", the "Yes" column's tests, section 5's two last rows, the Recover offer, the saved-here mark, section 7's items 2 and 3, item 132, the walkthrough row, item 76, the 16 tests, E-KEPT.

**3. "While the line still stood": not exact, by two rare paths. It is good enough for all three places.**
- *Facts kept, no line.* The saved Colour by was not restored (O-18), or its style was not shown. The kernel's part for colours is then open and the shell's is not. A new match comes without a written step: its step was refused, or Recover brought it. The save keeps the facts and no L1 stands for that match. If the earlier file is then put back, the next open is silent. It needs two unusual things in one session. I would name it in row 22 and in the comment of `earlier_kept` (F5), not in the human's sentence or in item 132.
- *Line stands, facts not kept.* The step was written and its reply is still under way, or was lost. The save writes current facts, so S10 comes after the earlier file is put back. That is an error on the safe side.
- *Wider than row 13, and rightly:* the line also stands when the only part was changed and its step was refused. Item 132 and section 15 cover that; row 13 does not (F3). Item 3 of section 7 stays true, because it names a condition and does not say "only", and item 1 asks for a recorded step.

**4. The table against the four situations.**
- *Recover:* row 18 is untrue when the file held one part and Recover brings the other (F4). All other rows hold.
- *Earlier file put back:* rows 1 and 9 become silent, rightly, and row 13 says so. Row 22 needs F5. Row 3 is silent then, as today.
- *One part only:* row 7 holds. With a written step the save writes current facts, so S10 still comes after a put-back.
- *Refused step:* row 10 holds; row 13 needs F3. Row 2 assumes that the filter is applied to the map. If it is not, the press leaves L1 standing; 3.5 and A4 say so.

**5. Tests and mutations.** Each named mutation still turns its test red. The count is 16: five K, four U, five A, C1, P1. No changed row needs a new test, since the open ones behave as named and section 5 says "none". The list of what no test holds is not complete: F6.

**6. The whole.** Two unchanged lines now disagree with changed ones: the first line's count (F2), and section 5's row for cases 8, 21 and 22 (F5). Section 7's four items agree with the case table. So does item 132 with section 4's table.

**7. Sizes.** The sums are right: 312, 587, 899, 19 files. One figure is plainly too low (F7). The ceiling holds.

**8. What the human answers.** Section 7: each item is true and complete enough to answer. Section 15 item 1: all true but its last sentence (F1). Item 2: right.

**9. Security posture.**
- What the app exposes (docs/09): changes nothing. The project file carries the same four values as today, of the same kind and with the same readers. Only the edition they describe is older after an unanswered save, and this same file held them before it. A reader of the later copy sees those in place of the current ones, not beside them. No grant, network use, socket, credential or telemetry of docs/09 is touched, and ADR-036's list of what is never written does not name these values.
- How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- What the page may call, and capabilities/: changes nothing. `record_step` with both intents is sent today.

**10. Reviewer alone.**
- *L1's new sentence:* true. Clear, any card change, a new Colour by and One colour each record a step that ends its part. A refused one leaves L1 only while a filter or match is still in force, and the record notice stands then.
- *Item 76 against the button's label:* they agree. The label names what the map shows; the sentence calls it the filter and the colours. A filter that is not on the map is not sent, and then the press counts as a change only if a match is sent.
- *Recover first, then the press:* right. `adopt_bound` refuses an open that already has a record, and any press makes one. After Recover the press is recorded in the adopted record. If Recover leaves neither part in force, L1 and the button are gone and there is nothing to press.

## Findings

**F1. BLOCKS. Correctness (words cure it).** Section 15 counts one case. There is a second, plainer one. Reopen over the newer file, change nothing, save, put the earlier file back. Today the save recorded the newer file, so `check` differs and the human's sentence comes. After this piece the save kept the earlier facts, so `check` finds nothing. Row 13 says this ("rightly") and K1 asserts it. The form disproves its own count.

OLD:
```
This piece also takes their sentence away in one case in which it comes today: the filter or the Colour by was changed over the newer file, the project was saved while the line still stood, and then the earlier file was put back.
```
NEW:
```
This piece also takes their sentence away where it comes today when the project was saved over the newer file while the line still stood, and then the earlier file was put back. When nothing was changed over the newer file, that silence is right. When the filter or the Colour by was changed over it, what was changed then stands over a file it was not meant for, and no line says so.
```
Clause check: today `save` writes the open file's facts, so the earlier file differs; after, `with_observed` writes the earlier ones, so it does not. First silence: filter and match are those saved with that file. Second: `reopenApply` applies them as saved, and an empty `check` raises neither S10 nor L1.

**F2. Does not block. Documentation.** The first line still has another count than section 9.

OLD:
```
tests 18; strings proposed 3
```
NEW:
```
tests 16 and one window step; strings proposed 3
```

**F3. Does not block. Correctness.** Row 13 leaves out a refused step on the part itself.

OLD:
```
and the project was saved while the other part was still unanswered, the part that was set now stands
```
NEW:
```
and the project was saved while the other part was still unanswered, or after the step that set a part the file held was refused, the part that was set now stands
```

**F4. Does not block. Correctness.** The file held a filter, still unanswered, and Recover brings a match. L1 stands for the filter and the save keeps the facts. The row says no L1 and current.

OLD:
```
no L1, and the first save writes current, **the same as today until piece 2**
```
NEW:
```
no L1 for it, and the first save writes current, **the same as today until piece 2**, unless the other part is still unanswered and in force
```

**F5. Does not block. Correctness.** Case 22 can keep facts, and can then be silent.

OLD:
```
the kernel keeps the facts while no L1 stands for it, and the next open asks |
```
NEW:
```
the kernel keeps the facts while no L1 stands for it, and the next open asks, or is silent if the earlier file was put back; named in the comment of `earlier_kept` |
```
OLD:
```
| 8, 21, 22 | nothing is kept | nothing doubtful is saved | K4, U1 |
```
NEW:
```
| 8, 21, 22 | nothing is kept; for a new match in 22 see its row | nothing doubtful is saved, with the same exception | K4, U1 |
```
OLD:
```
the earlier file put back in case 13, and a project
```
NEW:
```
the earlier file put back in cases 13 and 22, the second order of case 24, and a project
```

**F6. Does not block. Evidence.** Three rules have no test that turns red without them: the button leaves out an answered part; the saved locators are the new file's; L2 is absent when the colours are unanswered but no match is in force. For the third, A5 can add a refused One colour.

OLD:
```
a filter not applied is not sent; the match is the one in force | the mark is not read |
```
NEW:
```
a filter not applied is not sent; an answered part is not sent; the match is the one in force | the mark is not read; second: what was answered is not read |
```
OLD:
```
second: only without an answer |
```
NEW:
```
second: only without an answer; third: `save` writes the project file's own dataset entry back whole |
```
OLD:
```
an opacity change ends nothing | `send` does not call `afterRecorded` |
```
NEW:
```
an opacity change ends nothing; a refused One colour leaves no L2 | `send` does not call `afterRecorded`; second: `coloursUnanswered` does not read the match in force |
```

**F7. Does not block. Evidence.** `KNOWN-LIMITATIONS.md` stands at 4 lines. Item 132 and its comment are one long line each, so they alone make 4 by the form's way of counting. Item 76 adds 2, and up to 2 for a comment. Write 8, 316 and 903 in place of 4, 312 and 899.

## Not established

- Nothing was run. The paths of answer 3 are read from the code.
- How L1 and the button look in the strip, and which files the open pull requests touch.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
