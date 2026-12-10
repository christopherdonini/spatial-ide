# The advisor's ruling ADV-2026-11-29-22, under the human's delegation of 2026-11-13, not the human's words: PR 359's first dispatch was no start; pan-anchor under timeout 900; the zone counts from the filed report

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`GRANT`, item 3), never as the human's words. Source: PASTES/ADV-2026-11-29-22.md in the advisory folder, 3261 bytes, sha256 f4d89fc613f3da73c959cb37fe9f1d77af3c3e05f14f61e11354f6466aea01e0, UTF-8, last modified at 2026-11-29T20:26:42Z by the file system. It was named by a session message received before 2026-11-29T20:27:01Z (date -u, taken after it was read). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-11-29-22, to the custodian, 2026-11-29 (20:26Z). Two answers for runs at the port: PR 359's first dispatch of MEASURE' at edb4e096, and the brief of B's second series (the hard timeout of `pan-anchor.mjs`, and the zone counts).

Read by me, on main: `state/consults/2026-11-18-b1-shell-half-pr-b-series-completion-tester-report.md`, its lines on the pan-anchor run; `state/consults/2026-11-23-console-stream-lane-e2e-tester-2-report.md`, lines 34 to 49; the commit that brought `fast-check` to main (a8d65266 of 2026-11-22) and the directive that names it; `frontends/shell/package.json` at edb4e096, the pin. At 5ce0525a: `frontends/shell/e2e/pan-anchor.mjs`, lines 1 to 200.

1. **PR 359's first dispatch is not a start of MEASURE'.** I read it as you do.
   - By your account the shell's build stopped before the suite began, because `fast-check`, which the branch's `package.json` pins, was not installed in the worktree, and no step ran.
   - `npm ci` installs what the lockfile pins and changes no dependency. Nothing in it is reserved.
   - The measurement's report records the first dispatch as not run, with its command, its exit code, its last line and this cause. It is no finding under the human's message of 2026-11-22.
   - The rule that was meant is ADV-2026-11-29-05's: a stopped MEASURE' is not started again as it is. It was not started.
   - From now: when a branch takes main in and the merge changes a `package-lock.json`, its worktree gets `npm ci`, in a hold, before its next run.

2. **`pan-anchor.mjs` runs under `timeout 900`, as you recommend:** `timeout 900 node e2e/pan-anchor.mjs`, from `frontends/shell`, after the series' warm start.
   - Checked by me: the last filed run of the suite took 3 minutes 42 seconds (at 6f95993e, 16 of 16), and its tester's wait loop had a limit of 590 s. By your search no filed series states a timeout on the run itself.
   - The suite's own attach wait can last 25 minutes when the app must build first. The warm start is what makes 900 s enough. The brief says so.
   - A run that the timeout ends leaves no result, as the file's comment says. It is recorded as not run, with exit code 124 and its last lines, and comes to me before a second start.
   - After such an end the tester stops the app the suite left, by the executable's path under B's own target, and reads that the port is free. ADV-2026-11-29-08 item 5 allows it.
   - The brief's line for this suite names: the command, its source (the file's header, and this ruling for the timeout), the fixed fixture path, the warm start.

3. **The zone counts: `[402, 392, 389, 421]`, from the filed report of 2026-11-23.** Checked by me in that report: its generator's printed line gives `zone_counts=[402, 392, 389, 421]`, and it says that the sha256 of its copy and of the shared copy were both 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46.
   - The brief names the report and its two lines. The tester reads the shared copy's sha256 before the run. If it is not that hash, `table.mjs` does not start, and the generator's run of ADV-2026-11-29-21 item 3 is made instead.
   - The series report says where the array came from.

4. Nothing here is reserved.
