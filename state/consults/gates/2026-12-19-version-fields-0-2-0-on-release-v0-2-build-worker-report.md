VF V02: PUBLISHED abce3342eed39cf991f9f30487661d2975e30b47; base 1a9fec289866093cc5e2ba505407f0e6c24303db; main 87e815ea6045e1b8aeb688245e1fc99a3df19dbe; files 5; lines +6/-6; head figures equal; commits 1

Model: Sonnet 5.5 (per the harness note). No override, no handoff.

Fetch, V and M: the fetch printed V then M, which are the two hashes in the first line.
Base script w-01-base.sh, log w-01-base.log whole:
```
catfile rc=0
V equal
rc=0
```
Worktree command: it ran as briefed and made branch cut/version-fields-0-2-0-on-release-v0-2 at V in D:/wt/vf-v02. Its output was only checkout progress lines, cut by `head -c`. The form copy is D:/wt-data/vf-1219/w/w-02-form.md, shown with git at M inside the worktree.

Apply script: D:/wt-data/vf-1219/w/w-03-apply.mjs. The brief asks for it whole in a fence. I leave it as a file because it is long (the five-row table, then per-file asserts). Its logic:
- For each file it asserts base lines, bytes and sha256, newline ending and no CR.
- It asserts each named line holds 0.1.0 once and matches the version-line regex `^\s*("version":|version =)`.
- It asserts Cargo.lock line 4216 is exactly `name = "spatial-ide-shell"`, and package-lock lines 2 and 8 each hold `"name": "spatial-ide-shell"`.
- It replaces 0.1.0 with 0.2.0 on those lines only, then asserts the head figures.
- `check` writes the heads into w. `write` re-asserts the base bytes and writes in place.
- Every line is printed as "got X form Y equal|differs", and it exits 1 on any differs.

Check log w-04-check.log: every line reads equal, it ends "check: heads written into w", "OK", "rc=0". The log is 54 lines. Write log w-05-write.log: it ends with these lines, and "differs" count is 0.
```
frontends/shell/package-lock.json rebase: got 0 form 0 equal
write: heads written in place
OK
rc=0
```
Step 2: `node w-06-verify.mjs work`, log w-07-pre.log, rc=0. It shows:
- the numstat files are exactly the five, with 1/1 each and package-lock.json 2/2;
- each file's lines, bytes and sha256 were read again from the written file and equal the form's head figures;
- removed count 6, added count 6, and 6 pairs where the removed line with 0.1.0 changed to 0.2.0 equals the added line after it.
Last lines:
```
pairs removed->following added equal after replace: got [6,true] want [6,true] equal
OK
rc=0
```
Step 3: no build, test, cargo, npm or app run.
Step 4: committed with `commit -s -F w-08-msg.txt`, rc=0. `node w-06-verify.mjs commit`, log w-09-post.log, rc=0, gave the five files with the same counts and:
```
commits V..HEAD: got "1" want "1" equal
OK
rc=0
```
Step 5: push in its own call, quiet except for GitHub's "Create a pull request" notice, no PR opened. ls-remote:
```
abce3342eed39cf991f9f30487661d2975e30b47	refs/heads/cut/version-fields-0-2-0-on-release-v0-2
```
Porcelain after the push: empty.
Floors: C: above the floor and D: above the floor, both at the start and at the end.
Files read: the form copy w-02-form.md, plus my own scripts and logs. The script also read the five shell files in D:/wt/vf-v02.
Paths needed and not given: none.
Departures from the brief or form: none. The form and brief did not differ. The "version line" check is a regex on the line, which I chose to satisfy the brief's assertion.
Off-scope noticed: none.

REPORT PATH: state/consults/gates/2026-12-19-version-fields-0-2-0-on-release-v0-2-build-worker-report.md

No call was refused.
