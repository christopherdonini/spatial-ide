AMENDMENT 1 TRIED, at b80a701ad: clauses 60; seen in a run 24; read 30; not so 6, pairs 8; for the advisor before it is entered: the classes (head), the falsifier (item 4), the sentence for limitation 136

"Prototype" below is a throwaway build of item 2 in the checkout, taken back. All runs are in jsdom; real boxes are not proven there.

**1. The clauses**

Head (7). Not so: three class statements, pairs A, B, C. Read: no prediction changes; item 9 "prepares"; the rulings; the design does not change. "No word that the user reads is new" holds only until the sentence in answer 3 is taken.

Item 1 (3). Seen: a third kind fits with no rule changed (prototype; the 15 tests of `App.openOverChanges.test.tsx` stay green). Read: the stop on 534 is spent; turn 2 has merged.

Item 2 (8). Seen, seven:
- `run: null` is safe. Only `dropOpen` reads `run`, and null never matches; an open dropped while the question stands leaves it, with no note.
- `ask` answers the standing question no, in the same click.
- `drop(list)` is enough. With both lists on the page, the project's question goes when its list unmounts; the start's stays and is answered.
- Its own handler works.
- `answerOpenAsk` must return. Without that, a Discard button sent there removes the record and writes a false export row.
- The four named files stay unchanged.
- `key` gives new buttons. Focus goes to the second question, and Escape returns it to the list's Discard.

Read: "a press begun on one question never ends on the next". `key` is on the child, and place, focus and dead spot live in `PanelQuestion`, by number.
Gap, pair D: the last branch of the `question` prop draws the export's question, and Escape uses that prop's `keep`.

Item 3 (8). Seen: OLD stands once in the form; live at once; a later click by pointer, or after a key, answers Discard; the entry pressed last is the one removed. Read: it comes only by the user's press; 2.9 item 4 holds this way too; the comment at `ask`. Not so: "while the panel keeps its size", pair E. I found nothing else that a key or a resting pointer can do.

Item 4 (8). Seen: OLD once; end and height both anew, for a change of window and of panel; clear of the button, not of the point; with the list moved, the block can lie over the old point. In the probe the block went from the top end to the bottom end and covered the old point. Read: the entry at stake; "the control at `pointerdown`". Not so: the list of causes (pair F) and "cover this" (pair G).

Item 5 (6). Seen: an open that begins answers a Discard's question no and removes nothing. Read: the other comments. On main, `StudioLayout.tsx` still has the old words; row 18's NEW is true.

Item 6 (4). Seen by script: each OLD once, row 9 twice, rows 21 and 22 once each. Read: item 136 is right; rows 21 and 22 are true of `recover.mjs` and of the README's step as the form changes them.

Item 7 (8). Seen: the five rows, and green or red at main. Read: T1 and the others stand; no existing assertion changes (`App.recover.test.tsx` stays green on the prototype; `RecoveryOffer.test.tsx` was not run).

Item 8 (3): read. Item 9 (5): read; pair H, since ADV-2027-01-01-73 has ruled the stop.

**Pairs.** Each OLD stands once in the draft.

A. OLD: "Class 1, post-result: written after turn 2's results and merge (pull request 555); no result of this piece exists, and no prediction of section 3 changes."
NEW: "Class 1, the nearest: written after turn 2's results and merge (pull request 555), not after a result of this piece, of which none exists; it invalidates nothing, and no prediction of section 3 changes."

B. OLD: "Item 6 is class 3."
NEW: "In item 6, the number of row 4's item is class 3; rows 21 and 22 add work and go with class 1."

C. OLD: "Item 7 is class 4 for T2, T5 and T9: no gate found these, the reading against main did, and no run has been made."
NEW: "Item 7 goes with class 1: no gate found its mutations, the reading against main did. T11 and T12 are ordered by ADV-2027-01-01-58, items 4 and 5."

D. OLD: "It has its own answer handler, which compares the number."
NEW: "It has its own branch in the `question` prop and its own answer handler, which compares the number; Escape goes to that handler too."

E. OLD: "does not answer it while the panel keeps its size (section 2.6)."
NEW: "does not answer it while the panel stays open and keeps its inner size, which a scroll bar that comes or goes also changes (section 2.6)."

F. OLD: "When the window or the panel changes size while the question stands,"
NEW: "When the window or the panel's inner size changes, or Layers is closed and opened again, while the question stands,"
(Closing and opening: seen in a run. The scroll bar: read; the panel scrolls with no reserved gutter, and its observer reports the inner size.)

G. For the advisor first. OLD: "Section 5's falsifier and the tester's stops stand and cover this."
NEW: "Section 5's falsifier and the tester's stops bind a trial in which the window and the panel's inner size did not change between the press and the reading; the tester reads that size too. A trial in which one changed is recorded and is no stop."

H. OLD: "[the advisor's to rule]"
NEW: "(ADV-2027-01-01-73, item 3; a fourteenth file stops the worker)"

**For the advisor, the falsifier.** Section 5 calls the design wrong if, in the window of section 6, the block covers the pressed point. Item 4 says this can happen in a window of any size, by turn 1's ruled placing. So the amended form predicts its own falsifier, and a scroll bar that comes during a trial could stop the piece for known behaviour. Pair G is the smallest way out; no code changes.

**2. The classes**

- Items 1 to 5 and 8: only class 1 comes near, and by its words it does not fit. It is for an amendment made after the piece's own results were seen, and there are none. Earlier forms did use class 1 before any code (the settlements of the admitted-integer-overflow and the arithmetic-text-literal forms). The template says that where none fits, this is a finding for the human and not a new class. Pair A says it openly; whether that is enough is the advisor's to say.
- Item 6: class 3 fits row 4's number only.
- Item 7: class 4 does not fit; it needs a gate finding. The head names no class for T11 and T12. Class 9 does not fit: that ruling is on a node, not a standing rule.
- Item 9: "prepares" is right; class 8 exists only once there is an overrun. The raised stop rests on the ruling.

**3. Limitation 136**

No. Row 4's new words say that the app asks before it removes anything; they do not say that a click made without reading can answer that question. One sentence, directly after row 4's:

"If you press a Discard of the recovery list while another question stands, or press it with a key while the pointer rests where the question comes, the new question's buttons work at once: a click made without reading it can answer Discard, and the changes of the entry whose Discard you pressed last are then removed for good."

Tried on the prototype, with an open's question standing first: by pointer and by key, the new buttons were live, and the next click removed the entry pressed last. That the buttons lie under the pointer is read. With a key and no earlier question: read; the buttons are off only after an answer by pointer. It does not contradict the item's later sentence on a second question, which speaks of one that follows an answer. It is a new sentence for the user, so it goes to the advisor and the human. Item 4's case (a size changes, the list has moved) is not in it.

**4. The tests, each written as a probe**

- T11: green at main. Red under its mutation: after a tap elsewhere the buttons are still off.
- T12: green at main. Red under its mutation: no question comes.
- T2: red at main, because the Discard removes at once; no question exists, so not for the count. On the prototype green; red when answered entries are not counted ("Entry 2 of 2" missing).
- T5: red at main for the same reason, not for the element. On the prototype green; red with no `key`, and red with the number used again.
- T9, second case: red at main for its own reason: the open's question still stands after the Discard. On the prototype green; red when `ask` answers yes (the project is opened).

None is red only because a name is missing.

**5. An order of events without an answer**

None found in the code's behaviour. Tried or read: a second Discard; an open that begins, is dropped or is blocked; a Recover of the same list that waits on its question; either list going; a note standing; an export reported meanwhile; Layers closed and opened. What remains is the clash in the form: a size change with the list moved meets section 5's falsifier (pair G).

**What I did not establish**

- Real boxes, scroll bars and touch in the app.
- The 652 lines and the count of 13 files: not recounted.
- `RecoveryOffer.test.tsx` and the whole unit run on the prototype.
- `drop` while the project's list shows another record, as a case of its own.

The checkout is at b80a701ad with an empty status (0 lines). Nothing of mine runs. I needed no place beyond the order's.

REPORT PATH: state/consults/gates/2027-01-01-a-discard-asks-first-amendment-1-tried-against-main-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
