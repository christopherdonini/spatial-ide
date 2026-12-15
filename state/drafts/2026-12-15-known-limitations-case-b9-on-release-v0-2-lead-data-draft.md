KL B9 ON RELEASE: B9 bears out; L1 occurs; PLACE item 8; OPEN POINTS: 5

Everything below was read at release/v0.2 768930568a9418002d0bcd0ffae04ab1e39e4e1b (76893056, the merge of PR 413) in D:/wt/read-kl-b9-rel-1215, plus the records on main in D:/wt/read-kl-b9-main-1215. I had only Read and Grep, with no shell and no git. So nothing here was checked by script, and I did not read the base before PR 413.

## 1. B9 against the code at 76893056

These are the steps of draft item 1 (ADV-2026-12-14-13), in paraphrase:

- **(a) The approval dialog stands while the two Row scope options can still be clicked.** Bears out.
  - `PublishControls` (frontends/shell/src/publish/PublishPanel.tsx) disables the Whole dataset radio under no condition. It disables the Current view radio only by `currentDisabled` (`currentViewOptionDisabled(currentViewAvailable)`). Neither looks at `state.kind`.
  - Only the panel's button is disabled while `state.kind === "dialog"`.
  - `PublishDialog` (frontends/shell/src/publish/PublishDialog.tsx) is an inline div with role="dialog" aria-modal="true". `.publish-dialog` in frontends/shell/src/styles.css has no overlay, and nothing in src/ uses `inert` or a focus trap.
  - Condition: Current view can be clicked only once the map has a view box (`getViewBox() !== null`).
- **(b) Whole dataset with a filter on, then Export interactive map… clicked.** Bears out.
  - `runPrepare` stages the scope (`stagedScopeRef.current = stageScope()`) and calls `publishPrepare` with `resolvePublishScope("whole")`, which is `{ kind: "whole-file" }`.
  - On the host (frontends/shell/src-tauri/src/publish.rs), `prepare_with_progress` takes `scope.to_query()`. For `WholeFile` that is `ViewportQuery::all()`. `row_scope_sentence` gives the whole-file line, and `filter_scope_sentence` gives `None` for `WholeFile`.
  - `prepare_with_query` stores the query in `PendingAttempt`.
- **(c) Current view clicked while the dialog is open: the Export section shows N1 above the dialog.** Bears out.
  - The echo condition is `filterActive && scope === "current"`, and both are live props or state.
  - In `PublishControls` the echo `<p className="publish-filter-scope-sentence">` comes before the `PublishDialog` block.
  - `filterActive` is `activeFilter !== null` in frontends/shell/src/App.tsx (the `"section.export"` slot), and `activeFilter` is `view.filter`.
- **(d) The dialog exports the whole file.** Bears out.
  - The dialog's Publish calls `executeInStagedScope`, which calls `checkStagedScope` (`checkStagedExportScope` in App.tsx, which uses `checkScope` in frontends/shell/src/workspace/scope.ts).
  - `ResolvedScope` holds the view, resource, generation, `filterAsApplied` and selection. It does not hold the panel's radio choice, so with the filter unchanged the check passes and `publishExecute` runs.
  - `execute_with_progress` builds its request from `pending.query`, which is the whole-file query. `to_query` sends `filter: None` in both arms.
- **(e) The dialog is right.** Bears out.
  - `PublishDialog` renders `prompt.row_scope` under the "Row scope" dt. That is `row_scope_sentence`'s `WholeFile` arm, verbatim: `row scope: the whole file — every row the dataset contains`.
  - The dialog shows no `publish-dialog-filter-scope` block, because `prompt.filter_scope` is `None`.
- **(f) "The case is not new."** I could not settle this myself because I had no git to read the base. Both build gates read the echo's condition and `PublishPanel.tsx` as unchanged by PR 413 (the architect's section 4, the reviewer's item 7).
- **(g) "Main does not have the case."** Not read: main's product is outside this brief. The words below say nothing about main.

## 2. L1 against the code at 76893056

**It occurs, by reading the code. I did not run it in the app.**

- **The case.** A dialog is prepared with Current view and no filter, so `filter_scope_sentence(false)` is `None` and the dialog shows no N1 block. A filter is then applied. `activeFilter` becomes non-null, the radio is still "current", and the Export section shows N1 while the standing dialog does not.
- **Reachable.** The Filter and Export sections are sibling groups in the same Inspector Layer tabpanel (`LAYER_SECTIONS` in frontends/shell/src/layout/contributions.ts, rendered by `StudioLayout` in frontends/shell/src/layout/StudioLayout.tsx). `FilterPanel`'s props in App.tsx (`appliedFilter`, `onApply`, `scanState`, `onCancel`) carry no export state, and nothing is made inert.
- **What `checkScope` does.** On the dialog's Publish, `executeInStagedScope` calls `checkStagedScope`. `checkScope` compares `filterAsApplied` by value (`sameFilter`: predicate and dialect) and pushes "filter", and `executeInStagedScope` returns `scopeChangedOutcome(["filter"])` without calling `publishExecute`.
  - The template, verbatim from `scopeChangedOutcome`: `[P6 placeholder] The export was not run, because ${what} changed after it was prepared. Nothing was written. Prepare it again.` Here `${what}` is "the filter".
  - `nextStateFromDialogSettled` turns it into the panel's `refused` state. The dialog goes, and `RefusalBlock` shows it with code `publish-refused` (`formatPublishRefusal` finds no `publish.` prefix).
  - The host's pending attempt is left to expire.
  - Clearing a filter, or applying a different one, behaves the same way. Applying the same predicate again is not a change.
- **The mirror case.** A Current view dialog prepared with a filter, after which the filter is cleared: the dialog keeps N1, the echo goes, and Publish is refused the same way.
- **What I could not settle:**
  - nothing was run;
  - I did not read how `RefusalBlock` renders the code, or `FilterPanel` itself (only its props in App.tsx);
  - I did not read the command bar or card paths beyond their being filter changes (they commit to the same `view.filter`, per the doc of `commitActiveFilter`'s neighbour in App.tsx).
- **N1 holds in L1.** It is true of the standing attempt (extent, no filter), and nothing is exported anyway. What L1 strains is item 8's "both show".

## 3. Where the words go

**Item 8, as one new line inserted after its first line (line 115) and before the italic Corrected note.**

- B9, its reverse case and L1 are all exceptions to the same two sentences of item 8: "both show" under Current view and "neither shows it" under Whole dataset. Those sentences hold on the reading "chosen at the click", and the new line makes that reading explicit.
- Inserting a line leaves line 115 byte-unchanged, so the advisor's two sentences of ADV-2026-12-14-10 item 1, already byte-checked by the gates, stay as they are. The new line has a three-space indent and no blank line before it, so it renders in the same paragraph, as the Corrected note does now.
- **A new item at the end is a poor fit.** The list's last section on this branch (line 241, "On main since v0.1.0 — not in any release yet") says its lines are true of main's build, and B9 is a release-branch case.
- **L1 in the same words, as the last sentence before the closing "found by reading" sentence.** It qualifies the same sentence of item 8, and the reader needs the same point: the export follows the dialog. It is separable, and a fence without it is given below.

## 4. The draft words

**Old, line 115 of KNOWN-LIMITATIONS.md at 76893056, verbatim** (copied from the Read output; not checked by script, as I have no shell). It is unchanged in the New:

```
8. **A filter is never part of what is published.** The bundle format cannot record a row filter, so the app does not send one. With a filter applied, **Export interactive map…** still exports the current view or the whole file, unfiltered. With **Current view** chosen and a filter applied, the Export section and the approval dialog both show the sentence *"This export uses the map extent, not your filter. It can include features your filter hides."* With **Whole dataset** chosen, neither shows it, and the dialog's row-scope line says the whole file, every row the dataset contains. Rows your filter hides are in the bundle when they fall in the chosen scope: under **Whole dataset**, all of them; under **Current view**, those whose bounding box meets the extent given in the dialog's row-scope line. A bundle that carries a filtered subset is `bundle_version` 2 and does not exist yet.
```

**New, whole: line 115 as above, then this line inserted before the line that begins `   *Corrected 2026-10-10`:**

```
   The **Row scope** options can still be changed while the approval dialog is open, and a filter can still be applied or cleared. The sentence in the Export section then follows the options and the filter as they are; the dialog does not change. The export follows the dialog: its row-scope line names the scope chosen when **Export interactive map…** was clicked. So if you click **Export interactive map…** with **Whole dataset** chosen and a filter applied, and then choose **Current view** while the dialog is open, the Export section shows the sentence above a dialog that exports the whole file, unfiltered. If the filter applied when you click the dialog's **Publish** is not the one that was applied when you clicked **Export interactive map…**, nothing is exported: the dialog closes, and the Export section says that the filter changed after the export was prepared and that nothing was written. This was found by reading the code; it has not been run in the app.
```

**Without L1, if the advisor keeps L1 apart:**

```
   The **Row scope** options can still be changed while the approval dialog is open. The sentence in the Export section then follows the option chosen; the dialog does not change. The export follows the dialog: its row-scope line names the scope chosen when **Export interactive map…** was clicked. So if you click **Export interactive map…** with **Whole dataset** chosen and a filter applied, and then choose **Current view** while the dialog is open, the Export section shows the sentence above a dialog that exports the whole file, unfiltered. This was found by reading the code; it has not been run in the app.
```

**Offered only, the advisor's to rule or drop: a sentence appended to item 8's HTML comment, before ` -->`.** It is in the form PR 413's append took, with <date>, <piece> and <ruling> left open:

```
Revised <date> by <piece>: the line after the item's first line, on the options and the filter changed while the approval dialog is open, is the advisor's wording (<ruling>), not the human's; it records case B9 (ADV-2026-12-14-13 items 1 and 3, approved by the human) and the reviewer's lead L1 at G-N1's twin's build gate. Where the code does each clause at 768930568a9418002d0bcd0ffae04ab1e39e4e1b, by symbol: PublishControls in frontends/shell/src/publish/PublishPanel.tsx (the radios disabled only by currentViewOptionDisabled; the sentence shown on filterActive and scope "current"; the dialog rendered from the prompt fixed at prepare); PublishScope::to_query, row_scope_sentence and filter_scope_sentence, prepare_with_progress and execute_with_progress in frontends/shell/src-tauri/src/publish.rs (the query and both sentences fixed at prepare, the execute streaming the pending query); executeInStagedScope and scopeChangedOutcome in PublishPanel.tsx, checkStagedExportScope in frontends/shell/src/App.tsx and checkScope in frontends/shell/src/workspace/scope.ts (the filter compared by value; the Row scope choice is not part of ResolvedScope); LAYER_SECTIONS in frontends/shell/src/layout/contributions.ts and StudioLayout in frontends/shell/src/layout/StudioLayout.tsx (the Filter and Export sections side by side, nothing made inert). Not run in the app.
```

## 5. Every other place the words touch

- **Item 8, "A filter is never part of what is published."** Stays true (`filter: None` in both arms of `to_query`).
- **Item 8, "The bundle format cannot record a row filter, so the app does not send one."** Stays true.
- **Item 8, "With a filter applied, Export interactive map… still exports the current view or the whole file, unfiltered."** Stays true for the filter applied at the click. The new line declares that a changed filter exports nothing.
- **Item 8, the Current view sentence ("… both show the sentence …").** Stays true with "chosen" at the click, which the architect's reading already used. The new line declares the exceptions (B9, L1 and the mirror).
- **Item 8, the Whole dataset sentence ("neither shows it …").** Stays true on the same reading. The reverse case (a Current view dialog, then Whole chosen) is covered by "the dialog does not change".
- **Item 8, the rows sentence ("… in the chosen scope …").** Stays true. "The export follows the dialog" fixes "chosen" as the dialog's row-scope line.
- **Item 8, the `bundle_version` 2 sentence.** Untouched; stays true.
- **Item 8, the italic Corrected note.** History; untouched.
- **Item 8, the HTML comment.** Its existing words stay true; the append above is optional.
- **Item 42, "Current view then publishes the area the map shows, unfiltered, as item 8 says."** Stays true. The new line adds no claim about the area.
- **Walkthrough row G8** (frontends/shell/MANUAL-WALKTHROUGH.md, line 340). Its steps cancel each dialog before changing the option, so neither B9 nor L1 arises in it. All its sentences stay true, and the new words contradict none of them.
- **N1, C1 ("This export uses the map extent, not your filter.").** Stays true on draft item 2's reading: the new line says the Export section's sentence follows the options, and the dialog's row-scope line says which export is approved. In L1 it is also true of the standing attempt.
- **N1, C2 ("It can include features your filter hides.").** Stays true.
- **kernel/README.md's owner index, "Declared limits".** It lists KNOWN-LIMITATIONS 8. The pointer is unchanged, and no engine or kernel interface, test, ADR or form is touched.

## 6. Open points

1. Item 8 stands under the header (lines 3 to 12) that says every line is true of the v0.1.0 tag. My new line is read at 76893056 only; I could not read the tag. PR 413 already put v0.2 words into item 8. Does the new line need a branch marker, as item 42's paragraph has one for main?
2. Should L1 go in the same words (my first fence) or apart (the second fence)? L1 was not in the draft the human approved. ADV-2026-12-15-10 item 4 only says that it waits with this piece.
3. The refusal text the last L1 sentence paraphrases is a P6 placeholder (`scopeChangedOutcome`). If its words change, that sentence needs reading again.
4. The closing sentence "This was found by reading the code; it has not been run in the app." is true, and items 85 and the 2026-11-16 note use the same form. The advisor may drop it or have the case run.
5. The Old's byte copy and the new line's bytes are unchecked by script, because I had no shell. The custodian's script should confirm line 115 stands once and unchanged.

## Files read

- **Owner's indexes, at 76893056:** engine/README.md and kernel/README.md, their "Owner's index" sections.
- **Main checkout, whole:**
  - state/consults/2026-12-14-advisor-draft-adv-2026-12-14-13-for-the-humans-approval-n1-and-case-b9-on-release-v0-2-n1-goes-in-as-approved-the-case-into-known-limitations.md
  - state/directives/2026-12-15-the-humans-message-adv-2026-12-14-02-14-07-14-13-and-15-09-approved.md
  - state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-10-g-ac10-wording-5-held-out-the-shell-form-may-be-committed-the-four-approvals-placed.md
  - state/consults/gates/2026-12-14-strings-g-n1-twin-on-release-v0-2-build-architect.md
  - state/consults/gates/2026-12-14-strings-g-n1-twin-on-release-v0-2-build-reviewer.md
  - state/consults/merge-checks/PR-413-803a5f6e641c.md
- **Release checkout, KNOWN-LIMITATIONS.md:** lines 1 to 13, 105 to 119, 197 to 246 and 535 to 574, plus a Grep of item heads.
- **Release checkout, frontends/shell/MANUAL-WALKTHROUGH.md:** line 340 (G8).
- **Release checkout, frontends/shell/src/publish/PublishPanel.tsx:** lines 280 to 778, plus Grep for `SCOPE_CHANGE_WORDS`, `scopeChangedOutcome`, `currentViewOptionDisabled` and `resolvePublishScope`.
- **Release checkout, other frontends/shell/src/ files:**
  - publish/PublishDialog.tsx: lines 160 to 334;
  - publish/formatPublishRefusal.ts: `formatPublishRefusal`;
  - workspace/scope.ts: whole;
  - App.tsx: lines 900 to 915, 1255 to 1284, 2095 to 2116, 2236 to 2310 and 2620 to 2665, plus Grep for `handleApplyFilter`, `exportHeld`, `activeFilter` and the section slots;
  - layout/contributions.ts: lines 30 to 59;
  - layout/StudioLayout.tsx: lines 390 to 425;
  - styles.css: Grep for `.publish-dialog`;
  - a Grep over src/ for inert or a focus trap.
- **Release checkout, frontends/shell/src-tauri/src/publish.rs:** lines 70 to 159, 440 to 479 and 770 to 799, plus Grep for `PendingAttempt`, `query` and the scope functions.

REPORT PATH: state/drafts/2026-12-15-known-limitations-case-b9-on-release-v0-2-lead-data-draft.md

No call was refused.
