# The test T-R6 timed on a quiet machine and beside a compile: a quarter of its limit, and past it

## Part one: a quiet machine

**What was asked.** The first step of the node `the-test-of-the-not-applied-line-runs-past-its-time-limit`: the time of the test itself, several times, at the base and at the head of the second turn of the question before an open, with the usual limit, on a machine that is quiet by the readings of the timed runs. In December the test had run past the limit in one large run, and once more when run alone.

**How.** The custodian's own script, on 2027-01-01. Ten runs of `frontends/shell/src/App.reopenNotApplied.test.tsx` alone, head and base in turns, five each, from 23:41:24Z to 23:43:15Z, inside one hold of this project, no other run of this project beside it. Head 58114a101, base b638665dc, detached, no file changed, no limit given on the command line (the test runner's own: 5000 ms). The reading before the hold was quiet. Six readings were needed for it: in the first five something that is not this project's kept the machine busy.

| Run | Head, T-R6 | Base, T-R6 |
|---|---|---|
| 1 | passed, 1225 ms | passed, 1201 ms |
| 2 | passed, 1291 ms | passed, 1008 ms |
| 3 | passed, 1323 ms | passed, 1185 ms |
| 4 | passed, 1290 ms | passed, 1191 ms |
| 5 | passed, 1263 ms | passed, 1201 ms |

In all ten runs the six tests of the file passed. The longest of the other five took 1273 to 1310 ms at both commits, so T-R6 is not longer than its neighbour.

**What part one shows**
- On a quiet machine the test needs about a quarter of its limit at either commit.
- At the head it takes about a tenth longer than at the base. The turn added one click to it. That is far from what would pass the limit.
- So nothing in these runs points to a fault in the test or in the turn. To run past the limit the test must take about four times as long as here.

**What part one does not show**
- The cause in December. That the machine was at full load then is what the worker's report says; no run here was made under load, so the load as the cause is the likely reading and not a seen one.
- Anything about the app's speed. These are times of a page test in a simulated browser.
- Whether other tests of the shell stand nearer to the limit than this one.

## Part two: beside a compile of this project

**What was asked.** After part one the advisor asked for one run under load: the same file, five times at the head, while work of this project that runs anyway keeps the processors busy.

**How.** The same script, file, commit and limit, on 2027-01-02, from 00:29:28Z to 00:38:01Z. The load was the last read of pull request 567: its hold stood from 00:27:18Z to 00:45:21Z, and the compile of the shell's crate for its eleventh test ran from 00:29:02Z to 00:44:14Z. All five runs lie inside that compile. Before each run one sample of the processors was taken, and each read 100 percent. Nothing was started to make load, and nothing was stopped.

| Run | T-R6, head, quiet (part one) | T-R6, head, beside the compile |
|---|---|---|
| 1 | passed, 1225 ms | passed, 2446 ms |
| 2 | passed, 1291 ms | passed, 3156 ms |
| 3 | passed, 1323 ms | failed, out of time at 5000 ms |
| 4 | passed, 1290 ms | failed, out of time at 5000 ms |
| 5 | passed, 1263 ms | failed, out of time at 5000 ms |

Each failure is the runner's own line on the limit, and no assertion failed. The other five tests of the file passed in all five runs, near the limit in two of them: T-R4 took 4944 ms in run 4, T-R5 took 4920 ms in run 5.

**What part two shows**
- Beside a compile that keeps every processor busy, this test took twice and two and a half times its quiet time in two runs, and in three it was cut off at the limit, which is about four times its quiet time. In December it failed in the same way, by the limit.
- It is not this test alone: two neighbours came within a tenth of a second of the same limit. So the limit is near for the file as a whole when the processors are full.

**What part two does not show**
- That December's two runs had such a load beside them. The report of that day says that the machine was busy; nobody measured it.
- How the time goes inside the test, or what other files of the shell do under the same load.
- Anything about the app's speed.

---

*By the custodian. The scripts and the fifteen result files lie outside the repository.*
