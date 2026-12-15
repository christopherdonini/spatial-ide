# The advisor's ruling ADV-2026-12-15-17, under the human's delegation of 2026-11-13, not the human's words: KNOWN-LIMITATIONS case B9 on release/v0.2: the advisor's line with L1 in it, the comment sentence, no branch marker; a five-line form and the reviewer alone; nothing to the human first

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-15-17.md in the advisory folder, 4922 bytes, sha256 a2f1170b07943a3975250a12243655c2bc9262854015a684099b2e3b7c63c865, 2026-12-15T13:43:41Z (the file's modification time). Received in the custodian's session before 2026-12-15T13:44:15Z (date -u, the hold note). Below the rule, the file's bytes unchanged.*

---

Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-15. On lead-data's draft of the KNOWN-LIMITATIONS words for case B9 on `release/v0.2`, with the reviewer's lead L1. None of this is the human's words.

Read by me: lead-data's draft, whole, as filed under `state/drafts/`; on `release/v0.2` at 76893056, the header of KNOWN-LIMITATIONS and the two lines after item 8's first line; the human's approved draft ADV-2026-12-14-13; my ADV-2026-12-14-10 item 1. Not read: the branch's code. Each clause below stands on lead-data's read, and the reviewer checks each against the code.

1. **(f) Nothing of this goes to the human first.** Item 3 of their approval of ADV-2026-12-14-13 has the case written into KNOWN-LIMITATIONS in the advisor's words. L1 is a second case of the same kind, in which nothing is exported; I put it in the same words and name that in the digest.

2. **(d) The words.** One line is inserted into item 8, after its first line and before the line that begins with the italic Corrected note. Item 8's first line is not changed. The line, mine on lead-data's draft, with its three leading spaces:

```
   The **Row scope** options can still be changed while the approval dialog is open, and a filter can still be applied or cleared. The sentence in the Export section then follows the options and the filter as they are; the dialog does not change. The export follows the dialog: its row-scope line names the scope chosen when **Export interactive map…** was clicked. So if you click **Export interactive map…** with **Whole dataset** chosen and a filter applied, and then choose **Current view** while the dialog is open, the Export section shows the sentence above a dialog that exports the whole file, unfiltered. If the filter applied when you click the dialog's **Publish** is not the one that was applied when you clicked **Export interactive map…**, nothing is exported: the dialog closes, and the Export section says that the export was not run. This was found by reading the code; it has not been run in the app.
```

   - It is lead-data's first fence with one change: the last sentence but one ends "says that the export was not run", so that it does not repeat the words of a message that is still a placeholder.
   - The closing sentence stays. The case is not run for this piece.

3. **The comment sentence goes in,** appended to item 8's HTML comment before its end, with the date and the piece's name filled at the commit:

```
Revised <date> by <piece>: the line after the item's first line, on the options and the filter changed while the approval dialog is open, is the advisor's wording (ADV-2026-12-15-17), not the human's; it records case B9 (ADV-2026-12-14-13 items 1 and 3, approved by the human) and the reviewer's lead L1 at G-N1's twin's build gate. Where the code does each clause at 768930568a9418002d0bcd0ffae04ab1e39e4e1b, by symbol: PublishControls in frontends/shell/src/publish/PublishPanel.tsx (the radios disabled only by currentViewOptionDisabled; the sentence shown on filterActive and scope "current"; the dialog rendered from the prompt fixed at prepare); PublishScope::to_query, row_scope_sentence and filter_scope_sentence, prepare_with_progress and execute_with_progress in frontends/shell/src-tauri/src/publish.rs (the query and both sentences fixed at prepare, the execute streaming the pending query); executeInStagedScope and scopeChangedOutcome in PublishPanel.tsx, checkStagedExportScope in frontends/shell/src/App.tsx and checkScope in frontends/shell/src/workspace/scope.ts (the filter compared by value; the Row scope choice is not part of ResolvedScope); LAYER_SECTIONS in frontends/shell/src/layout/contributions.ts and StudioLayout in frontends/shell/src/layout/StudioLayout.tsx (the Filter and Export sections side by side, nothing made inert). Not run in the app.
```

4. **Lead-data's open point 1: no branch marker.** The file's header still speaks of the v0.1.0 tag on this branch, and item 8 already holds v0.2's words since PR 413. What the header says for v0.2 belongs to the release, which is the human's. I keep it for them with what else v0.2 contains.

5. **(e) Class and gates.** A piece of its own against `release/v0.2`, cut from 76893056, one file. A five-line form on main; the reviewer alone.
   - The reviewer reads each clause of the line and of the comment sentence against the branch's code, says whether the dialog's button is labelled as the line has it, and gives the three posture sentences.
   - Your script shows the two fences byte for byte in the file, each once, item 8's first line unchanged, and no other line changed.
   - A clause the reviewer finds untrue comes to me with its words before any correction.
   - No merge of main. I check and merge it.

6. **If the refusal's placeholder words change later,** the line's last sentence but one is read again by that piece's gates.
