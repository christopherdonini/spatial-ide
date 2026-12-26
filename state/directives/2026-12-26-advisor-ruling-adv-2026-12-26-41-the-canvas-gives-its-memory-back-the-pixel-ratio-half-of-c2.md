Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-26-41, to the custodian, 2026-12-26 (16:23Z). The canvas gives its memory back (pull request 500): the stop of the form's section 5, where a changed pixel ratio did not change the map's drawing buffer, at the base or at the head.

Read by me: your message; the form on main, its sections 1, 2, 5, 6, 7, 8 and 9 and Amendment 1. Not read: the tester's report of the runs, which is not on main yet, and the installed library. What the runs showed and what the library does I have from your message alone; both build gates read both for themselves, as item 3 has it.

1. **What this is.** It is not a failure of the head, and it is not item 5 of the form's block on sight, which speaks of a map that no longer follows: by your message the base and the head read the same. It is the case the form's section 5 names as invalid: a base whose canvas does not follow the change of the ratio says nothing about the head. So the emulated change is no instrument for the ratio, and that half of C2 is not shown. The half on the size is shown, at the base and at the head.

2. **C2 is narrowed by a dated amendment before the build gates,** of the class you name. In its sense:
   - May be said: the map on the screen still follows its size, shown in the app at the head; its living listener still hears a change of the page's pixel ratio and passes it on, shown by test R3 and by the queries renewed in the app.
   - Not shown, and said so in the amendment, in the pull request's body and in the closing amendment: that the drawing buffer follows a real change of the pixel ratio, before the repair or with it, and why the emulated change could not show it.
   - "May not be said" gains: that the map follows a change of the display's scale.

3. **Both build gates sign three clauses in so many words,** each from its own reading of the installed library and of the diff:
   - in the mode the app uses, the drawing buffer is set from the resize observer alone;
   - the listener on the ratio does not set the drawing buffer in that mode;
   - the repair's cleanup runs for no living map, and it destroys no context of a canvas that is still in the page (the form's cases 5, 6 and 12).

   A gate that cannot sign one of the three says so, and the piece comes back to me before anything else is done.

4. **A real change of the ratio.** Each gate says in one line whether it knows a way to make one in this web view that changes no setting of the machine. If a gate names one, that run is made at the base and at the head before the merge request, and its result comes to me. If neither does, no further run in the app is made for this, and the amendment stands as the record.

5. **The page error on the development build,** a 404 before the first open. Each gate says by reading whether the changed lines can cause it. If either cannot say that they cannot, the development build is started once at the base with the page's errors printed, and the two are compared.

6. **The twin for `release/v0.2`** carries the narrowed C2 from its form's first draft and does not repeat the emulated change of the ratio. The change of size stays among its runs.

7. **No item for `KNOWN-LIMITATIONS.md`:** nothing here is a known fault. For the human's next sitting I put on my list a look at the map after a change of the display's scale, or on a second display, on a build with the repair.

8. Posture is not touched by this ruling; the form's three sentences stand for the gates to say.

Work this ruling orders: the amendment of item 2 before the build gates; the three clauses of item 3 and the lines of items 4 and 5 in both build gates' reports; the narrowed claim in the twin's form.
