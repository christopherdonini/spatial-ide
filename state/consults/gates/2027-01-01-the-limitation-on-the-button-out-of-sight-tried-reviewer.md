TRIED - the limitation on the button out of sight: 2 pairs

REPORT PATH: state/consults/gates/2027-01-01-the-limitation-on-the-button-out-of-sight-tried-reviewer.md

Read at dcfe5ea7. The architect's F1 is right: my "both" was untrue for P1, P2 and P4. The architect's new clause is also untrue in one ordinary case (answer 2), so my pair A takes its place.

## 1. The item, whole

**The button under the line about a changed data file can be out of sight.** In the app's window on Windows, at 1366 by 768 and at 1024 by 768 with Layers and the Inspector open, the attention strip showed the line, or its beginning, and the button only after the strip was scrolled. After a save the line and its button stand in Problems, and at 1366 by 768 the button was out of sight there too until Problems was scrolled. As long as the line that asks you to check the filter and the Colour by stands, in the strip or in Problems, a save leaves out the file's time stamp, and the line comes again as item 132 says. An export is not held back: while a Colour by is set and not confirmed, a line in Export asks you to check the colours.

## 2. The clause that stopped the piece

**The architect's, part by part**
- "that the project was opened with": too narrow, not untrue. Both marks are set at the open whatever the project held. A part set newly (P1, P2, P4) whose step was not kept also leaves the time out, and the clause does not say so.
- "is still set": true. A cleared part drops out. A filter replaced by another is no longer the one opened with; if kept, the time is written. If not kept, the time is left out, and the words do not show it.
- "have not answered for it": true for one of two parts in P3.
- "with the button": true. But in P3, with the filter marked not applied, the button sends the colours alone and the filter stays unanswered.
- "by setting or changing it": **untrue for a Colour by set again.** Apply on the same column, giving the same colours, records nothing: `styleTransitions` finds the match equal. The line stays and the time is left out, though the user set it. This is ordinary in P2 and P3. The same filter applied again does record a step (`commitFilterChange`).
- Plain? No: long, and "opened with", "set" and "answered" each need explaining.

**Pair A, which I would take.** OLD (stands once):
````text
As long as you have neither pressed it nor changed or cleared both the filter and the Colour by, a save
````
NEW:
````text
As long as the line that asks you to check the filter and the Colour by stands, in the strip or in Problems, a save
````
`standing` decides the line and `leaves_time_out` the save. Both ask the same two things of the same workspace.

| Case | P1 | P2 | P3 | P4 |
|---|---|---|---|---|
| nothing done | stands, out | stands, out | stands, out | no line, written |
| button pressed | gone, written | gone, written | gone, written; filter not applied: stands, out | no button |
| part changed | gone, written | gone, written | one: stands, out; both: gone, written | - |
| part cleared | gone, written | gone, written | as changed | - |
| new part, kept | old part: stands, out | the same | - | no line, written |
| new part, not kept | stands, out | stands, out | - | line appears, out |
| same filter again | gone, written | - | colours: stands, out | - |
| same Colour by again | - | stands, out | stands, out | - |
| answer not kept | stands, out | stands, out | stands, out | as new part |

"out" = time stamp left out. A part cleared without its step being kept still counts as cleared, since nothing of it is saved. The pair fails only while an answer's reply is under way or lost: inside one round trip, for the source comment.

## 3. The other sentences

- **Title:** true for P1 to P3. P4 shows the older line about the data, and never the new line or the button. Pair A says which line is meant.
- **Strip and Problems:** carried by the tester's measurements alone, with a project that held both parts and a file that differed by time stamp only. Strip at both sizes, Problems at 1366 by 768. The sentence claims no more. For P1 and P2 the code draws the same words and button; nobody measured it.
- **"After a save the line and its button stand in Problems":** true while unanswered. There is no button in P1 while its filter is not applied, or once the session has ended.
- **"comes again as item 132 says":** true in all four with pair A.
- **"An export is not held back":** true in all four.
- **The Export line:** P1 and P4 never show it unless a new Colour by was not kept. The present words speak of "the" Colour by, as if each project had one. An unconfirmed filter gets no line in Export.

**Pair B.** OLD (stands once):
````text
while the Colour by is not confirmed
````
NEW:
````text
while a Colour by is set and not confirmed
````

## 4. Item 132 beside it

No clause is untrue for P1, P2 or P4; no pair. Two are unclear:
- "a new filter or Colour by" counts once kept, and a line says when it was not. The same Colour by applied again is not kept either, and no line says so. True only if "new" means different. I passed this in my build gate without naming it.
- "asks you to check them on the map": P4 has nothing to check and gets no such line. The item's opening limits it to saved parts, but the exceptions do not name P4.

## 5. The source comment, whole

The advisor's number is left open. It takes the place of the architect's second pair.

````text
<!-- Not the human's words: the reviewer's wording, answer 17 of state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-build-gate-reviewer.md, with two clauses worded anew in state/consults/gates/2027-01-01-the-limitation-on-the-button-out-of-sight-tried-reviewer.md, after the architect found one untrue for a project that holds only a filter or only a Colour by; ruled in ADV-____ under the human's delegation of 2026-11-13. Seen in the app's window on Windows, on a development build, with a project that held a filter and a Colour by, over a file that differed by its time stamp alone: the strip at both window sizes, Problems at 1366 by 768 alone (state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-runs-tester-report.md). Not seen: a project that holds only one of the two, and Problems at 1024 by 768. Read in the code: the line and a save ask the same two things (standing in frontends/shell/src/project/unanswered.ts, leaves_time_out in kernel/src/session_history.rs), except while the reply to an answer is under way or lost; the button is not drawn when it has nothing to send or the session has ended (besideCondition in frontends/shell/src/App.tsx); the same Colour by applied again with the same colours records no step, so the line stays (styleTransitions in frontends/shell/src/workspace/viewTransitions.ts); the line in Export is for a Colour by alone and holds nothing back (PublishControls in frontends/shell/src/publish/PublishPanel.tsx). -->
````

## 6. The same fault elsewhere

- **Part AS:** no. Its preparation says each project is saved with both. One remark on AS1: an operator who applies the same Colour by again sees the line stay with no reason given, which the row counts as a finding.
- **SKP-V0.md,** the bullet in 11.3 and the dated note: no. Both say "holds a filter" or "holds a match", each with its own step.

## What I did not establish

- Nothing was run. The same Colour by applied again is read from `applyColourBy`, `buildCategoryCases` and `styleTransitions`; no test I know of holds it after such an open. One page test would: reopen with a Colour by, apply the same column, line still there. The words are true without it.
- P1 and P2 in the window, and Problems at 1024 by 768.
- I needed no place beyond those named. The checkout's status is empty.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
