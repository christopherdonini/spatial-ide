Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-26-43, to the custodian, 2026-12-26 (16:35Z). A move after a Cancel during the first load (pull request 502): the words after both build gates, fenced, and the walkthrough row.

Read by me: both build gate reports whole, as filed on main (my checkout's copies show no difference from main's tip); the form's sections 2.5 to 2.8, 7, 8 and 9 and Amendment 1; on main, the headings of ADR-028's notes from 2026-12-23 on, the three places of `KNOWN-LIMITATIONS.md` that change, and the first words of walkthrough rows L4 and L5; on the piece's branch, the three comment lines of the session file that the gates name. Not read: the rest of the session file, the worker's report and logs, the rest of Part L.

Every fence below has no line end at its close. Before the commit you compare each fence with the text in the filed report it is taken from, by a script. Where my bytes differ from the report's in a place I do not name as mine, the commit waits and you tell me.

1. **ADR-028, a new dated note at the end. Nothing above it is edited.**

   The heading is the reviewer's (184 bytes, sha256 81606bad86967e44514a07e95ad71d7e5a9d0ba381d33e78910e6afaa18b1bf8):

```
## Appended note, 2026-12-26 (the advisor's ruling under the delegation of 2026-11-13): a move made after a Cancel, while the first look runs and no tile frame exists, ends that Cancel
```

   The body is the architect's paragraph of its answer 7, whole, from `**Trigger.**` to `as a defect.` (3512 bytes, sha256 93db26c5a4cbf0b9dc920dcd727a1866ce150af61e97297d07adf87d15589843), after one empty line, as the other notes stand:

```
**Trigger.** A move made after a Cancel, whose wait ended before the first look of an open did, was not planned: the look ended, the stopped sentence stood, and the view was not asked for until the next move. The piece `a-move-made-after-a-cancel-before-the-first-load-has-ended-is-not-filled` is the answer. **What changes.** When a view that the map reports after a Cancel has waited its ordinary wait, no tile frame exists and the first look that the Cancel left running still runs, that Cancel ends. If that look then ends clean and leaves a tile frame, the map has a size and no further Cancel came, the view shown at its end is planned once; if a further view is waiting at that moment, the end of its wait plans it instead. The stopped sentence is withdrawn when the Cancel ends, before any plan runs. That claims no completeness: Amendment 2 (c) holds, and the line is empty until a status of the fill, of the render budget or of a failed load is sent. **What it narrows and supersedes.** Amendment 2 (c) says that the stopped sentence of a look still running "retires itself at that stream's own terminal": it can now go earlier, as said here. The note of 2026-12-24 on a failed first look says that after a Cancel such a failure is told only in the session log; the note of 2026-12-25 changed that for the attention strip and Problems, and where a later view has ended the Cancel, the status line tells it too. In the note of 2026-12-23 on the automatic fit, "unless a Cancel came first" now needs a Cancel after the last reported view. In the note of 2026-12-26 on a Cancel that drops the waiting view, the sentences that a first look still running plans nothing at its end, and that a move made while no tile frame exists is not planned if its wait ends before that look does, hold only where no later view has ended the Cancel; and the stopped sentence has this one more end. The note of 2026-12-26 on a tile stopped by a Cancel leaves the question of which views are planned to that note: it is now read with this one. **What does not.** A Cancel with no later reported view, and one pressed after such a view, hold as before. The latch, the protection, the cover, the fit and the words of every sentence are unchanged. **What is left.** After a look that failed with rows on the map, the next move fills. After a look that ended with no geometry, or on a map with no size, nothing is planned and the line is empty. The count in the stopped sentence of a look still running is the count at the press. A Cancel with no later move over a view already whole still says that the rest was not loaded. A map still moving when Cancel is pressed reports further views, and they end the Cancel. Where the look had passed the render budget before the Cancel ended, the line does not say so until the look's next batch or its end. A map made larger right after an automatic fit reports no view, so it does not end a Cancel. A Cancel sent while no first look holds a stream is not ended by a move whose wait ends before the look does; the app draws no Cancel button at that moment. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** After the last Cancel, pressed while a first look was running, the map, which has a size, reports a view; that look, or one that replaced it, then ends clean and leaves a tile frame; and no plan asks for the view shown: this reopens this as a defect.
```

   - Why the reviewer's heading: the architect's heading names an outcome, that the view is asked for when the load has ended, which holds only under the conditions the body gives. A heading's clause is a clause of the note, and the form's sight 9 reads it.
   - Why the architect's reopen condition and not the reviewer's: the reviewer's ends "no plan asks for the view shown at that end". As I read it beside the architect's sentence on a further view that waits at the look's end, a map still moving then is planned at its last reported view and not at the view shown at that end, so a designed order would meet the condition. That is my reading and no gate's.
   - So the reviewer's narrow read says, for the body, clause by clause: holds, or not; and says in so many words whether the reopen condition fenced here can be met by an order that works as designed. If a clause does not hold, or the condition can be so met, the note comes back to me before the merge request.

2. **`KNOWN-LIMITATIONS.md`, item 64, source comment.** The shown text stays to the byte. The span that begins "a Cancel during the first look, after which" and ends "and the Cancel's own status speaks;", found once on main by my count, gives way to the architect's words (503 bytes, sha256 63d5fb89561adc0fa8529840895bd38c29372deb40e7b3f59f4fb7a12d3b78d2):

```
a Cancel during the first look, after which no plan runs unless the map reports a later view (a view that waits to be planned when Cancel is pressed is dropped with its wait; a view reported after the press whose wait ends while that look still runs ends the Cancel, and the look's clean end, if it leaves a tile frame and the map has a size, plans the view then shown; one whose wait ends after the look has ended is planned then, if a tile frame exists), and until then the Cancel's own status speaks;
```

3. **Item 113, the bullet.** The reviewer's words, with one word of mine taken out: the reviewer wrote "do not pan or zoom again before that load ends", and "again" says a pan that need not have been. The line's lead, four spaces and `- `, stays. In place of the bullet's two sentences (504 bytes, sha256 e24264f171933e81d6e769b0bf6f84a13d361f586c368188281ae956c4ac4162):

```
If you press Cancel during the first load after an open, and do not pan or zoom before that load ends, the status bar says that filling stopped and that the rest of the view was not loaded, and not that the load failed. If you do pan or zoom after the press, and the map then rests for a moment before the load fails, the status bar says that the load failed, or that part of this view failed to load, as it does without a Cancel. If the load fails, the attention strip or Problems says so in both cases.
```

   The narrow read signs it as it stands here.

4. **Item 113, source comment: the architect's two clauses.**
   - In place of "the Cancel case also holds after an Apply or a Clear, if the map has loaded nothing since the open;" (274 bytes, sha256 43909af716b40343c8bfd2ea744073c039da207c6bd3da1ef3d1e17b755a2295):

```
the Cancel case, with the map moved after the press or not, also holds after an Apply or a Clear, if the map has loaded nothing since the open; a pan or zoom after the press whose wait of 120 ms is still open when the load ends does not change what the status bar then says;
```

   - In place of "because the map has no areas to ask for yet." with its full stop (277 bytes, sha256 2b93fd548654ebb8bf8b5c4b398337716ec1199d3bf0181cf0838897ab28a4ed):

```
because the map has no areas to ask for yet, unless Cancel was pressed before it: the pan or zoom then ends the Cancel, and the status bar says of that load what it says where nobody pressed Cancel (handleViewportChange in frontends/shell/src/residency/candidateArmSession.ts).
```

5. **Comments in the session file,** wrapped as the file wraps its comments; no code line changes.
   - The doc of `relinquishFill`: the architect's D1, whole.
   - The doc of `relinquishClearPending`: the architect's D2, whole.
   - The comment in the new block: the architect's D3, whole.
   - In the comment above `relinquishClearPending = true`, in place of `after a "still running" status`: `while the "still running" status stands`. The reviewer's phrase for this place ends "is the last one sent", and the architect's D2 finds those very words untrue where an over-budget event was sent later and refused. The phrase here is the architect's own from D2, set by me in this place; the narrow read signs it.

6. **The walkthrough row: the architect's L4a,** after row L4, by a class 9 amendment before the commit, which adds the walkthrough to the piece's files (750 bytes, sha256 693ecd701fec06b8e052755d95f645e7fd1af43418d18c3bd4f13ae39517865e):

```
| L4a | **Lightly scoped; a miss is not a deviation.** Reopen the fixture as in L4. Click **Cancel** (in the Filter section, or in the Jobs tab) while the very first data load is still running, then at once drag the map downward by about half its height. Touch nothing more. | After the click the status begins *"Tile filling stopped"*. After the drag that sentence goes and the line is empty. Then, with no further act, the map fills the view it now shows, the new ground at the top included, and the line ends with a sentence of a finished fill. It does not end with *"Filling stopped …"*. If you never see *"Tile filling stopped"*, the load had ended before your click: record a miss. **Judge:** does the map read as having taken your move up? |
```

   The drag, and not the reviewer's wheel notch, because by the architect's computation a notch shows no new feature on that file. The narrow read says whether L4's fixture is the file that computation was made on, and signs the row. No run shows a hand doing it, and the row says no more than that a miss is no deviation.

7. **The reviewer's two remarks under its check 4:** no change. Both are things shown where they are true.

8. **The closing amendment** says what you list, and the pull request's body takes the sentence of the reviewer's D4 on the fourteen earlier tries.

9. **Sizes.** The form's section 7 stands. A figure over its ceiling is class 8, as the form says, and the table is not edited.

10. **Order.** The class 9 amendment; one commit with the comments, the words and the row; the reviewer's narrow read of it, with the statements of items 1, 3, 5 and 6; the closing amendment; the merge request. Its place is behind the pieces the tag waits for.

11. **For the larger map's form,** when that piece is drafted: the architect's question whether an enlargement right after a fit ends a Cancel is an open point of that form, for me. Nothing is ruled on it here.

12. **Main's own note at ADR-028 from pull request 496,** which the architect of the sixth twin finds too wide in one clause: bring it with both clause tables when the reviewer's gate of the twin is in. Nothing of main's note is touched until then, and a correction can only be a later dated note.

Work this ruling orders: the script's comparison of the fences; the class 9 amendment for row L4a; the one commit of items 1 to 6; the reviewer's narrow read with its statements; the closing amendment and the pull request's body as item 8 has them; an open point in the larger map's form (item 11).
