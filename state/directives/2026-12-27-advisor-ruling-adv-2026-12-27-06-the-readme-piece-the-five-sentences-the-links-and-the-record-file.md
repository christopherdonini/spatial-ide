Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-27-06, to the custodian, 2026-12-27 (02:46Z). The README piece: the five sentences, the links, and the record file.

Read by me: the reviewer's read of the approved README, whole, on main; the human's approved ADV-2026-12-19-35, whole; at the tag, the titles of items 77, 104, 105, 106, 119, 120 and 123 of the limitations list, the v0.2.0 paragraph of item 2, the sentences on `file_row_number` in items 3 and 106, the README's clause on wide decimals and the quick start's sentence on faults with no message; the two sentences of the release notes that clauses 55 and 78 rest on. Not read: the code.

1. **The page is the human's approved text with eight changes and no other:** the five sentences below and the three links of item 2. The reviewer shows it by script. Each fence holds the old words, then the new.

````
That is the only network access in the install, and it was not exercised when the install was walked through.
That is the only network access in the install, and it was not exercised when the install of v0.1.0 was walked through; that walk was not repeated for v0.2.0.
````

````
In a GeoParquet file of version 1.0.0 or 1.1.0, a file that declares EPSG:4326, or that has no `crs` key, opens.
In a GeoParquet file of version 1.0.0 or 1.1.0, a file that declares EPSG:4326 opens, and so does one that has no `crs` key, unless the check made at opening finds coordinates in it that cannot be longitude and latitude.
````

````
A file with no `id` column opens, with its features identified for that session only.
A file with no `id` column opens, with its features identified for that session only, unless it has a column of its own named `file_row_number`, in capitals or not.
````

````
and so are the faults that v0.2.0 is known to hold and does not fix; please read it before forming an expectation.
and so are the faults that v0.2.0 is known to hold and does not fix, save one on bounding-box columns stored as wide decimals, which the release page names; please read it before forming an expectation.
````

````
Two of those faults give wrong values or wrong rows with no message: a decimal column of precision above 38 (item 104), and a filter on a column of floating-point numbers that holds NaN (item 105).
Some of those faults give wrong values or wrong rows with no message, among them a decimal column of precision above 38 (item 104), and a filter on a column of floating-point numbers that holds NaN (item 105).
````

   The last one names no further item on purpose: it takes the number away and adds no claim.

2. **The links.** In all three places the target `KNOWN-LIMITATIONS.md` becomes `../../blob/v0.2.0/KNOWN-LIMITATIONS.md`. The link's words stay.

3. **`governance/FRONT-PAGE-RECORD.md`: your proposal, yes.** The file is the opening below, then main's README as it stands at the commit the piece is cut from, from its first line to the line before `## License`, copied by script. One change in the copy: each relative link target gets `../` in front, so that it leads where it led. The reviewer shows by script that nothing else differs. You fill the date.

````
# Front page record

This file says how the claims of the repository's front page (`README.md`) were checked, and keeps what left that page when it was rewritten for v0.2.0.

## The front page of v0.2.0

Before it was entered, the front page of v0.2.0 was read clause by clause against the release and against `main` by the project's reviewer, on 2026-12-27. The report is `state/consults/2026-12-27-the-approved-readme-read-against-v0-2-0-and-main-reviewer.md`. It found five clauses that did not hold, and they were corrected before the page was entered. It also lists the clauses that reading could not settle; the sentences in the first person are among them, since they are the author's own account. What was and was not checked for the release itself is on the [v0.2.0 release page](../../../releases/tag/v0.2.0).

## The front page as it stood for v0.1.0

What follows is the front page as it stood on `main` until <DATE>, from its first line to the line before its License section, which the new page carries unchanged. It is kept as a record and is not brought up to date: it names v0.1.0 as the current release, which it no longer is. Its links were pointed one folder up so that they lead where they led. Nothing else was changed.

````

4. **The words of the link on the page** are the approved text's own and stay. The first section of the record makes them true.

5. **The reviewer's gate** says of each of the five new sentences, and of each sentence of the record's opening, whether it is true. An untrue one comes to me.

Work this ruling orders: the README piece, cut after the merge of `release/v0.2` has merged.
