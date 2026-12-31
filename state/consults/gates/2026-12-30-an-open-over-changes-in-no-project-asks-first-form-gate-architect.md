VERDICT: FAIL — an open over changes in no project asks first, form gate, architect: the comparison's home right yes; ways to lose changes left unsaid 2; turn 1 whole alone yes; items or rows missing 3; blocking findings turn 1 0, turn 2 2; notes on words 6; posture (a) nothing (b) nothing (c) nothing
Reviewed: main @ a711ade4a9600e4394c14fdf2d61250266b058d8, form-1.md (sha256 begins 46d8f3c9, as briefed, not recomputed). All by reading; nothing was run or changed. Each blocking finding closes by a small change of the form; no redesign is asked for.

## Answers

1. **Home: right.** The comparison is view state that the page alone holds, and it decides only whether to ask (docs/01 principle 6, docs/02). It and the kernel's record can part:
   - The history mark is withheld, or a reply to a save is lost: page and record disagree, at worst one question too many or an offer after a crash.
   - A step was not recorded: the page asks, but a crash offers nothing.
   - An edit is set back by hand: the page is quiet, the record holds steps.
   - Another client saves: the page does not see it.
   - A reload: the page forgets.

   None makes the page claim something is saved that is not.
2. **`null` after a start's Recover: right,** and conservative. The price is said, but S10's sentence on it is inexact (W3).
3. **L1 to L9: not complete.** Two are missing (F1, F2). L7 and L8 are said too mildly: a press that meets Discard removes changes for good (W4). L1 is nearest to the promise, but its cure belongs at the landing and is a piece of its own.
4. **One open at a time: right as a page rule.** The kernel has no such lock; each open has its own cancel key. Freeing at the press on Cancel is freeing at ADR-018's `cancel_requested`; the form does not claim it was observed. A late admission is still applied, which is L9. The holder is the fault (F2).
5. **Order: right.** The left-over cancelled export is avoidable (N3).
6. **Undo: right** (ADR-006). No way back is promised. S1 should say there is none (W1).
7. **Place: fits** docs/02 (page only) and the three rules of 2026-12-17. A keyboard press gives the bottom, which may cover the focused control; acceptable, since focus moves to the block. Closed Layers: see N5.
8. **Two turns: right.** Turn 1 is whole alone. The recovery nodes stay open after it (header; section 8 item 11). A version between the turns: N6.
9. **Limitations and walkthrough:** items 76 (bullet 11), 89 and 113 are the ones made untrue. Missing: the carried style (F1), the walkthrough file in turn 1 (N1), a sentence for older rows (N2). S2, S3, S4, S6, S7, S8 and S9 are true clause by clause, S6 once F2 is closed.
10. **Predictions and stops:** good; one stop is missing (N7). Both sums and file counts add up. About 650 of the 1,900 lines are product code, the rest tests, suites and documents; reasonable. F1 and F2 fit inside the sum.
11. **Posture,** from docs/09, ADR-019 and ADR-020 as read, the same for turn 1 and turn 2:
    - (a) docs/09: changes nothing. No grant, network use, socket, credential or log duty changes; one Console row is added.
    - (b) Data-plane admission: changes nothing. No origin, token or ticket is touched. (ADR-019 is Proposed and binds nothing.)
    - (c) What the page may call: changes nothing. No command or capability is added; the page calls the same ones, sometimes later or not at all.
12. **What a build could get wrong, worst first:**
    - (i) A run that no longer holds the place frees it (F2).
    - (ii) `asking` in `App.tsx` is a boolean. Setting it true again is no change, so a second question would not redo side, focus, the opening of Layers or the enabling of the buttons. Each question needs its own id, with one test that presses another control while a question stands.
    - (iii) The pointer leaving a *disabled* button may not be reported, and jsdom cannot show that. The answered block could stay. Listen on the document or use `aria-disabled`, and let E2 read that it goes.

## Blocking findings

**F1. Turn 2, correctness. A style value carried over is lost unasked, and nothing says so.**
A user sets a fill colour on file A, then opens B with "Open anyway". The colour stays and becomes B's baseline (case 14). It was never in a project. A later open of a project, or a start's Recover that sets the colour, replaces it with no question. This is ordinary use, it is in none of L1 to L9, and it meets the form's own falsification sentence.
The baseline is as ruled (ADV-2026-12-30-30 item 1), so no behaviour need change. **Smallest change:**
- add L10: "a style value carried over from earlier data, replaced by a later open that sets it; said in S10";
- add one row to section 3: set a colour, open B and go on, then open a project with another colour: no question, the colour is replaced;
- add W5's sentence to S10;
- let the falsification sentence read L1 to L10.

**F2. Turn 2, correctness, with a weak test. The place is held by a side, not by a run.**
Section 2.4 step 1 drops a call only when the *other* side holds the place. The two pickers are opened with no parent window (`binding_pick_file` and `binding_pick_project_folder` in `commands.rs`), and `handlePick` does not look at the state after its picker returns. The comment above `useImperativeHandle` in `AdmissionPanel.tsx` says:

```text
busy starts nothing, else a pick starts, so a second `/open` during the picker or the ask starts a new pick, as a second click does.
```

So two picks from the panel can both return a path. By the form's rules:
- both opens run side by side;
- the first to settle frees the place in its `finally`, since it is on the same side, while the second still runs;
- a start's Recover is then possible, and the second open lands over the recovered changes unasked.

That is the crossing which W13 calls cured and section 2.5 calls impossible, and section 1's claim is untrue. Q11 and Q12 test only two different sides.
**Smallest change:**
- the place holds the run, by a token for each call, and the side only for what is disabled;
- step 1: if *any* run holds the place, the open is dropped with S6;
- "Only the run that holds it can free it", by settling or by its own Cancel; section 8 item 6 and stop 8 say the same;
- Q11 gains two picks from the panel: the second is dropped with S6;
- Q12 gains: a cancelled run that settles late does not free a later run's place. Mutation: the token is not compared.

Whether the window takes input while a picker stands is still open in section 0. The rule must hold either way.

## Notes, none blocking

- **N1, documentation, turn 1.** Section 9 orders a walkthrough row for each turn, but `MANUAL-WALKTHROUGH.md` is not in turn 1's table. Add it: 15 files, about 8 lines, sum 708 or taken from another line.
- **N2, documentation, turn 2.** Rows that open over a filter or style now meet a question they do not name: AC6 (over AC5's Colour by), AC7 (over AC6's filter) and M7 (over M5 and M6), at least. One standing sentence in the walkthrough's Prerequisites is enough.
- **N3, correctness, turn 2.** Let "go on" only mark the runs, and send `cancel()` in step 4, when every question is answered. Then no export is stopped for an open that is dropped. Otherwise say it in S10 (W6): an edit while the export's question stands reaches it.
- **N4, documentation, turn 2.** The question comes again after the answer "copy" or "same", after a re-link, and at each resubmit of a refused form, since each is a new `runAdmitPath`. Say so in section 2.4.
- **N5, documentation, turn 1.** Say that Layers, opened by the question, stays open after the answer. Put the block directly after the Layers aside in the DOM, because `StudioLayout` states that DOM order is focus order.
- **N6, documentation.** Section 9 should say that a version request between the turns goes to the advisor first (ADV-2026-12-30-30 item 8, ADV-2026-12-30-35 item 1).
- **N7, evidence, turn 1.** Add a stop: in the app, the answered block does not go when the pointer leaves the button. E2 reads it.
- **N8, documentation, turn 2.** L9's window runs from the kernel's last look at the cancel to the reply to `describe`, which the key does not cancel. Say that in the source comment. AUTONOMY section 31 still covers it.

## Words (placeholders; none blocks; none is the human's wording)

**W1, S1.** "its" reads as the new data's.
```text
OLD: If the new data opens, its filter and its Colour by are gone from the map.
NEW: If the new data opens, the filter and the Colour by of the data now on the map are gone, and the app has no Undo for that.
```
Check: `admit` clears both; `viewTransitions.ts` says there is no undo.

**W2, S5.** A Console row of this class says that no API equivalent exists, as `dataset.openDuringExport` does.
```text
OLD: Answer the question about changes that may not be saved
NEW: no API equivalent exists -- answering the question about changes that may not be saved is a choice made in the window; an open that follows has its own rows
```
Check: the answer sends nothing; the open is recorded by its own commands.

**W3, S10.**
```text
OLD: After Recover the app asks until a project is saved, also when nothing would be lost.
NEW: After a Recover from the list shown at a start, the app asks until a project is saved or other data is opened, also when nothing would be lost.
```
Check: only `handleRecovered` writes `null`; a save, `admit` and `handleReopened` replace it.

**W4, S10.**
```text
OLD: A press made just as an open ends can meet another button of the recovery list than the one you aimed at.
NEW: A press made just as an open ends can meet another button of the recovery list than the one you aimed at; if that is a Discard, that session's changes are removed for good.
```
Check: section 2.2, class 1 and class 2(b); Discard removes the record.

**W5, S10,** two additions. The first belongs to F1, the second to L2.
```text
ADD: A style value that you set earlier and that stayed when you opened other data counts as that data's own: a later open that sets it can replace it without a question.
OLD: about filter text that is not applied yet
NEW: about filter text that is not applied yet or a filter change that is still being checked
```
Check: case 14 and `admit`; L2.

**W6, S10,** only if N3 is not taken.
```text
ADD: If you change the filter or the style while the question about an export stands and then go on, the export is stopped before the app asks about that change.
```
Check: `answerOpenAsk` cancels at the press; section 2.4, "Left over".

## Files read

- The form, whole; the rulings 24, 30 and 35; the one page; run (iii); the hint line's second read; both second reads of the stopped piece.
- At the commit, whole: `AdmissionPanel.tsx`'s flow and handlers, `RecoveryOffer.tsx`, `workspaceState.ts`, `saveProject.ts`, `viewTransitions.ts`, `StudioLayout.tsx`, `OpenDuringExportAsk.tsx`, docs/01, docs/02, docs/09, ADR-006, the design message of 2026-12-17.
- At the commit, in part: `App.tsx`, `commands.rs`, `admitDataset.ts`, `skp.rs`, `recovery.rs`, `styles.css`, `look.css`, `surfaceRegistry.ts`, `e2e/recover.mjs`, KNOWN-LIMITATIONS (items 75 to 89, 113, 40), the walkthrough (Parts M, AC, AI, AM, AN, W), ADR-018, ADR-019, ADR-020, ADR-036 section 9, ADR-037, AUTONOMY sections 31 and 40.

## Not established

- Whether the window really takes input while a picker stands; by the code nothing stops it.
- That exactly six suites meet the question: of the app-window suites I read only `recover.mjs`, which does not.
- The heights and boxes of section 2.1 in the app, and whether a disabled button reports the pointer leaving.
- Whether further walkthrough rows than those in N2 meet the question.
- KNOWN-LIMITATIONS items 4 and 43 and the preregistration template were not read.

REPORT PATH: state/consults/gates/2026-12-30-an-open-over-changes-in-no-project-asks-first-form-gate-architect.md

No call was refused.
