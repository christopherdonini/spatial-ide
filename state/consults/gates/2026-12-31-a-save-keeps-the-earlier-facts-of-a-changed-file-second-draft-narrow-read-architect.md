VERDICT: FAIL — the second draft, form cde298d2, read at main 0832f1d21: the design and every kernel rule hold, but the new sentence in section 15 tells the human that their sentence goes away in one case, and it also goes away in a second, more ordinary one (F1); words cure it.

REPORT PATH: state/consults/gates/2026-12-31-a-save-keeps-the-earlier-facts-of-a-changed-file-second-draft-narrow-read-architect.md

I have no tool for a hash. The draft I read has 318 lines, its first heading is the title "A save keeps the earlier facts of a changed file until the user has answered" and its last is "16. Amendments". Read only, nothing run. F1 is a sentence, not a rule of the code. It is not the human's wording, so `governance/AUTONOMY.md` §31 lets the words go in without a re-gate.

## Answers

**1. My own findings.** F1 (Recover) closed; one half needs a small word (F4). F2 (row 24), F3 (L1), F4 (cards), F5 and F6 (crash, Recover offer), F7 (effect of "no"), F8 (count), F9 (K5), F10 (amendment item 2) and F11 (header comment) closed.

**2. The places of diff.txt.**
- Row 4: right. Row 13: incomplete (F2). Row 18: two clauses too wide (F4). Row 22: right. Row 24: right.
- "All cards are one filter": right. Section 3.1: right. `answerSteps`: right, but no test holds the new clause (F6). `coloursUnanswered`: right.
- L1 and its cell: right. Tests under "yes": right.
- Section 5, list and two table rows: right.
- Section 6, both paragraphs: right.
- Amendment item 2: right. Item 3: incomplete (F2).
- Item 132: the added card sentence and the list are right; the put-back sentence is incomplete (F3).
- Walkthrough sentence, item 76, K5, the count of 16, E-KEPT, the items 132 and 76 row: right.
- Section 15 item 1: the first added sentence is right, the second is untrue (F1).

**3. "While the line still stood": not exact.** The kernel keeps when a part is unanswered in `Earlier` and the saved workspace holds one of its kind. The line stands by the shell's copy of the same rule. They part in these ways.
- *Kept, and no line stood.* The saved Colour by was not restored (case 22), so the shell counts no colours, while the kernel does. A new match arrives without a written step, by Recover or with its step refused. The user then changes the filter, and that step is written. The line goes, the match still keeps the facts, and the project is saved. The earlier file put back is silent, and the changed filter was meant for the newer one. It needs no timing, but several rare things together.
- *Kept, the line stood, but no other part was unanswered.* A project with a filter only: a new filter is applied and its step is refused. L1 stands, the save keeps the earlier facts, and the earlier file put back is silent. "While the line stood" covers this. Row 13 and amendment item 3 do not, because both speak of the other part.
- *The other way round, the line stood and current facts were written.* Only while the reply is on its way, or when it is lost. Then the earlier file put back does bring a line. Harmless.

**4. The case table against the four.**
- Recover offer: row 18 says something untrue twice (F4). The others hold.
- Earlier file put back: row 13 (F2). The others hold, since they presume a file that differs.
- One part only: row 18's second half (F4) and row 13 (F2).
- A refused step: row 10. A Clear whose step is refused leaves no filter in the saved workspace, so current is written if no other part keeps the facts (F5). Row 13 again (F2).

All but row 13 err in the harmless direction.

**5. The tests.** Each named mutation still turns its test red. The count is right: 16 and one window step. Two assertions have no mutation: the locators in K5, and the clause that only unanswered parts are sent, which has no assertion either (F6). What no test holds is named for cases 4, 13, 18, 19, 20, 23 and 24. Not named are the new match of case 22, and a step whose write to the history fails after `prepare` has passed (F7).

**6. The whole.** Section 15 contradicts K1 and row 13, which both hold the silence when nothing was changed (F1). Row 18 contradicts row 22 (F4). Section 5's lists and table agree with the case table, and item 132's clauses with section 8's table. The draft's top line still says 18 tests; it falls away at filing.

**7. The size table.** Right as sums. The figure 4 for `KNOWN-LIMITATIONS.md` is too low now that item 76 changes too (F8). `e2e/reopen.mjs` at 60 is tight with the Colour by added, but the ceiling has room.

**8. What the human answers.** Item 1: the question and the effect of "no" are true; the last sentence is not (F1). Item 2: the amendment's items 1, 2 and 4 are true and complete; item 3 needs F2's words. The answer to 9 belongs beside it (F9).

**9. Security posture.**
- What the app exposes (docs/09): **this changes.** Today the first save over a new edition replaces the earlier edition's size, time stamp, and footer length and hash. After this piece a save made without an answer writes them again. Whoever receives that project file can learn those four facts about an edition they may never have been given, and that there was one. It is a change because the file is made to be shared and tells its reader something that today's file no longer tells after that save. It breaks no rule of docs/09: the facts are no credentials, nothing leaves the computer by itself, and no grant changes. docs/09 needs no edit. My first report should have said this plainly.
- How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- What the page may call, or capabilities/: changes nothing.

## Findings

**F1. BLOCKS. Correctness: their sentence goes away in a second case.**
Path: reopen over the newer file, change nothing, save, put the earlier file back. Today `save` writes the newer file's facts through `DatasetRef::linked`, so `check` differs and their sentence comes. After this piece the earlier facts were kept, so nothing comes; K1 asserts exactly this. The silence is right there, but the human is told of one case only, and this is the more ordinary one.

OLD:
```
This piece also takes their sentence away in one case in which it comes today: the filter or the Colour by was changed over the newer file, the project was saved while the line still stood, and then the earlier file was put back.
```
NEW:
```
This piece also takes their sentence away where it comes today: the project was saved over the newer file while the line still stood, and then the earlier file was put back. If the filter and the Colour by were not changed over the newer file, that silence is right: they were saved for the file that is back. If one of them was changed over the newer file, the silence hides that the change was meant for the newer one. In a rare case (case 22) this can also happen after the line had gone.
```
Clause check: the kept facts equal those of the file put back, so `check` names no difference in `observed`. The last sentence is the first path of answer 3.

**F2. Does not block. Correctness: row 13 and amendment item 3 miss the same part set with a refused step, and the path of case 22.** Both sentences are true for what they name. The words below rest on the rule itself and so cover every path.

OLD:
```
when one part was set over the other file and the project was saved while the other part was still unanswered, the part that was set now stands over a file it was not meant for, and no line comes (today S10 does)
```
NEW:
```
when a part was set over the other file and that save still kept the earlier facts (the other part unanswered, or the step of the part that was set refused, or case 22), the part that was set now stands over a file it was not meant for, and no line comes. In both cases S10 comes today
```
OLD:
```
When the filter or the colours were set over the open file and the other of the two, which the project file held, is still unanswered, the `observed` written back is not that of the file they were set over, and a later open of the earlier file then names no difference. It stays a change detector and raises no grade.
```
NEW:
```
When the filter or the colours were set over the open file and item 1 still applies to the save, the `observed` written back is not that of the file they were set over, and a later open of the earlier file then names no difference. `observed` stays a change detector and raises no grade.
```

**F3. Does not block. Correctness: item 132's put-back sentence misses the path without a line.**

OLD:
```
It also stays away when the earlier version of the file is put back after you had changed the filter or the Colour by over the newer one and saved while the line still stood; what you changed
```
NEW:
```
It can also stay away when the earlier version of the file is put back after you had changed the filter or the Colour by over the newer one and saved, above all while the line still stood; what you changed
```

**F4. Does not block. Correctness: row 18 is too wide twice.** A recovered match does not make L1 stand when the saved one was not restored (row 22 says so). And where the file held a filter and only Recover brings a match, L1 does stand for the filter and the facts are kept until it is answered.

OLD:
```
L1 stays while that part or a recovered one of its kind is in force; recovered steps are no answer; kept. A filter or a match that the file did not hold and only Recover brings: no L1, and the first save writes current,
```
NEW:
```
L1 stays while that part or a recovered one of its kind is in force (for a Colour by that was not restored see 22); recovered steps are no answer; kept. A filter or a match that the file did not hold and only Recover brings: no L1 for it, and a save writes current unless the other part is still unanswered,
```

**F5. Does not block. Correctness: row 10 and a refused Clear.**

OLD:
```
kept: none of them ends a part
```
NEW:
```
kept: none of them ends a part. A refused Clear or One colour leaves nothing of that part to save, so it keeps nothing (K4)
```

**F6. Does not block. Evidence: the clause "for unanswered parts alone" has no test.**

OLD:
```
| U4 | `answerSteps`: a filter not applied is not sent; the match is the one in force | the mark is not read |
```
NEW:
```
| U4 | `answerSteps`: a filter not applied is not sent; the match is the one in force; a part already answered is not sent, and with the other not applied there is no step | the mark is not read; second: what is answered is not read |
```

**F7. Does not block. Evidence: name what no test holds.**

OLD:
```
That is 16 tests and one window step.
```
NEW:
```
That is 16 tests and one window step. No test holds: the new match of case 22, and a step that passes `prepare` and then fails to be written; the build gate reads in `record_step` that the part ends only after the append.
```

**F8. Does not block. Documentation: the size of `KNOWN-LIMITATIONS.md`.** Two paragraphs and two source comments, each one line out and one in, are 8. The sums become 316 and 903; both stay far below the ceiling.

OLD:
```
| 4, 10, 4 |
```
NEW:
```
| 8, 10, 4 |
```
OLD:
```
| **312** |
```
NEW:
```
| **316** |
```
OLD:
```
The sum is 899 lines in 19 files.
```
NEW:
```
The sum is 903 lines in 19 files.
```

**F9. Does not block, because ADV-2026-12-31-89 item 6 already gives it its way to the human. Correctness: the posture line on docs/09.**

OLD:
```
**Posture.** docs/09: changes nothing.
```
NEW:
```
**Posture.** docs/09: this changes: after a save made without an answer, a project file that is shared tells its reader the size, the time stamp and the footer's length and hash of the earlier edition of the data file, which today that save replaces. They are no credentials, nothing leaves the computer by itself, and no rule of docs/09 is broken.
```
OLD:
```
2. **The amendment to ADR-036,** in the words of section 7.
```
NEW:
```
2. **The amendment to ADR-036,** in the words of section 7. With it, a project file that is shared after a save made without an answer tells its reader the size, the time stamp and the footer's length and hash of the earlier edition of the data file, which today that save replaces.
```

## Not established

- Nothing was run; the paths of answer 3 are read from the code.
- How often a user puts an earlier file back.
- Each OLD was read by eye to stand once; the script must confirm it.

No call was refused. One search named a file that does not exist; I found the right name and read that file.

---

*Filed by the custodian as the architect gave it, unchanged.*
