NARROW READ: BLOCK
REPORT PATH: state/consults/gates/2026-12-23-several-features-under-the-pointer-amendment-3-narrow-read-reviewer.md
`cut/several-features-under-the-pointer @ 16a68645f1093fa3bac778fc93a03264796e2878` (the piece's code), and the draft of Amendment 3, which is not committed.

Every outcome of a test, a mutation or a run place below is a PREDICTION from reading. I ran no test and no app. No claim of speed is made, and the figures of the stopped run are the tester's.

**What blocks the commit (all Evidence, except where marked)**
- N1: SF14 as changed, and E-SF-SAME-PLACE, no longer catch their registered mutations.
- N2: SF26 is placed in a file that never reaches `onHover`.
- N3 (Correctness): item 2 does not say which place a pick of ours is judged at.
- A1 (Correctness, the advisor's word): what a standing polygon refusal does while the pointer moves is not defined.
- A2 (the advisor's word): the declared answer "refusal" at the two polygon places of the whole-file camera will usually not be given.

N1 to N3 are closed by the pairs below. None of this holds the first step of part G, which ADV-2026-12-23-10 item 10 lets run now.

## 1. Sizes, hashes, composition
All true by script.
- The draft is 53042 bytes, sha256 beginning 9006d598, as briefed. The ruling is 8960 bytes.
- The draft up to Amendment 3 is the committed form (41355 bytes, sha256 86f9466de22bdaebd6847be7e2ecace96e8c8494b53cb89f37fa52084316e672) plus one empty line.
- Section 8 of the paper equals the separate amendment file.
- Each OLD of C1 to C6 stands once, and the paper's amendment with C1 to C6 applied is the draft's Amendment 3.
- The ADR fence recomputes to 4425 bytes, sha256 8ddafacbe35def513f39a2a03bea086f419ebba8c8c850906f5adcb0f0f8c88d.

## 2. C1 to C6 against the ruling
- All six are right: C1 is item 5, C2 item 1, C3 item 2, C4 item 3, C5 item 7, C6 items 6 and 8.
- Two things of the ruling are missing. Neither blocks.
  - The rest of item 8: the advisor fences the limitation texts after the build gates (N10).
  - The order in item 10: these pairs go in before the rest of the code is written. That is a matter of procedure and needs no words in the form.

## 3. Part A by the code
**(a) The filter and deck's own pick (item 2).** It can be built.
- `layerFilter` is asked per layer and per pass, a refused layer is not drawn, and `DeckPicker` hands the filter on in each round. Outline, casing and highlight layers are not pickable and never reach it.
- Defect: the item does not say WHICH place is tested. If a pick of ours were judged at the last `pointermove` pixel, a tap or a click with no move before it would be filtered at an old place and could answer "nothing". N3 closes it, and N4 makes SF23 hold it.

**(b) Event orders**

| Order | Result |
|---|---|
| A batch arrives or leaves before the settle | labelled answer until the settle, then a fresh look: right |
| Camera change and move in one frame | one settle, at the new camera and pixel: right |
| Pointer leaves before the settle | the readout clears and the settle does nothing: right |
| File replaced | the component remounts and the timer is cancelled: right |
| Button pressed before the settle | the timer is cancelled and the readout is empty until the pointer moves again, although it rests (A3) |
| Camera change with nothing standing, then a move | the camera only schedules and does not arm. "If both happened" would then give a refusal where main says nothing; "armed" is meant (N6) |

- A bare id can stand for at most one frame before deck's own frame runs. That is a matter of timing only and does not block. Record it in the source comment.
- The pointer-down flag is set before deck's own pick on a press, so the button rule works.

**(c) The reach (item 1).** It holds for every kind.
- A point's outer edge is its radius plus half the outline width. A line is bounded by half its width, joints and caps included. A polygon's fill is bounded by its coordinates.
- With the pick radius and the 2 px margin nothing drawn at the pointer is left out, also at a fractional zoom. No kind is unbounded.
- The outline width must be the style's current one (N4).

**(d) Layers with no resident batch.** These are only the layers of a batch just removed, until the next render. They count toward `atLimit` and `leftOut` as they do at the head, so letting them through changes no answer. `extentOfBatch` returns null for a batch without geometry. The code must not read that as "no resident batch", although the effect would be harmless.

**Item 5.** Defect, see A1. `PickStanding` does not include the polygon refusal, so `confirmingReadout` cannot carry it. `HoverReadoutView` renders the refusal without a marker, and section 2.9 of the form lists the marker for the other sentences only. Item 5's "a standing sentence without an id" can be read either way.

**Item 6.** Can be built. Side effect: a pointer's rest would now write the trace line `readout_confirmed camera-settle-repick`, which is then untrue. Step K6 of `e2e/regression.mjs` uses that line as its proof of a camera re-pick, so its evidence would weaken (N6).

**Items 3, 4, 7, 8.** Can be built as written.

## 4. Part E, each test

| Test | Can fail | Its mutation | Finding |
|---|---|---|---|
| SF14 | yes | both stay green as registered | **Blocking.** The settle overwrites an answer from deck's own `info`, and the settle's own on-canvas test covers the dropped one. N1 |
| E-SF-SAME-PLACE | yes | red only by luck | **Blocking; the amendment does not name it.** The settle overwrites the wrong id after 120 ms, while `hoverAt` polls every 150 ms. N1 |
| SF4 | yes | red | fine |
| SF23 | yes | both red | Wrong builds that pass: an outline width of 0; a pick of ours judged at the last move's pixel. N4 |
| SF24 | yes | both red | fine |
| SF25 | yes | red through points and lines | fine. The polygon case alone would stay green |
| SF26 | not where it is placed | green | **Blocking.** `WorkingCanvas.test.ts` mounts no component and never runs `onHover`. N2 |
| SF27 | yes | both red | fine. Its title does not name the sentence without an id, so the case must be in its body |
| SF28 | yes | red in the scheduler's harness | A wrong build that passes: `onHover` arming as a camera change does. Only the cost run's polygon empty place would see it. N5 |
| SF29 | yes | red | fine |
| E-SF-MOVE | yes | red only if the states between moves are seen | The settle is 120 ms, so slower moves or polling from outside can miss them. N7 |
| E-SF-DRAWN | yes | red | It must wait for a stable count of features held. See A5 for the bound on batches |

The step runs are 19 + 2 + 1 = 22: right.

**What holds the claims**
- C12a is held only by the cost run.
- C13 is held by E-SF-DRAWN and the cost run.
- C14 is held by SF26, SF14, SF27 and E-SF-MOVE, once N1 and N2 are in.
- The bare refusal while moving is held by nothing (A1).

## 5. Part F and the declared answers
**The 22 places** add up (6 + 8 + 3 + 5). The rule table gives every declared answer, with these notes.
- **Points, whole:** all six follow.
- **Lines, whole:** all follow. The click at the grid's centre is recorded and not declared, as the paper says.
- **Polygons, zoom 1:** all five follow. The cost polygon is about 11.8 px wide there, above the 9 px rule, and covers the pointer's pixel at any alignment.
- **Polygons, whole, empty place:** nothing, by item 6.
- **Polygons, whole, pile of 20 and grid centre: not given in most cases (A2, blocking).**
  - By `cost_feature` a cost polygon is about 5.9 m wide. At the whole-file camera that is roughly 0.3 to 0.45 px. A polygon that small is drawn only if it covers the centre of a pixel.
  - By arithmetic over random alignments, the pile covers the pointer's pixel in about 8 to 15 of 100 cases, and a polygon of the grid in about 3 of 100.
  - Otherwise nothing is drawn there, and item 6 answers "nothing" and not the refusal. By F3 and G6 the row is then not measured, the run ends red, and it may not be repeated without the advisor's word.

**Every row held.** The paper calls this a hypothesis. It also applies to polygons at zoom 1, and only the run can show it.

**The recorder** of gaps between frames can be installed by the harness in the page, with no line in the app.

**What main lacks**
- Main has `openPath`, `residentCounts`, `capturePixels`, `e2eSetViewState` and every helper of `lib.mjs` the file needs.
- It does not have `severalFeaturesCost`, which `runCost` calls today. It also lacks the generators of the three cost files, and the file looks for them under its own checkout's `target`.
- So on main there are no passes, no layers drawn and no answer with every layer drawn (N9).

## 6. Parts C, D, G, H against each other and the form
**Consistent**
- C, D, G and H do not contradict each other. G4 replaces section 6's sentence that a miss by itself stops nothing. That is covered by F's "in place of section 6" and by "where this amendment differs, it holds".

**Made untrue and not named (Documentation)**
- C7 "as today" and sight 9: the refusal's words stay, but it now comes at rest (N8).
- `WorkingCanvas.test.ts`, "a real onHover between the camera change and the settle cancels the pending pick", and the later case that mirrors it: `onHover` now arms anew (N8).
- Section 2.3's sentence that `onHover`, the settle and the tap all use the shared pick, and section 2.6 on the two earlier hover forms. Both are covered by "where this amendment differs, it holds".

**Limit of C13**
- deck's picking pass (`pick-layers-pass.ts`) tells at most 255 pickable layers apart. A layer past that is drawn as "nothing" over what lies beneath. With more batches held than that, the answer with every layer drawn can be the wrong one, and stop G2 would fire on a right build (A5).

## 7. What the user reads, state by state
1. Pointer moving over the named feature: its id with the marker. True.
2. Moved off that feature: empty, and it stays empty over other features until the pointer rests. True.
3. Moving while a sentence stands ("Several features are here.", for example): it stays with the marker as long as anything lies under the pointer. It can therefore stand over a place with one feature, where only the marker keeps it from being untrue (A4).
4. Moving while the polygon refusal stands: not defined (A1).
5. At rest, after 120 ms: the bare answer, or empty over nothing. True.
6. Pressed or clicked within 120 ms of the last move: the click is answered, but the hover readout stays empty until the pointer moves again. On main the id is there (A3).

States 1 to 5 replace an id that follows the pointer. The human sees this before the merge, by ADV-2026-12-23-10 item 2. States 3, 4 and 6 should be in that draft.

## 8. Does anything block the commit
Yes: N1, N2, N3, A1 and A2. Everything else can go in with the same commit or be settled later, as marked.

## Corrections
Ten pairs, against the draft. By script each OLD stands once, inside Amendment 3, and nothing above Amendment 3 changes. **The text after all ten pairs is 54469 bytes, sha256 37fc56272c8a2698148d52c4919135d3935c77c2af1487d26b3e7ffb9cb6c044.** A1 to A5 are not in it.

**N1, blocking.** OLD
~~~
SF14 changes: each answer is read after the settle, and before it `pickMultipleObjects` was not called.
~~~
NEW
~~~
SF14 changes: each answer is read after the settle, and before it `pickMultipleObjects` was not called and nothing but an empty readout was given. Its two mutations become: `onHover` gives the id of deck's own `info`; applied apart, drop every on-canvas test between `onHover` and the pick. The mutation of E-SF-SAME-PLACE becomes: the settle gives the first feature its look read, in place of `hoverAnswer`. Each is seen red again.
~~~
**N2, blocking.** OLD
~~~
one settle after it stops answers once` | `WorkingCanvas.test.ts` | make the look in `onHover` |
~~~
NEW
~~~
one settle after it stops answers once` | `WorkingCanvas.wiring.test.tsx` | make the look in `onHover` |
~~~
**N3, blocking.** OLD
~~~
In a picking pass a layer passes when `mayLieAt` holds for its batch, or when it has no resident batch.
~~~
NEW
~~~
In a picking pass a layer passes when `mayLieAt` holds for its batch, or when it has no resident batch. The place is, in a pick of ours, the pixel `pickPassAt` was asked for, and in deck's own pick the pixel of item 3.
~~~
**N4, not blocking.** OLD
~~~
let every layer through; applied apart, drop a layer with no resident batch |
~~~
NEW
~~~
let every layer through; applied apart, drop a layer with no resident batch; applied apart, give the reach an outline width of 0; applied apart, judge a pick of ours at the last `pointermove` pixel |
~~~
**N5, not blocking.** OLD
~~~
and a camera that settles there refuses as before` | `WorkingCanvas.test.ts` | treat the rest as a camera's settle |
~~~
NEW
~~~
and a camera that settles there refuses as before` | `WorkingCanvas.test.ts`, and the mounted canvas in `WorkingCanvas.wiring.test.tsx`, with the case where both armed it | treat the rest as a camera's settle; applied apart, arm in `onHover` as a camera change does |
~~~
**N6, not blocking.** OLD
~~~
If both happened, the camera's rule holds.
~~~
NEW
~~~
If both armed it, the camera's rule holds. The trace line of a settle says `camera-settle-repick` only when a camera change armed it.
~~~
**N7, not blocking.** OLD
~~~
is gone once the pointer has moved off (mutation: return the standing answer without the marker).
~~~
NEW
~~~
is gone once the pointer has moved off (mutation: return the standing answer without the marker). The moves come closer together than the settle time, and the page itself records each state of the readout between them.
~~~
**N8, not blocking.** OLD
~~~
Sight 10: the one settle timer is now armed by a pointer move as well.
~~~
NEW
~~~
Sight 10: the one settle timer is now armed by a pointer move as well. C7 and sight 9 hold for the answer a polygon open gives; that the hover gives it at rest is this amendment's change. The cases of `WorkingCanvas.test.ts` that say a real `onHover` cancels the pending pick are reworded: it arms the settle anew.
~~~
**N9, not blocking.** OLD
~~~
with this one e2e file copied in and no product file changed.
~~~
NEW
~~~
with this one e2e file and the three cost files copied in and no product file changed. Main has no `severalFeaturesCost`: there the passes, the layers and the answer with every layer drawn are printed as not reported.
~~~
**N10, not blocking.** OLD
~~~
and the walkthrough part say that a hover answers when the pointer rests.
~~~
NEW
~~~
and the walkthrough part say that a hover answers when the pointer rests. The advisor fences the limitation texts after the build gates (ADV-2026-12-23-10 item 8).
~~~

## What goes to the advisor
**A1, before the commit. A standing polygon refusal while the pointer moves.** Any coarse polygon map reaches it in ordinary use. Three ways:
- (i) It clears on the first move. This is the simplest, needs no new state on screen, and fits part B's sentence that an answer stands only with the marker. I would take this one.
- (ii) It stays with the marker. This widens a type and shows the marker on a sentence that section 2.9 does not list for it.
- (iii) It stays bare. This contradicts part B.

Words for (i), at the end of item 5: "A standing refusal of a polygon open below the pixel rule clears." SF27 should then assert it.

**A2, before the commit. The two polygon places of the whole-file camera.** Words offered for the end of F4: "On polygons whole, the camera is moved by less than one pixel so that the pile of 20 lies on a pixel's centre, and the centre of the grid is the polygon nearest to it that covers a pixel's centre; the harness works both out from the coordinates of the file." This moves a place by a few pixels, so it is not mine to give. The other way is to declare "refusal or nothing, recorded" there. The refusal's cost would then usually go unmeasured.

**A3, before the build gates. A press within the settle time leaves the readout empty while the pointer rests.** The consequence in Amendment 5 of ADR-028, "A hover answers when the pointer rests.", is then not true in ordinary use, such as a quick click. Either the text says so, or the release arms the settle again, which would change the earlier rule that a release drops the captured pointer. Words offered for the text: "A hover answers when the pointer rests; after a press it answers once the pointer has moved again." The same clause would go into part B and the user documents.

**A4, for the draft to the human.** A sentence without an id can stand, marked, over a place with one feature (state 3 above).

**A5, before the run. deck's bound of 255 pickable layers in one pass.** Words offered for the end of G2: "The comparison is made only while at most 255 batches are held, the most deck tells apart in one pass; above that it is printed as not made." Main and the piece's present head also have the bound: with more batches held, a pick there can say "nothing" over a drawn feature. I did not find it in KNOWN-LIMITATIONS, so a node may be wanted.

## Files read
- In `D:/wt-data/sf-am3-1223/`, whole: `form-with-amendment-3-draft.md`, `ruling-10.md`, `paper.md`, `amendment-as-the-paper-has-it.md`, `custodians-pairs.md`.
- Of the piece at the commit above, in the parts that bear on the amendment:
  - in `frontends/shell/src/canvas/`: `WorkingCanvas.tsx`, `pickResolution.ts`, `pickedHere.ts`, `pick.ts`, `clickPick.ts`, `HoverReadoutView.tsx`, `hoverRepickConstants.ts`, `buildLayers.ts`, `extent.ts`, and the tests `WorkingCanvas.wiring.test.tsx`, `WorkingCanvas.test.ts`, `pickedHere.test.ts`, `pickResolution.test.ts`;
  - `frontends/shell/e2e/several-features.mjs`, and `regression.mjs` by search;
  - `kernel/tests/manual_walkthrough_fixtures.rs`, the cost generators.
- deck.gl's source for picking, passes, views and transitions, and its point, line and polygon shaders.
- On main at 49b59e4a: the shell's `e2e/lib.mjs`, `package.json` scripts and test hooks.
- The tester's report of the cost run.

## Not read
- `App.tsx` and the Feature tab of the piece, beyond the hooks.
- `regression.mjs` beyond its hover steps. The other suites that hover (`attributes.mjs`, `command-bar.mjs`, `selection.mjs`, `table.mjs`, `wide-decimal.mjs`, `source-changed.mjs` and others) were found by search only.
- `createFitCameraWriteSequence`, seen by its comments and use only.
- Whether the harness's fractional pointer position reaches deck unrounded. The A2 figures assume a random alignment and a device pixel ratio of 1.

## Departures from the brief
- The third line names the branch and commit, as my standing definition asks.
- Two early prints were longer than the tool shows. They were cut and rerun, and no saved copy was opened.
- My work was interrupted once by a compaction of my context. The findings from before it come from my own summary; the points the pairs rest on were read again after it, except deck's order of events on a press and the shaders.
- I did not time the work against the 45 minutes.
- I wrote only in `D:/wt-data/sf-am3-1223/w`: `check1.mjs`, `check2.mjs`, `sub.mjs`, `q1.sh`, `q2.sh`, `pairs.md`, `after.md` (the text after the pairs) and copies of the piece's files in `src/`. No script gave a FAIL and none was edited after its run.

Refusals: none.

---

*Custodian's filing note (2026-12-23): the reviewer's narrow read of the draft of Amendment 3, by ADV-2026-12-23-10 item 10, as it arrived (19372 bytes, sha256 3a328fbfd2e13f3d746ebd5dd668469796d855ecc37d1edc70cb4a136c654124). The draft it read is on no branch. Its ten pairs are taken; its five matters for the advisor are ruled in ADV-2026-12-23-12. The amendment is committed once the pair of item 3 of that ruling and the architect's line on it are in.*
