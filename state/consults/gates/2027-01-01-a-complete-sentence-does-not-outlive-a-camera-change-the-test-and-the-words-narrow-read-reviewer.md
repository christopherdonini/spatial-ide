VERDICT: PASS WITH NOTES - pull request 559 at 7bb77434b, one test and the ruled words, narrow read, reviewer: the test red under its mutation alone yes; no product line moved yes; the pairs as given yes; each clause true yes, three with a limit; the line at ADR-028 alone yes; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read: `cut/a-complete-sentence-goes-with-a-move-onto-new-ground` @ 7bb77434b8f9581e9df194b281a5c01755fb0712

**1. The test, C14.** It is what my finding 1 asked.
- **At the head:** the four files give 108 of 108 green. C14 alone is green, and its file in a shuffled order gives 40 of 40.
- **Under the mutation** (`cover.keys.every` becomes `cover.keys.slice(0, 1).every`): 1 red, 107 green. The red one is C14, at the assertion that the line goes before the wait ends; the complete sentence still stood. The file is put back.
- **The set-up proves the half-loaded view.** The first tile is complete on the canvas, a later one is not, and the view leaves the last plan. The test and the code use one tile list in one order. The third assertion follows from the second once the view is settled, which does no harm. That the first look did not hold every row is not asserted: the row limit of 2 gives it, as the block's comment says. If that changed, C14 would go red, never falsely green.
- **Time, machine, order:** it reads no clock time. The decisive assertion comes in the same turn as the move, with no wait. The later waits are 250 ms against 120 ms in one timer queue. Only the test's own time limit (120 s) could fail it on a slow machine.

**2. No product line moved.** In `candidateArmSession.ts` two comment lines go and three come. No code line differs from 4d371da64.

**3. The comment.** Both pairs of N1 are in, word for word but for line breaks.
- **What sets this record:** `emitResidencyStatus` clears it at its start and sets it where it sends the complete sentence; `onViewportChanged` clears it. True.
- **Cancel, new look, refused look:** `relinquishFill` and `reissueUnrestricted` clear only the older record. `endRefusedLook` writes neither, and the older one is already false then. True.
- **The new sender's duty:** true. The withdrawal asks the two records, not which sentence is on the line. Its limit: "the next move" means one beyond ground known to be whole. I ask for no change.

**4. Row AT1.** My first pair and the architect's second and third are in.
- **It tells old from new:** in an unbroken drag the old build keeps the sentence until after the last report; this one drops it at the first report beyond whole ground. Half the map's height is enough: in step A the sentence went after three of ten steps over 0.6 of the height.
- **Limit:** where the map draws so slowly that reports come more than 120 ms apart, the old build can drop it during the drag too.
- **What it says to watch for is true here:** it goes, it is back (A), it stays at the zoom in (B).
- "An empty line" in the question to the person is not what they will see: finding 1.

**5. The line at ADR-028.** The file's first bytes equal the whole file at 4d371da64. After them come one blank line and the ruled line, and nothing else. It is true by ruling-66 item 1: the note's consequences begin and end with the words that item names.

**6. The pull request's text.**
- **True:** the draft line; what happens today; when the sentence goes; its place is not kept and the neighbours move; the other form goes the same way; no new words, request or timer; size; thirteen mutations (M1 to M12 and C14); the order in step A, after the last of eleven reports against after the third; the picture; documents; gates, as ruling-75 counts them; posture.
- **True with a limit, two clauses (finding 2):**
  - "Nothing takes its place until": a Cancel also brings a sentence.
  - "The sentence stays": where only the first load held every row, it goes once the map has paused, as today.
- **Untrue:** none.

**7. The bounds.** By my own count against 17d7f2abe: 554 added and 11 removed, 565 of 680 lines; 11 of 13 files.

**8. Posture at this head.** docs/09: changes nothing. How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. What the page may call: changes nothing.

**9. What I rest on, and do not know.**
- I rest on my build gate for everything up to 4d371da64, and on the tester's logs for steps A and B.
- Not known: the result of the checks on GitHub; row AT1 done by a person; macOS and Linux; the order of painting; the whole unit run at this head.
- From the worker's logs, not run again: the type check, the ADR index and the cite checks.

**FINDINGS.** All Documentation, wording alone; none blocks. None is the human's wording. Each is to be fixed before the merge, with no new gate.

**1. Row AT1, the question to the person.** The sentence's place is not kept, so no empty line is seen: the source watch and the scale move to the left end. My build gate said "empty" too.
- OLD: `whether an empty line in that moment is good, or words are wanted.`
- NEW: `whether it is good that nothing stands for the sentence in that moment and the items beside it move to the left, or words are wanted.`
- Checked: `.status-bar` is a flex row, the sentence its first item, rendered only when there is one; the step's picture shows the source watch at the left edge.

**2. The pull request's text, two limits.**
- OLD: `until they have all ended or the render budget is reached; then the usual words come.`
- NEW: `until they have all ended, the render budget is reached or the user presses Cancel; then the usual words come.`
- OLD: `Where the new view is known to be whole, the sentence stays.`
- NEW: `Where the new view is known to be whole, the sentence stays; where that is known only because the first load held every row, it goes once the map has paused, as today.`
- Checked: `relinquishFill` sends the stopped sentence; test C4 shows the plan taking the line away after such a first load.

**3. C14's comment lacks the line on what was observed.** Each other recorded mutation of this block has one. It adds one line (566).
- OLD: `  // RECORDED MUTATION (C14): in isBoxWhole (candidateArmSession.ts) only the first tile of the view is asked.`
- NEW: the same line, then
`  // OBSERVED AT 7bb77434b8f9581e9df194b281a5c01755fb0712 (mutation C14): AssertionError: the line goes before the wait ends: expected 'Showing all features in view. 2 featu…' to be '(the status line shows nothing)'. Reverted after observing.`
- Checked: these are the words of my own run at that commit.

The checkout stands at 7bb77434b with an empty status. Nothing of mine runs.

REPORT PATH: state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-the-test-and-the-words-narrow-read-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
