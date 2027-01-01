VERDICT: PASS WITH NOTES — the second draft, form 8d6ceb58, read at main 6d760972c: both blocking faults are cured and the design can be built as written; six notes, none blocking, put right two conflicts, three tests and one missing record.

REPORT PATH: state/consults/gates/2026-12-31-the-map-comes-back-after-a-filter-change-refused-twice-form-narrow-read-reviewer.md

All by reading; nothing was built or run but two small text checks of mine. Size and hash of the order and of form.md are as given.

## 1. My own findings

- F1 (no usable box column): closed. With no grid or no usable column the look is asked for whole, before any plan; T9 and M11 hold it.
- F2 (C4): closed. One of my own examples in it is wrong, see F2 below.
- F3 (limitations 126 and 56): closed. 126 has the words; 56 stays untouched by the ruling, and is true as it stands.
- F4 (when the mark ends): closed in the text, not in the tests. See F1 below.
- F5, F6, F7, F8, F9: closed.

## 2. The 34 places of diff.txt, in order

1 C4: right but for "Zoom to layer" (F2). 2 box column: right. 3 Colour by, Recover, open: right; each goes through `reportViewportOutcome`, and no tile or repeated look takes the strip's report away. 4 row 1: right. 5 row 10: right. 6 the human is shown W2: right, the ruling's text. 7 clause of W2: right. 8 the two cases of 2.5: right. 9 what ends the mark: right (answer 3); the row on a third refusal beside it conflicts with 2.4 (F3). 10 "when the look is issued": right. 11 ADR-028: right. 12 and 13 comments, U-FL2 (d): right. 14 green at the base: right only without a grid (F4). 15 M2 and S-1: right. 16 M5: right. 17 T9, T10: right. 18 falsifiers of C3 and C4: right. 19 what the four tickets ask for: right. 20 R0: right; the suite refuses the base for this step today, and the open and three changes hold the four. 21 R4: right; a look stopped by the kernel's cancel does not end as Cancelled, as a comment in `App.tsx` says too. 22 VOID: right. 23 to 26 sizes: right. 27 first block: right. 28 order of tests: right. 29 the gap: right. 30 to 32 limitation 126: nothing untrue. 33 limitation 56: right. 34 limitation 101: too wide (F5); 113, 95 and 68: right, the comment of 68 does say what the form says it does.

## 3. Row 5, clause by clause

- **Its own request, once issued:** can be built. `issueUntiledQuery` returns "issued" only after the ticket, the attach and the start of the stream; `askRefusedLookAgain` clears on that answer. Any other answer clears nothing.
- **Not in `issueUntiledQuery`:** right. Cleared there, M9 would stay green.
- **A plan:** can be built, beside the existing clearing of `firstLookFailureStanding`. The plan at the end of a granted look comes after the clearing, so it is not turned into another request.
- **A new change:** can be built; it stands with the other resets.
- **`stop` and the session's end:** can be built. `handleViewportChange` tests only `stopped` today, and `issueUntiledQuery` asks the kernel before it reads the session's end. So the new branch needs the mark cleared in `endCandidateSession`, or its own test of `sessionEnded`. If it were forgotten, the kernel would refuse and nothing would be told twice.
- **M9 still turns T6 red,** on a map with no grid.
- **A failed attach leaves the mark:** yes, as worded. No test shows it (F1).

## 4. The tests

M1 to M13 each turn the named test red, by reading, if T4, T5 and T6 run without a grid (F4). T5, T6 and T10 are green at the base, the others red. All ten let through: a mark cleared at the ticket's grant or by a third refusal with another code (F1); a cancel that is awaited, which the third block on sight forbids; a missing test of the session's end, harmless as said above.

## 5. The whole

The counts, section numbers and cross-references agree. Section 5's sentences fit section 1, section 8 fits 2.5, and section 10's step 3 fits section 4. Two conflicts: F3, and the record the ruling orders (F6). T3 and the row on Cancel still say "granted" where 2.5 says "issued"; the code shows the button and takes W2 away at the issue, and nobody can build that wrongly from these two places, so I ask for no change.

## 6. The size table

11 files, 525 lines and 705 are right as sums. No figure is plainly too low; F1 adds about 10 lines to the refusal test, inside its ceiling.

## 7. Security posture

- What the app exposes: changes nothing.
- How the data plane admits a consumer: changes nothing.
- What the page may call: changes nothing.

## 8. The two texts of the ruling

Both stand word for word, once each, compared by script: the first directly after the sentence on one more occasion in 2.4, the second as the paragraph on limitation 56 in section 11.

## Findings

**F1. Does not block. Evidence.** 2.5 says that a third refusal with any code, and a failed attach, keep the mark. No test holds either; a build that clears the mark at the ticket's grant passes all ten, and then the map stays empty with no sentence after a failed attach.

OLD:
```
refused again: W2 stays, no request without a move, the next move asks once;
```
NEW:
```
no grid. Refused again for want of a connection, then with another code, then granted with the attach failing: each time W2 stays, no request goes out without a move, and the next move asks once;
```
OLD:
```
M7: drop the `lookMintingGeneration` term from the guard |
```
NEW:
```
M7: drop the `lookMintingGeneration` term from the guard. M14: clear the mark when the ticket is granted, before the attach is answered |
```

**F2. Does not block. Wording.** My own words named Zoom to layer. After a change its anchor is cleared (`resetFitForNewGeneration`), so on the emptied map `fitToBounds` returns without moving or reporting anything. Zoom to selection (`fitToBbox`) does report a view.

OLD:
```
(a pan, a zoom, Zoom to layer, or a larger map area once a view was reported)
```
NEW:
```
(a pan, a zoom, Zoom to selection, or a larger map area once a view was reported after the change)
```

**F3. Does not block. Wording.** 2.4 sends the event whenever its four conditions hold, and a third refusal for want of a connection meets them. 2.5 says that no new event is sent. A build cannot keep both. The repeated event changes nothing the user sees.

OLD:
```
whatever the code, unless it ends the session: no new event, the mark and W2 stay, one more log line, and the next move asks again |
```
NEW:
```
whatever the code, unless it ends the session: the mark and W2 stay, one more log line, and the next move asks again. For want of a connection 2.4 sends its event again, which changes nothing on the screen; for another code no event is sent |
```

**F4. Does not block. Evidence.** With a grid a pan plans tiles, at the base and after. So T5 and T6 hold, and are green at the base, only on a map with no grid; the table does not say so.

OLD:
```
two refusals with a filter code: no status, and a pan asks nothing |
```
NEW:
```
no grid: two refusals with a filter code: no status, and a pan asks nothing |
```
OLD:
```
refused, then granted, and the look ends with no rows:
```
NEW:
```
no grid: refused for want of a connection, then granted, and the look ends with no rows:
```

**F5. Does not block. Wording, for the later ruling.** The words proposed for limitation 101 are too wide. If the map was moved before the change, the second request is refused with the other code, and a pan brings no rows, as 126 says.

OLD:
```
the words "except after a change refused twice (item 126)" are proposed.
```
NEW:
```
the words "except while the status bar advises it after a request refused for want of a connection (item 126)" are proposed.
```

**F6. Does not block. Documentation; before the commit.** Item 1 of the ruling wants the form to say what the gates of the first draft ended with. It does not yet.

OLD:
```
1. Both form gates, then the commit of this form.
```
NEW:
```
1. Both form gates, then the commit of this form. On the first draft the architect's gate ended with BLOCK and the reviewer's with FAIL. Their words, and the choices of ADV-2026-12-31-81 where they differed, made this second draft. It is committed only after both gates have passed it in a narrow read.
```

## Not established

Whether every old test stays green and which mutations turn red: reading only. The end that a look gets when it is cancelled before its stream is taken up: I read only that the kernel refuses such a ticket.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
