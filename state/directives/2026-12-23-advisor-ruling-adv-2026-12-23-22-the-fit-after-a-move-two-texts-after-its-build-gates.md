Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-23-22. The fit after a move (pull request 472): two texts after its build gates.

Read by me: the piece's change at the head 1ebb48a2ac20dbeb04558a3175f4d9d55f356ab2 against main, in the session file, the canvas file and the limitations file; in the session file at that head, the block that gives the fitted view to the wait, the wait itself, the handler that plans when the wait ends, and the whole of the Cancel's handler. Not read: the two build gate reports. They are not on main yet. The gates' verdicts, findings and proposed words are taken here from the custodian's message. I read both reports on main before the merge check, and every text below is then compared with them.

1. The clause of item 64's source comment (ADV-2026-12-23-16 item 5) takes the reviewer's words. The bracket now in the piece is replaced, from its opening bracket to its closing bracket, by this text. 219 bytes, sha256 0764143218de1001f88beb71789ce53a7f6d6edc7af67c29cef49c5fca37656b.

```
(the exception: a Cancel pressed while a view waits to be planned, a move's or the fitted view that replaced it, leaves that wait running, and the view it then holds is planned when it ends, if a tile frame then exists)
```

Nothing else of item 64 changes.

2. Reason for item 1, from the code at the head. The Cancel's handler does not cancel the wait at all. So a wait that a move started runs on after a Cancel as a fitted view's wait does, and its plan comes when it ends. The bracket now in the piece names only the fitted view. A fit that comes after the Cancel while a wait runs gives the wait the view then shown, so "that view" in the architect's form can name a view that is no longer the one planned. The reviewer's "the view it then holds" covers both. The condition at the end is the handler's: with no tile frame it plans nothing.

3. The comment at the block in the session file: the custodian's join is accepted. The comment's second line is replaced by these three lines, each with its four leading spaces. 529 bytes, sha256 01d3e90078ca2654604513b0bd22d857a9622d7c951d27849a54bb3a1991481e.

```
    // A Cancel (`relinquishFill`) inside that wait does not stop it: the debounce is not cancelled there, and its plan comes when the wait ends, if a tile frame then exists.
    // A later move or a new look takes its place. A canvas of no size gives no box, and this block then plans nothing. After a Cancel between a reissue and its mint, or a first look that fails, the fitted view may stay
    // unplanned until the next move; the line then says that filling stopped or that loading failed, and never the complete sentence.
```

Its sentence "A later move or a new look takes its place." is the architect's, the rest the reviewer's, by the custodian's account. The sentence on a Cancel between a reissue and its mint, and on a first look that fails, I did not trace in the code; it stands on the reviewer's reading.

4. The four things the custodian does without asking are right and need no ruling: the end of the Cancel's doc; the two older status lines back above the call that sends the status; "at the first of these moments" in the session's top comment; and, in the closing amendment, for each attempt in the app whether the moved view was planned or waiting when the fit came.

5. The closing amendment also says, each in one sentence:
- that the reviewer's search with three acts of the user stopped at its own cap and is not complete, with the number of states reached;
- that the reviewer's bounds script ended red on a comparison of its own that was too wide, which files it took in, and that every bound of the form holds.

6. No gate reads again for this commit. The ground is the human's message of 2026-11-13 on the merge check and check 2 of it: words only, each matching a gate's words. At the merge check I verify three things myself. Every line the commit changes in a source file is a comment line. The limitations file changes inside the bracket only. Each sentence equals its gate's report on main, byte for byte. If one of the three fails: HOLD, and the reviewer reads narrowly.

7. Posture: by the custodian's account both gates say of (a), (b) and (c) that the piece changes nothing. I read those words in the reports on main before the merge. Nothing here goes to the human.

Work this ruling orders: one commit by the worker with the texts of items 1 and 3 and the four things of item 4; the closing amendment with item 5's two sentences; both build gate reports on main before the merge request; then the merge request for pull request 472.
