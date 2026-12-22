VERDICT: FAIL — the form for several features under the pointer before its commit, reviewer: bytes equal; differences the named places; ruling items entered 4 of 7; facts hold 11 of 13; the rule table not, 26052 cases; hover and click not, 13026 cases; strings true 13 of 15; existing strings replaced 3, of them the human's 0; item 60 "Items 36 and 38 state the same rule for points and for lines."; tests decidable 29 of 31; mutations turn their tests red 25 of 31; claims without a test 0; the list outlives nothing yes; sums add up; three rules kept; corrections proposed 31; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: detached @ fe42488c98f6ee9a0a6384fd64d20121fe93189b, with `form-sf.md` (sha256 da5d1ad7…8026). No code exists.

**In one paragraph.** The design holds and nothing needs redesign. The form fails on six blocking findings: ruling item 4 is not entered, three places say something the rest of the form or today's code contradicts, four mutations prove nothing, and the cost run misses the hover's longest path. Corrections C1 to C31 close all of them. Two of the 15 strings (N3, N8) need the advisor's words. If the corrections are applied byte for byte, a comparison of the bytes is the only re-check I ask for.

How to read two numbers in the first line:
- "The rule table not": 2,175 cases fit two rows when the table is read as a set. No case fits none. Read from the top, one row answers every case (C1 says so).
- "Hover and click not": with every layer resident they agree in all 12,282 pairs. They disagree in 270 of 744 pairs where an object's layer has no resident batch. The first broken pair needs a pick between a batch going and the next draw, so it does not block (C2 closes it).

---

# FINDINGS

## Correctness, blocking

**B1. ADV-2026-12-22-12 item 4 is not entered.** Form lines 288 and 293 put item 60 in the build worker's documents. The ruling says the worker does not touch it and the merge waits for the human's word. Item 5's second half (a string of the human's shown differently comes to them before the merge) is missing too. C27 to C31.

**B2. Section 6 "On a miss" stops the piece for a miss of either limit.** The ruling (item 2, point 8) says a miss of the click's limit goes to the advisor and stops nothing by itself. C26.

**B3. The pointer off the canvas is not planned.**
- deck reports a leave as a negative pixel (`isPointerOnCanvas` in `pickResolution.ts`). Today `onHover` reads `info.index`, which is negative there, and clears.
- The planned `onHover` reads only the pixel, so it would pick at (-1, -1). On a line open the radius is 4 px.
- Whether deck then finds something in the corner: cannot say, its files are off limits. Every leave takes this path. C3, C14.

**B4. Section 2.4's rows contradict C7 and section 2.6 in one place, and two of its rows overlap.**
- `decideHoverReadoutAtSettle` gives the refusal below the rule before any pick outcome counts. So on a polygon open a settle over an empty place shows the refusal today. Row 1 of the table says "nothing"; C7 and section 2.6 say as today. C6 corrects it.
- Below the rule on a polygon open, row 2 and row 3 or 4 both fit (r-04). C1.
- SF4 says no ordinal is resolved, while `readPick` as described needs ids, so it must resolve them. C2.

**B5. C6's falsifier is false in ordinary use.** The limit counts drawn objects, not features. One MultiLineString with 21 or more parts at the pointer is refused below the rule with one feature there (r-04, rows 7 and 8). C7, C8.

## Evidence, blocking

**B6. Four mutations do not do what the form says, and the cost run misses the longest path.**
- **E-SF-SAME-PLACE, "hover depth 1": stays green.** One object at depth 1 is "not ended, one id", so the second look runs and still finds both (r-04, last line). C18.
- **E-SF-CLOSE, remove the close in `clearAllTiles`: stays green, by reading.** Entering a filter moves the focus first, and `resetFitForNewGeneration` closes the list as well. C20.
- **SF20, "emit without `bounds`": stays green.** `App.selection.test.tsx` replaces `WorkingCanvas` by a stand-in, so the emitting code is not in the test. C15 moves that proof to SF15. C17 gives SF20 a mutation in code it runs.
- **SF11, "append the first id": cannot be applied.** `several` carries no id in the readout. C12.
- **Cost run, longest path.** A hover's longest path is the second look down to depth 21. It needs one id in the first two objects and many objects below. No listed place has that. C9, C24.
- **Cost run, polygon file.** 100,000 polygons all in view are at most 3.79 px a side at 1600 x 900 (r-08), so every place gives the early refusal. C23.
- **Cost run, fixture.** The point file cannot hold a feature of two parts: `decodeBatch.ts` reads `geoarrow.point` only. C9.
- **Cost run, timing.** (b) has no order against (a), and the click has no start or stop. C22, C25.

## Correctness, the strings (the advisor rules the words)

**N3 and N8**: see step 5. They must be ruled before code, as section 9 already says.

## Evidence, not blocking

- **E-SF-STILL**: at the fitted view `fitToExtent` changes nothing, so its mutation can stay green. C19.
- **E-SF-CROSSING**: the pick run gave the same answer at radius 0 and 4. The form already declares what the step does then.
- **SF13**: jsdom does not move the focus on Tab. C13 has the component move it. That is a small behaviour choice for the advisor.
- **SF16**: no mechanism is planned for a change of device pixel ratio. C5, C16.
- **SF8**: with two features at one place the bounds are equal and the mutation stays green. C11.

## Documentation, must-fix before the commit

- Section 5 points to a companion table in section 0 that the form does not hold. C21.
- `complete` is named in two mutations and defined nowhere. C4.
- `verify-mutation` accepts 3 of the 22 unit tests on this form's text alone, with no comment written (r-08). C10.
- A tile leaving under an open list is not mentioned. C5.
- Labels SF4, SF9 and SF11 already mean other things in `frontends/shell/src/admission`. No full test name collides. No change asked.

## Architecture

None. Whether section 2.4 matches the ADR-028 draft is the architect's read.

---

# STEPS

**1. Bytes.** `r-01-bytes.mjs` (2606 bytes, sha256 3cdfb6995b2ad8204c80f99bb66028a72d9fb730c05c6dc745ba0d48250df58d), output `r-02-bytes.out.txt`, exit 0.
- Size 25376 and sha256 equal; no CR.
- Against the draft's part 3, one line removed and the additions lie in three places: section 0.5 (the reuse output), 2.4 (the table), 2.5 (the list).
- Table equals draft 2.1 (917 characters); list equals draft 2.5 (492 characters).

**2. ADV-2026-12-22-12**, by reading.

| Item | |
|---|---|
| 1 | entered |
| 2 | entered otherwise: point 8 is missing (B2); the rest is in |
| 3 | entered (section 7 documents, section 9) |
| 4 | not entered (B1) |
| 5 | entered otherwise: the ruled table is in sections 8 and 9; the human's strings before the merge are not |
| 6 | entered (Base) |
| 7 | entered (section 0.3; the wait for the drawing buffer in 4.3) |

Item 8 is for the gates; nothing for the form to enter. Places that change for item 4: section 0.1 (C27), section 7 documents (C28), 7.1 first bullet (C29), section 8 (C30), section 9 (C31).

**3. Facts**, by reading.

| Fact | |
|---|---|
| 0.2 `pickMultipleObjects` draws a pass per object, hides, restores | holds, by the pick report's reading |
| 0.2 deck runs its own pick on every move | cannot say: deck's files are off limits |
| 0.2 `canvas` passed, no `parent` | holds (`new Deck` in `WorkingCanvas.tsx`) |
| 0.2 `click` waits for `dblclick` to fail | cannot say; the comment in `onClick` says only that they arrive as separate events |
| 0.2 read in untracked files, evidence only | holds |
| 0.3 every id, twice; ordinary pick same; picture same | holds |
| 0.3 two parts, one id twice | holds |
| 0.3 small drawing buffer, one object | holds |
| 0.3 the "not shown" list | holds (one zoom only, too) |
| 2.1 deck seam | holds; `pickPassAt` is new |
| 2.1 `onClickPick`, `onHover`, `handleClickPick` | holds |
| 2.1 `choiceLine`, `choiceConsequence` | holds as new; neither exists |
| 2.1 `clickEffect(view, click, endedBy)` | holds |

**4. The rule table.** `r-03-rule.mjs` (6189 bytes, sha256 c7fa00b7845568d2ee9364213687016c9e64d2b381d5fa9e8ea013883eea41f9), output `r-04-rule.out.txt` (sha256 fce3d10157e06f809ca0e404b4d8fce6e94b48937a9bff8e235fc635d98da338), exit 0 twice.
- **Stacks:** every repeat pattern up to 7 objects. From 8 to 25 objects, every count of distinct ids in three orders. Plus stacks with objects left out. Three kinds, both sides of the rule, both depths.
- **No row fits:** 0 cases.
- **Two rows fit:** 2,175, all polygon below the rule: rows 2 and 3 in 92 cases, rows 2 and 4 in 2,083.
- **C2, every layer resident:** broken in 0 of 12,282 pairs.
- **A layer left out:** 270 of 744 pairs disagree. The hover says nothing while the click gives a list (135 pairs), too many (90) or the zoom refusal (45). None has an id on one side.
- **The same run with "fewer than two ids":** 0 disagreements.
- **Kept by ruling item 2, point 2:** below the rule the hover says several and the click refuses. I counted that as agreement.

**5. The strings**, by reading, with r-04 for the rows.

| # | Clauses | True | Where not |
|---|---|---|---|
| N1 | several are here | yes | |
| N2 | may be several | yes | |
| N3 | more is drawn than the app can list | **no** | rows 7 and 8 with 20 features or fewer in 21 objects |
| N3 | zooming separates only features that lie apart | literally yes | it hides that zooming above the rule turns the refusal into a list (`points-same-place`) |
| N4 | `<n>` found here | yes | |
| N5 | more than the list shows | yes | |
| N6 | may be more | yes | |
| N7 | choose one to inspect it | yes | |
| N8 | choose one to see its id | **no** | every row: each button already shows the id |
| N8 | the pinned one stays inspected | yes | |
| N9 | add it, or remove it if selected | yes | see the note |
| N10 | make it the whole selection | yes | |
| N11 | add it to the selection | yes | see the note |
| N12 | remove it from the selection | yes | |
| N13 | several features there | yes | |
| N14 | may be several there | yes | |
| N15 | features at this place | yes | |

Note on N9 and N11: with 10,000 selected (`SELECTION_MAX_FEATURES`) the add is refused by today's notice. Features are added only by single clicks, so I treat it as outside ordinary use; record it in the source comment. An object left out for want of a resident batch also makes N3 untrue for an instant; record it there too.

No string is the human's. Proposed:
- **N3:** "Too many features or parts are drawn here for the app to list them. Zooming in can help where they lie apart."
  - "Too many features or parts are drawn here": the refusal comes at 21 objects, and each object is a feature or a part of one. True.
  - "for the app to list them": the list is refused in rows 7 and 8. True.
  - "Zooming in can help where they lie apart": fewer objects then lie under the pointer. True, and no instruction to zoom (C11).
- **N8:** "Choose one to name it as the last click. The pinned feature stays inspected."
  - First sentence: `clickEffect` with a feature kept pinned sets the last click to the chosen one. True.
  - Second: the same branch returns no transition. True.

**6. Existing strings.**

| String, where defined | No longer shown | The human's? |
|---|---|---|
| `HOVER_BELOW_RESOLUTION_TEXT`, `HoverReadoutView.tsx` | hover and last-click line, on every point and line open | no such record found in `state/directives/` or `governance/` |
| the bare id line, `idLine`, same file | hover, where several are or may be there | no such record found |
| "Last click: id …", with or without the pinned sentence, `lastClickLine` in `FeatureTab.tsx` | when a click opens a list; it returns after a choice | no: it still carries the placeholder mark |

**One string of the human's is shown differently.** The marker " · confirming…" (`HOVER_CONFIRMING_MARKER_TEXT`) will also stand after N1 to N3, which carry no id. The human ruled it as a mark beside a standing id. Record: `governance/forms/frontends/HOVER-CONFIRMING-MARKER-PREREGISTRATION.md`, and the constant's own comment for the sitting of 2026-09-15. By ruling item 5 this goes to the human before the merge. I propose nothing for it.

"Last click: no feature there." carries the human's yes (ADV-2026-12-06-10 item 1) and is shown as today.

**7. KNOWN-LIMITATIONS and walkthrough.** The items' text is in `r-05-items.out.txt` (sha256 b581b018f1396d9124b305be667e3dcd87c027208ae22623415c861c710b08b6).

- **Item 60, the human's wording.** Untrue, byte-copied and marked verbatim: "Items 36 and 38 state the same rule for points and for lines." After this piece points and lines are no longer refused by the average alone, so items 36 and 38 cannot state that rule. Its other sentences stay true for polygons. For the advisor's draft only: removing the sentence is enough.
- **Item 36, not the human's wording** (its comment calls it a draft). The title and both paragraphs become untrue: no topmost symbol is named, coincident points are answered, and a click opens a list.
- **Item 38, not the human's wording** (same comment).
  - Untrue: the second half of the title, the coarse-zoom sentences, and the click paragraph's ending.
  - The first half of the title and the first body sentence hold only where one line lies within 4 px.
- **Item 52, not the human's wording** (same comment).
  - The first body sentence is untrue where several are there: no id and no coordinates show.
  - The second is untrue there until one is chosen.
- **Row P2.** (c) is untrue: P-1's points answer at a coarse zoom. (d) is untrue: "Whatever the hover names, it is one id." (verbatim). No record found that the row's words are the human's. They answered at it.
- **Row T2.** (d) and (e) are untrue for the same reasons; (a) to (c) stay. No record found that the row's words are the human's.
- **`QUICKSTART.md` section 3** quotes the refusal for the 100,000-polygon file and stays true there.

**8. The tests**, by reading; names by `r-07-check.mjs` (4287 bytes, sha256 8c2babddde4f69141128fb0898b5959dac79b1cc04a4c9a8fabd0db2d321eb0a), output `r-08-check.out.txt` (sha256 a4222c458f5abd538ad26fe216e89bba9e4598fd31ed04890d008b20d85ac9aa), exit 0.
- **Decidable:** 29 of 31. Not as written: SF13 (Tab in jsdom), SF16 (pixel ratio).
- **Mutations red:** 25 of 31. Not, or not shown: SF11, SF20, E-SF-SAME-PLACE, E-SF-CLOSE, E-SF-STILL, E-SF-CROSSING.
- **The assertion each red one fails at:**
  - SF1 to SF3: the count of features, or the hover and click compared. SF4, SF5: the refusal expected or not. SF6: `complete`. SF7: `ended`.
  - SF8: the second item's bounds. SF9: the label expected, a refusal given. SF10: the latched refusal. SF12: no number. SF13: the window's key count.
  - SF14: "several" expected, an id given. SF15: no camera written. SF16: the list gone. SF17: no list. SF18: no transition. SF19: the Select line. SF21: the exact words. SF22: "several" expected, a refusal given.
  - E-SF-POLYGONS: one id and no list. E-SF-COARSE, E-SF-ALL-SAME: an answer, not a refusal. E-SF-MORE: no number. E-SF-WHEEL: the camera.
- **Claims without a test:** none. C7 rests on the existing polygon tests, C12 on the cost run.
- **Planned behaviour no test reaches and the form does not declare:** the list's place near the map's edge, the readout clearing while the pointer is over the list, and a tile leaving under an open list. The second look on "fewer than two ids" would need one more case in SF7.
- **Names:** none of the 31 exists in the tree outside the filed draft.
- **H4**, by reading: `hoverIdAfterBarrier` accepts only a confirmed id, and E-REFUSED in `selection.mjs` looks for the refusal. I found no step that expects it on a point or line file. `App.selection.test.tsx` was read in part.

**9. The list's life.**
- No order found in which the list stands over another open, filter, camera or session.
- `App` keys the canvas on the dataset. `fitToExtent` carries every programmatic camera. `handleClickPick` reads the ended latch at the choice.
- A listed feature can stop being resident while the list stands, by `clearTile` or an eviction in `pushTileBatch`. The choice then acts on what was copied at the click, as that click would have. No wrong value; C5 says so.

**10. The measurement.**
- (a) is definite. (b) lacks order and start/stop; the click lacks both (B6).
- The hook is planned under `import.meta.env.DEV` and `registerE2eHook`. By `e2e-test-surface.ts`'s own comment that surface is not in a plain production bundle. An instrumented build is a separate case.
- Claims beyond the figures: C12 as it stands, since the longest path is not measured (B6). Section 6 claims nothing for the installed app.

**11. Ceilings and block-on-sight** (r-08).
- Sums: 640 and 1,530, equal to the rows. All 23 files that sections 2 and 4 name are in the budget.
- `verify-mutation.mjs` finds each of the 22 tests by its whole name and accepts the planned comment for all 22. It refuses all 22 without comment or form. It does not read `.mjs` steps under `e2e/`, so the nine step mutations are checked by reading.
- Section 8 at the build gate:

| Item | Checked by |
|---|---|
| 1, 4 | SF3, SF6, SF12 and the views read |
| 2 | search for `info.index` and `info.layer` in `onHover` |
| 3 | search for `pickObject` and `pickMultipleObjects`; the measuring call is the one exception |
| 5 | the types of `ClickPick` and `HoverReadout` |
| 6 | search of `canvas/` for the ruled lines |
| 7 | SF16, E-SF-CLOSE |
| 8 | callers of `onClickPick` |
| 9 | the diff of the existing tests |
| 10 | callers of `pickPassAt` |
| 11 | search of the diff |
| 12 | search for callers |
| 13 | bytes against the ruled fence |

**12. The three rules**, from the human's message of 2026-12-17: kept.
- **Records and number beside the button:** the header and the consequence line stand directly above the buttons, and each button names its one feature. The number shows when known.
- **Scrolling:** the list is open when the wheel is over it. No other control changes (E-SF-WHEEL).
- **Opening never moves the map:** the list lies over it and writes no camera (SF15, E-SF-STILL with C19).

**13. Posture.**
- (a) what docs/09 covers: changes nothing. No network, socket, grant or file access.
- (b) how the data plane admits a consumer (ADR-019, ADR-020): changes nothing. No stream, ticket, consumer or origin.
- (c) what the page may call: changes nothing. No new command, and `capabilities/default.json` is out of scope by name.

---

# CORRECTIONS

The same bytes are in `D:/wt-data/sf-fgate-1222/r/r-06-corrections.txt` (17042 bytes, sha256 28fc424e6a9b2a1c930e03b49907292fce49fb9c78618252eee1cf5d5d881e10). Take them from there. Each OLD is a whole line found once (r-08). With all applied the form is 28805 bytes.

```
@@ C1 | section 2.4, the rule read from the top
OLD
The table "The rule" of the draft this form is cut from (its section 2.1), copied here by script at the commit.
NEW
The table "The rule" of the draft this form is cut from (its section 2.1), copied here by script at the commit. The rows are read from the top: the first that fits answers.
@@ C2 | section 2.2, the second look, and no ordinal resolved below the rule on a polygon open
OLD
- `readPick(deps, x, y, depth)` gives the distinct features in the pick's order, and whether the pick ended. When a pass at the hover's depth did not end and holds one id only, it picks again at the click's depth.
NEW
- `readPick(deps, x, y, depth)` gives the distinct features in the pick's order, and whether the pick ended. When a pass at the hover's depth did not end and holds fewer than two ids, it picks again at the click's depth. On a polygon open below the pixel rule one object with a resident batch is enough for the refusal: no ordinal is resolved and no second look is taken.
@@ C3 | section 2.3, the pixel off the canvas
OLD
- `WorkingCanvas.tsx`: `pickPassAt` replaces `pickCandidateAt`. An object whose layer has no resident batch is left out, and the pass then does not count as ended. `onHover`, the settle re-pick and the tap all use it. The component holds the open list and renders `PickList` beside the canvas, inside `.canvas-container`. The pixel never leaves the module (ADR-010 rule 1).
NEW
- `WorkingCanvas.tsx`: `pickPassAt` replaces `pickCandidateAt`. An object whose layer has no resident batch is left out, and the pass then does not count as ended. `onHover`, the settle re-pick and the tap all use it. When deck reports the pointer off the canvas (`isPointerOnCanvas` is false), `onHover` runs no pick and the readout clears. The component holds the open list and renders `PickList` beside the canvas, inside `.canvas-container`. The pixel never leaves the module (ADR-010 rule 1).
@@ C4 | section 2.3, the member two mutations name
OLD
- `clickPick.ts`: `ClickPick` gains `several` and `too-many`. Each listed feature carries the same pick, bounds, row and filter that a click on it alone gives, built by the same function at the click.
NEW
- `clickPick.ts`: `ClickPick` gains `several` and `too-many`. `several` carries the listed features, `complete` (true only when the pick ended) and whether 21 distinct ids were found. Each listed feature carries the same pick, bounds, row and filter that a click on it alone gives, built by the same function at the click.
@@ C5 | section 2.5, the pixel ratio and a tile that goes
OLD
It opens only from a click whose answer is `several`, and only while `choiceLine` is not null. It closes on each event of the draft's section 2.5, copied here by script. Opening emits `several` once. A choice emits one `feature` and closes the list.
NEW
It opens only from a click whose answer is `several`, and only while `choiceLine` is not null. It closes on each event of the draft's section 2.5, copied here by script. Opening emits `several` once. A choice emits one `feature` and closes the list. A change of device pixel ratio is seen by a listener of the component's own, not by deck's `onResize`. A tile that is dropped or replaced while the list stands does not close it: each entry carries what a click at the moment of opening carried, and a choice does what that click would have done.
@@ C6 | section 2.6, the settle on a polygon open
OLD
- `HOVER-REPICK-PREREGISTRATION.md` D6 and its section 5: on a point or line open the average no longer decides before the pick. On a polygon open it still does.
NEW
- `HOVER-REPICK-PREREGISTRATION.md` D6 and its section 5: on a point or line open the average no longer decides before the pick. On a polygon open it still does: a settle below the rule gives today's refusal also where nothing lies under the pointer, and the first row of section 2.4 does not apply to that settle.
@@ C7 | section 1, the limit counts drawn objects
OLD
- that every feature of the file at that place is listed: only features drawn now can be;
NEW
- that every feature of the file at that place is listed: only features drawn now can be;
- that 20 features can always be listed: the limit counts what is drawn, and a feature with several parts drawn there counts once for each;
@@ C8 | claim C6's falsifier
OLD
| C6 | Points and lines answer at a coarse zoom unless the pick reached its limit | a refusal with 20 or fewer there |
NEW
| C6 | Points and lines answer at a coarse zoom unless the pick reached its limit | a refusal where 20 or fewer objects are drawn there, each from a resident batch |
@@ C9 | section 3, the cost files' parts
OLD
| three cost files | 1,000,000 points; 100,000 lines of 10 vertices; 100,000 polygons of 10 vertices; each with piles of 1, 2, 5, 20 and 25, and one feature of two overlapping parts | measured only |
NEW
| three cost files | 1,000,000 points; 100,000 lines of 10 vertices; 100,000 polygons of 10 vertices; each with piles of 1, 2, 5, 20 and 25; the line file (MultiLineString) and the polygon file (MultiPolygon) also with one feature of two overlapping parts and one of 25 | measured only |
@@ C10 | section 4.2, what the tool's pass shows
OLD
Every mutation is applied once, seen red, and reverted. A `verify-mutation` run is not an observation. Beside each test, within 500 characters of its name, the worker writes the comment that `scripts/plan/verify-mutation.mjs` looks for:
NEW
Every mutation is applied once, seen red, and reverted. A `verify-mutation` run is not an observation. The tool also reads this form, so its pass does not show that the comments below exist: the build gate reads them. Beside each test, within 500 characters of its name, the worker writes the comment that `scripts/plan/verify-mutation.mjs` looks for:
@@ C11 | SF8, features that differ
OLD
| `SF8: each listed feature carries the pick, bounds, row and filter that a click on it alone gives` | `clickPick.test.ts` | two features, compared with two single clicks | give every item the first item's bounds |
NEW
| `SF8: each listed feature carries the pick, bounds, row and filter that a click on it alone gives` | `clickPick.test.ts` | two features whose bounds differ, compared with two single clicks | give every item the first item's bounds |
@@ C12 | SF11, a mutation the types allow
OLD
| `SF11: a readout of several features names no id, and the marker stands beside it when labelled` | `HoverReadoutView.test.tsx` | three states, bare and labelled | append the first id |
NEW
| `SF11: a readout of several features names no id, and the marker stands beside it when labelled` | `HoverReadoutView.test.tsx` | three states, bare and labelled | render `idLine` of a fixed pick after the sentence |
@@ C13 | SF13, Tab
OLD
| `SF13: arrows and Tab move, Enter chooses, Escape closes and gives the focus back, and none of these keys reaches the window` | same | a window listener counts keys | drop `stopPropagation` |
NEW
| `SF13: arrows and Tab move, Enter chooses, Escape closes and gives the focus back, and none of these keys reaches the window` | same | a window listener counts keys; Tab is moved by the component's own key handler and goes round the buttons, so a dispatched key shows it | drop `stopPropagation` |
@@ C14 | SF14, the pointer off the canvas
OLD
| `SF14: a hover over two features emits several with no id, and over one feature emits its id` | `WorkingCanvas.wiring.test.tsx` | fake Deck stacks | read deck's own `info.index` |
NEW
| `SF14: a hover over two features emits several with no id, and over one feature emits its id` | `WorkingCanvas.wiring.test.tsx` | fake Deck stacks; and a hover at a negative pixel over a stack calls no pick and emits null | read deck's own `info.index` |
@@ C15 | SF15, the choice proved where the list is
OLD
| `SF15: a click on several opens the list, writes no camera and emits no feature until one is chosen` | same | click, then choose the second | call `fitToExtent` on opening |
NEW
| `SF15: a click on several opens the list, writes no camera and emits no feature until one is chosen` | same | click, then choose the second: the `feature` emitted deep-equals the one a click on it alone emits | call `fitToExtent` on opening; and, applied apart, emit the choice without `bounds` |
@@ C16 | SF16, every event named
OLD
| `SF16: the list closes on each event that ends it, and a list closed by one emits nothing` | same | one case per event of section 2.5 that the canvas sees | remove the close in `clearAllTiles` |
NEW
| `SF16: the list closes on each event that ends it, and a list closed by one emits nothing` | same | one case per event of section 2.5, the change of device pixel ratio and the unmount included | remove the close in `clearAllTiles` |
@@ C17 | SF20, a mutation in the code it runs
OLD
| `SF20: choosing a listed feature does exactly what a click on it alone does, in Navigate, pinned, and in each Select mode` | `App.selection.test.tsx` | the same view, both ways, compared | emit without `bounds` |
NEW
| `SF20: choosing a listed feature does exactly what a click on it alone does, in Navigate, pinned, and in each Select mode` | `App.selection.test.tsx` | the same view, both ways, compared: `several` and then the `feature`, against the `feature` alone (the file's canvas is a stand-in; SF15 proves what the real one emits) | in `handleClickPick`, return early for the `feature` that follows a `several` |
@@ C18 | E-SF-SAME-PLACE, a mutation that turns it red
OLD
| E-SF-SAME-PLACE | ids 11 and 12: the hover says several and names none; the list shows both and the number; choosing each inspects that id | hover depth 1 |
NEW
| E-SF-SAME-PLACE | ids 11 and 12: the hover says several and names none; the list shows both and the number; choosing each inspects that id | read deck's own `info.index` in `onHover` |
@@ C19 | E-SF-STILL, away from the fitted view
OLD
| E-SF-STILL | opening the list: the canvas rectangle, the camera and the scroll position of every panel are unchanged | call `fitToExtent` on opening |
NEW
| E-SF-STILL | after a pan and a zoom away from the fitted view, opening the list: the canvas rectangle, the camera and the scroll position of every panel are unchanged | call `fitToExtent` on opening |
@@ C20 | E-SF-CLOSE, a mutation that turns it red
OLD
| E-SF-CLOSE | Escape; a press elsewhere; a pan; an applied filter; another open: no list afterwards | remove the close in `clearAllTiles` |
NEW
| E-SF-CLOSE | Escape; a press elsewhere; a wheel notch on the map beside the list, with no press; a pan; an applied filter; another open: no list afterwards | remove the close in `onViewStateChange` (seen at the wheel notch) |
@@ C21 | section 5, a table this form does not hold
OLD
**Predicted:** every existing unit test passes with only the edits named in section 0's companion table (the draft's 1.3). `e2e:selection`, `e2e:regression` and `e2e:attributes` pass unedited.
NEW
**Predicted:** every existing unit test passes with only the edits named in section 1.3 of `state/drafts/2026-12-22-several-features-under-the-pointer-hover-and-click-form-architect-draft.md`. `e2e:selection`, `e2e:regression` and `e2e:attributes` pass unedited.
@@ C22 | section 6, what is timed
OLD
- **Timed:** (a) our work in `onHover`, from its entry to the readout's emission; (b) one `deck.pickObject` at the same pixel, standing for deck's own pick. The figure is a + b. The times are recorded only under `import.meta.env.DEV` and read through one hook registered with `registerE2eHook`.
NEW
- **Timed:** (a) our work in `onHover`, from its entry to the readout's emission; (b) one `deck.pickObject` at the same pixel with the same radius, from its call to its return, made straight after (a) ends and standing for deck's own pick; (c) the click, from the entry of deck's `onClick` to the emission of the `ClickPick`. The hover's figure is a + b. (b) is made only while a cost run asks for it. The times are recorded only under `import.meta.env.DEV` and read through one hook registered with `registerE2eHook`.
@@ C23 | section 6, the polygon file above the rule
OLD
- **Data:** the three cost files of section 3, all rows resident and in view, with the resident count and the batch count reported. The classes are docs/08's Points, Lines and Polygons. The files are smaller than docs/08's target scales, because the app holds at most 2,000,000 vertices. No docs/08 budget is claimed as met.
NEW
- **Data:** the three cost files of section 3, all rows resident and in view, with the resident count and the batch count reported. A polygon file whose view shows every row is below the pixel rule and is refused early, so the polygon file is measured there and again at a camera above the rule, all rows resident and not all in view. The answer each place gave is reported beside its figure. The classes are docs/08's Points, Lines and Polygons. The files are smaller than docs/08's target scales, because the app holds at most 2,000,000 vertices. No docs/08 budget is claimed as met.
@@ C24 | section 6, the hover's longest path
OLD
- **Places:** piles of 1, 2, 5, 20 and 25; the two-part feature; an empty place.
NEW
- **Places:** piles of 1, 2, 5, 20 and 25; the two-part feature; the feature of 25 parts, where the hover's second look runs to the click's depth; an empty place.
@@ C25 | section 6, the click's time
OLD
- **Reported:** p50, p95 and max of a + b, and of b alone. The click's own time at depth 21 likewise.
NEW
- **Reported:** p50, p95 and max of a + b, of b alone, and of c.
@@ C26 | section 6, a miss of the hover's limit and a miss of the click's
OLD
**On a miss:** the piece stops and the figures are recorded. Neither the limit nor the depth is tuned. The prepared fallback runs our pick only when the pointer rests for `HOVER_REPICK_SETTLE_MS` and shows nothing while it moves, never the topmost id. It is built only after the advisor's word.
NEW
**On a miss of the hover's limit:** the piece stops and the figures are recorded. Neither the limit nor the depth is tuned. The prepared fallback runs our pick only when the pointer rests for `HOVER_REPICK_SETTLE_MS` and shows nothing while it moves, never the topmost id. It is built only after the advisor's word. **On a miss of the click's limit:** the figures go to the advisor, and the miss stops nothing by itself (ADV-2026-12-22-12 item 2).
@@ C27 | section 0.1, the ruling
OLD
- ADV-2026-12-22-06, items 2, 4 and 6: the settled choices, this form's contents, and the node this piece closes.
NEW
- ADV-2026-12-22-06, items 2, 4 and 6: the settled choices, this form's contents, and the node this piece closes.
- ADV-2026-12-22-12: the draft's fourteen open points ruled, the strings, and the texts of the human's that change only on their word.
@@ C28 | section 7, item 60 out of the worker's documents
OLD
**Documents, not counted:** `canvas/PICKING.md`, `KNOWN-LIMITATIONS.md`, `frontends/shell/MANUAL-WALKTHROUGH.md`, `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` (the ruled amendment, appended), `frontends/shell/RESULTS.md`, this form.
NEW
**Documents, not counted:** `canvas/PICKING.md`, `KNOWN-LIMITATIONS.md` (item 60 only by the human's word, section 7.1), `frontends/shell/MANUAL-WALKTHROUGH.md`, `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` (the ruled amendment, appended), `frontends/shell/RESULTS.md`, this form.
@@ C29 | section 7.1, item 60 and the other texts of the human's
OLD
- KNOWN-LIMITATIONS items **36**, **38**, **52** and **60**, and one new item at the next free number for the limits, the features that are not drawn, and the keyboard. Each changed sentence is in the scope above. Item 60 is the human's wording.
NEW
- KNOWN-LIMITATIONS items **36**, **38** and **52**, and one new item at the next free number for the limits, what they count, the features that are not drawn, and the keyboard. Each changed sentence is in the scope above.
- Item **60** is the human's wording, and its last sentence becomes untrue. The build worker does not touch it. The advisor drafts its replacement for the human (ADV-2026-12-22-12 item 4).
@@ C30 | section 8, block on sight
OLD
13. A string that differs from the ruled table.
NEW
13. A string that differs from the ruled table.
14. A changed byte of KNOWN-LIMITATIONS item 60, or of any other text of the human's, without their word.
@@ C31 | section 9, what the merge waits for
OLD
**Four gates.** Before code: reviewer and architect on this form. After code: reviewer and architect on the build. No code before both form gates pass and the advisor has ruled ADR-028 Amendment 5 and the strings.
NEW
**Four gates.** Before code: reviewer and architect on this form. After code: reviewer and architect on the build. No code before both form gates pass and the advisor has ruled ADR-028 Amendment 5 and the strings. The merge waits for the human's word on item 60, and on any other text or string of theirs that the diff changes or shows differently (ADV-2026-12-22-12 items 4 and 5).
```

None of these corrections has been run. C18 and C20 are argued red by reading.

---

# FILES READ

In my folder: `form-sf.md`, `adv-12.md`.

In the checkout, whole:
- the architect's draft; the pick run's report; ADV-2026-12-22-06; the human's answers for block (iv); the human's design-direction message of 2026-12-17
- `frontends/shell/src/canvas/`: `clickPick.ts`, `pick.ts`, `pickResolution.ts`, `HoverReadoutView.tsx`, `WorkingCanvas.wiring.test.tsx`
- `frontends/shell/src/feature/`: `clickEffect.ts`, `FeatureTab.tsx`; `src/workspace/selection.ts`

In part, or by search:
- `WorkingCanvas.tsx`, `App.tsx`, `StudioLayout.tsx`, `buildLayers.ts`, `decodeBatch.ts`, `tileIngest.ts`, `limits.ts`, `viewTransitions.ts`, `selectionConstants.ts`, `e2e-test-surface.ts`, `PICKING.md`, `capabilities/default.json`
- `clickPick.test.ts`, `App.selection.test.tsx`, `WorkingCanvas.test.ts`
- `e2e/lib.mjs`, `selection.mjs`, `regression.mjs`, `attributes.mjs`
- `verify-mutation.mjs` (most of it), `manual_walkthrough_fixtures.rs`
- `KNOWN-LIMITATIONS.md`, `MANUAL-WALKTHROUGH.md`, `QUICKSTART.md`, `governance/PLAN.yaml`, `HOVER-CONFIRMING-MARKER-PREREGISTRATION.md`, `docs/PREREGISTRATION-TEMPLATE.md`, docs/08, docs/09, ADR-019, ADR-020, ADR-028
- ADV-2026-12-06-06 and ADV-2026-12-06-10

Not read: deck's installed files (off limits), the run-lines file beside the pick report, `HOVER-REPICK-PREREGISTRATION.md` itself, the other test files section 4.2 names, and `governance/AUTONOMY.md` section 21.

# DEPARTURES

- Four commands began with `cd /`; the brief says no cd. Nothing was written by it.
- Exploratory reads were printed, not each kept in a file. The checks of steps 1, 4, 8 and 11 are kept; steps 2, 3, 5, 6, 7, 9, 10, 12 and 13 are by reading and have no output file, though step 7's item text is kept.
- Three early outputs were longer than the tool shows. I did not open the saved copies and read those files again in smaller cuts.
- I did not time myself against the 80 minutes. All 13 steps are made.
- The checkout is unchanged: HEAD as named, status empty. My files `r-01` to `r-08` are the only ones I wrote.

REPORT PATH: state/consults/gates/2026-12-22-several-features-under-the-pointer-form-gate-reviewer.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the reviewer's form gate for several features under the pointer, whole as it arrived, its lines without the two-space indent the message frame adds (38306 bytes, sha256 2cd699f4edb5f7cb8b363b3bf91660f66c8acca6d8f696e204c020d00c2a4a28). The custodian checked by script that its eight files have the sizes and hashes it gives, that each place its thirty-one pairs name is found once in the form's text, and that the pairs in the report are those of its file. Its cases are a script's, written from reading; no product code was run.*
