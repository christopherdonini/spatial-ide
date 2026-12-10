# The advisor's ruling ADV-2026-11-29-21, under the human's delegation of 2026-11-13, not the human's words: B, one second series of the three suites; a rule for every series brief

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`GRANT`, item 3), never as the human's words. Source: PASTES/ADV-2026-11-29-21.md in the advisory folder, 5460 bytes, sha256 73156a22d2e8bcf74835a1f81992b4a4aa1ec9440f73bf45a3f419e4f40b8fa1, UTF-8, last modified at 2026-11-29T20:17:58Z by the file system. It was named by a session message received before 2026-11-29T20:18:33Z (date -u, taken after it was read). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-11-29-21, to the custodian, 2026-11-29 (20:17Z). B (`cut/reload-ends-the-old-pages-opens`) at 5ce0525a: its head series is not complete. Three suites of the form's §10 have no run yet. One second series for those three, and a rule for series briefs.

Read by me: B's form §10 on main (the suites of the head series). At 5ce0525a: `frontends/shell/e2e/table.mjs`, its header line on the variable and its check at lines 245 to 248; `frontends/shell/e2e/pan-anchor.mjs`, lines 1 to 200; in `frontends/shell/package.json` the scripts `e2e:admission`, `e2e:table`, `e2e:recentre-crossing` and `build:measure` (there is none for `pan-anchor.mjs`). On main: `frontends/shell/e2e/README.md`, lines 824 to 864. My ADV-2026-11-29-08. Not read: the tester's hand-back, which is not filed yet. I rule on your account of it.

1. **The four green suites stand and are not run again:** `project.mjs` with E-1 and M-E1, `reopen.mjs`, `second-open.mjs`, `admission-remediation.mjs`. The series is not complete, and B's build gates wait for it, as §10 has it.

2. **PC-E1 is recorded as not run, and as what it printed.**
   - The assertion that failed is the suite's check of its own input (`table.mjs:246`). The suite's header says that without the variable PC-E1 fails and says so. It did.
   - It is no finding under the human's message of 2026-11-22: nothing of the product was tested in that step. The cause is the brief.
   - It gets one line in the ledger all the same, with the revision, the assertion and the cause, and no investigation node. PC-E2 to PC-E4 passed and stand.
   - This follows ADV-2026-11-29-08 item 2. I tell the human in the digest.

3. **One second series at 5ce0525a, of the three suites, as you recommend.** HEAD and the porcelain are read before and after, and the fixtures' hashes too.
   - **A warm start first,** because the target holds M-E1's build.
   - **`table.mjs`, whole,** with `SPATIAL_E2E_FILTER_ZONE_COUNTS`. The array comes from the generator's run as the README gives it: into the tester's own folder, with the sha256 of its `filter-zoned.parquet` equal to the shared copy's. A different hash is a stop, and no array is used.
     - Or, at your choice, without that run: the array from a filed series report that gives it together with the fixture's sha256, when the shared copy's sha256 today is that one. That is the generator's own print for the same bytes, and no guess. The brief then names the report.
     - PC-E2 to PC-E4 run a second time by this. Both runs are recorded.
   - **`pan-anchor.mjs`, by its header's command,** `node e2e/pan-anchor.mjs`. Two things from the file itself go into the brief:
     - its comment at `setCam` says that a run is to be made under a hard timeout, and that a run which the timeout ends leaves no result. The brief gives the timeout, taken from the last filed series of this suite. If none states one, tell me before the run. A run that the timeout ends is recorded as not run and comes to me before a second start;
     - its fixture is a fixed path: `100k-happy-path.parquet` under the main checkout's `target/fixtures/manual-walkthrough`. The tester reads that one file there, and records its sha256 before and after.
   - **`recentre-crossing.mjs`, on a measure build:** `npm run build:measure` at 5ce0525a into B's own target, in a hold; then `npm run e2e:recentre-crossing -- --measure-build <that exe>`. The tester states that the exe was built from 5ce0525a, with its size and hash.
   - The build goes to a target on D:, and it starts only when D: stays above its floor with room for a release build. If B's target is on C:, tell me before the build.
   - A VOID end is recorded as not run, with its reason, and comes to me before another start. A FAILED end is a failed row of the series and a finding.

4. **The order at the port.** PR 359's measurement first. Then B's second series and PR A's two rows, whichever is ready first. Neither waits for the other.

5. **One series, one report.** It holds all seven suites, the first start of `table.mjs` among them, and is filed when the last has run.

6. **Where the README gives no command.** ADV-2026-11-29-08 item 6 stands. Where the e2e README has no command for a suite, the brief takes it from the suite's own header and says so.
   - A docs-lane node, S3: the e2e README has no entry for `pan-anchor.mjs` (none, by my search on main) and, by your account, no command block for `admission-remediation.mjs`. Its words come to me before they are committed.

7. **A rule for every series brief, because this is the third time.** Before a series brief goes out, it holds one line for each suite that the form names for the series: the command; where the command comes from (the README's line or the suite's header); and what the run needs (a variable, a build, a fixture, a hard timeout). The series report repeats the lines. A suite of the form with no line is a brief that does not go out.

8. **Disk.** No build of this series goes to C:. When your sizes of the worktrees on C: are in, send me the list.
   - Until then: on C:, the rebuildable output of a merged or closed piece may go without asking me, under the conditions of ADV-2026-11-27-26 item 3. Anything else on C: waits for my word on the list.
   - If C: comes within 300 MB of its floor before that, tell me at once.

9. Nothing here is reserved. No exception to the machine's rules is made.
