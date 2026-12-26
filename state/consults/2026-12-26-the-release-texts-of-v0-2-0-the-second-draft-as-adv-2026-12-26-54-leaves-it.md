# The release texts of v0.2.0, the second draft as ADV-2026-12-26-54 leaves it: a draft, not the human's word and not in force

Made by the custodian's script on 2026-12-26 from the second draft (`state/consults/2026-12-26-the-release-texts-of-v0-2-0-the-second-draft-shorter-architect.md`) and the ruling (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-54-the-release-texts-three-answers-and-one-clause-of-the-branchs-readme.md`). Nothing is written to the tag message or to the notes file before the human's approval is filed.

**What the ruling changes in the second draft:** the last line of the tag message and the line "Read first" go back to the approved words. No other word is touched. Item 126 gets no sentence, and the notes do not repeat what items 119 to 122 say was not run.

**What is left for the human:**
- **The tag message:** nothing. By script it is the approved file, byte for byte.
- **The release notes:** the rows C3a, C3b, C4, N1 to N4, E119 to E122, N21 and N22 of the second draft's table. Its rows C1 and C2 fall away.

**Signed:** C3a, C3b, E119 to E122 and N22 in `state/consults/gates/2026-12-26-the-release-texts-of-v0-2-0-the-second-draft-seven-sentences-signed-reviewer.md`; the others as the table says. The reviewer's last read of both texts comes after the seventh twin and the words piece have merged, and says whether one fault only is still named outside `KNOWN-LIMITATIONS.md`.

## The tag message

```text
Spatial IDE v0.2.0

The second packaged build of the prototype, for Windows x64.
It was made at the head of branch release/v0.2.

What it does: README.md.
What it does not do, and the faults it is known to hold: KNOWN-LIMITATIONS.md, with one more in the release notes.
```

## The release notes

````text
**Installer:** `Spatial.IDE_0.2.0_x64-setup.exe` as this page lists it (the file's own name is `Spatial IDE_0.2.0_x64-setup.exe`; GitHub shows the space as a dot). Windows, x64. It installs for the current user and is not code-signed. BYTES bytes.
**SHA-256:** `SHA256`
**Read first:** [KNOWN-LIMITATIONS.md](https://github.com/OWNER/spatial-ide/blob/v0.2.0/KNOWN-LIMITATIONS.md): what this release does not do, and the faults it is known to hold, with one more named below.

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
