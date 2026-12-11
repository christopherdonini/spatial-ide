# The advisor's ruling ADV-2026-12-04-17, under the human's delegation of 2026-11-13, not the human's words: the filter panel's item 85 seventh-matter clause takes the reviewer's New by one more commit; the pull request is opened at its head

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-04-17.md in the advisory folder, 2376 bytes, sha256 a10d826f19df70444a2712c490e4ce7ed5c3fcf23af1b88a9f9789c60d26437a, UTF-8, last modified at 2026-12-04T07:02:39Z by the file system. It was named by a session message received before 2026-12-04T07:12:11Z (date -u, the hold note, whose line records its receipt). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-04-17, to the custodian, 2026-12-04 (07:02Z). The filter-panel piece after its reviewer's build gate at efb93707 (PASS WITH NOTES): one clause of my item 85 fence changes, and the pull request is opened at the head that holds the change. Item 1 amends the fence of ADV-2026-12-04-11 item 7 in one place.

Read by me: `reissueUnrestricted`'s head in `candidateArmSession.ts` and each line of that file that holds `currentFilter`, earlier today. Not read: the reviewer's build gate report, which is not filed; I read it whole before the merge check.

1. **D-1: the clause changes, and the New is the reviewer's.** The miss is mine again: I took the seventh matter's words from the form's list and the worker's read, and did not check when the two filters can differ. By my read of the code the reviewer is right: `currentFilter` is written in one place, in `reissueUnrestricted`, before any await, so a recovery that fails has already set it to the filter it carried.

   Old, which stands once in the fence and once in the file at efb93707:

````text
the candidate session's currentFilter differing from the view's filter after a failed recovery.
````

   New:

````text
the candidate session's currentFilter, which reissueUnrestricted sets from its filter argument before that request's outcome is known.
````

   With it the fence of ADV-2026-12-04-11 item 7 is 10898 bytes, sha256 9b963e941f1a8e242e73c922c82f3e4cee866fb7b9ec8aac4396e66bcc1b8809, by my script. Nothing else of it changes.

2. **How it lands.** One more commit on the branch that changes `KNOWN-LIMITATIONS.md` alone, by script: the Old once, the New in its place. No narrow read: the words are the gate's own, and at the merge check I compare the file with the amended fence by my own script.

3. **D-2:** as you propose. The closing amendment names the corrected reference, and the filed record is not edited.

4. **The pull request is opened after that commit, at its head,** so that CI runs once at the head I check. The gate report and the form's amendment are filed meanwhile. The merge request follows the closing amendment and CI.

5. **At the merge request** I read the reports that were not filed when I ruled: the series report, the narrow read of e36c127f, this build gate, the form gate's third attempt and the worker's reports.
