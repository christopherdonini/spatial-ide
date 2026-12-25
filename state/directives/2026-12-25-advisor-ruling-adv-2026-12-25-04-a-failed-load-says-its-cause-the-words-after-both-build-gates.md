Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-25-04. Repair B, a failed load says its cause, at 0158ad4acb3630fe78bbda0afb99da24b52f401d: the words after both build gates.

Read by me, on main at 7ece3cefa001429c0b7125799da8f27b95947901: the custodian's joined paper, whole; the architect's build gate in its sections 6 to 9, its findings and its list for the advisor; the reviewer's build gate in its sections 4 to 11, its findings and its list for the advisor; items 107 and 113 of KNOWN-LIMITATIONS and the last note of ADR-028 on main; Part AN of the walkthrough in its opening and row AN3; my ADV-2026-12-24-53. Not read: the code; the other sections of both gates; the worker's report.

Both gates ended PASS WITH NOTES with nothing blocking. Both sign every clause of the two messages, and both say of posture (a), (b) and (c) that the piece changes nothing.

How I chose where the gates differ. In fact: the reviewer's "asks for a new first load" stands everywhere, because its probe P8 saw a code told again after a new look was asked for and refused. In shape: item 113 takes the reviewer's three places and its paragraph, which describes the two messages without quoting them; the note for ADR-028 and the Part take the architect's fuller text. No text says that an export stops at a feature that is too large. Each text below is composed from both gates' words, so the reviewer signs every clause of every one at its narrow read after main is taken in. A clause it finds untrue comes to me before the merge request.

1. Item 113 of KNOWN-LIMITATIONS. Six places; each Old stands once in the file on main, and the item is the same on the branch.

(a) In the item's paragraph. Old:

```
but it gives no cause, and neither the attention strip nor Problems (item 77) lists the failure. Only when the load fails because the file changed or can no longer be watched does the attention strip say so (items 23 and 57), and then the status bar does not.
```

New:

```
but it gives no cause. The attention strip gives it, or Problems does (item 77). When the load fails because the file changed or can no longer be watched, the attention strip says that instead (items 23 and 57), and then the status bar says nothing of loading.
```

(b) One new line directly after that paragraph and before the first point, after the item's four spaces. The reviewer's paragraph, with the architect's sentence on item 79:

```
When a load of the map's data stops with a failure, the attention strip shows a report: what the app can say of it, a code, and the message. Characters that do not show are replaced, and a long message is cut. Where the app received no code, the code shown is `stream-failed`. For a row the app cannot read (`engine.wkb`) and for a feature that is too large (`engine.feature_too_large`), the report says that any load that reads the row stops in the same way, and that a filter that leaves the row out can let the rest load. For every other code it says that the app could not tell whether trying again would help. The load of an area of the map is reported in the same way. Each code is reported once until the app asks for a new first load; a later failure with the same code is written to the session log alone. So after you dismiss the report, a pan or zoom to another row that cannot be read brings back at most the status bar's sentence, which advises to pan or zoom again, and that does not help for such a row. The report stays until you dismiss it, the app asks for a new first load, or another file or project is opened, also when a later load has worked. While the strip shows something else first, the report stands in Problems alone (item 83). If the places in Problems are full, it is not kept (item 79). For a row with no geometry, the message gives a row number that is not the row's number in the file (item 31). A message from the database can hold the file's path, a part of the filter or a value from the file.
```

(c) In the third point. Old:

```
and a first load that failed is then told only in the session log.
```

New, the reviewer's words with the architect's "until it goes":

```
and says nothing of a first load that failed. The report in the attention strip or in Problems does, until it goes, unless its code was already reported since that load was asked for; the session log has it in every case.
```

(d) In the fourth point, the architect's sentence, with Problems beside the strip. Old:

```
and not that the load failed.
```

New:

```
and not that the load failed. If the load then fails, the attention strip or Problems says so.
```

(e) The line on how it was found. Old:

```
was seen to go when the file changed.*
```

New, on the worker's runs of the app suites that the reviewer's section 6 gives:

```
was seen to go when the file changed. In later runs of the app, on that file and on one whose last row is cut short, the report was seen in the attention strip.*
```

(f) The item's comment. Old:

```
its advice does make a new request. -->
```

New:

```
its advice does make a new request. The sentences on the report in the attention strip and in Problems were ruled in ADV-2026-12-25-04, from both build gates of the form governance/forms/frontends/A-FAILED-LOAD-SAYS-ITS-CAUSE-FULL-PREREGISTRATION.md. -->
```

With all six the item, from its number to the end of the line on how it was found, without the comment, is 5027 bytes, sha256 7daff454cddc7fe7d105bde81a5a26bd46c667ab407b3ef96d784839632e7125; its lines are, in order: 116, 746, 1534, 415, 683, 658, 244, 271, 352 bytes. The comment line is then 2086 bytes, sha256 55e001d4333a95270810c1975d5660dfc7519f02593b254d9d2103ac0df6fcef.

2. Item 107, one clause, the reviewer's. Old:

```
and it comes back when the same row stops it again.
```

New:

```
and it comes back when the same row stops it again. The attention strip or Problems gives the code and the message, once for each code until the app asks for a new first load (item 113).
```

And in that item's comment, Old "eleven small files, the engine and not the app. -->", New:

```
eleven small files, the engine and not the app. The sentence on the attention strip and Problems was ruled in ADV-2026-12-25-04. -->
```

3. The dated note for ADR-028, appended at the end of the file after one empty line; nothing above it is changed. The heading, one empty line, and the body. The architect's text, with "is asked for" and the reviewer's two sentences on the session's end and on the status sentence. If the commit is made on another day, the date in the heading is that day's and nothing else changes.

```
## Appended note, 2026-12-25 (the advisor's ruling under the delegation of 2026-11-13): the cause of a failed load is told on the attention strip and in Problems

> **Trigger.** The appended note of 2026-12-24 on a failed first look says that, once a plan has run or after a Cancel, a failed first look is told only in the session log. The piece of the form `governance/forms/frontends/A-FAILED-LOAD-SAYS-ITS-CAUSE-FULL-PREREGISTRATION.md` changes that. **What changes.** When the stream of a first look or of a tile started and then failed, and the app did not cancel it and the session did not end, the app raises a report in the attention strip and in Problems: a sentence, the code and the message, once for each code until a new first look is asked for. It does so before a plan, after one, and after a Cancel that left the look running. The report goes when it is dismissed, when a new first look is asked for, or at the next open. **What does not.** This ADR's persistent status, its sentences and when each shows are unchanged. So are the latch, the protection, the cover, the accounting of the tiles, the requests and the log lines. The end of the session keeps its own block. **What is left.** The cause of a later failure with a code already told, and of a tile refused before its stream starts, is told only in the session log. A report speaks of a load and not of the view shown, so it can stand beside the complete sentence. The status sentence still advises a pan or a zoom over a row that stops every load that reads it. **Consequences.** ADR-006 class 1; no wire change; no performance claim. **Reopen.** A report that comes back after it was dismissed with no new first look asked for, or one shown for another open, reopens this as a defect.
```

1760 bytes, sha256 de857fd5a4712cdde993cc2492ab4da9c5ebf482083efcaeeb95e2182646f636.

4. The walkthrough's new Part, AP, appended at the end of the file after Part AO's result log. The architect's Part with its letters set to AP and one sentence of mine on whose wording the rows are:

```
## Part AP — why a load of the map stopped: the report in the attention strip and in Problems, Dismiss, a new first load, and another try over the same row (a-failed-load-says-its-cause)

This Part is the Operator gate of `governance/forms/frontends/A-FAILED-LOAD-SAYS-ITS-CAUSE-FULL-PREREGISTRATION.md` §10, with a blank result log. **No duration appears in the rows or expected outcomes** (`docs/08_Testing.md`; ADR-018). The two sentences of the report are the advisor's, not the human's, and wait for the human's sight. The rows are the architect's wording at its build gate, fenced by the advisor, and are not the human's. This Part is run on Windows.

**Before AP1:** read the form's section 13, the last amendment first, and record its number below. Make the two files once: `cargo test --locked -p spatial-kernel --test manual_walkthrough_fixtures generate_the_broken -- --ignored --nocapture`. They land in `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\`, outside any user's own folders. `broken-first-row.parquet` holds 5,000 points, the first cut short. `broken-last-row.parquet` holds 50,001 points, the last cut short. Do not copy them into a folder of your own: a message in the strip can hold a file's path, and a log that holds such a path is not committed.

| # | Step | Expected outcome |
|---|---|---|
| AP1 | Click **Open GeoParquet…** and select `broken-first-row.parquet`. Read the attention strip, then the status bar. Press Ctrl+J and open the **Problems** tab. | **Watch:** nothing is drawn. The strip shows one report: "A load of the map’s data stopped, because a row it read cannot be loaded. Any load that reads this row stops in the same way. A filter that leaves this row out can let the rest load.", then the code `engine.wkb`, then a message that begins `wkb: truncated`, and a **Dismiss** button. The status bar reads "The map couldn’t load data from this file. Reopen the file to try again." Problems lists one row, `Shown above in the attention strip.` **The finding:** no report, or more than one. |
| AP2 | Click **Dismiss** in the strip. | **Watch:** the report goes from the strip, Problems reads `No problems for the dataset on the map.`, and the status bar's sentence still stands. **The finding:** the report comes back by itself. |
| AP3 | Open the same file again. | **Watch:** the report of AP1 is there again, with no line that begins `Raised`. |
| AP4 | Type `id > 0` in the Filter section and press Apply. When the map is still, press Clear. | **Watch:** after Apply the points are drawn and the strip is empty. After Clear the report is there again. |
| AP5 | Open `broken-last-row.parquet` and wait until the status bar reads "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." Read the strip. Click **Dismiss**. Then pan a little, so that the middle of the points stays in view, and wait until the map is still. | **Watch:** before the pan the strip shows the report of AP1 once. After the pan the status bar's sentence is there again and the strip stays empty. This is the limit KNOWN-LIMITATIONS item 113 gives. **The finding:** the report comes back after the pan. |

## Result log

Fill in after running Part AP. Put each answer under its line as whole fenced lines.

- **Date run:**
- **Run by:**
- **Build/commit:**
- **Last amendment read (its number):**
- **AP1 (the report, verbatim; the status bar; the rows Problems listed):**
- **AP2:**
- **AP3:**
- **AP4:**
- **AP5 (the strip before and after the pan; the status bar after it):**
- **The two sentences: the wording you want in the place of either, or "keep":**
```

3639 bytes, sha256 23964c8d9ef45a369e10527582ded5910d104bf1c153a01baeb69bbae7407302.

5. Row AN3 takes the reviewer's way: the step begins with a Dismiss, and the row's expected outcome stays as it is. Old:

```
Do not pan. Click Save project and choose the folder `project`.
```

New:

```
Do not pan. Click **Dismiss** on the report in the attention strip. Click Save project and choose the folder `project`.
```

6. The three source comments and the two mutation comments go in as the gates give them: the architect's D-4 and D-5, the reviewer's D5, and the two lines of the reviewer's check 9.

7. The closing amendment records the unit tests' row as class 8, section 7 not edited, with the figure taken after the last words, and says fourteen files. The pull request's body says fourteen and lists the replaced sentences that are not the human's.

8. Unchanged from ADV-2026-12-24-53: the two messages are my words and go to the human's sight at the next sitting, with the placeholder messages the piece makes more visible; LB7 is owed by whichever of this piece and the covering piece lands second; whether the covering statement's own failure is told with its cause is ruled when both stand.

Work this ruling orders: one commit of words and comments with items 1 to 6; main taken in; the reviewer's narrow read of that head, which signs every clause of items 1 to 5; the closing amendment; then the merge request.
