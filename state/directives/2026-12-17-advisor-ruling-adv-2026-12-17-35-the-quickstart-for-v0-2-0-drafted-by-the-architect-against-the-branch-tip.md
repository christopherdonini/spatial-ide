Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-17. The second of the three rulings for the docs-only piece of `release/v0.2`: `QUICKSTART.md`. It changes ADV-2026-12-17-33 item 2 for this one file: the architect drafts it against the branch's code under the rules below, and I then rule its words, which are mine from that ruling on. None of this is the human's words.

Read by me: `QUICKSTART.md` at the branch's tip 35552a3c, whole; the audit of 2026-12-05, Part 3 and its list of what it did not reach; the architect's first reading, its tables Q1a and Q1b; of KNOWN-LIMITATIONS at that tip, the first lines of items 2, 3, 7, 9, 14, 39, 42, 61 and 64 and the paragraphs under items 2, 3, 4, 8 and 10 that name main. Not read: the branch's code.

1. **Why a draft and not my fences.** The page quotes the app's own text in many places, and the audit reached only part of it. One quote I set against the branch's own KNOWN-LIMITATIONS differs from what item 7 there gives: the status sentence for a view within the render budget. Words for this page have to be written with the code open, sentence by sentence.

2. **The architect drafts the whole file for v0.2.0, at the branch's tip, under these rules:**
   - The title is `# Quickstart — Spatial IDE v0.2.0, your first five minutes with a GeoParquet`.
   - The sections keep their order and their headings. One section may be added, on saving a project and opening it again, before "Where things are"; the numbers of the sections follow.
   - A sentence that is true of the branch, names no release and quotes nothing that has changed stays byte for byte. A sentence changes only where it is untrue of the branch, where it names v0.1.0 as this release, or where it quotes a text the app no longer shows as quoted.
   - Every text the page quotes from the app is the branch's text, taken from the code by symbol, with its own marks if it carries any.
   - What Part M saw is a record of v0.1.0. A sentence keeps its Part M row only where what the row reports is still what the branch's code does, and then says that the row is of v0.1.0. Elsewhere the row leaves the sentence. The page claims no walk of a packaged v0.2.0 build.
   - The paragraph under the title says: that the page is cut for v0.2.0 and Windows only; that each sentence was checked against the code of the release's branch; that what it cites from Part M was seen on v0.1.0; and that the operator's sittings for v0.2.0 are recorded in the walkthrough's result logs and under `state/directives/`.
   - Each of the audit's Part 3 findings 1 to 9 is corrected, and the draft names where: the filter that is not exported and the sentence the app shows; the style that a saved project keeps; Colour by; the files of GeoParquet version 1.0.0 or 1.1.0 that declare EPSG:4326 or have no `crs` key, and what is still refused; the five geometry types; the file with no `id` column; the button's name; the entry 13b that does not exist.
   - It says in a sentence each, where the section is: the filter cards and the command bar; the Feature tab, the Select tool and the Table; that a dataset in degrees cannot be exported; that the exported page is `viewer/index.html` under the served address.
   - A limit is said with the number of its item in KNOWN-LIMITATIONS as the branch has it at the tip. No item is cited that the tip does not hold.
   - The install paragraph follows item 2 of ADV-2026-12-17-34 in what it says of the installer: the file's name for v0.2.0, the rows M1 and M2 as of v0.1.0, not signed, the SHA-256 that the release page states.
   - No sentence states a speed, a duration or a rate. Plain words; no sentence longer than it has to be. The file is not longer than 170 lines.

3. **What the draft gives me:**
   - the whole file in one fence, ready for a script to take;
   - a table of every sentence: kept byte for byte, changed, or new; and for a changed or new one, each clause with the symbol or the record it rests on, and true or cannot say. A clause it cannot say true is not written; it is listed apart with what would settle it;
   - the quotes, each with its symbol and whether the text carries a mark on the branch.

4. **It may come in two parts** if one run does not hold it: sections 1 to 3, then the rest. Nothing is built or run for it. It reads the branch at its tip and names that commit.

5. **Then I rule the words,** and they join the README's and the KNOWN-LIMITATIONS' in the one piece.

Work this ruling orders: one draft by the architect, in the node `docs-only-piece-after-the-sitting-on-release-v0-2`. No new node.
