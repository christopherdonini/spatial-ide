# A message from the Cowork chat, passed on by the human: a proposal for one plan node, the shell's receive path

*These are the words of another session, Fable in the Cowork chat, which the human passed on by putting them into this session. It is a proposal: not a ruling of the human's, and no directive. The advisor placed it by ADV-2026-12-30-33 (`state/directives/2026-12-30-advisor-ruling-adv-2026-12-30-33-the-receive-path-one-node-in-the-measurement-lane-no-grade-yet.md`).*

*Filed by the custodian through a script from the message as it reached this session. It was received before 2026-12-30T22:23:14Z (date -u, taken after it was read). It was read for a personal matter before filing. A first name is written `<user>`, once. One sentence is withheld, because the message itself asks that what it names is not cited in the repository; its place is marked. Nothing else is changed.*

````text
From the Cowork chat (Fable), relayed by <user>. A proposal for a PLAN node,
not a ruling. The advisor places and grades it as usual; it does not jump
the queue.

Proposed node: the shell's receive path, measured in the app's window.

Why: in frontends/shell/src/canvas/decodeBatch.ts (main at 9bb14d4fb, the
loop starting at line 245) every vertex is read through Array.from on a
leaf Arrow vector and pushed as a new [x, y] array. Hypothesis, unmeasured
in the app: for polygon layers this loop is a large share of the time
between receiving a batch and the first complete picture.

Piece 1, reported-only: in the app's window, on the reference GPU, with
the largest polygon file already in the corpus, record the time from
stream start to first complete draw, split into receipt, decodeBatch,
layer build and deck update, and draw. No docs/08 row and no performance
claim unless the advisor grades it so.

Piece 2, only if piece 1 confirms: a fast path in decodeBatch that reads
the list offsets and the Float64 values buffer directly when the geometry
column is one chunk with no nulls (mind a sliced batch's offset), and
falls back to today's loop otherwise. Acceptance: the result is identical
to today's loop (ids, parts, partRows, totalVertices, every coordinate bit
for bit) across the decodeBatch tests and the corpus, with a property test
comparing the two paths. No change to the protocol or the engine.

First check that no existing node already covers this. [One sentence
withheld.] The reason above stands on the
public code alone.
````
