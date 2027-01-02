TRIED, NO VERDICT: 24 sentences in items 1 to 7; 18 true and clear as they stand, 6 touched by 5 pairs
REPORT PATH: state/consults/gates/2027-01-02-the-text-for-the-human-on-the-click-that-finds-nothing-tried-reviewer.md

Read for no branch: text.md (b4d81c6ce058…, equal), form.md (a3ee3985ad05…, equal), the sketch at ed56e93aed1bcf61e7711facaeb6d6145d701b86. "Seen" is from the test rig, never the app.

**THE FOUR PLACES**
- **"Knows" beside item 7:** a reader takes it for more than it is. Item 2 promises "everything that the file holds", without limit, and the exceptions come five items later. Item 2 should point to them: pair 1.
- **"That click clears nothing":** true in each case. `clickEffect` returns no transition and no row for the new kind before it looks at tool or pin. Navigate seen; Select, pin and selection read.
- **A click that gets neither line:** there are two, and one needs a word.
  - After the session has ended, a click gives the text of that end, also on an empty place. `clickEffect` answers this first. Items 1 and 3 are untrue there, and a user reaches it when the file changes while it is open.
  - A click on features too small to pick gives the refusal and its hint to zoom in. It found something, so items 1 to 3 are not untrue; one clause makes it clear.
  - There is no third tool, only Navigate and Select. A drag is no click.
  - Pair 5 covers both.
- **The file with no usable box column:** "almost never" is untrue for a user who works under a filter that leaves few rows. Seen, in one run:
  - New line: settled, after a pan, under a filter that still reaches the limit, and while a small filter's load runs.
  - Old line, cleared: once that load has ended, also after a pan, and under a filter that matches nothing.
  - Pair 3.

**ITEM BY ITEM**

Item 1, today (read on main)
1. "Today, when I click …": true, save after the session's end; pair 5 cures it.
2. "In Navigate …": true.
3. "The tab says this also …": true.

Item 2
1. Keeps its words: true.
2. "It comes only where …": as absolute as written, untrue for what item 7 names: pair 1.
3. "The click then does …": true. Navigate clears unless pinned, Select does nothing.

Item 3
1. "Everywhere else …": true, save after the session's end; pair 5 cures it. The line is the form's, word for word.
2. "That click clears nothing …": true.
3. The words are the advisor's: true.
4. It does not say …: true.

Item 4
1. "The new line comes where …": true. A refill for Colour by falls under "being loaded".
2. "In a file whose first load …": true, but it says less than the list, which adds that this holds even if there are no such features. A reader with a clean file would think that it does not concern them, though it is the usual case in every large file: pair 2.

Item 5
1. "Moving over loaded ground …": true.
2. "With points or lines …": true.

Item 6
1. "In one kind of file …": pair 3.
2. "There the new line comes everywhere …": true, seen.
3. "Without such a filter …": true.
4. "It goes by an open …": true, but hard for a person who is no programmer. An open that fails does not clear it, and nothing in the text says what ends a session: pair 4.
5. "None of our own sample files …": true by the form's facts. The test file also gives the old line under a filter that leaves few rows, so "behaves like it" holds.

Item 7
1. "My sentence can still be wrong …": true.
2. "It can also come on the outer part …": true. The outline and the casing are not pickable.
3. "In Select the same two lines …": true.
4. "A click that finds a feature …": true. It is the place for pair 5.
5. "The app does not wait …": true. `isPlaceWhole` only reads what the session holds.

**THE PAIRS** (each OLD stands once in text.md, counted by script)

**Pair 1,** item 2. Grounds: `isPlaceWhole` cannot see a feature outside its stored box, and rows that could not be read do not stop it.
OLD: under the filter in use. The click then does what it does today.
NEW: under the filter in use; item 7 says what it cannot know of. The click then does what it does today.

**Pair 2,** item 4. Grounds: the place is whole only once `unplaced.kind` is `answered`, whatever the count; point 5 of the list.
OLD: whose box is missing or broken and has them all; and,
NEW: whose box is missing or broken and has them all, even if there are none; and,

**Pair 3,** item 6. Grounds: `lookHoldsEveryRow` is true there once a filter leaves fewer than `UNTILED_FIRST_LOOK_ROW_LIMIT` rows, and then at every place.
OLD: In one kind of file my sentence comes almost never: a file
NEW: In one kind of file my sentence comes only under a filter that leaves few rows: a file

**Pair 4,** item 6. Grounds: `admit` and `endGeneration` both call `endViewGeneration`; the two reasons are those of `GenerationEndReason`.
OLD: It goes by an open, by a Recover that opens data, or when the session ends;
NEW: It goes when a file or a project is opened, when Recover opens data, or when the session ends because the file changed or can no longer be watched;

**Pair 5,** item 7. Grounds: `clickEffect`, its first two returns; the texts are `sessionEndedText` and `HOVER_BELOW_RESOLUTION_TEXT`.
OLD: A click that finds a feature does what it does today.
NEW: A click that finds a feature does what it does today, also where the features are too small to pick and the tab says so. Once the session has ended, a click gives neither line but the text of that end, as today.

**ITEM 8**
- It accepts what items 2 and 3 tell: fewer cases, the other line in its place, the feature kept.
- It accepts item 6 by its last clause, without naming it: in such a file without a filter, a click on nothing never clears. That is no less than item 6 tells, so no pair.
- Its last sentence goes beyond items 2, 3 and 6: it lets the piece merge. Section 7 of the form also asks, before the merge, for the human's sight of the new line in one picture of R2. Item 8 as written does not wait for that picture. Whether the picture comes with the draft, or the words alone are enough, is the advisor's to say.

**WHAT I DID NOT ESTABLISH**
- Anything in the app's window.
- A click after the session's end, with a pin, or in Select, in the App rig: read in `clickEffect`, not run.
- The sample files and the one test file: taken from the form, not opened again.
- The line stays as it was when the place fills later, as today. The text does not say so. I do not count it as misleading, since the line speaks of the last click.
- My first trial of the file with no box column stopped on a step of my own that pressed a button not there. I ran it again without that step; only the second run is told above. Scripts and logs: D:/wt-data/sketch-click-0101/text/r.
- No place beyond the order was needed.

The sketch at the end: status empty, head unchanged.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
