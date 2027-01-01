VERDICT: FAIL - the changed link, form gate, reviewer: test 1 red on today's code yes; rows that differ from the table 7, 12, 15, 16 (column Today) and 13 (column After); an honest publish refused only a path given with the `\\?\` prefix whose last part is literal; a K statement shown untrue none; may be built with the mapped drive unrun yes; blocking findings 6, of them wording alone 3; posture (a) changes (b) changes nothing (c) changes nothing
Reviewed: main, detached checkout @ bc235d512a9706ac1fcdcc0c60a8e81690a44e2b; form.md 74d809ac. Way E holds. The FAIL is closed by the corrections below.

## FIRST: a success over a bundle that lacks files, SEEN on today's real program
Command: `publish-bundle --data parcels.parquet --style style.json --viewer <62 files> --out link\out --approve out` plus the licence options. `link` was pointed from `first` to `second` once five script files of the viewer were written.
- Two of three runs: exit 0, record `success`, record names `first/out`.
- `second/out` held build-info.json, manifest.json and 56 viewer scripts. Its manifest lists 64 files and **9 are missing**: style.json, data/part-00000.arrows, NOTICE.txt, index.html and five scripts.
- `first` kept the work folder with the data, and no message said so.
- In the third run the same incomplete folder was ready in `second`; my own time limit ended it before the rename.
- When the link changed between making a viewer folder and creating its first file, the publish failed (3 of 3).
- The same success came in the kernel test, without timing, through the phase hook `WritingViewer`: link changed, link taken away, real folder replaced by link or folder, folder deleted.

With way E: none of this. A changed link ends complete in `first` (3 of 3); a replaced or deleted folder fails.

**Added moment.** It is not among the eighteen: row 7 says "fails" for it. Way E closes it by section 5 items 1 to 3 (link) and item 5 (replaced or deleted folder). Test owed: F2. No check that each listed file exists is owed for a link.

## The seventeen
1. **Seen.** Red for the form's reason: bundle in second, record names first, success; also with a folder grant.
2. **Seen**, change made by hand.
   - 5, 6, 7, 12: in first, complete, hash right, nothing left. Row 5 was changed inside the answer, not with `--approve`.
   - 13: `DestinationMoved`, record `refused`, both folders empty. If the link's target already holds the name, it is `DestinationExists` instead (D2).
   - 14: lands in the new folder.
   - 15: `StagingNotRemoved`, record `failed`, work folder moved along.
   - 16: before, `DestinationNotWritable`, record `failed`; later, `StagingNotRemoved`, nothing left.
   - Rows 13, 16 (before) and the change of case print the path **with** `\\?\` (F1).
3. Missing: the viewer moment; row 13 with the name taken. `publish_unguarded` is covered by item 7 (reading). **Bare name (seen): `--out out` is refused today**, with an empty name in the message, and works after (D1).
4. **Seen.** The ordinary spelling came for every folder tried but one whose name ends in a full stop. It differs from the verbatim one only in the last part: `q6.` lands in `q6`; `nul`, `con`, `aux.txt` fail at the rename, as today. Comparing parents is enough to stay in the recorded folder, not to keep the last name. A path given as `\\?\...\q6.` lands literally today and in `q6` after, so its record then differs from the disk; `\\?\...\nul` works today and fails after. Long path and hidden character: fine. Share: reading only.
5. **Seen:** no refusal for a link that stays, relative paths, another case, deep paths, U+200E in the folder. This volume has no short names. The change of case is refused, as the form says. It cannot pass with the work folder elsewhere at that instant (reading).
6. By reading: `create_dir` has three callers, all in `run_inner`; `remove` has one. The trace mark stays after the removal and before the error. `permission_boundary` whole with the change: 19 passed, 1 ignored. No other suite was run; I found no test whose result changes.
7. K statements:
   - row 11 and section 11 item 2 (mapped drive): open, the named run shows it.
   - row 18, the rename's two ends: open, nothing rests on it.
   - C, handles on Windows: open, put aside.
   - D, no stable call: not looked up, put aside.
   - the prefix makes `q6.` literal and hides a taken name: seen.
   - `std` and long absolute paths: seen (403 characters). A relative path that was too long: open, **and test 7 does not show it** (it uses a link).
   - resolving twice gives one spelling: seen for a folder, a drive's root and a link on one local volume; open for others.
   - rename fails only with a file open beneath: seen.
8. `DestinationMoved`: true in each case seen. "Nothing left" and "No bundle was published" hold in row 13. Where the work folder is gone at the check, the text comes inside `StagingNotRemoved`; still true. The other four texts are true where seen. Ruling -48 item 2: no placeholder mark (D5).
9. **Seen**, `bundle` row before / after: link `link\out` / `...\first\out`; `first\out`, `.\out`, `D:out` / whole path; `out` / refused, then whole path; plain path the same. By reading, no kernel or shell test, e2e suite or document found rests on the path as given. `Io` carries no path (D3).
10. **Yes.** If the share spelling fails, the publish fails before a file is written; it cannot land elsewhere. Form section 9 and the page say it was not run. The limitation does not (F4).
11. **17 files** build it: `publish-bundle.rs`, the shell's `publish.rs`, 15 in `kernel/tests`; 20 struct literals; 21 files name the type. D4.
12. Seen red by its change: 1, 2, 3, 4, 5 (both), 6, 7, 8. Test 4 alone holds `lies_in`. None can hang (reading). Tests 9, 10, 11: reading. Test 9 misses an alias, as said; it also goes red if `publish_unguarded` uses `req.destination` a second time for its error, so that path comes from the resolver's error. Held by no test: the viewer moment.
13. Section 6: the quoted sentences I looked up stand; the note is true with the change. Section 7: F4.
14. Page: one untrue sentence (F5). Both things an honest user notices stand in it. D7 adds one.
15. My bare code, without comments: 96 lines in `mod.rs` (form: 80), 9 in `error.rs`, 3 in `boundary.rs`. 200 is too near; see F3.
16. Line (5) of "block on sight" would be met by the form's own item 2 until F1. Section 11 items 1 and 2 cannot be met without a mapped drive; named, so acceptable.
17. (a) docs/09: **changes.** No word of it, but what a grant and a record stand for becomes true, a success over an incomplete bundle ends, a refusal is added. Nothing is loosened. (b) How the data plane admits a consumer: **changes nothing**; no file of the protocol, no token or origin rule is in scope. (c) What the page may call: **changes nothing**; no command, no field; two existing fields carry other text.

**The `bundle` row.** (1) Yes, seen: after E it prints the real folder's U+200E raw; today it prints the typed `lk\out`. With `--approve` nothing else shows that name. (2) Yes, clean it here. (3) Not elsewhere. F3.

## Blocking
**F1, Correctness (changes the design).** When the folder is replaced, deleted or renamed by case before the work folder is made, `written_as` falls back to `\\?\`, just in the messages people read. I ran the cure: messages ordinary, all my tests green, a folder `dot.` still right.
OLD: That spelling is returned only if `canonicalize` of its parent equals `resolved.parent()`.
NEW: That spelling is returned unless `canonicalize` of its parent and `canonicalize` of `resolved.parent()` give two different folders, or only one of the two succeeds.
Described: test 4 also asserts that the message holds no `\\?\`.

**F2, Evidence.**
OLD: fails; the work folder stays in first and nobody is told
NEW: mostly fails; the work folder stays in first and nobody is told. While the viewer's files are written it can **report success** with a bundle in second that lacks the data and the style
Described: rows 12, 15 and 16 get the same words for that moment; the gates' runs replace "read". New test `a_link_changed_while_the_viewer_is_written_never_leaves_a_bundle_without_its_data`, at phase `WritingViewer`, two cases: link changed (whole bundle in first) and real folder replaced by a link (no bundle). Seen: both red today; `create_dir_all` again turns the second red.

**F3, Security.** The form gives the row to the prompt's piece, which leaves it raw.
OLD: It belongs with the prompt's rows.
NEW: This piece cleans it: `publish-bundle` prints the row through `shown_text`, the list in `shown.rs` loses that row, and a test in `publish_cli.rs` publishes through a link to a folder whose name holds U+200E. The app shows the same path as it is; that stays open and is named here.
OLD: **Ceiling:** 200 and 450, 650 in all. **Stop:** past either figure, a tenth file, or a dependency.
NEW: **Ceiling:** 250 and 480, 730 in all. **Stop:** past either figure, a thirteenth file, or a dependency.
Described: three rows in the table of section 10; the words "**Left out, named:**" before that passage go; whichever of the two pieces merges later takes in the other's `shown.rs`.

**F4, Correctness, wording alone** (advisor's wording). The two sentences say nothing of the refusal or of the unrun drive, and drop that the app does not use this prompt.
OLD: > The bundle goes into the folder that the audit record names, also when a link in the path is changed after that, at the command line and in the app. If a real folder in the path is replaced by another real folder of the same name before the writing begins, the bundle goes into the new one.
NEW: > If a link in the path is changed after that, the bundle still goes into the folder that the audit record names. If a folder in that place is itself replaced by a link before the tool begins to write, the publish is refused. If it is replaced by another folder of the same name, the bundle goes into the new one. The app's own export does not use this prompt; with a changed link or a replaced folder it does the same. A drive letter that stands for a network folder was not tried.
Clauses: 1 rows 3 to 7, seen; 2 row 13, seen; 3 row 14, seen; 4 reading, same `execute`, test 11; 5 fact. On main these replace, in item 135, the sentence that begins "If a link in the path" and the last one. For the source comment: rows 17 and 18; the sentence on the changed link there is struck.

**F5, Correctness, wording alone** (page.md).
OLD: If the link changes later, while files are written, the publish fails and leaves files in the first folder without a word.
NEW: If the link changes later, while files are written, the publish mostly fails and leaves files in the first folder without a word. In one part of the writing it can report success with a bundle in the second folder that lacks its data. This was seen in a run.

**F6, Correctness, wording alone.**
OLD: (a) docs/09: **changes nothing**.
NEW: (a) docs/09: **changes**: no word of it; what a grant and a record stand for becomes true where a link is changed, and a refusal is added. Nothing is loosened.

## Documentation, must-fix before the merge, none blocks
**D1**
OLD: , and a folder whose name is changed in upper and lower case only while the prompt waits.
NEW: , and a folder whose name is changed in upper and lower case only while the prompt waits. A path given with `\\?\` whose last part only that prefix keeps (`q6.`, `nul`) works literally today; after, `q6.` lands in `q6`, or is refused where `q6` is taken, and `nul` fails. One bare name without a folder is refused today and works after.
Described: a small test for the bare name.
**D2**
OLD: refused, `DestinationMoved`; nothing left
NEW: refused, `DestinationMoved`, or `DestinationExists` where the link leads to a folder that already holds the name; nothing left
Described: in rows 12 and 16, "refused" before the work folder is `DestinationNotWritable`, which the record calls `failed`.
**D3**
OLD: `InsufficientSpace`, `Io`, `StagingNotRemoved` |
NEW: `InsufficientSpace`, `StagingNotRemoved` |
**D4**
OLD: 29 files build the struct
NEW: 17 files build the struct
**D5** The words of 3.1 lose `[P6 placeholder]` once the human has answered.
**D6** Section 4, "Length": test 7 does not show the relative half; mark it open, or give test 7 a long relative path.
**D7** page.md.
OLD: One case that works today will fail: the folder is deleted while the source is read again. Today the program makes it anew without a word.
NEW: Two rare cases that work today will fail: the folder is deleted while the source is read again (today the program makes it anew without a word), and the folder's name is changed only in upper and lower case while the prompt waits.
**D8** Section 1: also not claimed, that nobody can delete a single file in the work folder. By reading, such a publish still reports success.

## Not established
- A mapped drive, a share, another volume, Linux, macOS.
- The app and test 11 (shell not built); tests 9 and 10; the kernel's other suites.
- Rows 8, 17, 18; row 5 with `--approve` changed before the work folder.
- Whether the two put-aside ways are as described.

Runs: four holds, all released; the floor held. One child process was ended by my time limit, by its own handle. Two of my test cases on a link to a folder `dot.` were wrongly built; that fact was then tried with a literal path. The checkout is unchanged and its status is empty. My scripts, logs and trial folders stay in D:/wt-data/link-0101/gate/r.

REPORT PATH: state/consults/gates/2027-01-01-a-link-that-changes-and-the-place-of-a-bundle-form-gate-reviewer.md
No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
