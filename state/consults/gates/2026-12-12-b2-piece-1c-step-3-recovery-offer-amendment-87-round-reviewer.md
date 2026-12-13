# PR 370 (b2-piece-1c-step-3-recovery-offer): the reviewer's read of Amendment 87's round at b6681e74, PASS WITH NOTES

*Filed by the custodian. The report of the reviewer (Opus), the read of PR 370's Amendment 87 round alone at b6681e74 (ADV-2026-12-12-12 item 7); by the facts script its first call was at 2026-12-12T09:35:42.369Z and its last at 2026-12-12T09:41:41.347Z, on claude-opus-5-5 alone, its calls Bash 36, Read 20, SubagentHandback 1; the 18 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T09:42:17Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (9638 bytes, sha256 c3d06951c321ee9c2592d44ce7f2a1327040478b98e314309e8d5665bcb3e437). On its answer 7's cannot say: the custodian read the last line of each of the worker's three verify files (w-12-verify-cites.txt, w-13-verify-quotes.txt, w-14-verify-test-claims.txt in the worker's data folder), and each is rc=0. Its D-1 is taken into the closing amendment. Gate-log row 1096.*

---

AMENDMENT 87 ROUND AT b6681e74, REVIEWER: PASS WITH NOTES; E1 closed yes; T8 mutation red yes; product unchanged but the comment yes; comment equals D1 New yes; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings 1, of which before the merge 1

Reviewed: cut/b2-piece-1c-step-3-recovery-offer @ b6681e744ce399ac940a127c3373c61be1d95024

**Entry checks.** HEAD printed H, the porcelain printed nothing, and ls-remote printed H. A node script naming each file by its full path matched all six ref files against SIZES.txt, rc=0 (n-01-sizes.txt). The round is two commits: H0 to T (test file, +17 -5), then T to H (App.tsx, +1 -1) (n-02-log.txt). `git diff H0 H` is byte-identical to round.diff, cmp rc=0 (n-03-round.diff).

## 1. E1

**Yes.** T8 is `a_tile_stream_that_completes_with_no_batch_under_a_recovered_filter_ends_the_not_applied_line`, beside T5 in `frontends/shell/src/App.recover.test.tsx`. It tests the terminal half of the seam as E1 asked:
- **Arrangement:** T5's, exactly. That is `openWithFrame` (the real session, with the frame asserted), then `answerQueries("refused", "issued")`, Recover, the not-applied line asserted, `panWithinATile`, and the last tile query asserted to carry `zone = 'a'`.
- **The terminal:** the tile stream `sh_${streams}` gets only `onTerminal({ kind: "Completed", detail: "" })`, with no batch. The mutation run's render trace shows `sh_2` is the tile stream; the untiled look was refused and minted no stream.
- **What it asserts:** `.filter-not-applied` is `[]`, and `.filter-active` is `["Applied: zone = 'a'"]`.

**E1 is closed.**

## 2. T8's mutation, by my own run

- **Green at H first:** App.recover.test.tsx gave "Tests 14 passed (14)", rc=0 (n-05-green-H.log; hold m-01-hold.txt).
- **The mutation:** in `startCandidateArmSession`, the manager's `onTerminal`, I removed the line `deps.onTileRequestIssued?.(currentFilter);` (diff in n-09-mut-T8.diff).
- **The run, one hold:** "Tests 1 failed | 13 passed (14)", rc=1 (n-10-mut-T8.log; hold m-02-hold.txt). The failed test is T8 alone.
- **First failing assertion, verbatim:** `AssertionError: the tile stream's terminal, with no batch, ends the not-applied line: expected [ Array(1) ] to deeply equal []`. The received value is `"Recovered, not applied to the map: zone = 'a'"`.
- **Verdict:** red at the expected assertion: the not-applied line still stands.
- **Restored:** `git -C D:/wt/recov show H:frontends/shell/src/residency/candidateArmSession.ts > ...`. The porcelain is then empty, HEAD and ls-remote both print H (n-11-after-undo.txt).

## 3. The product files

My script is n-06-product.mjs; its output is n-07-product.txt, rc=0, RESULT OK.
- **The files:** frontends/shell/src holds 266 files at H0 and 266 at H. Every non-test file is blob-equal (129 of them) except App.tsx, which goes from 2dce165d to 33930d25.
- **App.tsx:** 2794 lines at both revs, and exactly one line differs (line index 1920).
- **That line against D1:** H0's line equals D1's Old, and H's line equals D1's New, byte for byte (278 bytes each). I took both from the fences in reviewer-86.md. The Old occurs 1 time at H0 and 0 at H; the New occurs 0 at H0 and 1 at H.
- **Nothing else:** no path outside the two files changed (n-02-log.txt).

**The product code at H is unchanged from H0 but for the one comment.**

## 4. T7

**Yes, the round typed T7 inside the test file:**
- `mocks.deps` became `Parameters<typeof import("./residency/candidateArmSession").startCandidateArmSession>[0][]`;
- the local `Seam` type is removed;
- `first` is `mocks.deps.at(-1)!`;
- both seam calls are `first.onTileRequestIssued!(...)`.

**Typing:** it matches Amendment 87 item 2's description: the session's own parameter type, and T7 calls the seam through it. I cannot check it against F3's own words, because the architect's report at H0 was not given (named below).

**T7 still asserts what Amendment 86 item 5 describes.** The other-filter case and the no-longer-admitted-dataset case each end nothing, with the same assertions and the same arm. The change from `?.` to `!` makes it stronger: a missing callback now throws, where before it passed without testing anything.

**T7's mutation was run red again.** The worker's w-09-mut-T7.log shows "1 failed | 13 passed", rc=1, at the other-filter assertion: "a tile request carrying another filter object, equal in value, ends nothing: expected [] to deeply equal [ Array(1) ]". That is the expected failure.

## 5. The rest of the test file

The H0-to-H diff of the test file (round.diff) contains only:
- the `deps` mock type;
- the 13 added lines of T8 (its comment and the test);
- T7's `Seam` line removed, `as Seam` changed to `!`, and two `?.(` changed to `!(`.

No other test's assertions or arm changed. T5 and T6 are byte-identical.

## 6. Counts

Source: `git diff --numstat f21567224223d8616399c9b3a2d0548c1e33b6f6...<rev>` (n-08-numstat-771bc279.txt, n-08-numstat-b6681e74.txt); sums in n-12-counts.txt, rc=0.

| Group | Files | H0 | H | Range |
|---|---|---|---|---|
| Shell product | 8 | 474 | 474 | 474 to 476 |
| Shell tests | 4 | 829 | 841 | 851 to 884 |

- **Shell product, in range.** The group is RecoveryOffer, App, client, types, surfaceRegistry, formatRefusal, FilterPanel and candidateArmSession.
- **Shell tests, below the bottom by 10.** The group is RecoveryOffer.test, App.recover.test, client.test and surfaceCompleteness.test.
  - Why: T8 is 13 lines, against the +20 to +45 estimate. The typing changed lines the branch had itself added, so it nets -1 (the `Seam` line) in this three-dot count.
  - This is not a stop under item 4, which stops only above the top. It is finding D-1.

## 7. The worker's runs

- **Vitest at H:** w-06-vitest-H.log, "Tests 364 passed (364)", last line rc=0.
- **tsc at H:** w-07-tsc-H.log is the single line rc=0.
- **At T:** tsc (w-03) rc=0, and vitest (w-04) 14 passed, rc=0.
- **The two mutations:** w-08 and w-09 each end rc=1.
- **The three verify scripts: cannot say.** The worker's report names them only as w-12, w-13 and w-14, not by full file name. The brief bars me from listing the worker's folder, so I did not open them. Its report claims rc=0 from each file's rc line. The custodian's own run, or CI at H, settles it.

## 8. Posture at H

- **(a) docs/09: changes nothing.** The round is one test-file change and one comment line. No capability, grant, storage or telemetry changes.
- **(b) ADR-019 and ADR-020: change nothing.** No request, predicate, data-plane path or admission route changes (answer 3).
- **(c) The page's calls to the host: change nothing.** No `invoke` or command is added or changed. The product code is byte-equal but for a comment.

## Findings

Under §22 none blocks: the only finding is Documentation.

**D-1**
- **Place:** the closing amendment, which records Amendment 87's counts (Amendment 87 item 6).
- **Class:** Documentation.
- **What goes wrong:** the shell tests group is 841 at H, below Amendment 87 item 4's declared range of 851 to 884. If the closing amendment records only "the counts", the miss is not stated.
- **Blocks:** no. It must be fixed before the merge.
- **Fix:** the closing amendment records the test count as 841 against the range 851 to 884, below its bottom, and gives the reason (T8 is 13 lines; the typing nets -1 in the three-dot count). It needs no other change.

**Notes, not findings:**
- The App.tsx numstat stays at 92: one branch-added line replaced by another counts 0, as the estimate gave.
- The worker's tsc logs hold only the rc line. tsc prints nothing on success, so the command itself is not visible in the file.

**Architect carry-over.** On answer 3, the product code the architect read at 771bc279 is unchanged at H but for the one comment line, which equals D1's New.

## Files read

- **Ref:** SIZES.txt, amendment-87.md, amendment-86.md, ruling-12.md, reviewer-86.md, worker-87.md and round.diff, all whole.
- **Worktree:**
  - App.recover.test.tsx at H, the sections named above (my copy is n-04-h-test.tsx);
  - candidateArmSession.ts at H, `onTerminal` and the grep for `onTileRequestIssued`;
  - App.tsx, by grep and by the script;
  - git objects at f2156722, H0, T and H.
- **The worker's w folder:** w-03-tsc-T.log, w-04-vitest-T.log, w-05-words.txt, w-06-vitest-H.log, w-07-tsc-H.log, w-08-mut-T8.log, w-09-mut-T7.log, w-11-counts.txt.
- **My files**, all in D:/wt-data/recov-g87-1212/rv:
  - n-01-sizes.txt, n-02-log.txt, n-03-round.diff, n-04-h-test.tsx;
  - n-06-product.mjs, n-07-product.txt;
  - n-05-green-H.log, n-08-numstat-771bc279.txt, n-08-numstat-b6681e74.txt;
  - n-09-mut-T8.diff, n-10-mut-T8.log, n-11-after-undo.txt, n-12-counts.txt;
  - m-01-hold.txt, m-02-hold.txt.

**Paths needed and not given:**
- the architect's report at H0 (state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-86-round-architect.md), to check the typing against F3's own words;
- the full file names of the worker's w-12, w-13 and w-14.

## Departures from the brief

- n-08 is used twice, as two files named by rev. Neither overwrote another.
- My first Bash call (the entry checks) printed to the console and wrote no file in my folder.
- The n-02 call began with a harmless no-op assignment, `cd_unused=1`; it made no cd.
- The node script n-06-product.mjs was written by a quoted heredoc in one Bash call. That call was not a hold line.
- The mutation was applied by one `sed -i` command and undone by the permitted `git show H:<path> >`.

REPORT PATH: state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-87-round-reviewer.md

No call was refused.
