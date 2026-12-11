# The advisor's ruling ADV-2026-12-10-08, under the human's delegation of 2026-11-13, not the human's words: PR 372, milestone 5's PR A: the merge of main is pushed as it is once the count and the conflict are filed, and one words commit follows it

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-10-08.md in the advisory folder, 2651 bytes, sha256 bfde1ca28a3958cc65b50d64b2d55d333644f0e5249d0918dc80367f46e0bbb5, UTF-8, last modified at 2026-12-10T04:23:40Z by the file system. It was named by a session message received before 2026-12-10T04:24:01Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-10-08. PR 372, milestone 5's PR A: the merge of main at ebb04c7c, made locally as 05f49dacb5e9c47457c458bba0646a34482572d2, its one conflict and one words commit on top (ADV-2026-11-30-15 item 3 (a)).

Read by me, at 05f49dac through the main checkout's objects: by script, the e2e README against both parents and their merge base; the commit's tree against the tree git's own merge gives; the README's section on the store of a launched app, from its sentence on the session log to its end, and PR A's section whole; in `conditions-baseline.mjs` and `conditions.mjs`, the lines that set and use the store folder and the log folder; in `lib.mjs`, `storeForLaunch` and the first lines of `launchEnv`. Not read: the other 26 paths in which the commit differs from main; the count by the form's command; ADV-2026-12-04-26 against the section.

1. **Question 1: yes, the merge commit is pushed as it is,** once the count and the conflict are filed.
   - Its parents are 260d81f1 and ebb04c7c.
   - The README at the commit is main's file, byte for byte, followed by what PR A's branch added to the file since the merge base (3395 bytes, from the blank line before its heading), byte for byte. No conflict mark is in it.
   - The commit's tree differs from the tree of git's own merge in that one path and no other.

2. **The two new suites and main's scratch store do not clash,** by the code I read. Each suite makes its own store folder, whose name begins `spatial-`, and sets it as `LOCALAPPDATA` before the library is loaded. The library keeps a folder so named as the app's store. So the baseline suite's session-store path and each suite's printed store line stay true after the merge. The reviewer's narrow read says whether it finds the same.

3. **Question 2: the words commit, as you give it.**
   - Old: `` `source-watch-idle`, `colour-refill`) ``
   - New: `` `source-watch-idle`, `colour-refill`, `conditions-baseline`) ``
   - It holds by the code: the baseline suite takes the `LOCALAPPDATA` it inherited before it sets its own, builds the log folder from it and reads the launch's session log there; `conditions.mjs` says in its own closing line that it reads none.
   - The Old stands once in the merged README. One commit, this pair and nothing else.
   - The narrow read that is running is given the pair and says whether it holds. Then no further read is owed for it. At the merge check I compare the commit with this pair by script.

4. **Part AF keeps its letter.**

5. Then steps (b) to (d) as ADV-2026-11-30-15 item 3 gives them, at the head with the words commit.
