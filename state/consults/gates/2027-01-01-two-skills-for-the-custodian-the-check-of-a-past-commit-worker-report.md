CHANGED: records.mjs at 995b042ad: refuses a dash yes, an unknown value yes, an empty value yes; new size and hash of the file 29073, fa6bdb2ec5d4be461913a7d54184bd8a8a05e864aedb816f724e0c1496b9b71f; the other five equal yes; test green yes, red under 2 of 2; lines 1425 of 1425; refusals none.

Not pushed, status empty. `main` is unchanged.

```diff
 export function checkTree(root, rev, pending = new Map()) {
-  if (rev) {
-    const added = git(root, 'diff', '--no-renames', '--diff-filter=A', '--name-only', `${rev}^`, rev).split('\n').filter(Boolean);
-    const archives = git(root, 'ls-tree', '--name-only', `${rev}^`, `${ARCHIVES}/`).split('\n').filter((p) => isArchive(path.posix.basename(p))).map((p) => show(root, `${rev}^`, p));
-    return findings({ before: (p) => show(root, `${rev}^`, p), after: (p) => show(root, rev, p), added, archives });
+  if (rev != null) {
+    // git reads the value itself in one question only; every call after it gets the full id that git gave.
+    if (rev.startsWith('-')) refuse('--rev takes a commit id or name, never a value that begins with a dash');
+    let id;
+    try { id = git(root, 'rev-parse', '--verify', '--quiet', '--end-of-options', `${rev}^{commit}`).trim(); } catch { refuse('--rev takes a commit that git knows'); }
+    const added = git(root, 'diff', '--no-renames', '--diff-filter=A', '--name-only', `${id}^`, id).split('\n').filter(Boolean);
+    const archives = git(root, 'ls-tree', '--name-only', `${id}^`, `${ARCHIVES}/`).split('\n').filter((p) => isArchive(path.posix.basename(p))).map((p) => show(root, `${id}^`, p));
+    return findings({ before: (p) => show(root, `${id}^`, p), after: (p) => show(root, id, p), added, archives });
   }
```

**Test** goes through `main(['check','--rev', value], dir)`, which shows both the refusal and the exit code.

**Removing the dash check alone leaves the test green** (6 of 6 pass). git's answer already refuses the value. So row 33 removes both. The test matches only the shared start of the two sentences, so the dash sentence itself is not pinned.

**Failing lines**
- Row 33, both removed: "the file is emptied", actual `''`, expected `'text\n'`.
- Row 34, question removed: "The input did not match" `/^records: could not read it: --rev takes a commit/`; the input is git's own "Command failed: git diff" on the made-up id.

**Run** of `mutations.mjs 28 29 30 31 32 33 34`, exit 0: each row's test RED, and only that test failed. Rows 1 to 27 were not run again.

**The three new test files alone**, in the checkout before the commit: 32 tests, 32 pass, 01:47:13Z to 01:48:12Z. The workflow's whole script-test command was not run.

**Departures**
- To hold 1425 lines, the test file (116 of 120) now shares one small-git-folder helper between tests 5 and 6, and I cut comment lines and joined two pairs of lines. No room is left for another line.
- An empty value gets the sentence for an unknown commit. It has no third sentence.
- `rev != null` replaces `if (rev)`, so an empty value no longer reads the working tree.

REPORT PATH: state/consults/gates/2027-01-01-two-skills-for-the-custodian-the-check-of-a-past-commit-worker-report.md

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
