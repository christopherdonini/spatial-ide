VERDICT: PASS WITH NOTES — the quote and cite checks read each file once at 2ef9c7894, reviewer: blocking findings 0
Reviewed: cut/the-quote-and-cite-checks-read-faster @ 2ef9c7894884dfa72a5f82de9697fe7ec41a9f2a
REPORT PATH: state/consults/gates/2026-12-31-the-quote-and-cite-checks-read-each-file-once-build-gate-reviewer.md

**For the advisor before the merge: I made a tree on which the two forms of the quote check print different things.**
- **When it happens.** A hash reference is written with a revision on which Git itself stops, for example a reflog number that does not exist, `@{upstream}` on a branch without one, or a revision with a colon and `../` behind it.
- **What differs.** Main's form lists that reference by name, and every other finding too. The patched form ends with a Node stack trace. It names no file and no reference, and the run's other findings are lost.
- **What stays.** Both forms exit 1, so nothing false passes.
- **Why I do not count it as blocking.** None of the 10,626 hash references I counted in the form, ADR, ledger and agent files has such a revision: 8,546 are whole hashes, 2,078 are short hashes, 2 are HEAD. The standing rule asks for a commit on main.
- **Why the advisor has to see it.** The ruling says the patch stays out if the output differs on any tree. Read to the letter, this is such a tree. If the letter governs, the repair is one line: when the first call in `readBlobs` fails, return an empty map, and every file is then asked for as before. That changes the human's patch, so it is not mine to decide.

## Correctness
No blocking finding.

## Evidence
No blocking finding.

## Documentation, to be fixed before the merge
**D1. Two sentences of the pull request's body say more than the code does.** Neither is the human's wording. The custodian can apply these words with no re-gate.

- For "With this change each asks once in a run and keeps the answer.":
  > With this change a file at a revision is read once in a run and its text is kept. The quote check asks again, one by one, for a name that is not a plain file.
  - *Read once and kept:* `gitShowFile` keeps by revision and path. `checkPinned` keeps when the pin is a hash in lower case. A pin written with capital letters is still asked for each time, as before.
  - *Asked again:* `readBlobs` leaves such a name out, and `git show` then answers it.
- For "What they look at, every rule, every message, every exit code and the baseline stay as they are.":
  > What they look at, every rule, every exit code and the baseline stay as they are, and so does every message, with one exception: if a hash reference names a revision on which Git itself stops (a reflog number that does not exist, for example), the quote check now ends with an error that does not name the reference. It still fails.
  - *The exception and the exit code:* shown by trial C below.
  - *The rest:* shown by the equal outputs, and by trials A, B and D.

**D2. The replacement for break 7 stands only in the body.** The form wants it named in the closing record. It is still owed there.

## The eleven answers

**1. The patch is the human's, unchanged: yes.** The diff from the form's commit to the head equals the patch file byte for byte (`cmp`; 10743 bytes; the patch's checksum is the one you gave). Besides the five files, only the form is in the branch.

**2. A new dependency: no.** The five files import Node's own modules (`child_process`, `fs`, `path`, `os`, `crypto`, `url`, `test`, `assert`) and files of `scripts/plan`. No package file, Cargo file or lock file is changed.

**3. Can the faster form see less, or say something else?** It does not see less. It says something else in the one case above.

What each place did and does now:

| Place | Main's form | Patched form |
|---|---|---|
| `gitShowFile`, quote check | one `git show` for each reference | a first pass collects the names, `git cat-file` reads the plain files together, `git show` answers the rest; all kept |
| `checkPinned`, cite check | up to three calls for each pin | the same calls, kept when the pin is a hash in lower case |
| `isAncestor`, both checks | one call each time | kept when both names are hashes |
| blame, `git diff`, the legacy list's history | as they were | not touched |

I asked for 437 names (19 revisions, 23 paths) in a small repository, both ways:
- **373 gave the same answer.** Asked together, each twice, none differed.
- **64 stopped the batch.** For every one of them main's form had no answer either.

I also ran both whole quote checks from the command line on four small trees:

| Tree | Exit, main / patch | Output |
|---|---|---|
| A: one wrong hash | 1 / 1 | equal |
| B: a wrong hash, and a bare reference after a relative path that is gone | 1 / 1 | equal |
| C: a wrong hash, and a reflog revision that does not exist | 1 / 1 | **differs** |
| D: 83 failing references over many kinds of file | 1 / 1 | equal |

Case by case:
- **A revision that does not exist, a path not held, a folder, a submodule entry:** left to `git show`, same answer.
- **A symbolic link:** both forms give the link's text. This repository has none.
- **An empty file, CR LF, no last newline, a byte order mark, a file that is not text:** same text.
- **A name with a space:** left to `git show`. **A quote or a letter outside ASCII:** same text from the batch.
- **An abbreviated revision, a branch and its hash:** same text. Each name keeps its own answer, though the stored file is read once.
- **Paths with `../`:** `readBlobs` alone stops on them. The grammar of the references never lets one begin a path, so only a revision with a colon can bring one in.
- **A file that changes in the working tree:** still read from disk each time, in both passes.
- **A damaged stored file:** equal output.

Cases this repository does not reach, or that need a failure inside one run:
- **Size limits.** Above 256 MiB main's form has no answer and the patch reads the file. The largest file in the store is about 3 MB. With the chunk size set to one byte the test still passes, so the splitting works.
- **Git fails in the middle of the batch.** By the code the patched check stops and exits 1; main's form reported that one reference.
- **One failed `merge-base` call is now kept for the same pair.** In `postMoveChecker` a failure means "not after the move", which lets a cite pass. Main's form had the same weakness for each question; now it covers all questions on that pair.
- **HEAD moves during a run.** The patched form keeps the first answer.

**4. What is kept.**
- Two different questions cannot share a key. The quote check's key is the very name given to Git, within one root. The cite check's key is the root and all arguments. The ancestry key is the root and both hashes.
- Everything is held in memory and nothing is kept across runs.
- No file of the working tree is newly kept. `lineCount` in the cite check already kept its counts before.

**5. The proof is what the ruling and the form ask.**
- By my own sha256, the output, error output and exit code of both checks are equal on the clean tree (exit 0) and on the broken tree (exit 1). The cite check is also equal on the tree with nine breaks (exit 1). The timed runs' outputs equal the clean ones.
- In main's own output I found breaks 1 to 5 in the quote check, and 3, 4, 6 and 8 in the cite check. Break 7 appears in neither.
- **The reason given for break 7 is true.** `runVerifyCites` goes on to the next cite as soon as the line is found in the tree, before it reads the pin. A pin to a commit that does not exist therefore goes unseen when the line exists today. That is old behaviour, not this piece's.
- **The replacement is what the form allows.** Main reports it, as an advisory line. The quote check was not run on that tree. The changed cite carries no checksum, so it adds nothing for the new reader to ask.
- **The outputs are of the two forms.** Each script takes its root from its own folder, and `run.sh` and `cites9.sh` enter the right tree. The base tree is clean at the form's commit. The head tree holds the five files equal to the head's, written before the first run. Main has since changed only the quote check's baseline file in that folder.

**6. The times.** All seven figures equal `times-hold/times.txt`. The body claims no factor, says the machine was not quiet, and says that the quote check ran once without the patch. The kept status lines show only this project's own hold; they would not show a run that took no hold. The cite check's gain is small and rests on two runs each.

**7. The test and its mutation.** The declared mutation is red, and the test is green without it. My own trials, each taken back:

| Change | Result |
|---|---|
| only the first name of a stored file gets its text | red |
| any type of object accepted, not only files | red |
| the text at HEAD given for every revision | red, 2 tests of the quote check |
| the cite check's key without its pin | red, 1 test of the cite check |
| the ancestry key with one end only | green in the cite tests, red in 1 test of the quote check |

A second test, owed only if the repair is made: a hash reference at a reflog revision that does not exist is reported by name, beside another finding. The present test holds no name on which Git stops.

**8. The form is right.** Section 40 (iii) fits: two checking scripts and nothing from its list for the full form. The change is 153 lines in five files, within 160 and under 260. The form was committed about three minutes before the change.

**9. The security posture.**
- docs/09: changes nothing.
- How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- What the page of the app may call: changes nothing.
- What the two checks let through: neither wider nor narrower. In the case named at the top the check still fails, but says less.

**10. The commit messages.** Each of the two commits has one sign-off line and one trailer that names a model. No email is typed in the text of either.

**11. CI.** The pushed branch stands at the reviewed head. `gh pr checks 544` lists eight entries, all passed, none running: the cfg boundary twice, ported-notices twice, the governance job (tests, verify:plan, queue and site drift) twice, the sign-off check, and the profile path check. The governance job runs the whole script tests and both checks. I did not read its log, so the count of 630 tests is not confirmed.

## Note on memory
The files that the references name come to about 144 MB as stored, each counted once. That is my sum of sizes, with 36 of 3,865 names not found under the path as written. It is not a measurement of a run. The form's figure of 900 MB is reported from another machine, and the body rightly says that nothing was measured here. The amount grows with every new pinned version of a large file.

## Not established
- The number of tests in CI.
- The peak memory of a run.
- Either check over the whole tree by my own run, as you ordered.
- Whether a run without a hold stood beside the timed ones.
- A Git process killed in the middle of a batch: answered from the code, not tried.

## Files read
- In D:/wt/checks-1231: the form; under `scripts/plan`, `gitBlobs.mjs`, `gitBlobs.test.mjs` and `hashRefGrammar.mjs` whole, `movedMap.mjs`, `verify-cites.mjs` and `verify-quotes.mjs` in the parts that matter; section 40 of `governance/AUTONOMY.md`; step names in `.github/workflows/governance-ci.yml`.
- The ruling ADV-2026-12-31-40 on main, after a listing of its folder by name.
- In D:/wt-data/checks-1231: the patch, the eight scripts, and the logs you named. The long ones I read only by hash and by difference.
- The body and the checks of pull request 544, one call each.

My trial scripts, logs and small repositories are in D:/wt-data/checks-1231/r. The logs are small. The folder is about 8 MB, over the 2 MB you set for logs, because the trial trees hold copies of `scripts/plan`. One trial change did not apply at first because of its quoting and changed nothing; I repeated it from a script file. The worktree is clean at the head, and nothing of mine runs.

Refusals: no call was refused by any hook or check.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
