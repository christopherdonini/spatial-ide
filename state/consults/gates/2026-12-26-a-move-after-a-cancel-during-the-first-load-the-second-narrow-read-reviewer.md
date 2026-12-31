VERDICT: PASS WITH NOTES — a move after a Cancel during the first load, second narrow read at eb4491574, reviewer: texts as ruled 4 of 4; code lines changed 0; clauses of the note untrue 0; designed orders that meet the reopen condition 2, both at the edge (one needs a map shrunk to no size, one fits only inside the 120 ms wait); the comment true yes; row L4a leads to a wrong record in 1 case; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: cut/a-move-after-a-cancel-during-the-first-load-is-filled @ eb44915749b2d7c9f14926caf817317290e18b7b (range 59ad4c8ef..eb4491574)

**In short.** The commit does what the ruling orders. Nothing in it holds the merge. Two edge orders still meet my own reopen words, which I had not tried strictly enough the first time. The advisor may take the small change in point 3 or leave the words. Row L4a can record a pass for a run that never tested the order; exact words are in point 5.

## 1. The bytes
`s-01-check.mjs`, main taken at 3f1dd0d95:

| Check | Result |
|---|---|
| One commit on 59ad4c8ef, three files, tree clean, `diff --check` clean | yes |
| Note's body: 3696 bytes, 3c88e04e… | as ruled |
| Note's heading: 184 bytes, unchanged by this commit | as ruled |
| Comment's first sentence, wrapping taken out: 170 bytes, 93d8692c…, once | as ruled |
| Row L4a: 752 bytes, 62030c24…, once | as ruled |
| ADR-028 begins with main's whole file (68,586 bytes); after it come an empty line, the heading, an empty line and the body, nothing else | yes |
| The old body with the three places replaced is the new body | yes |
| The two sentences of 165 and 365 bytes have the ruling's hashes | yes |
| The walkthrough differs only in the length of the drag | yes |
| Session file: 12 changed lines, all comment lines; compiled without comments, the same hash before and after (f73ec30c…) | yes |

The script ended with exit 1, on one check of my own that no rule asks for: no new comment line over 100 columns. One line has 101. The file already has 402 lines over 101, so this is not a finding. I did not edit the check.

## 2. The three places of the note

**The sentence on a look with no geometry: true.**
| Clause | Symbol |
|---|---|
| a later view has ended the Cancel | the new block in `handleViewportChange` clears both flags and sends `candidate-fill-progress` |
| ends clean with no geometry: nothing planned | `establishFrameFromExtent` gets null, so `manager.gridFrame` stays null and the plan block does nothing |
| no size at that end: nothing planned | `shownViewport` gives null at width or height 0 |
| the line is empty | `nextResidencyStatus` gives null; the failure block is skipped for a `Completed` look with no plan |

Two corners of the limb on size do not hold to the letter. Both need a map that loses its size in the middle of a load:
- The look had passed the render budget and a batch came after the Cancel ended. The over-budget sentence then stands.
- A further view is still waiting. The end of its wait plans it, as "What changes" says.

Point 3 says why such a map is at the edge.

**"tile frame exists and no": true.** With no look holding a stream, `relinquishFill` sets `relinquishClearPending` and leaves `lastEmittedRelinquishedUntiled` false. The new block needs the second flag, so the move does not end the Cancel. With a frame, the move plans at once and does end it; the added words now leave that case out. No button is drawn there (`syncScanLiveness`).

**"Reopen": true as a description of the fault.** On the base, neither the view shown at the look's end nor the last reported view is planned, so the condition is met. See point 3 for its edges.

## 3. The whole note against the designed orders

| Order | Meets the condition |
|---|---|
| a map still moving at the look's end | no: its last reported view is planned at the wait's end |
| a wait open at the look's end | no: same |
| a fit during that wait | no: the fitted view is planned |
| no geometry | no: no frame |
| a look past the render budget | no: the plan is made for that view, though it may ask for few or no tiles |
| a second Cancel | no: "the last Cancel" |
| Apply or Clear, new load, map then made larger | no: the view shown at that end was planned |
| map made smaller, load ends, map made larger again | no: same |
| Apply refused, the earlier query issued again | no: that look's clean end plans |
| look failed or was stopped | no: not a clean end |
| session ends inside the wait | no: excluded by the words |
| **E1.** the map has a size when it reports the view, and none when the look ends | **yes, strictly read** |
| **E2.** the look ends clean inside the 120 ms wait, an Apply or a Clear inside the same wait drops the waiting view (`cancelPendingDebounce`), and the new look then fails or never starts | **yes** |

- **E1.** "Which has a size" is attached to the moment of the report. The note's own sentence on a map with no size declares this result, so a reader is not misled for long. The layout keeps the map at 480 by 320 or more from a window of 1024 by 640 up (`MAP_MIN_WIDTH_PX`, `MAP_MIN_HEIGHT_PX`, `VIEWPORT_FLOOR`). Below that, the window has to be shrunk until no map is left. Whether a minimised window gives the page a map of no size cannot be settled from this tree.
- **E2.** It needs a drag's end, the load's end and an Apply within 120 ms.

Neither blocks (AUTONOMY section 31): E2 is timing, and E1 is declared in the same note. If the advisor wants E1 and the failing form of E2 out of the words:

OLD: that look, or one that replaced it, then ends clean and leaves a tile frame;
NEW: that look, or the last of those that replaced it, then ends clean while the map has a size, and leaves a tile frame;

Checked against the table: E1 is out. E2 is out where the new look fails. It stays where the new look never starts, inside the wait only. The fault on the base still meets the words.

**Does an order that should reopen it escape?** None of the fault this note is about. One neighbour does escape: the view at the look's end is planned, and a later view, waiting at that moment, is lost. That is a move lost with a tile frame present, a different fault from this one.

**The rest of the note:** no clause became untrue beside the new places. My first table's other clauses rest on code that did not change.

## 4. The comment
**True.** `lastEmittedRelinquishedUntiled` is true only while the look that the Cancel left still runs. That look's own terminal and a reissue both clear it. "That look's clean end then plans the shown view" is the plan block in the untiled `onTerminal`. The case I had objected to, a look that failed before the move, is now outside the sentence.

**It reads as one text.** The first sentence gives the rule. "Declared …" gives the one case left out, and the last sentence says why nobody meets it. "The look's ticket round trip" refers to the same look.

## 5. Row L4a with the longer drag

**By window** (`s-03-row.mjs`; a drag of nine tenths of the map's height; the fitted view of 1,440 m carried over from my first read):

| Map | View after the drag, northing | New ground at the top | Features held after the fill, tile level `fine` |
|---|---|---|---|
| small, 480x320 | 1,200,404 to 1,201,364 | yes | 10,160 |
| the app's own, 668x712 | 1,200,634 to 1,202,169 | yes | 10,960 |
| usual, 1300x900 | 1,200,419 to 1,201,416 | yes | 10,160 |
| large, 1948x1300 | 1,200,405 to 1,201,366 | yes | 10,160 |
| very wide, 2800x1300 | 1,200,288 to 1,200,956 | no | 10,160 |

At 0.85 of the height the answers are the same. On a very wide map the first load itself fills the top. The row then still judges by its line, and nothing in it is untrue.

**Step by step:**
| Step | What a person sees |
|---|---|
| the click | "Tile filling stopped …" |
| during the drag | the sentence stays while the map moves without a pause of 120 ms; with such a pause it goes |
| after letting go | the line is empty 120 ms later; the first load goes on drawing from the bottom |
| the load's end | the view shown is planned and fills |
| at rest | "Showing all features in view. …", a sentence of a finished fill |

**The render budget: not reached with this file.** The first look and the view's tiles together hold at most 12,520 features in the shapes I tried, at about 100 vertices each: about 1.25 million without the holes, against 2,000,000 (`MAX_RESIDENT_VERTICES`). At level `medium`, if a person forgot to set `fine`, it is the same. The cover is at most 8 tiles, so the "some areas were not loaded" sentence from a cut cover does not come either. If the budget were full, the settled sentence would still say that filling has finished. Only the paused sentence would not fit the row, and this file does not bring it.

**The drag leaves the data: no.** The data reach northing 1,212,640; the highest top I computed is 1,203,448, on a tall map. West of the data's edge the map is empty if the hand drifts sideways, before and after alike.

**The load ends before the click: handled.** The first sentence is never seen, and the row says to record a miss.

**The one wrong record.** The load ends after the click, but before or during the drag. The longer drag makes this likelier. "Tile filling stopped …" turns to "Filling stopped …", and the move then fills the map as any move does. The unrepaired build does the same. The row's expected end is met, so a person records a pass although the order under test did not occur. No case leads to a right result being recorded as a fault.

OLD: If you never see *"Tile filling stopped"*, the load had ended before your click: record a miss.
NEW: If you never see *"Tile filling stopped"*, the load had ended before your click; if that sentence turns to *"Filling stopped …"* before you let go of the map, the load ended too early for this row. Record a miss in both cases.

Checked: with the fault present, the sentence turns after the map is let go, and it stays. That is still recorded as the fault, by the row's "It does not end with". A load that ends inside the 120 ms after letting go shows "Filling stopped …" for a moment only and may still pass; that is timing and needs no words.

## 6. What the earlier gates rested on
**Unchanged.** The compiled session file is the same and no test changed. All three files keep their line counts (644, 2,451 and 2,069), so no line cite moved. The two build gates' findings on the code stand. Of my first narrow read, its three findings are closed by this commit. Its two remarks that the ruling took, on clause 23 and on the drag, are closed too.

## 7. Posture
- Posture (a), docs/09: changes nothing.
- Posture (b), how the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- Posture (c), what the page may call: changes nothing.

## Findings
**Correctness:** none. **Evidence:** none.

**Documentation,** neither blocking, neither the human's wording:
1. **Row L4a:** a load that ends before or during the drag is recorded as a pass. OLD and NEW in point 5.
2. **ADR-028, "Reopen":** orders E1 and E2 meet it at the edge. These were my words, and my first report let E1 pass only on a condition that they do not state. OLD and NEW in point 3. Leaving the words as they are is also sound: E1 is declared in the note itself, and E2 can be named in the piece's record.

## Files
**Read:**
- the ruling, whole, and the commit's diff;
- in the worktree, in part: `candidateArmSession.ts`, `residencyStatus.ts`, `WorkingCanvas.tsx`, `viewportBbox.ts`, `App.tsx` (`applyFilter`), `tileGrid.ts`, the constants files, `styles.css`, `tauri.conf.json`, `fixture.rs`, Part L of the walkthrough;
- in main's reader: the list of filed gate reports and the hash of its ADR-028.

**Not read:** the worker's report and logs of this commit; my first report as filed (I worked from my own table of it); the rest of the walkthrough.

**My files,** in D:/wt-data/mc-words2-1226/r:
| File | sha256 |
|---|---|
| s-01-check.mjs | e3e598edb7ee41a3b7fadc40bf2a5725622f8602e5ee863eeac2459cee5120d1 |
| s-02-check.log | 013825968bc37b4447a1679ba19b25d096adc20deb45ba98384d1b752d3dd484 |
| s-03-row.mjs | d196e025b4dc1d6d6307c300d02300735d901db7efc8f5279e658d8e382c37d5 |
| s-04-row.log | 436c9c530bdbf66549be59ce12ed8079e1214fbddfd013a12263f0e1baa64366 |

**Departures:** one output (`residencyStatus.ts`) was longer than the tool shows; I cut it and ran it again, and did not open the saved copy. The first script loads the TypeScript package of the checkout. I changed no file of the tree, porcelain is empty, and nothing of mine runs. Time: 18:26Z to 18:31Z by the clock of my commands, then the writing.

REPORT PATH: state/consults/gates/2026-12-26-a-move-after-a-cancel-during-the-first-load-the-second-narrow-read-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it. The four files of the reader have the hashes that the report names, and the worktree is clean, by the custodian's script.**
