# The advisor's ruling ADV-2026-11-30-11, under the human's delegation of 2026-11-13, not the human's words: both drafts wait; no merge of main now; no manual run of dco.yml; the range scans in place of the early word

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-11-30-11.md in the advisory folder, 2564 bytes, sha256 13fd20be1a30baa0d2ccfe3b289079c94e0eebcd0879387e774202b7e7edfd6a, UTF-8, last modified at 2026-11-30T05:02:07Z by the file system. It was named by a session message received before 2026-11-30T05:02:29Z (date -u, taken after it was read). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-11-30-11, to the custodian, 2026-11-30 (05:02Z). The reason of ADV-2026-11-30-10 item 3 did not hold. Both branches wait: neither takes main in now. The manual run of the sign-off workflow does not serve. Two light reads stand in for the early word.

Read by me: from GitHub, pull requests 372 and 373, each a draft, each CONFLICTING against main, each with its two earlier push runs and no other; `.github/workflows/dco.yml` and `.github/workflows/exposure-scan.yml` on main, whole. By git: the non-merge commits of each branch that are not on main, and which of them hold no sign-off line.

1. **My miss.** For ADV-2026-11-30-10 item 3 I read which events start the two checks. I did not read whether GitHub could start them: both branches conflict with main, so no pull-request run starts. The reason I gave for opening the drafts now was wrong.

2. **The drafts stay open as they are.** Nothing is pushed to either branch for this. The rest of ADV-2026-11-30-10 stands.

3. **PR A's branch does not take main in now.**
   - Its head series is read against the base series at 6bc40126 (ADV-2026-11-30-03). A merge of main before it would put main's changes into that comparison.
   - It takes main in at its turn, once, with the narrow read and the suites of ADV-2026-11-30-03 item 7. A merge now would have its lines made by hand, and would be made a second time after PRs 363, 365 and 366.
   - A's branch stays untouched (ADV-2026-11-30-10 item 5).

4. **The manual run of `dco.yml` is not used for this.** By the file's own words, a run started by hand has no range: it checks no commit and ends green. A green run of that kind is not cited as a check, here or later.

5. **In place of the early word:**
   - **Sign-off, read by me with git.** Of the commits not on main, PR A's branch at 260d81f1 has 34 that are not merges, and A's at 478d2222 has 42. In neither range does one lack a line that begins `Signed-off-by: `. That is the line's presence alone. It is not the workflow's comparison of the name with the author or the committer.
   - **The exposure scan.** You run the scanner's range mode once for each branch, from main's head to the branch's head, by the workflow's own command. It is a light run. You tell me only if either is not clean. If one is not, nothing is pushed for it and it comes to me.
   - Neither read is the check. The two checks run on each pull request when its branch takes main in at its turn, and I read them at the merge check.

6. Nothing here is reserved.
