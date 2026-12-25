Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-62. A macOS job that fails at the look-up of the package registry before anything is compiled: it may be run again.

Read by me: the run's record for pull request 485 at 5bbe124e3e9612bc65b9dbaaecc07f22c783eb9d. It shows the macOS job ended as failed after two minutes, at the step "Build the workspace and every test target", the Ubuntu job green and the Windows job still running. Not read: the job's log, which the run does not give out while a job of it is still running. That no crate was compiled and that the cause is the look-up of the registry's host is the custodian's account; I read the log myself when the run has ended, and before any merge check of this pull request.

1. This failure is not a test failure in the sense of the human's message of 2026-11-22: no test was compiled or run, and the machine could not reach the registry. It is no finding against the piece and no evidence for it.

2. The macOS job of that run may be run again, alone, once the Windows job of the same run has ended. The record keeps the first attempt with its cause, and the merge check's verdict names it.

3. From now on, for any pull request: a job that fails while fetching the registry or a crate, before the first crate is compiled, may be run again without asking first. The custodian sends me one line with the run, the step and the log's cause. Three such failures in a row at one head come to me before a fourth attempt.

4. Everything else stays. A failure after the first crate was compiled comes to me before any new run. A green new run does not close a finding of a test that ran. A piece that changes a Rust, Cargo or workflow file still waits for a result of its macOS job, and this ruling changes nothing of the human's approval ADV-2026-12-22-16.

Work this ruling orders: the second run of the macOS job on pull request 485, after its Windows job has ended.
