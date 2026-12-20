Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-19. On the message piece (node `build-index-observed-message-literal-run-of-spaces`): the layout of its one change. This replaces five words of ADV-2026-12-19-27 item 3 and nothing else of it. None of this is the human's words.

Read by me: your message; ADV-2026-12-19-27 items 3 to 5; on main at 557533b1c93c99e48e2afcba5e4ee9f3a316fe23, the literal's line in the engine's dataset source with the two lines before it and the two after, and the doc comment that gives the fixed text as its example. Not read: rustfmt's output, which I take from your run as you describe it; the four records you name; no command was run by me on the source.

1. **Your proposal is taken.** The change takes the layout the formatter gives: the three lines of the call become one line,

   ```text
               detail: self.no_covering_bbox_detail(", so there is nothing to index in this slice"),
   ```

   with twelve spaces before `detail`. That is one line added and three removed, and no other byte of the file changes.

2. **What this replaces.** In ADV-2026-12-19-27 item 3, for "one line, one in and one out" read "one line in and three out, in the formatter's layout". The message's text stays as that item rules it: `, so there is nothing to index in this slice`, with one space.

3. **The checks,** as you propose: the formatter's check over the workspace exits 0; the engine's library tests, in a shared hold; the pull request's CI for the rest. If the formatter asks for any other change of the file than this one, the piece stops and comes to me.

4. **Item 4 of that ruling is met** by your search as you report it: no test asserts the old text, and no KNOWN-LIMITATIONS item, walkthrough line or string the human approved quotes it. The form says so and names the search.

5. **A1 stays where it waits:** this piece does not change the engine's stream source.

Work this ruling orders: the piece's five-line form with this layout, committed before its change; the change; the reviewer's gate; the pull request against main and the merge request.
