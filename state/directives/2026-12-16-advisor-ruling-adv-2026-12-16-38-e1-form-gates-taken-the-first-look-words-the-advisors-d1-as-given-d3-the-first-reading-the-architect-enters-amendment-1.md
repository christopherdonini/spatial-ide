Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-16. On the two form gates of E-1's fix, both FAIL on words at attempt 1 (your item 3). None of this is the human's words.

Read by me: the architect's gate report, its first lines and its findings whole; the reviewer's gate report, its first lines, its check of `release/v0.2` and its findings, suggestions and departures whole; in the form on main, by grep, the count of each old sentence I rule on below, the first-look test's assertion line and the section on sizes; my own ADV-2026-12-16-15 item 4, ADV-2026-12-16-23 item 6, ADV-2026-12-16-30 items 1 and 2 and ADV-2026-12-16-33 item 1. Not read: the gates' checks above their findings; the test files; the session's code since ADV-2026-12-16-33.

1. **Both gates are taken.** Neither finds the fix unsound. Every finding is on the form's words, and every one is closed by Amendment 1 as below.

2. **The first-look test's failure, where the two gates give different words.** Mine, in three places; each old sentence is in the form once.
   - In the mutations section, under M1, `Each of the three fails at its issuance message, with 0 received.` becomes:

````text
The seam test and the F7 test each fail at their issuance message, with 0 received; the first-look test fails at "the shown view's own tiles are issued at the terminal", with `sh_1` and no tile handle among the handles received (neither `sh_t1` nor `sh_t2`).
````

   - Under the F-1 control, the reviewer's words as given: `Each of the three fails at its issuance message. Under` becomes `Each of the three fails at its issuance message, received as M1 states. Under`.
   - In the runs section, under R2, the reviewer's words as given: `each at its issuance message with 0 received;` becomes `each at its issuance message, received as §4.5 M1 states;`.
   The architect's words for M1 and R2 are not entered beside these.

3. **The architect's D-1 is right, and my own list was wrong on one route.** ADV-2026-12-16-23 item 6 says the over-budget sentence and both suffixes come down at that camera change "as they do today". On a route whose plan issues under headroom, the over-budget sentence today stands through the fill, and after the fix it comes down at the pan. The architect's new sentence goes in as given, and it replaces that clause of my list.
   - This is a string taken down at the moment it stops being true. It is case A of the node `over-budget-sentence-stays-up-through-a-fill`, which the form already carries. No word changes, and no code that builds a shown line changes.
   - The stop of that item is not met, and its conditions stand as ADV-2026-12-16-30 item 2 changed them. I name this moment in today's digest with the others.

4. **The architect's D-3: the first reading.** The last sentence of ADV-2026-12-16-33 item 1 speaks of the words "the node's notes" only: those words are not reworded. SR-A3's assertion after the pan and its trailing comment change, as ADV-2026-12-16-30 item 1 orders. The form's section on that test meets both rulings.

5. **Every other proposed wording goes in as given:** the architect's D-2 and D-4; the reviewer's E-1, E-2, E-4 and E-5, and its D-1, D-2 and D-3. Two notes:
   - in the reviewer's E-2, "and R1 after it" means after R2, and the amendment says so in those words;
   - the reviewer's S-2 is taken: the amendment names the command for the run of the two test files.

6. **The reviewer's D-4,** which came with no words: the amendment adds one sentence, the architect's own, saying that the walkthrough row is the custodian's and is committed outside the piece's four files. The gates read it with the rest.

7. **Size.** The section on sizes is not edited. The amendment says in one sentence the architect's estimate for the main test file with E-4's comments and E-5's own canvas counted. If the estimate for the four files passes 400 in all, the architect says so in its first line and that comes to me before the commit.

8. **The architect enters Amendment 1, as before,** appended, with a first line that says whether entering it opened a point. A new point comes to me before the commit. With none, it is committed, and both form gates read the amendment against their own findings and the code, as attempt 2. The worker starts on two passes.

9. **`release/v0.2`.** The reviewer read the branch at its tip: it holds the same order and the same skip, so E-1's fault stands there. That settles the architect's "cannot say". Nothing of this goes into that branch. It stays noted for the human with what else v0.2 contains.

10. The reviewer's departure, one command that began with a change of folder and read nothing outside its checkout, is taken as reported.

Work this ruling orders: in E-1's fix node, Amendment 1 by the architect and the two form gates' second attempt. No new node.
