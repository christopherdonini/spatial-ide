REPEATED PICK RUN: exit 0, correction rounds 3; points at one place: every id yes, twice yes, ordinary pick after same; lines crossing: every id yes, twice yes, ordinary pick after same; polygons overlapping: every id yes, twice yes, ordinary pick after same; picture unchanged yes; deck 9.3.9; web view 159.0.4402.72; processes stopped yes; floors held yes

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5), taken from my agent definition. No model override. No context handoff.

Four failure classes, as they apply to this harness:
1. The harness uses the interface the product exposes. The page uses the product's own buildLayers, OffsetFrame, toResolvedDrawParams, batchForLayerId, pickingRadiusFor and Deck/OrthographicView options, and runs in the app's own WebView2. It does not use the app's page, its kernel or WorkingCanvas. pickMultipleObjects is not called by the product today, so that call is hypothetical use of the same Deck.
2. Every result claim below points to a log that exists: t-05-run.log in D:/wt-data/pickrep-1222/logs.
3. Operator-facing lines describe this commit, 5fb5612fe0f093d82725e4cde5b64c31dc4f302b, with two untracked probe files.
4. Each measurement reaches its assertion. This run asserts nothing, and every case printed its lines through step 7 and its END line.

No time was measured and no speed is claimed. No usage figures are at hand.

**Table (full run t-05; run 1 and run 2 are identical line for line, checked by script)**

Every case is called with a depth of 10 unless the Depth column says otherwise. "Ordinary pick" means pickObject, "multi" means pickMultipleObjects, and a pixel is given as x,y.

| Case | What was at the first pixel (400,300) | Ordinary pick | Multi (twice, same both times) | Depth |
|---|---|---|---|---|
| P2 | 2 points in 1 batch (101,102) | 102 | 2: 102, 101 | 10 |
| P2b | 2 points in 2 batches (201 in shA, 202 in shB) | 202 (shB) | 2: 202, 201 | 10 |
| P5 | 5 points (501..505) | 505 | 5: 505..501 | 10 |
| P20d10 | 20 points (2001..2020) | 2020 | 10: 2020..2011 | 10 |
| P20d30 | 20 points | 2020 | 20: 2020..2001 | 30 |
| PA | 3 points (701..703) | 703 | 3: 703, 702, 701 | 10 |
| L2 | 2 crossing lines, 1 batch, radius 4 | 302 | 2: 302, 301 | 10 |
| L2r0 | same, radius 0 | 302 | 2: 302, 301 | 10 |
| L2b | 2 lines in 2 batches, radius 4 | 312 (shB) | 2: 312, 311 | 10 |
| L2br0 | same, radius 0 | 312 (shB) | 2: 312, 311 | 10 |
| G2 | 2 overlapping polygons, 1 batch | 402 | 2: 402, 401 | 10 |
| G2b | same, 2 batches | 412 (shB) | 2: 412, 411 | 10 |
| G2o | G2 with outline width 2 (the outline layer is not pickable) | 422 | 2: 422, 421 | 10 |
| GM | 1 feature (id 5001) with 2 overlapping parts, plus feature 5002 lying below it | 5001 (part 1) | 2 objects, both id 5001 (parts 1 and 0) | 10 |

In every case, step 4 (ordinary pick again) equalled step 1. The step 5 pick at the lone-feature pixel gave that feature's id in every case that has one: 103, 203, 599, 2099 (P20 cases), 301, 311, 401, 411, 421 and 5002. PA has no second pixel, so it prints "none".

**Case lines (whole, from t-05-run.log, run 1 only)**

Run 2's lines are identical to these except for the run number, and they are in the log. The leading `PICKREP|` is trimmed from each line below, and the hashes are the full 64 hex digits with the `800x600:` prefix removed. The `|7 console` lines read n=0 in every case.

```
P2|0|setup|pixelFirst=400,300|pixelSecond=600,300|canvasCss=800,600|canvasBuffer=800,600|dpr=1|depth=10|radius=none|deckPickingRadiusProp=unset|visibility=visible|viewportSize=800,600|glDrawingBuffer=800,600|pickingFbo=null|windowInner=1280,800|sizeWaitFrames=1|layers=shA:0
P2|1|1 pickObject|shA:0:1:id102
P2|1|2 pickMultipleObjects depth=10|n=2 [shA:0:1:id102 ; shA:0:0:id101]
P2|1|3 pickMultipleObjects again|n=2 [shA:0:1:id102 ; shA:0:0:id101]
P2|1|4 pickObject again|shA:0:1:id102|equalsStep1=true
P2|1|5 pickObject second pixel|shA:0:2:id103
P2|1|6 picture|before=91220167eb5270a520d4c9ee85a64742f165c404c404233d29231c2e6f206e39|after=91220167eb5270a520d4c9ee85a64742f165c404c404233d29231c2e6f206e39|same=true
P2|1|7 console|n=0
P2|END|
P2b|0|setup|(as P2, layers=shA:0,shB:0)
P2b|1|1 pickObject|shB:0:0:id202
P2b|1|2 pickMultipleObjects depth=10|n=2 [shB:0:0:id202 ; shA:0:0:id201]
P2b|1|3 pickMultipleObjects again|n=2 [shB:0:0:id202 ; shA:0:0:id201]
P2b|1|4 pickObject again|shB:0:0:id202|equalsStep1=true
P2b|1|5 pickObject second pixel|shA:0:1:id203
P2b|1|6 picture|same=true (hash 91220167eb52..., the same as P2)
P2b|1|7 console|n=0
P2b|END|
P5|1|1 pickObject|shA:0:4:id505
P5|1|2 pickMultipleObjects depth=10|n=5 [shA:0:4:id505 ; shA:0:3:id504 ; shA:0:2:id503 ; shA:0:1:id502 ; shA:0:0:id501]
P5|1|3 pickMultipleObjects again|n=5 [same five, same order]
P5|1|4 pickObject again|shA:0:4:id505|equalsStep1=true
P5|1|5 pickObject second pixel|shA:0:5:id599
P5|1|6 picture|before=after=ddd14c4ac7ba9184e4540ff4894ae59957d3ce91d5991d05e1ee85c96f962c09|same=true
P20d10|1|1 pickObject|shA:0:19:id2020
P20d10|1|2 pickMultipleObjects depth=10|n=10 [shA:0:19:id2020 ; shA:0:18:id2019 ; ... ; shA:0:10:id2011]
P20d10|1|3 pickMultipleObjects again|n=10 [same ten, same order]
P20d10|1|4 pickObject again|shA:0:19:id2020|equalsStep1=true
P20d10|1|5 pickObject second pixel|shA:0:20:id2099
P20d10|1|6 picture|before=after=a3e42d68f2d0afd0876098e299b4ad9cf0d8725b93451b2e0788f3bcc26910bf|same=true
P20d30|1|1 pickObject|shA:0:19:id2020
P20d30|1|2 pickMultipleObjects depth=30|n=20 [shA:0:19:id2020 ; ... ; shA:0:0:id2001, all twenty in descending order]
P20d30|1|3 pickMultipleObjects again|n=20 [same twenty, same order]
P20d30|1|4 pickObject again|shA:0:19:id2020|equalsStep1=true
P20d30|1|5 pickObject second pixel|shA:0:20:id2099
P20d30|1|6 picture|same=true (hash a3e42d68..., the same as P20d10)
PA|1|1 pickObject|shA:0:2:id703
PA|1|2 pickMultipleObjects depth=10|n=3 [shA:0:2:id703 ; shA:0:1:id702 ; shA:0:0:id701]
PA|1|3 pickMultipleObjects again|n=3 [same]
PA|1|4 pickObject again|shA:0:2:id703|equalsStep1=true
PA|1|5 pickObject second pixel|none
PA|1|6 picture|before=after=4ee31948a657096c5d25bdd8a6976de77a462d69547ee652ef199869219b1d31|same=true
L2|0|setup|...|radius=4|deckPickingRadiusProp=4|...|layers=shA:0
L2|1|1 pickObject|shA:0:1:id302
L2|1|2 pickMultipleObjects depth=10|n=2 [shA:0:1:id302 ; shA:0:0:id301]
L2|1|3 pickMultipleObjects again|n=2 [shA:0:1:id302 ; shA:0:0:id301]
L2|1|4 pickObject again|shA:0:1:id302|equalsStep1=true
L2|1|5 pickObject second pixel|shA:0:0:id301
L2|1|6 picture|before=after=ffc999d2886c2d368a74f9bc82ed10c8efbbe352a1e1d2a345bec3578b49314b|same=true
L2r0|1|1 pickObject|shA:0:1:id302
L2r0|1|2 pickMultipleObjects depth=10|n=2 [shA:0:1:id302 ; shA:0:0:id301]
L2r0|1|3 pickMultipleObjects again|n=2 [same]
L2r0|1|4 pickObject again|shA:0:1:id302|equalsStep1=true
L2r0|1|5 pickObject second pixel|shA:0:0:id301
L2r0|1|6 picture|same=true (hash ffc999d2..., the same as L2)
L2b|1|1 pickObject|shB:0:0:id312
L2b|1|2 pickMultipleObjects depth=10|n=2 [shB:0:0:id312 ; shA:0:0:id311]
L2b|1|3 pickMultipleObjects again|n=2 [same]
L2b|1|4 pickObject again|shB:0:0:id312|equalsStep1=true
L2b|1|5 pickObject second pixel|shA:0:0:id311
L2b|1|6 picture|same=true (hash ffc999d2..., the same as L2)
L2br0|1|1 pickObject|shB:0:0:id312
L2br0|1|2 pickMultipleObjects depth=10|n=2 [shB:0:0:id312 ; shA:0:0:id311]
L2br0|1|3 pickMultipleObjects again|n=2 [same]
L2br0|1|4 pickObject again|shB:0:0:id312|equalsStep1=true
L2br0|1|5 pickObject second pixel|shA:0:0:id311
L2br0|1|6 picture|same=true (hash ffc999d2..., the same as L2)
G2|1|1 pickObject|shA:0:1:id402
G2|1|2 pickMultipleObjects depth=10|n=2 [shA:0:1:id402 ; shA:0:0:id401]
G2|1|3 pickMultipleObjects again|n=2 [same]
G2|1|4 pickObject again|shA:0:1:id402|equalsStep1=true
G2|1|5 pickObject second pixel|shA:0:0:id401
G2|1|6 picture|before=after=e96cb65ee60c1fcfd7b544b4f0b6abb53f766aa5f046d9905615ce9c13a81def|same=true
G2b|1|1 pickObject|shB:0:0:id412
G2b|1|2 pickMultipleObjects depth=10|n=2 [shB:0:0:id412 ; shA:0:0:id411]
G2b|1|3 pickMultipleObjects again|n=2 [same]
G2b|1|4 pickObject again|shB:0:0:id412|equalsStep1=true
G2b|1|5 pickObject second pixel|shA:0:0:id411
G2b|1|6 picture|same=true (hash e96cb65e..., the same as G2)
G2o|0|setup|...|layers=shA:0,shA:0-outline(not pickable)
G2o|1|1 pickObject|shA:0:1:id422
G2o|1|2 pickMultipleObjects depth=10|n=2 [shA:0:1:id422 ; shA:0:0:id421]
G2o|1|3 pickMultipleObjects again|n=2 [same]
G2o|1|4 pickObject again|shA:0:1:id422|equalsStep1=true
G2o|1|5 pickObject second pixel|shA:0:0:id421
G2o|1|6 picture|before=after=51e5dc14b6b64ee62f9d9f77c57d5d8b97a67ca40e3e4986601721044c46244e|same=true
GM|0|setup|pixelFirst=400,300|pixelSecond=400,420|...|layers=shA:0
GM|1|1 pickObject|shA:0:1:id5001
GM|1|2 pickMultipleObjects depth=10|n=2 [shA:0:1:id5001 ; shA:0:0:id5001]
GM|1|3 pickMultipleObjects again|n=2 [shA:0:1:id5001 ; shA:0:0:id5001]
GM|1|4 pickObject again|shA:0:1:id5001|equalsStep1=true
GM|1|5 pickObject second pixel|shA:0:2:id5002
GM|1|6 picture|before=after=b79a3c22ca48b5839469dd0cb2490f44cad3e2ec26f4f9d0dabe7865e24935fc|same=true
```

The compact forms above (`same`, `[same]`, `...`) are my abbreviations of lines that repeat exactly in the log. The setup line of each case holds pixels, depth, radius, layer ids, and the sizes in the setup rows. The unabridged lines are in t-05-run.log. I did not byte-copy the lines into this report.

**What surprised me**
- Within one layer the order is last-drawn first: the highest index comes first, descending. Across layers the later layer comes first (shB before shA). The same holds for points, lines and polygons.
- With the drawing buffer at its 300x150 default, the line cases gave one object, not two. With the buffer at 800x600 they give both. The first run (t-02) hit this: the buffer was 300x150 against an 800x600 CSS box, and I did not know why, so I added a wait for the buffer size in correction round 3. Points and polygons did not change between runs t-02 and t-05, so only the line cases differ.
- The radius of 0 and the product's radius of 4 gave identical results for the crossing lines.
- GM returned the same feature id twice, once per part, so a part count and a feature count differ in the output (2 objects, 1 feature).
- A 404 error from the web view's console during the page load: its URL was not captured (the response listener I added missed it), so I cannot say what it was. No page console lines came from inside the cases.
- `pickingFbo=null` in the setup line: my read of the picker's private field name returned nothing. The size shown is not known, and I did not follow it up.

**The mechanism (a reading, from `@deck.gl/core` 9.3.9 `deck.js` and `deck-picker.js`)**
- pickMultipleObjects sets `opts.depth = opts.depth || 10` and runs the same internal pick as pickObject, with that depth.
- In `_pickClosestObject`, each iteration draws the picking pass and finds the nearest colour in the rect. If the depth is not yet used up, it calls `disablePickingIndex` on the found object and loops again, so objects below the first are revealed in turn.
- After the loop, `restorePickingColors` is called for each affected layer. That is why the ordinary pick after the repeated pick still returns the top object.
- The loop stops when no object is found, so the result is capped by the depth (10 of 20 points at depth 10).
- pickObject given no radius passes radius 0. The Deck's `pickingRadius` prop is not used by direct pickObject or pickMultipleObjects calls, so the product passes the radius explicitly.

**What the run does not show**
- Batches are made by hand, not decoded from a file opened in the app.
- It uses one window size (800x600 canvas, dpr 1, window 1280x800) and one zoom.
- Nothing is timed.
- It does not show a pick through WorkingCanvas's own pickCandidateAt, hover or tap handlers, or a pan or zoom between picks.
- The picture check is a hash of one frame before and one after, taken inside the Deck's own render callback, as the product's capturePixels does. It needed no Deck property the product does not set.
- The app's own page and kernel took no part; the dev page replaced the app's page.

**Files (untracked, in D:/wt/leads-ab-1222/frontends/shell unless stated)**
- Not inlined in this report. `pick-probe.html`: 384 bytes, sha256 894a7d815d1c8cb464616ed3c3e53123ea79ac0b26fab0e248418b7a6f686a55.
- Not inlined in this report. `src/pickProbe.probe.ts`: 13177 bytes, sha256 727199e3ac46f4b08557f1b380826f6f78b4f04e41f3546c0c93831e5dff9630.
- Not inlined in this report. `D:/wt-data/pickrep-1222/logs/drive.mjs`: 8079 bytes, sha256 e2a5986545d6b95d3cbf838f5e442d4dc845e521f43cccfa7b5e1650e440d9e3.
- The two files carry no copyright line. The full text of all three is on disk at those paths.

**Typecheck:** `npx tsc --noEmit -p .` in its own hold (m-01): rc 0, empty log. The later edits (round 1 diagnostics, round 3 wait loop) were not type-checked.

**Correction rounds (of a possible 4)**
1. After t-02 (all cases ran but the line cases gave one object): the setup line gave the same buffer size as a 300x150 canvas against an 800x600 CSS box. Added to the setup line: visibility, viewport size, the GL drawing-buffer size, the window size, and a read of the picker's FBO. Added to drive.mjs a listener for responses with status 400 or more.
2. t-03 failed: the page never became ready within 60 s. Added to drive.mjs a 2-attempt wait (20 s, then a second goto and 40 s), with the url, pages and console printed on a miss. The retry is in the driver only. t-04 (attempt 1 ready) gave the same picks as t-02 but with the buffer still 300x150.
3. Added to the page a wait of up to 60 x 50 ms for the canvas's own drawing buffer to reach 800x600 before picking. t-05: sizeWaitFrames=1, buffer 800x600, the run reported above.

**Hold lines, times, exit codes (all five holds got a hold line and a release line: cores 0-15, affinity FFFF; no exit 96 to 99)**
- m-01 tsc: rc 0. m-02 and t-02: exit 0, 14 cases, the 300x150 buffer. m-03 and t-03: exit 1, the page-ready timeout, no case ran. m-04 and t-04: exit 0, buffer still 300x150. m-05 and t-05: exit 0, the reported run.
- Wall times were not measured. The first command ran at 2026-12-22T14:11:13Z and the last check at 14:18:35Z by `date -u`.

**Steps 1 and 4**
- Step 1: HEAD 5fb5612fe0f093d82725e4cde5b64c31dc4f302b. Porcelain showed only the two named leadsAB and leadC probe test files. Both floors held. No spatial-ide-shell.exe, and nothing on 5180 or 9223.
- Step 4: HEAD 5fb5612fe0f093d82725e4cde5b64c31dc4f302b. Porcelain: those two plus pick-probe.html and src/pickProbe.probe.ts. Both floors held ("/c above floor", "/d above floor"). tasklist shows 0 spatial-ide-shell.exe, and 0 listeners on 5180 and 9223.
- The driver's own checks after stopping, from t-05: shellProcs=0, listen5180=0, listen9223=0.

**Log folder, listed by name only:** before 2283 names, after 2284 (t-05). The one new name is `session-1797949087.log`, and 0 names are gone. It is the session log of the app launched in this run. I opened nothing in the folder, copied nothing and removed nothing. Earlier runs added one name each (2280, 2281, 2282, 2283 before runs t-02, t-03, t-04, t-05).

**Audit log:** the driver reported `AUDIT|file exists=false` for D:/wt-data/pickrep-1222/audit/publish.jsonl. No output named an audit log line and none referred to a file under the profile.

**Processes stopped (t-05):** the app (pid 55636) with 6 msedgewebview2.exe descendants, and the dev server (pid 65344) with node, cmd, node and esbuild descendants, all listed by name before `taskkill /T /F` on the parent pid. The earlier runs stopped theirs the same way.

**Choices I made where the brief left one**
- One new Deck and canvas per case. The canvas is 800x600 CSS at zoom 2 (4 px per world unit), target at the frame origin, and the pixel is `viewport.project` then `Math.round`.
- The lone-feature pixel for step 5 is (50,0) for points, (25,0) for lines, (-8,0) for polygons, and (0,-30) below the overlap for GM, which I read as "below" on screen. P5 and P20 each have one extra lone point at (50,0) (ids 599 and 2099), so their batches hold 6 and 21 points. PA has no lone feature (step 5 prints "none").
- Depth 10 where "the declared depth" was not named, which is deck's own default. L2 and L2b run at the product's radius 4 (the Deck's `pickingRadius` prop set to 4 as the product does for lines) and again at radius 0 (L2r0, L2br0). The radius is passed in each pick call because direct calls do not read the prop.
- Runs 1 and 2 are two repeats on the same Deck. The hash is read in the render callback before step 1 and after step 5 of each run.
- Console capture is in the page itself (wrappers on console.warn and console.error, plus window error and unhandledrejection), drained per run. The driver also records page console messages for the whole page.
- The app was started with `windowHide: true` as the e2e launcher does, but the page reported visibility=visible and a window 1280x800.
- The app was started with `LOCALAPPDATA` set to the run folder's `store`, taken from the brief's hold line, not through `launchEnv`, so its store is `store` in the run folder.
- Opened but did not copy: deck's `deck.js`, `deck-picker.js`. I did not check the web view version file; the version is from the browser handle over CDP and the user agent (Edg/159).

REPORT PATH: state/consults/2026-12-22-the-renderers-repeated-pick-with-the-projects-layers-one-run-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: the report whole as it arrived, its lines without the two-space indent the message frame adds (17502 bytes, sha256 4d93598697bb21a7d7bb91bb8e2594e4a5f612d9e08e9a42ec45eb4bfeacde6a). The brief asked for each case's lines whole and for the files whole; the report shortens the lines and leaves the files out. So they are filed beside it: every printed line of the reported run, byte for byte, and after them the line cases of the first run (`state/consults/2026-12-22-the-renderers-repeated-pick-with-the-projects-layers-one-run-run-lines.txt`); the page's script, its line ends made LF (`state/consults/2026-12-22-the-renderers-repeated-pick-with-the-projects-layers-one-run-page-script-as-run.ts.txt`). The driver is not filed, since it builds the path of a folder under the profile; its sha256 is in the report. Checked by the custodian by script against the run's log: both runs of each case print the same lines; all 28 ordinary picks after the repeated pick equal the first; all 28 pictures are unchanged. A caution on correction round 3: the first run gave one line, not two, at each crossing. The tester changed the page to wait until the drawing buffer had the canvas's size, and the crossings then gave both. That is a repair of the instrument and is named as such, but it also shows that a pick over lines is sensitive to a drawing buffer smaller than the canvas; whether the app can ever be in that state was not looked at.
