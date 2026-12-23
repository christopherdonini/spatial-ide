FIT AFTER A MOVE MAIN-IN: STOPPED at step 4: the hold for the shell suite and typecheck was not granted (hold exit 97, WAIT_TIMEOUT); nothing was run and nothing is published.

State left behind: the merge (steps 2 and 3) is committed in D:/wt/fit-build-1223 but NOT pushed. Local HEAD is 1ebb48a2ac20dbeb04558a3175f4d9d55f356ab2, the porcelain is empty, and the remote branch cut/the-fit-after-a-move-is-planned still shows 6fbc27846b3e0f659cff859a8c82aad59ba9410c. Runs (whole shell suite, typecheck, verify-cites, verify-test-claims) and the push are all still to do.

STEP 1 (before)
- HEAD 6fbc27846b3e0f659cff859a8c82aad59ba9410c, `git status --porcelain` empty.
- `bash D:/wt-data/tools/floor.sh` printed "/c above floor" and "/d above floor".

STEP 2 (the merge)
- `git -C D:/wt/fit-build-1223 fetch -q origin` rc 0; `git cat-file -t 93120d8cd6ea1a4f774b1e39be70844eace870af` printed "commit"; merge base with HEAD 00fc7dc1f3c4f66dc7e2f23f853024141d4729bc.
- `git merge --no-ff --no-commit 93120d8cd6ea1a4f774b1e39be70844eace870af` printed "Auto-merging KNOWN-LIMITATIONS.md" and "Automatic merge went well; stopped before committing as requested"; rc 0; `git ls-files -u` empty, so no conflict.
- `git commit -s -q -F D:/wt-data/fit-build-1223/w/w-40-msg-merge.txt` rc 0. The subject is `merge: main at 93120d8cd into the fit after a move`. Parents: 6fbc27846b3e0f659cff859a8c82aad59ba9410c and 93120d8cd6ea1a4f774b1e39be70844eace870af. The body ends with the Co-Authored-By line and the Claude-Session line of the first brief; `-s` added the Signed-off-by line (I typed none). The commit is 1ebb48a2ac20dbeb04558a3175f4d9d55f356ab2. No rebase, no fast-forward, no stash.

STEP 3 (what must be true after it)
- `git diff --numstat 93120d8cd6ea1a4f774b1e39be70844eace870af...HEAD` printed exactly six files, with the numbers of my third report:
  - 1 1 KNOWN-LIMITATIONS.md
  - 4 0 docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md
  - 7 3 frontends/shell/src/canvas/WorkingCanvas.tsx
  - 25 0 frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx
  - 468 0 frontends/shell/src/residency/candidateArmSession.fitAfterMove.test.tsx
  - 16 1 frontends/shell/src/residency/candidateArmSession.ts
  - `git diff --name-only 93120d8cd6ea1a4f774b1e39be70844eace870af HEAD` (two-dot) names the same six files.
- `git diff 6fbc27846b3e0f659cff859a8c82aad59ba9410c HEAD -- frontends/shell` is empty (0 bytes). So the merge changed no file of the shell.
- Note at the end of the ADR (`w-41-note-check.py`, read-only, run with `python -I`, rc 0): the file ends with a blank line, the heading, a blank line, the note and one line feed (True). The heading in the file is 156 bytes, sha256 d4b47cc1a7f11a1f237ae6df8e8a73190de8846de1ad570425a6917a6bd1a841, equal to the ruling's line 14 (True). The note in the file is 1793 bytes, sha256 92c79e7b3bfddcc8aa2e5fd5ca8d1c6019fe982c17491126cde5f9f38e631a4a, equal to the ruling's line 20 (True). The tail is 1953 bytes, as before.
- KNOWN-LIMITATIONS.md differs from the old branch head by 6 inserted lines (`git diff --numstat 6fbc27846b3e0f659cff859a8c82aad59ba9410c HEAD`), which is main's item 108; my own one-clause change is unchanged.

STEP 4 (stopped)
- I wrote `D:/wt-data/fit-build-1223/w/w-42-main-in-run.sh`. In one shell it takes the shared hold (`machine.ps1 hold shared -Project SpatialIDE -What "fit-build-1223 main-in: whole shell suite and typecheck" -Minutes 45 -MaxWaitMinutes 25`), then runs `floor.sh`, the whole `npx vitest run`, `npx tsc --noEmit` (each with the PREFIX), then `floor.sh` again, then the release. I ran it in the background; it was started at about 2026-12-23T13:12Z.
- The hold log `D:/wt-data/fit-build-1223/w/m-17-hold.txt` holds 26 lines: 24 MACHINE_WAITING lines, then the last two lines. Every MACHINE_WAITING line names the turn of SpatialIDE as held by pid 64668 since 2026-12-23T13:05:21.046Z, with an earlier request waiting (pid 8500). The last two lines, whole: `MACHINE_ERROR WAIT_TIMEOUT turn of SpatialIDE held by pid 64668 since 2026-12-23T13:05:21.046Z; earlier request of SpatialIDE waiting, pid 8500` and `hold rc=97`. The script then exited 97 without running anything.
- By the brief's rule (hold exit 96 to 99: report and stop) I stopped. I did not retry, did not lengthen the wait, did not use run/book/cancel, exclusive hold or -TargetPid, and stopped no process that is not mine. No `w-43*` log exists, because no suite or typecheck was started. `floor.sh` never ran inside a hold: the hold was never granted, so no release was needed and none of my processes runs.
- After the stop: floors "/c above floor" and "/d above floor"; local HEAD 1ebb48a2ac20dbeb04558a3175f4d9d55f356ab2; porcelain empty; `git ls-remote origin refs/heads/cut/the-fit-after-a-move-is-planned` prints 6fbc27846b3e0f659cff859a8c82aad59ba9410c.

STEP 5: not reached. No push; no pull request.

Hold lines: one take, m-17-hold.txt, never granted (see above). No exit 95.

Departures: (1) I used the shared hold the way the earlier steps did (one script file holding hold, work, floor lines and release). (2) The WAIT_TIMEOUT came at the 25 minutes of -MaxWaitMinutes I chose (the limit allowed up to 90 minutes in all, waits included); a new take with the same script is possible if the custodian wants one. The script is written for a later take, but its log names (`m-17-hold.txt`, `w-43a`, `w-43b`) must change, because I never overwrite a file; a new script copy is needed.

Pre-gate self-check classes and model: as in my third report (Sonnet 5.5; no override; no compaction summary produced in this step).

REPORT PATH: state/consults/gates/2026-12-23-the-fit-after-a-move-is-planned-main-in-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: the first take of the merge of main into the branch, whole, as it arrived (5733 bytes, sha256 3ea552dbcad5931d4c9ab05811a6df00a42fd7e4976ebcd790eb92edf6363c62). The merge is made and changed no file of the shell; the suite did not start, because the turn on the machine did not come within the wait the worker had set. The fault was the custodian's: the order's time limit counted the waits. The worker makes one more take of the runs with a longer wait (ADV-2026-12-18-19 item 4); its report follows in a file of its own.
