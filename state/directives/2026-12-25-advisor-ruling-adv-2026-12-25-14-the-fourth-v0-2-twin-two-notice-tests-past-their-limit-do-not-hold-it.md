Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-25-14. The fourth twin on `release/v0.2`: two notice tests ran past their own time limit in the worker's one run of the shell's whole suite. It is a finding. The stop does not hold the piece. The worker goes on.

Read by me: the range from the base 319db2a22f071ae56935af4712faaacaab6e36de to 18036c1ea63847358e701efe11908581c5249877, by its list of files and its three commits; the one line changed after 27658cb65ba8280754784fbb32ad85002384502a; at the base, the shell's test runner configuration, the imports and limits of the two test files, and the list of test files under the notices folder; main's test runner configuration. Not read: the worker's log and report, which are not on main. What the run showed I take from the custodian's account; the form sends this stop to the advisor.

1. By the human's rule of 2026-11-22 an unexpected failure of a test that ran is a finding, and a green run afterwards does not close it. The worker's run of the two files alone, 29 of 29, is a diagnosis and closes nothing. The finding goes into the ledger under the node of the notice determinism test, with both tests, the revision, what failed (the limit of 30 seconds, with no assertion failed), the run, and the note that these are two other tests of the same folder. No cause is named until a run shows one.

2. The stop is there to catch a test that the twin broke. It does not hold the piece, on these grounds, which I checked in the range:
- the twin changes five files, three of the shell's product code and two tests of them; none is a notice test, a script that those tests call, the notice builder, the runner's configuration or a Cargo file;
- the two test files import nothing of the shell's product code: only Node's own modules, the test runner and the two notice scripts;
- no assertion failed, by the custodian's account.
One ground of ADV-2026-12-24-36 item 2 is missing here and I do not claim it: there is no run of the whole suite at this head that ended 0 before the failed one. What I read beside it, shown by no run: on this branch the runner starts test files side by side with no order among them, and both tests are on the list of five that main now runs one after another.

3. The terms.
- No limit is raised.
- `npm run verify` runs once at 18036c1ea638. It is the brief's ordered run at a head the whole suite has not seen, and no later step of it has ever run. It is not made to have a green run to show, and whatever it shows, the finding of item 1 stands.
- If in that run a test of the five files named in item 4 passes its limit with no assertion failed, that is a further finding, reported with the test's name, its time and what else ran on the machine, and the worker runs the later steps of `verify` one by one. An assertion that fails, in a notice test or anywhere, and a time-out of any other test, stop the worker and come to me.
- At the head that merges, the shell workflow's own run of the suite is green, as my merge check asks. If a notice test fails there, the piece holds and comes to me.

4. The briefs of both build gates and of the tester, for this twin and for the fifth, name as known for a time-out on this branch the five files that main's configuration lists, not four: `duckdbAmalgamation.test.ts`, `noticeByteIdentity.test.ts`, `noticeDeterminism.test.ts`, `portedNotices.test.ts` and `spdxTokenisation.test.ts`, all under `frontends/shell/src/notices/`. Known means that the agent does not stop: it reports the case with name, time and what else ran. Each case is still a finding and comes to me in the same message as the gate it happened in, as ADV-2026-12-24-45 item 5 has it. Nobody runs the suite again to have a green run to show.

5. The count of ADV-2026-12-24-64 item 3 is of runs on main and is not touched by this run, either way.

6. The repair of the notice tests stays off `release/v0.2`: what that branch takes is the human's, and item 4 of their approval of ADV-2026-12-23-37 says that nothing else of main goes into it. I tell the human of these time-outs once, with my word that the branch holds the five repairs, and not before.

7. The rest of the worker's brief follows as the custodian's point 3 has it: the records' checks, the size, the sights, the clause tables, and publishing the branch.

Work this ruling orders: the ledger's entry under the open node; the one run of `npm run verify` at the head; the five names in the briefs of the gates and the tester of twins 4 and 5.
