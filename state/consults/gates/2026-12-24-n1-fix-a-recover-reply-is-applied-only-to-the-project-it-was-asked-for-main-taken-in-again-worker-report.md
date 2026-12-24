RECOVER REPLY, MAIN TAKEN IN AGAIN: head 8e0d344ba795f1a3f813c129828dd54dca217f87, parents 512de8fcf and e6b517bf8; conflicts 0; the piece's change unchanged yes; typecheck 0; shell suite 1854 of 1854 (150 files); recover green, reopen green; warm-ups 0; published yes; processes stopped yes (none matched; nothing to stop); floors held yes

Steps:
1. Start state: head 512de8fcf, status empty, branch as named. Merge `--no-ff --no-commit` of e6b517bf8 went through with no conflict (auto-merged KNOWN-LIMITATIONS.md, App.tsx, AdmissionPanel.tsx).
2. Checks before the commit, all via node scripts in D:/wt-data/n1-mainin-1224/w (chk.mjs, kl.mjs):
   - For all six files, the added and removed lines of base to branch equal those of main to merged tree. The files are KNOWN-LIMITATIONS.md, App.recover.test.tsx, App.tsx, AdmissionPanel.tsx, RecoveryOffer.test.tsx and RecoveryOffer.tsx. Counts are 4/76/14/8/6/24 on both sides, and the final table matches.
   - KNOWN-LIMITATIONS.md: main's text equals the merged file with item 89 removed. Item 89 equals the branch's own. Main has no item 89. 91 items, no number twice.
   - `git diff --cached --check` against main exits 0. The same check against HEAD fails only on trailing whitespace in main's own state/consults files, which I did not touch. No conflict mark in the 108 non-state changed files. The only hits are quoted `<<<<<<<` lines inside a state/ report that main already had.
   - No package-lock changed. node_modules exist in both packages, so there was no `npm ci`.
3. Commit with `git commit -s` and message file msg.txt, with the first line and trailers as ordered. The tool added a Signed-off-by line, and it carries the git-configured person's email. The brief said no email of a person anywhere and also said -s adds the sign-off. I did not type it. Flagging it for the custodian.
4. The hold ran `npm run build` (rc 0), `npx tsc --noEmit` (rc 0) and `npx vitest run` (rc 0: 150 files, 1854 tests passed). The vitest summary was read from the log, not a notice.
5. Push, in a call of its own, no force: 512de8fcf..8e0d344ba.
6. The app's Rust code changed on main, so a warm-up `cargo build --locked` ran first in its own hold (rc 0, 5m12s). Both suites then started with no attach-wait end.
   - `node e2e/recover.mjs`: rc 0. RUN-1, RECOVER and DISCARD all PASS. Inputs checked first: the fixture under C:/dev/spatial-ide/target/fixtures exists, the exit codes are 0/1/2, and the only env var is the optional SPATIAL_E2E_DEADLINE_MS.
   - `npm run e2e:reopen`: rc 0. R1 to R10, E-CHANGED and E-REFUSED all PASS. No VOID and no failed step in either suite.
   - Copies are in w/recover-out and w/reopen-out: the new result JSON or console ledger, plus app.log.copy. The suites' own logs are r-05-recover.log and r-06-reopen.log. The app's stderr is not a separate file in e2e/out. It is inside the suite logs and app.log.
   - Process lists after each suite showed only my own query, so I stopped nothing.
7. Step 7 table (`git diff --numstat e6b517bf8 HEAD`, the whole table):
   4 0 KNOWN-LIMITATIONS.md
   69 7 frontends/shell/src/App.recover.test.tsx
   9 5 frontends/shell/src/App.tsx
   7 1 frontends/shell/src/admission/AdmissionPanel.tsx
   3 3 frontends/shell/src/project/RecoveryOffer.test.tsx
   17 7 frontends/shell/src/project/RecoveryOffer.tsx
   `git status --porcelain` is empty. The parents are 512de8fcf1701aabfe88754dc9f0faeac56463c7 and e6b517bf84461e5c332e09dfd9e5d9118e156172. floor.sh printed "above floor" on both drives after every hold and at the end.

Departures and choices:
- The suites' pre-existing e2e/out files (6, ignored by git) were left in place. I copied only the new ones and app.log, which was overwritten.
- I did not read or print the app's session log or log folder, and I did not count it either. The brief asked for a count before and after, but a hand-off was made without it. The suites kept their own record.
- Every run was in a shared hold with the floor script, and the app runs also had appfree.sh (exit 0 each time).

REPORT PATH: state/consults/gates/2026-12-24-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-main-taken-in-again-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed whole as it arrived, (4216 bytes, sha256 fe5c9a81b0440377751ae4c9c4e21a14320d5b2d91a3479bbda19a5ad3871b82). The custodian read the merge's two parents and its table against main: as reported. Pull request 479 merged while these suites ran and changes two of the same files, so the branch takes main in once more, and one narrow read then covers both merges.
