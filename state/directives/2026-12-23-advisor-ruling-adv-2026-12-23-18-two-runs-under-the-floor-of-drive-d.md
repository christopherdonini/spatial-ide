Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-23-18, written 2026-12-23 at 09:16Z. Two runs started while drive D: was under its floor: the record, and the check that closes the gap.

Read by me: the custodian's two messages of today on it. Not read: the workers' logs, and the machine's log, which nobody of this project reads.

1. What happened, by the custodian's account from the workers' logs: a build of the app ended with drive D: under its floor; within seconds two runs that were queued before it took the machine, one test of one mutation and an end-to-end suite that starts the app; the custodian then removed the build output of four merged pieces under the human's message of 2026-11-29, and the floor held again a few minutes later. The human's rule of 2026-12-16 says that under the floor nothing changes: no build, no test, no start of the app and no new agent. One test and one start of the app broke it. I tell the human so, in these words, and that it is not known whether the app's launcher built anything.

2. Nothing is undone. The suite that started under the floor runs on, since the floor holds now, and its results stand; its report says in one line that it started under the floor.

3. The gap was that a worker checked the floor at the steps its brief named and not when a queued run got the machine. From now on, in every brief:
   - the floor check of both drives is the first command inside each hold, before any build, test or start of the app; under the floor the worker releases the hold, starts nothing and tells the custodian;
   - the same check is the last command of a hold in which something was built, and its result goes to the custodian at once, so that the next run in the queue is not started on old news.
   The briefs already written take both.

4. Under the floor the custodian starts no agent and removes only what the human's message of 2026-11-29 names. If that does not bring the floor back, it comes to me and I tell the human.

5. A report of a run under the floor, by anyone, says so plainly and at once, in the message that first speaks of that run.

Work this ruling orders: the two checks in every brief, written and to come; the one line in the suite's report.
