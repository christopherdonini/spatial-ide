VERDICT: BLOCK - the rule and its design are right, but the form says ADR-028 stays as it is, while a note in that ADR becomes untrue with this build (F1); the words to enter are below, and nothing in the design has to change.

Head read: code detached @ 7593fcc07; records main @ 7c23e5d35.
REPORT PATH: state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-form-gate-architect.md

I read only. I ran nothing.

## Answers

**1. The rule.** Right. The nearest ground is ADR-028 Amendment 2, part (c): a completeness claim that has gone stale is cleared on the gesture that makes it stale. docs/01 principle 8 agrees. ADR-010 rule 5 speaks first of picks, coordinates and drawn geometry, so it supports the rule less directly. None of them asks that a true sentence goes, and always clearing it would do that at every zoom in. The three tests ask nothing new of the session: the last plan's cover, the look's record, and `isTileWhole`, which planning itself uses. The session is the one owner. The canvas answers whether a tile is complete, and the page only reduces events.

**2. The second record.** It is the smallest safe state, because both records are asked. The last status sent is a worse source: App can refuse an event by its sticky rule, and several sends do not pass through `emitResidencyStatus`. One record with three values would be tidier, but it would change `reissueUnrestricted`, which is a stop. I block on neither. One sentence about the record is untrue (F2).

**3. The cost.** `MAX_COVERING_TILES` (65,536) is the real bound of the list. Yes, a long drag inside whole ground outside the last plan makes the list at every tick, because each tick restarts the wait. The form says "for each event" in its table, but then compares this with the plan's one list for each wait, which is not plain enough (F3). Two facts are missing. The list is built whole before the first tile is checked, and `isTileWhole` can walk the ids a tile lost, which has no bound of its own. It is acceptable: it waits for nothing, and it happens only over ground loaded before.

**4. ADR-028.** A note is owed (F1). I read clarification 2, Amendments 1 to 4 and every later note. One becomes untrue: the note of 2026-12-24 on the view shown. Its "What is left" says that the earlier sentence stays during a move and the wait after it. The others stay true.

**5. Neighbours.** No door is closed.
- Larger map: the function takes a box, so that piece can use it. One ruled sentence for it is missing here (F11).
- Two rules do remain. A view that is not reported is judged by tests 1 and 2, a reported one by all three. The same note of 2026-12-24 already declares that difference. It can remove a true sentence, never leave a false one. Section 2.6 misses one case of it (F6).
- The three looks follow the sentence. W2, its mark and the two lines of section 2.9 are untouched.

**6. The claim.** Slightly too wide. The session withdraws in the same call, but the element goes at the page's next render (F4). The open painting order is said where a code reader meets it, in the gap comment above `residencyStatusText`.

**7. The event.** Right. Its own comment defines it as the clearing of a reading that no longer holds, and it is already sent where no tile load runs. No second meaning arises. In non-test sources I found one listener, App's callback, which reduces it to no status.

**8. Untrue words.** Missing: ADR-028 (F1). The visible words of items 7 and 130, the QUICKSTART paragraph and the walkthrough rows I read describe a map at rest and stay true. The proposed words for item 130 are too wide (F7). The D3 comments are not this piece's subject, but ADV-2027-01-01-25 item 12 puts them on its node, so they may stay. They are its only reason to open `App.tsx` (F5).

**9. The three rules.** The answer is right. No operation is added; a wheel turn changes a line of text and no control; no tool is opened and no camera is written.

**10. Gates, class, order.** Full form and both pairs of gates are right. The place after the empty map's merge is not enough, because of `App.tsx` (F5). Step D lacks a void rule (F9), mutation M2 as written would stop the build (F10), and the ceiling has no room for the documents (F8).

**11. Posture.**
(a) docs/09: changes nothing.
(b) ADR-019 and ADR-020, how the data plane admits a consumer: changes nothing.
(c) What the page may call: changes nothing.

## Findings

### F1. ADR-028 is owed a note. BLOCKS
A build that follows the form leaves an accepted record saying the opposite of the code.

OLD:
```
ADR-028 is not amended.
```
NEW:
```
ADR-028 gets one appended note with this piece (section 8). Its Amendment 2, part (c), already asks that a stale completeness claim is cleared on the gesture that makes it stale. Its note of 2026-12-24 on the view shown says that the sentence stays during a move and the wait after it, which is then untrue. Nothing above the new note is edited.
```
OLD:
```
| `App.tsx`, three comments | Section 3, D3 | The worker's comment |
```
NEW:
```
| `App.tsx`, three comments | Section 3, D3 | The worker's comment |
| ADR-028, the note of 2026-12-24 on the view shown, "What is left" | That the sentence that stood before stays during a move and the wait after it | A new appended note by the advisor's ruling; draft in the architect's form gate report |
```

Draft of the note, for the advisor:
```
## Appended note, <date>: the complete sentence goes when a reported view reaches beyond ground known to be whole

Context. Amendment 2, part (c), asks that a stale completeness claim is cleared on the gesture that makes it stale. The note of 2026-12-24 on the view shown left the time of a move open.

Decision. When the map reports a view, the session withdraws a standing complete sentence, also the one with counted rows, in that call, unless the view lies in the last plan's cover, or the first look held every row, or every tile of the view is whole. It does so at most once in one wait. No other sentence takes its place at that moment.

Supersedes. In the note of 2026-12-24 on the view shown, the statement that the earlier sentence stays during a move and its wait. It still holds for the other sentences, and for a complete sentence that one of the three conditions keeps.

Consequences. No request, plan, cover, protection or wording changes. A view that changes without a report is judged as before, without the third condition. The order in which the map and the line are painted is not shown. No claim of performance is made.

Reopen if a complete sentence stands after a reported view that none of the three conditions covers.
```

### F2. The new record is not true only while the sentence stands. Does not block
After a Cancel or a reissue it stays true; the older record is false then.

OLD:
```
What keeps them in the code is the new record of section 3: it is true only while a complete sentence stands.
```
NEW:
```
What keeps them in the code is that both records of section 3 are asked. `emitResidencyStatus` and the withdrawal alone write the new one, so after a Cancel or a reissue it can still be true while no complete sentence stands. `standingWithinBudgetComplete` is false then, and turns true again only in a call that has first set the new one anew. The comment of the new record says so.
```

### F3. The cost is not said plainly. Does not block
OLD:
```
Test 3's list is bounded by `MAX_COVERING_TILES`. The plan makes the same list after each wait. Past the bound the answer is "not whole".
```
NEW:
```
Test 3's list is bounded by `MAX_COVERING_TILES` (65,536 tiles). The plan makes that list once after each wait. Test 3 makes it at every report while the sentence stands and the view is outside the last plan, so a long drag inside whole ground makes it at every tick. The list is built whole before the first tile is checked; the check stops at the first tile that is not whole. For a tile, `isTileWhole` can also walk the ids it lost, which has no bound of its own. Past the bound the answer is "not whole".
```

### F4. The claim of section 1 is wider than the code. Does not block
OLD:
```
the complete sentence is taken away in the same call that reports that view.
```
NEW:
```
the session withdraws the complete sentence in the same call that reports that view, and the line goes at the page's next render.
```

### F5. The order does not name the open piece in `App.tsx`. Does not block
OLD:
```
not built beside another piece on the status path.
```
NEW:
```
not built beside another piece on the status path. Built after the empty map's piece has merged. The three comments in `App.tsx` go in only after the open piece on a question before an open has merged; if it is still open when this build starts, the advisor says where they go, and this piece does not change `App.tsx`.
```

### F6. One new change of the line is missing in 2.6. Does not block
Today the sentence also goes there, by the two-test rule; the row states it.

OLD:
```
| A move inside the wait that ends on new ground | Off at the plan | Off at the move |
```
NEW:
```
| A move inside the wait that ends on new ground | Off at the plan | Off at the move |
| A change of size that is not reported, inside the wait after a move inside whole ground | Off if the shown view lies outside the last plan, on at the plan | The same |
```

### F7. The proposed words for item 130's comment are too wide. Does not block; for the advisor
"As soon as" hides the open painting order, and that a click finds what is loaded is not shown by any test here.

OLD:
```
"and the status bar's sentence goes as soon as the map reports a view that reaches ground not known to be loaded; while it stands, a click finds what is loaded, save for what item 90 says."
```
NEW:
```
"and the status bar's sentence is withdrawn when the map reports a view that reaches ground not known to be loaded, so a click made before the line is redrawn can still find nothing where features are not loaded yet; otherwise, while it stands, what the view holds is loaded, save for what item 90 says."
```
Clauses against the code: the withdrawal is section 3, item 4; the redraw is App's state update; the last clause is the three tests.

### F8. The ceiling has no room for documents. Does not block
45, 40, 300 and 235 already make 620.

OLD:
```
13 files and 620 lines
```
NEW:
```
13 files and 650 lines
```
OLD:
```
235 of the suite and its README line.
```
NEW:
```
235 of the suite and its README line, 30 of documents (the limitation's comment, the walkthrough row, the note of ADR-028).
```

### F9. Step D can trip a stop by timing alone. Does not block
If a wait ends between two turns in one run only, the counts differ for a reason that is not the code.

OLD:
```
Step C is VOID if its plan asks for a tile.
```
NEW:
```
Step C is VOID if its plan asks for a tile. Step D is VOID if a tile request comes before its last turn.
```

### F10. Mutation M2 as written stays green. Does not block, but the build would stop on it
The send needs both records true, and the withdrawal clears both. If only "the record" is not cleared, the other one is false and the second tick sends nothing. C9 also needs two reports beyond whole ground, or it cannot see a second send.

OLD:
```
M2: the record is not cleared, so each tick sends
```
NEW:
```
M2: neither record is cleared, so each tick sends
```
OLD:
```
| C9 | same | Out and back within one wait:
```
NEW:
```
| C9 | same | Out by two reports beyond whole ground, and back, within one wait:
```

### F11. A ruled sentence on the larger map is missing. Does not block
ADV-2027-01-01-25 item 12, which the form cites, sends the build gate's sentence on a larger map "into that form". I read that as this form; if the larger map's own form is meant, leave this pair out.

OLD:
```
What a larger map then asks for stays with its own piece.
```
NEW:
```
What a larger map then asks for stays with its own piece. Its form must decide one point: a request that goes through `handleViewportChange` while `refusedLookStanding` is true can ask for a whole first look, not for the added ground (ADV-2027-01-01-25 item 12).
```

## What I did not check
- Nothing was run: no test, no mutation, no app. The reds and greens of section 4 are judged by reading, M2 in detail, the others briefly.
- The order of painting, what a screen reader says, and what one double click or a key reports.
- The older rulings in the form's authority line, save those named above. I did not open ADV-2026-12-31-49.
- Walkthrough rows whose lines were too long to be shown, and the e2e suites of section 2.7 line by line.
- The open piece's own changes in `App.tsx`; I took them from the order.
- The real base after the empty map's merge; the form already asks for a new read there.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
