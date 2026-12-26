Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-05. The click's answer in the status bar: the words after both build gates.

Read by me, on main at 90392cdf1ac76fd7a88980230d3b05e05604441e: the architect's build gate whole; of the reviewer's build gate the verdict, checks 1 to 10, the findings and the part to the advisor. On the piece's branch at 235b8ce857d95c5789af21638542698eda1365b3: the diff of the walkthrough, of the limitations file, of the e2e README and of the four product files; the generator's declaration of the four rows of `polygons-overlap.parquet`; the status bar's style rule; the frame's first state. On the several-features branch at a484029dbf00d54b7d7d52f82f40ec031638aec3: clauses 1 to 8 of Amendment 5 of ADR-028. Not read: the test files, the e2e file beyond its head comment, the reviewer's scripts, and the report of the three suites, which is not on main yet.

Both gates ended PASS WITH NOTES at that head, with no blocking finding, and each says of posture (a), (b) and (c) that the piece changes nothing.

1. Rows AN1 to AN3: the architect's three. The file has two squares that overlap, one that lies apart, and one feature of two overlapping parts, so "one feature" can lead to a place that answers "several"; and a row that does not say whether the Inspector is open cannot be run twice the same way. The reviewer found the drafted rows true; that is not in question. The architect's clause table stands behind the new ones.

```
| AN1 | In Navigate, with nothing pinned, close the Inspector (Ctrl+I). Click the square that lies apart from the others. | The status bar names the clicked feature by its id, with the button **Open the Feature tab** beside it. The Inspector stays closed and the map stays where it was. **Record:** did you see the answer? Where did you look first? |
```
350 bytes, sha256 c408478fd5506e6d3d8dc5156b3da578153f328cd5cf41843be0c2efa7da7d10.

```
| AN2 | Open the Inspector (Ctrl+I) and choose Style. Click the square that lies apart, then an empty place on the map. | The status bar answers each click: first the feature's id, with the button beside it, then that no drawn feature was found there, with no button. Style stays in front. **Record:** did you see each answer? Where did you look first? |
```
354 bytes, sha256 bee63fcf7b85e54ab67af15268abb70b558cf87794fe61123bc0a31ff67c0f6f.

```
| AN3 | Close the Inspector again (Ctrl+I). In Navigate, with nothing pinned, click the square that lies apart, then press the button beside the answer. | The Inspector opens on the Feature tab and shows that feature, and the answer and its button leave the status bar. The map becomes narrower, as it does when you open the Inspector with Ctrl+I. **Record:** did you see the button without looking for it? If you have a screen reader at hand: was the answer spoken after the click? |
```
484 bytes, sha256 ffa4bbed0a93f08cb26c5687ceb5351b1a1974d0b36f72287160ef0658500f70.

2. The Part's introduction. One sentence changes, and nothing else in that paragraph. The new sentence is mine.

Old:
```
The rows are the architect's words (S5 of that form's architect gate), and the Part is the worker's draft for the advisor's ruling, not the human's or the advisor's.
```
165 bytes, sha256 f3ef843c6e4cfc43a19b28fab99c0ef67bd795e679ca1371634a91e86fda5eb3.

New:
```
The rows are the architect's words from the build gate, ruled by the advisor in ADV-2026-12-24-05 under the delegation of 2026-11-13, and not the human's.
```
154 bytes, sha256 bd68034a94afa64d34fa0807a7b2c8ee54753278daaf7be8bfbe1609ef6e3bfe.

3. The dated note under Part W stays as the branch has it. Both gates find it true. For the merge check:

```
**Dated note, 2026-12-24 (the click's answer in the status bar, `governance/forms/frontends/A-CLICK-IN-NAVIGATE-ANSWERS-WHERE-THE-USER-LOOKS-PREREGISTRATION.md`; appended under this result log, not edited into W7).** From that piece's merge, at row W7, with the Feature tab out of sight, the click's answer comes in the status bar, and the selection does not change. Part AN runs the new behaviour.
```
398 bytes, sha256 e746811b0185f2c014b6753469566d40d4b18d3547ae8146dc823fce9695ec35.

4. The limitation item. The title stays. In the paragraph the sentence on scrolling is the reviewer's (finding D1): it says what the model gives, an answer wholly or partly out of sight, and it promises nothing about reading by scrolling beyond what the style rule gives. Every other sentence is as the branch has it, and both gates' clause tables cover them. The number is given again when the branch last takes main in.

Title, after the number:
```
**A click's answer in the status bar can be out of sight, because it comes after the bar's other items.**
```
105 bytes, sha256 b3d23acec5b048b4fc2cf94b5d7b3b1441677b493b1d745e524a00e87ed5af91.

Paragraph, after its four spaces:
```
While the Feature tab is not in sight and the dataset's session has not ended, the app answers a click on the map at the end of the status bar. The bar is two lines high. When its other items leave no room for the answer on those two lines, the answer stands below them, wholly or partly out of sight, and you cannot read it whole until you scroll the bar. This can happen while the bar says that filling has finished because the render budget is full, that attribute values could not be kept, or that a selection ended, and more easily in a narrow window. The Feature tab also says what the last click was.
```
607 bytes, sha256 0b11a10dd4c2e9f3c57393804496a47fc76e6404ec9141741e698b217473a028.

The comment under the item, its first two sentences. The rest of the comment stays.

Old:
```
<!-- DRAFT wording of the worker (build stage of the piece click-in-navigate-shows-nothing-when-the-inspector-is-closed), not the human's words, for the advisor's ruling before the merge request. The item is the reviewer's draft in the narrow read of the form (governance/forms/frontends/A-CLICK-IN-NAVIGATE-ANSWERS-WHERE-THE-USER-LOOKS-PREREGISTRATION.md section 7.1), copied by script.
```
387 bytes, sha256 71e23115c2468e93678d24b8265f8aa6cc5a16eafea07e6ca2bb0a6c0cbfd363.

New:
```
<!-- DRAFT wording of the reviewer (the narrow read of the form and the build gate of the piece click-in-navigate-shows-nothing-when-the-inspector-is-closed), ruled by the advisor in ADV-2026-12-24-05 under the delegation of 2026-11-13, and not the human's words. The item is the reviewer's draft in the narrow read of the form (governance/forms/frontends/A-CLICK-IN-NAVIGATE-ANSWERS-WHERE-THE-USER-LOOKS-PREREGISTRATION.md section 7.1), with its sentence on scrolling replaced by the reviewer's sentence of the build gate (finding D1).
```
536 bytes, sha256 83621e961eb7f6a2ee546ad2588ac0851bfae8abe385cd44260dff4c2918d7ac.

5. The sentence on the scroll bar's width is left out of the item. The architect says that it rests on reading only, and the reviewer's model puts the case in a band of about 17 px of window width under one notice. An item that tells the user where an answer can be out of sight does not carry a clause that nobody has seen on a screen. It goes into the closing amendment as one line beside finding F7's three, said as it is known: by a model, not measured, a band of window widths in which the bar's scale can move to a third line when the answer makes the bar scroll, reachable by scrolling.

6. Clause 5 of Amendment 5 of ADR-028. The architect is right that "says nothing", read word by word, sits badly with a sentence the app shows. My last fence of that amendment will not keep those two words. I do not fence the replacement here: it comes with the whole amendment after the repair of several features, with both gates' clause tables, and each gate's second word of ADV-2026-12-23-31 item 3 is given on that text. "Names no feature" is the candidate. The bar's sentence for a click on nothing stays as ruled.

7. Two source comments and one README clause, in the same commit.
- The doc comment of `clickAnswerOf` gains the architect's line (finding F2), as written:
```
 * Not covered (AUTONOMY section 31): between a batch leaving the map and the next draw, a feature still on the screen can give the sentence for nothing (the comment of `hoverAnswer`, canvas/pickedHere.ts).
```
206 bytes, sha256 8f4263675d93daf726c9a3ad5b508ae1d57c995fbc9acf0ce493480a9b4f52fe.
- The head comment of the e2e file gains, after its list of steps, the architect's words (finding F8), as written:
```
and three for the click's answer in the status bar (E-CA-CLOSED, E-CA-TAB, E-CA-OPEN; see the comment above them), each at the two sizes: fourteen steps, twenty-eight step runs in all
```
183 bytes, sha256 2879ba3c011b90929bd22262ca2037d462d7d63a2c5ae28b894b90f642a2522e.
- The e2e README, the reviewer's nit. Old:
```
and that each lies whole inside the bar as its last child,
```
58 bytes, sha256 acc818c714d9cb4cce0c3c09276f2099ffe2bdee0efc051e056e5649dbfbfb79.
New, mine:
```
and that each lies whole inside the bar, in the group that is the bar's last child,
```
83 bytes, sha256 622334e4f0181ab6dcd89b40a683f77b925820be14aa37626615b64156337c82.

8. What goes into the closing amendment and is not otherwise acted on: the three files over their own row as class 8, with section 7 not edited (F5, D2); F7's three lines and item 5's one; E1, that the hover at the old pixel is recorded and proves nothing; E2 and E3 as known gaps of the suite and the tests; the type `ClickAnswer`, exported with no importer (F6, A1), which stays, since its function has its product caller. E4: I read the typecheck in the pull request's checks at the merge check.

9. Finding F1. Section 9 item 4 is read as the architect reads it: the selection, layout and command-bar suites exit clean at the head the merge request names. The run at 235b8ce85 closes the finding for these two verdicts once its report is on main. The branch still takes several features in, and that changes the picking path, so the three suites and the piece's own suite run again at the final head, before the gates' second word.

10. The commit that follows is words only: the fences of items 1 to 4 and 7, each byte for byte. Neither gate asks for a re-gate of it. At the merge check I compare each fence with the branch.

11. The human's strings. The diff changes no line that the human has sat and no code that builds one: the answer's group is a new last child of the bar, and the Feature tab's own line for the last click is the same text from the same function. Nothing of this piece goes to the human.

Work this ruling orders: one words commit on the click piece's branch with items 1 to 4 and 7; the lines of items 5 and 8 in the closing amendment when it is written; the suites of item 9 at the final head after the branch has taken several features in. No build and no gate now.
