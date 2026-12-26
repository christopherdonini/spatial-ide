SIGNED — item 112, the sentences on the run of the app, at 2f2de7f67, reviewer: clauses true 22 of 22; pairs as ruled 4 of 4; other bytes changed no; comment line right yes

Reviewed: cut/dates-shown-step-1 @ 2f2de7f6734876f5b8b19e517cac30a629cbf2d1, parent a05e8d5b2f645ae444e5ab1414c9718d1ffe9e26. By reading alone. Correctness: none. Evidence: none. Documentation: none that must be fixed; one thing to know in 4.

**1. The commit**
- One file, KNOWN-LIMITATIONS.md, two lines out and two in. No code line and no test line.
- By script, each of the four old texts occurs once at a05e8d5b2 and each new text once at 2f2de7f67. The old file with the four pairs applied equals the new file whole.
- The paragraph's line is 1424 bytes, sha256 60f92259…f37ed. The comment line is 5389 bytes, sha256 8b9e55b1…2855d94. Both are as ruled.

**2. The clauses**
"Report" is the R3 report; "json" is a2-result.json; "A2 log" is t-07-a2.log.

| # | Clause | True | Shown by |
|---|---|---|---|
| 1 | window, times of day and timestamps: read from the code | yes | no file of R3 held such a column (19, 20) |
| 2 | the app was not run on these files | yes | R3 opened date-column, attributes-multitype and filter-zoned only |
| 3 | on 2026-12-25 | yes | report, run date; the logs' file times |
| 4 | the app itself, on Windows | yes | report: the real exe, spatial-ide-shell.exe, taskkill; logs: drive paths |
| 5 | another small file written for the check | yes | report: date-column.parquet, 6911 bytes; its generator's comment names run A2 |
| 6 | with a date column | yes | json atList: d, Date32 |
| 7 | Feature tab: year, month, day | yes | json feature: 2024-03-15, 1969-12-31 |
| 8 | Table: the same | yes | json table: those two, 0001-01-01, 9999-12-31 |
| 9 | Feature tab: day outside the years, sentence with its number | yes | json feature: 2147483647, -2147483648 |
| 10 | Table: the same | yes | json table: those two, -719163, 2932897 |
| 11 | the Table cut it | yes | cut true for all four, 401 to 429 px in 160; a2-table.png shows the ellipsis |
| 12 | the Feature tab showed it whole | yes | a2-feature-2147483647.png: wrapped over four lines, nothing missing |
| 13 | Colour by did not offer the column | yes | json colourBy: the placeholder and zone |
| 14 | the list after @ named it with its type | yes | json atList; a2-at-list.png |
| 15 | comparison with a plain number refused, with name and type | yes | json refusal for d > 0: column d, "type is Date32" |
| 16 | in the app, no filter with a date literal | yes | A2 applied d > 0 only; A1 applied id = N and zone = 'residential' |
| 17 | in the app, none with a function | yes | the same |
| 18 | no bundle was exported | yes | no export or publish step in either driver; none in the report |
| 19 | the file held no time of day | yes | atList is id, d, zone, bbox; it leaves out only the geometry column |
| 20 | the file held no timestamp | yes | the same |
| 21 | a date rewritten as text not tried (kept words) | yes | none in R3 |
| 22 | files from other programs not tried (kept words) | yes | the project's own generators wrote the two files with a date column |

**3. The narrowed sentence**
- It is true: R3 showed the window for a date column and for no time of day or timestamp.
- The paragraph reads as one text. "these files" are those of 24 December, and the new sentences speak of "another small file", so the two do not clash.
- The engine's refusal of a date literal and a function (second run) stands beside "In the app, … was not tried" without contradiction. The new part carries its own date, so the opening "Confirmed 2026-12-24" does not cover it.

**4. The comment line**
- The clause lists five things: the text, the sentence and where it is cut, Colour by, the list after @, and a refused comparison. Each is in the report's table or lines, and nothing is listed that the run did not show.
- The path is right: the file is on main at 823304625, the same bytes as the copy I read. The commit is right: the report's opening and closing checks name a05e8d5b2f645ae444e5ab1414c9718d1ffe9e26, and it is this commit's parent.
- To know, not a fault in the words: that report is not in the branch's own tree at 2f2de7f67, since main at 823304625 is not taken in. A cite check that reads the branch alone will not find it; one that reads the branch merged with main will.

**5. Read as more than was seen**
Nothing that blocks. Two limits a careful reader could miss; neither makes a sentence untrue:
- The list of what was not tried in the app is not complete. The comparison with plain text, `d > '2024-01-01'`, was not tried there either. The paragraph claims only the plain number, so it does not overstate.
- That nothing of a refused filter is applied, and that the filter before it stays, still rests on reading. In R3 no filter was active before d > 0. The old, wider sentence covered this for the user; now only the comment line says it, and says it rightly.

The run also opened a second file with a date column (attributes-multitype.parquet, part A1), which the paragraph does not mention. It showed dates the same way in the Feature tab, so the paragraph says less than was seen there, not more.

**Departures**
- Beyond the three files named, I read in the run's folder the two drivers, t-01, t-03 and t-04, and four pictures.
- I took the sha256 of date-column.parquet in the piece's worktree; it equals the report's.
- I read git objects of main at 823304625 to resolve the cited paths.
- One script, D:/wt-data/dates1-sign-1225/r/check.mjs. Nothing else was written or changed.

REPORT PATH: state/consults/gates/2026-12-25-dates-shown-step-1-item-112-the-sentences-on-the-run-signed-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged. The reading that ADV-2026-12-25-19 item 4 orders; it carries no gate's verdict, so the gate log has no row for it.**
