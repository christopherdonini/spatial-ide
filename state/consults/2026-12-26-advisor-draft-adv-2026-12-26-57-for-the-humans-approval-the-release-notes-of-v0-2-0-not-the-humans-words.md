# The advisor's draft ADV-2026-12-26-57, for the human's approval, not the human's words and not in force: the release notes of v0.2.0 for the branch with all seven repairs

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders. It is not in force: it holds only when the human types its approval in the custodian's session, and nothing is written to the notes file before that. One word of the file as received, the human's first name on its line 1, is masked here to `<user>`, the only change (the file as received: 4526 bytes, sha256 638b78e1428b762a7cde97d26cf8e601088b860fd6b6175d304e261641587c48).*

Draft for `<user>`'s approval.

ADV-2026-12-26-57. Drafted by the advisor. It is not the human's word until the human approves it in the custodian's session.

To the custodian, 2026-12-26.

The release notes of v0.2.0, for the branch with all seven repairs.

1. The release notes of v0.2.0 are the text filed on main in `state/consults/2026-12-26-the-release-texts-of-v0-2-0-the-second-draft-as-adv-2026-12-26-54-leaves-it.md` (8522 bytes, sha256 96e1dd56bc4a0e3db83cfef2ad46e50f5dbf1c0e233942f719f41300701e0d27), under its heading "The release notes". It takes the place of the notes I approved in ADV-2026-12-21-01. Write it to the notes file. BYTES, SHA256 and OWNER are filled in at the release, as before.

2. It differs from the notes I approved in these lines, and in nothing else.

   Under "Since v0.1.0", two lines now read:

```
- A GeoParquet file of version 1.0.0 or 1.1.0 that declares EPSG:4326 now opens. One with no `crs` key opens too, unless the open-time check finds coordinates in it that cannot be longitude and latitude. v0.1.0 refused both.
- A file with no `id` column now opens, unless it has a column of its own named `file_row_number`, in capitals or not: such a file is refused until you declare a column that can serve (KNOWN-LIMITATIONS, item 106). v0.1.0 needed an integer identity column.
```

   Under "Faults this release is known to hold", five entries are new, after the three I approved:

```
- **An area cut short at the render budget.** When the map reaches its render budget, it can take only part of an area that is arriving, or none of it, and that area can then stay unfilled for as long as any of it is in view, even after you zoom in as the status line advises. What can fill it is to move the map well away until none of that area is in view, to stop there for a moment, and then to move back; one try may not be enough. It was seen in a run of the app built from `main`; by a reading this release can do the same, and the app was not run for it on this release. A repair is planned, and not in this release (KNOWN-LIMITATIONS, item 117).
- **A file that describes its geometry twice.** If a file holds two texts that describe its geometry, or one such text gives the same entry twice, and the two differ, the map can show another geometry column, take another coordinate reference system than the one meant, or leave features out, with no message (item 119).
- **Columns with the same name.** Where two columns of a file have the same name, or names that differ only in the case of the letters A to Z, the values shown under a column's name can be another column's, with no message, and a filter, a colour or an `id` that you set by that name uses those values (item 120).
- **Dates, times and durations.** A column that the app reads as dates, times of day or timestamps is neither shown nor filtered, and a duration, a date or a time that the file stores as a plain whole number is shown as that number, with nothing to say what it counts (item 121).
- **Shapes with an empty part.** A shape made of several parts, one of them empty, or a line shape of several parts that has no part at all, stops each request of the map that reads it, so other features can be missing from the map too (item 122).
```

   Under "How it was checked", two lines are new:

```
- The repairs that went into this release after those sittings were reviewed, and run by tests and scripts; the operator did not sit them.
- In test runs of development builds of this release's branch, driven by a script, the window of the app went away; the cause is not known, and a later try did not show it again (KNOWN-LIMITATIONS, item 124).
```

3. The tag message stays as I approved it in ADV-2026-12-21-01, byte for byte.

4. Two sentences of the notes I approved stay as they are. The reviewer could not check them, because they rest on me: "The other faults found while this release was walked through are in KNOWN-LIMITATIONS." and "The installer is built by CI from the tagged commit, which was the head of branch `release/v0.2` when it was tagged." I make the release so that the second is true.

5. I tag only after the advisor has told me three things: that the seventh repair is on `release/v0.2`; that the branch's checks are green; and that the reviewer's last read of both texts found every sentence true at that commit. If that read finds a sentence untrue, the advisor brings me the changed text first.

6. The rest of ADV-2026-12-21-01 stands. The tag, the release and its page are mine to make.
