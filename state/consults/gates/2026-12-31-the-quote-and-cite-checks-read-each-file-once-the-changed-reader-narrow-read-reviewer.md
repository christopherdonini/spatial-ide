VERDICT: PASS WITH NOTES — the changed reader of the faster checks at 2e7688885, reviewer: change as ordered yes; test red without the guard yes; output equal on clean yes, breaks yes, own tree yes; dependency added no; blocking findings 0, of them wording alone 0; posture changes nothing (three times)
Reviewed: cut/the-quote-and-cite-checks-read-faster @ 2e7688885f839c9bc27c9cea65e1206c400a08b1

This report replaces my first text, which had no verdict because a hook refused one call. The tree is clean at the head.

**1. The change is the ordered one: yes.** The first call in `readBlobs` stands in a try, and its failure gives back the empty map. One comment line says so, and one test goes with it, with two imports for that test. Nothing else of the patch is changed. The commit has one sign-off line and one trailer that names a model, and its text is true.

**2. The way back holds, by the code.**
- **First call fails:** only `readAhead` in `verify-quotes.mjs` calls `readBlobs`. With an empty map nothing is kept in advance, so `gitShowFile` asks `git show` for each file. Messages and exit code come from main's code. Tree C below shows it.
- **Cost:** one such reference anywhere makes the whole quote check read file by file again, about as slow as before the patch.
- **The cite check and `movedMap.mjs`:** they do not use the reader, so the change does not reach them.
- **Second call fails:** the check still ends with an error and no list, and exits 1. Main names the one reference instead. It takes a failure of Git or damage to its store, not a tree. ADV-2026-12-31-78 item 5 already names it, and the order left this call as it was.

**3. The test holds what was ordered.** It has a wrong hash at HEAD beside a reference at a reflog number that does not exist, and asserts two findings, each by its own reason.
- **At the head:** 2 of 2 pass, my run.
- **Guard taken out:** 1 passes and 1 fails, my run. The new test alone is red, with Git's failed first call as the error.
- **Guard put back:** the file is restored from the commit and the status is clean. The green run is the one above, on the same bytes; I did not run it again afterwards.

**4. The comparison shows what it claims.** `again.sh` first checks that the five scripts in the head tree equal those of 2e7688885, and that the base tree is clean.

| Tree | Cite check | Quote check | Rests on |
|---|---|---|---|
| clean | equal, exit 0 / 0 | equal, exit 0 / 0 | my own hashes of output, error output and exit code |
| nine breaks | equal, exit 1 / 1 | equal, exit 1 / 1 | the same |
| my small tree | not run there | equal, exit 1 / 1, all four cases | `logs/e2e-again.txt`, the custodian's run of my script |

The four cases of the small tree, output and error output each:
- **A, one wrong hash:** equal.
- **B, a wrong hash and a bare reference after a relative path that is gone:** equal.
- **C, a wrong hash and a reflog number that does not exist:** equal, 549 characters on both sides. At 2ef9c7894 this was the case that differed.
- **D, 83 failing references over many kinds of file:** equal.

The folders of that run hold the changed reader on the patch's side and none on main's. The outputs on the clean and the broken tree also equal those from before the change. Main's scripts are still those of the base tree; only the quote check's baseline file differs on main. Breaks 1 to 6, break 8 and the ninth show in main's output. The form's own break 7 shows in neither check.

**5. Break 7: the closing record's sentence is right.** The changed cite stands in the form of the dependency audit of 2026-09-19. It names line 999999 of the ledger, which has 557 lines, and a commit that does not exist. Main reports it as an advisory line. The form's own break 7 also stayed in the tree, unseen, which is why there are nine breaks.

**6. The pull request's text** is true at this head, with F1 below as the one wording note. "Every message" keeps the exception of check 2, a failure inside Git. Ordinary use does not reach it, so it does not block.

**7. Is a dependency added: no.** I looked at every import of the five files and at the list of changed files. The imports are Node's own modules and files of `scripts/plan`. The change adds Node's `crypto` and `verify-quotes.mjs` to the test file. No package file, Cargo file or lock file is in the branch.

**8. Size: 178 lines** added plus removed, from the merge base, without the form: `gitBlobs.mjs` 60, its test 50, `movedMap.mjs` 13 and 3, `verify-cites.mjs` 15 and 2, `verify-quotes.mjs` 31 and 4. This is over the form's 160 and under 260. The form also says one new test and there are now two, so the closing amendment should record that as well.

**9. Posture.**
- docs/09: changes nothing.
- How the data plane admits a consumer: changes nothing.
- What the page may call: changes nothing.

**CI at this head.** `change/ci.txt` has eight rows, all completed with success, among them the governance job twice. They are GitHub's claims as the custodian copied them; I did not ask GitHub myself.

**FINDINGS**

**F1. change/body.md: main's scripts did not run at 2e7688885.** Does not block. Both comparison trees stand at the form's commit, and only the head tree holds the scripts of 2e7688885.
OLD:
```
Each check ran at 2e7688885 with the scripts as they are on main and with the patch, on trees that are otherwise the same.
```
NEW:
```
Each check ran with the scripts as they are on main and with those of 2e7688885, on trees that are otherwise the same.
```

**What was not checked**
- **Two cases of a second small tree: many revisions at once, and a damaged stored file.** They stood in the refused call and did not run. The advisor's answer drops that tree whole, so I did not write it again.
- Either check over the whole tree by my own run.

REPORT PATH: state/consults/gates/2026-12-31-the-quote-and-cite-checks-read-each-file-once-the-changed-reader-narrow-read-reviewer.md

One call was refused, in my first attempt, by the hook spatial-guardian; none in this one. It was one Bash call that was to run the test without the guard, restore the file, write and run the second small tree, and read the head of `logs/e2e-again.txt`. As I know it, it held no command that publishes. The refusal, whole: "spatial-guardian G1: refused, because this git push force-pushes or deletes a remote ref."

---

*Filed by the custodian as the reviewer gave it, unchanged.*
