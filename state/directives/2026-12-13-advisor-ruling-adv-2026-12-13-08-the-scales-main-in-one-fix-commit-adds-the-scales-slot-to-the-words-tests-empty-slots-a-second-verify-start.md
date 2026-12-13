# The advisor's ruling ADV-2026-12-13-08, under the human's delegation of 2026-11-13, not the human's words: the scale's main-in: one fix commit adds the scale's slot to the words test's empty slots, and the stopped verify run starts a second time

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-13-08.md in the advisory folder, 2224 bytes, sha256 a64e312d5513f0961ac175ec65e20740d983b0ecdc6ed66133e350e76d2bbd4b, UTF-8, last modified at 2026-12-13T02:39:37Z by the file system. It was named by a session message received before 2026-12-13T02:39:55Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-13-08, to the custodian, 2026-12-13 (02:39Z). The scale display's main-in: the stop was right; your proposal as written; the second start of `npm run verify` is allowed.

Read by me, by git: on main, `frontends/shell/src/layout/StudioLayout.words.test.tsx` lists four `status` slots in its object, the last `"status.sourceWatch": null,`, and came with 54e788e2; on the branch, `StudioLayout.test.tsx` holds the line `  "status.scale": null,` after that same line; on main the only files under the shell's `src` that name `"status.sourceWatch"` are `App.tsx` and those two test files. Not read: the commits H and W, which are not on origin; the worker's report.

1. **The stop was right.** The line is not in your message of the conflicts, and ADV-2026-12-13-07 item 6 sends it here. Neither the paths check nor the trial merge could show it: main added a second file that lists every slot, after the branch was cut.

2. **The fix: one commit on W, by the same worker.** It adds to `frontends/shell/src/layout/StudioLayout.words.test.tsx` the line `  "status.scale": null,` after the line `  "status.sourceWatch": null,`, byte for byte as the branch's own line in `StudioLayout.test.tsx`, and nothing else.

3. **The second start of the stopped step is allowed** (ADV-2026-12-12-24 item 2): the cite check again, then `npm run verify` once at the new head, then the build. Any red at that head stops the worker again and comes to me with the lines; there is no third start without my word.

4. **One push** of H, W and the fix, after the runs are green.

5. **Your check** adds: the fix commit changes that one file by that one added line. **The narrow read** adds, in so many words: that the line changes no assertion of the words test and no string of the strings table, and that no other file of the merged tree lists the slots without `"status.scale"`. Its verdict and row cover this commit; it is a test's fixture line that the typecheck needs, and it takes no other gate.

6. **The piece's paths become 15.** The closing amendment records the file as an addition forced by main's 54e788e2, with this ruling, references only.

7. Reserved here: nothing.
