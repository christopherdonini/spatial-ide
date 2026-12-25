Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-25-19. Dates shown, step 1: the two last texts for item 112 of KNOWN-LIMITATIONS, after run R3 at a05e8d5b2f645ae444e5ab1414c9718d1ffe9e26.

Read by me, on main at 823304625b0e7d5f23088dd091be681a56603fc7: the tester's report of run R3, whole, with the custodian's note at its end; at the piece's head, item 112's paragraph that begins "Confirmed 2026-12-24" and its comment line. Not read: the run's logs and pictures, which are not on main. That the run was made on Windows I take from the custodian and from the commands the report names.

1. The paragraph "Confirmed 2026-12-24". Two pairs. The first narrows one sentence, which would otherwise say of dates what is no longer so; the second adds, at the paragraph's end, what the run showed and what it did not.

Old, once:
```
What the app's window shows is read from the code; the app was not run on these files.
```
New:
```
What the app's window shows of times of day and timestamps is read from the code; the app was not run on these files.
```
Old, once, the paragraph's end with its closing mark:
```
A date rewritten as text was not tried, and neither were files from other programs.*
```
New:
```
A date rewritten as text was not tried, and neither were files from other programs. On 2026-12-25 the app itself was run on Windows, on another small file written for the check, with a date column. The Feature tab and the Table showed a date as year, month and day, and a stored day outside the years 1 to 9999 as the sentence with its number, which the Table cut and the Feature tab showed whole. Colour by did not offer the column, the list after @ named it with its type, and a filter that compared it with a plain number was refused with the column's name and type. In the app, a filter with a date literal or a function was not tried, no bundle was exported, and the file held no time of day and no timestamp.*
```
The paragraph's line is then 1424 bytes with its four spaces and without its line end, sha256 60f922593722513af963adba4c85e87dac152563e4c94e1a86943861199f37ed.

2. The comment line. Two pairs. The first is the reviewer's clause from its narrow read, with the report's path filled in; each part it lists is in R3's report. The second names this ruling.

Old, once:
```
every sentence on the window;
```
New:
```
every sentence on the window, but for what the run of the app showed on a date column (its text, the sentence for a day outside the years and where it is cut, Colour by, the list after @, and a refused comparison: state/consults/gates/2026-12-25-dates-shown-step-1-run-r3-at-the-final-head-tester-report.md);
```
Old, the line's end:
```
the second the architect's with its last clause in the advisor's words. -->
```
New:
```
the second the architect's with its last clause in the advisor's words. The sentences on the run of the app of 2026-12-25 were ruled in ADV-2026-12-25-19 on the tester's report of that run, made at a05e8d5b2f645ae444e5ab1414c9718d1ffe9e26. -->
```
The comment line is then 5389 bytes with its four spaces and without its line end, sha256 8b9e55b1b5932b2ce500778e7fb7b6411e687a787f25fe4bbca09562a2855d94.

3. Behind the words. From the report's table and its lines: the Feature tab's and the Table's texts for a date and for a stored day outside the years, the cut in the Table's cell, Colour by, the list after @, and the refusal of `d > 0` with its code, the column's name and its type. That no filter with a date literal, no export and no time or timestamp was in this run is the custodian's list, which I checked against the report: it names none of them.

4. The words of item 1 are mine, and no gate has read them. The reviewer signs each clause of item 1's two new texts against R3's report, by reading alone, with no run, while CI runs at the commit of words. Its lines go to main with the merge request. A clause it finds untrue comes to me, and the merge request waits for that.

5. Then as the custodian has it: one commit of words with no other byte changed, CI at that head, both amendments of the form, the pull request and the merge request. The piece changes Rust files, so it waits for its macOS job.

Work this ruling orders: the commit of words; the reviewer's signing of item 4; the merge request.
