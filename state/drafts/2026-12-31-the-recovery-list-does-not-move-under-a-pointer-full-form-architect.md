DRAFT: the recovery list does not move under a pointer — design a scrolling place of its own for the lists, everything that comes and goes stands in the place above; files 11, ceiling 539 lines; movers named 20, stopped 13, left 7; tests 6; cases of the run 10; strings as placeholders 3; ADR change none; posture (a) nothing (b) nothing (c) nothing; questions for the advisor 1

# The recovery list does not move under a pointer: full preregistration

**Authority:** ADV-2026-12-31-11 items 1 to 4. **Drafted by:** the architect, read at cdaef9060 (turn 1 of the question at an open). **Built:** after turn 2 of that piece has merged; what turn 2 does is taken from its form, not from code. **Committed before any code; append-only from then.**

## 0. What is ordered, measured and only read

| Node | Grade | Here |
|---|---|---|
| `a-press-on-the-instant-an-open-ends-can-meet-a-discard-in-the-recovery-list` | S2 for good | closed by this piece |
| `a-click-above-the-recovery-list-or-in-its-other-list-brings-a-button-under-the-pointer` | S3 | its cases are taken where the same cause carries them, the A cases among them; it keeps its own entry |

**Measured** (the tester's timed-press report at 088745ee7, 1366x768, debug app, Layers at 260 and 200 px):

- 360 presses, none aimed at a Discard. 272 removed a record: 193 the aimed entry's own, 79 another one. 32 clicked another entry's Recover.
- The latest press that removed one began 501 ms after the change.
- While an open ran, all four list buttons were enabled. While a Recover ran, only Cancel was.

**Known from reading only:** every place, height and order in section 2. The design has not been drawn in the app. Heights marked "by arithmetic" are settled by the run of section 6.

## 1. The cause and the movers

**Cause:** the lines of an open, the lines of a Recover and the lists stand in one flow in one scroller (`aside.region-layers`), so each line that comes or goes, each clamp of the scroll position and the scroll bar's width change where a list button stands.

`AP` = `AdmissionPanel.tsx`, `RO` = `RecoveryOffer.tsx`. "Not measured" means no figure exists.

**Stopped (13)**

| # | Mover, from | Event | Measured effect on main |
|---|---|---|---|
| 1 | Cancel, AP | an open begins or ends | D2: the same entry's Discard over Recover a and b, centre covered, both widths |
| 2 | liveness line, AP | 200 ms into an open; its end | D3 at 200 px, Save shown before: the same, a and b |
| 3 | idle note, AP | an open is cancelled; the next begins | not measured |
| 4 | identity offer, AP | an open ends; the user opens it | D1: Discard a over Recover b, 161.23x6 px at 260, 145x27 at 200 |
| 5 | the reopen's question and its not-found block, AP | a reopen; its answer | "Do not open" at 260 px: the second entry's Recover under the pointer, a Discard 3.5 px away |
| 6 | refusal, re-link, CRS and identity forms, row choice, AP | an open is refused; the next begins | not measured |
| 7 | Save project, App | the first admission | only together with 1 and 2 (D3 without Save: only the aimed button itself) |
| 8 | the list's own Cancel, liveness line, note and refusal, RO | a Recover or a Discard begins, ends or is refused | A1: Recover b over Cancel at 260 px, Discard b at 200 px |
| 9 | the project's own list, App | its reply after a reopen; an open that takes it away | D4 at 200 px: arrives at 104 ms, and the start's list moves 21 px |
| 10 | a wholly answered start list above the project's own list, RO | its last answer | not measured |
| 11 | the scroll bar's width | the content grows past the panel | D4 at 200 px: the list narrows from 200 to 185 px |
| 12 | clamping of the scroll position | the content shrinks while scrolled | not measured |
| 13 | late-cancel statements, App | an export's end; the next open | not measured; they stand below the lists and act through 11 and 12 |

**Left (7)**

| # | Mover | Why it may stay |
|---|---|---|
| 14 | the Layers row at the first admission | it stands at the panel's bottom and shortens the list's place; the list's top does not move. Its one control, Zoom to layer, removes nothing |
| 15 | turn 1's question | drawn outside the panel's flow; it moves nothing and stays after an answer by pointer |
| 16 | turn 2's question and its note S6 | the same place as 15 |
| 17 | turn 2's switching of Recover and Open off and on | no size changes |
| 18 | an answered entry | it keeps at least its height (`minHeight`) |
| 19 | the user changes the window's or the panel's size | the user's own act on another control |
| 20 | the lists' place appears (at a start, or with a project's own list when none stood) or leaves (last answer) | no list button stood there before, and none is left after. A press aimed at a control in the panel's lower half can meet the new list: D4 reads what stood there |

## 2. The design

**(a) Two places** (`App.tsx`, slot `region.layers`), in today's DOM order:

- `div.open-place`: `AdmissionPanel`, Save project, then an empty `div.recovery-run` whose element App holds in state;
- `div.recovery-place`: the start's list, the project's own list, the late-cancel statements.

`StudioLayout.tsx` is not touched. The Layers row stays the panel's last child.

**(b) The layout** (`look.css` only), in force only while `.recovery-place` holds a `.recovery-offer`, by `:has`, which the file already uses:

| Rule | What it stops |
|---|---|
| the panel becomes a grid without its own scrolling; rows: heading `auto`, open place `50%`, lists `minmax(0, 1fr)`, Layers row `auto` | 1 to 9. The share is a percentage and not `fr`: with `fr` the Layers row's arrival would move the list's top |
| `.open-place` scrolls by itself | a long refusal or form stays in its half |
| `.recovery-place` scrolls by itself and ends with blank room as high as the place (`::after`) | 9, 11, 12, 13. The content is always longer than the place, so the bar always shows and the width is constant. A clamp can happen only when no remaining entry is in view |

A closed panel must stay hidden (`[hidden]`). With no list shown, none of these rules applies. The list's top then depends on the panel's height alone: about y 407 in a window 768 px high, by arithmetic.

**(c) The Recover's own lines go to the upper place.** `RecoveryOffer` gets a required prop `runPlace: HTMLElement | null`. It draws its Cancel, liveness line, note and refusal there with `createPortal`, and draws none while it is `null`, which is only App's first commit. Below the list, Cancel would lie under the edge with two entries.

**(d) A wholly answered start list waits for the list below it.** The project's offer reports through `onShownChange` whether it has an entry with a button (`false` when it unmounts). While it has, the start's offer gets `keepAnswered`. The start's entries are emptied, before paint, once all are answered and `keepAnswered` is false. Once emptied they do not come back when a project's list arrives later.

**(e) No lock by a time, and no guard on a press.** The list is still in every case above, a long refusal and a form included, because those scroll inside the upper place. A guard such as "a press counts only after the pointer has moved" is refused: a hand still travels while the layout changes, and would pass it.

**Not chosen**

| Option | Why not |
|---|---|
| the list above the open's lines | with three entries, Open, Cancel and every refusal go below the window's edge, and at a start the list's late arrival pushes Open away |
| room of fixed height in the flow | no height holds a refusal or a form, and the scroll bar and the clamp stay |
| the open's lines below the lists | out of sight with three entries, the fault turn 1 cured for the question |
| the list out of the flow, over the panel | it covers the controls under it |
| buttons far from anything that can take their place | no room at 200 px, and another entry's button can still arrive |
| Cancel fixed or sticky over the list | when it goes, it uncovers an entry's button |

**Prices**

- Two scrollers while a list shows, and blank room under the two Open buttons at a start and after the lists' end.
- The list has less height. By arithmetic from D4's boxes, at 200 px in a 768 window the first entry's buttons are in sight and the second entry's are reached by scrolling; on main both were in sight.
- A long question, refusal or form in the upper place can need scrolling. Whether all three buttons of the reopen's question are in sight at 260 px is not established; at 200 px by estimate they are not. The run reads it.
- A refusal of Recover or Discard stands above the list, not under it.
- Turn 1's question at the first Recover may stand on another side than its form's table says, because the button stands lower. Its suite asserts no side.
- A late press on the Recover's Cancel can meet what then stands in the upper place (Save project, the identity line). None of it removes a record. A1 names it.

## 3. What must stay true

| Point | How |
|---|---|
| the answered entry's place | `minHeight` and `heightOf` unchanged |
| strings | every string on main stays, word for word |
| focus and keyboard | DOM order stays focus order. The Recover's Cancel now comes before the lists: from the pressed Recover it is reached with Shift+Tab. No code moves the focus |
| screen reader | order: opening, Save, the Recover's lines, the lists, the Layers row. The liveness line keeps `role="status"`. The Recover's lines leave the offer's `role="group"`, which has no name on main |
| least width, 200 px | nothing is given a width |
| three entries | the lists' place scrolls; a refusal is not pushed out by them |
| a start with no file open | the upper place holds the two Open buttons |
| a reopened project with two lists | the start's list stands first and does not move when the other comes or goes |
| Discard asks nothing | unchanged; a question before it waits for the human, and nothing here rests on one |

## 4. The two neighbours

**(a) While an open runs, may the list's buttons be pressed?** Yes, as after turn 2: the start's Recover is off, Discard is on. With a still list, the Discard a press meets is the one it was aimed at. No change.

**(b) A press whose down falls before the change and whose up falls after it.** On main 28 of 36 fired a click and none on a button. Now both fall on the same button, so an aimed press counts. If a Recover was off at the down and on at the up, whether WebView2 fires a click is not established; the trials at -40 ms show it. It can only be the aimed entry's own Recover.

## 5. Tests

**Without the app** (vitest loads no style sheet, so these hold structure, not places)

| # | File | Holds | Turned red by |
|---|---|---|---|
| T1 | `App.recover.test.tsx` | no list stands inside the element that holds `.admission-panel`; order: open place, lists, Layers row | the start's `RecoveryOffer` moved into `.open-place` |
| T2 | `RecoveryOffer.test.tsx` | Cancel, liveness line, note and refusal stand in `runPlace`, none in `.recovery-offer` | the portal replaced by drawing in place |
| T3 | `App.recover.test.tsx` | during a Recover at a start, its Cancel stands in `.open-place`, after Save when Save shows | App passes `null` |
| T4 | `RecoveryOffer.test.tsx` | with `keepAnswered` a wholly answered list stays; without it, it leaves and does not return when `keepAnswered` comes later | the entries hidden at render instead of emptied |
| T5 | `App.recover.test.tsx` | two lists: the start's last Discard leaves both; the project's answer then takes both away | `onShownChange` not passed |

The existing tests of `RecoveryOffer.test.tsx` get the new prop at their three renders. No assertion of theirs changes.

**T6, only in the app:** `e2e/recovery-list-still.mjs`, on its own scratch store, at 200 and 260 px. It reads the box of every list button before, during and after each case of section 6, part 1, and wants each equal within 1 px. It is run by an operator and is not in CI.

| Step | Cases | Turned red by |
|---|---|---|
| L1 | D1 to D4, A1 to A3, N2, N3 | the row `50%` made `auto` |
| L2 | N1 | the `::after` rule removed |
| L3 | the first admission with a list shown (D3 without Save, with a small file) | the row `50%` made `1fr` |

Turn 1's `open-over-changes.mjs` reads the scroll position of `.region-layers`; it now reads `.recovery-place`. What it asserts stays.

## 6. The evidence

The tester, with the driver of the first run, at the build head, 1366x768, both widths.

**Part 1, boxes:** D1 to D4 and A1 to A3 as before, and three new cases:

| Case | What |
|---|---|
| N1 | the lists' place is scrolled so that the start's last entry and the project's own list show; an open takes the own list away |
| N2 | two lists; a Recover of the start is begun and cancelled |
| N3 | two lists; the start's last entry is discarded |

Also read: in D4, for each control of the panel before the project's list arrives, what stands at its centre after, with no other list shown; the box of each button of the reopen's question; which entry buttons are in sight at each width.

**Part 2, presses:** the same 20 rows of 18 trials (0, 50, 100, 200 and 400 ms with three each, and three at -40 ms), 360 in all. The covered spots of the first run no longer exist: the two spots are the aimed control's centre and a point 3 px inside its lower edge, from the new boxes. In addition A2 without the identity line and A3, aimed at Discard, centre only, both widths: 72 trials, where the aimed entry's record going is right.

**A failure is any of:**

- a record removed that was not aimed at;
- a Recover clicked of an entry that was not aimed at;
- a list button that moved by 1 px or more;
- in A1, any record removed or recovered by the second press.

**100,000 features:** the cells "not measured" are not owed. They are durations of part 3, and with a list that stays still the length of an open decides nothing. No duration is claimed here (docs/08).

**The run does not show:** other window sizes, fractional display scaling, touch, the native pickers, opens begun by a press (they start by the dev hooks), macOS or Linux.

## 7. Strings and sentences

No string of the app changes. Three texts are placeholders, none of them the human's wording.

**P-1**, replaces bullets 12 and 13 of limitation 76:

"[PLACEHOLDER] While the recovery list shows, the upper half of the Layers panel and the list below it scroll separately. A long message, question or form can reach below the edge of the upper half, and a refusal of Recover or Discard shows there, not beside its entry: scroll that half to read it. Later entries can need scrolling in the list. In a window of 1366 x 768, with the Layers panel 260 px and 200 px wide, no button of the list moved when an open or a Recover began or ended. Other window sizes were not measured."

| Clause | Made true by |
|---|---|
| scroll separately; upper half | section 2 (b) |
| a refusal shows there | the portal in `RecoveryOffer` |
| later entries can need scrolling | `.recovery-place`; the run's reading |
| no button moved | parts 1 and 2; entered only from the run's result |

**P-2**, replaces in turn 2's new item N the sentence that begins "A press made just as an open or a Recover ends":

"[PLACEHOLDER] When the last entry of the recovery list is answered, the list leaves, and another control of the panel can come to stand under the pointer; none of them removes a session's changes."

Made true by: the last answer empties both lists (section 2 (d)), and the only control that calls `discardRecoverable` is a list's Discard. If the -40 trials show the click of section 4 (b), one sentence on it is added.

**P-3**, one new walkthrough row in the Part that turn 1 added, with its log line:

"[PLACEHOLDER] Start the app with two sessions kept from a crash. Read the Layers panel. Click Recover on the first entry, then answer the second. **Watch:** no button of the list moves. **Write:** did the empty room above the list disturb you, and did you find Cancel?"

**Sentences that become untrue**

| Where | What |
|---|---|
| `KNOWN-LIMITATIONS.md`, item 76 | bullet 12; bullet 13 (merged beside this checkout); in the source comment, the account of bullet 12 ("nothing holds what stands above the list") and that of bullet 13 |
| `KNOWN-LIMITATIONS.md`, item N of turn 2 | the sentence P-2 replaces; the source comment and clause check for L7 and L8 of turn 2's form |
| `RecoveryOffer.tsx`, header | that what comes or goes above or below the list, and the scroll bar, can bring another button under the pointer; that the answered entries leave once no entry of the list has a button |
| `look.css` | "The default h2 forces a scrollbar that narrows the recovery buttons."; the rule for a refusal inside the offer, with its comment, loses its use and goes; the edge rule for `.recovery-offer > button` moves to `.recovery-run` |
| walkthrough | none found in Part AI: its rows say what shows, not where Cancel or a refusal stands |
| `e2e/README.md` | none becomes untrue; the new suite gets its section |

Bullet 14 of item 76 is turn 1's to remove.

## 8. Scope and ceilings

Lines added plus removed, estimates.

| File | Lines | Shared with |
|---|---|---|
| `frontends/shell/src/App.tsx` | 24 | turns 1, 2; 469, 477 |
| `frontends/shell/src/project/RecoveryOffer.tsx` | 50 | turn 2 |
| `frontends/shell/src/look.css` | 45 | turn 1 |
| `frontends/shell/src/App.recover.test.tsx` | 90 | turn 2 |
| `frontends/shell/src/project/RecoveryOffer.test.tsx` | 60 | turn 2 |
| `frontends/shell/e2e/recovery-list-still.mjs` (new) | 230 | none |
| `frontends/shell/e2e/open-over-changes.mjs` | 6 | turns 1, 2 |
| `frontends/shell/package.json` | 2 | turn 1; 469, 477 |
| `frontends/shell/e2e/README.md` | 10 | turns 1, 2; 469, 477 |
| `KNOWN-LIMITATIONS.md` | 12 | turns 1, 2; 469, 477 |
| `frontends/shell/MANUAL-WALKTHROUGH.md` | 10 | turns 1, 2; 469, 477 |
| **11 files** | **539** | |

**Stop:** at 539 lines in all, or at a twelfth file, the work stops and says so. `styles.css` is changed by no line. Out of scope: `StudioLayout.tsx`, `PanelQuestion.tsx`, `placeQuestion.ts`, `AdmissionPanel.tsx`, the kernel, the wire, a question before Discard.

**Portability:** the design uses CSS grid, a percentage row and `:has`. macOS and Linux use other web views; the run of section 6 is owed there.

## 9. The rules and the posture

**The human's three rules of 2026-12-17**

| Rule | How it is kept |
|---|---|
| An operation says which records it will use, and how many when that is known, beside its button. | no operation and no label changes; each Recover and Discard keeps its entry's words directly above it |
| Scrolling never changes a control that is not open. | scrolling either place only moves its content; no handler listens to it |
| Opening a tool never moves the map. | everything stays inside the Layers panel, whose size does not change |

**Posture**

- (a) The security posture of docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call: changes nothing.

**Constitution:** the module stays `frontends/` (docs/02) and no call changes (docs/10). Discard and Recover keep their class (ADR-006). An open and a Recover keep a Cancel and a liveness line (docs/01). No ADR changes.

## 10. What would show the design wrong

The build stops and reports, and does not adjust the design, when:

1. a list button moves by 1 px or more in any case of part 1;
2. the percentage row or the height of `::after` does not resolve in WebView2;
3. at 200 px in a 768 window the first entry's Recover and Discard are not both in sight with no file open;
4. a button of the reopen's question, or of a form, cannot be reached by scrolling the upper place;
5. turn 1's or turn 2's suite, or `recover.mjs`, goes red;
6. an existing assertion would have to change;
7. a file named out of scope would have to change;
8. turn 2 as merged differs from its form in what section 1, rows 16 and 17, or section 4 (a) rest on.

**Gates:** the reviewer and the architect on this form; at the build head the same two, and the tester's run of section 6. Before the build, the names of section 2 are read again at turn 2's merge commit.

## Question for the advisor

1. **The upper place's share.** I chose 50%. A smaller share (40%) shows more of the list and leaves less blank room at a start, but puts more of the reopen's question below the edge. It is one number in `look.css`. May the worker change it once, between 40% and 50%, if the first drawing shows the question's three buttons fully in sight at 260 px with less? Without an answer, 50% stands.

REPORT PATH: state/drafts/2026-12-31-the-recovery-list-does-not-move-under-a-pointer-full-form-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged. It is not built: ADV-2026-12-31-15 item 2.*
