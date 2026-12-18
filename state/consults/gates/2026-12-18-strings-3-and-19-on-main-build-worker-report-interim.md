I am not finished: step 5's `npm run build` was still waiting for its hold when I wrote this. I handed back early only because I have no way to wait without polling, so this is an interim report and the piece is not complete.

STRINGS 3 AND 19 ON MAIN: STOPPED: step 5, third hold (`npm run build`, log w-06-build.log). The hold was not yet granted when I stopped. The command had not started and `w-06-build.log` did not exist. The tool moved the call to the background at 180 s. I have not seen its completion notice.

The call may still be running and may still run the build once the hold is granted. Anyone resuming should read `w-06-build.log` (last line is `rc=`) and `m-03-hold.txt` first.

State left:
- Base is `66fdad7cbc59f4aac582b7764e14bda57cde5614`. The worktree is `D:/wt/s319main` on branch `cut/strings-3-and-19-on-main`.
- The change is applied in the working tree and is NOT committed. `reopenNotices.ts` alone is modified: 8 insertions and 7 deletions against the base.
- Nothing is pushed.

Steps done:
- Step 2, pre-checks (`w-01-check.log`): `CHECKS OK`, rc=0. Both §0.1 Olds stand once as whole lines. The Olds of §2.2 items 3, 4 and 5 stand once, in sequence, at lines 40, 123 and 10.
- Step 3, change (`w-02-change.log`): `CHANGE OK`, rc=0.
  - Base: 136 lines, 12190 bytes, sha256 d69fd56f827bd1bfc42369bd1e8c30efee23c34658a667683642ed442f7d876b.
  - After: 137 lines, 12983 bytes, sha256 75eca02bce507249e304d24747a88d73f386f861bd9c656e8ea937421cbd43ed.
- Step 4, byte check (`w-03-bytecheck.log`): `BYTE CHECK OK`, rc=0.
  - New 3 is 169 bytes, sha256 7d6514b23c990e920b92f216068538a395fa89b4768f58f5c1d856ba09eaedb5.
  - New 19 is 181 bytes, sha256 fdad4682a7bc61420b3f37f3b7bab86e77fa266e6b387f94c980d5268892fdf6.
  - Both match the advisor's size and hash. Neither holds a code point above U+007E.
  - The literals equal their News byte for byte, and the approval line names both ADV ids.
  - Against the base: 8 lines added, 7 removed, nothing else.
- Step 5, `npm ci` in `renderer/bundle-viewer` (`w-04-npmci-bv.log`) and `npm ci` in `frontends/shell` (`w-05-npmci-shell.log`): each ended `rc=0`. `m-01-hold.txt` and `m-02-hold.txt` end with `MACHINE_RELEASED`.
- Disk before step 3: D: 134849 MB free, C: 100117 MB free.

Departure: none from the brief or form so far. The scripts are in `D:/wt-data/s319main-1218/w` (`w-lib.mjs`, `w-01-check.mjs`, `w-02-change.mjs`, `w-03-bytecheck.mjs`). They stay out of the repository.

Not done: the build's result, step 6 (tests), step 7 (commit), step 8 (the four mutations), step 9 (checks), step 10 (push).

Refusals: No call was refused.
