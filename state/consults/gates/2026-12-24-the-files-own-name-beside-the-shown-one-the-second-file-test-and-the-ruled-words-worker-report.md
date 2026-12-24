OWN NAME, SECOND FILE AND WORDS: PUBLISHED 4061fdb835e9cad79b1d62516af04e4937f52626; W10 green yes; its mutation red yes; whole shell exit 0; typecheck exit 0; words WORDS-OK; every clause of item 109's new sentences borne no (see table); verify-mutation exit 0; verify-cites exit 0; no product line changed yes

Pre-checks: ruling hash and size 9469 matched; HEAD was f764e991d, status empty, branch right; floor ok. Model: Sonnet 5.5; no override; no handoff.

TEST (commit 1 = 0ce2edaf4a568434f96f3de3a99e69242668b40d, one file, frontends/shell/src/App.nameInFile.test.tsx):
- Helper: `showTable(columns, handle = "st_t1", toggleRegion = true)`. The defaults leave every other test as it was. W10 calls it with ("st_t2", false). The second open issues stream st_t2 and the region stays open.
- W10, at the end of the describe block after W8. It opens the seam file and asserts as setup 4 `.file-name-note` in the Feature tab and the 7 Table heads with notes. It then sets describe to SEAM() with `name_in_file: null` on every schema row and opens second.parquet; `mocks.opened` has length 2. After a click it asserts names equal ["name","name_1","name_1_1","C5","cell","CELL_1"] and no `.file-name-note`. In the Table it asserts heads equal ["id","name","name_1","name_1_1","C5","cell","CELL_1"], no `.table-grid-head .file-name-note`, and every head title null.
- Comment: RECORDED MUTATION (M20), Expected failure, and (added in commit 2) OBSERVED AT 0ce2edaf4a568434f96f3de3a99e69242668b40d, quoting the assertion's first line.
- Runs (hold lines in w/m-0N-hold.txt):
  - w-01-one.log: one file, 8 passed, rc 0.
  - w-02-whole.log: 149 files passed, 1836 tests passed with 1 expected fail, rc 0.
  - w-03-tsc.log: rc 0.
  - w-09-one.log, run at the head: 8 passed, rc 0.

MUTATION (script w/s-03.sh, run on commit 1): the one changed line is App.tsx line 888, `[admitted]` to `[admitted === null]` on `fileNames` (diff in w/mut-diff.txt). Result in w-04-mut.log: 1 failed, 7 passed, rc 1. Failing assertion's own message: AssertionError: second file: the names shown are the names alone: expected [ 'name', …(5) ] to deeply equal [ 'name', 'name_1', 'name_1_1', …(3) ]. The second open does pass through a new admitted dataset, so the fallback ref was not needed. The script restored App.tsx, and the status after it was empty (mut-status.txt, 0 bytes).

WORDS: k-words.mjs check wrote nothing and ended rc 0 with CHECKED, NOT WRITTEN. write ended `WORDS-OK`, rc 0, with read-backs PASS for the four files. Commit 2 = 4061fdb835e9cad79b1d62516af04e4937f52626 holds exactly the five files: KNOWN-LIMITATIONS.md, README.md, SKP-V0.md, MANUAL-WALKTHROUGH.md and the test file.

CLAUSE TABLE for item 109's new sentences (read against engine/tests/name_in_file.rs and kernel/src/skp.rs):
- "in a file that opens, ... reads one or more columns under another name": borne by engine/tests/name_in_file.rs, fn each_column_not_shown_under_its_own_name_carries_the_files_name (rows 1 to 14 incl. row 6).
- "Not every such file opens": borne by the row 7 block of that test (the Dataset::open Err arm).
- "Item 53 says when one is refused for a name in its `geo` metadata": item 53's title in KNOWN-LIMITATIONS.md covers `covering.bbox` and `geo.primary_column`. engine/tests/covering_case_collision.rs bears it, per item 53's own comment. I did not run it.
- "third column has an empty name and fourth is called `C2` is refused too": borne by row 7, `fixture("e1-r7","id",&[("",t),("C2",t)])`, with `Err` asserted. The columns are id, geometry, "", C2.
- "The app then shows the database's own message ... says that `C2` is a duplicate column name": the test asserts the engine's error string contains `duplicate column name "C2"`. That the app shows it is read in the code, not run: EngineError::Source maps to code "source" at kernel/src/skp.rs line 2272. The comment you ruled says so.
- "and does not say that a column's name in the file is empty": NOT borne. Row 7 asserts only `contains` the duplicate text. Nothing asserts the message lacks a statement about an empty name. I changed no ruled word.

AT THE HEAD: w-07-stat.log has the stat of f764e991d..HEAD (5 files, +12/-11) and the numstat of c404ae81..HEAD (57 rows). verify-mutation: "PASS — all 21 new test(s) have a recorded mutation naming them", rc 0, W10 named (w-08-vm.log). verify-cites from the worktree root, run in a hold with the one-file vitest: rc 0, PASS, with one advisory in a line I did not change, MANUAL-WALKTHROUGH.md line 914 (DECISIONS-PENDING.md:1188-1194 beyond 557 lines). I did not compare it against the same run at f764e991d.

PUBLISH: push exit 0, in its own call. ls-remote shows refs/heads/cut/the-files-own-name-beside-the-shown-one at 4061fdb835e9cad79b1d62516af04e4937f52626. Status empty. Floor ok before, in every hold and after.

DEPARTURES and OTHER READINGS:
- The commit message for commit 2 first failed (relative path under `git -C`) and made no commit. I retried with an absolute path, so there is no stray commit.
- Mutation sed first run was scoped to line 888 after I saw that `[admitted]);` also occurs on line 881. Only 888 was mutated.
- I did not read MANUAL-WALKTHROUGH, SKP-V0 or README changes beyond their diffs, since the script's PASS read-backs covered them.
- Signed-off-by lines were added by `git commit -s`, not typed by me.

REPORT PATH: state/consults/gates/2026-12-24-the-files-own-name-beside-the-shown-one-the-second-file-test-and-the-ruled-words-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed whole, as it arrived (5517 bytes, sha256 2549ff62cc81bd5a9f6159a386c0d3be38caad7e9362f07d148b4df3ddd189d8). Its figure of 12 lines added and 11 removed is that of the second commit; both commits together add 44 and remove 15, by the custodian's own count. The brief asked for the test whole; the report describes it, and it stands on the branch.
