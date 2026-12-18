Advisor's ruling under the delegation of 2026-11-13.

Strings group G-VI, the human's wordings from block (vi): the draft form's twelve open points ruled. Nothing goes to the human as a question. The piece is on main only and behind everything of v0.2 and the wide decimal.

Read by me: the architect's draft of the form as filed on main at 27b730d2, its sections 1 to 6; the human's block (vi) answers as filed, the lines on P7 and T6; what the G-N2 form says of N6; on main, how the engine builds the mixed-kinds text today; ADR-034 decision 7; my rulings ADV-2026-12-07-05 items 2 and 8 and ADV-2026-12-18-35 item 3. Not read: the draft's list of files read; the shell's two error classes and their tests; deck.gl.

1. **Point 1, the Point with a NaN coordinate: nothing changes.** The human's cell begins "Use the N6 correction". N6's replacement words are the ones the human said yes to on 2026-12-05 and approved with ADV-2026-12-06-14; they are on main since G-N2 and on `release/v0.2` since its twin. ADV-2026-12-07-05 item 2 already read the cell so: "in the words of N6". The sentences that follow the colon in the cell are their account of that correction and its reason, not a second wording. So the string stays as it is, the form drops it, and no question is asked. I list this reading in the day's digest so that the human can overturn it.

2. **Point 2, the mixed-kinds sentences: one template.** For the two declared sets the human worded, the text is their two sentences byte for byte, checked by the script against block (vi). For every other set that mixes kinds the text follows the same pattern in my words, and the source comment says which is whose:

````text
This geometry column declares both {A} and {B}. This version cannot read {kinds} from the same column.
````

   for a set of two type names, and for a set of three or more:

````text
This geometry column declares {names}. This version cannot read {kinds} from the same column.
````

   - `{A}`, `{B}` and `{names}` are the declared type names, each written as the readable set spells it, each once, in the order the file first declares them; `{names}` is joined as the readable set is joined today, "A, B and C".
   - `{kinds}` is the kinds present, as "polygons", "points" and "lines", in that order, joined the same way.
   - No text from the file reaches the message beyond those five names.

3. **Point 3, the batch encoding mismatch.** The human's two sentences are the message. One sentence of mine follows them in the same message and holds the list, so that it is kept without a new field:

````text
 The shell reads {the five encodings, joined as today}.
````

   It begins with one space. `{x}` and `{y}` are filled as today, quoted, and the case of a batch that names no encoding is filled as today. The source comment says that sentences 1 and 2 are the human's and the third is mine.

4. **Point 4, the picking limit.** The human's two sentences. The number is rendered from the constant with a comma every three digits, fixed and not taken from the machine's locale; `{n}` is plain digits as today. The source comment says that ordinary use does not reach this message and on which arm the batch is not drawn.

5. **Point 5, the mark on the six kept messages: not this form.** The human's "keep" makes those words theirs, so the mark should lift. That is a change of text alone in several places with its own tests. It gets a plan line of its own, S3, for after the tag.

6. **Point 6: the two prefixes stay.** The human's sentences replace the detail only.

7. **Point 7: the architect is right and my sentence was wrong.** ADV-2026-12-18-35 item 3 says neither main nor `release/v0.2` holds the human's sentences. The branch's walkthrough holds them, in the result logs of the sitting. What holds is: no product file on either holds them.

8. **Point 8: no question on v0.2.** ADV-2026-12-07-05 item 8 said I would ask the human once which of these strings v0.2 carries. Their approval of ADV-2026-12-17-05 item 1 has since settled it: the branch takes no other change of main. The group is on main only, with no twin, and that these wordings are not in v0.2 is a point I give them for the release notes.

9. **Point 9:** the two tests are renamed as the draft proposes, unless the claims check fails on a filed form that names an old name; then the old name stays and the test's doc says why.

10. **Point 10:** the architect drafts the Old and New for the walkthrough's dated note and for the comment of item 31 with the form. They come to me before the worker starts. Item 31's visible words are the human's and do not change.

11. **Point 11:** the form gate is the reviewer alone. Both build gates.

12. **Point 12, ADR-034 decision 7.** Its sentence "engine facts only" and its bar on a consequence that belongs to another module bind the mixed-kinds text, and the human's sentences keep both. Its words "and the readable set" describe the refusal of a type outside that set, which is what the decision's heading names; for a mixed set every declared type is in the readable set, and the text need not list it. The ADR is not edited. The form records this reading.

Work this ruling orders: the architect's form from the draft with these points entered, when it is free of v0.2 and the wide decimal; the Old and New of item 10; one S3 plan line for item 5.
