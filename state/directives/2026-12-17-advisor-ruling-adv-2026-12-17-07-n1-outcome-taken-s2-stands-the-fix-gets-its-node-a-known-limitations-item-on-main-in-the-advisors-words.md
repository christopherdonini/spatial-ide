Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-17. On N-1 after its seam tests: the outcome, the fix's place, and the words for KNOWN-LIMITATIONS on main. None of this is the human's words.

Read by me: the reviewer's gate report on the seam tests, its sections 4, 7, 8 and 9 and its findings; the merged diff of pull request 430, whole; the architect's reading of N-1 as filed, its five lines, its symbols and its notes; my ADV-2026-12-16-28 and -32; in KNOWN-LIMITATIONS on main, the headings of its last items and the bullets of the item on recovery. Not read: the product code the reading names. The words of item 3 stand on the reading and on the two tests, and the reviewer signs each clause against the code before the merge.

1. **The outcome is taken, and the grade S2 stands.** Observed by test at the merged head: the first project's recovered filter is shown as applied on the second open; and a project's record that a Recover applied, whose open is then closed, is not offered at the project's next reopen in the run and is removed at a normal end. By reading, and said so: the style, the query under the record's filter, and the later Save into the second project's file.

2. **The fix is placed.** Its node is added now, proposed, S2: a full form and four gates, as ADV-2026-12-16-28 item 4 has it. The architect drafts the form after C-3's Amendment 1 and before the reading of the Narrator finding. The draft's choices on what becomes of the first project's record come to me, each with what the user is then told. It takes its build place behind E-1's fix and C-3's fix.

3. **KNOWN-LIMITATIONS on main: one new item, a small piece of its own,** five-line form, a worker, the reviewer alone. You give it its number. Its heading and its text, each joined on one line here and wrapped by the worker at the file's width:

````text
**Recover, clicked while another file is still opening, can apply a project's offered changes to the other file, and the project then loses them.**
````

````text
Opening a project can offer its unsaved changes back, with Recover. If you start opening another file and click Recover while that file is still loading, the reply can arrive after the other file is on the map. The app then applies the project's recovered filter and style to the other file, in place of any filter and style that file had, and runs the map's query under that filter. If the other file cannot take the filter, it is shown as recovered and not applied, and the refusal is reported. Nothing says that the recovery went to a different file. The project's own file is not touched, but its offered changes count as recovered: they are not offered again when the project is opened again in that run, and they are removed when the app is closed normally. If the other file is then saved as a project, the filter and style on its map are saved with it. The other file has to finish opening during the one call that Recover makes, so this is rare. The filter on the other file and the loss of the offered changes are observed by test; the style, the query and the later save are read from the code.
````

   - The item's comment names this ruling, the two tests of pull request 430 by name, and the architect's reading by its path. It gives no line number.
   - If the reviewer finds a clause untrue of the code, the piece stops and the clause comes to me. No other file changes.
   - Posture: the three sentences, as for every piece.

4. **`release/v0.2`** does not hold this code, by the seam form's reading. Nothing goes there.

5. **The doc comment of the page's handler,** which names the gap and not the loss, is corrected in the fix's piece, as ADV-2026-12-16-28 item 6 has it, and not in the KNOWN-LIMITATIONS piece.

Work this ruling orders: one new proposed node for N-1's fix and one for its KNOWN-LIMITATIONS item on main, which you add and name to me.
