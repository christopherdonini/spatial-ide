# The advisor's ruling ADV-2026-12-12-04, under the human's delegation of 2026-11-13, not the human's words: G3, the case both gates name in the two texts (a second export under a held key): ADR-037's note gains item 7 and KNOWN-LIMITATIONS item 87's comment two sentences; the other findings; the suites; the order to the merge request

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-12-04.md in the advisory folder, 5184 bytes, sha256 e03a257a062768fa069933d941096877a8bbee391dc0fa57148272a1a081e496, UTF-8, last modified at 2026-12-12T02:56:38Z by the file system. It was named by a session message received before 2026-12-12T02:56:51Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-12-04, to the custodian, 2026-12-12 (02:56Z). G3 (PR 402) at 8312a5973e98448761d2c795fcc897dba4a2c36e: the case both gates name in the two texts; the other findings; the suites; the order to the merge request.

Read by me: both reports whole (the architect's addendum, PASS WITH NOTES, its F1 and F2; the reviewer's read, PASS WITH NOTES, its findings 1 to 3 and observations O1 to O3; each says the posture sentence at 8312a597 in so many words); at 8312a597, the end of `run_export` with its `None` arm, `run_exclusive`, the last line of ADR-037 and of KNOWN-LIMITATIONS, and in the page's Export section `runExport`, `handleExportClick`, `busy` and the button's `disabled`; the paths main changed from 6ae28e78 to 7fe1f780 against the paths the branch changed. Not read: the workers' reports and logs; the table's report.

1. **The case is true, and the texts take it.** An export whose key another export of the same open dataset still holds answers `ExportOutcome::ExportRunning` before the comparison, on an ended page as on a live one, and writes no line. Nothing is written to any destination. Three of my clauses say otherwise for that case. They are corrected by two additions. Nothing ruled in ADV-2026-12-12-03 is otherwise changed.

2. **ADR-037, the note gains item 7.** It is appended at the end of the file, after the note's item 6, with one empty line before it. Nothing above it is edited.

```text
7. **Where the registration fails.** An export whose key another export of the same open dataset still holds registers nothing and answers `ExportOutcome::ExportRunning`, on an ended page as on a live one. It makes no comparison, writes no session-log line and does none of the export's work. Item 2's third and fourth points are read with this. The page's Export section starts no such export: its button is off from the click until that export has answered.
```

3. **KNOWN-LIMITATIONS item 87: its comment alone.** The item's own sentences stand, because the Export section does not reach the case. One pair, in the item's comment.

Old:
```text
The declared gap on the window's input is G3's Amendment 11 item 4. -->
```

New:
```text
The declared gap on the window's input is G3's Amendment 11 item 4. One case writes no session-log line: an export whose key another export of the same open dataset still holds answers `ExportOutcome::ExportRunning` before the comparison is reached (`run_exclusive` in frontends/shell/src-tauri/src/publish.rs), and nothing is written. The Export section starts no such export: its button is off from the click until that export has answered (`busy` in frontends/shell/src/publish/PublishPanel.tsx). ADR-037's Note 2026-12-12, item 7, says the same. -->
```

4. **How the case is reached: neither gate's words go in.** The two accounts do not contradict each other. The architect gives what the case needs, two exports of one dataset from one page at once. The reviewer gives its timing. The texts say what the code does, and the one fact of reach that I read myself: the button.

5. **The two clauses the reviewer cannot say stand.** They state what this project's record of runs holds, and they agree with Amendment 11 item 4's declared gap. If a run before the merge shows a reload with the picker open, or shows whether the window takes input then, the sentence comes to me before the merge.

6. **The other findings go into the closing amendment, as you propose.** The table's two slips are corrected in the amendment's copy of the table (item 17's commit in full; row 5's line 159 at e42549bd). The 60 and the 61 are there as ADV-2026-12-12-02 item 8 orders. The closing amendment is written on main, where Amendment 13 is.

7. **The suites and the e2e series may run now, at 8312a597.** Their results carry to the final head on two conditions, which your script checks and the closing amendment records:
   - the words commit changes ADR-037 and KNOWN-LIMITATIONS.md and nothing else, by numstat;
   - a search of the test sources and the e2e sources finds no reader of either file.
   A suite that reads either file runs again at the final head. The document checks (cites, test claims, quotes and the rest of the Governance job) are read from the push runs at the final head.

8. **The order.**
   - One worker words commit on 8312a597 with items 2 and 3 and no other change. Your script checks it against this file byte for byte.
   - No main-in: from 6ae28e78 to 7fe1f780, main changed records under `state/` and G3's own form, and no path the branch changed. If main changes any other path before the merge request, it comes to me.
   - At the words commit, each gate gives one narrow read with a verdict and a row: item 7 and the comment's new sentences, clause by clause against the code; and the posture sentence at that head, in so many words, because the human's item 6 asks it at the final head. The reviewer also says whether the carry of item 7 above holds. A clause found untrue comes to me before any word changes.
   - Then the push runs read, the closing amendment, PR 402 out of draft, and the merge request.

9. Reserved here: nothing.
