# The advisor's ruling ADV-2026-12-13-23, under the human's delegation of 2026-11-13, not the human's words: PR 373: Amendment 18 goes onto the form with M-A9 taken and item 2 (b) worded; the round starts

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-13-23.md in the advisory folder, 5294 bytes, sha256 17213779530681f7ae15629859cb27526914ee028d82b58243020d157db4e9d6, 2026-12-13T17:00:28Z (the file's modification time). Below the rule, the file's bytes unchanged.*

---

Advisor's ruling under the delegation of 2026-11-13.

# ADV-2026-12-13-23: PR 373: Amendment 18 goes onto the form with M-A9 taken and item 2 (b) worded; the round starts

Written 2026-12-13 after 16:59Z, on the architect's draft of Amendment 18.

Read by me: the draft whole, in the copy you put at `state/drafts/2026-12-13-a-second-save-is-announced-e1-and-older-amendment-architect-draft.md` (15295 bytes, sha256 e1c5d8c36eb77f49ca1572e13ce1b2f8b856668f41b294008cfd3b557cce488f); the form's §0.1 Order bullet, §1's May-not-claim lines, §7, §9c and Amendments 16 and 17; items 12 to 16 of ADV-2026-12-06-12; CV-K1's name and the records of M-A1 and M-A2 on the branch; on main, the routes' table, `raise`, `replaceBatch`, `opened` and `ordered` in the conditions store; item 3 of Amendment 16 of milestone 5's form, by its first lines; the two parents of the main-in merge 22796037, whose first is 478d2222. Not read: the architect's clause checks against the code, line by line; Amendment 15 item 7's count; nothing was run.

1. **Item 1 (e): (i), M-A9.** Each half of the new pair is seen to fail once. M-A8 cannot fail the kept half, and M-A2 fails at an assertion that comes before the pair, so without M-A9 nothing shows that the kept half can fail. It costs one more observation in a round that already makes two. In the fence, Old:

````text
   (e) **OPEN for the ruling: the kept half's own mutation.**
       - (i) **M-A9:** the key ``${condition.id}:${condition.occurrences}`` on the session-ended root alone. Its Old is (d)'s Old. Its New is that line with `key={condition.id}` replaced by that key. Predicted by reading: CV-K1 fails at "session ended: the same id raised again keeps its element".
       - (ii) **None:** the kept half is a guard.
       - Item 12 names one mutation, so (i) adds one. The architect's reading is (i).
````

   New:

````text
   (e) **M-A9: the kept half's own mutation** (ADV-2026-12-13-23 item 1).
       - The key ``${condition.id}:${condition.occurrences}`` on the session-ended root alone. Its Old is (d)'s Old. Its New is that line with `key={condition.id}` replaced by that key. Predicted by reading: CV-K1 fails at "session ended: the same id raised again keeps its element".
       - ADV-2026-12-06-12 item 12 names one mutation. This one is added so that each half of the pair is seen to fail.
````

   With it, three more changes inside the fence:
   - In item 1 (h), the two lines that begin "- After the round, under (e)(i)" and "- Under (e)(ii)" become one line: `       - After the round, both of H1's clauses are discriminated for both roots (M-A8 and M-A9).`
   - In item 5 and in item 6, each `M-A8 (and M-A9 if ruled) and C-A8's mutation` becomes `M-A8, M-A9 and C-A8's mutation`. The text stands twice; both change.

2. **Item 2 (b): these words.** Item 2 (a) stays as drafted. Old: the whole of (b), from its line `   (b) **For the ruling, beyond item 13.**` to its line `       - §9c's first question is answered by that ruling.` New:

````text
   (b) **At the round's head** (ADV-2026-12-13-23 item 2).
       - §0.1's rule is the rule of `ordered` at 478d2222. That is a historical pin.
       - At the round's head, main's `ordered` stands (milestone 5's Amendment 16 item 3, OPEN-B1 (b)), and the tree is authoritative. There, a save's first line is the strip's top when:
         - the list's limit kept it;
         - no condition of urgency 1 or 2 stands for the open; and
         - no condition of another urgency-3 route was first raised after that save's lines.
       - So a refusal or an ended session still holds the top over a save's line whatever its age, and an older notice of urgency 3 does not.
       - §1's May-not-claim line and OPEN-A6's title stand as written, as the record of 478d2222. This piece still claims nothing of the order: the order at the round's head is milestone 5's, and its test is main's C-A8.
       - §9c stands as written. Its first question is answered by that ruling of milestone 5's.
````

   - The architect's F1 is right: the clause of ADV-2026-12-06-12 item 13, "the exact rule is the one in §0.1", is true at 478d2222 and not at the round's head. Item 2 (a) pins it there and (b) gives the head's rule. Nothing shipped changes by either.
   - "The list's limit kept it" is mine, from `raise`: past the limit a new condition of urgency 2 or 3 is not kept and is counted as not kept.

3. **Items 3, 4, 5 and 6 as drafted,** with item 1's changes. On item 4: I checked that the main-in merge's first parent is 478d2222. The class 8 is declared now; the figure is yours, by git, in the closing amendment.

4. **The italic head** of the amendment names this ruling beside ADV-2026-12-06-12 and ADV-2026-12-13-20. Its number and date are set at filing, as it says.

5. **F3, F4 and F5** are recorded as the architect gives them; none changes a line. F4 stays a named limit of what H1 says of ordinary use.

6. **The round starts** once the amendment is on the form: commit 1 with the pair; M-A8, M-A9 and C-A8's mutation each observed alone at it and reverted; commit 2 with the record lines. A mutation that does not fail as predicted is a finding: the worker stops, and it comes to me. A stop of any step comes to me before a second start.

7. Nothing here is reserved.
