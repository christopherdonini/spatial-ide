TRIED at b3abb2063: the same Colour by applied again counts no; two notices, the line once yes, red without the ordinal test yes; an unsaved answer is lost at an open without a question a yes, b yes, c yes, d yes; the line comes again yes.

REPORT PATH: state/consults/gates/2027-01-01-an-unsaved-answer-and-the-same-colour-by-tried-reviewer.md

## 1. The tries

One file of page tests through the real App, 32 of 32 pass. It is removed; its text is `D:/wt-data/button-0101/r/zzTryButton.test.tsx.txt`. Projects: F holds a filter alone, C a Colour by alone, FC both. Each is opened over a file whose time stamp differs, and the line and its button stand first. The host is a stand-in: it replies with the saved project and the named difference.

| Try | Set-up | Done | Seen |
|---|---|---|---|
| 1 | C, FC | the same Colour by applied, same values and colours, twice | no step; line and button stay; no line says that it did not count |
| 1 | C, FC | the same, one more value found | one step; C: line gone, FC: line stays for the filter |
| 1 | C | the same values, where the project had saved other colours | one step; line gone |
| 1 | F, FC | the same filter applied again | one filter step; F: line gone, FC: line stays for the colours |
| 2 | F, C, FC | a second notice at the reopen (the saved view does not apply), then Save | two notices; the line once, under the one about the data |
| 2 | the same, `ordinal !== 0` out of `besideCondition` | the same | red in all three: the line stands under both notices. The five tests in `App.unanswered.test.tsx` stay green. Put back |
| 3a | F, C, FC | button, answer kept, no save, open another file | no question, the open is sent. First project again: line and button stand |
| 3b | F, C, FC | the same, open another project | as 3a |
| 3c | F, C, FC | the same, open the same project | no question; line and button stand again |
| 3d | F, C, FC | the same, Recover from the start's list | no question, the recover is sent. First project again: line and button stand |
| 3e | F, C, FC | as 3a, with a filter changed as well | the question comes, nothing is sent |
| 3e+ | FC | as 3a, with One colour as well | the question comes, nothing is sent |
| 4 | F | the same filter applied again, or cleared and set again; no save; another file | no question; the line stands at the next open |
| 5 | FC | answer not saved, another file, the project again; it offers the two steps back and they are recovered | line and button still stand: a recovered answer is no answer |

Changed line of try 2, `frontends/shell/src/App.tsx`:
````text
-    if (route !== "reopen-notice" || ordinal !== 0 || !standing(unanswered, dataset, activeFilter, style.fillMatch)) return null;
+    if (route !== "reopen-notice" || !standing(unanswered, dataset, activeFilter, style.fillMatch)) return null;
````

## 2. The clause of -92: item 136 alone

Item 132 stays as it is. It already says that the line comes until you have answered and saved. What the list lacks is that no question comes, and item 76 sends the reader to 136 for that.

**Pair 1.** OLD (stands once):
````text
It does not look at the selection or at where the map stands.
````
NEW:
````text
Nor does it ask about an answer to the line on a changed data file (item 132) that is not saved and left the filter and the style as they were: after the open that answer is gone, and the line comes again as that item says. It does not look at the selection or at where the map stands.
````

| Clause | Tried on |
|---|---|
| does not ask, answer not saved | 3a to 3d, F, C and FC |
| left the filter and the style as they were | 3e and 3e+: with a change of either, it asks |
| "an answer", not "the button" | 4: the same filter applied again counts as an answer (ADV-2027-01-01-64) and is not asked about either |
| that answer is gone | 3a to 3d; 5: recovered, it still does not count |
| the line comes again as that item says | 3a to 3d. That the file still differs for the host is by reading: without a save the project's file is not written. "As that item says" carries the case of a file with no time stamp |

**Pair 2, the comment under item 136.** OLD (stands once):
````text
Its last three sentences are the reviewer's, ruled in ADV-2027-01-01-32 (item 4)
````
NEW:
````text
Its sentence on an answer that is not saved is the reviewer's, ruled in ADV-____: an answer records steps and changes no value of the view (answerSteps in frontends/shell/src/project/unanswered.ts), so holdsUnsavedChanges finds no change. It was tried in page tests that were not kept, with a project that holds a filter, a Colour by or both, for an open of another file, of another project and of the same one, and for a Recover from the start's list (state/consults/gates/2027-01-01-an-unsaved-answer-and-the-same-colour-by-tried-reviewer.md). Its last three sentences are the reviewer's, ruled in ADV-2027-01-01-32 (item 4)
````

## 3. Item 76's sentence on the press

It stays; no pair. It calls the press a change in one respect: after it, Recover of the project's offer is refused. It says nothing of a question. Its later bullet sends the reader to 136 for when no question comes, and with Pair 1 that is answered. The refusal itself is the kernel's and was not tried here.

## 4. The texts of -57 and -64

**-57, the item:** stands unchanged. Its clause that a save leaves the time stamp out as long as the line stands fits every try: wherever no step went out, the line stood. Its last words on item 132 fit Pair 1.

**-57, the source comment:** stands unchanged. It gives the same Colour by applied again as read in the code. That is true; it is now also tried. One could say so, but nothing requires it.

**-64, the pair in item 132:** stands unchanged; item 3 of that ruling is met. OLD stands once.
- The filter applied again counts: tried on F and FC.
- The Colour by applied again counts with other values, or with other colours: both tried.
- With the same it does not count, and no line says so: tried on C and FC.

**-64, both pairs for the comment:** stand unchanged. Each OLD stands once.

## What I did not establish

- No kernel ran. That a save then leaves the time stamp out, and that a project's file is untouched by an answer alone, is by reading and by the kernel's own tests.
- Whether the app really offers an unsaved answer back at the project's next open in the same run. In try 5 the offer was supplied by the stand-in.
- Closing the app after an unsaved answer: item 136 already names closing; not tried.
- Main at 4ebd30797: not looked at. I checked the OLD texts at b3abb2063 only. Your message says that only a comment under item 133 changed in that file.
- No test on main holds the `ordinal` test, nor that the same Colour by applied again sends nothing after such an open. Tries 1 and 2 would hold both, if the node of ADV-2027-01-01-57 item 5 wants them.
- I needed no place beyond the order's. The checkout's status is empty at b3abb2063, and nothing of mine runs.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
