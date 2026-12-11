# text-id-opens-for-the-session-by-row-position: the worker's report of the E-N1 commit 4fa563aa (ADV-2026-12-01-03 items 4 and 5)

*Filed by the custodian from the worker's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The worker (claude-sonnet-5-5) was dispatched as logged at 2026-12-01T06:16:22Z, and its message was received before 2026-12-01T06:20:46Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T06:16:14Z to 2026-12-01T06:19:55Z, 28 on claude-sonnet-5-5; its calls: Bash 30, Read 6, Write 4, SubagentHandback 1; 15 of its calls name the main checkout only as the shell's starting folder. 4498 bytes, sha256 1ccc49fae56cf8d9a3baa21249687d701916aa73209f79d131ac3c7329750466.*

*The custodian's check: `git diff --numstat` from 8acd4015 to 4fa563aa4d3131813de5146d8e8a784a05f151c1 prints one file, 10 lines in and none out; the parent is 8acd4015. The push runs at the head, by `gh run list` at 2026-12-01T06:22:00Z: Product CI — shell (push) 46589563039: in_progress; Ported notices (push) 46589563045: success. This report is no gate verdict and takes no gate-log row. Its words are the worker's.*

---

PUSHED: 4fa563aa4d3131813de5146d8e8a784a05f151c1

Step 1 findings (lines at 8acd4015):
- The block runs only when waitForClose is true. Only the call at line 723, choose("(b)", true), passes true; choose is defined at 651 with default false.
- (a) at line 690 and (d) at line 713 pass no second argument, so they evaluate only the guard, which is false for them. readConsoleRows (205-218) and openAnotherAndWaitForClose (229-260) are untouched.
- The diff adds 10 lines before line 658 and changes no existing line.

Diff against 8acd4015, whole: the 10 added lines are the new block (a unified diff @@ -655,6 +655,16 @@, 10 insertions, 0 deletions), placed between the E-2 comment line and the `const known = waitForClose ? ...` line. The block, after the unchanged E-2 comment:
```
    if (waitForClose) {
      // E-N1: the closes known before the click are read only once the Console is expanded, as `openAnotherAndWaitForClose` reads them.
      await readConsoleRows(page); // expands the Console; the rows are read again once it has
      const expanded = await waitForCondition(
        () => page.evaluate(() => document.querySelector(".console-disclosure")?.getAttribute("aria-expanded") ?? null),
        (v) => v === "true",
        10_000
      );
      if (!expanded.ok) throw new Error(`TEXTID' ${stepId}: the Console never expanded within 10s, so the closes before the click could not be read (last aria-expanded: ${JSON.stringify(expanded.last)})`);
    }
```
The unchanged `const known = ...` line follows.

Lines at the new head that now wait and read at (b), against ruling item 4's words:
- 658-667 (the block): the step "waits until the Console is expanded, with a harness bound that fails the step by name". The bound is 10 s, and the failure message names the step.
- 668: the `known` read, which now comes after the wait ("reads the known close rows after that"). It is unchanged.
- The click follows at 669. Nothing else changes ("Nothing else of the step changes").

Texts and script as found:
- en1-old.txt is 142 bytes, sha256 a4f95a0b107ab2593ada90be65d07d1131c6f7a1406934d85dc29d8471c7f75d.
- en1-new.txt is 831 bytes, sha256 82e2118013083e8d373d2aa57cf28837c8159c04b75876195c032662300c8157.
- Both matched the brief. The target's sha256 matched the brief, and it had no CR.
- e-01-apply.mjs is 1363 bytes, sha256 d2d7afda86aa928d54d3d64204b8c73367626d1f481eda6cca06432f1df79cc3.
- Script output: `written 75976 fefb4e0f6e20fe292cd08457404a28403f2943451237042f0a6ca3fc149ba10a`.

Checks:
- `node --check e2e/admission-remediation.mjs`: exit 0.
- `git diff --numstat` before the commit: `10	0	frontends/shell/e2e/admission-remediation.mjs`.
- `npm run verify` inside the shared hold: exit 0. Log is D:/wt-data/textid/en1-1201/e-02-verify.log.
- Last lines of the verify log: the s5dVerdict tests T1-T7 all pass, with "tests 7, pass 7, fail 0, cancelled 0, skipped 0". Masked: no profile paths in them.
- `node scripts/plan/verify-cites.mjs`: exit 0, "PASS ... 3809 file(s) resolves. (240 loose reference(s) advised)". Log is e-03-cites.log.
- df -m before: C 41141 MB free, D 50064 MB free. After: C 41108 MB free, D 50064 MB free.

Numstat `8acd4015..HEAD`: `10	0	frontends/shell/e2e/admission-remediation.mjs`.

Commit: 4fa563aa, "fix: text-id-opens-for-the-session-by-row-position: TEXTID' (b) reads the closes known before the click once the Console is expanded (ADV-2026-12-01-03 item 4; E-N1)". It is signed off (-s) and carries the Co-Authored-By line from e-04-msg.txt.

Push: `8acd4015..4fa563aa cut/text-id-opens-for-the-session-by-row-position -> cut/text-id-opens-for-the-session-by-row-position`, not forced.

HEAD and origin/cut/text-id-opens-for-the-session-by-row-position both read 4fa563aa4d3131813de5146d8e8a784a05f151c1. Porcelain is empty.

Departures and stops: none. The one Edit-free change was made by the script. I polled the verify log with plain tail and one bounded until-loop, not a watcher. The hold line was the brief's shape.

Self-check (the four failure classes):
- Interface: the change is within one file and calls only `readConsoleRows` and `waitForCondition` as they exist in that file.
- Completion claims: each rests on a named exit code or file above.
- User-facing message: the one new message states what the code does.
- Required tests: this is test code only. I ran no e2e, as instructed. The step's assertion is not exercised until E-1's run at the port.

Model: Sonnet 5.5, no override. No handoff received or produced.
