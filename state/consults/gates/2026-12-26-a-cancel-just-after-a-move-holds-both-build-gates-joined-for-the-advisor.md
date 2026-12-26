A CANCEL INSIDE THE WAIT: both build gates joined

REPORT PATH: state/consults/gates/2026-12-26-a-cancel-just-after-a-move-holds-both-build-gates-joined-for-the-advisor.md

Both build gates end PASS WITH NOTES at c7ad69ef74df30353077de9fe800177eb17d77eb, blocking findings 0. By both: one line of product code; the orders as the form's table but for order 24; the second half of order 17 true; no order new with this piece that fills with no act of the user or swallows a move; posture (a), (b) and (c) change nothing; the human's three rules not touched. The reviewer ran the tests on the base (H1, H2, H4 and P8 red), each of the four mutations (the failing tests as the form names them), one mutation of its own, and the whole suite (155 files, 1923 passed). By neither is any text below the human's.

The reports: state/consults/gates/2026-12-25-a-cancel-just-after-a-move-holds-build-gate-architect.md and state/consults/gates/2026-12-25-a-cancel-just-after-a-move-holds-build-gate-reviewer.md.

## 1. For your ruling: item 64, the source comment

It stands once at the head and once on main, the same bytes:

```
(the exception: a Cancel pressed while a view waits to be planned, a move's or the fitted view that replaced it, leaves that wait running, and the view it then holds is planned when it ends, if a tile frame then exists)
```

Both gates call the second clause of the form's proposed words too wide, for the same reason: once a tile frame exists a move made after the press is planned (test H3). Their words differ by one word; these are the reviewer's, which keep the form's "either":

```
(a view that waits to be planned when Cancel is pressed is dropped with its wait; a move made after the press, while no tile frame exists, is not planned either, if its wait ends before the first look does)
```

206 bytes, sha256 f3f6962df863b0aa8426bf9309b16aa3909635ffaecfc570b7732b5ae84a3cf8. **Advice:** this text.

## 2. For your ruling: where the refused Apply is recorded

Both gates found one order that the form's table does not hold. An Apply is on its way, Cancel is pressed, the kernel then refuses that Apply: the app asks again for the filter in force, and the view fills with no later act. It is the same on the base, and it needs a press inside one request round trip, so by AUTONOMY section 31 (c) it does not block and is recorded in a source comment. The gates place it differently.
- **The architect:** in the source comment of item 68, after the clause on a Cancel between a reissue and its mint, which is the same moment. The place, old and new:

```
(relinquishFill's frame-gated cancelUntiledStream(), which reads untiledStreamHandle). Not changed: a terminal whose detail says
```


```
(relinquishFill's frame-gated cancelUntiledStream(), which reads untiledStreamHandle); and if the kernel then refuses that Apply, the request that applyFilter in frontends/shell/src/App.tsx sends to bring the last view back is a new look, so filling starts again although Cancel was pressed. Not changed: a terminal whose detail says
```

- **The reviewer:** at the end of the source comment of item 64:

```
Not covered (AUTONOMY section 31), timing inside one request round trip: a Cancel pressed while an Apply is on its way does not stop the load that Apply asks for; and if the kernel then refuses that Apply, the app asks again for the filter in force and fills the view.
```

**Advice:** the architect's. Item 68's comment already tells of a Cancel that takes the earlier look and not the new one, so the reviewer's first clause would say it a second time. The form's section 2.6 lists item 64 and ADR-028 and not item 68: the file is in the form's scope, the item is not. If you rule it so, one line of class 9 names your ruling. "that Apply" has a word to refer to only if the clause before it speaks of an Apply; it speaks of "a reissue". If you want it plainer: "and if that reissue is an Apply which the kernel then refuses, the request that" and then the architect's words as they are.

## 3. For your ruling: the note at the end of ADR-028

By the architect six clauses of the base text are to be corrected, by the reviewer four. They agree on three: a later change of the view is not always planned; the dropped plan is not only that of a view reported before the Cancel; a move after the first look is planned only if that look left a tile frame. The text below is the architect's whole note with two additions of the reviewer's: "or the session ends", and "or a new first look" at the end of the part on what is left. I read the code for the one sentence that is only the architect's, that a first look which still runs after the Cancel plans nothing at its end: its end asks for `!hasPlanned` and `!relinquishClearPending`, so it is true also when a later move was planned meanwhile.

```
## Appended note, ____ (the advisor's ruling under the delegation of 2026-11-13): a Cancel also drops the view that waits to be planned

> **Trigger.** The note of 2026-12-23 on the automatic fit left this case: a Cancel pressed while a view waited to be planned did not stop that plan, and where a tile frame existed when the wait ended, filling started again by itself. The piece `a-cancel-inside-the-wait-after-a-move-or-a-fit-does-not-hold` is the answer. **What changes.** A Cancel now also drops the view that waits to be planned, a move's or a fitted view's, and a fit that comes after the Cancel starts no plan unless a later view was planned or waits. The stopped sentence then stands until a later view is planned, a new first look begins or the session ends. Amendment 2 (a) says that future planning is unaffected. This note reads that as saying which views are planned: a view that the map reports after the Cancel, and a first look asked for after it, are planned as they were before; what is dropped is the plan of a view that was waiting when Cancel was pressed. It does not say that such a later plan fills its view; one case where it does not stands below. **What does not.** What a Cancel stops otherwise, the first look of an open that it does not stop, the latch, the protection, the cover, the fit and the sentences are unchanged. **What is left.** A first look that still runs after the Cancel plans nothing at its end, as before. A move made after the Cancel, while no tile frame exists, is not planned if its wait ends before the first look does; a move made after that look has ended is, if the look left a tile frame. A map that is still moving when Cancel is pressed reports further views, and the last of them is planned as a later move is. After a Cancel stopped a tile that had delivered rows, and whose latest stream had not failed, a later plan whose view covers that tile, while the map still holds it and before it has been loaded whole, sets the over-budget latch, because the latch counts a tile stopped before its end. At most as many of that plan's tiles as may load at once are asked for; any others stay queued and are not asked for while the latch stands, and the status line gives the render budget as the reason, also where the view lies within it. This stood before this change, which does not repair it. The run in `state/consults/2026-12-24-a-cancel-just-after-a-move-run-r1-and-the-over-budget-line-after-a-cancel-third-start-tester-report.md` shows the outcome; the cause is read from the code; the node `over-budget-sentence-stays-up-through-a-fill` holds it. Where the view shown was already whole, the stopped sentence still says that the rest was not loaded, until the next plan or a new first look. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** A tile request after a Cancel, with no later change of the view and no new look before it, reopens this as a defect.
```

The note without heading: 2910 bytes, sha256 d08fc62923f68230df97b01db9d1c670f826399c59dc9b23aef27b20bd406b87. The date in the heading is that of your ruling. It goes after the last note of the file, "Appended note, 2026-12-25 (the advisor's ruling under the delegation of 2026-11-13): the cause of a failed load is told on the attention strip and in Problems".

Named by both and left out of the note: if the new load of order 17 fails before any row, the failed-load sentence replaces the stopped one. What then shows is true.

**Advice:** this text.

## 4. For the closing amendment, unless you say otherwise

- "Order 24: since pull request 489 the attention strip or Problems tells the failure; the status sentence is as the table says."
- "Section 1's sentence is read as the build gate of the architect words it in its answer 4." That wording:

```
Cancel stops filling the map for the view on the screen; filling starts again when you move or zoom the map, when you make the map larger after a move or a zoom, when you apply or clear a filter, when a new Colour by column makes the map load its features again, or when you open a file. One exception, as before: Cancel does not stop the first load of an opened file. While that load runs, a move made after Cancel may not be filled; the next move after it has ended is, if the load brought features to the map.
```

- The refused Apply, as section 2 above has it, and the press during a running Apply beside claim C1: "a press while an Apply's request is on its way excepted".
- Mutation MD's messages, four red tests, from the worker's log, which the architect asks for.
- The worker's first line gives the session file 113 changed lines; the session has 7 and the test file 106.
- The reviewer's bounds script ended with exit code 1 on two lines, by a fault of its own reader; it showed the same bounds another way and did not edit the script.
- The architect's four conditions and its one rule for a larger map after a Cancel go to the gates of that piece (ADV-2026-12-24-67 item 7, ADV-2026-12-25-09 item 5).

## 5. For your ruling: two notes on tests

- **E1:** test H4 does not assert that no plan ran before the press. The reviewer calls it optional: H4's red on the base and with the line taken away shows that the wait was open. **Advice:** leave it; it would be a code line after the gates for no new knowledge.
- **E2, older than this piece:** no test fails when `reissueUnrestricted` no longer drops a waiting move. The shipped code is right; a user would meet a break there by a new Colour by column inside the wait after a move, while attributes are not held. **Advice:** no node of its own. The node a-move-made-after-a-cancel-before-the-first-load-has-ended-is-not-filled works on the same wait: one line in its summary says that its form brings this test.

## 6. What follows

After your ruling: one commit of words on the branch (item 64, item 68 if so ruled, ADR-028), a narrow read of it by the reviewer clause by clause, main taken in, the closing amendment, the pull request. No Rust file is in the piece, so no macOS job is owed. Row L3 stays as it is until the next piece (ADV-2026-12-25-06 item 8).

---

**The custodian's paper, made by a script from the two gate reports, the code and the documents they read. It holds no ruling.**
