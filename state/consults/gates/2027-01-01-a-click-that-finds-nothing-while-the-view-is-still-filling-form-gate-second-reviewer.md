VERDICT: PASS WITH NOTES - the click that finds nothing, corrected form, second read, reviewer: limitation 130 true; the sentence of pair 32 true; my blocking finding closed; T-9 under the new M-12 shows its name; the parts add up to 820 yes; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read: form.md (616d98dc9af8…, equal) for no branch; sketch at ed56e93aed1bcf61e7711facaeb6d6145d701b86, its diff's hash equal to the form's. "Seen" means that I ran it in the test rig, never in the app.

**1. Limitation 130: every clause holds, and it needs no pair.**
- **First load brings every row.** Seen: new line while it runs (a filter's load, and a refill for Colour by); old line after it, with tiles in flight, and after a pan to new ground.
- **First load does not bring every row.** Seen: old line on a tile that ended; new line on its open neighbour; new line at a tile cut short by a lost unplaced row's request. The others (cut, failed, over the limit) are by reading the sheet.
- **No usable box column, 10,000 rows or more.** Seen at the form gate, not run again; the lines it rests on have not changed.

The four in particular:
- **"Only until that load has ended" beside the mark: holds.** Seen: whole first look, then a tile's batch with the same two rows, then a click before any frame. Old line, cleared, one row. The same after a pan to new ground. By reading: in `ingestTileBatch` such a batch has no new vertices, so nothing is let go and nothing is admitted.
- **Pair 32: true.** Seen three ways:
  - The first look's second batch and its end, clicked before the frame: new line, feature kept. After the frame: old line.
  - A large file, a loaded tile, a neighbour's batch not drawn yet: new line on the loaded tile; old line after the frame.
  - A refill that keeps the camera: new line after its end, until the frame.
  
  "Only" still stands: the later sentence says "also" and "in every file", so it opens the one exception. A file with a single batch draws it at once on a first open, but a refill brings the moment there too, so "every file" holds.
- **"Otherwise": leaves out no case of 2.2 that a user can reach.** By reading, row by row. A filter refused twice and a refill fall under it, since the map then does not keep the rows. Past the tile bound is a guard. The ended session has its own text and is named for the comment.
- **Under a filter: nothing untrue.** Seen on a large file with a filter that leaves few rows: new line while it loads, old line after it, also after a pan. By reading: a filter that matches nothing gives the old line, rightly.

**2. The mark: both true.** Seen in the canvas rig, with the prop answering "whole" so that only the mark speaks:
- A batch that admitted 0 rows and let one tile go: new kind; after the frame `nothing`.
- `clearTile`, a plan that let a tile go, `clearAllTiles`: `nothing`, so no mark.

No test has to hold the first. Without the mark there, the residency still answers "not known", because the entry is gone or a row is lost. Only an extra safety would be lost. The sentence in 4.1 is enough.

**3. The new M-12: yes, seen.** T-9 is red at all three members: the line, the inspected feature and the row. That is what its name says.

**4. P-10: each red shows its case. All four seen.**
- (i) red at "a tile with no entry"; (ii) and (iv) go red too, as the form says. Same cause: the canvas is not asked.
- (ii), (iii) and (iv) each turn their own line alone.
- No case is red for another case's reason. The change of (iv) also turns three lines of P-5 red, since that test's look ends at its limit. That is harmless.

**5. The other tests.** Seen by me where marked; the rest by the sheet and by reading.
- T-3: yes; only its words changed.
- T-5, T-7: yes; the second looks are now read by name.
- T-10: yes; M-13 at the two kinds that are widened, M-14 at all three.
- T-11: yes; its change is enough proof.
- P-1: yes, seen under both changes, at the first and at the last tap.
- P-2, P-3, P-4, P-6: yes.
- P-5: yes, each condition at its own line alone; "lost" seen.
- P-7: yes by the sheet, by assertion at all three places. A weaker change of mine gave only a TypeError, so the form's own change is the one to use.
- P-8: yes; its set-up first shows that the next canvas is told "whole".
- P-9: yes, seen.

Where the base gives a TypeError (T-11, P-5, P-7, P-8, P-10) the proof by the change is enough for each. Every one fails by an assertion with its own name.

**6. The size.** My own count: 70 product code, 37 comments (23 in product files, 14 in tests), 325 test code, 33 blank; 465 in all, 97 outside tests. It agrees with pair 24. The sheet gives the total and the files, not the kinds. 80 + 55 + 350 + 40 + 265 + 30 = 820. The custodian's mend is needed: with "among these" the sum is 780. I see one figure otherwise, the comments: N3.

**7. Pairs 36 and 8: true, both.** The head on main calls the marked strings placeholders and the twelve unmarked the human's yes. The new sentence takes the new line out of the twelve and says whose words it is. Main has two marked lines that begin "Last click"; the new one has no mark, so item 94's comment stays true.

**8. The architect's findings.**
- F4: met. Both parts are in limitation 130, the second in other words that hold.
- F6: met. What R2 and R3 prove is said, and both stops are in section 7.
- F7: met. P-10 has its four cases.

**9. My findings of the gate.**
- F1 (blocking): closed, by the words tried in answer 1.
- F2: closed, in section 5 and in two rows of 2.4.
- F3: closed, in section 6 and AV1.
- F4: closed.
- F5: closed, and seen.
- F6: closed.
- F7: closed.
- F8: closed.
- F9: closed.

**10. Contradictions.** Two, both in the list for the human: N1 and N2. Points 1 to 6 and 8 to 10 are true as they stand, save the clause that N2 adds to point 2. I found no other.

**11. Posture.**
(a) docs/09: changes nothing. Nothing new is read, kept, sent or logged.
(b) How the data plane admits a consumer: changes nothing. No new ticket, stream or consumer.
(c) What the page may call: changes nothing. It is an answer inside the page; no command is added.

**FINDINGS** (none blocks)

**N1. Correctness, does not block, wording alone. Not the human's wording.** Point 7 of the list at the end of section 8 names one exception, and point 4 names a second. Seen: after a drag to new ground, a loaded tile gave the new line while a neighbour's batch waited for its frame. It does not block because it is a note for the advisor's text, which is not written yet, and point 4 beside it tells the case rightly.
OLD: 7. Moving over loaded ground does not bring the new line, unless data was let go to make room.
NEW: 7. Moving over loaded ground does not bring the new line, save for the moment of point 4, or where data was let go to make room.

| Clause | Code |
|---|---|
| The moment of point 4 | `pushTileBatch` sets the mark, `render()` takes it back; one mark for the whole map |
| Data let go | no entry for the tile, or `unplacedRowLost` |

**N2. Documentation, does not block, wording alone.** ADV-2027-01-01-97 item 5 puts a polygon's outline and a line's casing into the text for the human, in one clause. The form names them in 2.2, but the list does not have them.
OLD: There the old line can still be wrong, as today.
NEW: There the old line can still be wrong, as today. The old line can also come on the outer part of a polygon's outline or of a line's casing: they are drawn, and a click does not find them, as today.

| Clause | Code |
|---|---|
| Drawn, and not found | `buildLayers`: the outline and the casing are not pickable |
| The outer part | inside it the fill, or the line with its reach of 5 pixels, is picked |

**N3. Evidence, does not block, a figure.** The comment ceiling does not fit what section 7 itself counts in it. Room is 55 less 37, that is 18, for the head of `FeatureTab.tsx` and the reds recorded beside the tests. There are 21 new tests. One line each already passes 18, and the custom in `App.viewShown.test.tsx` is mostly two lines for each test, so about 42. The worker would reach the stop on a near ceiling for lines that the form orders. The other parts look fair. Three pairs, with a new sum of 850:
OLD: **Ceiling: 18 files and 820 lines,**
NEW: **Ceiling: 18 files and 850 lines,**
OLD: 55 of comments
NEW: 85 of comments
OLD: 18 for comments (the head
NEW: 48 for comments (the head
If the advisor keeps 820, the form should say instead that the reds stand in the build's report and not beside the tests.

**TO THE ADVISOR, in one place**
- Limitation 130 with pair 32: true as it stands, no pair from this read.
- Pair 36: true as it stands.
- Pair 37: true as it stands.
- Pairs 25 to 27: N3, three pairs, or 820 with the reds in the report only.
- N1 and N2: one pair each for the list that the text to the human follows.

**WHAT I DID NOT ESTABLISH**
- Anything in the app's window, and how long the mark stands there.
- deck's gap of one frame after `render()`: by its source only, at the gate.
- The file with no usable box column was not run again on this head.
- The changes of T-1 to T-8, T-10, T-11, P-2 to P-4, P-6 and P-8, and `tsc`: taken from the sheet, not run by me.
- Whether the suite's 265 and the documents' 30 lines are enough: both are estimates.
- In my first set of trials two stopped on batches the rig does not accept, one in the App rig twice and one in the canvas rig, and the refill trial did not start a refill. I wrote them anew as further scripts; only those results are told above. They are `trial.mjs`, `trial2.mjs`, `trial3.mjs` and `mut2.mjs` in D:/wt-data/sketch-click-0101/read2/r.
- No place beyond the order was needed.

**The sketch at the end:** head unchanged, status empty, the hash of its diff the same as before.

REPORT PATH: state/consults/gates/2027-01-01-a-click-that-finds-nothing-while-the-view-is-still-filling-form-gate-second-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
