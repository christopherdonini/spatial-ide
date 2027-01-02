# The test of the not-applied line: a longer limit for its file (the-test-of-the-not-applied-line-runs-past-its-time-limit): five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before the change; append-only once committed. Drafted at main `7408404e483cb4e83bbc9a5306b9709924124ee1`. Everything below is paraphrase.*

## The five lines

Authority: ADV-2027-01-02-12 (`state/directives/2027-01-02-advisor-ruling-adv-2027-01-02-12-the-test-of-the-not-applied-line-its-cause-and-a-longer-limit.md`), on the custodian's timed runs (`state/consults/2027-01-02-the-test-of-the-not-applied-line-timed-on-a-quiet-machine-custodian-run.md`). Beside a compile that keeps every processor busy, the tests of this file took from twice their quiet time to the runner's limit of five seconds, and one of them was cut off in three runs of five. No assertion failed.
Scope: 1 file, `frontends/shell/src/App.reopenNotApplied.test.tsx`; declared line budget 8 lines, added plus removed by numstat. A line of product code, a second file, a changed assertion or a changed step stops the piece.
Change: the file sets its own limit, 20 seconds, four times the runner's, once, for all its tests; one comment gives the reason and names the report.
Tests+mutation: the file's tests are the piece and stay as they are. That the setting reaches them: with 5 in place of 20000 each of them ends by the limit, and the runner's line names 5 ms. Then the reviewer runs the file five times beside a compile of this project that runs anyway, and gives the times. A run that is still cut off stops the piece and goes to the advisor.
Out-of-scope: the limit of any other file or of the runner; whether other files stand as near to it, which is a line on the plan; any product line; any string that the app shows; CRS, persistence, wire. The human's three rules of design are not touched: no control, map move or operation changes.

## The gate and the claims

- **The gate:** the reviewer alone. **The merge** is the advisor's. The node closes with it.
- **What a longer limit costs:** a test of this file that hangs fails fifteen seconds later than today.
- **May not claim:** that December's two failures had such a load beside them; anything about the speed of the app.

## Amendments

Empty when committed. Append-only.

### Amendment 1, 2027-01-02 (post-result): what the change to 5 showed

*Class 1. It opens no gate route.* At 7cecaffdd, the custodian's own runs, this file alone.

1. With 20000 all eight tests of the file pass.
2. With 5 in place of it, the file run whole: eight failed, two of them by the limit. The other six failed on a missing element of the page, which a test that was cut off before them had left behind. So that run alone does not show that the setting reaches each test.
3. With 5, each of the eight run alone by its name: each failed, and each with the runner's own line, `Test timed out in 5ms.` The change was put back; the tree was clean.
4. The fourth line above speaks of each test ending by the limit. That holds for item 3 and not for item 2.

### Amendment 2, 2027-01-02 (post-result, closing)

*Class 1. It opens no gate route.* No sentence above is edited.

1. **The one gate,** the reviewer's, at c58d69d03: PASS WITH NOTES, nothing blocking (`state/consults/gates/2027-01-02-the-test-of-the-not-applied-line-a-longer-limit-build-gate-reviewer.md`). No gate without a pass.
2. **The runs beside a compile:** three under full load and not the five that the fourth line above asks for. The fourth and the fifth run fell after the compile had ended or nearly so. The third did not finish: the script of the gate's order ended it at its own limit of five minutes, because loading alone had taken most of that time. Six of its eight tests had ended by then; the last two were not seen under that run's load. No test of any run was cut off by the limit of twenty seconds. In each of the three loaded runs at least one test went past the old limit of five seconds. ADV-2027-01-02-18 item 1 takes the three as enough for the merge (`state/directives/2027-01-02-advisor-ruling-adv-2027-01-02-18-two-reads-that-passed-pull-requests-574-and-567.md`).
3. **When twenty seconds would be too short,** by the reviewer: with a heavier load than that of the third run, such as two compiles at once, or memory and disk also short; or if the tests grow by more rounds.
4. **The reviewer's pair** for the comment goes in as given, by item 4 of that ruling, in one commit of words, 8ffe670d83e7efc3cf159ccda28db3a6eb0d4ef5, with no second read: one of these tests was cut off, in three runs of five, and not all of them. The form's own lines say it so already.
5. **Scope** holds against main: one file, four lines added and none removed, of a budget of eight.
6. `verify-cites`, `verify-quotes` and `verify-test-claims` ended 0 at that head, the first two over this form. CI at that head, the head read from each job: ten rows, all passed: every commit is signed off 164855117012, no profile path in the range 164855117100, ported-notices 164855116846 and 164855103945, cfg boundary 164855117291, the plan's checks 164855117627, the shell's checks 164855117174 and 164855104783, the build of the installer 164855117485 and 164855104987.
7. **The node** closes with the merge. A test of this file that is cut off at twenty seconds opens it again and is not answered by a second run.
8. No hold of the machine was taken for this piece: the gate's runs stood beside the compile of another piece of this project.
