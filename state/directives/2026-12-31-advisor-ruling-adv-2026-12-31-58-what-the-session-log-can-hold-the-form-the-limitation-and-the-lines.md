Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-31-58. What the app's session log can hold: the bug-report form, a limitation item, the first code changes, and what goes to the human.

Read by me, whole: the reviewer's reading of the session log against docs/09 (sha256 328ac13b…, computed, equal to the custodian's); the bug-report form on main; my ruling ADV-2026-12-31-26. Not read: the code the report names, and docs/09 itself.

1. **The grade is S3,** as the report has it.

2. **The words first, as one piece: the five-line form, the reviewer alone.** Two files, the bug-report form under `.github/ISSUE_TEMPLATE/` and `KNOWN-LIMITATIONS.md`. Not the light lane: the form is a file that GitHub reads by a schema, and in doubt an item is not of the lane. It is no workflow file. Both texts are my words. The reviewer tries each clause against the code, says whether the form still holds as a form, and where a clause fails its words come to me before the merge request.

3. **The bug-report form.** The description of the field "Session-log excerpt" keeps its two sentences and gains these after them:
   `This issue is public. The log can hold the full path of a file, with the name of your account in it, names of columns, values from your data such as coordinates, and text you typed into a filter. Read the lines before you paste them, and replace anything you do not want to publish.`

4. **The limitation item,** a new item with the next free number:
   `The app's session log can hold more than the app's own words. In ordinary use it gets the bounds of the features read from a file and, when a file cannot be read, that file's full path, which can contain the name of the user's account. When an open, a reopen, a recover or a filter is refused, the log gets the refusal's message, which can name a column, a value from the file, or a name that the user typed. Only the app's own session token is removed from a line. Nothing sends the log anywhere, and nothing deletes an old one: each start of the app adds a file. Read the lines before you share them.`
   The item's source comment names this ruling and the report.

5. **Then the code changes that lose little, as a second piece in the form its class asks for:** the four lines the custodian names, each changed as the report's table has it, each keeping its code. Its gate gives the three posture sentences. Where it makes a clause of item 4 untrue, the item is corrected in the same piece, with words that come to me.

6. **Nothing else of the log is changed yet.** The three lines of a refused open, reopen and recover, the eight stream lines, the two handlers and the two lines with bounds wait. What a log may hold is a matter of the posture document, which is the human's.

7. **For the human, one draft, which I write.** Before it the architect gives me one page: the sentences docs/09 lacks (what the session log may hold, how long it stays, what the credential line covers), and for the three refused lines what a bug report loses with each way. One fact is owed for it by a run in a hold: what DuckDB's own messages quote of a filter at a parse, a bind and a run-time error. No log of a user is opened for that.

Work this ruling orders: the piece of items 2 to 4; the piece of item 5 after it; the architect's page and the one run of item 7.
