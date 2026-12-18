README 3: PUBLISHED 4060e26b39b7727aff291e7286c401b5a25bd162; parent ab94583769ac90f6b5edd56f2d50de743b63d5eb; README +2/-1; new check differs from the stopped one in 2 lines; page figures equal; commits from dadb45da 2

Step 0: /c above floor, /d above floor. Fetch rc=0.
Step 1: w-20-base.sh, rc=0, w-20-base.log whole:
```
HEAD equal ab94583769ac90f6b5edd56f2d50de743b63d5eb
origin branch equal ab94583769ac90f6b5edd56f2d50de743b63d5eb
porcelain equal ' M README.md'
bytes 1949 equal 1949
sha256 3d56250505d7606262fe319c30d9000b0357035b57fc5038043f398ab0a5457c equal
```
I read w-21-ruling-29.md whole.
Step 2: w-22-verify.mjs is the text of w-16-verify.mjs with `3\t2\tREADME.md` replaced by `2\t1\tREADME.md` in the two numstat lines. It is in D:/wt-data/readme-1218/w and I did not paste it whole here. diff exit code was 1, which for diff means differences found. w-23-diff.txt whole:
```
20c20
<   cmp('numstat', git('diff', '--numstat').trim().split('\n'), ['3\t2\tREADME.md']);
---
>   cmp('numstat', git('diff', '--numstat').trim().split('\n'), ['2\t1\tREADME.md']);
24c24
<   cmp('numstat HEAD^ HEAD', git('diff', '--numstat', 'HEAD^', 'HEAD').trim().split('\n'), ['3\t2\tREADME.md']);
---
>   cmp('numstat HEAD^ HEAD', git('diff', '--numstat', 'HEAD^', 'HEAD').trim().split('\n'), ['2\t1\tREADME.md']);
```
Step 3: `pre`, rc=0, w-24-pre.log whole:
```
numstat: got ["2\t1\tREADME.md"] want ["2\t1\tREADME.md"] equal
porcelain: got [" M README.md"] want [" M README.md"] equal
README on disk lines: got 160 want 160 equal
README on disk bytes: got 9097 want 9097 equal
README on disk sha256: got "3d07ca604d989920ba9e360560547637e2cab71e68a009fc2e69db8657e4d7e8" want "3d07ca604d989920ba9e360560547637e2cab71e68a009fc2e69db8657e4d7e8" equal
```
I did not write the page again.
Step 4: w-19-msg.txt, shown whole before the commit:
```
docs: README on main: the quotation's second paragraph takes docs/00's closing cross-reference whole (ADV-2026-12-18-27)

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
```
It matched what the brief required. The commit used `git commit -s -q -F w-19-msg.txt -- README.md`, rc=0. `post`, rc=0, w-25-post.log whole:
```
numstat HEAD^ HEAD: got ["2\t1\tREADME.md"] want ["2\t1\tREADME.md"] equal
HEAD^: got "ab94583769ac90f6b5edd56f2d50de743b63d5eb" want "ab94583769ac90f6b5edd56f2d50de743b63d5eb" equal
commits from dadb45da: got "2" want "2" equal
README at HEAD lines: got 160 want 160 equal
README at HEAD bytes: got 9097 want 9097 equal
README at HEAD sha256: got "3d07ca604d989920ba9e360560547637e2cab71e68a009fc2e69db8657e4d7e8" want "3d07ca604d989920ba9e360560547637e2cab71e68a009fc2e69db8657e4d7e8" equal
```
Step 5: push in its own call, no output. ls-remote:
```
4060e26b39b7727aff291e7286c401b5a25bd162	refs/heads/cut/readme-the-refined-front-page
```
Porcelain: empty.
The cite check w-18 (rc=0) stands and was not run again.
Files read: w-20-base.log, w-21-ruling-29.md, w-16-verify.mjs, w-23-diff.txt, w-24-pre.log, w-25-post.log, w-19-msg.txt.
Departures: none. The model is Sonnet 5.5, from the harness note.
REPORT PATH: state/consults/gates/2026-12-18-readme-the-refined-front-page-build-worker-report-3.md
No call was refused.
