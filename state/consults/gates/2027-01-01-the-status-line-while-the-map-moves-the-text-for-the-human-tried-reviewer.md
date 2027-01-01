THE TEXT TRIED, at 4d371da64: clauses 29; seen in a run 14; read 9; not so 6, pairs 6; missing 3

Runs: A to D are the tester's steps in the app; "walks" are mine, in the unit-test rig, run again today with the same results and a finer count.

**1. THE CLAUSES**
- 1a keeps its words: read (`residencyStatusText`). 1b when it goes changes: seen (A).
- 2a stays over ground not loaded: seen (A, D at the base; walks). 2b goes only after a pause: seen (A, base). 2c sixty walks, real session and canvas: seen, but not in the app. **2d "790 times": not so as a person reads it.** P1.
- 3a goes at the first such view: seen (A, D at the head). 3b never stood: seen (walks, 0 of 1,259 checks). 3c same requests: seen (walks, 60 of 60).
- **4a left end empty: not so.** P2. 4b no new words: read. 4c empty for the rest of the move: read. **4d until every tile has ended: not so.** P3. 4e no upper limit: read. 4f the sentence or another comes: seen (A, D).
- 5a zoom in: seen (B). 5b planned or whole ground: seen (C). **5c small file: not so.** P4. **5d no other sentence: not so.** P5.
- 6a does not say why: read. 6b also over ground without features: read. 6c out and back, once: read (test C9). **6d "each fill": not so.** P6.
- 7a one run, Windows: seen (one run of each build). 7b after the last report: seen. 7c third of eleven: seen. 7d no picture shows it: seen (the two are identical). 7e not shown: read. 7f row AT1: read.

**Pairs**

P1. OLD: `In sixty random walks on the real session and canvas, the reviewer found it standing 790 times while a feature in the window was not loaded.`
NEW: `In sixty random walks on the real session and canvas, in a test rig and not in the app, the reviewer found it standing while a feature in the window was not loaded in 59 walks, in 384 separate stretches.`

P2. OLD: `While it is gone, the left end of the status bar is empty.`
NEW: `While it is gone, its place in the status bar is not kept: the items to its right, such as the source watch and the scale, move to the left end, and back when a sentence comes.`
(`.status-bar` is a wrapping flex row and the sentence its first item. The head's picture shows the source watch at the left edge. My gate's word "empty" was too short.)

P3. OLD: `until every tile that the new view needs has ended; the code sets no upper limit on that.`
NEW: `until every tile that the new view needs has ended, the limit on loaded geometry is reached, or I press Cancel; the code sets no upper limit on the time.`

P4. OLD: `, on a move inside ground that is already planned or whole, or in a small file whose first load held every row.`
NEW: ` or on a move inside ground that is already planned or whole. In a file whose first load held every row (fewer than 10,000), it goes as today, only once the map has paused.`
(Test C4: the sentence stays through the move; the plan then asks for tiles and takes it away.)

P5. OLD: `No other sentence goes this way.`
NEW: `Its other form, "Filling has finished for this view." with a note on rows that could not be read or placed, goes the same way; no other sentence does.`

P6. OLD: `the line was already empty during each fill.`
NEW: `today it is already gone while new tiles load after a pause, and the bar moves then too.`
(The ceiling's sentence can stand through a fill, so "each" is too wide.)

**2. THE HARD POINTS**
- **Paused:** so. The wait is 120 ms and restarts at each report. A slow unbroken drag keeps the sentence. A hand held still, or wheel turns further apart than that, end it with the move unfinished. A button reports once; a key or double click ends its short glide first.
- **790:** checks, out of 3,065 with the sentence standing; several lie in one move.
- **No upper limit:** so. The page has no time-out on a tile. The kernel limits an unused ticket (30 s) and a connection that has not started (120 s), not a running query.
- **Empty for good at rest:** never in the walks, and I find no way by reading. If the file's session ends, the strip above speaks instead.
- **Small:** the load decides: no area asked, fewer than 10,000 rows, none let go.
- **A stronger reason against:** yes, P2. The neighbours jump during the move itself, and twice on a short way out and back.

**3. WHAT A PERSON WOULD WANT TO KNOW**
1. If I say no, nothing is lost but the truth of the sentence during a move: it goes on saying "all features" over ground not loaded until the map pauses, as today.
2. I could ask for words in that place, which would also keep the neighbours from jumping to the left end; that takes a sentence of mine, a new state of the line, tests, an amended form and new gates.
3. The count of loaded features goes and comes with the sentence, since both are one line.

**4. ITEM 8**
Not all. It leaves out the moving neighbours, the other form (P5) and the documents: a note appended to ADR-028, the comment at limitation 130, row AT1 and the suite's README. The plain look goes with the sentence and needs no word. The ADR note is the one to name, since an ADR's text is the human's.
OLD: `I accept that my sentence goes earlier and that the line is empty meanwhile.`
NEW: `I accept that my sentence, in both its forms, goes earlier, that nothing stands in for it meanwhile and that its neighbours move. The note appended to ADR-028, the comment at limitation 130 and row AT1 go with it.`
This pair is beyond the six of items 1 to 7.

**NOT ESTABLISHED**
- How the jump of the neighbours looks in motion; I have the CSS and one picture. Nor how a narrow window wraps the row.
- What a screen reader says when the sentence goes and comes.
- Whether the human has already seen the ADR note; ADV-2027-01-01-66 rules its words, and I did not look beyond the folders named.

The checkout is at 4d371da64 with an empty status; my probe file is removed. Nothing of mine runs.

REPORT PATH: state/consults/gates/2027-01-01-the-status-line-while-the-map-moves-the-text-for-the-human-tried-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
