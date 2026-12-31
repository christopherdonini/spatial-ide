VERDICT: FAIL — an open over changes in no project asks first, form gate, reviewer: facts untrue 0 of 9; changes lost unasked and unsaid 2 ways; tests buildable 16 of 17; mutations red as named 16 of 17; suites that meet it 6; a click can reach what was not aimed at yes; blocking findings turn 1 1, turn 2 5; notes on words 3; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-1.md, sha256 46d8f3c969039c0cc18002b4cdf8c3b033486878a09711f8cb27f9537fa7d99e, against main @ a711ade4a9600e4394c14fdf2d61250266b058d8. By reading only: no build, no test, no app. What is said of the form and the code is paraphrase. The design stands; each blocking finding closes by a small change of the form.

**ANSWERS**

**1. Section 0.** All nine rows are true. No open that replaces the data passes by `confirmOpen` (three callers of `runAdmitPath`: file, project with re-link, a start's Recover). No save passes by the saver: `handleSaveProject` is its one caller, the dev hook included.

**2. Comparison (2.3).** The 14 cases can be decided from what the view holds. The four writers write at the right moment; no fifth is needed. `handleReopened` and `handleRecovered` must build their values themselves: their dispatches are not yet in `workspaceRef`. A project with a filter and no cards gives one card, which belongs in the baseline.
- Differs, nothing asked: F2.
- Asks though nothing is lost: a change of style alone before a plain file, and each further try of the same open (CRS form, identity form, row position, copy or same). Cheap; W3 says so.

**3. Loop (2.4).** Two opens at once: the later one answers the earlier no. Edit, save, an export's end, Discard and the session's end do as the table says. It ends: each round needs a press. An answer to a question the user did not see: yes, F1.

**4. One open at a time (2.5).** Freed on every way out, if the `finally` begins after the yes. Not safe when one side opens twice: F3. No side stays locked for good except by a hang with nothing to cancel it, as today. L9 is rightly described; I did not establish how long after a Cancel an open can still be admitted.

**5. Place (2.1).** Buildable in `StudioLayout.tsx` and `look.css`: the area `layers` spans every row between top bar and status bar. The table's sides are right by arithmetic. Clicks: F1, N1, N2.

**6. Ways past (2.7).** W1 to W9, W11 and W12 are cured. W10 is not when a second question follows (F1). W13 is not when one side opens twice (F3). L1 to L9 are rightly described; one is missing (F2).

**7. Tests.** Q12 is not buildable as named, nor is its second mutation red there (F6). The other 16 are, and red for the reason given. Gaps: F5, F6.

**8. Suites.** The six are right and I found no seventh, reading every suite's opens and edits. The helper weakens nothing, and the timing exception is justified. E1: F4. E2 to E7 can be made.

**9. Claims, size, stops.** The sums are right (700 over 14 files; 1,200 over 27, six shared). The claims too wide are those F1 and F3 name. The stops are enough. See N8 for stop 7.

**10. Strings.** S1 to S7 and S9 are true. S8 and S10: W1 to W3. The list of strings that become untrue is complete as far as I read.

**11. Three rules.** What the form says of each is so.

**12. Posture.** Turn 1: (a) changes nothing, (b) changes nothing, (c) changes nothing. Turn 2: (a) changes nothing, (b) changes nothing, (c) changes nothing. Page state only; no new command, no wire change.

**13. What a build could get wrong, worst first.**
1. A second question with live buttons, or an uncovered Discard, under a double click.
2. The place freed by a run that does not hold it.
3. The baseline read from `workspaceRef` before the dispatches are rendered: a false question or a silent loss.

**BLOCKING FINDINGS**

**F1. Correctness, turn 2 (the rule is in 2.1).** The answered block goes when a new question comes. In C7 a double click on "Open anyway" brings the export's question at once, with live buttons. At the same end, the second click can cancel the export unread. If the end is computed from the last press, which is now the answered button, the question goes to the other end, and the second click meets what lay under the old block, a Discard included.
*Change:* a question that follows an answer in the same call takes the same end, covers the pressed place, and has both buttons disabled until the pointer has left that place or a key is pressed. Add one test (mutation: live at once), one app-window step beside E2, and the case to section 8 item 7.

**F2. Correctness, turn 2.** A style value changed on file A stays after "Open anyway" to file B and becomes part of B's baseline (case 14). A project, or a recovered session that sets it, then replaces it with no question, though it was never saved. The same holds for a recovered style value. It is not in L1 to L9 nor in S10, so the form's own falsification is met. Item 113's advised way, another file and then the project again, is this path.
*Change:* add L10 to 2.7 and say it in S10 (W2). The comparison is ruled; I ask no change of it.

**F3. Correctness, turn 2.** Step 1 drops an open only if the *other* side holds the place, and the place is freed by side. The comment on `useImperativeHandle` in `AdmissionPanel.tsx` allows a second pick while the first picker or a question stands. Two panel opens can then run together. The first to end frees the place, the start's Recover is enabled while the panel still opens, and the crossing of W13 is back. It needs a window that takes input under a picker, which the form leaves open.
*Change:* the run holds the place, by a key of its own. Step 1 drops an open while any run holds it. Only that run, or its Cancel, frees it; a dropped call frees nothing. One test.

**F4. Evidence, turn 1.** E1 presses Open with the picker's hook set, but `handlePick` calls `pickFile()` directly. The one-shot slots serve only the project folder and the re-link, and their hooks run the handler themselves. A real press on Open brings the native dialog, and the suite stops there.
*Change:* either a one-shot file slot for Open, with `AdmissionPanel.tsx` and `e2e-test-surface.ts` added to turn 1's list; or E1 presses a named neutral point at the button's height, opens through `openPath`, and says so.

**F5. Evidence, turn 2.** Nothing proves that an answer counts only for the values that stood. A flag set once per call passes Q1 to Q13, because Q8 has no earlier answer about changes.
*Change:* a second case in Q8: changes answered, the export's question stands, another edit, go on, and changes are asked about again. Mutation: the answer remembered without its values.

**F6. Evidence, turn 2.** Half of 2.5 has no test: while the start's list opens, the panel's buttons, forms and copy question are disabled and the command bar answers busy; and the list's own Cancel frees the place. Also, Q12's last clause and its second mutation concern state that lives in App, so they cannot go red in `AdmissionPanel.test.ts`.
*Change:* make the place a small function in a named file with its own test, or move that half to `App.openOverChanges.test.tsx`. Add the reverse of C9 and C10 to Q11.

**NOTES (none blocks)**

- **N1, correctness, turn 1.** Forget the last press on a keydown or a press outside the panel. Otherwise an open by the command bar takes the side of an old press, not the bottom.
- **N2, correctness, turn 1.** The block goes when the pointer leaves the *button*: a second click a pixel outside it can meet the list. Say "leaves the block", and listen on the block, since a disabled button may give no pointer-leave event.
- **N3, evidence, turn 1.** `selection.mjs` takes `.open-during-export-ask` to mean that a question stands. The answered block must lose that class, or a wait is met by an old one.
- **N4, documentation, turn 1.** Section 9 wants a walkthrough row for each turn; `MANUAL-WALKTHROUGH.md` is missing from turn 1's list.
- **N5, documentation, turn 1.** The comment above `.open-during-export-ask` in `styles.css` becomes untrue while that file may not change. Say so in `look.css`, or allow the comment line.
- **N6, documentation, turn 1.** The late-cancel statement keeps its place below the lists and can still be out of sight. Say so.
- **N7, documentation, turn 1.** The recorded mutation of RB12c names the `region.layers` slot; its comment moves with the render.
- **N8, evidence, turn 2.** The open fact on existing unit tests can be settled by reading. Four open over an edit: RA1 and RA2 in `App.workspace.test.tsx`, PB-R5 in `App.colour.test.tsx`, A1 in `App.recording.test.tsx`. Each awaits the `openPath` hook, so it would hang at the question. Name the three files in turn 2's list now, with lines; the assertions stay. I did not read every unit test, so the first run still decides.

**NOTES ON WORDS (placeholders for the advisor)**

**W1, S8.** The style values that stay are lost only when the project is opened again.
```
OLD: If you go on, they are lost, and only after a crash can the app offer them again (item 76).
NEW: If you go on and then open this project again, they are lost, and only after a crash can the app offer them again (item 76).
```
**W2, S10,** for F2; add after its second sentence:
```
NEW: A style value that stayed on the map from an earlier file counts as belonging to the file opened next, so a project or a recovered session that sets it replaces it without a question. The question does not look at the selection or at where the map stands.
```
**W3, S10, last sentence:**
```
OLD: After Recover the app asks until a project is saved, also when nothing would be lost.
NEW: After Recover the app asks until a project is saved or other data opens, also when nothing would be lost. It also asks when only a style value that would stay was changed, and again at each further try of the same open.
```

**NOT ESTABLISHED**
- Anything by a run.
- Whether the window takes input while a native picker stands (F3 rests on it).
- Pointer-leave on a disabled button in WebView2 (N2).
- How long after a Cancel an open can still be admitted (L9).
- Whether another form binds a test name that changes: not searched through all forms.
- The human's message of 2026-12-17, docs/01, 02 and 09, the ADRs and the preregistration template: not read; only the form's account of them.
- What the form says of pull requests 469, 477, 493 and 528.

**FILES READ** (in the read checkout, whole or in the parts that matter)
- `frontends/shell/src`: `App.tsx`; `admission/AdmissionPanel.tsx`, `admitDataset.ts`; `project/RecoveryOffer.tsx`, `saveProject.ts`; `workspace/workspaceState.ts`, `viewTransitions.ts`; `style/document.ts`; `layout/StudioLayout.tsx`; `feature/OpenDuringExportAsk.tsx`; `skp/dialog.ts`; `console/surfaceRegistry.ts`; `e2e-test-surface.ts`; `look.css`, `styles.css`; `App.selection`, `App.workspace`, `App.colour`, `App.recording`, `App.recover` and `App.lateResult` tests, in part.
- `frontends/shell/src-tauri/src/commands.rs` (the pickers); the suites in `frontends/shell/e2e`, by their steps.
- `KNOWN-LIMITATIONS.md` (items 4, 76, 77, 88, 89, 113); `governance/AUTONOMY.md` sections 31, 32 and 40.
- Inputs: ADV-2026-12-30-24, 30 and 35; run (iii); the hint line's second read; the three earlier reports on Recover.

I made one helper script in the run folder and changed nothing in the checkout. The floor check was the first and the last command; both exited 0.

REPORT PATH: state/consults/gates/2026-12-30-an-open-over-changes-in-no-project-asks-first-form-gate-reviewer.md

No call was refused.
