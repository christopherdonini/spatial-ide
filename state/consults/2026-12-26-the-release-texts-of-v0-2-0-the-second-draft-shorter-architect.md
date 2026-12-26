SECOND DRAFT: the release texts of v0.2.0; sentences changed from the approved text 4, new 11, out 0; changed from the first draft 6; resting on something not merged 10; faults named outside KNOWN-LIMITATIONS.md 1; questions for the advisor 3

State written for: release/v0.2 with all seven repairs and the documents in the folder b, item 116 narrowed as section 2.4 of the seventh repair's form proposes. No statement here is the human's approval.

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

- A GeoParquet file of version 1.0.0 or 1.1.0 that declares EPSG:4326 now opens. One with no `crs` key opens too, unless the open-time check finds coordinates in it that cannot be longitude and latitude. v0.1.0 refused both.
- A file with no `id` column now opens, unless it has a column of its own named `file_row_number`, in capitals or not: such a file is refused until you declare a column that can serve (KNOWN-LIMITATIONS, item 106). v0.1.0 needed an integer identity column.
- The fill can be coloured by the values of one column. In v0.1.0 a style was set by fixed values only.
- A click shows a feature's attributes. In v0.1.0 the hover readout showed the `id` only.

## Faults this release is known to hold

- **Wide decimals.** A decimal column of precision above 38 can be read as a floating-point number, with no refusal and no message, so some of its values read wrong (KNOWN-LIMITATIONS, item 104). The engine of v0.1.0 does the same, by a run of that engine built from its source. No installed build of either release was run on such a file.
- **NaN in a filtered column.** A filter on a column of floating-point numbers that holds NaN can return the wrong rows, with no message (item 105). The engine of v0.1.0 does the same for a 64-bit column, by a run of that engine built from its source, and it refuses a filter on a 32-bit column. No installed build of either release was run on such a file.
- **Bounding-box columns stored as wide decimals.** In a run of the engine built from `main` on 2026-12-18, on files whose bounding-box columns are decimals of precision 39: where the file declared its CRS, EPSG:2056, a query for an area that held two features by their written boxes found none; where the file declared no CRS and its boxes were written within ±180 and ±90, the file was refused, as if its coordinates could not be longitude and latitude. Other precisions were not run. It was not run on this release, whose engine code for it is the same as that run's by a reading, and it is not named in KNOWN-LIMITATIONS.
- **An area cut short at the render budget.** When the map reaches its render budget, it can take only part of an area that is arriving, or none of it, and that area can then stay unfilled for as long as any of it is in view, even after you zoom in as the status line advises. What can fill it is to move the map well away until none of that area is in view, to stop there for a moment, and then to move back; one try may not be enough. It was seen in a run of the app built from `main`; by a reading this release can do the same, and the app was not run for it on this release. A repair is planned, and not in this release (KNOWN-LIMITATIONS, item 117).
- **A file that describes its geometry twice.** If a file holds two texts that describe its geometry, or one such text gives the same entry twice, and the two differ, the map can show another geometry column, take another coordinate reference system than the one meant, or leave features out, with no message (item 119).
- **Columns with the same name.** Where two columns of a file have the same name, or names that differ only in the case of the letters A to Z, the values shown under a column's name can be another column's, with no message, and a filter, a colour or an `id` that you set by that name uses those values (item 120).
- **Dates, times and durations.** A column that the app reads as dates, times of day or timestamps is neither shown nor filtered, and a duration, a date or a time that the file stores as a plain whole number is shown as that number, with nothing to say what it counts (item 121).
- **Shapes with an empty part.** A shape made of several parts, one of them empty, or a line shape of several parts that has no part at all, stops each request of the map that reads it, so other features can be missing from the map too (item 122).

The other faults found while this release was walked through are in KNOWN-LIMITATIONS.

## Before you install

- The installer is not code-signed, so Windows may say the publisher is unrecognised. The SHA-256 above is the only check this release offers.
- If the Microsoft WebView2 runtime is absent, the setup program downloads Microsoft's bootstrapper for it. That is the only network access in the install. That case was not tried.
- v0.2.0 runs on Windows only, holds one file at a time, does no reprojection and cannot export a dataset in degrees.

## How it was checked

- The installer is built by CI from the tagged commit, which was the head of branch `release/v0.2` when it was tagged.
- The operator sat rows of the manual walkthrough for this release, in sittings up to 2026-12-16. Not every row was sat.
- The repairs that went into this release after those sittings were reviewed, and run by tests and scripts; the operator did not sit them.
- In test runs of development builds of this release's branch, driven by a script, the window of the app went away; the cause is not known, and a later try did not show it again (KNOWN-LIMITATIONS, item 124).
- The walk of a packaged build on a clean Windows account, which was made for v0.1.0, was not repeated for v0.2.0.

## Licence

The code is under AGPL-3.0-or-later; `LICENSES/README.md` says which licence applies to which part. Corresponding Source: this repository at tag `v0.2.0`. The installed application carries its own notices.
````

## 3. Every sentence that differs from the approved texts

"KL" is KNOWN-LIMITATIONS.md in the folder b. "Unmerged" marks what rests on something not merged.

| No. | Old words | New words, first words | What shows it | Signed before, or new now |
|---|---|---|---|---|
| C1 (tag, last line) | "with one more in the release notes." | "What it does not do, and the faults ..." | the entries below the heading; the boxes entry | signed exactly |
| C2 (Read first) | "with one more named below." | "**Read first:** ..." | the same | signed exactly |
| C3a | "A GeoParquet file of version 1.0.0 or 1.1.0 that declares EPSG:4326, or that has no `crs` key, now opens." | "A GeoParquet file of version 1.0.0 or 1.1.0 that declares EPSG:4326 now opens." | KL item 2; the branch README, first point of its list | the reviewer's own offered words, not signed as a pair: to sign |
| C3b | new | "One with no `crs` key opens too, ..." | the same README point; QUICKSTART section 2 | the same: to sign |
| C4 | "A file with no `id` column now opens." | "A file with no `id` column now opens, unless ..." | KL items 3 and 106 | signed exactly |
| N1 (area) | new | "When the map reaches its render budget, ..." | KL item 117, unmerged | signed exactly |
| N2 | new | "What can fill it is to move the map well away ..." | KL item 117, unmerged | signed exactly |
| N3 | new | "It was seen in a run of the app built from `main`; ..." | KL item 117, its italic line, unmerged | signed exactly |
| N4 | new | "A repair is planned, and not in this release ..." | ADV-2026-12-26-33 items 2 and 12; its pointer to item 117, unmerged. Item 117 says nothing of a repair | signed exactly |
| E119 | new | "If a file holds two texts that describe its geometry, ..." | KL item 119, unmerged | new now: to sign |
| E120 | new | "Where two columns of a file have the same name, ..." | KL item 120, title and first two sentences, unmerged | new now: to sign |
| E121 | new | "A column that the app reads as dates, ..." | KL item 121, first and third sentences, unmerged | new now: to sign |
| E122 | new | "A shape made of several parts, one of them empty, ..." | KL item 122; item 102 for the other features that are lost with it; unmerged | new now: to sign |
| N21 | new | "The repairs that went into this release after those sittings ..." | the gates and tester reports of the repairs; for the seventh, unmerged | signed exactly, borne for repairs 1 to 6. The seventh's own gates and app run are for the last read |
| N22 | new | "In test runs of development builds of this release's branch, ..." | KL item 124, unmerged | its first clauses signed; its end is new: to sign |

Left for the reviewer to sign: C3a, C3b, E119, E120, E121, E122 and N22.

Where a sentence says less than its item:
- E120 leaves out the condition that the file also has a column of its own called `name_1`. The word "can" and the item's own title carry that.
- E122 leaves out how the rows of one request are lost together. Item 102 says it.
- E119 to E122 leave out what helps and what was run. Their items say both.

## 4. What differs from the first draft

Items are of ADV-2026-12-26-48.

1. C3: the reviewer's clearer words; one sentence became two (item 3).
2. to 5. The four entries on files (geometry described twice, equal names, dates, empty parts): the sentences N5 to N20 became one sentence and one pointer each. The clauses that said these faults are not named in KNOWN-LIMITATIONS are gone (items 1 and 3).
6. N22: the clause that KNOWN-LIMITATIONS does not name it is replaced by the later try and the pointer to item 124 (item 3).

The reviewer's words for four sentences:
- **N11:** taken. "can be" and the longer clause on a filter, a colour or an `id` stand in E120.
- **N9, N13 and N16:** no such sentence is left in the notes, because each entry is now one sentence. The words they corrected (one run, not runs; how a date is to be written as text) stand in items 119, 120 and 121.

Unchanged by order:
- The area entry stays, and "render budget" is not explained.
- The pasted definition (item 123), the late first look (item 125) and the two cases of item 118 have no sentence.
- The boxes entry stands as approved. A search of KL finds the word decimal only in items 104 and 105 and in no other item, so its clause "it is not named in KNOWN-LIMITATIONS" is still true.
- Nothing was read of v0.1.0's source.

The release notes say nothing on memory. That silence rests on the seventh repair being merged and on item 116 being narrowed.

## 5. Sentences of the human's found untrue in this state

None among the approved sentences kept.

The two that the reviewer could not settle stand as they are, by item 4: the one on the other faults found while the release was walked through, and the one on the installer being built by CI from the tagged commit.

One thing beside the two texts, listed and not reworded. The branch's README says of KNOWN-LIMITATIONS that every limit is declared there by name, "and so are the faults that v0.2.0 is known to hold and does not fix". The approved boxes entry says of its fault that it is not named there. Both would be public at the tag, and they do not agree. I did not check whether this has been ruled on.

## 6. Questions for the advisor

1. Item 126 (a filter changed several times while loads still run) came after ADV-2026-12-26-48, and no order names it for the notes. Does it get a sentence? Default: no. It was found by reading only, and its item says what helps.
2. With the words piece in, one fault only is named outside KNOWN-LIMITATIONS.md. The approved "with one more in the release notes." and "with one more named below." would then be true again. Keep the wording without a number, as ADV-2026-12-26-42 item 2 orders, or go back to the approved bytes in both places? Default: keep it as ruled. Going back would take two changes off what the human has to approve.
3. The four short entries do not say that the app was not run on such a file, while the entries on wide decimals, NaN and the boxes do say what was run. Is it enough that items 119 to 122 say it? Default: yes, by the ruling's one sentence and one pointer.

## 7. Files read, not read, departures

Read, in D:/wt/read-main-94787a71:
- state/directives: ADV-2026-12-26-48
- state/consults: my first draft, the reviewer's signing of it, and the filed draft ADV-2026-12-21-01 with fences T and N

Read, in D:/wt-data/reltexts-1226/b:
- ADV-2026-12-26-53.md
- 01-KNOWN-LIMITATIONS.md: items 102 to 106 (105 in part) and 116 to 126, and the title lines of some others
- 02-QUICKSTART.md, whole
- twin7-form.md, sections 1 to 2.4

Read, in D:/wt/read-v02-87a21f46: README.md, whole.

Searched only: 03-MANUAL-WALKTHROUGH.md and words-paper.md in b; one source file of the branch, whose result is used for nothing here.

Not read in this round:
- the two signings of the words piece
- items 2 and 3 of KL in the folder b; I read them on the branch for the first draft
- the seventh repair's code and any run of it
- ADV-2026-12-26-33 and ADV-2026-12-26-42 again; they are cited from the first round

Departures: none from the order. Three limits:
- The two fences were compared with the approved text by eye and not by a script, since I have no tool that runs one. The byte check of the unchanged sentences is still to be made.
- Item 116 as narrowed is a proposal in the form, not a ruling I have read.
- Nothing was built, run, written or changed.

REPORT PATH: state/consults/2026-12-26-the-release-texts-of-v0-2-0-the-second-draft-shorter-architect.md

No call was refused.

---

The custodian's note, not the architect's words: filed as handed back. A draft: nothing of it is the human's word, and nothing is written to the tag message or to the notes file before the human's approval is filed (ADV-2026-12-26-48 item 6). The check by script that the draft leaves open is made: every part outside its table stands as in the two approved files, in the same order.


