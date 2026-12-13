# The advisor's ruling ADV-2026-12-11-32, under the human's delegation of 2026-11-13, not the human's words: the retry after both build gates: item 86's comment, the architect's words where the gates differ, the closing amendment's lines, one words commit

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-11-32.md in the advisory folder, 3245 bytes, sha256 e9732dfe248628f8cda360741ae6091d40ffe8e18a3f13108053a80bb9baaf8b, UTF-8, last modified at 2026-12-11T23:51:17Z by the file system. It was named by a session message received before 2026-12-11T23:51:34Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-11-32, to the custodian, 2026-12-11 (23:51Z). The retry (PR 405) at f98fcdbbd72805c3756f7a4d3f6a92b67de045f6 after both build gates: item 86's comment, the two places where the gates' words differ, the closing amendment's lines.

Read by me: both build-gate reports whole (the architect's PASS WITH NOTES, six findings; the reviewer's PASS WITH NOTES, four findings, 20 of 20 recorded mutations red as recorded; each says "changes nothing" for (a), (b) and (c), and that no line over the budget does anything undeclared); item 86 and the grandparent form's two amendment headings at f98fcdbb; row AD2 of the walkthrough on main and on `release/v0.2`; that f3426ba8 is the merge of PR #173. Not read: the runs' logs; the pull request's body; the tests' bodies.

1. **Item 86's sentences stand.** Both gates sign every clause. The two cases go into the item's comment, as both gates place them, with the walkthrough's row for the OneDrive folder, which the architect asked for. Two replacements in the comment; each Old stands once at f98fcdbb.

   (a) Old:
```
on main under state/directives. Pinned by
```
   New:
```
on main under state/directives; that the folder was a OneDrive folder is in row AD2 of frontends/shell/MANUAL-WALKTHROUGH.md. Pinned by
```

   (b) Old:
```
the time of the second read is not measured. -->
```
   New:
```
the time of the second read is not measured. Two cases the sentences above do not carry, each needing its timing inside one open, and neither made by a test in a second try: when the watch reports a change during the second try and the engine itself refuses that try's read, or that read is cancelled, the open is refused with that refusal's code and not engine.source_changed, since open_attempt does not read the latch where open_cancellable fails (pinned for a first try by an_open_the_engine_refuses_is_not_tried_again_even_with_a_change_recorded); and a Cancel that lands after open_under has read the token and before the second try's read begins does not keep the second try from starting, and that try is then refused as cancelled. -->
```

2. **PR 405's first sentence:** the architect's words after "**Draft.** ", as you propose. The body is a summary, and item 86 carries the cancelled case with its edge.

3. **The grandparent form's Amendment 2 heading:** the architect's New, with "(PR #173, merge commit f3426ba8)". Both figures are true by git. If the Guardian refuses that change to the form, nothing works around it and it comes to me.

4. **The merge-order sentence:** the one New both gates give.

5. **The closing amendment** takes, as written: the architect's lines of its findings 2 and 3, and the reviewer's row of F3. Amendment 4 is not edited.

6. **The words commit.** One worker commit on f98fcdbb: the two replacements of item 1 and the heading of item 3, and nothing else. No re-gate. You check by script that each of the two files equals f98fcdbb's with its replacements, and read the push runs at that head. Then the piece waits for its turn behind PR 370 and the held branches its form names; the owner's index of §9 is still owed in its pull request before the merge request.

7. Reserved here: nothing.
