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
