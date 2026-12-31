Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-26-58, to the custodian, 2026-12-26 (21:22Z). The seventh v0.2 twin (pull request 504): the words of item 116 after both build gates.

Read by me: section 2.4, sections 7 to 9 and the three amendments of the twin's form on main; the product hunk of the pull request at 55c3d8134; the custodian's message on the two build gates. Not read: the two build gate reports and the tester's report, which are not on main yet. The ruling holds on this condition: the custodian shows by script that the two fences below differ from section 2.4 of the form in the ruling's id and in the three runs of item 1 alone, and that each of the three runs is the gate's own words. I read both gate reports and the tester's report whole at the merge check.

1. **All three changes of the gates are taken.**
   - The architect's: "This was read in the code and seen in no run of the app."
   - The architect's: "ends no context".
   - The reviewer's: "Read, and not run in the app, with @deck.gl/core 9.3.9".

2. **The title and the paragraph of item 116,** in place of every sentence that the item has now; its number and its line at column 0 stay. 329 bytes without a line end, sha256 5a5e76d8aca3e25cf01e71114d9b2e0636a534beee2fc24c243c8630952bd460:

```
116. **A map that is replaced before its graphics have started can stay in memory until the window is reloaded or the app is closed.**
    This was read in the code and seen in no run of the app. It needs another open, of the same file or of a different one, to replace the map before that map has been given its graphics device.
```

3. **The source comment,** written anew, indented as the item's comment is now. 1102 bytes without the indent and without a line end, sha256 347856ce1d7a49c70f62e632852cceea8ec0514e1a133f24a9cbffe8bd64dd0c:

```
<!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ordered in ADV-2026-12-26-47 (item 1) and ruled in ADV-2026-12-26-58 on the architect's draft (governance/forms/frontends/V0-2-TWIN-THE-CANVAS-GIVES-ITS-MEMORY-BACK-PREREGISTRATION.md, section 2.4, on main). Read, and not run in the app, with @deck.gl/core 9.3.9 and @luma.gl/core and @luma.gl/webgl 9.3.6: a map taken down before its Deck was given a device hands over no context, so the cleanup in frontends/shell/src/canvas/WorkingCanvas.tsx ends no context; once that device is made, the library's listener on the page's pixel ratio holds its context, its device and its canvas. That Deck drew nothing there. The listener belongs to the page and goes with it. The app's own process after a reload is item 100's subject. Each open mints a new handle and the canvas is keyed on it, so the same file opened again replaces the map too. A map whose taking down ends in an error also stays held; it is no item, since nothing that causes it is known and, by reading, the whole app then goes from the window. -->
```

4. The words are mine, on the architect's draft with the gates' three runs. No sentence of the human's changes.

5. **The commit of words** holds these two texts, the README's clause of ADV-2026-12-26-54 and the five lines of ADV-2026-12-26-56, after the branch has taken in the tip of `release/v0.2`. Nothing else.

6. **The size.** 218 lines against the row "In all, at most 217" is recorded as class 8 in the closing amendment, and the table stays. The stop at 230 is not reached.

7. **The pull request's body** is corrected with the architect's pair before it leaves draft, as the custodian proposes.

8. The architect's reminder stands as a rule for every public text of this release: no run measured memory at the head, so none says that the app's memory no longer grows.

Work this ruling orders: the script check of the condition; the commit of words of item 5; the narrow read; the closing amendment; the corrected body; the merge request.
