VERDICT: PASS WITH NOTES — v0.2 twin 7, the words, narrow read at 68ae24aa9, reviewer: the merge brings the three documents alone yes; item 116 as ruled yes, clauses true 20 of 20; items under a wrong number 0; the README clause signed yes; faults outside KNOWN-LIMITATIONS.md 1; sentences that tell the old fault 0; size 218 of 230; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: `cut/v0-2-the-canvas-gives-its-memory-back @ 68ae24aa9caf85c11612d192daed98b38639ed0c`, range fffcfb9e8b6d6f5147782959b85dafe3ef40c486...HEAD.

By AUTONOMY §22:
- **Correctness:** one finding, C-1. It is in an older sentence that this range does not touch. It does not block pull request 504, but it should be settled before the tag.
- **Evidence:** none.
- **Documentation:** none.

## 1. The merge
`n-01-merge.mjs`, exit 0, every comparison "yes":
- 87e5c1e31 has the parents 55c3d8134 and fffcfb9e8. Its tree equals the tree git makes from the two by itself, so nothing was edited by hand.
- It brings three files: KNOWN-LIMITATIONS.md, QUICKSTART.md and frontends/shell/MANUAL-WALKTHROUGH.md. Each has TIP's blob.
- WorkingCanvas.tsx and WorkingCanvas.release.test.tsx have the same blob at GATED, at the merge and at HEAD.
- Nothing of main came in. The merge base with main is the same at TIP and at HEAD, and TIP..HEAD holds four commits, all of this branch.

## 2. Only words, and the size
HEAD's own commit touches KNOWN-LIMITATIONS.md (8 added, 3 removed) and README.md (5 added, 4 removed). `git diff --check` over the range: 0.

| File | Added + removed | Expected | At most |
|---|---|---|---|
| WorkingCanvas.tsx | 12 | 12 | 14 |
| WorkingCanvas.release.test.tsx | 186 | 186 | 195 |
| KNOWN-LIMITATIONS.md | 11 | 11 | 13 |
| README.md | 9 | 9 | 11 |
| **In all, 4 files** | **218** | 218 | stop at 230 |

218 is one line over the row "In all" (217). That is the class 8 of ADV-2026-12-26-58 item 6, for the closing amendment.

## 3. Item 116
`n-02-words.mjs`, exit 0:
- **The fences:** 329 bytes, sha256 5a5e76d8aca3e25cf01e71114d9b2e0636a534beee2fc24c243c8630952bd460; and 1102 bytes, sha256 347856ce1d7a49c70f62e632852cceea8ec0514e1a133f24a9cbffe8bd64dd0c. Each stands once, one directly after the other, the comment indented by four spaces.
- **Number and column-0 line:** both kept. The line is the same as at TIP.
- **Old sentences left:** none. The script printed one "LEFT" line. It is item 117's column-0 line, which my cut of the old item had taken along; it is no sentence of item 116.
- **Items 100, 117 and 118:** the same byte for byte.
- **The whole file:** TIP's file with the five lines and the new item put in equals HEAD's file byte for byte (sha256 4d91c2dd95a3e32a024d0cef7e5ad476f5e5805a92613ab94a9354f462d283f5). So no other word changed.
- **The ruling's condition holds** (`n-06-rest.mjs`): section 2.4 with the ruling's id and the three runs of its item 1 gives both fences exactly.

## 4. The clauses of item 116 at HEAD
"Gates" means that I lean on the clause tables of both build gates, whose words are the same. The canvas file has not changed since they read it. "Read" means that I read the code again.

| # | Clause | True | Shown by |
|---|---|---|---|
| 1 | title: replaced before its graphics have started, it can stay in memory | yes | read: the cleanup finds `canvasContext` null. `Deck._setDevice` returns when `animationLoop` is null. Gates: the device's constructor starts the observers |
| 2 | title: until the window is reloaded or the app is closed | yes | read: `CanvasObserver._refreshDevicePixelRatio` sets its listener again; only `stop` ends it. Gates: nothing calls it later |
| 3 | this was read in the code | yes | both gates and this read |
| 4 | and seen in no run of the app | yes | no report I was given shows it. T2 and T3 at the head end with one context, one canvas and one listener |
| 5 | it needs another open to replace the map | yes | read: `workspaceReducer`; only `resource.admitted` binds the view to another resource, and no action removes a view |
| 6 | of the same file or of a different one | yes | read: `key={admitted.dataset}` in App.tsx. Gates: `DatasetHandle::mint` at each open |
| 7 | before that map has been given its graphics device | yes | read: once `onDeviceInitialized` has run, the cleanup ends the context |
| 8 | comment: the advisor's wording, not the human's, ordered in ADV-2026-12-26-47 (item 1) | yes | gates; ADV-2026-12-26-58 item 4 |
| 9 | ruled in ADV-2026-12-26-58 on the architect's draft, section 2.4, on main | yes | the ruling; the form is on main |
| 10 | read, and not run in the app | yes | as clauses 3 and 4 |
| 11 | the three versions | yes | installed copies and lockfile agree: 9.3.9, 9.3.6, 9.3.6 |
| 12 | taken down before its Deck was given a device, it hands over no context | yes | read: the early return in `Deck._setDevice` |
| 13 | so the cleanup ends no context | yes | read: `canvasContext?.destroy()` on null. "No context" is exact, since `finalize` does run |
| 14 | the listener holds its context, its device and its canvas | yes | read: `_handleDevicePixelRatioChange` holds the observer. Gates: its callbacks hold the surface |
| 15 | that Deck drew nothing there | yes | gates: `AnimationLoop.start` |
| 16 | the listener belongs to the page and goes with it | yes | read: `matchMedia` of the page |
| 17 | the app's own process after a reload is item 100's subject | yes | read: item 100, the sentence that begins "In one test run on a development build" |
| 18 | each open mints a new handle and the canvas is keyed on it, so the same file replaces the map too | yes | as clause 6 |
| 19 | a map whose taking down ends in an error also stays held | yes | read: `destroy` stands after `finalize` |
| 20 | it is no item: no cause known, and by reading the whole app then goes from the window | yes | ADV-2026-12-26-51 items 2 and 6; gates; main's plan node on such an error says that no act leading there is known |

Untrue: 0. Cannot be said: 0.

## 5. The five lines and the numbers
Each of the five lines stands once, directly before items 29, 30, 64, 88 and 91. Each equals the fence of ADV-2026-12-26-56 with its number in both places.

`n-03-count.mjs`, exit 0, counted in three ways: pandoc 2.12's `gfm` reader, its `commonmark` reader, and my own reading of the list rules. All three agree:

| At | Items | Under a wrong number |
|---|---|---|
| TIP | 103 | 41 (29 to 41, 64 to 77, 88, 91 to 103) |
| HEAD | 103 | **0** |

GitHub's own renderer was not asked.

## 6. The README clause: signed
- **As ruled:** the clause is the fence of ADV-2026-12-26-54 item 4 (156 bytes, sha256 86c0498bb7ddc9e4feafb993fe725916e4eb6e55df32330cc90c79768f2ae1b3). The rest of the paragraph is the same but for its line breaks. No other paragraph of README.md differs.
- **Against KNOWN-LIMITATIONS.md at HEAD:** true. No item tells of the bounding boxes. "Decimal" with a precision or as "wide" stands in item 104 alone, which speaks of display and of a filter.
- **Against the release texts:** true. The notes give that fault an entry of its own, which says that it is not named in KNOWN-LIMITATIONS. The tag message says "with one more in the release notes".
- **Still one only:** yes. Of the notes' eight faults, seven point to items that exist and tell them: 104, 105, 117, 119, 120, 121 and 122. The boxes alone have no item. The window's loss is item 124. The pasted definition, which the first signing found told nowhere, is item 123.
- **Later findings:** since main at 94787a71, two plan nodes were added. One is these numbers, now repaired here. The other is the error that empties the window, which has no known cause and which ADV-2026-12-26-51 does not count as a held fault.

## 7. Beside the new words
`n-04-search.mjs` searched KNOWN-LIMITATIONS.md, README.md, QUICKSTART.md and the walkthrough:

| Search | KNOWN-LIMITATIONS | README | QUICKSTART | Walkthrough |
|---|---|---|---|---|
| memory | 6: items 4 (2), 100 (2), 116 (2) | 0 | 0 | 8, other subjects |
| 116 | 4: the item, its line (2), a line number in a cite of item 54 | 0 | 0 | 0 |
| same window, opened again, each time a file is opened | 5: items 62, 68, 70 (2), 116's comment | 1, projects | 1, projects | 3, other subjects |
| leak, grows, holds more, accumulate | 3: items 39, 41, 61, other subjects | 0 | 0 | 16, other subjects |

- **No sentence still tells the old fault.** I read QUICKSTART.md whole and README.md to the list under "What this repository is".
- **Item 100 stays true.** Its sentence on memory is about the app's own process after reloads.
- **One older sentence reads untrue,** on another subject: C-1, below.

## 8. Not tagged, not released
None of the added words says that v0.2.0 is tagged or released, promises a repair, or gives a speed or an amount of memory. My search of the added lines found three words to look at. "fix" stands in "does not fix". "release" stands in "the release notes". "pixel ratio" stands in the comment, as what the listener watches. The README clause presumes notes that appear with the tag; they are approved and name the fault.

## 9. Section 8, the sights that rest on the words

| Sight | Result |
|---|---|
| Twin 3: old item 116 gone, its number and line kept, items 100, 117 and 118 unchanged | clear |
| Twin 4: no word that v0.2.0 as released has the fault; no number of bytes | clear |
| Twin 5: no claim on the pixel ratio in the app, a page zoom or the display's scale | clear; the comment names the listener and claims no behaviour |
| Twin 6: the pull request's body names both cases | not read by me; both build gates found both there at GATED |
| Twin 7: no file outside section 7 as amended | clear, four files |
| Piece 8: no string of the app | clear, documents only |
| Piece 9: no memory figure, no speed | clear |

## 10. Posture, for TIP...HEAD
(a) docs/09: changes nothing.
(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
(c) What the page may call, its commands and `capabilities/`: changes nothing.

## 11. The cite check
`node scripts/plan/verify-cites.mjs` in the worktree, in the background with `timeout 900`: **exit 0**. From my log `n-05-cites.log`, verbatim: `verify:cites PASS — every rooted (in-tree) path:line reference across 3911 file(s) resolves. (265 loose reference(s) advised above.)`

## Finding
**C-1, Correctness. Does not block pull request 504; should be settled before the tag.**

**What.** The opening of KNOWN-LIMITATIONS.md says that its second part holds "the faults that v0.2.0 is known to hold and does not fix", with no exception. That is the claim the README's clause made and that ADV-2026-12-26-54 item 4 corrected. The boxes fault is in no item, so the sentence is untrue in the same one case. At the tag it would contradict the README and the approved notes.

**Why it does not block.** It is older than this piece (ADV-2026-12-17-49 item 1), and this range neither adds nor changes it. Earlier reads, that of pull request 503 among them, did not name it.

**Whose words.** The advisor's, not the human's, by the comment under the opening.

OLD (one whole line, stands once)
```
hold and does not fix. What the operator sat for v0.2.0 is in the result logs of
```
NEW
```
hold and does not fix, save one that the release notes name. What the operator sat for v0.2.0 is in the result logs of
```

| Clause of the new words | Shown by |
|---|---|
| save one | section 6: one fault stands outside the file |
| that the release notes name | the entry "Bounding-box columns stored as wide decimals." |

- **It keeps the human's texts true.** It does not name the fault, so "it is not named in KNOWN-LIMITATIONS" in the approved notes still holds, as do the tag message's last line and the notes' "Read first" line.
- **Size.** It is one line changed in place, so no line number moves. KNOWN-LIMITATIONS.md would go to 13 of at most 13, and the range to 220 of 230.
- **It needs the advisor's word,** since ADV-2026-12-26-58 item 5 says "Nothing else" of the commit of words. If taken here, it can go in without a re-gate under the wording rule. The comment under the opening should then name the ruling, and that would pass the file's 13. The closing amendment can name it instead.

## What I did not read or run
The pull request's body and its checks on GitHub, the run logs behind the reports, and the repair again beyond the lines the clauses rest on. I built nothing, started no app and ran no test suite. The worker's report says that its suite run ended with one notices test past its time limit (1649 passed, 1 failed). I did not run it again. The range changes only documents since GATED, where the reviewer's run had 1650 passed.

## Departures
- Some reading commands began with a `cd` into a folder that the brief names. They wrote only in my folder.
- Pandoc was already installed on the machine; I installed nothing.
- Three prints were long, and I cut them in the command itself. I opened no saved copy.
- Scripts, logs and three lists of item titles are in D:/wt-data/twin7-narrow-1226/r, under 1 MB. The floor script said "above floor" for both drives at the start and at the end. Both checkouts are at their commits with an empty status, and nothing of mine still runs.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-7-the-canvas-gives-its-memory-back-words-narrow-read-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
