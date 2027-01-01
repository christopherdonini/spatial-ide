VERDICT: PASS WITH NOTES — the corrected files of two skills, form of 27391 bytes, architect: class right yes; beyond the approval no; a rule changed by a page no; gaps untold 4, told too small 7; tests owed beside the five 0; documents untrue after it 0; blocking findings 0, of them wording alone 0; posture changes nothing thrice

All of this is by reading. I ran nothing and recomputed no hash. The form is no commit yet; MAIN was read at 2d81c6d1. My 15 findings are words of the form, none of them the human's. They are entered before the commit, since section 5 calls the form wrong if a gap is worse than its text tells. By `governance/AUTONOMY.md` section 31 (d) that needs no second form gate.

## Checks

1. **Class: right.** 1305 lines is over 260, and each page carries a permission line (section 40 (ii)).
2. **Authority: nothing beyond it, nothing ordered left out.** The approval stands in MAIN. ADV-65 item 3, -66 item 4, -68 items 4 to 6, -51 item 6 and the tally of -40 item 3 are all carried. The order of steps is true and possible. The approval also names the `sketch-first` page, which is another piece (ADV-65 item 4); the form does not say so. Minor.
3. **"It changes no rule": holds.** Page `file-records`, step 5, keeps the records gate whole. Two places can still mislead a session that knows nothing else, and the form tells neither: step 3 ties `attempt` to the stop rule, and the printed note puts the rotation at the next session start (F5).
4. **Who decides: it stays where it is.**
   - Gap 4: the page itself says that only the human places a node.
   - Gaps 2 and 3: the custodian compares each row with its report.
   - Gap 12: the custodian and the lane's reviewer read each diff.
   - Weakness: most of these duties stand only in the form, and neither page names it (F2). Section 2.6 also gives `order` to the custodian without the human (F4). My form gate of the first form had the same defect in its own words.
5. **Sections 2.2 to 2.4: true where I doubted them.** `queue.mjs` and `site.mjs` take the temporary folder as an argument. The files that they write are those in `GENERATED`. The false "nothing written" of gap 1 is real.
6. **The twenty gaps: none is false.** Seven are told too small: 1, 3, 7, 10, 12, 13, 19 (F1, F6, F7, F9 to F12). Four are missing: the rotation note and the stop rule's count (F5), a style change with no LOOK (F8), values that stand twice (F13).
7. **A half-written batch: the way back is not safe as told.** `git restore` takes the staged state. An earlier batch staged before the run is safe. Staged after the half write, the half is staged with it and nothing is restored. An earlier batch that was never staged is lost (F1).
8. **Section 2.7: right, told by half.** The tracked settings hold hooks only, and none of the eight agent definitions lists the Skill tool. The permission fixes the path and not the bytes (F14). docs/09 speaks of the product's grants, and none changes.
9. **The seam: real on both sides.**
   - Imported, and so following their source: the block's fields and cap, `ROTATE_BYTES`, the plan's reader and validator, the path scan.
   - Copied: `BOUNDS` and `NEVER` in `light-batch.mjs`; `EVIDENCE`, `VERDICTS`, `GENERATED` and the printed 6144 in `records.mjs`. When a source changes, the script goes on with the old value and no test turns red. Section 7 has the gates compare them once; nothing speaks of later (F13).
10. **Predictions, stops, tests: right.** Each prediction can be missed and seen to be missed. The human's message already reports results for 1 and 2 and for the 26 tests, and section 5 does not say so (F15). The five ordered tests are the right five. I read both old test files: they hold neither `proposed` nor the tip nor a duplicate id in `check`, as section 4 says.
11. **Tally and trial stop: enough.** The tally gives what ADV-40 item 3 asks. The stop does not say that the page stays on main and can still be loaded (F3).
12. **Another document that says otherwise: none.** Search in MAIN, outside `state/` and `site/`: `.claude/skills`, `light-batch`, `file-records`, `records.mjs`, `two-skills`. Hits: the first form, `governance/PLAN.yaml`, `governance/CUSTODIAN-QUEUE.md`. The first form's table will differ from main, but it is kept as a dated record (ADV-65 item 2). CLAUDE.md's layout names only `.claude/agents/`: incomplete, not untrue.
13. **Posture.**
    - What the app exposes: changes nothing; no product file is in the diff.
    - How the data plane admits a consumer: changes nothing.
    - What the page may call: changes nothing.
    - What does change is what a development session may do without a question; section 2.7 tells it.

## Findings (none blocks; all are entered before the commit)

**F1. section 2.5, gap 1: the way back is not safe as told** (`writeAll`, `main` in `records.mjs`)
OLD:
```
`git restore` also takes back an earlier batch or an edit by hand that is not staged, so those are staged first.
```
NEW:
```
**Before each `apply`** the custodian stages what is not committed yet in the files that it writes: an earlier batch, an edit by hand. `git restore` then goes back to exactly that. **After a half-written batch nothing is staged before the restore,** since the half would be staged with it. If an earlier batch or an edit was not staged, the custodian first copies the changed files to a folder outside the repository, restores all of them, removes the new files of both batches after looking at each, and runs both batch files again in their order. An edit by hand is made again from the copy. A file that the script could not put back is named under NOT PUT BACK.
```

**F2. section 9: the duties by hand reach no session that loads a page alone** (both `SKILL.md`)
OLD:
```
- **After the merge:** before the first batch a field of the continuity block is shortened.
```
NEW:
```
- **After the merge:** before the first batch a field of the continuity block is shortened, and one line is put into the block: before each batch with either skill, read section 2.5 of this form. Neither page names this form. The line stays until the human has decided.
```

**F3. section 9: after a stop the page can still be loaded**
OLD:
```
or with a path that the standing form keeps out.
```
NEW:
```
or with a path that the standing form keeps out. The page then stays on main and can still be loaded, so the line in the block says that this skill is not used, until the advisor has ruled.
```

**F4. section 2.6: the order of a node is not the custodian's to choose** (`governance/AUTONOMY.md` section 1)
OLD:
```
change `needs_human`, `generation`, `order` or `merge`;
```
NEW:
```
change of a node anything that the page does not name, such as `needs_human`, `generation` or `merge`, and `order` only on the word of the one who places the node;
```

**F5. section 2.6: the stop rule's count and the rotation note, both untold** (page step 3; `report` in `records.mjs`; `governance/AUTONOMY.md` sections 33 and 39)
OLD:
```
The custodian also counts the FAILs for the stop rule, stages the named paths, runs the quote and cite checks, and commits. A rotation of the ledger is run before a batch, since its script refuses while a tracked file is changed.
```
NEW:
```
The custodian also counts the FAILs for the stop rule, stages the named paths, runs the quote and cite checks, and commits. The stop rule counts the FAILs of all gates of a piece. `attempt` counts the rows of one node and one gate and stays that number, although step 3 of the page speaks of the stop rule there. A rotation of the ledger is run before a batch, since its script refuses while a tracked file is changed. The page has no step for it, and the note that `records.mjs` prints names the next session start. `governance/AUTONOMY.md` section 33 (ii) asks for it before the first records commit of each week, and before any other while the file is over its limit. The custodian follows the rule and not the note: where a dry run prints the note, the rotation comes first.
```

**F6. section 2.5, gap 12: Rust lifetimes** (`blankTexts` in `light-batch.mjs`)
OLD:
```
what stands in quotes; what stands between a `>`
```
NEW:
```
what stands in quotes, and in Rust also what stands between two lifetime marks on one line; what stands between a `>`
```

**F7. section 2.5, gap 13: an old test inside a source file** (`oldTests` goes by the path, `isTest`)
OLD:
```
The custodian and the reviewer read each change to an old test file.
```
NEW:
```
An old test inside a Rust source file is not known as a test: where only its texts change, the item is called a text. The custodian and the reviewer read each change to an old test, wherever it stands.
```

**F8. section 2.5, gap 16: a style change, untold** (`kindOf`; the standing form's point 9 of what never enters)
OLD:
```
whether a declared test is the one that was added; who may build a batch.
```
NEW:
```
whether a declared test is the one that was added; who may build a batch; whether a change of style hides, moves or resizes something or touches the map, since every change of a `.css` file is a look and gets no LOOK.
```

**F9. section 2.5, gap 19: three more places that are stricter** (`kindOf`, `NEVER`; the standing form does not count generated files and bars budgets of docs/08)
OLD:
```
An item of captures alone is one too.
```
NEW:
```
An item of captures alone is one too, and so is a look made in a `.tsx` file, unless only what stands in quotes changes. Generated files count towards the bounds, and the whole of docs/08 is barred, not its budgets alone.
```

**F10. section 2.5, gap 3: one row can answer for another report** (`claim` in `findings`, its second pass)
OLD:
```
The custodian counts one row for each gate report.
```
NEW:
```
A new row of the same role and verdict that names no report can answer for another piece's report. The custodian counts one row for each gate report, by its path.
```

**F11. section 2.5, gap 7: the plan is not guarded** (`findings` has no rule on it)
OLD:
```
the order of ledger lines, and lines set in under one.
```
NEW:
```
the order of ledger lines, lines set in under one, and the plan: a node taken out, an order or a lane's priority changed, an old summary rewritten.
```

**F12. section 2.5, gap 10: it holds in every batch**
OLD:
```
10. **After a rotation** the id in `position` is renewed only
```
NEW:
```
10. **In every batch, also the first after a rotation,** the id in `position` is renewed only
```

**F13. section 2.5: values that stand twice, untold** (check 9)
OLD:
```
The custodian reads it before it goes out.
```
NEW:
```
The custodian reads it before it goes out.

**Of both**

21. **Values that stand twice.** The light lane's bounds and its list of what never enters, the eight evidence pointers, the verdicts, the names of the queue's and the site's files, and the printed 6,144 are written into the scripts a second time. When their source changes, the scripts go on with the old value and no test turns red. A piece that changes one of these sources says whether the scripts change with it. The block's cap, the ledger's limit, the plan's rules and the path scan are taken from their own files and follow them.
```

**F14. section 2.7: the line fixes the path, not the bytes**
OLD:
```
also a changed one on a branch.
```
NEW:
```
also a changed one on a branch. The line fixes the path and not the bytes: whoever may change that file decides what runs without a question.
```

**F15. section 5: results already known are not disclosed there**
OLD:
```
**Predicted:**
```
NEW:
```
**Predicted.** The human's message already gives results of the chat's own runs for 1, for 2 and for the 26 tests. They are readings (section 0), so each is run here again:
```

## To the advisor, in one place

1. **Later changes to either script.** Because of F14, a changed `records.mjs` or `light-batch.mjs` changes what runs without a question. Is each such change in the full class (permissions, section 40 (ii))? I propose yes.
2. **Nothing watches the new folder.** The path filter of `governance-ci.yml` names the agents' folder and the tracked settings, not `.claude/skills`, so a later change of a page alone may start no governance CI. The Guardian's rule G8, by its source in MAIN, covers the `skills` folder of the user and not the repository's. Neither is this piece's to change.
3. **The page for the files' author** takes the wider texts of F1 and F5 to F13 too. One wish, not owed: a test that holds `BOUNDS` equal to the standing form.
4. **A small one:** when the block is over its cap, `records.mjs` saves no copy as `flush.mjs` does from the command line. The batch file still holds the text.

## Not checked

- No test run, no hash recomputed. That each change of section 4 turns its test red is the reviewer's to show.
- The effect of `allowed-tools` in a real session. The user's and local settings, and the installed copy of the Guardian, were not read.
- Predictions 1 and 2 on real commits.

REPORT PATH: state/consults/gates/2026-12-31-two-skills-for-the-custodian-the-corrected-files-form-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
