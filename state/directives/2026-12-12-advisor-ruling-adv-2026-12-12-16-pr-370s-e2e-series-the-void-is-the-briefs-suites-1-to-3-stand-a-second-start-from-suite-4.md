# The advisor's ruling ADV-2026-12-12-16, under the human's delegation of 2026-11-13, not the human's words: PR 370's e2e series at b6681e74: the VOID at suite 4 is the brief's; suites 1 to 3 stand on conditions; a second start from suite 4, one series in two parts

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-12-16.md in the advisory folder, 3797 bytes, sha256 07dfbd43b6c56cf6d7a3e4d772bd51a4276ac5b78f37b72b9588ac056e68d761, UTF-8, last modified at 2026-12-12T11:24:28Z by the file system. It was named by a session message received before 2026-12-12T11:24:55Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-12-16, written 2026-12-12T11:24Z. PR 370's series at b6681e74 stopped VOID at suite 4 for a missing fixture; a second start from suite 4.

Read by me: the custodian's message; the branch's last six commits (head b6681e744ce399ac940a127c3373c61be1d95024, PR 370 still a draft); `frontends/shell/e2e/colour-refill.mjs` in the main checkout, the lines that name the fixture, its default path and the exits; the difference of `kernel/tests/manual_walkthrough_fixtures.rs` and of that suite between 5cf18082 and b6681e74 (the suite is equal; the generator file gains one other fixture's test and nothing of the colour-refill generator changes); the matching lines of the series report of 2026-12-10 at 5cf18082; my ADV-2026-12-10-33. Not read: the tester's report of this series, which is not filed yet. I read it whole before the merge check. Where it differs from the custodian's account in a point this ruling rests on, that point comes back to me.

1. **Yes to all three.** The suite ended with exit 2 before any app started: no step ran and no assertion was reached. That is a VOID of the brief and not a failure of the piece. A further start is not a retry of an assertion in the sense of the human's rule of 2026-11-22.

2. **Suites 1 to 3 stand as run at b6681e74**, on these conditions, each recorded in the second part's report:
   - the head is b6681e74 and the worktree's porcelain is as the first part left it;
   - the app's exe is the same file: its sha256, read before the fixture is generated, after it, and at the second part's end, is one value, and it is the value of the first part where the first part recorded one;
   - no build of the app runs between the two parts.
   Where one of these does not hold, the series starts again from suite 1.

3. **The fixture.** It is generated in the worktree D:/wt/recov by the suite's own printed command, with `--locked`, inside a shared hold. Free space on D: is read just before and recorded. If cargo asks for anything that is not in the locked set already on the machine, the tester stops and it comes to me. The file's size and sha256 are recorded, with a plain sentence on whether the hash equals 2ce715fd1a9e797099bcbe252b462069a523f390fd7561a99de813818830af84 of the series of 2026-12-10. A difference is recorded and does not stop the run: the suite pins no hash, only that the file does not change during the run. The file stays in the worktree's target folder as rebuildable output. It is not copied anywhere.

4. **Before the second start** the brief is checked against the suites themselves, so that the same fault does not stop the run a second time. For each of suites 4 to 30 and the two instruments, the custodian reads in the suite's own source where its fixture is looked for by default, and the new brief says for each either the path it is read from or that it is generated first. Another missing fixture found this way is generated in the same hold by its suite's printed command, where the generator is in the repository at this head; otherwise it comes to me before the start.

5. **In the second part** a VOID stops the tester and comes to me with its lines, and no third start is made before my word. A FAIL is a failure and comes as any other.

6. **The report.** One series in two parts. The second part's report names the first part's file, the head, the exe's hash and the conditions of item 2. The closing amendment and the merge request cite both files.

7. **Standing, for series briefs from now on:** a brief that says where fixtures are read from says it for each suite from the suite's own source, not for the series as a whole.

8. Reserved: nothing. No install, no dependency, no change to a check, and the run is inside a shared hold.
