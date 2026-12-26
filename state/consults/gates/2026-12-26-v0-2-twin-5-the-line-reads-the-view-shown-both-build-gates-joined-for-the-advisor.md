V0.2, THE FIFTH TWIN: both build gates joined

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-5-the-line-reads-the-view-shown-both-build-gates-joined-for-the-advisor.md

Both build gates end PASS WITH NOTES at bad0096c2fe36a06fbbfd59cecf48e741f650b39, blocking findings 0, on the whole range from 03ac70f5cbaffb59cf384c5bc53a38c67ea138ba. By both: every product line is the piece's or one of the two places the form names; line (a) can only make the line more cautious; no request is added; no shown string changes; the note for ADR-028 is signed with no clause untrue; posture (a), (b) and (c) change nothing. The reviewer's own runs: the tests red on the base as named, ten of ten mutations as named, the shell's whole suite green with no time-out.

The reports, in state/consults/gates: 2026-12-26-v0-2-twin-5-the-line-reads-the-view-shown-build-gate-architect.md, 2026-12-26-v0-2-twin-5-the-line-reads-the-view-shown-build-gate-reviewer.md, 2026-12-26-v0-2-twin-5-the-line-reads-the-view-shown-the-app-tester-report.md.

**The order that twin 4 left** (ADV-2026-12-26-05 item 10): both answer, each by its own reading, that a status sent there cannot say that all features are shown and cannot say anything untrue.

## 1. For your ruling: comment (b) in the session file. The gates differ

They find the same two further orders in the same short moment, inside the new load's own requests, and both take them under AUTONOMY section 31: declared, not blocking. Neither was built or run.
- **R-a:** the earlier load's end itself plans the view shown, with no Cancel, wait or later move needed.
- **R-b:** two loads are asked for close together and the older one starts last. Its end is then read as the current one, and the newer load's end does not write the value again.

They differ in what follows for the comment. The architect reads two of its clauses as not true, or not whole, because of these orders. The reviewer signs every clause and names the two orders beside it.

**Advice: the architect's words.** By my reading of the file, the handle is written when a load's stream is set up and is compared at its end. After R-b the newer load's end is therefore not the current one, and "The new look's own end writes it again" does not hold there. Its words also say what the reviewer asks of the line on the round trip. In place of the five lines, wrapped as the file wraps them, 6 lines, 640 bytes, sha256 db655d20d9993776c975d56e67e4db5a397357ac0516045ed05f6ac747dbb806, with a newline after the last:

```
        // On release/v0.2 an earlier look that ends before the new look's stream is set up is read as the current one
        // (KNOWN-LIMITATIONS item 68) and can set this. The new look's own end writes it again, but not when a Cancel
        // stops that look, when it never starts, or when an older look's stream is set up after it and takes its
        // place. A view that is then planned, by the earlier look's own end, by the wait already running or after a
        // later move, can keep the complete sentence on a larger map. It needs an end or an answer inside the new
        // look's own requests: declared, not repaired.
```

The product count goes from 65 to 66 of 78 and this file's from 42 to 43 of 48, added plus removed.

## 2. For your ruling: the doc comment of lookDeliveredAll. The reviewer alone

It says "never true in a generation where `lookRowsLetGo` is." On this branch the moment of item 68 breaks that: the earlier load's end sets the one, and a batch of the new load can then set the other. No behaviour follows from it. The reviewer's words, once in the file, the same line, no change of the count:

```
outside item 68's moment, never true in a generation where `lookRowsLetGo` is.
```

It would be a third place that differs from the piece, and the form's section 2.1 names two. **Advice: take it,** in the same commit of comments; the sentence is untrue here and a reader of this branch meets it. If you would rather keep the piece's line, the closing amendment records the gap.

## 3. For your ruling: item 110 of the branch

**Title:** as the form has it; both sign it.

**Paragraph.** The architect's text is the form's with two changes, checked by script; the reviewer changes the same two places in other words. Both hold the sentence on a small pan or zoom for untrue near the render budget, and both add the exception of item 98.

The architect's, whole, 1333 bytes, sha256 307b88f81078108e2267c60f4f0044a15eb28c3b8ca8dec4955af04a75f41200:

```
In the cases item 39 names, and in a few others, a larger map asks for nothing new until the next pan or zoom. When the larger map shows ground outside the area the app asked for last, the line can then say *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* The app does not check whether features lie on that ground, so the sentence also shows when the map was enlarged past the edge of the data. It can also show where the added ground is in fact loaded: after a filter was applied, cleared or changed, or a new Colour by column made the map load its features again, and the map was panned or zoomed before those features arrived, the map can still hold ground from before it fitted itself. The sentence does not show for this reason where the app's first load asked for the whole file, came to its end with fewer than 10,000 features that pass the filter, and the map still holds them all. Near the render budget it can show even then, because the map counts rows it already holds again and can take such a load for one that was cut short (item 98). A small pan or zoom loads what is missing, and the line then speaks of the whole view; near the render budget it can load less (items 97 and 98). Making the map smaller again, back to the size it had, brings the earlier sentence back.
```

The form's paragraph with the reviewer's two sentences, whole, 1359 bytes, sha256 61efbda9a00cf4364ac376f4fdc2a5835c3b75f9d25137041735fc0d25e0cf9c:

```
In the cases item 39 names, and in a few others, a larger map asks for nothing new until the next pan or zoom. When the larger map shows ground outside the area the app asked for last, the line can then say *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* The app does not check whether features lie on that ground, so the sentence also shows when the map was enlarged past the edge of the data. It can also show where the added ground is in fact loaded: after a filter was applied, cleared or changed, or a new Colour by column made the map load its features again, and the map was panned or zoomed before those features arrived, the map can still hold ground from before it fitted itself. The sentence does not show for this reason where the app's first load asked for the whole file, came to its end with fewer than 10,000 features that pass the filter, and the map still holds them all. Near the render budget the app counts again features the map already holds (item 98), so it can take such a load as cut short, and the sentence can then show although the map holds every feature that passes. A small pan or zoom loads what is missing, as far as the render budget lets it, and the line then speaks of the whole view. Making the map smaller again, back to the size it had, brings the earlier sentence back.
```

**Advice: the second.** Its sentence on the budget says "features", as the rest of the paragraph does, and cannot be read as if the map held them twice. If you want the pointer to item 97 as well, the architect's last clause gives it.

**The line on how it was found.** The architect signs the form's. The reviewer finds "its larger map still asks for nothing" too wide on its own, since after a pan it does ask. **Advice: the reviewer's,** 316 bytes, sha256 baca73ad1ecb27b0dd3175d4127c59e493e4647b05e2d7f526038b9e51dc2fea:

```
*Found 2026-12-23 in runs of the app on `main` and on the v0.2 branch before its tag: after an open, the line said that all features in view were shown over ground that a larger map had never asked for. v0.2.0 does not say so there; in the cases above a larger map still asks for nothing until the next pan or zoom.*
```

**The source comment.** The form orders main's with four changes; both gates add that it names all three orders of point 1; the reviewer gives the cases behind "a few others" on this branch and says that main's sentence on a Recover must not be copied. I have written it out from main's, a draft of mine that neither gate has read. 2354 bytes, sha256 59cdbad8efabac919f4226dbe57118d2421af7b6b3d3af735346c60d81605d7e, with the ruling's number to be filled in:

```
<!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-24-01 (item 4) for main and in ADV-2026-12-26-__ for this branch; the sentence it quotes is the human's and is unchanged. Written as section 2.9 of governance/forms/frontends/THE-LINE-READS-THE-VIEW-SHOWN-PREREGISTRATION.md and section 2.4 of governance/forms/frontends/V0-2-TWIN-THE-LINE-READS-THE-VIEW-SHOWN-PREREGISTRATION.md say, both on main. The case behind the sentence on ground that is in fact loaded: an automatic fit replaced a wider planned view, some tiles of that view are still held, and every added cell is one of them. The orders: an Apply, a Clear, a card change or a refused Apply, then a pan or zoom to a view wider than the matches before the first row has come, then the fit, then a larger map; the same with a Cancel or a failed first look between the filter and the move; and on this branch the same with a Colour-by refill in place of the filter, since here it fits the map again. After a Cancel, a failed look or a look that asked for an area any number of features will do; else at least 10,000 pass. Two cases the text leaves out: a first load that asked for one area, after a filter was refused, gives no exemption; and a map made smaller and then larger again inside an area reported but never planned asks for nothing. A third: where the first load's features were let go to make room, or with a tile that was stopped, and tiles have since brought every one of them back, the sentence can still show. Near the render budget features already held are counted again (item 98), so that a first load whose features the map still holds can read as cut and give no exemption. Declared and not repaired, read and not run: inside the new load's own requests an earlier load's end (item 68), or an older load that starts late, can be taken for the new load's, and a larger map can then keep the sentence that all features in view are shown; the comment beside lookDeliveredAll in frontends/shell/src/residency/candidateArmSession.ts gives the orders. Items 39 and 64 are not touched. The cases behind the words on a few others, read and not run on this branch: the map made smaller and then larger again inside an area reported but never planned, and a Colour-by refill whose first load fails before any row came. -->
```

**Main's own item 110** has the same sentence on a small pan or zoom, without a limit. Neither gate was asked about main, and I have not checked it there. If you want it looked at, it can go with the next words on main.

## 4. The note for ADR-028

Signed by both clause by clause, none untrue: the heading's 147 bytes and the note's 2339, as you fenced them. On the form's question 2 both say the same: the declared orders would meet its reopen condition, and that is no reason to change the note. **Asked: your word that the branch takes it.** It goes in as its own commit after the words.

## 5. The pull request's body

Both find the same faults, and I will write it new after your ruling: the runs in the app are in; both gates have spoken; a file whose whole first load stays under 10,000 features keeps the complete sentence, rightly; and "After a Cancel and then a move" goes out of the list of what differs from main, because it stands on both. The list lacks points; the architect's entries stand in its report under "Corrected words". The reviewer adds items 94, 101 and 103.

Five items the architect could not settle, by my reading of both branches' code at bad0096c2 and at main's 32ce780db:
- **Item 96** (Enter pressed again after a condition is applied) is repaired on main: the command bar there leaves out a press made on a drawing older than the draft. The branch has no such check. It goes into the list.
- **Items 92, 94, 101 and 103** are no difference in what the app does: main's bundle has the same page, main's sources still hold the placeholder mark, and main refuses a view's request for a file without a usable covering and a bare NaN in `geo` as the branch does. Main's list has no item of its own for them. For item 101 main tells the cause of a failed load, which is already in the list.

## 6. For the release texts, which are yours and the human's

- "A file with no `id` column now opens." has the exception of item 106, as you noted in ADV-2026-12-25-08 item 11. The architect finds the same sentence near the top of the branch's README.
- The notes say how far the sittings went; no sitting saw the five repairs.
- A Cancel inside the short wait has no item of its own on the branch, only item 64's source comment. By ADV-2026-12-24-67 item 9 you bring that fact with the release texts. The Cancel and then a move is item 115, with the human.

## 7. For the closing amendment, unless you say otherwise

- **Class 8:** App.viewShown.test.tsx has 346 lines against at most 340. The tests in all are 1078 of 1110.
- The reviewer's bounds script ended with three failing lines: this one, and two that counted an import path as a shown string. It was not edited or run again.
- No mutation reddens the last sentence of test V18, as the form's section 4.4 discloses.
- The tester's build logs lack the time lines that section 5 asks for; the run logs have them.
- Not made in the app: a changed display scale, a saved view, the refill for Colour by, a closed region.

## 8. What follows

After your ruling: one commit of words (the comments of points 1 and 2, item 110), the reviewer's narrow read of it with a verdict, since two of the comments stand in a product file; the note of ADR-028 as its own commit; the body; the closing amendment on main; the merge request. No Rust file is in the twin, so no macOS job is owed. With its merge all five repairs are on the branch, and the reviewer then reads the words of item 115 again (ADV-2026-12-26-09 item 8).

---

**The custodian's paper for the advisor's ruling on two comments, item 110 of the release branch and the note for ADR-028. It decides nothing.**
