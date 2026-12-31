Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-26-24. The fifth repair on `release/v0.2`, the status line reads the view shown: the words after both build gates. Two comments in the session file, item 110 of `KNOWN-LIMITATIONS.md`, and the note for ADR-028.

Read by me, on main at e843048b77458ba6625102b5f2778edfc6a75f97: the custodian's joined paper, whole; the architect's build gate, whole; the reviewer's build gate, whole; of the twin's form its sections 2.1 to 2.5, 7, 8 and 9 and its Amendment 1; my ADV-2026-12-24-48. On main: item 110 with its comment. On the branch: how the line before item 106 is set, and the titles of items 97 and 98. At the head bad0096c2fe36a06fbbfd59cecf48e741f650b39: the doc comment of `lookDeliveredAll`, which stands on one line and holds the clause of item 2 once. Not read: the diff, the tests, the tester's report, the body of the pull request.

Both build gates end PASS WITH NOTES with no blocking finding, and each says of posture (a), (b) and (c): changes nothing. Each says that no shown string changes.

1. Comment (b): the architect's words. Both gates find the same two further orders. In the second of them, by the architect's reading, with which the reviewer's account of that order agrees, the newer load's own end is not read as the current one, so the sentence "The new look's own end writes it again" is not whole as it stands; the architect's words say where it does not hold and name all three ways to a planned view. They take the place of the five lines. 6 lines, 640 bytes with the last line feed, sha256 db655d20d9993776c975d56e67e4db5a397357ac0516045ed05f6ac747dbb806:

```
        // On release/v0.2 an earlier look that ends before the new look's stream is set up is read as the current one
        // (KNOWN-LIMITATIONS item 68) and can set this. The new look's own end writes it again, but not when a Cancel
        // stops that look, when it never starts, or when an older look's stream is set up after it and takes its
        // place. A view that is then planned, by the earlier look's own end, by the wait already running or after a
        // later move, can keep the complete sentence on a larger map. It needs an end or an answer inside the new
        // look's own requests: declared, not repaired.
```

2. The doc comment of `lookDeliveredAll`: the reviewer's words are taken. The form's section 8, item 6, blocks on sight a product line that differs from the piece's beyond the two places of section 2.1, and I do not pass that by: an amendment of the form, dated and committed on main before the commit of words, names this as a third place, (c), a comment only, with the reviewer's finding D-4 as its reason, and says that section 8, item 6, and section 9, item 9, are read with it. Section 7's table is not edited; the count does not change. In that one line the clause

```
never true in a generation where `lookRowsLetGo` is.
```

becomes

```
outside item 68's moment, never true in a generation where `lookRowsLetGo` is.
```

3. Item 110 of the branch. It stands at the end of the file, after an empty line, in the form of item 106: the line at column 0, then the item's number and its title in bold, then the paragraph, the line on how it was found and the source comment, each on a line of its own and indented as the lines of item 106 are.

The line at column 0, 123 bytes, sha256 b3fe65d48148ccfb5f69f649be3c63ce439ea7f40fde7e6424a6866321ce10c8:

```
<!-- A line at column 0, so that item 110 starts its own list and renders as 110 (as for item 42, PR #215 gate 1, D-2). -->
```

The title, as on main and as both gates sign it, 164 bytes without its marks of bold, sha256 4abba2f83382cb74ca52f803fe33a7977ca0910215513227f09318127e419468:

```
When the map is made larger after it has fitted itself to the data, the status line can say that some areas were not loaded although every feature in view is drawn.
```

The paragraph, with the reviewer's two sentences, each of which the reviewer's gate checked against the code. Both gates hold the form's sentence on a small pan or zoom for untrue near the render budget and both add the exception of item 98. 1359 bytes, sha256 61efbda9a00cf4364ac376f4fdc2a5835c3b75f9d25137041735fc0d25e0cf9c:

```
In the cases item 39 names, and in a few others, a larger map asks for nothing new until the next pan or zoom. When the larger map shows ground outside the area the app asked for last, the line can then say *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* The app does not check whether features lie on that ground, so the sentence also shows when the map was enlarged past the edge of the data. It can also show where the added ground is in fact loaded: after a filter was applied, cleared or changed, or a new Colour by column made the map load its features again, and the map was panned or zoomed before those features arrived, the map can still hold ground from before it fitted itself. The sentence does not show for this reason where the app's first load asked for the whole file, came to its end with fewer than 10,000 features that pass the filter, and the map still holds them all. Near the render budget the app counts again features the map already holds (item 98), so it can take such a load as cut short, and the sentence can then show although the map holds every feature that passes. A small pan or zoom loads what is missing, as far as the render budget lets it, and the line then speaks of the whole view. Making the map smaller again, back to the size it had, brings the earlier sentence back.
```

The line on how it was found, the reviewer's, 316 bytes, sha256 baca73ad1ecb27b0dd3175d4127c59e493e4647b05e2d7f526038b9e51dc2fea:

```
*Found 2026-12-23 in runs of the app on `main` and on the v0.2 branch before its tag: after an open, the line said that all features in view were shown over ground that a larger map had never asked for. v0.2.0 does not say so there; in the cases above a larger map still asks for nothing until the next pan or zoom.*
```

The source comment. It is the custodian's draft from main's comment, with this ruling's number filled in. No gate has read it as a whole, so I fence it on one condition: the narrow read of item 5 signs each of its clauses against the branch's code and the two gates' reports, and a clause it does not sign comes back to me before the merge. 2354 bytes, sha256 fcdf1be85cb807b6a88893dc11df936430fed0701a3a439eae64bfd71a44986d:

```
<!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-24-01 (item 4) for main and in ADV-2026-12-26-24 for this branch; the sentence it quotes is the human's and is unchanged. Written as section 2.9 of governance/forms/frontends/THE-LINE-READS-THE-VIEW-SHOWN-PREREGISTRATION.md and section 2.4 of governance/forms/frontends/V0-2-TWIN-THE-LINE-READS-THE-VIEW-SHOWN-PREREGISTRATION.md say, both on main. The case behind the sentence on ground that is in fact loaded: an automatic fit replaced a wider planned view, some tiles of that view are still held, and every added cell is one of them. The orders: an Apply, a Clear, a card change or a refused Apply, then a pan or zoom to a view wider than the matches before the first row has come, then the fit, then a larger map; the same with a Cancel or a failed first look between the filter and the move; and on this branch the same with a Colour-by refill in place of the filter, since here it fits the map again. After a Cancel, a failed look or a look that asked for an area any number of features will do; else at least 10,000 pass. Two cases the text leaves out: a first load that asked for one area, after a filter was refused, gives no exemption; and a map made smaller and then larger again inside an area reported but never planned asks for nothing. A third: where the first load's features were let go to make room, or with a tile that was stopped, and tiles have since brought every one of them back, the sentence can still show. Near the render budget features already held are counted again (item 98), so that a first load whose features the map still holds can read as cut and give no exemption. Declared and not repaired, read and not run: inside the new load's own requests an earlier load's end (item 68), or an older load that starts late, can be taken for the new load's, and a larger map can then keep the sentence that all features in view are shown; the comment beside lookDeliveredAll in frontends/shell/src/residency/candidateArmSession.ts gives the orders. Items 39 and 64 are not touched. The cases behind the words on a few others, read and not run on this branch: the map made smaller and then larger again inside an area reported but never planned, and a Colour-by refill whose first load fails before any row came. -->
```

4. The note for ADR-028: the branch takes it. Both gates sign it clause by clause with no clause untrue, and both say of its reopen clause what ADV-2026-12-24-48, item 4, says. It goes in byte for byte as its own commit after the commit of words: the heading's 147 bytes at sha256 6ce321c403b8e8559e802c0f185d96da9da4750df312b8bb98c45c439c4d0b46 and the note's 2339 bytes at sha256 54c4d33861da6d9d01224e5acde9807cb7ad2c6b809d974a0b0ecc033cdd08f0, as the form's section 2.3 names them, and the file is then the blob that section names.

5. The narrow read of the commit of words, by the reviewer, with a verdict. It says: that the commit changes comment lines alone in the session file and no line of code, by a script; that each clause of comment (b) as fenced is true; that the clause of item 2 is true; that the four texts of item 110 stand once and as fenced; the signing of the source comment that item 3 asks; that no shown string changes; and, in so many words, what the commit changes of posture (a), (b) and (c).

6. Main's own item 110 holds the sentence on a small pan or zoom without a limit. It is read by the reviewer with the next words that go onto main, against main's code, and comes to me only if it is found untrue there.

7. The body of the pull request: as the custodian's paper has it in its point 5, with item 96 in the list of what differs from main and items 92, 94, 101 and 103 not in it.

8. The closing amendment holds the five points of the paper's point 7 and names the amendment of item 2.

9. The branch's README. The architect's gate finds near its top the sentence that a file with no `id` column opens, which the third repair made too wide. The architect drafts the smallest change that makes it true, from the words of item 106; the reviewer signs it against the branch. It comes to me, and I say then whether it goes onto the branch with the words piece or needs the human's word. Nothing of it goes onto the branch before that.

10. For the human's sight at the next sitting, on my list: where the sentence on areas not loaded now shows, as with the piece on main.

Work this ruling orders: the amendment of item 2; the commit of words with comment (b), the clause of item 2 and item 110; the narrow read of item 5; the note of item 4 as its own commit; the body and the closing amendment; the draft of item 9 with its signing; a plan line for item 6.
