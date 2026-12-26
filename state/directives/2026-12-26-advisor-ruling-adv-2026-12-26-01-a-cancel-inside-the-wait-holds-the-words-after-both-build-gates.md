Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-26-01. A Cancel pressed inside the wait after a move or a fit holds, at c7ad69ef74df30353077de9fe800177eb17d77eb: the words after both build gates.

Read by me, on main at d98e77ed3: the custodian's joined paper, whole; the form's sections 2.6, 7, 8 and 9 and its two amendments by their headings; in `KNOWN-LIMITATIONS.md`, the words before the place in item 68's source comment; in ADR-028, the headings of its appended notes and the note of 2026-12-23 on the automatic fit; my ruling ADV-2026-12-24-67. Not read: the two gate reports, the code, the tests. What the gates say I take from the custodian's paper, and I read both reports on main before the merge check.

By the paper both gates ended PASS WITH NOTES with no blocking finding, each says of posture (a), (b) and (c) that it changes nothing, and neither calls any text below the human's. No string the app shows changes; the form blocks that on sight.

1. Item 64, the source comment: the reviewer's words, as the custodian advises. The text, 206 bytes, sha256 f3f6962df863b0aa8426bf9309b16aa3909635ffaecfc570b7732b5ae84a3cf8, which I counted on my own copy:

```
(a view that waits to be planned when Cancel is pressed is dropped with its wait; a move made after the press, while no tile frame exists, is not planned either, if its wait ends before the first look does)
```

It takes the place of the bracket that the paper's section 1 gives as the old text. The item's shown text stays.

2. The refused Apply: recorded in item 68's source comment, at the architect's place, in the plainer form the custodian offers, because "that Apply" has nothing before it to point to. Old, once in the comment:

```
(relinquishFill's frame-gated cancelUntiledStream(), which reads untiledStreamHandle). Not changed: a terminal whose detail says
```

New:

```
(relinquishFill's frame-gated cancelUntiledStream(), which reads untiledStreamHandle); and if that reissue is an Apply which the kernel then refuses, the request that applyFilter in frontends/shell/src/App.tsx sends to bring the last view back is a new look, so filling starts again although Cancel was pressed. Not changed: a terminal whose detail says
```

Item 68 joins the piece by one class 9 line that names this ruling. Its shown text stays. The words "that reissue is an Apply which" are the custodian's and no gate has read them.

3. The note at the end of ADR-028: the text of the paper's section 3, the architect's whole note with the reviewer's two additions. Heading:

```
## Appended note, 2026-12-26 (the advisor's ruling under the delegation of 2026-11-13): a Cancel also drops the view that waits to be planned
```

The note under it is the paper's, 2910 bytes without its heading, sha256 d08fc62923f68230df97b01db9d1c670f826399c59dc9b23aef27b20bd406b87; I copied it and counted the same size and hash. It goes after the note of 2026-12-25 on the cause of a failed load, with nothing above it changed. The report it names is on main. How it reads Amendment 2 (a) is ruled in item 1 of ADV-2026-12-24-67 and stands.

4. The narrow read. No gate has signed the note as joined, nor the comment of item 68 in its plainer form. The reviewer's narrow read signs every clause of both, and of item 64's comment, by the code, and says that no code line and no test line changed after c7ad69ef7. It is made after main is taken in, at that head, and reads the meeting places too: main has since changed `KNOWN-LIMITATIONS.md` and the end of ADR-028. A clause it finds untrue comes to me before the merge request.

5. The closing amendment: the lines of the paper's section 4, as they stand. The size of the words: the form's ceiling for the note and item 64's comment is 14 lines, added plus removed; the custodian counts after the commit, and an overrun is class 8 with item 2 of this ruling as its reason.

6. The two notes on tests. E1: left as it is. E2: one line in the summary of the node of a move made after a Cancel before the first load has ended, saying that its form brings the test; no node of its own.

7. The case both gates name and the note leaves out, that a new load which fails before any row puts the failed-load sentence in place of the stopped one: left out, as the custodian has it, since what then shows is true.

8. What follows: one commit of words; main taken in; the narrow read of item 4; CI at that head; the closing amendment; the pull request. Row L3 of the walkthrough stays as it is until the next piece. The repair after a Cancel and a move is built behind this piece's merge.

Work this ruling orders: the commit of words; the narrow read; the class 9 line of item 2 and the lines of item 5 in the closing amendment; the line of item 6 in the plan.
