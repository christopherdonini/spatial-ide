VERDICT: FAIL — the form of the still recovery list, form gate, architect: the cause right yes; movers missing 2; the design the least one yes; prices that are faults 1; cases missing 4; the option: question; blocking findings 3; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read: form draft 1, and code at cdaef9060. Nothing was run. Heights marked "arithmetic" are mine, from the tester's boxes and the style files.

## Answers

**1. Cause.** It explains every measured case (D1 to D4, A1 to A3). Two movers are missing:
- **One project's own list replaced by another's.** Row 9 calls this stopped; it is not (B1).
- **An answered entry that had only Discard.** It grows: at 200 px by about 35 px (arithmetic), since the sentence needs more lines than the button. Row 18 says only "at least its height". Later entries move down, so an aimed Discard can meet the same entry's Recover, never a Discard (N3).

**2. Design.** Yes, it is the least that cures the cause; I would keep the list below. With the list first, Cancel and refusals would stand near it and no half would be blank. But a list that arrives late would come where Save, the reopen's answers and the Layers row stand. That brings a Discard under more presses than now. The difference does not block.

**3. Where the parts live.** Right by docs/02: one module, App owns the place, and the list gets an element and knows nothing of the opening panel. docs/01 principle 7 asks that Cancel be reachable; at the end of a scrolling place it can be out of sight (B2). The reading order can be followed. While a Recover runs all list buttons are off, so the list's scroller may itself become a Tab stop before Cancel. Not established.

**4. Prices.**

| Price | Class |
|---|---|
| a refusal away from its entry | **a fault** when another message stands above it (B2); else fine |
| a question's buttons under an edge | a limitation. Arithmetic: at 200 px none of the reopen's three is in sight, at 260 px "Do not open" is not; on main all are |
| the second entry by scrolling | a limitation |

Missing prices:
- At the declared floor (`VIEWPORT_FLOOR`, 1024 by 640) and 200 px, the first entry's Discard is below the edge too (arithmetic).
- In a tall window the blank half grows with it.
- The list can be scrolled wholly out of sight into its blank end.

**5. States between.**
- **Start; late start list:** fine.
- **Last answer:** both lists leave together; fine.
- **Reopen with no start list:** the own list arrives after the answer was pressed, in the lower half. A double click on that answer can meet it (B3).
- **Another project with its own list:** B1.
- **Closed and reopened panel:** the existing `[hidden]` rule wins; fine.
- **Resize, zoom:** buttons do move under a resting pointer, by the user's own act; acceptable.
- **An answer by key to turn 1's block:** it uncovers the list at once; as before this piece.

**6. Second turn.** The design rests on more than stop 8 names: the place that switches the panel's buttons off during a list's Recover, the list's own Cancel freeing that place, the sentence that P-2 replaces, and the renders of `RecoveryOffer.test.tsx`. It changes the side of the question at a first Recover at 260 px. Stop 8 is too narrow (N5).

**7. Evidence.** For the measured cases, yes, at both widths; a list that still moves fails part 1. Missing are B1, B3, the standing refusal of B2, and the first entry at 200 px with a file open. The last ends within about 4 px of the edge (arithmetic), and stop 3 reads only "no file open". The first failure line is ambiguous (N1).

**8. The option.** I would take **the question**. It cures the node's consequence: no press that was aimed at no Discard removes a record, because the block never covers the pressed control and a second click there asks anew. It holds at every window size, zoom and web view, and in B1 and B3, and vitest can prove it. The split's proof is boxes in one window size. ADR-006 asks explicit approval for what is irreversible, and one press on a list that moves is weak approval. Discard is deliberate and rare, so one more press costs little; the split costs a blank half at every start with a record. It leaves open:
- **Buttons that still jump.** That stays with the S3 node.
- **An answer about the wrong entry.** The question must name file and time, and two records of one file in the same minute read alike.
- **A Recover that was not meant.** Turn 2 asks before it replaces changes, and always after an earlier Recover from the start's list. It does not ask over an unchanged file, where nothing unsaved is lost. It also does not ask at a normal close, after which the recovered changes are not offered again.

It needs the human's word.

**9. The three rules.** The form says for each how it is kept, and it is so: the entry's words stay above its buttons, no handler listens to scrolling, and the panel's size does not change.

**10. Posture.** (a) docs/09: changes nothing. (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. (c) What the page may call: changes nothing.

**11. What a build could get wrong.**
1. The stillness lives in `look.css` alone. T1 to T5 cannot see it and T6 is not in CI, so a later style change can undo it unnoticed.
2. Both offers draw into one place: an old refusal of one can stand beside the other's Cancel, with nothing saying whose it is.
3. `onShownChange` stays true when the own list is replaced or leaves, so answered lines never go.

## Blocking findings

**B1. Correctness. A Discard aimed at one project's changes can remove another's.** Project A is open and its own list stands; the user opens project B, which has a record too. A's list leaves at the admission. B's list arrives 104 to 185 ms later (D4's times) at the same place, because the list is now still. Section 4 (a) claims the contrary. The own offer already gets `openInFlight`, but only Recover reads it.

OLD
```
With a still list, the Discard a press meets is the one it was aimed at. No change.
```
NEW
```
With a still list, the Discard a press meets is the one it was aimed at, but for one case: an open of another project takes the project's own list away, and that project's own list can come to the same place. So the own list's Discard is off while an open runs, as its Recover is on main. A press aimed before the open began and made after it ended is named in the source comment.
```
Row 9 gets this exception, `RecoveryOffer.test.tsx` a test (red when the term is taken out), and section 6 this case:
```
| N4 | project A with its own list; project B, with a record, is opened: A's Discard is off while the open runs; the boxes of B's buttons |
```

**B2. Correctness. The Recover's Cancel and refusal can be out of sight while another message stands.** `AdmissionPanel` keeps its `refused` state, with its form, while the list works. The Recover's lines come after it in the same scroller. After a refused file, a press on Recover shows no Cancel, and a refused Discard shows nothing. That is the fault turn 1 cures for the question.

OLD
```
- `div.open-place`: `AdmissionPanel`, Save project, then an empty `div.recovery-run` whose element App holds in state;
```
NEW
```
- `div.open-place`: a `div` with `AdmissionPanel` and Save project, then, below it and outside its scrolling, an empty `div.recovery-run` whose element App holds in state;
```
OLD
```
| `.open-place` scrolls by itself | a long refusal or form stays in its half |
```
NEW
```
| `.open-place` is a column: its first part scrolls by itself; `.recovery-run` stands at its foot, always in sight, at most half as high as the place, and scrolls inside beyond that | a long refusal or form stays in its part; the Recover's lines stand directly above the list |
```
Case:
```
| N5 | a refused file's form stands; a Recover is begun and cancelled: its Cancel, then its note, are in sight at both widths |
```

**B3. Evidence. A list that arrives after a reopen's answer is not read where the press was.** D4 reads the controls that stand just before the arrival; the pressed answer has gone by then. By arithmetic the question's buttons miss the own list's by some 70 px at 200 px; the row choice after a refused reopen can stand lower. No stop hangs on this reading, so the node could close with the fault left.

NEW, in section 6 and section 10:
```
| N6 | no start list; a reopen that asks, and one refused with the row choice; each answer is pressed: what stands at the pressed point when the own list has come |
```
```
9. in N6 a button of the list stands at the pressed point.
```

## Findings that do not block

**N1. Evidence.** In D2 the record removed is the aimed entry's own, by its Discard; the line can be read as allowing it.

OLD
```
- a record removed that was not aimed at;
```
NEW
```
- in the 360 presses, any record removed, the aimed entry's own included; in the 72, any record but the aimed entry's;
```

**N2. Wording.** ADV-2026-12-31-14 item 1 allows 40 to 50 %, so "half" can become untrue, and the first entry can need scrolling. Not the human's wording. In P-1:

OLD
```
the upper half of the Layers panel and the list below it scroll separately. A long message, question or form can reach below the edge of the upper half, and a refusal of Recover or Discard shows there, not beside its entry: scroll that half to read it. Later entries can need scrolling in the list.
```
NEW
```
the upper part of the Layers panel and the list below it scroll separately. A long message, question or form, its buttons included, can reach below the edge of the upper part: scroll that part to reach them. A refusal of Recover or Discard shows directly above the list, not beside its entry. Later entries, and in a small window the first one's buttons, can need scrolling in the list.
```
Clause check: "scroll separately", section 2 (b); "its buttons included", answer 4; "directly above the list", B2; "small window", answer 4.

**N3. Correctness.** Row 18.

OLD
```
it keeps at least its height (`minHeight`)
```
NEW
```
it never gets lower (`minHeight`); one that had only Discard can grow, and later entries then move down: an aimed Discard can meet the same entry's Recover, no Discard
```

**N4. Evidence.** Stop 3: "with no file open" becomes "with no file open, and with a file open".

**N5. Correctness.** Stop 8.

OLD
```
what section 1, rows 16 and 17, or section 4 (a) rest on.
```
NEW
```
what section 1, section 2 (c) and (d), section 4 or P-2 rest on.
```

**N6. Evidence.** ADV-2026-12-31-14 items 1 and 3 are not in the form yet: the bound with captures at both numbers, and the start's panel at both widths before and after. Where the form says 50 %, the number that stays is meant, in T6's mutations too.

**N7. Correctness, for the advisor.** A cap such as `min(50%, 22rem)` keeps the measured window as it is and ends the growing blank in tall ones.

## Not established

Any place in the real window; whether N6 meets a button; how often two projects both have a record; the Tab stop of answer 3.

## Files read

Whole: the form, the two rulings, the tester's report, the three older rulings, the bullets, the shared files; `RecoveryOffer.tsx` and its test, `App.recover.test.tsx`, `StudioLayout.tsx`, `PanelQuestion.tsx`, `placeQuestion.ts`, `look.css`, `OpenDuringExportAsk.tsx`, `layoutConstants.ts`, `open-over-changes.mjs`; the forms of the question and of the answered record; docs/01, ADR-006, the message of 2026-12-17. In part: `App.tsx`, `AdmissionPanel.tsx`, `styles.css`, `recover.mjs`, `reopenNotices.ts`, docs/02, AUTONOMY section 40. Not opened: docs/09, ADR-019, ADR-020; the posture answers rest on the diff touching no call, wire or capability. Item 76 on main was read only as the three bullets.

REPORT PATH: state/consults/gates/2026-12-31-the-recovery-list-does-not-move-under-a-pointer-form-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
