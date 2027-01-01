VERDICT: PASS WITH NOTES - limitation 135, pull request 562 at d0340de72: bytes as ruled yes; clauses true 8 of 8; of them only read 3; the architect's additions true yes; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut of pull request 562 @ d0340de72b392f4c38e80ca2ba97ac40e913f142, base 418ecaa55. One pair in the source comment goes in before the merge (N1). The fault in it is mine, and it has travelled to a second text.

**1. The bytes:** seen. Two lines differ, both equal item-135-final.md; every other byte is the base's; one path in the diff; no carriage return; no double hyphen inside the comment.

**2. The clauses** (code at the head; `kernel/src/publish`, `kernel/src/bundle`, `boundary.rs` and the shell's `publish.rs` equal the code of my runs)
1. A link changed during the writing: seen, real program and kernel test.
2. A folder deleted or replaced: seen, kernel test only; the comment says so.
3. Success over a bundle that lacks its data and other files: seen.
4. With a changed link it stands where the link then leads: seen.
5. Without `data` not complete: by reading. `run_inner` makes `DATA_DIR` without a condition, before the first row is asked for.
6. Do not pass it on: advice; follows from 5.
7. **That the folder is there does not show a whole bundle: true, by reading.** Before the rename only `Staging::total_bytes` and `first_undeclared_findings` go over the work folder. Both list what is there; neither has the manifest's list. After the rename `manifest_hash` reads the manifest alone. So a file deleted from `data`, a link changed and changed back, or a copied folder passes.
8. **The app can report success over a bundle that lacks files: true, by reading.** `export_with_progress` hands the picked path to the same `boundary::execute` and turns its `Ok` into `Success`, with no look at the disk. "If a link is changed after the app's last check" is right: an earlier change gets no grant and is refused.

What would show them without an app's window:
- Clause 7: one kernel test through `boundary::execute` whose phase hook deletes the partition in `data` at `WritingViewer`; expected a success, the folder there, a listed file gone. About 40 lines.
- Clause 8: one shell test through `export_with_progress`, with the link helper that `a_destination_whose_folder_is_replaced_during_the_pin_is_refused` has, the link changed at `WritingViewer`. About 60 lines.
Each needs a test build with the database, so the machine's hold. The first belongs to the node on a file gone before the rename, the second to the piece on the changed link. Neither is owed here.

**3. What a person does with it:** by reading. The test is true of every bundle this app writes, one with no rows among them: the folder is then there and empty. One edge: a copy made by a program that leaves out empty folders would lose it, and the item would call that whole bundle incomplete. Rare, no pair. A person with a whole bundle is not told to discard it. They are left without a way to be sure; the item promises none, which is honest.

**4. The ordinary case:** by reading. The first sentence has its condition in front and is not about this person. The two on the `data` folder are general, but true for them and ask nothing of them.

**5. The source comment**
- Read only, a link changed between the answer and the making of the work folder, and the app's export: right.
- Kernel test at bc235d512, the three parts: right, as in my logs.
- Whose words, and the three rulings and reports: right; all files named are there.
- Real program, two of three, exit code 0, the record, 9 of 64, data, style and start page: right, as the form gate's report has it.
- **The third run "while it still wrote": not as the report has it.** All files were written, build-info.json too, which is the last; my limit ended it before the rename. N1.
- Kernel test, link taken away, folder deleted or replaced: right.
- `Staging::create_dir`, `build_manifest`, `Staging::finalize`, `run_inner`, `DATA_DIR`: each does what is said.
- "Read, not run: nothing before the rename looks for the files": right.
- Not run: right.

**6. Other texts:** none says the opposite. Seen by search in the list, QUICKSTART.md, README.md and docs/09. README says that an export is a folder with the data and a viewer, which describes the whole case. Item 30 speaks of an interrupted publish and agrees.

**7. The form's claims:** seen: 6706 bytes and the hash of the two lines; one file, two added and two removed; the list at pull request 558's head equals the base; the form was committed before the change; the filed ruling equals the laid one. `verify-cites`, `verify-quotes` on the list and `verify-test-claims`: each exit code 0. What it calls new to the reader is right but leaves out the words on the app, which are new too (N2). The entering script's size and hash: not checked.

**8. Posture**
(a) docs/09: changes nothing. A weakness is told; no rule, grant, record or check moves.
(b) How the data plane admits a consumer: changes nothing. No code is in the diff.
(c) What the page may call: changes nothing. No command or field is in the diff.

**Findings**

N1, Documentation, wording alone, must be fixed before the merge; KNOWN-LIMITATIONS.md, the comment of item 135. It describes a run, in a place that no user sees, and makes no result larger, so it does not block. The words were my draft's.
OLD: `the third run was ended by the test's time limit while it still wrote.`
NEW: `in the third run the same incomplete work folder stood in the second folder, and the test's time limit ended the run before the rename.`
Clause check: same folder and same 9 missing files, base.drive4, first case; before the rename, the folder still had its work name.
**The same untrue words are in my pair P1 for the text to the human** ("stopped by the test's time limit while it still wrote"). If that pair was taken, its last sentence should read: `The third run was stopped by the test's time limit before its last step, with the same files missing; it was not refused.`

N2, Documentation, the form, no change asked: it is append-only and the omission misleads nobody who reads the diff. The pull request's body can name the app's words.

**Not established**
- Clauses 7 and 8 in a run; the app, Linux, macOS, a network drive letter.
- What the viewer shows for such a bundle.
- The pull request's body and title: not laid for me.
- The checks on GitHub: ci.txt shows three of four lines unfinished.
- enter-135.mjs: outside the places named.

My first call of `verify-quotes` used an option it does not have and ended with an error; the second, with the file's name alone, is the one reported. The checkout is clean.

REPORT PATH: state/consults/gates/2027-01-01-limitation-135-a-success-over-a-bundle-that-lacks-files-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
