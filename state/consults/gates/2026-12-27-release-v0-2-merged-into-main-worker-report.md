MERGE BUILT: release/v0.2 into main at 574272380, parents b9618b1b7 and 6e98e0326: files 8 of 8, lines 1017 plus 241 of 1,300, outside the eight nothing; version places 6, dependency entries changed 0; checks at main 4 of 5 exit 0, at the head 4 of 5 exit 0.

The one non-zero check is the walkthrough's quote check, exit 1 at MAIN and at the head, on the same 20 quoted texts.

**The script's output, whole** (exit 0)
```
QUICKSTART pointers 11
16 places in the walkthrough
Part N — Brief A: admission, prov // Result log: the branch's section whole
Part G run (separate pass — publish): the branch's log, then main's blank re-run
Part L — the zoom-out-only re-run on the 48-(a) build, 2026-09-07 (PR #28 merged; main @ 8d69887; the human's words verbatim): the branch's section whole
Part P — crs-unit-fact-and-bounds // Result log: the branch's section whole
Part R — closing the window durin // Result log: the branch's section whole
Part P — points: the P-1 fixture, // Result log: the branch's section whole
Part T — lines: the L-1 and ML-1  // Result log: the branch's log, then main's dated note
Part V — the map after a resize:  // Result log: the branch's section whole
Part W — selection and scope: the // Result log: the branch's section whole
Part Y — Export's Current view af // Result log: the branch's section whole
Part Z — the status bar keeps one // Result log: the branch's section whole
Part AA — a crash leaves the sessi // Result log: the branch's section whole
Part AB — the command bar and the  // Result log: the branch's section whole
Part AC — the attributes of the in // Result log: the branch's section whole
Part AD — save a project into a fo // Result log: the branch's section whole
row L5: the branch's words
written: 8
frontends/shell/package.json
frontends/shell/src-tauri/tauri.conf.json
frontends/shell/src-tauri/Cargo.toml
frontends/shell/src-tauri/Cargo.lock
frontends/shell/package-lock.json
QUICKSTART.md
docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md
frontends/shell/MANUAL-WALKTHROUGH.md
```
The 16 places are the form's fifteen result logs and row L5.

**Numstat** (the same before the commit and from HEAD^1 to HEAD)
```
141 111 QUICKSTART.md
6   0   docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md
864 124 frontends/shell/MANUAL-WALKTHROUGH.md
2   2   frontends/shell/package-lock.json
1   1   frontends/shell/package.json
1   1   frontends/shell/src-tauri/Cargo.lock
1   1   frontends/shell/src-tauri/Cargo.toml
1   1   frontends/shell/src-tauri/tauri.conf.json
```
Added plus removed is 1,258.

**Version lines** (the only changed lines in the five files, each from 0.1.0 to 0.2.0)
- `Cargo.toml`, line 13, under `name = "spatial-ide-shell"`: `version = "0.2.0"`
- `Cargo.lock`, line 4217, under `name = "spatial-ide-shell"`: `version = "0.2.0"`
- `package.json`, line 4: `"version": "0.2.0",`
- `package-lock.json`, lines 3 and 9: `"version": "0.2.0",`
- `tauri.conf.json`, line 4: `"version": "0.2.0",`

**The ten exit codes**

| Check | At MAIN | At the head |
|---|---|---|
| verify-test-claims | 0 | 0 |
| verify-quotes, QUICKSTART | 0 | 0 |
| verify-quotes, ADR-028 | 0 | 0 |
| verify-quotes, walkthrough | 1 (20 not found) | 1 (20 not found; none new by quoted words) |
| verify-cites | 0 | 0 |

The head checks ran on the merged tree before the commit; the commit holds those eight files as checked. At MAIN, verify-cites ran twice: the first run went to the background, and its notice gave the exit code of the `echo` after it, so I ran it again with the code written into my log (PASS, 0).

**Steps 1 to 8**
- Start: HEAD was MAIN, porcelain empty, the script 5706 bytes with the stated sha256.
- Merge held open: `MERGE_HEAD` was BRANCH and the cached stat was empty.
- Commit: `5742723809a09763f5572c82398b99e7ff45a5f0`, parents `b9618b1b7b880f48bff10d1e14f6090eb40550a1` and `6e98e0326e2c995f2cd5625776c9ea294eb216de`. `git diff --name-only HEAD^1 HEAD` lists the eight paths.
- Second way: the diff outside `QUICKSTART.md`, ADR-028 and `frontends/shell` is empty (0 bytes).
- State left: branch `cut/v0-2-merged-into-main` in D:/wt/merge-v02-1227, porcelain empty. The floor held first and last. About 16 minutes; logs under 1 MB, in D:/wt-data/merge-v02-1227/w.

**Not done:** I did not publish the branch, build, run any test of the app, start the app or install anything. I edited no file by hand.

**Noticed:** the message file was used as it is. It carries a Co-Authored-By line and no Claude-Session line.

**Model:** Sonnet 5.6 (claude-sonnet-5-6); no override known to me; no context handoff received or produced.

REPORT PATH: state/consults/gates/2026-12-27-release-v0-2-merged-into-main-worker-report.md

No call was refused.

---

**Filed by the custodian as the worker gave it, unchanged.**
