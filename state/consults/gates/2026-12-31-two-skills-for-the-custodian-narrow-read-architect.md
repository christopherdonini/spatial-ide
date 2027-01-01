VERDICT: PASS WITH NOTES — my form gate's FAIL is closed; the form may be committed once M1 to M9 are entered as given, with no further read.

REPORT PATH: state/consults/gates/2026-12-31-two-skills-for-the-custodian-narrow-read-architect.md

Reviewed: form-draft-3.md (no commit), its changed places, against the scripts and pages of branch cut/two-skills-for-the-custodian. Correctness: M1 to M4, words that by AUTONOMY section 31 (d) need no new gate. Evidence: none. Documentation: M5 to M9. No words here are the human's.

## 1. My findings and words

- **F1:** closed, gap 5.
- **F2:** closed, gap 4. The reviewer's list is the fuller one.
- **F3:** closed, gap 1.
- **F4:** closed, gap 3.
- **F5:** closed, section 2.3 and gap 6.
- **F6:** open. The form does not name it, and I had given no words. M2.
- **B1, B3, W1 to W9:** all entered.
- **B2:** entered, with gap 4 in the reviewer's words.

My W5 and W6 left three sentences behind that no longer fit: M4, M5, M6.

## 2. The reviewer's eleven

None undoes one of mine or contradicts docs/01, an ADR or AUTONOMY.

- **W1, W2, W5, W7, W8, W9:** true. For W2, section 33 gives the rotation its own commit before any batch, so the reused id does end clean.
- **W3:** true against `planBatch`, `newNode` and `editNode`. The broken `evidence` arises in the edit of a node; in a new node the key is dropped.
- **W4, item 7:** true. `after` returns the count of all reverts and prints only the late ones.
- **W4, item 8:** not true for every icon, and too narrow on quoted names. M1.
- **W4, item 9:** true. The page's step 1 says otherwise, and the form settles it.
- **W6:** true. The rotation script refuses on a tracked change. A batch can set `status` but never `order`, and section 1 names the order as the human's placing.
- **W10:** true and buildable. It holds what the page promises of a new node. If the human later has unknown keys refused, that assertion changes with the fix.
- **W11:** true. Its heading no longer fits. M9.

The reviewer's R7, an unknown flag, is not in the form, though ruling item 3 wants each fault named. By reading, it is true. M3.

## 3. Two places against each other

- Section 4 says that the piece writes no test, then orders two. M4.
- Section 9 speaks of three untested things; section 4 now lists ten. M5.
- Section 2.7 speaks of two test files; there will be three. M6.

## 4. Files, tests, ceiling

Right: seven files, thirteen tests. The 90 lines are enough: the reviewer's trial of both tests, with the added assertions, took 63.

## 5. The human's word before the merge

The form says only that the advisor tells the human. It does not say that the merge waits. M7. Ruling item 6 is missing too. M8.

## The words

**M1, correctness.** `isCapture` takes every `.png` for a capture, and three of the app's five icon files are `.png`. `filesOf` starts a new list for each commit, so the script ends in any commit whose first file has a quoted name and changed lines.

OLD
```
A replaced binary file, such as the app's icon, and a changed file mode read as a comment of no lines, and the check ends clean. A file whose name git puts in quotes, such as one with an accent, is not listed: beside another file its lines count for that one, and alone in the first item it ends the script with exit code 2.
```
NEW
```
A replaced binary file that is no picture, such as `icon.ico`, and a changed file mode of a source file read as a comment of no lines, and the check ends clean. A picture, such as a `.png` icon of the app, is taken for a capture: beside another file it adds no kind and is not counted, and alone in an item it is a finding. A file whose name git puts in quotes, such as one with an accent, is not listed: after another file of its commit its lines count for that one, and as the first file of its commit, with changed lines, it ends the script with exit code 2.
```

**M2, correctness.** R4 compares only the last count, which is the block's when the batch has rows.

OLD
```
The custodian corrects the written files before the commit.
```
NEW
```
The custodian corrects the written files before the commit. In a batch with gate rows, a wrong count typed into the ledger line is not named when the block's count is right. The custodian types no count there, as the page says.
```

**M3, correctness.** Both `main` functions look only for the flags they know.

OLD
```
so the custodian gives it in the row as it stands and compares the two by eye.
```
NEW
```
so the custodian gives it in the row as it stands and compares the two by eye.
10. **Neither script refuses a flag that it does not know.** With a misspelt `--dry-run`, `apply` writes the batch. With a misspelt `--rev`, `check` reads the working tree. With a misspelt `--base` or `--head`, `light-batch.mjs` takes its default. The custodian reads the command before it runs, and takes back what was written by mistake as in 1.
```

**M4, correctness.**

OLD
```
No test is written by this piece. The changes are made by the custodian
```
NEW
```
The piece changes none of these eleven tests, and it writes the two that are ordered below. The changes, those of the two among them, are made by the custodian
```

**M5, wording.**

OLD
```
for each of the three untested things of section 4 whether a test is owed;
```
NEW
```
for each thing that section 4 says no test holds, whether a test is owed;
```

**M6, wording.**

OLD
```
CI runs both test files on Linux.
```
NEW
```
The test file that section 4 orders makes such a folder too and removes it. CI runs all three test files on Linux.
```

**M7, wording.** Ruling items 4 and 3.

OLD
```
- **No operator part.** Nothing the app shows changes.
```
NEW
```
- **No operator part.** Nothing the app shows changes.
- **Before the merge:** the merge waits for a word of the human. The advisor tells them in plain words that with `file-records` loaded a session may read and write any file without a question, and that a session can load either page by itself. The pull request is not merged before their answer is filed (ADV-2026-12-31-51, item 4). If they do not accept it, the piece stops, since only they can give a changed file.
```

**M8, wording.** Ruling item 6.

OLD
```
The human decides then whether they stay.
```
NEW
```
The human decides then whether they stay. Until that decision both stay in use, and the tally says up to which day it counts (ADV-2026-12-31-51, item 6).
```

**M9, wording.** The reviewer's sixteen runs came after the first draft.

OLD
```
**Seen before this form was written,**
```
NEW
```
**Seen before this form was committed,**
```

## What I did not establish

I ran nothing and recomputed no hash. M1 and M3 are readings of the code. ADV-2026-12-31-41 is not in the checkout, so I did not check that cite. The effect of `allowed-tools` was not observed.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
