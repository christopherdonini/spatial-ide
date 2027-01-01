VERDICT: PASS WITH NOTES — pull request 550 at 995b042ad, architect: a rule changed no; a red line reachable yes, by a batch written for it, not by a slip (F1); dependency added no; blocking findings 0; posture (a) changes-nothing (b) changes-nothing (c) changes-nothing

I read and ran nothing. My traces of the code are by reading; no hash was recomputed.

**1. Nothing of the rules changes.** No page and no message tells a session to skip a check, a gate or a question. `file-records` step 5 keeps the records gate whole; `light-batch` sends the reader to the standing form first and keeps the reviewer's five answers. Places that say more or less than the rule:
- The stop rule beside `attempt` (page step 3), and the printed rotation note. Form 2.6 corrects both.
- `light-batch` says to take out every FINDING, also where the script is stricter than the form (gap 19). That is cautious, not wrong.
- Its steps leave out the red change as a comment beside the test, a second capture after an item is taken out, and the advisor's merge check. The standing form still orders them.

**2. Who decides what.** No verdict, class or closing moves to the script by rule. It reads a verdict (gaps 2, 3) and guesses an item's kind (gap 12). Nobody writes these, and the script enters them:
- the attempt number, the ledger's time, the count and id at the line's end, the block's time, tip, id and count, the report's path in a note;
- **today's UTC date** on a row with no `date`, so a gate of yesterday gets the day of its filing;
- **for a new node:** needs no human, no felt verdict, 0 minutes, generation 1, kind task, phase prototype.

The last two are told nowhere in the form (F2).

**3. The red lines.**
- **Accepted ADR, docs/01, workflow, hook, licence:** stopped by `FILED_UNDER` in `planBatch`.
- **A filed form or directive:** stopped there by the refusal of a path that exists. A new file in those folders can be added, as today.
- **`order` of an existing node:** stopped, by `editNode` and by the parser's refusal of a double key.
- **A node that only the human closes:** a plain `done` is stopped twice, in `editNode` and in `validatePlan`. **It is not stopped if a value holds a line break.** `editNode` writes `status`, `gate` and `depends_on` as they come. A `status` of `done`, a line break and a `verdict` line naming the human passes both stops on a node with no verdict line yet, such as `m13-bracketed-values`.
- **Placing a node:** in the same way, a new node's `gate` or `lane` can carry a second node with an order and `ready`. Gap 4 tells only the plain route.

Afterwards `verify.mjs` asks that the verdict's cite resolves, which any existing block satisfies. The dry run prints no status; the diff shows it.

**Why F1 does not block:** someone must write a false verdict of the human's into the batch on purpose. A session can write the same into the plan today, and section 2.7 already says that the script can change the plan.

**4. The change of ADV-85 does what the amendment says.** In `checkTree` a leading dash is refused before git runs. The value then reaches git once, behind `--end-of-options`, and later calls take the id that git gave. An empty value is refused too. I compared `checkTree` with the approved file: only this differs there. Two sentences of section 2.7 (the emptied file, the unread value) are now wrong, and the amendment's item 2 has to stand for them. So are the last sentence of 2.2, the exception in section 5, and points 1 and 5 of section 8 as written (F3).

Other values that go unread:
- **Into a file:** F1's. `flush`, `heading`, `entry`, notes and evidence are checked for line breaks.
- **To git:** `--base`, `--head` and `--reviewed` of `light-batch.mjs`. A double dash is refused in `main`, a single dash is not. I know of no single-dash option of the git calls there that writes a file; the reviewer should try one.

**5. The gaps are told well enough to decide on, once F1 and F2 stand.** My order: gap 12 (a changed product line called a text); gap 2 with 3 (a wrong or missing verdict in the log); gap 4 with F1; gap 1; gap 15. Section 2.5 sends the page to the human after the form gates, while ADV-86 item 8 says after the trial. The ruling governs.

**6. The trial week: section 6 is enough** for the four questions and the `LOOK` lines. One condition: the counts are written down at each batch, not from memory at the week's end. A fault found after a clean answer is a lower bound, and the tally should say so.

**7. My notes at the form gate both hold.**
- **F1 (stage before each `apply`):** it stands in gap 1 and is right.
- **F2 (the line in the block):** it stands in section 9 and has to stand in the continuity block itself before any session loads a page. A `flush` value replaces its whole field, so a later batch can wipe the line unseen. The custodian carries it over each time (F4).

**8. Dependency: none.** Both scripts import Node's own modules and files of this repository. Section 8:
1. `records.mjs` differs, by Amendment 1 item 1. The other five: not recomputed.
2. Under `.claude` only the two pages are new. The whole path list needs git: the reviewer's.
3. No dependency by the imports; the settings hold hooks only, as at the form gate. Lockfiles and workflows: the reviewer's diff.
4. No such sentence; the pages say the opposite.
5. Holds by reading. `records.mjs` deletes only its temporary folder and what it made.
6. No real filing seen; the trial ran in a throwaway checkout.
7. Both approvals are filed. The order of commits I cannot read.

**9. Posture.**
- (a) **docs/09:** changes nothing. It speaks of the product's grants, sockets and filter text; no file of this piece is in the product.
- (b) **How the data plane admits a consumer:** changes nothing. ADR-020's token and origin check are untouched. ADR-019 is only Proposed and binds nothing.
- (c) **What the page may call:** changes nothing. No command or capability is added.

What does change is what a development session may run without a question; section 2.7 tells it.

**10. The pull request's text.**
- True by reading: no rule changed; the form and its gates; the one change; six tests; no dependency; nothing committed or published; what stays; what is owed.
- 1,425 lines: my count agrees (62, 32, 426, 248, 324, 217, 116).
- 34 changes, each red: the log has 34 rows, all red. 660 tests: the log has 660, none failed. I found no commit named in either log, so "at 995b042ad" rests on the custodian's word.
- The trial: true. The log also holds a third `check --rev` with one `LOOK` and a fourth with none.
- **Not yet true:** that the form lists every place, gap by gap. It is true once F1 and F2 stand.

## Findings

None blocks. F1 to F4 are words for the form, none the human's. They go in before the merge as an amendment, with no second gate (`governance/AUTONOMY.md` section 31 (d)).

**F1 and F2 (sections 2.5 and 2.6), F3 (sections 2.2, 2.7, 5 and 8), F4 (section 9).** OLD: none, the form only grows. NEW, after Amendment 1:
```
### Amendment 2: what the architect's build gate found

Made after that gate's result was seen. No file changes by it.

1. **Gap 4 is wider than its text.** `status`, `gate` and `depends_on` of a node, and `lane`, `phase`, `kind`, `gate` and `depends_on` of a new node, are written into the plan without a look for a line break. A value with one can add lines: a verdict in the human's name, with which a node that only the human closes is written as done, or a second node with an order. A plain `done` on such a node is refused. By hand: no value of a node holds a line break, and the custodian reads the plan's diff before each commit.
2. **Values that nobody gave.** A row without `date` gets the day of its filing in UTC, not the day of its gate. A new node is written as needing no human, with no felt verdict, 0 minutes, kind task and phase prototype, unless the batch says otherwise; that it needs the human can only be written by hand. The custodian gives `date` where the gate was on another day, and sets these values of each new node on purpose.
3. **What Amendment 1 puts out of force:** in section 2.7 the sentences on an emptied file and on the unread value; the last sentence of section 2.2; the exception for that call in section 5. In section 8, point 1 is read with the new hash of `records.mjs`, and point 5 without the emptied file. Prediction 3 is 32 tests and not 31: 26 and 6.
4. **The line in the continuity block** stands there before any session loads a page, and names sections 2.5 to 2.7 and both amendments. A `flush` value replaces its whole field, so each new text of that field carries the line on.
```

**F5. A change to an approved file, so it asks for the human's word.** `records.mjs`: refuse a line break in every value of a node and a new node, with one test. I would not hold the merge for it. ADV-86 item 1 treated the last such fault as the human's to know before the merge, so the advisor rules whether this one waits. Section 7 has no line left, so a budget record comes first.

## Not established

- The hashes, the full diff against main, CI, any run. F1's route was traced through `editNode`, the parser and `validatePlan`, not run. The reviewer can try it in a copy.
- That nothing outside `checkTree` changed in `records.mjs`.
- What the permission line gives in a real session.
- ADV-65 and -66 were not opened again; I read them at the form gate.

REPORT PATH: state/consults/gates/2027-01-01-two-skills-for-the-custodian-the-corrected-files-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
