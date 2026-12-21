# The advisor's draft ADV-2026-12-21-01, for the human's approval, not the human's words and not in force: the tag message and the release notes of v0.2.0

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders (`state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-22-what-goes-to-the-human-is-one-draft-draft-d-taken-as-standing-rules-the-sittings-checkout-a-worktree-on-d.md`) and ADV-2026-12-21-02 item 5 orders (`state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-02-the-release-texts-read-taken-adv-2026-12-20-23-withdrawn-adv-2026-12-21-01-replaces-it.md`). It is not in force: it holds only when the human types its approval in the custodian's session. It replaces the draft ADV-2026-12-20-23 (`state/consults/2026-12-20-advisor-draft-adv-2026-12-20-23-for-the-humans-approval-the-v0-2-0-tag-message-and-release-notes-not-the-humans-words.md`), which ADV-2026-12-21-02 item 2 withdraws, and takes the reviewer's words in six places from its read (`state/consults/gates/2026-12-20-v0-2-0-tag-message-and-release-notes-draft-read-reviewer.md`). Before filing, the custodian's check script (outside the tree, 5658 bytes, sha256 51caf8192cec3dd5d18cfa5146d5b34bd96204971b5cb46cee810239a8e133e1) printed 16 pass lines and no FAIL: fences T and N differ from those of ADV-2026-12-20-23 as filed only at fence T's lines 4, 7 and fence N's lines 3, 35, 42, 47, each new text the reviewer's words, and both fences' figures are as stated below (ADV-2026-12-21-02 item 4). One word of the file as received, the human's first name on its line 1, is masked here to `<user>`, the only change (ADV-2026-11-26-07). The text below the rule is the advisor's file as received with that word masked: as received 5858 bytes, sha256 e24f6a7e07c336832e56373253fefcf37eed9ab8f8417d3c3b78c46045570ace, 2026-12-21T01:31:57Z (the file's modification time); as filed below the rule 5859 bytes, sha256 6b869ce8b57ce75267b76a63675cf0d1909780b0c2b70c80d2546d98b54a3d5d.*

---

Draft for <user>'s approval.

To the custodian, 2026-12-21. On the tag message and the release notes of v0.2.0. The advisor drafted both texts and the reviewer read them sentence by sentence; they are mine once I approve this. This draft replaces the advisor's draft ADV-2026-12-20-23, which the advisor has withdrawn.

1. The tag message of v0.2.0 is the text of fence T below.

2. The release notes of v0.2.0 are the text of fence N below. Three fields in it are filled in before I publish, and nothing else changes: OWNER, the account's name in its three links; BYTES and SHA256, the installer's size and hash from the build that CI makes of the tagged commit.

3. You write each text to a file and give me the two paths. You fill the three fields when the tagged commit's build exists, and you show me that the hash you wrote is the one CI printed and the one of the file I downloaded.

4. The tag, the release and its page are mine to make. Nothing here changes what v0.2.0 contains.

Fence T: 7 lines, 270 bytes with the last line feed, sha256 2495792e333de7b1c25d9f8c6b438c2c26d6db523247c5634aebd1a56a946d30.

````text
Spatial IDE v0.2.0

The second packaged build of the prototype, for Windows x64.
It was made at the head of branch release/v0.2.

What it does: README.md.
What it does not do, and the faults it is known to hold: KNOWN-LIMITATIONS.md, with one more in the release notes.
````

Fence N: 53 lines, 4314 bytes with the last line feed, sha256 dbf0d3836710a00ee6ba16e62e973ed4a293e9b8f3ae1e137ffde222b8a3317f.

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
````
