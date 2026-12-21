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

- A GeoParquet file of version 1.0.0 or 1.1.0 that declares EPSG:4326, or that has no `crs` key, now opens. v0.1.0 refused both.
- A file with no `id` column now opens. v0.1.0 needed an integer identity column.
- The fill can be coloured by the values of one column. In v0.1.0 a style was set by fixed values only.
- A click shows a feature's attributes. In v0.1.0 the hover readout showed the `id` only.

## Faults this release is known to hold

- **Wide decimals.** A decimal column of precision above 38 can be read as a floating-point number, with no refusal and no message, so some of its values read wrong (KNOWN-LIMITATIONS, item 104). The engine of v0.1.0 does the same, by a run of that engine built from its source. No installed build of either release was run on such a file.
- **NaN in a filtered column.** A filter on a column of floating-point numbers that holds NaN can return the wrong rows, with no message (item 105). The engine of v0.1.0 does the same for a 64-bit column, by a run of that engine built from its source, and it refuses a filter on a 32-bit column. No installed build of either release was run on such a file.
- **Bounding-box columns stored as wide decimals.** In a run of the engine built from `main` on 2026-12-18, on files whose bounding-box columns are decimals of precision 39: where the file declared its CRS, EPSG:2056, a query for an area that held two features by their written boxes found none; where the file declared no CRS and its boxes were written within ±180 and ±90, the file was refused, as if its coordinates could not be longitude and latitude. Other precisions were not run. It was not run on this release, whose engine code for it is the same as that run's by a reading, and it is not named in KNOWN-LIMITATIONS.

The other faults found while this release was walked through are in KNOWN-LIMITATIONS.

## Before you install

- The installer is not code-signed, so Windows may say the publisher is unrecognised. The SHA-256 above is the only check this release offers.
- If the Microsoft WebView2 runtime is absent, the setup program downloads Microsoft's bootstrapper for it. That is the only network access in the install. That case was not tried.
- v0.2.0 runs on Windows only, holds one file at a time, does no reprojection and cannot export a dataset in degrees.

## How it was checked

- The installer is built by CI from the tagged commit, which was the head of branch `release/v0.2` when it was tagged.
- The operator sat rows of the manual walkthrough for this release, in sittings up to 2026-12-16. Not every row was sat.
- The walk of a packaged build on a clean Windows account, which was made for v0.1.0, was not repeated for v0.2.0.

## Licence

The code is under AGPL-3.0-or-later; `LICENSES/README.md` says which licence applies to which part. Corresponding Source: this repository at tag `v0.2.0`. The installed application carries its own notices.
