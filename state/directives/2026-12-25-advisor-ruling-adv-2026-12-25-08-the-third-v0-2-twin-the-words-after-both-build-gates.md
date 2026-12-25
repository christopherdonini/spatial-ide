Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-25-08. The third twin on `release/v0.2`, a file's own `file_row_number` column is refused at the open: the words after both build gates, the small comment lines, and the later merge into main.

Read by me, on main at 4d671585bb549eba05f4aa34911ac04140f3b39b: the custodian's joined paper, whole; of the reviewer's build gate its first lines, its checks 7 to 11, its findings and its list for the advisor; of the architect's build gate its first lines, its sections 3 to 6 and 10 to 12, its findings, its corrected words and its list for the advisor; the form's section 2.4 and section 9; my ADV-2026-12-24-44. Read at the branch's head 79730ba29d4ade202b73ac7c708282e42d459a9b: the places in KNOWN-LIMITATIONS, QUICKSTART and SKP-V0 where the words go. Not read: the code, the tests, the reports of the runs R5 and R6, the other sections of both gates.

Both build gates ended PASS WITH NOTES with no blocking finding, and each says of posture (a), (b) and (c): changes nothing. The architect's verdict does not cover the runs R5 and R6, which it did not have; the reviewer read R5 and ran the suites.

1. Item 106 of KNOWN-LIMITATIONS on the branch. The bold line is main's. The paragraph is the form's with the one sentence on a saved project that both gates give, letter for letter. The comment under it is my wording. The whole text below is inserted before the line that begins "<!-- A line at column 0, so that item 107 starts its own list"; it ends with one empty line. 1824 bytes with its last line end, sha256 5ee340f170334e0ef24f158976a20eaba5269e714c9d74c9d98c4857c7cc71c5; the paragraph without its four spaces is 962 bytes, as the custodian's paper has it.

```
<!-- A line at column 0, so that item 106 starts its own list and renders as 106 (as for item 42, PR #215 gate 1, D-2). -->
106. **A file with a column of its own named `file_row_number` does not open by row position.**
    Item 3 says that a single file with no `id` column opens with its features identified by their position in the file. A file that also has a column named `file_row_number`, in capitals or not, is an exception: it is refused, whatever that column holds, because the app reads the row position under that name. The app then asks you to declare an identity column. The list it offers names 64-bit integer columns only; type the name of a narrower one. You can declare that column too, if it is of an integer type that item 3 admits and holds no negative, missing or repeated value. If no column of the file can serve, the app does not open it. A project that was saved with no declared column, and whose file has such a column and no `id` column, is refused when you open it, and no declaration form is shown there: open the file itself, declare a column and save a project in another folder. The filter, the style and the view of the old project are not taken over.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words. The bold line is item 106's of main. The paragraph came with the third v0.2 twin on this branch, ruled in ADV-2026-12-24-44 (item 3) and ADV-2026-12-25-08 (item 1) from both of its build gates (state/consults/gates/2026-12-25-v0-2-twin-3-a-files-own-row-number-column-is-refused-build-gate-architect.md and the reviewer's gate beside it, both on main); its sentence on a saved project is the gates' own. Main's sentences on opening by choice and on unsaved changes of an earlier version are left out, because this branch has neither. -->

```

2. Item 3, one sentence at the end of its paragraph on v0.2.0, after "A file whose `id` column cannot serve is still refused." and one space, on the same line. The line is then 817 bytes without its line end, sha256 b98baa963133dc82558923b3fa890136a3334d4288d4281c2f91dcfc8b462f22.

```
A file with no `id` column that has a column of its own named `file_row_number`, in capitals or not, is refused too, until you declare a column that can serve (item 106).
```

3. QUICKSTART takes the architect's words, with "in capitals or not": as proposed, the sentence says of a file whose column is written in capitals that it opens, and it does not.

Old:
```
  integer column named `id`. A file with no `id` column opens, its features identified for this
```
New, two lines, 187 bytes without the last line end, sha256 6073e213f47c675c64b35926e78316049fe7e25a6bf217f74d670da87d8448b8:
```
  integer column named `id`. A file with no `id` column (unless it has a column of its own named
  `file_row_number`, in capitals or not, item 106) opens, its features identified for this
```

4. The note in the branch's SKP-V0. The architect's text and place, with two changes of mine. It stands in the form that the other notes of section 8 without a new literal have on this branch, a heading of its own and the text under it, so that it does not read as a part of the entry on `skp/0.14` above it. Its date is 2026-12-25. The heading is my wording, made of words of the note; the text under it is the architect's from "`engine.identity_unusable` has one more cause" to its end, byte for byte (568 bytes, sha256 642e00da503985e170bf8e3e22d8548a4ffd52cc38e5531e18506b5081ccdaa3). It is inserted before the line "## 9. Attribute projection on `viewport_query`", after the empty line that ends the entry on `skp/0.14`, and ends with one empty line. 698 bytes with its last line end, sha256 1582cec62a544934080790c752b99bdadeb0664e69f8c7185410a4ab73618e1d.

```
### Note: `engine.identity_unusable` has one more cause, a file's own `file_row_number` column (2026-12-25; no literal change)

`engine.identity_unusable` has one more cause: an open with no `id` column and no declared column, of a file with a column of its own named `file_row_number`, in any A-to-Z letter case. `detail` names the column and the reason, and `message` is `refused: ` and that `detail`. No code, no key of `fields` and no member of `SkpError` is added, removed or renamed, so the literal stands at `skp/0.14` (§4 item 13). One error fixture is added, `v0-error-identity_unusable-own-row-number-column.json`; no existing fixture changes. `protocol/data-plane/` has an empty diff.

```

5. ADR-016's note stands as fenced in ADV-2026-12-24-44 item 8, signed by both gates with no clause untrue. It lands as its own commit after the commit of the words.

6. The two words in two test comments: yes, as the reviewer's check 8 gives them. The two counts in the doc comments of the engine's error file: yes to both, "ADR-016's causes." and "They are". These four are comment lines only and go into the commit of the words. No line of code changes after the build gates.

7. The reviewer's narrow read of that head signs: every clause of my comment under item 106; the heading of item 4; that item 3's sentence and QUICKSTART's words read true where they now stand; that the four comment lines of item 6 are as ruled and that no code line changed; and that the reports of R5 and R6, filed on main, give no stop of the form's section 5. A clause it finds untrue comes to me before the merge request.

8. The pull request's body and the closing amendment take what the joined paper's part 8 lists: the one line more on a column whose values equal the row positions and on `publish-bundle`; no clippy run is claimed; the declared name read under another name is still refused as before; the two missed predictions, R7 on `verify-mutation` and R2 on a clippy run, are recorded.

9. The later merge of `release/v0.2` into main. Main's texts stand there for the note in SKP-V0, for item 3 and for QUICKSTART too, beside main's note at ADR-016 and main's item 106, which ADV-2026-12-24-44 item 10 names. The branch's note says that the literal stands at `skp/0.14`, which would be untrue on main. I rule the words of that merge when it comes, as item 5 of the human's approval of ADV-2026-12-17-05 has it.

10. The order is the joined paper's part 10: one commit of the words of items 1 to 4 with the comment lines of item 6; ADR-016's note as a commit of its own; the reviewer's narrow read; the pull request against `release/v0.2`; the result of the macOS job; the closing amendment; the merge request.

11. For the human, with the release texts when all five twins are on the branch: the release notes' sentence "A file with no `id` column now opens." has this exception. Nothing of the release texts changes before then.

Work this ruling orders: the commit of the words and comment lines; the commit of ADR-016's note; the reviewer's narrow read with the signings of item 7; the pull request against `release/v0.2` and its closing amendment.
