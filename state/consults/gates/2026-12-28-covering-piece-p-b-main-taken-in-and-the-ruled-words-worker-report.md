STOPPED at step 2: a hook refused the commit of main taken in. Head 82ac49b3fd410454d32e8b2d3887a4fb6fc03bcf (unchanged); commits 0; main's files equal yes (staged, not committed); branch's files kept yes (staged); comment-only, cites, quotes, test claims, typecheck and tests not run; words commits 0 lines; published no.

Done before the stop:
- Step 1: floor.sh exit 0. HEAD, branch and empty status were as briefed. The three texts matched their sizes and sha256.
- Step 2: `git merge --no-ff --no-commit a2ed41b511f1d28c751b6917f4e3e8eda6ce345a` ran clean, merge base b88cc0939e7b4c249d25e55308f7b49c285687fb. The branch changed 111 files before and the same list after, 0 differing from 82ac49b3f. Main changed 1287 files, 0 differing from main. No path changed on both sides, and nothing was unstaged.
- The commit: `git commit -q -s -F D:/wt-data/pb-words-1228/t/msg-1.txt` returned exit 1. I did not try again, did not look into the hook and did not spell anything another way.

State left: D:/wt/pa-build-1222 on cut/covering-unplaced-rows, HEAD 82ac49b3f, with main's merge started and staged. I did not abort or reset it. Nothing of apply-words.mjs ran, neither ADR file was touched, no machine hold was taken, nothing was pushed, and nothing of mine is running.

Numstat: none (no commit). Step 3c: not reached. Step 6: not reached.

Departures: my first comparison script (D:/wt-data/pb-words-1228/t/mainin.sh) printed to the call instead of a log, and it passed 180 s and moved to the background. I did not read its output file. I rewrote it as mainin2.sh in the same folder; the figures above come from its log, r-00-mainin.log.

Observed model: Sonnet 5.6 (claude-sonnet-5-6); no override that I know of; no context handoff.

REPORT PATH: state/consults/gates/2026-12-28-covering-piece-p-b-main-taken-in-and-the-ruled-words-worker-report.md

Refusals: one, from git commit's hook in the worktree, whole output of the call: "aborted" / "error: commit refused -- the profile-path scan aborted."

---

*Filed by the custodian on 2026-12-28, ledger 1228l, whole, as the worker gave it (sha256 of the text above (2010 bytes, sha256 a82f1b5b71bd838c05e0d3d9ecd3bdf3452fa6f35d6169f92564817973fd828d)). It is the report of a stop; the same worker went on after ADV-2026-12-28-15, and its next report stands alone.*
