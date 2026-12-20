ITEM 90 BUILD: STOPPED at step 4: R2 on main (commit 1) shows E1, E2, E4, K1 and K2 GREEN where §4/§5 predict red (invalidator 2 of §5); U5 is red as predicted. Nothing published, nothing pushed, no product line changed, commit 2 not made.

**Where it stopped.**
- B = cb861719c4c6825e0b8808fe700f181a13b47e73. `merge-base --is-ancestor` of the Amendment-3 commit (the same hash) on B exited 0, and clang-cl is on PATH.
- The worktree is D:/wt/i90-build-1220 on branch cut/item-90-area-comparisons-a-row-whose-stored-box-holds-nan. HEAD is commit 1 only, `c48e73a9f` "test: engine, kernel: a stored box holding NaN under an area, the tests red first on main (item-90-area-comparisons-a-row-whose-stored-box-holds-nan)". It is local and unpushed. `git status --porcelain` is empty.
- Numstat B...HEAD: engine/src/stream.rs 298 (ceiling 450, tests only so far), engine/tests/nan_box_area_rows.rs 574 (800), kernel/tests/nan_box_area_rows_skp.rs 354 (600). No other file.
- Floor checks: before step 1, "/c above floor" and "/d above floor"; after R2, the same. Steps 6 and 8 and the end check were not reached.
- Format check at B (before my files existed): rc=0, log w-01-fmt-at-B.log. I then ran `cargo +1.100.0 fmt --all` to format my own files; it touched only them.

**Commit 1** holds, by test name:
- E1 to E5 in engine/tests/nan_box_area_rows.rs, 574 lines.
- K1 to K3 in kernel/tests/nan_box_area_rows_skp.rs, 354 lines.
- U2, U3, U4 and U5 in the `nan_filter` module of engine/src/stream.rs (new helpers `held`, `area_query` and `area_float_of`), 298 lines. U5 has the name and doc comment of Amendment 3 item 3.
- U1 is not written (it names `AREA_SETTING_SET`).

**R1.**
- Command: `PREFIX timeout 3600 cargo test --locked -p spatial-engine -p spatial-kernel --no-run`, in a hold.
- Log: w-06-r1.log. Exit 0, last line `rc=0`, no warnings.

**R2 at commit 1** (each run in its own hold, PREFIX and `--locked`):

| Test | Log | Result | Prediction |
|---|---|---|---|
| E1 `a_row_whose_stored_smallest_x_is_nan_is_left_out_of_every_area` | w-07-r2-engine-files.log | ok | red; MISMATCH |
| E2 (smallest y) | same | ok | red; MISMATCH |
| E3 | same | ok | green; as predicted |
| E4 `an_area_with_a_filter_on_a_nan_free_float_column_leaves_out_a_nan_box_row` | same | ok on both streams | red on both; MISMATCH |
| E5 | same | ok | green; as predicted |
| K1 | w-08-r2-kernel-files.log | ok | red; MISMATCH |
| K2 | same | ok | red; MISMATCH |
| K3 | same | ok | green; as predicted |
| U2 | w-09-r2-u2.log | FAILED | red on (c) and on (d)'s NaN-free column; as predicted |
| U3 | w-10-r2-u3.log | ok | green; as predicted |
| U4 | w-11-r2-u4.log | ok | green; as predicted |
| U5 | w-12-r2-u5.log | FAILED | red; as predicted |
| U1 | not written | does not compile on main | as predicted |

- The engine file run summary is `test result: ok. 5 passed; 0 failed`, `rc=0`. The kernel one is `test result: ok. 3 passed; 0 failed`, `rc=0`.
- U2 failed once, naming four cases; every line reads "undo owed false and the connection holds []; expected owed true and [\"statistics_propagation\"]":
  - `(c) area, no filter`
  - `(c) area, integer filter`
  - `(d) area, NaN-free, unknown`
  - `(c) area, NaN-free, learned`
  The other seven cases are green. These are (a) three cases, (b) two cases, and (d) NaN column unknown and known.
- U5's panic: `an area setting that fails must return a Query error, got Ok(())` (prepare_float_filter does nothing for an area on main). That is red for the predicted reason. The `SET lock_configuration = true` step itself did not fail.
- Invalidator 8 (K3 red) did not fire. Invalidator 1 (E3 or E5 red) did not fire.

**What went wrong, and what I did not do.**
- The five green outcomes are what invalidator 2 describes: a prediction failed on main. The stop and the deviation record are the advisor's. I did not edit tests to make them red, and I did not run any experiment outside the brief.
- My own reading of the cause, for the advisor and not tested:
  - The form's red prediction rests on the deciding probe D-10, a single-group file where the area comparison is dropped at plan time from the file's stored values.
  - The producer's statement binds the area edges as `?` parameters (`produce`, `build_sql`). If this DuckDB does not fold those comparisons at plan time from statistics when the values are bound parameters, main already decides each row by its comparison. The NaN-smallest row is then left out even without the setting, and E1, E2, E4, K1 and K2 would be green by D-12's own model.
  - The alternative is a flaw in my file shapes. They are: four row groups; the largest stored smallest x that is a number is 340 along the axis; NaN rows A and B sit at 600 and 700; the areas beside A have a far edge of 400, 650 or 325. The areas and expected sets are in the doc comments and bodies of the test files.
  - Whether D-10 used literals or parameters is not stated in the form text I read.
- The decision is the advisor's: whether the files need reshaping (for example a file of one row group, as D-10 had) or whether main's behaviour already differs from the form's premise.

**Other points.**
- U2 expects the setting held exactly when the undo is owed: the table row carries only the expected names, and owed is derived as "names non-empty". I read the form's "reading whether the undo is owed and what the connection holds" that way. Another reading is a separate owed column, which would add lines.
- U4's file is ten groups of 20,000 rows of f = 1.0, not T9's file with NaN in f. T9's NaN is irrelevant with no filter, and the batch-count bound is the same.
- The commit trailer: I wrote the Co-Authored-By line in the message file. Git added the sign-off line itself; I typed no Signed-off-by line and no email.
- The hold lines of each m- file (w-folder D:/wt-data/i90-build-1220/w): m-01 (R1), m-02 (E files), m-03 (K files), m-04 (U2), m-05 (U3), m-06 (U4), m-07 (U5). Each shows one `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF` line followed by one `MACHINE_RELEASED project=SpatialIDE ... affinity=FFFF (cores 0-15)` line. No exit code 96 to 99 occurred.
- Logs in D:/wt-data/i90-build-1220/w: w-01 to w-12 and m-01 to m-07. All logs are under 20 MB.
- Not done: step 5 (commit 2), R3, R5, R4 (M1 to M9), step 9, step 10 (publish), and the end floor check.
- Beyond what the brief sets, I used a short python script once, to rewrite U2's table inside engine/src/stream.rs before commit 1. It changed only test lines.

REPORT PATH: state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-build-worker-report.md

No call was refused.

---

*Custodian's filing note (2026-12-20): the build worker's hand-back above, whole as it arrived, its lines without the two-space indent the message frame adds (6665 bytes, sha256 ff3e19fb6d6b7eb2d8f878fe43a14eef36f5354b7fd16a29990dacba33cf5a24). The worker a4ec4f689803d92f9, claude-sonnet-5-5 alone by the facts script, its calls from 2026-12-20T04:52:35Z to 2026-12-20T05:28:22Z.*

*The main checkout (ADV-2026-12-20-07 item 7). Asked after its hand-back, the worker gave from memory an account of its first ten calls, in a second message (8002 bytes, sha256 a133c8f3a4c080a6c62077f10fbf35876f78a058fe962616d471966a0917aace) that otherwise repeats the report above in other words. Its account, verbatim:*

```text
**Answer to the coordinator's question (my first ten tool calls, from memory).**
1. Read `C:\dev\spatial-ide\.claude\agents\worker.md`: read only (before the worktree existed; the system prompt told me to read it first).
2. Bash `git -C C:/dev/spatial-ide fetch -q origin; echo fetch rc=$?; git -C C:/dev/spatial-ide rev-parse origin/main`: BRIEF COMMANDS (the fetch and the rev-parse). The fetch wrote inside C:/dev/spatial-ide/.git (remote-tracking refs). The rev-parse only read.
3. Bash `git -C C:/dev/spatial-ide merge-base --is-ancestor cb861719c4c6825e0b8808fe700f181a13b47e73 cb861719c4c6825e0b8808fe700f181a13b47e73; echo rc=$?; which clang-cl`: BRIEF COMMAND (the merge-base check). It only read. B and the Amendment 3 commit are the same hash, so both arguments are that hash.
4. Bash `git -C C:/dev/spatial-ide worktree add -b cut/item-90-area-comparisons-a-row-whose-stored-box-holds-nan D:/wt/i90-build-1220 cb861719c4c6825e0b8808fe700f181a13b47e73 2>&1 | tail -3; mkdir -p D:/wt-data/i90-build-1220/w D:/wt-data/i90-build-1220/tmp D:/wt-targets/i90-build-1220; echo done`: BRIEF COMMAND (the worktree add). It wrote inside C:/dev/spatial-ide/.git (branch ref and worktree metadata). The mkdirs wrote only under D:.
5. Bash floor check (`df -BM /c /d | awk ...`): wrote nothing.
6. Read the form in the worktree: wrote nothing.
7. Bash `cd D:/wt/i90-build-1220 && wc -l ... && grep -n ... engine/src/stream.rs | head -150`: wrote nothing.
8. Read D:/wt/i90-build-1220/engine/src/stream.rs offset 1140: wrote nothing.
9. Read the same file, offset 1780: wrote nothing.
10. Read the same file, offset 4100: wrote nothing.
Writes inside C:/dev/spatial-ide were calls 2 (fetch) and 4 (worktree add) only. The four brief commands went out as three calls.
```

*The facts script lists eight records that name the main checkout outside the shell's starting folder. They fit that account with each call counted twice, once with a time and once without: records 1 and 2 the one read; 3 and 4, each matching twice, the fetch and rev-parse call; 5 and 6 the merge-base call; 7 and 9 the worktree add. So no call beyond the brief's four commands names the main checkout, and the two that wrote there are the brief's own, inside its .git: the fetch (remote-tracking refs) and the worktree add (the branch and the worktree's metadata). The branch's reflog shows it created from cb861719c4c6825e0b8808fe700f181a13b47e73 and moved once, by the tests-only commit. The custodian's message of the stop to the advisor counted records, not calls. The one departure there is the read of `.claude/agents/worker.md`, where the brief says to open no file to confirm the model; the worker says its own instructions told it to read that file first.*

*The custodian's check of its folder D:/wt-data/i90-build-1220/w and its worktree: the logs read as the report says (R1 exit 0; the engine file tests five ok and the kernel file tests three ok, each run exit 0, K2 by name among them; U2 failed on four cases, each with the line the report gives; U5 failed with the message the report gives; U3 and U4 exit 0); each of the seven hold files holds one shared hold line; the branch holds one commit, c48e73a9faf8b169da28111aab9691fec8a2ca67, on cb861719c4c6825e0b8808fe700f181a13b47e73, with the numstat the report gives; the worktree is clean, and no remote branch exists.*

*The stop is §5's invalidator 2, and K2 is among the five, so it went to the advisor at once (Amendment 2 item 9). ADV-2026-12-20-07 (`state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-07-item-90s-stop-stands-amendment-4-records-the-deviation-one-trial-run-by-the-tester-draft-05-withdrawn.md`) rules on it: the stop stands, Amendment 4 records the deviation, and the cause the worker gives is not the advisor's reading. The worktree and its commit are kept as they are.*
