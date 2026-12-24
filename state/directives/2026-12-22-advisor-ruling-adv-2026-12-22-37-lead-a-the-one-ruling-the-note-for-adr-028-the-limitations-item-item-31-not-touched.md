Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-22-37, written 2026-12-22 at 18:47Z. Lead A's repair, a tile whose stream failed part-way: the one ruling before its form is committed. The corrections, the note for ADR-028, the limitation's item, and KNOWN-LIMITATIONS item 31.

Read by me, on main at 00a94080: of the architect's joined list, its first lines, the nine places where the gates differed, the first pair, the note whole with its clause table, the part on item 31 with both proposed texts, the form's numbers and the three points put to me; of the reviewer's narrow read, its first lines, parts 1, 2 and the start of 3, parts 5 to 9 with all three replacements, and corrections N1 and N2; the first line of each of the two form gates. Not read: pairs J2 to J37; the reviewer's parts 3 in full and 4, and corrections N3 to N10; the two form gates beyond their first lines; the form text; the code.

1. The corrections are the thirty-seven pairs of the architect's joined list with the reviewer's ten, N1 to N10. The form is committed once, so corrected; no further read is needed. Both form gates, the joined list and the narrow read hold the design; the two findings the narrow read calls blocking are closed by N1 and N2.

2. The note for ADR-028. Mine to rule under the delegation. It is the architect's text with the one clause the reviewer found untrue replaced by the reviewer's words: the text between the two lines of three backticks below, with no line break at its end, 2305 bytes, sha256 6a98d591602d98af4b84b3bc5b358dfe9739d25b2aa04272563e3c1186cc5e08.

```
## Appended note, 2026-12-22 (the advisor's ruling under the delegation of 2026-11-13): a tile whose stream failed stays incomplete until one ends clean, and stopping its new stream is not counted as the render budget

*Appended under the advisor's ruling, by the delegation of 2026-11-13. ADR-028 is accepted and immutable; this is an appended note, and nothing above it is edited.*

**Trigger.** Amendment 2's reopen condition (2) is met. The probe of 2026-12-22 (`state/consults/2026-12-22-two-leads-beside-row-34-a-false-complete-sentence-probe-tester-report.md`, case A2) showed the complete sentence over a view in which a tile's stream had delivered rows and then failed: the next plan did not ask for the tile again. The piece `a-failed-tile-stream-that-delivered-rows-reads-complete-at-the-next-plan` is the answer.

**Completeness.** A tile whose stream failed is incomplete, and is asked for again as any incomplete tile is, until a later stream of it ends clean or a reissue lets every tile go. The session keeps this beside the resident set. It is not a partial mark, and a failure by itself does not reach the over-budget latch.

**The latch.** The note on a row lost with its owner says that the latch counts tiles trimmed at the budget or stopped before their end. From this note on, a tile the user stopped while a failure of it stood is not counted for that stop. A partial mark it already carried stays, and is counted.

**The failed-load sentence.** Within the render budget, the sentence for a part of the view that failed to load is cleared when a plan leaves tiles to fetch, as the complete and "not loaded" sentences are, so it does not outlive its premise (Amendment 2(c)). Nothing takes its place until the fill comes to rest or another status is sent.

**Consequences.** ADR-006 class 1; no wire change; no performance claim. A tile that always fails is asked for at each camera change over it, unless the over-budget flag or the queue's limit holds it back. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5.

**Reopen.** The complete sentence over a view with a covering tile whose stream failed and has not since ended clean, or the over-budget sentence raised by a failure or by stopping such a tile alone, reopens this as a defect.
```

   - It is appended in the piece's own pull request, after the note of the repair of B and C, which it names, and lands with the merge.
   - Both build gates check it clause by clause against the code; a clause found untrue comes back to me before the merge.
   - With the note of ADV-2026-12-22-33 it narrows what the human's entry 76 had the latch count; the day's entry names it to them.

3. The limitation's own item in KNOWN-LIMITATIONS, at the next free number when the branch last takes main in. It is the architect's text with its last three sentences replaced by the reviewer's: the text between the two lines of three backticks below, with no line break at its end, 766 bytes, sha256 dddac56e4f37f9b53893ec690f4e5aec44fd5743110f4c059522b10ddea14642.

```
**When a row that cannot be read stops the loading of an area of the map, rows that come before it can be missing from the map too.**
    Item 31 says which rows stop a stream. The rows of an area are sent in batches, and those collected for the next batch when such a row is met are not sent. So a feature that can be read can be missing because it lies in the same area as one that cannot. When loading comes to rest after such a stop, with that area in view and within the render budget, the status line says *"Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."* A later pan or zoom over that area asks for it again. That sentence is not shown while the area loads, and it comes back when the same row stops it again.
```

   - The worker adds it with the code. Both build gates check each sentence against the code. Its comment says that a full tile queue can put the new ask off.
   - The sentence quoted in it is the status sentence as the app shows it today; the piece does not change that string.

4. KNOWN-LIMITATIONS item 31. Its visible words are the human's. By the reviewer's table no sentence of it becomes untrue with this piece, so the worker does not touch it, the merge does not wait for the human, and I put no question to them. Two sentences are kept on the node for a later batch of wording for the human, the first in the form the reviewer found true:

```
What that stream had not yet delivered for its area of the map may not be drawn, and that can include rows before the one it stopped at. The status line then says that part of this view failed to load.
```

5. Walkthrough row L5 is corrected with L6, outside this piece.

6. Posture: both form gates say in so many words that the piece changes nothing of the three posture matters. I rule so for the form; the build gates say it again of the code.

7. The order: the branch is cut when the repair of B and C is on main. Nothing of this goes to the release branch without the human's word on the draft ADV-2026-12-22-19.

Work this ruling orders: the form's one commit; the two sentences onto the node; the worker, when the repair of B and C is on main.
