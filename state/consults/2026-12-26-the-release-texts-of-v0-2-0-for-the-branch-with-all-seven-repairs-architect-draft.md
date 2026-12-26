DRAFT: the release texts of v0.2.0 for the branch with all seven repairs and its words; sentences changed 4, new 22, out 0; resting on something not merged 5; faults named outside KNOWN-LIMITATIONS.md 6; sentences of the human's found untrue 0; questions for the advisor 6

Main read at 729c979c; branch read at 6e7ac25eef387e93a68d60b56e4b2f43a6f565ec (repairs 1 to 5). Nothing was built or run. The new words are my draft, not the human's.

REPORT PATH: state/consults/2026-12-26-the-release-texts-of-v0-2-0-for-the-branch-with-all-seven-repairs-architect-draft.md

## 1. The tag message

```text
Spatial IDE v0.2.0

The second packaged build of the prototype, for Windows x64.
It was made at the head of branch release/v0.2.

What it does: README.md.
What it does not do, and the faults it is known to hold: KNOWN-LIMITATIONS.md, with more in the release notes.
```

## 2. The release notes

````text
**Installer:** `Spatial.IDE_0.2.0_x64-setup.exe` as this page lists it (the file's own name is `Spatial IDE_0.2.0_x64-setup.exe`; GitHub shows the space as a dot). Windows, x64. It installs for the current user and is not code-signed. BYTES bytes.
**SHA-256:** `SHA256`
**Read first:** [KNOWN-LIMITATIONS.md](https://github.com/OWNER/spatial-ide/blob/v0.2.0/KNOWN-LIMITATIONS.md): what this release does not do, and the faults it is known to hold, with more named below.

---

## What v0.2.0 is

The second packaged build of the Spatial IDE prototype, for Windows x64. With it you can:

- open a GeoParquet file and see its features on the map, with a summary of the file;
- filter the map with a SQL condition, such as `id < 100`;
- style the features, and colour the fill by the values of one column;
- hover a feature to read its `id`, click it to read its attributes, select features, and list them in a table;
- save a project and open it again;
- export the whole file, or the area the map shows, as a static interactive bundle that opens in a browser once its folder is served over HTTP.

The [README](https://github.com/OWNER/spatial-ide/blob/v0.2.0/README.md) says this in full, and [QUICKSTART.md](https://github.com/OWNER/spatial-ide/blob/v0.2.0/QUICKSTART.md) walks the first five minutes.

This release makes no performance statement.

## Since v0.1.0

Among the changes:

- A GeoParquet file of version 1.0.0 or 1.1.0 that declares EPSG:4326 now opens, and so does one with no `crs` key, unless the open-time check finds coordinates in it that cannot be longitude and latitude. v0.1.0 refused both.
- A file with no `id` column now opens, unless it has a column of its own named `file_row_number`, in capitals or not: such a file is refused until you declare a column that can serve (KNOWN-LIMITATIONS, item 106). v0.1.0 needed an integer identity column.
- The fill can be coloured by the values of one column. In v0.1.0 a style was set by fixed values only.
- A click shows a feature's attributes. In v0.1.0 the hover readout showed the `id` only.

## Faults this release is known to hold

- **Wide decimals.** A decimal column of precision above 38 can be read as a floating-point number, with no refusal and no message, so some of its values read wrong (KNOWN-LIMITATIONS, item 104). The engine of v0.1.0 does the same, by a run of that engine built from its source. No installed build of either release was run on such a file.
- **NaN in a filtered column.** A filter on a column of floating-point numbers that holds NaN can return the wrong rows, with no message (item 105). The engine of v0.1.0 does the same for a 64-bit column, by a run of that engine built from its source, and it refuses a filter on a 32-bit column. No installed build of either release was run on such a file.
- **Bounding-box columns stored as wide decimals.** In a run of the engine built from `main` on 2026-12-18, on files whose bounding-box columns are decimals of precision 39: where the file declared its CRS, EPSG:2056, a query for an area that held two features by their written boxes found none; where the file declared no CRS and its boxes were written within ±180 and ±90, the file was refused, as if its coordinates could not be longitude and latitude. Other precisions were not run. It was not run on this release, whose engine code for it is the same as that run's by a reading, and it is not named in KNOWN-LIMITATIONS.
- **An area cut short at the render budget.** When the map reaches its render budget, it can take only part of an area that is arriving, or none of it, and that area can then stay unfilled for as long as any of it is in view, even after you zoom in as the status line advises. What can fill it is to move the map well away until none of that area is in view, to stop there for a moment, and then to move back; one try may not be enough. It was seen in a run of the app built from `main`; by a reading this release can do the same, and the app was not run for it on this release. A repair is planned, and not in this release (KNOWN-LIMITATIONS, item 117).
- **A file that describes its geometry twice.** A GeoParquet file describes its geometry in a text stored under the key `geo`. If a file holds two such texts, the app uses the first; if one text gives the same entry twice, the app uses the later one. Where the two differ, the map can show another geometry column, or take another reference system, than the one meant, with no message. To avoid it, have the file written again with one such text and each entry in it once. It was seen in runs of the engine of this release's branch before its last repairs, and by a reading those repairs did not change it; the app was not run on such a file, and it is not named in KNOWN-LIMITATIONS.
- **Columns with the same name.** Where two columns of a file have the same name, or names that differ only in the case of the letters A to Z, the app shows the later one under a changed name, such as `name_1`. If the file also has a column of its own called `name_1`, the values shown under that name are then another column's, with no message. To avoid it, have the file written again with names that all differ, also when case is ignored. It was seen in the same runs of the engine; the app was not run on such a file, and KNOWN-LIMITATIONS tells of changed names (item 53) but not of this.
- **Dates, times and durations.** A column that the file marks as dates, times of day or timestamps is neither shown nor filtered. A duration, a date or a time that the file stores as a plain whole number is shown as that number, with nothing to say what it counts. What helps is to have the file written again with the date or time as text, and to ask whoever made the file what a number counts. The first is by a reading of this release's code, the second by a reading and by runs of the engine built from `main`; the app of this release was not run on such a file, and this is not named in KNOWN-LIMITATIONS.
- **Shapes with an empty part.** A shape made of several parts, one of them empty, and a line shape of several parts that has no part at all, stop each request of the map that reads them, as the empty shapes of KNOWN-LIMITATIONS, item 102, do. A filter that leaves such rows out keeps them from stopping the map. It was seen in a run of the engine built from `main`; by a reading this release does the same, the app was not run on such a file, and KNOWN-LIMITATIONS does not name these shapes.

The other faults found while this release was walked through are in KNOWN-LIMITATIONS.

## Before you install

- The installer is not code-signed, so Windows may say the publisher is unrecognised. The SHA-256 above is the only check this release offers.
- If the Microsoft WebView2 runtime is absent, the setup program downloads Microsoft's bootstrapper for it. That is the only network access in the install. That case was not tried.
- v0.2.0 runs on Windows only, holds one file at a time, does no reprojection and cannot export a dataset in degrees.

## How it was checked

- The installer is built by CI from the tagged commit, which was the head of branch `release/v0.2` when it was tagged.
- The operator sat rows of the manual walkthrough for this release, in sittings up to 2026-12-16. Not every row was sat.
- The repairs that went into this release after those sittings were reviewed, and run by tests and scripts; the operator did not sit them.
- In test runs of development builds of this release's branch, driven by a script, the window of the app went away; the cause is not known, a later try did not show it again, and KNOWN-LIMITATIONS does not name it.
- The walk of a packaged build on a clean Windows account, which was made for v0.1.0, was not repeated for v0.2.0.

## Licence

The code is under AGPL-3.0-or-later; `LICENSES/README.md` says which licence applies to which part. Corresponding Source: this repository at tag `v0.2.0`. The installed application carries its own notices.
````

## 3. The table of changes

C = changed, N = new. "Reading" is mine, unless a report is named.

| No. | Place; old words | Why | What shows it | Run or reading | Rests on |
|---|---|---|---|---|---|
| C1 | Tag, last line; old end: "with one more in the release notes." | no number | ADV-2026-12-26-42 item 2 | n/a | none |
| C2 | Read first; old end: "with one more named below." | no number | same | n/a | none |
| C3 | Since v0.1.0, first sentence; old: "that declares EPSG:4326, or that has no `crs` key, now opens." | item 2 holds the exception | branch README first point; item 2; `convict_or_record` in engine/src/dataset.rs | reading | none |
| C4 | Since v0.1.0; old: "A file with no `id` column now opens." | repair 3 refuses a case | items 3 and 106; `own_row_number_column` and `admit_identity` in engine/src/dataset.rs | reading; the piece's own runs | none |
| N1 to N4 | area cut at the render budget, four sentences | item 117 | the architect's draft of items 117 and 118 and its reviewer's pairs | run on main; reading for the branch | **words piece** (words and item number) |
| N5 | what the `geo` text is | needed for N6 | `parse` in engine/src/geoparquet.rs | reading | none |
| N6, N7 | two texts, or an entry twice | no item says it; graded S2 (ADV-2026-12-22-05 items 1 and 2) | cases N1-a, N1-b, N2-a, N2-b of the wrong-values probe on the branch at 514f9e11; the loop over the footer's keys in dataset.rs returns the first `geo` | engine run | none |
| N8 | what helps | needed | follows from N6; main's item 108 | reading | none |
| N9 | evidence sentence | needed | the same report; what repair 3 changed (part 4) | run and reading | none |
| N10 to N13 | columns with the same name | graded S2 (same ruling, items 3 and 6); item 53 tells only of the renaming | cases N3-b and N6-a of the same run: under `name_1` the second `name` column's values came | engine run; N12 follows from it | none |
| N14 | dates, times, timestamps | no item says it | `admit_attribute_type` in engine/src/attributes.rs has no arm for them; `filterable_column_type` in engine/src/predicate.rs calls it | reading | none |
| N15 | plain whole numbers | no item says it | same function admits whole numbers; the report on column types and units of 2026-12-24, and run 4 of the dates-and-times report | engine runs on main; reading here | none |
| N16, N17 | what helps; evidence | needed | main's items 111 and 112. A date rewritten as text was not tried | reading | none |
| N18 to N20 | shapes with an empty part | no item names them | run Z of the dates-and-times report; the refusals in engine/src/wkb.rs of the branch (a part with zero rings, a part with too few positions, a multi-line with zero parts) | engine run on main; reading here | none |
| N21 | repairs not sat | ADV-2026-12-26-42 item 2 | the build gates and tester reports of the repairs | records | **sixth twin (PR 501), seventh twin** |
| N22 | the window that went away | no item says it | PLAN node the-apps-window-goes-away-during-a-run-cause-not-known and the reports it names | runs | none |

New sentences: N1 to N22, 22. Resting on something not merged: N1 to N4 and N21, 5. The silence on the Cancel fault and on memory also rests on the sixth and the seventh twin; it is no sentence, so it is not counted.

Named outside KNOWN-LIMITATIONS.md, 6: boxes as wide decimals (the human's own entry), the geometry described twice, columns with the same name, dates and durations, shapes with an empty part, the window.

## 4. The points of the rulings

- **Last line and Read first.** No number is given (C1, C2).
- **No `id` column.** Done in C4, in the words of items 3 and 106. Item 3 says: "is refused too, until you declare a column that can serve (item 106)."
- **No `crs` key.** The same kind of exception holds, so C3. Item 2 says: "Also refused: a file with no `crs` key whose coordinates the open-time check (item 22) finds outside ±180/±90, because they cannot be longitude and latitude."
- **The Cancel-and-move fault and the memory.** No paragraph on either. If the sixth or the seventh twin does not merge, the texts must be drafted again.
- **The area cut at the render budget.** N1 to N4. Two sentences tell the fault and what helps, one the evidence, one the plan.
- **The two cases of item 118.** The item is enough: nothing false is shown, and a second press or the next move helps. The ruling can also be read as wanting a sentence, so one stands ready: *A Cancel pressed just as the map moves may not stop the loading; press it again. After a Cancel during a file's first load, move the map once that load has ended. Neither is repaired in this release (KNOWN-LIMITATIONS, item 118).* It rests on the words piece (question 1).
- **The third fault's clause on the engine's code.** It still holds, by my reading.
  - The reviewer of 2026-12-20 compared the code by symbol, among others `judge_covering`, `field_path_exists`, `sanity_check`, `covering_statistics`, `covering_sample`, `parse_covering` and the area branch of `build_sql`, and found it the same.
  - Repair 3 changed engine/src/dataset.rs, error.rs and identity.rs, by its reviewer's build gate. Its marks in dataset.rs are `own_row_number_column`, `row_position_not_readable` and one check in `admit_identity`. In the open, that check runs after the covering is judged and after `sanity_check`.
  - The records of repairs 4 and 5 say that they change no Rust file. I saw no such line for repairs 1 and 2. I had no diff tool, so the reviewer should sign this with one.
- **How it was checked.** N21. The memory repair is not named, so nothing goes past its claims or Amendment 2.
- **A sentence under Since v0.1.0 for repair 6 or 7.** None. No approved sentence of fence N held either fault. Whether v0.1.0 held them was not read: the source-comment draft for item 115 says so, the reviewer signed that, and I had no copy of v0.1.0 (question 4).
- **Each remaining candidate:**
  - *A Cancel pressed just after a move:* item 118, whose drafted title begins "Cancel pressed just as the map moves may not stop the loading". It is not on the branch yet.
  - *Durations, dates and times, whole-number kinds:* no item of the branch says it. N14 to N17.
  - *The empty shapes of item 102:* its title names "an empty Polygon, a polygon whose rings are empty, or an empty MultiPolygon". A shape with one empty part and an empty multi-line are named nowhere. N18 to N20.
  - *A first load that fails with no cause shown:* item 102 says it for rows that cannot be read: "they do not show on the map, in the strip above it or in the Console". Its last sentence extends that to the rows of item 31. For a want of connections, item 56 says "For the first look, the code is shown by name." No sentence added. For other causes no item speaks.
  - *The notice a screen reader did not read:* item 93, "With Narrator on, the notice in the status bar was not read out."
  - *The window that went away:* no item says it. N22, with no count, no cause and no tie to a fault.
- **Faults found since that a PLAN node names for the branch:**
  - *Two `geo` keys, or an entry given twice:* no item. N5 to N9.
  - *Columns of the same name, or differing in case:* item 53 in part. N10 to N13. That a declared identity can be refused in untrue words for such a file (case N6-b) has the same cause and gets no sentence.
  - *A pan or zoom advised where nothing can load:* item 101. *A row that stops the same request each time:* items 102 and 107. *The row number in a null-geometry refusal:* item 31.
  - *The first pan after a paused view; rows counted twice against the budget:* items 97 and 98. *A missing or damaged stored box:* item 77. *A larger map:* item 110.
  - *A reload keeps the project held:* item 100.
  - *After a new filter, a first look that fails late says part failed though every row is there:* no item, and none needed in the notes. By its record no row is missing and the next move puts it right (S3).
  - *A Recover reply that lands after a second open:* not a fault of this release. Its form reads that the branch does not hold the code.
  - *A file with an empty column name beside one called `C2`:* seen on main only. The file is refused and nothing wrong is shown, so no sentence.
  - *The automatic fit that replaces a move made while the look ran:* ungraded, a question of design. No sentence.

## 5. What a release text may not say

I read both texts against the list. Neither gives an amount of memory, a claim of speed, a word on how often, a date for a repair, or a tie between a fault and the lost window. The one planned repair is said to be planned and not in this release.

## 6. Sentences of the human's found untrue

None beyond C1 to C4. I read the rest of fence N against the branch's README, QUICKSTART and items 2, 3, 4, 8, 10, 11, 14, 21, 77, 104 and 105.

One sentence I kept needs the reviewer's eye: "The other faults found while this release was walked through are in KNOWN-LIMITATIONS." It stays true as I read it, because the faults added here came from probes and scripts and not from the walkthrough.

## Questions for the advisor

1. Do the notes take the ready sentences on item 118, or is the item enough? My default: the item is enough.
2. Does N22, on the window, go into the notes? My default: yes, since no document of the release says it.
3. Four new entries name what KNOWN-LIMITATIONS.md does not: the geometry described twice, columns with the same name, dates and durations, shapes with an empty part. Should they stay in the notes, or go into KNOWN-LIMITATIONS.md with the words piece, which would shorten the notes to one line for each? My default: the file, if you may add to that piece; otherwise as drafted.
4. Should the reviewer read v0.1.0's source for the faults of repairs 6 and 7? My default: no, since the texts claim nothing about it.
5. The dates entry is partly a limit and not a fault. May it stand under the faults heading? My default: yes, because a number shown without its meaning can mislead.
6. "Render budget" is the app's own term and is not explained in the notes. Is that plain enough? My default: yes, since the status line and item 117 use it.

## Files read

- **Main, whole or in part:** both fences in the approved draft ADV-2026-12-21-01; ADV-2026-12-26-26, -33, -34 and ADV-2026-12-22-05; KNOWN-LIMITATIONS.md items 90 and 105 to 114; the PLAN nodes named above; the draft of items 117 and 118 and its reviewer's read; the release-notes read of 2026-12-20; the wide-decimal evidence paper of 2026-12-21; the wrong-values probe on the branch, its report and run lines; the dates-and-times report; the build gates of twin 3, by search; section 1 of the canvas form; two N-1 forms, by search.
- **The branch, whole or in part:** README.md, QUICKSTART.md, KNOWN-LIMITATIONS.md by item; engine/src/dataset.rs, stream.rs, attributes.rs, predicate.rs, geoparquet.rs, wkb.rs and identity.rs; frontends/shell/src/feature/FeatureTab.tsx, by search.
- **The input folder:** the rulings, Amendment 2, the item 116 draft, both twin 6 gates and both diffs.

## What I did not read

- v0.1.0's source; the diffs of repairs 1 to 5; the runs' logs and pictures.
- The canvas form beyond its claims.
- The seventh twin on the branch, which does not exist yet.
- PLAN.yaml as a whole: I went by titles, by a search for the branch's name, and by the nodes that came up. A fault whose node does not use that name could be missed.
- The final fence of items 117 and 118, which is not made. N1 to N4 follow the draft with the reviewer's pairs and must be read again against the fence.

## Departures

- One search of PLAN.yaml printed more than the tool shows, and the tool saved a copy. I did not open it and asked again with narrower searches. Some long lines came back cut in other searches, and I read those I needed by a narrower range.
- The fault entry on the area has four sentences and the other new entries three to five, with the evidence counted. The brief asks for two or three for each fault; I kept the evidence sentences to match the human's own entries.

No call was refused.

---

**The custodian's note, not the architect's words: filed as handed back, unchanged. The two texts are an architect's draft by ADV-2026-12-26-42 and nothing is in force: the human's approved texts of ADV-2026-12-21-01 stand until the human approves others, and neither text file is changed. The word OWNER in its links is the mark that the approved texts carry.**
