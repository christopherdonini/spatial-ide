*Filed by the custodian: the hand-back of the reviewer's statement on milestone 5's PR A's words commit 84de1443e0a7eff97bfbe8ee2c7dbc064ec680c5 against 4caf319d (the form's Amendment 30 item 7), read in D:/wt/m5a and at main 60ba360832e29034535a5b4b1667d77de29611ef in the read checkout D:/wt/read-1129ae. It is no gate verdict and takes no gate-log row. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-11-29T23:53:05Z and received at 2026-11-29T23:55:14Z (date -u). By the facts script, its records run from 2026-11-29T23:52:59Z to 2026-11-29T23:54:39Z, 20 on claude-opus-5-5; its calls: Bash 16, Grep 2, Read 4, SubagentHandback 1; 8 of its calls name the main checkout only as the shell's starting folder, and 1 names it only in the words of its hand-back. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 6612 bytes, sha256 b0376f1c0718c212ad7a240a23422d7696d0d1bb0620289503a2bd0233742ccb. Its words are the reviewer's.*

---

STATEMENT: PR A 84de1443 against 4caf319d: no code line of either suite differs; D-1's pairs applied by byte; findings 0 — cut/shell-migration-milestone-5-pr-a @ 84de1443e0a7eff97bfbe8ee2c7dbc064ec680c5

(I added the branch @ commit after the brief's first-line form because Round 25 item 2 requires it on the first line. Everything before the " — " is the brief's form, unchanged.)

## Preconditions
- `git -C D:/wt/m5a rev-parse HEAD HEAD^` gave 84de1443e0a7eff97bfbe8ee2c7dbc064ec680c5 and 4caf319de88ca663ee791d64b8d107fcaa7696f7.
- `status --porcelain` was empty. The branch is cut/shell-migration-milestone-5-pr-a.
- The commit's parent line names only 4caf319d. Its subject, verbatim: `docs: the suites' VOID lists name every exit 2 (D-1, after the rows)`
- The read checkout D:/wt/read-1129ae is at 60ba360832e29034535a5b4b1667d77de29611ef. I read the form's Amendment 31 first, then Amendment 30 (item 7 is the ask).

## 1. The diff
`git diff --numstat 4caf319d 84de1443`, verbatim:
```
1	1	frontends/shell/e2e/README.md
1	1	frontends/shell/e2e/conditions-baseline.mjs
1	1	frontends/shell/e2e/conditions.mjs
```
`git diff -U0 4caf319d 84de1443`, verbatim:
```
diff --git a/frontends/shell/e2e/README.md b/frontends/shell/e2e/README.md
index 1175c261..32fea37b 100644
--- a/frontends/shell/e2e/README.md
+++ b/frontends/shell/e2e/README.md
@@ -933 +933 @@ node e2e/conditions-baseline.mjs [--fixture <path>]
-Each exits 0 when all checks pass, 1 when one fails (step 4's wait for the old conditions to go included), and 2 when the run is VOID (the arm, the fixture, or any other wait that timed out). Neither is in CI or in `npm run verify`.
+Each exits 0 when all checks pass, 1 when one fails (step 4's wait for the old conditions to go included), and 2 when the run is VOID: the arm, the fixture, any other wait that timed out, any other `throw new Void` in the suite, an app already listening on the CDP port, or a fatal error. Neither is in CI or in `npm run verify`.
diff --git a/frontends/shell/e2e/conditions-baseline.mjs b/frontends/shell/e2e/conditions-baseline.mjs
index 60147670..5ee8bb96 100644
--- a/frontends/shell/e2e/conditions-baseline.mjs
+++ b/frontends/shell/e2e/conditions-baseline.mjs
@@ -20 +20 @@
-// Exit 0 all PASS; 1 a check failed (step 4's wait for the old session's block included); 2 VOID (the arm pin, the fixture, any other wait that timed out).
+// Exit 0 all PASS; 1 a check failed (step 4's wait for the old session's block included); 2 VOID (the arm pin, the fixture, any other wait that timed out, any other `throw new Void` below, an app already listening on the CDP port, or a fatal error).
diff --git a/frontends/shell/e2e/conditions.mjs b/frontends/shell/e2e/conditions.mjs
index ac948f20..30b37364 100644
--- a/frontends/shell/e2e/conditions.mjs
+++ b/frontends/shell/e2e/conditions.mjs
@@ -19 +19 @@
-// Exit 0 all PASS; 1 a check failed (step 4's wait for the old conditions included); 2 VOID (a precondition failed: the arm, the fixture, any other wait that timed out).
+// Exit 0 all PASS; 1 a check failed (step 4's wait for the old conditions included); 2 VOID (the arm, the fixture, any other wait that timed out, any other `throw new Void` below, an app already listening on the CDP port, or a fatal error).
```
- No other path differs.
- None of the three files' diffs contains a CR byte.

## 2. The two suites
I read lines 1–26 of each suite at both commits (`git show <c>:<path>`).
- **conditions.mjs:19** (both commits). Line 1 is the shebang. Lines 2–21 are each a `//` line or empty. Line 4 is empty, and line 5 starts the header run, which goes on unbroken to line 21. The first statement is `import` at line 22. Nothing opens a string, template or block comment before line 19. So line 19 is a **comment line** at both commits.
- **conditions-baseline.mjs:20** (both commits). It has the same structure: a `//` run from line 5 to line 21, and its first `import` at line 22. Line 20 is a **comment line** at both commits.
- **README.md:933** is a Markdown prose line, not suite code.
- Each hunk is one line for one line, so no line number of any code line moves.
- `node --check` at 84de1443, in D:/wt/m5a/frontends/shell/e2e (the worktree equals HEAD, since the status is empty):
  - conditions.mjs: exit 0
  - conditions-baseline.mjs: exit 0

## 3. D-1's pairs
I checked them by `git grep -F` at each commit and by bash string equality against lines 132–139 of the narrow read at 60ba3608.

| Pair | Old at 84de1443 | Old at 4caf319d | New at 84de1443 | New at 4caf319d |
|---|---|---|---|---|
| README.md (line 933) | absent (git grep rc=1) | 1 line | 1 line, 1 occurrence, at 933 | 0 |
| conditions-baseline.mjs (line 20) | absent (rc=1) | 1 line | 1 line, 1 occurrence, at 20 | 0 |
| conditions.mjs (line 19) | absent (rc=1) | 1 line | 1 line, 1 occurrence, at 19 | 0 |

- **Byte equality with the narrow read.** The narrow read's lines 132/133, 135/136 and 138/139 each equal `    - Old: ` or `    - New: ` + backtick + the string I used + backtick, exactly. So each Old and New I used is byte-equal to the narrow read's pair.
- **Each whole changed line at 84de1443** equals its unchanged prefix + New (+ for the README, its unchanged suffix ` Neither is in CI or in `npm run verify`.`).
- The third pair (the README) is words only.

The new words are true of the code at 84de1443 (`git grep` of `throw new Void|process.exit|voided =`):
- **Baseline.** Its exit-2 paths are :226 (the fixture), :236 (an app already listening) and :258 (`voided`). `voided` is set at :243 by every `Void` and by any other error (`fatal: …`).
- **conditions.mjs.** Its exit-2 paths are :192, :201 and :223, with `voided` set at :208.
- There is no other `process.exit(2)`.

## 4. The statement
No code line of either suite differs from 4caf319d.

## 5. Findings
None.
- Correctness: none.
- Evidence: none.
- Documentation: none.

Files read:
- D:/wt/read-1129ae/governance/forms/frontends/SHELL-MIGRATION-MILESTONE-5-PREREGISTRATION.md (Amendments 31 and 30)
- D:/wt/read-1129ae/state/consults/gates/2026-11-29-shell-migration-milestone-5-pr-a-test-commit-4caf319d-reviewer-narrow-read.md (D-1, lines 110–164)
- D:/wt/m5a/frontends/shell/e2e/conditions.mjs, conditions-baseline.mjs and README.md, read through `git show`, `git diff` and `git grep` at 4caf319d and 84de1443

Nothing was written, no git write was made, and nothing was run except git reads and `node --check`. Bash builtins, plus `grep -o`, `wc`, `cut`, `od` and `sed` as filters on git output, were used for the byte comparisons. No file under C:/dev/spatial-ide was opened.
