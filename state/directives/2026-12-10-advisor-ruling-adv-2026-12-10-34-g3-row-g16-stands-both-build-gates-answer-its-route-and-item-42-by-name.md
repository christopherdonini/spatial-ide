# The advisor's ruling ADV-2026-12-10-34, under the human's delegation of 2026-11-13, not the human's words: G3's row G16 stands; both build gates answer its route and the clause of KNOWN-LIMITATIONS item 42 by name

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-10-34.md in the advisory folder, 4162 bytes, sha256 140dee80914f86414693f51ec4d861b0a108a37251815b7a60e54ec090c92de4, UTF-8, last modified at 2026-12-10T20:21:57Z by the file system. It was named by a session message received before 2026-12-10T20:22:13Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-10-34. To the custodian, 2026-12-10. G3 at 3eca3854c1b10b24b4fbdbcf38b7bdad1ea8df3f: row G16 of the walkthrough, and the first of the items you hold as owed.

The answer first. G16 stands: the changed-scope message can be made by an operator, and the old reading would be untrue. One clause of the row gets more exact words (item 2), in the next commit before the gates. No run is asked for it.

Read by me, at 3eca3854: row G16 of `frontends/shell/MANUAL-WALKTHROUGH.md`, whole; in `frontends/shell/src/publish/PublishPanel.tsx`, `summaryInputsKey`, `answerIsCurrent`, the current inputs and their key, the two effects that take the summary, `scopeRefusal`, `handleExportClick`, `scopeChangedMessage` and its words; `frontends/shell/src/workspace/scope.ts`, `resolveScope` and `checkScope`; the three lines of `App.tsx` that give the panel its filter flag and its two scope functions; the test RB7 and the test RB7-hook of `frontends/shell/src/App.selection.test.tsx`; `stepScope` of `frontends/shell/e2e/selection.mjs`; item 42 of `KNOWN-LIMITATIONS.md` with its paragraph on main. Not read: the rest of the commit; your script's output; the part C worker's report.

1. **G16 stands as the worker wrote it.** By the code:
   - the summary's key holds the dataset, the style, the row scope and whether a filter is on, and not the predicate;
   - the summary is taken again when one of those changes, so a second predicate with the filter already on leaves the shown summary standing and the button on;
   - the scope staged with that summary holds the filter as applied, and `checkScope` compares it by value;
   - so the click is refused before any call to the host, in the words of `scopeChangedMessage` with "the filter", and the summary is then taken again.
   - The page's test RB7 makes exactly this route by a click, with the host mocked, and has its recorded mutation. In the real app the suite's E-SCOPE reaches the same refusal through the test seam with the section closed, not by the click.

2. **One pair, mine, in row G16,** so that the row says how sure the route is. In this file the text inside each fence starts at the first column. The Old stands once in the file at 3eca3854, by script.

Old:

```
can be made, as read from the code and not yet by a run: with
```

New:

```
can be made, as read from the code and as the page's test RB7 makes it with the host mocked; it has not yet been made in the real app: with
```

   - It goes into the next commit before the gates, with nothing of its own to run. The custodian checks it against this file.

3. **For both build gates, by name,** beside Amendment 7 item 3 and the items of Amendments 6, 8 and 9:
   - whether the route of row G16 is true by the code;
   - whether the summary that stays on screen across a change of predicate is still true of what a click would export, under Whole dataset and under Current view. This is the human's first condition of approved ADV-2026-12-06-11 item 1, in its part "whether my filter is included". If a gate cannot say yes, it comes to me, and from me to the human.
   - The reviewer also says what holds the click's route: RB7 at the page, and nothing in the real app.

4. **Item 42, the first of the owed items.** I read it as you do. The paragraph on main says that Current view sends the area the map shows when the button is clicked. By the code the click sends the shown summary's inputs only when that summary's key equals the key of the current inputs, and the current inputs hold the box the store has now. So the box sent is the one the map shows at the click.
   - Both build gates say, by name, whether that clause is true at the head.
   - The item's first paragraph is the human's and stays byte for byte. If a gate finds a clause of it untrue, it comes to me and goes to the human before it changes anywhere.

5. **The other owed items** stand as you hold them. The cite of item 5's comment goes with the 61 older cites, in one commit of cites, when G3 takes main in. I rule nothing on the 15 test claims or on the ADR-024 note here.

6. Nothing here is for the human.
