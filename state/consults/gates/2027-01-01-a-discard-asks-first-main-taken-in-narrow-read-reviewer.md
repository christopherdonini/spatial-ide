VERDICT: PASS - pull request 564 at 793940700, comments and main taken in, narrow read, reviewer: the words as given yes; the tree as git joins it yes; a clause made untrue by main none; the run holds yes; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read: cut/a-discard-asks-first @ 79394070045bb1cda8529e8351422f47f0ee14f8

**1. The comments.** By script: the three pairs, put into `App.tsx` of 96a148ab4, give the file of c243fd621 and of the head exactly. The commit touches nothing else. Each clause is true of the code:
- F1: `read` in `PanelQuestion.tsx` runs at a resize, at the panel's observer and when Layers closes or opens. `pressedSpan` takes the button's box as it then is.
- F2: `blocks` in `openPlace.ts` is true while a run holds the place, or while a cancelled run of that side has not settled. `confirmOpen` sets the note only when `askRef.current` is null, and the dropped open writes nothing else.
- F3: the last branch in `answerOpenAsk` and in the `question` prop is the export's.

F1 over my D2 is right. A key sets `lastPressRef` to null, so a Discard pressed by key has no box and the block takes the bottom end. My "clear of the pressed button" was not true for that case.

**2. The merge.** The tree made again from both parents equals the head's. Only the piece's 13 files differ from main, so every other file has main's bytes. In all 13, `KNOWN-LIMITATIONS.md` included, the piece's added and removed lines are as they were. That file is the only one changed on both sides.

**3. What main brought.** Item 135, its comment, and records. They speak of a publish and of links in a path. No sentence, comment, walkthrough row or limitation of this piece speaks of that; none is made untrue.

**4. The run and my gate.** Both hold. With the comments taken out, `App.tsx` is the same code at e858ae128, 96a148ab4 and here. Since my gate no other product file changed. Since the run, main also brought the residency sentence on a move and the launcher's words in `e2e/lib.mjs`; neither touches the lists, the question or the panel. This rests on reading and on the comparison: the app was not run here.

**5. Size.** 492 added and 46 removed, 538 lines in 13 files, under 720 and 13.

**6. Posture.**
(a) docs/09: changes nothing.
(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
(c) What the page may call: changes nothing.

**7. What I rest on, and what I do not know.** I rest on my scripts of today, my gate at 96a148ab4 and the tester's run at e858ae128. I ran no test today, since no code changed. I do not know how GitHub's checks end at this head, the pull request's text as it now stands, or the closing amendment, which is not in this tree. `recover.mjs` has not run with the launcher as main now has it.

**Findings.** None new. From my gate, D2 is closed by F1. E1, D1, D3, D4 and D5 go where the two rulings place them.

The checkout's status is empty; nothing of mine runs.

REPORT PATH: state/consults/gates/2027-01-01-a-discard-asks-first-main-taken-in-narrow-read-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
