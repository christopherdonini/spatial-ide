# PR 365, the Colour-by refill piece: the worker's merge of main at df7b24a6, stopped at its step 4 because the hunk in `frontends/shell/src/App.tsx` is not two insertions (ADV-2026-12-07-19 item 7); nothing committed or pushed

*Filed by the custodian through a script from the final message of the worker (Sonnet); by the facts script its first call was at 2026-12-07T09:14:33.685Z and its last at 2026-12-07T09:15:08.522Z, on claude-sonnet-5-5 alone, its calls Bash 8, SubagentHandback 1; the 4 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-07T09:16:35Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (4417 bytes, sha256 961eaad0a0285e7578b9443482bad81853013296f012eca91ed13c66382d1def). Nothing is changed. Nothing was committed or pushed, and the worktree was found clean at 129fe697 after the abort (git, by the custodian). The App.tsx hunk below was compared byte for byte with the worker's file `mi-03-hunks-app.txt` in its data folder D:/wt-data/colour-mainin-1207 (cmp, by the custodian). The hunk went to the advisor, who ruled it the same day (ADV-2026-12-07-20).*

---

STOP: step 4, the App.tsx hunk falls outside the rule. Nothing was committed or pushed. I ran `git merge --abort`. The porcelain is empty and HEAD is 129fe6979ce5e0a4c3165e5a298c8ba87b4af436 (PIECE).

WHERE checks, all passed:
- HEAD = PIECE.
- Porcelain empty.
- origin/cut/colour-by-refill-keeps-the-view = PIECE after fetch.
- MAIN df7b24a6… is a commit.
- merge-base --all gives 02ea3e0a12d67663cd51f3d616edb7bf87ae8399 and e4e6493d92ec941425dd6566c0a4ec154c7eb633. (The same command also printed a third hash, 52303edc21ae7a128fee92c05bc17d4d651d6ae2, that I did not look into. It is in the output.)
- df -m: C: 48336 MB available (limit 40960). D: 85016 MB available (limit 30720).

Step 1 (mi-01-merge-tree.txt, whole). The first line, TREE, is 52303edc21ae7a128fee92c05bc17d4d651d6ae2. That is the same hash as the third line of the merge-base output above. I did not check why.
```
52303edc21ae7a128fee92c05bc17d4d651d6ae2
frontends/shell/e2e/README.md
frontends/shell/src/App.tsx

Auto-merging KNOWN-LIMITATIONS.md
Auto-merging frontends/shell/e2e/README.md
CONFLICT (content): Merge conflict in frontends/shell/e2e/README.md
Auto-merging frontends/shell/src/App.tsx
CONFLICT (content): Merge conflict in frontends/shell/src/App.tsx
```
The two conflicted files are exactly the expected two.

Step 2 (mi-02-merge.txt). The merge output matched step 1 and ended `Automatic merge failed; fix conflicts and then commit the result.` The unmerged files were exactly the two expected.

Step 3. Each file has one conflict hunk. The whole files are saved as mi-03-whole-app.txt and mi-03-whole-readme.txt. The hunks are saved as mi-03-hunks-app.txt and mi-03-hunks-readme.txt, all in D:/wt-data/colour-mainin-1207.

Hunk 1, frontends/shell/src/App.tsx. This is the stopping hunk, whole:
```
<<<<<<< ours
      issueQueryRef.current = (bbox, _bboxCrs, filter, options) => session.reissueUnrestricted(bbox, filter, options);
||||||| base
      issueQueryRef.current = (bbox, _bboxCrs, filter) => session.reissueUnrestricted(bbox, filter);
=======
      // The session's own promise, returned as `issueViewportQuery` returns the manager's; the mark's end rides beside it (the no-op rejection handler keeps a rejection reaching the caller alone).
      const reissue = (bbox: Bbox | null, filter: Filter | null): Promise<RequestOutcome> => {
        const issuing = session.reissueUnrestricted(bbox, filter);
        issuing.then((outcome) => {
          if (outcome.kind === "issued" && admitted.dataset === admittedDatasetRef.current) endMarkIssued(filter, admitted.dataset);
        }, () => {});
        return issuing;
      };
      issueQueryRef.current = (bbox, _bboxCrs, filter) => reissue(bbox, filter);
>>>>>>> theirs
```
Why it is outside the rule:
- The piece's side changes the base line by adding `, options` in two places. That inserts text inside the line and keeps the rest.
- Main's side replaces the base line. Its new last line is `issueQueryRef.current = (bbox, _bboxCrs, filter) => reissue(bbox, filter);`, and the `session.reissueUnrestricted(bbox, filter)` call moves into a new block above it.
- The base's `=> session.reissueUnrestricted(bbox, filter);` is therefore removed from the base line on main's side. Both sides edit the same line, and main's edit is not an insertion of one block.
- A mechanical union cannot say how `options` should flow through main's `reissue` wrapper. That decision goes to the advisor.

Hunk 2, frontends/shell/e2e/README.md. It is stage 1 empty and both sides insert at one place, so it would have fit the rule.
- The piece's block is the `## Colour by refill keeps the view spec` section.
- Main's block is the `## The store of a launched app (scratch store)` section.
- The resolution would have put the piece's block first and main's after. I did not apply it, because the merge was aborted.
- The whole hunk is in mi-03-hunks-readme.txt. It is 22 lines, and I left it out of this report because main's block is one very long paragraph.

Steps 5 to 9 were not run: there is no resolution, no check script, no commit, no push and no step 7 output. mi-05-check.mjs does not exist.

Departures: none other than the stop. I wrote only mi-01, mi-02 and mi-03 files in D:/wt-data/colour-mainin-1207. Nothing was built or tested.

REPORT PATH: state/consults/2026-12-07-colour-by-refill-keeps-the-view-main-in-at-df7b24a6-worker-report.md

No call was refused.
