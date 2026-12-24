NARRATOR AND THE NOTICE, READ: claims of being heard 0 outright, 4 implied; the element is in the page before its text no; causes possible 4, best supported: the dialog's return talks over an element made with text; other announcements alike 30 of 31; T6 (c)'s cause reaches the user: not at the map, status bar, Problems or Console; only in the session log and, by reading, the Table tab; a limitation sentence Z3 yes; T6(c) yes

REPORT PATH: state/consults/2026-12-24-narrator-did-not-read-the-status-bar-notice-and-what-t6c-shows-a-reading-architect.md

Reviewed: release/v0.2 @ 2e3cb4a0 and main @ b74c972024811d3a067c217944cf2de37c9f5279. A reading, not a gate. READ = in the checkout; HYPOTHESIS = no source there.

**1. What is claimed**

| Where | Words | Page or heard; test |
|---|---|---|
| Bar's form, OPEN-1 | "So the `role="status"` announcements carry the full notice whatever the cut." | Implies speech. The option fell away with OPEN-1 (d). No test |
| Bar's form, section 6 | "no duplicate announcement: SB6" | Implies speech; SB6 fell away |
| Milestone 1 form, amendment on `e2e/layout.mjs` | "so the text is not announced twice" | Implies speech; no test of speech |
| Scale form; comment in `layout/regionParts.tsx` | "a live region would announce each change" | Implies speech; its test asserts `role="img"` |
| Bar's form, option (b) | what a reader reads at a landmark "is not claimed" | Disclaims |
| Save form (A-SECOND-SAVE) | may not claim "that a screen reader announces the line" | Disclaims |
| Click form (A-CLICK-IN-NAVIGATE), H3 | "Not settled here: walkthrough only." | Disclaims |
| Walkthrough, Z3 | "**Record** whether the whole notice is read." | Asks, claims nothing |
| KNOWN-LIMITATIONS item 40 | the Feature tab and status bar "then say how many selected features were dropped and why" | The page |

KNOWN-LIMITATIONS has no word on screen readers, and a search of `docs/` found none. The tests behind the notice are RB4 (`App.selection.test.tsx`: both places hold the same text), `FeatureTab.test.tsx` (the tab's notice has `role="status"`) and E-GEN and E-STATUS-HEIGHT (`e2e/selection.mjs`: text, height). All read the page. None asserts that the element stood before its text.

**2. What the code does (READ, the v0.2 code; main is the same in shape)**
1. `handlePick` awaits `pickFile`, which calls `binding_pick_file`.
2. `runAdmitPath` awaits `confirmOpen`, then sets `opening`. The Open button becomes `disabled` and reads "Opening…"; Cancel appears. A `role="status"` line comes only after `OPEN_LIVENESS_DELAY_MS`.
3. `admit` resolves. State becomes `admitted`, then `handleAdmitted` runs `admitAndResetStaleUiState`: residency status cleared, then `resource.admitted`. The reducer's `endViewGeneration(view, "reopened")` empties the selection and sets the notice.
4. React 18 with `createRoot` puts these in one commit (HYPOTHESIS: automatic batching). The canvas is replaced, the button enabled, and the notice inserted.
5. Later the first look inserts `.residency-status`, a second new status element in the same bar.

- **Element:** App's `status.selectionEnded` slot makes a new `div.selection-ended` with `role="status"`, already holding its text. It was not in the page before.
- **Parent:** `footer.status-bar` in `StudioLayout` is always mounted and not replaced at an open.
- **Hidden:** nothing in the code hides it; no `aria-hidden`, `hidden` or `display: none` applies.
- **Second region:** `.feature-notice` in the Feature tab has the same words and role, but sits under `hidden` unless that tab is chosen. The default tab is Layer.
- **How long:** no timer. It ends at the next selection transition, a Clear, or another open with nothing selected.

**3. Where the focus stood**
- READ: the row does not say how the file was opened. The ways are the Open button and the command bar's `/open`; I found no dropped-file handler. The picker is the system's, and `binding_pick_file` sets no parent window.
- READ: the app moves no focus after an open. The window title and the document title are both "Spatial IDE" and do not change. The words "web content" are nowhere in the shell's source.
- HYPOTHESIS: when the picker closes, Windows activates the window and Narrator says its name, then the name WebView2 gives its content. Then the focused button is disabled, so the focus can fall to the document, which would also be read by name.
- What the human heard fits this well. It does not show that nothing was said later.

**4. Which explains it best**

| Cause | For | Against | What separates it |
|---|---|---|---|
| A. Speech at the dialog's return covers or drops a polite notice | The words heard are the window's and the content's; on a small file the notice comes soon after | A polite message should wait its turn | The same kind of element, with no dialog |
| B. The element is made with its text | READ that it is; HYPOTHESIS that readers often miss this | Some readers do read it | An element already in the page against one made with its text |
| C. The disabled button drops the focus to the document | READ: `disabled` during the open, nothing restores it | Unproven in WebView2 | Cancel the picker (nothing is disabled) and compare |
| D. Narrator or its settings read no status region of this app | No status region here has a record of being heard | None | Any other status line being read |

Not supported: hidden from the tree, or the footer replaced (section 2). A, B and C give the same thing to hear: the names, then silence. A with B is best supported, but Z3 alone cannot part them. I do not settle on one.

**5. The other announcements (main)**

32 places carry one of the two roles. "With" = the element comes with its text at first showing. "Dialog" = it can come just after a system dialog closes.

| Element | Announces | Text | Dialog |
|---|---|---|---|
| App `.selection-ended`; `FeatureTab` notice | selection ended (the tab: also refused) | with | yes |
| App `.residency-status` | complete, partial, failed load | with; then can change in place | soon after |
| App `.attributes-not-held`, `.scan-incomplete` | attributes; cancelled scan | with | no |
| `WatcherStatusItem` | source watch | with; same text at a reopen | first open |
| `AdmissionPanel` liveness | Opening… | with | yes |
| `RefusalBlock` (alert) | refused open and other refusals | with | yes |
| `ConditionView` (alert) | top report of the strip | with | reopen, save |
| `LateCancelStatement` | export finished after all | with | possible |
| `PublishPanel`, 7 places (4 alerts) | preparing, cancelled, four notices, summary | with; phase changes in place | yes (Save) |
| `RecoveryOffer` | recovery | with | no |
| `CommandBar` (2), `ClauseCards`, `FilterPanel` | notes, results, scan | with | no |
| `CrsAssertionForm` (alert), `ConsolePanel` (alert) | bad definition; defect row | with | no |
| `TableTab` (3) | held, loading, result | with; count changes in place | no |
| `StylePanel` colour line | Colour by result | **before** | no |
| `ErrorBanner`; `OriginMismatchState` (3), all alerts | app faults | with | no |

- 30 of the other 31 share the weakness; only the colour line does not.
- What matters most to a person who cannot see the bar:
  1. A failed load: only a polite status, soon after the dialog. Weakest where it matters most.
  2. A refused open: an alert (HYPOTHESIS: sturdier when inserted with its text), but at the dialog's return.
  3. An incomplete view: a polite status, usually with no dialog.
- `.residency-status` is cleared when a pan plans tiles to fetch and comes back with a count (`emitResidencyStatus`, `nextResidencyStatus`). If made reliable as it is, it would speak at many pans. The project's rule forbids that.

**6. T6 (c) (READ)**
1. The point row is refused in `engine/src/wkb.rs` as `EngineError::Wkb`.
2. `EngineSource::next_into` calls `terminal_detail_of`, giving `engine.wkb: …`. The data plane sends `ProducerFailed` with that detail.
3. The untiled sink's `onTerminal` in `candidateArmSession.ts` writes kind and detail to the session log (`candidate-untiled-terminal`), then emits `candidate-first-look-failed` with `frame: false` and no cause.
4. `residencyStatusText` gives the sentence the human recorded.

- **Seen on v0.2:** that sentence and the source-watch line. The walkthrough's "Record the code shown" expects what this path never shows.
- **The cause:** not at the map, the bar or the attention strip. The Console names only the logging command. The session log has code and message.
- **One route on screen:** the Table tab, scope Filtered, reads the same rows and shows a failure in `RefusalBlock`, with code and message. Read, not run. Nothing points the user there.
- **Main today:** the same path. The words are now "The map couldn’t load data from this file. Reopen the file to try again." Problems does not list status-bar items (item 77), and Jobs lists only running work.
- **Plainly:** where the user looks, the cause reaches them nowhere, and the remedy offered does not make the row readable. This is a lead of its own.

**7. KNOWN-LIMITATIONS on main: yes to both**

Z3, a new item (number and place are the advisor's):

```
**Whether a screen reader reads the app's messages aloud is not established, and one message was not read.**
    The app marks many of its messages in the way screen readers use to find news on a page. That mark does not show that a message is spoken. In the one run with Windows Narrator recorded so far, on an earlier build, the same file was opened again over a selection, and Narrator did not read the status bar's line that the selection had ended. The cause is not known. Do not rely on hearing that a file failed to load, that an open was refused, or that a view is incomplete.
```

Clauses: the marks, section 5; the run, the human's Z3 answer; "recorded so far" rests on my search of the walkthrough and forms, so the custodian should confirm it.

T6 (c), appended to item 31, whose "refusal naming the type met" reads as if the user sees it:

```
    When such a row stops the first load of a file before any row has arrived, the map stays empty and the status bar says *"The map couldn’t load data from this file. Reopen the file to try again."* It names neither the code nor the row's type, and Problems does not list it. Opening the unchanged file again does not make the row readable. The code and the message are written to the session log. The Table tab, with its scope on Filtered, shows them when its own reading meets such a row.
```

Clauses: section 6. The Table sentence is read, not run; drop it if a run is wanted first.

**8. What a repair could be**
1. **A standing region for this notice.**
   - Changes: an always-mounted `role="status"` wrapper last in the footer; the present `.selection-ended` goes inside it without a role.
   - Size: about 10 product lines and 30 of tests. The null checks in RB4, SB2 and `selection.mjs` can stay.
   - Proof: a test shows the same node before and after. Only the ear shows speech.
2. **Keep the focus through an open.**
   - Changes: the Open button stays focusable while busy (`aria-disabled` and a guard), or gets the focus back.
   - Size: about 10 to 15 lines.
   - Proof: the real window can prove where the focus is. Whether that ends the "web content" speech is for the ear.
3. **One announcer for the shell.**
   - Changes: one standing status region and one alert region, fed once per event; roles leave the visible elements.
   - Size: about 100 to 150 lines, many tests.
   - Proof: a test shows one text per event. Order, timing and speech are for the ear.

I would take 1, with 2 if step 1 of section 9 points to it, and only after that sitting. Extend 1 to a failed load as its own message, never to the whole residency item, because of pans.

None touches a design document or ADR-001's amendment (React and TypeScript for the shell). None changes the human's words. In 1, the Feature tab's copy must lose its role while both stand, or the notice is said twice; `FeatureTab.test.tsx` asserts that role. The click form already plans a standing region in the same footer, so the two must not run side by side.

**9. What would settle it**

For the human, one sitting, Narrator on, a file open:
1. Press Open GeoParquet…, then cancel the picker. Write what is said.
2. Press Ctrl+K, type `/abc`, press Enter. Is the line under the bar read? (Made with its text, no dialog.)
3. In Style, choose a column under Colour by and press Apply. Is the result line read? (Already in the page.)
4. Select two features, open the same file again, touch nothing until Narrator is silent. Write all of it, in order.
5. Press Tab once. Write what is named.

- 3 read, 2 not: B.
- 2 read, 4 not: A or C. If "web content" comes at 4 but not at 1, C.
- 2 and 3 both silent: D.

An automated check in the real window: E-LANDMARKS already reads the accessibility tree (`Accessibility.getFullAXTree`). It can settle that the notice is exposed as a status with its whole text, whether it is the same node before and after, and where the focus is after an open. It cannot settle that an event reached Narrator, or that anything was spoken. The suites open by the `openPath` hook, so no picker closes; A and C are not reproduced there as the human met them.

**To the advisor**
1. **Z3's cause is not settled.** Recommend the five steps go on a later sitting's list, and no repair before them.
2. **The two limitation texts.** Recommend both for main; rule the bytes.
3. **T6 (c) as its own lead, S3:** the first look's failure hides its code, and "Reopen the file" cannot help with a row refusal. Recommend opening it. New words are the human's or yours.
4. **`.residency-status` and the pan rule.** Recommend recording that this role must not be made more reliable as it stands.
5. **A tree check** (exposed, whole text, focus after an open). Recommend it only as part of a repair's piece.

**Files read**
- Main checkout: the ruling and the answers; the walkthrough's Parts T (from its tail note) and Z; the bar's form (sections 9 and 11, Amendments 1 and 2 in part); the click and save forms in part; the other forms by search.
- v0.2 tree: `App.tsx`, `AdmissionPanel.tsx`, `StudioLayout.tsx`, `regionParts.tsx`, `FeatureTab.tsx`, `TableTab.tsx`, `workspaceState.ts`, `viewTransitions.ts`, `residencyStatus.ts`, `candidateArmSession.ts`, `formatTerminalRefusal.ts`, `commands.rs`, `kernel/src/lib.rs` and `engine/src/wkb.rs`, each in part.
- Main tree: the counterparts of most of these; `jobs.ts`, `StylePanel.tsx`, `state.rs`, `e2e/layout.mjs`, KNOWN-LIMITATIONS items 31, 40, 56 and 106 to 108, and the lead's node in `PLAN.yaml`; the rest by search.

**Not read:** the session logs; the filed form gates; the dialog plugin's and WebView2's sources; `docs/` beyond searches; the rest of the long files above. Nothing was run.

**Departures:** three single prints passed about 200 lines (v0.2 `App.tsx` once at 340, a 200-line part of the bar's form with long lines, and a search result). Otherwise none.

No call was refused.

---

*Filed whole by the custodian as it arrived, (15075 bytes, sha256 35f190469d67868fcafdb7a703ca549a992994d99041b9e2b7e4f9e45e8d6f0a). A reading; nothing was run, and what a person hears is the human's to say.*
