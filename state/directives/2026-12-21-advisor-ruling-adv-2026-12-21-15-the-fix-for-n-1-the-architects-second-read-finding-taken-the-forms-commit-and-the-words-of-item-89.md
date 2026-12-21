Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-21-15, written 2026-12-21 at 06:30Z. The fix for N-1: the architect's finding at its second read taken, the form's commit, and the words of KNOWN-LIMITATIONS item 89.

Read by me, on main: the architect's second read, whole; of the reviewer's second read, its verdict line, the sentence under it and its three notes; ADV-2026-12-17-07, whole; in KNOWN-LIMITATIONS, the headings of items 86 to 88, 90, 104 and 105. Not read: the reviewer's eighteen places; the corrected form; the code.

1. The architect's finding stands, and its one correction is applied to the form by script in its words, the OLD found once. The clause is the architect's own, in a doc comment, and its report checks each clause of the new line against the code.

2. No third read. The reviewer's second read passed the other seventeen places and this line's other clauses, and the form already has the build's reviewer sign each clause of the doc comment against the built code. Then the form's commit.

3. The reviewer's notes. Note 1 is taken into item 89's words below. Note 2 needs no change. Note 3 goes into the build gates' briefs as it stands: the gate says whether the start offer is still rendered before the project's offer.

4. KNOWN-LIMITATIONS item 89, for the fix's pull request. Its heading is fence H and its text is fence X, each one line here and wrapped by the worker at the file's width. It is placed between items 88 and 90. These words are mine and not the human's.
   - They stand on the form's clause 3 as the architect's C1 has it, on the reviewer's note 1, and on the tests the form orders. The build's reviewer signs each clause against the built code and names the test under each observed clause. A clause found untrue stops the piece and comes to me.
   - The item's comment names this ruling and the two tests by name, the page's test of the dropped reply and the kernel's test of the record's life. It gives no line number.
   - The words of ADV-2026-12-17-07 item 3 are not landed anywhere.

Fence H: one line, 139 bytes with its line feed, sha256 bfd237942028533f74adfdef67bc0e693ea4d0e1d198d2edfd792c6e6c155125.

````text
**A project's offered changes can be lost when another file reaches the map during the one call that Recover makes, and nothing says so.**
````

Fence X: one line, 1134 bytes with its line feed, sha256 a1dffc40cfeedf1085ed75dd69ecd6d35d28632ea552840844a23c3b18ca5c32.

````text
Opening a project can offer its unsaved changes back, with Recover. The offer does not enable Recover while another file is opening. The loss is still possible where the offer cannot show the other open in time: it was started an instant before Recover's click, it was still waiting for an answer to the question an open asks about an export, or it was started after the click. If that file is on the map before Recover's reply arrives, the app drops the reply: the offered changes are applied to neither file, and nothing says so. The project's own file is not touched, but its offered changes count as recovered: they are not offered again when the project is opened again in that run, and they are removed when the app is closed normally. If the other open is refused or cancelled, or the file reaches the map only after the reply, nothing is lost. The other file has to finish opening during the one call that Recover makes, so this is rare. The dropped reply, in the order where the other file is opened after the click, and what then becomes of the offered changes are observed by test; the other orders are read from the code.
````

Work this ruling orders: the correction applied and the form's commit; the build with item 89; note 3 in the build gates' briefs.
