# PR 370 (b2-piece-1c-step-3-recovery-offer): the worker's report of Amendment 87's round, published at b6681e74

*Filed by the custodian. The report of the worker (Sonnet), PR 370's Amendment 87 round, which published b6681e74; by the facts script its first call was at 2026-12-12T09:20:44.421Z and its last at 2026-12-12T09:34:41.994Z, on claude-sonnet-5-5 alone, its calls Bash 68, Read 14, Write 2, Edit 38, SubagentHandback 1; the 34 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T09:35:04Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (4847 bytes, sha256 c90a61a982d2ee2de92cd6f94e46cdfe16573e3237c941c90d320ccb216a8e76).*

---

AMENDMENT 87 ROUND: PUBLISHED b6681e744ce399ac940a127c3373c61be1d95024; T b62b0ed4cef35a486b8998efc031d64e99dfa217; T8 green at T yes; T7 typed yes; green at H yes; tsc at H exit 0; mutations red 2 of 2; counts shell product 474, shell tests 841; verify exit codes 0, 0, 0

Model: Sonnet 5.5 (own definition), no override, no handoff received or produced.

Pre-gate self-check (paraphrase, mine):
- Seam: the mutation and T8 use the real candidateArmSession's terminal callback (read in that file) and the real App; no imagined interface.
- Evidence: each claim below points to a log in D:/wt-data/recov-t8-1212/w.
- Messages: no user-facing text changed.
- Assertions: both mutations were run to the intended assertion, not only setup.

Steps (files in D:/wt-data/recov-t8-1212/w):
1. Preconditions: HEAD = H0, porcelain empty, ls-remote = H0. SIZES check by w-01-sizes.mjs, rc=0 (w-01-sizes.txt), all five true. References read whole. w-02-plan.md written (its first T7-mutation sentence was corrected by its last paragraph: the T7 mutation is in App.tsx's onTileRequestIssued callback, endMarkIssued(notAppliedMarkRef.current?.filter ?? filter, ...)).
2. T: T8 beside T5 (name a_tile_stream_that_completes_with_no_batch_under_a_recovered_filter_ends_the_not_applied_line; T5's arrangement, the tile stream ends by onTerminal({kind:"Completed",detail:""}), asserts empty .filter-not-applied and ["Applied: zone = 'a'"]). T7 typed: mocks.deps typed Parameters<typeof import(...).startCandidateArmSession>[0][], Seam type removed, calls through `!`. tsc at T: rc=0 (w-03-tsc-T.log), so the typing stayed. Vitest at T, src/App.recover.test.tsx: "Test Files 1 passed (1) / Tests 14 passed (14)", rc=0 (w-04-vitest-T.log). T8 green.
3. H: w-05-words.mjs: reviewer D1 fences equal amendment-87 item 3's fences (true); Old count 1, New count 0; App.tsx size 184182 -> 184295 bytes; after: Old 0, New 1; rc=0 (w-05-words.txt). The diff of H is 1 insertion, 1 deletion in App.tsx.
4. At H: vitest (App.recover, App.reopenNotApplied, residency, streaming, filter): "Test Files 19 passed (19) / Tests 364 passed (364)", rc=0 (w-06-vitest-H.log). tsc --noEmit rc=0 (w-07-tsc-H.log).
5. Mutations, each undone by Edit, git diff --stat empty after each:
   - T8's, the `deps.onTileRequestIssued?.(currentFilter);` line removed from the manager's onTerminal in candidateArmSession.ts: "Tests 1 failed | 13 passed (14)", rc=1; first failure verbatim: AssertionError: the tile stream's terminal, with no batch, ends the not-applied line: expected [ Array(1) ] to deeply equal [] (w-08-mut-T8.log). That is the expected failure (the line still standing).
   - T7's (App.tsx, the mark's own filter in place of the carried one): "Tests 1 failed | 13 passed (14)", rc=1; first failure verbatim: AssertionError: a tile request carrying another filter object, equal in value, ends nothing: expected [] to deeply equal [ Array(1) ] (w-09-mut-T7.log). Expected (other-filter case, line gone).
6. Counts (numstat f2156722...H, w-10-numstat.txt, w-11-counts.txt): shell product 474 (range 474 to 476), shell tests 841 (declared 851 to 884; it is BELOW the bottom of the range, not above the top, because the typing removed lines: T diff is +17 -5, so +12 net; the estimate's T8 +20 to +45 was exceeded in the other direction). `git diff --name-only 771bc279 HEAD` lists only frontends/shell/src/App.recover.test.tsx and frontends/shell/src/App.tsx.
7. Verify scripts at H (read from each file's rc line; the scripts take their root from their own location, run with the tool's starting folder, not cd): verify-cites rc=0 "PASS ... 5109 file(s)" (w-12); verify-quotes rc=0 "PASS — 276 checked, 244 verified, 30 baselined" (w-13; it was moved to the background and read after its notice); verify-test-claims rc=0 "PASS — 1247 claimed test(s)" (w-14). Advisory notes only, no failure.
8. Publish: push 771bc279..b6681e74. ls-remote prints b6681e744ce399ac940a127c3373c61be1d95024; porcelain empty.

T's diff against H0 (T plus nothing else; H changed only the App.tsx comment line) is verbatim in D:/wt-data/recov-t8-1212/w/w-15-T.diff: one file, +17 -5 (deps typing; T8 added, 13 lines with its comment; Seam type line removed; `as Seam` becomes `!`; two `?.(` calls become `!(`).

Files read: the five ref files (SIZES, amendment-87, amendment-86, reviewer sections, architect sections), App.recover.test.tsx, App.tsx and candidateArmSession.ts ranges, and the logs above. Paths needed and not given: none. Departures: the T7-mutation paragraph in w-02 is corrected as noted; the Edit tool twice answered "not read yet" and I read and re-edited (not a refusal); verify-quotes moved to the background and was read after its notice.

REPORT PATH: state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-87-round-worker-report.md

No call was refused.
