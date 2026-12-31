PASS WITH NOTES. cut/script-tests-remove-their-folders @ 920521d342d4ef69acdfba8ae7deb316779c786c

REPORT PATH: state/consults/gates/2026-12-31-the-script-tests-remove-their-folders-gate-reviewer.md

Pull request 536, base dcff21a6a86f63034da0411a8ffcdb1d31bd5c6f. The one gate, the reviewer's. I wrote none of it.

- **Correctness:** no finding.
- **Evidence:** no finding.
- **Documentation:** three findings, D1 to D3, at the end. None blocks.

At the start the floor script exited 0, the head was the one named, and the tree was clean.

## 1. Scope
- Only the eight files of the Scope line change, each with 9 lines added and 1 removed. My count is 72 added and 8 removed, 80 in all, against the form's 100.
- The form is not in the diff. It stands in the base commit, which is on main and is dated before the code commit.
- No ADR, security posture, wire or guarantee is touched (AUTONOMY.md §21a). The piece is under §21c's bounds, 150 lines and 8 files. Tests take the five-line form and the reviewer alone (§40 (iii)).
- The commit has one sign-off line and one model trailer, by count.

## 2. No check, name, assertion or order changes
- **Script:** D:/wt-data/left-1231/gate/cmp.mjs takes the 8-line block out of each head file and puts the import line back. The result equals the base file byte for byte, in all eight.
- **Consequence:** test names, their order and the assertions are therefore the same. Tests per file: hooks 78, docsOnly 10, health 12, site 32, verify-cites 64, verify-mutation 11, verify-quotes 71, verify 29.
- The inserted block is byte-identical in all eight files.

## 3. The wrapper, read as code
**(a) Does every call go through it? Yes.**
- All eight files and the shared helper movedFixture.mjs call `fs.mkdtempSync` on the default export, which is the object the wrapper changes.
- None of the calls runs while a module loads, so none comes before the wrapper.
- No module under test makes a temporary folder. The one other writer to that place, flush.mjs, is not used by these eight files.
- Two test files outside the piece import `mkdtempSync` by name (cfg-boundary, repeat). Both remove their folders themselves.

**(b) Can `after` run before a test has ended? No.** I tried it with a probe of my own, gate/probe/order.mjs:
- An async test that ends after 1.5 s still found its folder, and the hook ran after it.
- The hook ran after `t.after`, after a failing test, and after a test failed by a late throw outside its promise.
- With a test that never settles, the hook never ran and the runner waited. That is the form's "stopped from outside" case.

**(c) Can a test depend on the original? No.** No test compares, mocks or restores it. Arguments and return value pass through unchanged. Each file runs in its own process, so nothing reaches another file.

**(d) Can it remove a folder the file did not make? No.**
- Only paths that the real call returned are in the list.
- No link or junction is made in these eight files, and none changes its working directory.
- One theoretical case: a test removes its folder, and another process then draws the same random name before the end. It is not reachable in practice.

**(e) What does the swallowed error hide?**
- It hides every removal error, not only a folder held open. A folder already gone raises none, because of `force`.
- The comment beside it is true for the case met in practice and does not name the others. Nothing about a test's result is hidden: the hook runs after the results, and the exit code stayed 1 with a red test.
- The `try` stands round each folder, so one that fails does not keep the others.

**(f) A folder a child still uses.**
- In my probe a live child had its working directory there. The removal raised EPERM, the error was swallowed, that one folder stayed, and the test stayed green. This is what the form and the pull request say.
- In the eight files every child is started synchronously and has ended by then.

## 4. The model
| Difference from verify-test-claims.test.mjs | Does it matter? |
|---|---|
| `maxRetries: 3` is new | Only for the better: a folder briefly held gets three more tries. See D3. |
| The list has another name | No |
| The block is shorter and its comments differ | No |

What it intercepts, when it runs and what it swallows are the same.

## 5. The proofs
**Read.** base.txt, head.txt, fail.txt, mutate.txt, whole.txt, both diffs and both scripts. The scripts do what they say. The folders under tmp hold exactly the counts reported: 165 at the base, 0 at the head, 0 with a failure, 165 with the line out, 0 for the whole command.

**Repeated by me.** Each run had a new empty folder of mine as TEMP, TMP and TMPDIR. For the failing case I took other assertions than the custodian's.

| Run | What I changed | Result | Folders left |
|---|---|---|---|
| hooks.test.mjs | nothing | 78 pass | 0 |
| verify-cites.test.mjs | nothing | 64 pass | 0 |
| hooks.test.mjs, failing | `assert.equal(result.decision, 'allow');` to `assert.notEqual(result.decision, 'allow');` in one test | 77 pass, 1 red: `stop-queue: allows at the session continuation cap` | 0 |
| hooks.test.mjs, mutation | the `for (const dir of madeTempDirs)` line taken out | 78 pass, no test red | 41 |
| verify-quotes.test.mjs, failing | `assert.equal(r.status, 1, r.stdout + r.stderr);` to `assert.notEqual(...)` in one test | 70 pass, 1 red: `verify-quotes: the CLI exits 1 and names an unresolvable ruling cite` | 0 |
| verify-quotes.test.mjs, mutation | the same `for` line taken out | 71 pass, no test red | 60 |

**One step is by inference.** The form's proof (1) names the whole command at the base. No such run is among the proofs. It follows all the same:
- The eight files alone leave 165 at the base.
- The other twenty test files are unchanged, and the whole command leaves 0 at the head.
- The tests are the same by section 2, so the number passed is too: 628.

The pull request claims no whole run at the base. The closing record should not claim one either.

## 6. The form's sentences
- **The 165:** true. 41 + 9 + 4 + 17 + 12 + 2 + 60 + 20 = 165, and the prefixes come from these eight files. I could not check "the last five gates": those folders are outside where I may look.
- **The fifteen others:** true. 25 test files make a folder: these eight, flush, the model, and fifteen more. I read the clean-up of each of the fifteen: a hook, or a finally block, in every one.
- **flush.test.mjs:** true. One test, the one with the prefix `spatial-flush-cli-`, removes its folder in its last statement, so it leaves it when it fails. Its other four folder-making tests use finally.
- **A tenth file:** none that leaves a folder when an assertion fails. In profile-path-scan.test.mjs a few fixture statements stand between making a folder and its `try`. Only an error in the set-up itself could leave one there.

## 7. Line references
**Search:** `git grep` over the whole tracked tree for each of the eight names followed by a colon and digits, then for the names beside the word "line" with a number, then for the `#L` form.

**Result:** 170 hits, of which 121 are under state/ and 49 are outside.
- 46 of the 49 carry their commit beside them.
- One, in the advisor-questions form, names its commit in the sentence.
- One, in Amendment text of VERIFY-QUOTES-PREREGISTRATION.md, has none. It is a dated record and already pointed elsewhere at the base. It stays as it is.
- One is live: the comment of `readHealth` in scripts/plan/site.mjs. See D1.

Of the references in words, none is a live pointer: they carry a commit or stand in dated records.

## 8. The three posture sentences
- **docs/09:** changes nothing.
- **How the data plane admits a consumer (ADR-019, ADR-020):** changes nothing.
- **What the page may call:** changes nothing.

## 9. CI
- `gh pr checks 536` shows eight rows, all pass. The full run is `test · verify:plan · queue/site drift`. It ran twice and passed both times, in 2m47s and 3m4s. The workflow's first step there is the whole script-test command, on Linux.
- The rows do not print a commit. The published branch stands at the reviewed head. I rest on that run and did not repeat the whole command.

## Documentation findings
**D1. A live reference by line in scripts/plan/site.mjs.** The comment above `readHealth` cites site.test.mjs with a colon and the number 401. It was one line off at the base (the test stands at 402) and is nine off now (410). The comment also names the test, so a reader still finds it. Take out the colon and the number; the NEW line whole:
```
 * caller proving the corrupt-vs-absent behaviour above is `site.test.mjs`'s own test, `a corrupt
```
In this pull request it would be a ninth file, outside the Scope line. It is a comment line alone with words from a gate report, which AUTONOMY.md §40 (iv) lets go with no form and no gate. The rule on documentation findings asks for the fix before the merge. The fault was there before this piece, so whether the merge waits for it is the custodian's to settle.

**D2. The pull request's body: the first row is not at the commit named.** The base runs were at dcff21a6a.

OLD
```
each time with a new empty folder as the temporary folder, on Windows, at commit 920521d34:
```
NEW
```
each time with a new empty folder as the temporary folder, on Windows, at commit 920521d34, and for the first row at its base dcff21a6a:
```

**D3. The pull request's body: the wrapper is not quite the same.**

OLD
```
It is the wrapper that `scripts/plan/verify-test-claims.test.mjs` already has.
```
NEW
```
It is the wrapper that `scripts/plan/verify-test-claims.test.mjs` already has, with up to three more tries for a folder that cannot be removed at once.
```
The comment in the eight files says "the same wrapper". I ask for no change there: the mechanism is the same, and the difference stands in the line below it.

D2 and D3 are not the human's wording. The custodian applies them with no re-gate. Every other sentence of the body holds.

## State at the end
- Each mutation was one anchored command, put back with `git restore`. `git status --porcelain` prints nothing, and the head is unchanged.
- The never-ending cell of my probe hung, as section 3 (b) says. I ended its two processes, both mine, by their process ids. Nothing of mine runs.
- My scripts, logs and small temporary folders stay in D:/wt-data/left-1231/gate. The logs are far under the bound.

Refusals: none

---

*Filed by the custodian as the reviewer gave it, unchanged.*
