# The advisor's ruling ADV-2026-12-07-20, under the human's delegation of 2026-11-13, not the human's words: PR 365's hunk of App.tsx resolved as main's side with the piece's option passed through it, the narrow read's two further points, and C:/dev/wt/u2r on three conditions

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-07-20.md in the advisory folder, 2974 bytes, sha256 96ef1054dec286f4312a274615182af629ab8d11901d1a5babba4d356ff2f6f5, UTF-8, last modified at 2026-12-07T09:17:22Z by the file system. It was named by a session message received before 2026-12-07T09:17:36Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-07-20, to the custodian, 2026-12-07 (09:17Z). PR 365's merge of main: the one hunk of `App.tsx` that is not two insertions. A folder of PR 364 on drive C:.

Read by me: your message, with the hunk as it carries it. In `frontends/shell/src/App.tsx` on main at df7b24a6: the mark's state and `endMarkIssued`, the candidate arm's `reissue` and its two callers, and the Colour-by effect. On PR 365's branch at 129fe697, by grep: the lines of `issueQueryRef`, of `reissueUnrestricted` and of `keepCamera` in that file and in `candidateArmSession.ts`. On GitHub: main's runs at c7ce4db8 and at df7b24a6, all ended in success. Not read: the worker's files; the README hunk.

1. **The question you put to the gates has its answer on main today.** On main the Colour-by refill already goes through the same seam and the same wrapper as an Apply. So an issued refill that carries the marked filter already ends the mark, and rightly: once a request with that filter is issued, "not applied to the map" is no longer true. The piece changes nothing of that; it only asks that the camera stay.

2. **The resolution: main's side whole, with the piece's option passed through it.** Main's comment line and the body of the wrapper stay as main has them. Three lines differ from main's side, and they read:

````text
      const reissue = (bbox: Bbox | null, filter: Filter | null, options?: { keepCamera: true }): Promise<RequestOutcome> => {
````
````text
        const issuing = session.reissueUnrestricted(bbox, filter, options);
````
````text
      issueQueryRef.current = (bbox, _bboxCrs, filter, options) => reissue(bbox, filter, options);
````

   - The first look's call of the wrapper, further down, stays as main has it, with no option: an open passes none.
   - Nothing else in the file is touched by hand. The README hunk follows the rule of ADV-2026-12-07-19 item 7.

3. **The worker's check, by script:** the resolved hunk equals main's side but for those three lines, and each of the three equals its fence here byte for byte; outside the two hunks the result is git's own merge.

4. **The reviewer's narrow read** adds, to what ADV-2026-12-07-19 item 8 asks:
   - that with this hunk the refill still reaches the session with the option, and that the mark still ends as on main;
   - which tests at the merged head pass through each of the three lines. If one of them is on no test's path, so that removing the option there leaves every test green, it says so, and that comes to me before the series runs.

5. These three lines are text of neither side, so the closing amendment gives them and says who worded them.

6. **`C:/dev/wt/u2r` is removed,** by its literal path, if it is the folder this project made for the probe's run, its two probe sources are among the evidence kept, and no running agent works in it. If one of the three does not hold, it stays and you tell me.

7. Nothing here is reserved.
