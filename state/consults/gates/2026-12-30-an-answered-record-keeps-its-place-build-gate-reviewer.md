VERDICT: FAIL — the recovery list at a107b9948, reviewer: lines 258 of 260, files 3 of 3; built as ordered yes; ways a second click still reaches a record 1 more; tests hold their claims 7 of 7; mutations red as named 7 of 7; A1 and A2 prove their claims yes; stops met none; blocking findings 1; posture (a) nothing (b) nothing (c) nothing

cut/an-answered-record-keeps-its-place @ a107b9948c73d9f882c6585071b72684f017d7f1

**The one blocking finding is the words of one source comment (F1).** The code's Correctness and Evidence are closed. By the wording rule (AUTONOMY section 31) the worker applies the words given in F1, and no re-gate follows.

## Checks

**1. Bounds.**
- recover.mjs 120+6, RecoveryOffer.test.tsx 85+3, RecoveryOffer.tsx 31+13: 258 lines, three files. No style file, App.tsx, kernel or protocol.
- The suite's default watchdog went from 1,200,000 to 2,400,000 ms, because A1 and A2 add up to six launches.
- It hides no hang. Each step keeps its own limit in `runStep` (400 s, or 900 s for A1 and A2) and fails by name. The watchdog is the outer net.
- The step limits now add up to 3,000 s, above the watchdog; at the base they equalled it. In the worst case the suite ends with exit 2 before its last step's own limit.

**2. Product lines against section 2.**
- Point 1: `answer` marks the entry; `li` draws the words, then the sentence, and no button. There.
- Point 2: `heightOf` at the press, `minHeight` on the `li`. There.
- Point 3: `answer` empties the entries once all are answered; the early `return null` and `listed.more` are unchanged. There.
- Point 4: `answer` is called only for `refusal === null`, `applied` or `admitted`. There.
- Nothing ordered is missing, and nothing unordered is there.
- Both sentences stand once each, whole and without a slot, equal byte for byte to ADV-2026-12-28-19 A item 2 (compared by a fixed-text search in both files).

**3. The paths of an answer.** Unless noted, the other lines stand and are switched on.

| Path | What is left |
|---|---|
| Discard answered, others left | the line stays, no buttons, "discarded" |
| Discard refused | both buttons on; refusal below the list |
| Discard thrown or never answered | `busy` stays set; all buttons of this list off; nothing said; as today |
| Recover (start) answered | the line stays, "recovered" |
| Recover refused, or cancelled | buttons on; refusal, or "Open cancelled" below |
| Recover (start) thrown or never answered | state stays `opening`; buttons off; Cancel and the liveness line stand; as today |
| Export running, question not kept (`confirmOpen` false) | nothing changes |
| Recover of a project's record | `answer` runs after `onRecovered`; a list of one goes at once |
| Entry that can only be discarded | as Discard; its own words stay |
| Second list for the open project | its own state; a press in one list does not switch the other's Discard off |
| `more` true, last button answered | heading and footer stay, no entry line |

**4. The place.**
- `parentElement` of both buttons is the `li` in every case.
- `li` has no padding, no border and the default content box, and the gap between entries is a margin outside it. So the box height read is exactly what `minHeight` sets. Runs: 121 px and 172 px before and after, later buttons at identical coordinates.
- `setBusy(false)` and `answer` run in one step. For Recover, `runAdmitPath`'s state and `answer` follow in microtasks before any drawing. I find no moment in which a later button stands higher.
- **Width changed while an answered line stands:** the line keeps its old least height, so there may be a gap or a lower line. No answer is involved.
- **Width or zoom changed between the press and the answer** (a slow Recover, or the export question standing): the height is stale. After narrowing, the answered line can be shorter than it was with buttons, and later buttons then rise. The user has moved the pointer by then, so this is not a second click (F4).
- Rounding under page zoom could cost a fraction of a pixel. Not measured.

**5. Who can still be hit.**
- **Before the answer:** Discard switches every button of its list off at the end of the click event. Recover on the start's list does so one microtask and one drawing later. While the export question stands, Recover's buttons stay on; a second press there asks the question again for the same record. All as at the base.
- **Section 10's entries** are each true by the code. By arithmetic from the measured boxes, Save project arriving (37 px) does not bring an earlier entry's Discard onto a pressed Recover: they are 100 px apart at 260 px and 136 px at 200 px.
- **One way is not named.** The start's list stays switched on while the Open panel above it runs an open (`openInFlight={false}` in App.tsx). If that open ends between the two clicks, Cancel and the liveness line leave and the list moves up; or a refusal, Save project or the declare offer comes in and it moves down. An upward move is about 55 px at most by the style sheet. That does not reach the next button at the measured layouts. A downward move by a refusal can bring an earlier entry's button to the point. It needs an unrelated open to end inside a double click. Read, not run (F3).
- The two lists one below the other (end of section 3) stay as ruled. With `more` true the first list shrinks instead of leaving; the second still moves up.

**6. State held before.** Unchanged:
- **calls:** `discardRecoverable`, `recoverSession`, `describeOpened`, `listRecoverable`, each once and in the same order;
- **log:** the lines of `admitRecovered`, `discardEntry` and the list effect;
- **when Recover is off:** `!idle || (projectDataset !== null && openInFlight)`;
- **what is applied:** `onRecovered` with the same arguments, before the entry is marked.

**7. The reader who does not see the screen.** Order: the entry's words, then the sentence. No live region announces it; the base announced nothing either. Focus is lost at the press already, when the button is switched off, at BASE and HEAD alike; the list does not place it anywhere in either. Read in the code, not run. Focus: the same. Reading: better, since the outcome can now be found.

**8. The tests.**
- HEAD, one run: 16 of 16 passed.
- BASE's RecoveryOffer.tsx: 4 failed, 12 passed; U4 and the two old tests green.
  - U1 and U2: `both entries stand, the first with no button: expected [ 2 ] to deeply equal [ +0, 2 ]`
  - U3: `while one entry has a button, the answered line stands: expected [ 1 ] to deeply equal [ +0, 1 ]`
  - U5: `after a Discard: expected '' to be '84px'`
- Each test drives the real component over a mocked client. The two old tests lost only the count that section 3 allows.

**9. Mutations,** each made by me on RecoveryOffer.tsx and taken back.

| Name | Changed line | Red |
|---|---|---|
| U1 | Discard's `answer(...)` became a filter that removes the entry | U1, U3, U5 |
| U2 | the same on the start's Recover | U2, U3, U5 |
| U3 | `entries.every(... answered ...)` became `entries.length === 0` | U3 |
| U4 | Discard: `answer` before the test of `refusal` | U4 (refused Discard) |
| U4 | Recover: the `admitted` condition removed | U4 (cancelled Recover) |
| U5 | the `style` became a `ref` that reads the height after the buttons are gone | U5, `expected '10px' to be '84px'` |
| Project branch | `answer(...)` became `void height;` | **none**; 34 of 34 green with App.recover.test.tsx |
| My own | Discard's `disabled={!idle}` became `disabled={false}` | **none**; 34 of 34 green |

A1 and A2 with the change taken out are the worker's runs, read by me. With them the seven rows of section 5 are red as named.

**10. A1 and A2.**
- Each presses the first entry's button at coordinates read before, waits until one such button is left and switched on, presses the same point, waits 3,000 ms, then counts.
- suite2-head.log: A1 one discard row, no recover row, one folder left; A2 one recover row, no discard row. Later buttons at the same coordinates.
- suite2-out.log: A1 and A2 both `saw ["ok","ok"]`.
- **The first red:** the cause given is the true one. `ConsoleGroupRow` draws a group's rows only once `groupExpanded` is set, and React draws that after the page call that clicked. The old helper clicked and read in one call.
- **Can it still read too early?** In principle, if the panel's entries were not drawn before the second read. The pressed command would then read as too few rows, which is red. The other command is read after three further reads, so a false green there is not realistic.
- **What they show:** D1 at 260 px, D2 at 200 px with Save project there, and D3 for those two layouts. Not Discard at 200 px, so Amendment 1's case is held by the code and not pressed. D4 is shown by U3 and the old steps.
- **If the second click missed the page,** both would stay green. The run with the change out is the proof that the same point is hit, so the two runs must be cited together.

**11. Section 3's table and section 10.** All five rows true at HEAD. The five points of section 10 are true as far as code shows; its figures were measured without this piece, as it says. Its list lacks the case of check 5.

**12. What became untrue.** I searched the checkout for the component's name, its class names, the suite's name and phrases for an entry leaving, without state/ and the forms.
- **Named in the form, and stale:** the comment under limitation item 76 (it says recover "drops an entry only for an admitted outcome"); row AI8 lacks the two strings; the suite's README section. That README also says the suite "launches its own app three times", which must be changed, not only added to.
- **Not named:** the comment under limitation item 43, last clause: "RecoveryOffer.tsx takes an entry out of its list only when a Recover or a Discard has answered it (drop)". `drop` no longer exists, and an answered entry stays while another has a button (F2).
- Rows AI1 to AI7, item 76's visible text, App.tsx's comments and the plan's nodes hold.

**13. Stops.** None met. The first A1 without the change was red, though not as named, and the second series settled it.

**14. The human's three rules.**
- **An operation names its records beside its button:** each button still stands under the words of its one record.
- **Scrolling changes no closed control:** nothing here listens to scrolling.
- **Opening a tool never moves the map:** the list opens no tool; Recover moves the map only by opening its data, as before.

**15. Posture.**
Posture (a): changes nothing; no new grant, socket, file or telemetry, and Discard's approval is as it was.
Posture (b): changes nothing; no token, origin or ticket is touched.
Posture (c): changes nothing; the page calls the same commands with the same arguments.

**CI.** ci-head.txt, read 2026-12-30T17:19:21Z: the runs exist at a107b9948 and every row ended with success.

## Findings

**F1, Correctness, words only, blocks.** The head comment of RecoveryOffer.tsx, bullet "An answered entry keeps its place", ends its first sentence with "so that no button of another entry comes under the pointer". That is a guarantee about an irreversible control, and the code does not give it. Section 2 point 2, the end of section 3 and section 10 of the form name ordinary cases where a button still can: a declare offer that leaves above the list, the scroll bar, two lists one below the other. It is not the human's wording.
- **Old:** `so that no button of another entry comes under the pointer.`
- **New:** `so that, at the same panel width, the answer itself moves no entry below it up. What comes or goes above the list or below it, and the panel's scroll bar, still can bring another button under the pointer.`
- **Clauses checked:** "at the same panel width": `heightOf` is read once, at the press. "the answer itself moves no entry below it up": `minHeight` on the `li`, and the runs' coordinates. "above the list": `identityDeclarationOffer`, Save project, the Open panel. "below it": the third point of section 10. "scroll bar": `.region-layers` has `overflow: auto`.
- The sentence after it, "Once no entry with a button is left, the answered entries leave.", stays and is true. Two lines remain under the ceiling.

**F2, Documentation, does not block; needs the advisor's word on when.** The comment under limitation item 43 joins the form's later light batch. Described change: name `answer` in RecoveryOffer.tsx for `drop`, and say that an answered entry leaves once no entry with a button is left. KNOWN-LIMITATIONS.md is outside this piece's three files.

**F3, Documentation, does not block.** An amendment line for section 10: an open that runs in the panel above can end between the two clicks and move the list; read, not run.

**F4, Documentation, does not block.** D3 says it fails in "any other case". A panel narrowed between the press and the answer is one (check 4). One line in the same amendment.

**F5, Evidence, does not block.** No test sees the project branch's `answer` call, nor that Discard is switched off while an answer is awaited. App.recover.test.tsx is unchanged, so the first gap very likely stood at the base; I did not mutate the base. The second line's condition is the base's own. A later piece should add two assertions: after a project's Recover its offer is gone; while a Discard is unanswered every button is disabled.

**F6, Documentation, does not block.** The two old tests' names say "drops the entry" and "leaves the list"; both now count buttons. The form orders the first name kept.

**The two sentences, what is unclear in them:** "discarded" does not say that it is for good. "recovered" stays true-sounding after a second Recover has put another file on the map (the node on a second Recover holds that).

## To the advisor, in one place
1. F1's words, for the worker to apply with no re-gate.
2. F2: item 43's comment joins the light batch, and the README's "three times" is corrected there.
3. F3 and F4: one amendment with two lines.
4. F5: a place for the two assertions.

## Files read
- **Checkout:** RecoveryOffer.tsx and its test, recover.mjs, look.css, styles.css, App.tsx, App.recover.test.tsx, AdmissionPanel.tsx, StudioLayout.tsx, layoutConstants.ts, ConsolePanel.tsx, consoleViewModel.ts (all in part but the first), kernel/src/recovery.rs (by search), e2e/README.md, MANUAL-WALKTHROUGH.md, KNOWN-LIMITATIONS.md, PLAN.yaml, docs/09, ADR-006 (in part), ADR-019 and ADR-020 (status lines only).
- **MAIN:** the form with Amendment 1; the four rulings.
- **Worker's:** both reports, the suite logs, ci-head.txt.
- **Mine,** in D:/wt-data/dsc-build-1230/gate/r: unit-head.log, unit-base.log, eight mut-*.log, after.sh, a copy of the head's component.

**Final status of D:/wt/cutarea-build-1227:** HEAD a107b9948, porcelain empty, no diff to HEAD, read 2026-12-30T17:21:58Z. Nothing of mine runs.

REPORT PATH: state/consults/gates/2026-12-30-an-answered-record-keeps-its-place-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
