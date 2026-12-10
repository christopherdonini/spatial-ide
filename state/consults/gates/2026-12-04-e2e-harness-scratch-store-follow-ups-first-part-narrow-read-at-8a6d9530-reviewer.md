# e2e-harness-scratch-store-follow-ups, its first part: the reviewer's narrow read at 8a6d9530 of the three commits after the gate, the reviewer's report

*The reviewer's final message, filed by the custodian byte for byte with the two-space indent the harness adds removed (15421 bytes, sha256 a370b3c3e3c551c3dc617d831106826a95552ee6aa595d962c90e54aabeaeccc). It was dispatched after 2026-12-04T11:41:24Z and before 2026-12-04T11:45:06Z, the line that records its dispatch late, and its message was received before 2026-12-04T11:47:29Z (date -u, the hold note). By the facts script, its records from 2026-12-04T11:41:47.462Z to 2026-12-04T11:45:47.139Z, 25 on claude-opus-5-5; its calls: Bash 32, SubagentHandback 1; 16 calls began in the main checkout's folder as the tool's working folder, none naming a path there. Nothing is changed.*

---

VERDICT: PASS WITH NOTES. I read cut/e2e-harness-scratch-store-follow-ups-first-part @ 8a6d9530ce82b1635511e1f7c7d06024cf72c441. The three post-gate commits match their rulings byte for byte. The new test line kills the drive-and-forward-slash mutation that survived at 4e2df619. There is one Documentation finding, on the README sentence's apposition (N1), and it is words only.

Before starting: HEAD was 8a6d9530ce82b1635511e1f7c7d06024cf72c441 and the porcelain was empty. The log 4e2df619..HEAD lists three commits:
- e9094fe5ec11e20f292265a344f387a5a2c14c54: the D1 and D2 doc comments in lib.mjs
- b18561f9af686c66824cd54b0551ebbdaa831ba4: the README line, D3 (ADV-2026-12-04-24)
- 8a6d9530ce82b1635511e1f7c7d06024cf72c441: the helper's test line (ADV-2026-12-04-25)

## Check 1: the three commits, by one script (D:/wt-data/fu1-narrow/n-01.mjs, exit 0)

All the comparisons are byte comparisons of git blobs at 4e2df619 and at HEAD. The worktree copy of the four files was checked equal to HEAD. Script output, verbatim:
```
worktree equals HEAD for the four files: YES
changed files: ["frontends/shell/e2e/README.md","frontends/shell/e2e/lib.mjs","frontends/shell/e2e/scratchStore.test.mjs"]
changed files are exactly lib.mjs, README.md, scratchStore.test.mjs: YES
lib.mjs line counts base/head: 818/818
lib.mjs differs at lines 63 and 73 only: YES
lib.mjs at head holds d1-old (count): 0
lib.mjs at head holds d1-new (count): 1
lib.mjs at head holds d2-old (count): 0
lib.mjs at head holds d2-new (count): 1
d1-new once, d2-new once, neither old: YES
at base lib.mjs held d1-old and d2-old once each: YES
head line 63 = base line 63 with d1 Old replaced by New: YES
head line 73 = base line 73 with d2 Old replaced by New: YES
README.md line counts base/head: 915/915
README.md differs at line 912 only, same count: YES
readme-line-912-adv-24.txt bytes/sha256: 4246 24dd400cf6c1956ccceb136ff6a906cfa31f1114f53290d7f18a5d9c925ee617
README.md line 912 at head byte-equal to the fence: YES
scratchStore.test.mjs line counts base/head: 206/207
helper-anchor bytes/sha256: 93 9e89b5e933420528d96a432223c396905a665b88fc51a4bbc81e057d9184824c
helper-line bytes/sha256: 53 7c878c4bc92237ee8414b238227e1320856e0812a72612b809faf9ff2564d2a1
test line 147 at head byte-equal to helper-anchor: YES
test line 148 at head byte-equal to helper-line: YES
every other test line as at base (head = base with one line inserted after 147): YES
selection.mjs sha256 base/head: 7a2b38a7fbaff666a77cf65d44f81bfa056d000650f7ef9a4291535aedba27ae 7a2b38a7fbaff666a77cf65d44f81bfa056d000650f7ef9a4291535aedba27ae
selection.mjs byte-equal base and head: YES
numstat: 
1	1	frontends/shell/e2e/README.md
2	2	frontends/shell/e2e/lib.mjs
1	0	frontends/shell/e2e/scratchStore.test.mjs
ROWS line unchanged: YES
ENCLOSING
```
The last line of the output was, verbatim: `enclosing test of line 148: 146: test("the_win32_helper_takes_a_drive_with_a_root_and_a_unc_path_not_a_root_alone_nor_a_drive_alone", () => {` followed by `ALL: OK`.

Answers:
- **The diff:** it is exactly lib.mjs lines 63 and 73, README.md line 912 (same line count), and one test line inserted after line 147. Every other test line is the same, one line further down. Yes.
- **D1 and D2 in lib.mjs:** d1-new and d2-new stand once each and neither Old stands. Each changed line equals the 4e2df619 line with that Old replaced by its New. Yes.
- **README.md line 912:** byte-equal to readme-line-912-adv-24.txt. Yes.
- **The test file:** line 147 equals helper-anchor.txt and line 148 equals helper-line.txt. Yes.
- **selection.mjs:** byte-equal between 4e2df619 and HEAD. Yes.

## Check 2: the comments

**D1, the doc comment of `isAbsoluteFor`.**
- "A drive letter and colon followed by `\` or `/`" matches the code's first regex. The comment's bytes now hold one backslash; the old `\\` read as a UNC prefix.
- "Two backslashes followed by a character that is not a separator" matches the second regex.
- "(a UNC path, the long-path prefix included)" names UNC and LONG, which are both rows of ROWS. The long-path prefix's third character, `?`, is not a separator.
- "Not an empty value, not a root without a drive (`\x`, `/x`), not a drive without a root (`C:x`)" matches the false rows `""`, `\l`, `/l` and `C:l`.
- "Any other platform" matches the empty-value guard followed by `posix.isAbsolute`.
- No claim goes beyond the code or the table.

**D2, the doc comment of `launchEnv`.** The comment now names spatial-ide/audit/publish.jsonl under the inherited LOCALAPPDATA, gated by `isAbsoluteFor`. That matches the branch that calls `win32.join(env.LOCALAPPDATA, "spatial-ide", "audit", "publish.jsonl")`. Its "the file main's app would use" is now limited by the parenthesis "for each form of path scratchStore.test.mjs tests". That is true by the code: the kernel's `resolve_log_path` joins the same three names onto `app_dirs::data_dir`, and `absolute_value` takes LOCALAPPDATA only when it is non-empty and absolute.

Observation O1, which needs no change: after the third commit, "each form scratchStore.test.mjs tests" also covers `C:/l`, which the helper test checks but the launcher test does not. The claim is still true by the code for that form. `path.win32.join("C:/l", …)` printed `C:\l\spatial-ide\audit\publish.jsonl`. The Rust join gives `C:/l\spatial-ide\audit\publish.jsonl`, which is the same file on Windows.

**Code tokens:** none changed on either line. Each line equals its 4e2df619 text with the comment span replaced, and the change sits inside `/** … */`.

## Check 3: the line

- **Where it is:** inside `the_win32_helper_takes_a_drive_with_a_root_and_a_unc_path_not_a_root_alone_nor_a_drive_alone`, as the script's enclosing-test line shows.
- **ROWS:** unchanged.
- **The expectation:** `isAbsoluteFor("win32", "C:/l")` should be true. The first regex's class takes `/`, so the expectation is right by the code.
- **The test's name:** `C:/l` is a drive with a root, so the name still says what the test tests.
- **The run at the head:** `timeout 120 node --test e2e/scratchStore.test.mjs` from frontends/shell exited 0. Log at D:/wt-data/fu1-narrow/n-02-head-run.log. Result: 23 tests, 23 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo.

## Check 4: the mutation

1. I copied lib.mjs to D:/wt-data/fu1-narrow/n-03-lib.mjs.orig. Its sha256 was fe6bcecdd8345da7799b6849b9226a606ac9eb9777f7a31aaf9bab81b8c389ea, equal to `git show HEAD:…` piped to sha256sum.
2. The change was one node -e command. It builds both strings with `String.fromCharCode(92)`, so the shell could not collapse a backslash. It requires exactly one occurrence, otherwise exiting 2. It exited 0 and printed, verbatim: `replaced 1: /^[A-Za-z]:[\\/]/ -> /^[A-Za-z]:[\\]/`.
3. The mutated line, printed by grep, verbatim: `66:  if (platform === "win32") return /^[A-Za-z]:[\\]/.test(value) || /^\\\\[^\\/]/.test(value);`
4. I ran `timeout 120 node --test e2e/scratchStore.test.mjs` once; it exited 1. Log at D:/wt-data/fu1-narrow/n-04-mutant-run.log. Result: 23 tests, 22 pass, 1 fail.
   - The one test that fell was `the_win32_helper_takes_a_drive_with_a_root_and_a_unc_path_not_a_root_alone_nor_a_drive_alone`.
   - It fell with an AssertionError ERR_ASSERTION, `false !== true`, at `scratchStore.test.mjs:148:10`. That is the new line; ROWS has no `C:/` form, so no other test fell.
5. I restored lib.mjs with cp. Its sha256 is again fe6bcecdd8345da7799b6849b9226a606ac9eb9777f7a31aaf9bab81b8c389ea, the porcelain is empty, and HEAD is unchanged.

**The mutation fell.** At 4e2df619 the gate reported that it would have survived; the line closes that gap.

## Check 5: the README line, read as a whole against the code at the head

Compared with ADV-2026-12-04-23's fence, ADV-24 changes one span, printed by n-05.mjs:
- adv-23 span: "The publish audit log stays where it is without this piece, under the `LOCALAPPDATA` the suite inherited (the user's own store, when the command does not set that variable): on Windows"
- adv-24 span: "On Windows the publish audit log stays where it is without this piece, under the `LOCALAPPDATA` the suite inherited (the user's own store, when the command does not set that variable), for each form of path `scratchStore.test.mjs` tests:"

Each clause of the replaced sentence, against the code:
- **"On Windows":** true. `launchEnv` sets the override on `win32` alone.
- **"Stays where it is without this piece … for each form … tests":** true by the code for every tested form.
  - Fresh store, absolute LOCALAPPDATA, no override inherited: the override names the same file as the kernel's data-directory join.
  - Kept folder or own store: the app's LOCALAPPDATA is the inherited one, so nothing changes.
  - A non-empty inherited override is passed through.
  - An empty override: refused both without and with this piece. The kernel's `resolve_log_path` refuses a non-absolute override, and `""` is not absolute.
  - A LOCALAPPDATA that is not absolute: refused both ways. `absolute_value` returns None, so `data_dir` is None and the kernel refuses; with this piece the fixed relative name is refused.
  - Forms outside the test file, such as a forward-slash UNC path, are rightly left out of the claim by the scope clause.
- **The apposition "under the `LOCALAPPDATA` the suite inherited", read with "for each form of path `scratchStore.test.mjs` tests":** not true in two kinds of case the test file holds.
  - With an inherited non-empty `SPATIAL_IDE_AUDIT_LOG`, the log is at that path, not under LOCALAPPDATA. The tests `a_set_audit_log_is_kept` and `a_non_empty_inherited_override_is_passed_through_on_win32` cover this.
  - With the not-absolute forms (`\l`, `/l`, `C:l`, `""`, which ROWS sends through a fresh launch), there is no log: the app refuses a publish.
  - The paragraph's next sentences state both cases exactly. Ordinary use reaches the first, for example a tester who sets the override. See N1.

## Findings

**N1. Documentation. Must be fixed before the merge. Words only.**
- **What is wrong:** in frontends/shell/e2e/README.md, the store paragraph's lead-in sentence uses "under the `LOCALAPPDATA` the suite inherited" as an apposition to "stays where it is". That makes it state, for every tested form, a location the code gives only when no override is inherited and that LOCALAPPDATA is absolute. Evidence is in check 5.
- **Why Documentation:** the claim made, "stays where it is without this piece", is true by the code for every tested form. Only the apposition overstates, and the paragraph's next three sentences state the exceptions exactly. If the advisor reads the apposition as part of the claim, it is Correctness under the proportional-gates paragraph's untrue-claim exception.
- **Whose words:** the line is ADV-2026-12-04-24's fence: the advisor's wording, not the human's. By ADV-2026-12-04-23 item 3, a clause the gate finds untrue goes to the advisor with an Old and a New.
- **Old,** standing once in README.md at the head (n-05.mjs counted 1): `On Windows the publish audit log stays where it is without this piece, under the `LOCALAPPDATA` the suite inherited (the user's own store, when the command does not set that variable), for each form of path `scratchStore.test.mjs` tests: the launched app's environment gets `SPATIAL_IDE_AUDIT_LOG` as follows.`
- **New:** `On Windows the publish audit log stays where it is without this piece (under the `LOCALAPPDATA` the suite inherited, the user's own store when the command does not set that variable, when no `SPATIAL_IDE_AUDIT_LOG` is inherited and that `LOCALAPPDATA` is an absolute path), for each form of path `scratchStore.test.mjs` tests: the launched app's environment gets `SPATIAL_IDE_AUDIT_LOG` as follows.`
- **Clause check of the New:**
  - "Stays where it is without this piece … for each form … tests": checked in check 5.
  - "Under the inherited LOCALAPPDATA when no override is inherited and it is absolute":
    - fresh store: `win32.join` of the inherited value;
    - kept folder: `storeForLaunch` returns `env.LOCALAPPDATA` itself, and the kernel joins onto it;
    - own store: the directory is `env.LOCALAPPDATA`, and the kernel joins onto it.
  - "An absolute path" is the term the paragraph's next sentence defines. It agrees with `isAbsoluteFor` and, for the tested forms, with Rust's `is_absolute`.
- **What no change is needed for:** none of this needs timing, a dev-only switch or an instrumented build.

**O1. An observation only; no change needed.** In the D2 comment, "for each form of path scratchStore.test.mjs tests" now also covers `C:/l`, which only the helper test checks. The claim is true by the code: it is the same file under a different separator spelling.

There are no Correctness or Evidence findings. No code token changed, and the gate's D1, D2 and D3 and ADV-25's line all landed as ruled.

## Files read
- D:/wt/fu1, by git: the log and the whole diff for 4e2df619..HEAD; blobs of lib.mjs, README.md, scratchStore.test.mjs and selection.mjs at 4e2df619 and at HEAD (through n-01.mjs).
- frontends/shell/e2e/lib.mjs at the head, the part from the store words through `secondAppEnv`: `isAbsoluteFor`, `launchEnv` and `resolveAuditLogPath`, with their doc comments.
- frontends/shell/e2e/scratchStore.test.mjs, the test index, then the part from `NOT_USABLE` through the not-usable test (ROWS and the helper's test).
- engine/src/app_dirs.rs: the grep of names, then `absolute_value` and `data_dir_for`.
- kernel/src/permission/audit/log.rs: `resolve_log_path` and the head of `data_dir`'s doc.
- In D:/wt-data/fu1/ref, the files I read are these.
  - The ruling 2026-12-04-advisor-ruling-adv-2026-12-04-23-…md, whole.
  - The byte files d1-old.txt, d1-new.txt, d2-old.txt, d2-new.txt, helper-anchor.txt and helper-line.txt.
  - readme-line-912-adv-24.txt, whose size and sha256 match the brief.
  - readme-line-912-adv-23.txt, read only by n-05.mjs to print the D3 span.

## Commands run (exit codes)
1. rev-parse HEAD (0); status --porcelain, empty (0); mkdir -p D:/wt-data/fu1-narrow/tmp (0).
2. git log 4e2df619..HEAD (0); git diff 4e2df619 HEAD (0); ls of the ref folder (0).
3. cat of the ruling and the byte files, tail -c 1 of each, sha256sum and stat (0).
4. sed of lib.mjs and grep of the test index (0, 0); sed of the test file (0).
5. Wrote and ran n-01.mjs (0).
6. node --test at the head, logged to n-02-head-run.log (0). The first grep of that log matched nothing because the reporter's ℹ prefix differs from the pattern; I then read the log's tail (0).
7. cp lib.mjs to n-03-lib.mjs.orig (0); sha256sum of the file, the copy and the HEAD blob (0).
8. The node -e mutation (0); grep of the mutated line (0); git diff --stat (0).
9. node --test on the mutant, logged to n-04-mutant-run.log (1); grep of the log (0).
10. sed of that log (0); cp to restore (0); sha256sum (0); porcelain empty (0); rev-parse (0).
11. grep and sed of app_dirs.rs and log.rs (0).
12. A node -e printing `win32.join` per form (0). Git Bash collapsed the backslash in the single-quoted forms other than `C:/l`, so only the `C:/l` line of that output is used here.
13. Wrote and ran n-05.mjs, the Old's count and the fence span diff (0).
14. Final porcelain empty, HEAD 8a6d9530…, lib.mjs sha256 fe6bcecd… (0).

No refusal from any hook or check.

REPORT PATH: state/consults/gates/2026-12-04-e2e-harness-scratch-store-follow-ups-first-part-narrow-read-at-8a6d9530-reviewer.md
