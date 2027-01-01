LIMITATION 135, THE TWO SENTENCES READ: clauses 6, true 6, to change 1; form of the first sentence second; section 7 of the form to change yes

By reading only, at D:/wt/read-main-3f0e402e. Symbols are in kernel/src/publish/mod.rs unless said. Each OLD stands once in its text.

**1. Clauses**
1. Link changed during the writing: true. `Staging` keeps the path as given and every step looks it up again.
2. Can report success: true, and "can" is needed. Only a change after the style is written and before the last `create_dir` of the viewer loop does it; elsewhere a write, the walk or the rename fails.
3. Stands where the link leads: true. `finalize` renames within that path.
4. Lacks its data and other files: true. After one change the new work folder holds only what was written later. `total_bytes` and the redaction walk read what is there; neither compares with the manifest.
5. Without `data` not complete: true, but can mislead (answer 2).
6. Do not pass it on: advice that follows from 5.

Second form: also true. `create_dir_all` rebuilds a deleted parent folder too, and its last half sentence fits a changed link.

**2. The `data` folder**
No export is complete without it: `run_inner` makes `DATA_DIR` always, under that one name; with no rows it is empty.
A false success can still hold `data`, by reading: a link changed and changed back, one file deleted by another program, a copied folder. The sentence does not say that such a bundle is whole, but it hands the reader a test, and a bundle that passes will be trusted. So:
OLD: is not complete: do not pass it on.
NEW: is not complete: do not pass it on. That the folder is there does not show that the bundle is complete.

**The app, one omission.** `export_with_progress` (frontends/shell/src-tauri/src/publish.rs) hands the picked path to the same `boundary::execute` and turns its `Ok` into `Success`. So by reading the app can report the same false success, but the item names only `publish-bundle` for it. Its last sentence already rests on reading, so it can carry this:
OLD: but there too the bundle can go elsewhere if a link is changed
NEW: but there too the bundle can go elsewhere, or lack files although the app reports success, if a link is changed

**3. The comment**
- OLD/NEW pair: true. All three parts after it match the code: re-read, `create_dir_all` makes the folder anew; data folder to style, `File::create` fails; viewer, false success. That they were run is the reviewer's word.
- `Staging::create_dir`, `build_manifest`, `Staging::finalize`: true.
- `DATA_DIR`: the constant is there, the making is not.
OLD: The folder `data` is made for every bundle (DATA_DIR in kernel/src/bundle/mod.rs).
NEW: The folder `data` is made for every bundle (run_inner, by DATA_DIR in kernel/src/bundle/mod.rs). That a bundle with this folder can still lack files is read, not run: nothing before the rename looks for the files that the manifest lists.
- On runs only: two of three, exit code 0, 9 of 64, which files, the time limit, the kernel test's cases. The code allows each.
- "Not run: the app" stays right with my pair. The ruling's number is still a placeholder.

**4. Which form: the second**
A user whose path holds no link meets the same false success when a folder in it is deleted or replaced; the first form tells that user it is not about them.
A link that stays alarms nobody in either form. The price: its folder cases rest on the kernel test, not the real program, and the comment says so.

**5. After the cure**
Both go out whole, my addition and the app's words with them. What stays possible, a copied folder or a deleted file, has other causes and belongs to the node of ADV-2027-01-01-63 item 7; the fact that a present `data` folder proves nothing should move there. Section 7 names too few:
OLD: a sentence on the false success goes into the item before this piece is built; this piece takes it out again.
NEW: the sentences on the false success, from "If a link in the path is changed, or a folder in it" up to the last sentence on the app, go into the item before this piece is built; this piece takes them all out again, and their words in the source comment.
OLD: and rows 17 and 18 are named.
NEW: and rows 17 and 18 and the copied folder of row 15 are named.
The app's last sentence is replaced by section 7 already; its opening words stay as quoted there.

**6. Not established**
- Nothing was run. The reviewer's run files were not seen; they lie outside the order's places.
- The app, Linux, macOS, a network drive letter.
- The code at b602e2657: I read main before that merge.
- What the viewer shows for such a bundle.

REPORT PATH: state/consults/gates/2027-01-01-a-link-that-changes-and-the-place-of-a-bundle-the-sentence-for-limitation-135-read-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
