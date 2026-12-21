N-1 BUILD: STOPPED: after the comments commit 7c650fc7f40f4c27527c3a20afd64a7a2660ce27, `verify-mutation` exited 1 (T4 is still MISS), so per Amendment 1 item 4 I edited nothing further, ran no other check, and did not publish.

HEAD is 7c650fc7f40f4c27527c3a20afd64a7a2660ce27 on the branch, with an empty porcelain. The branch is not pushed, and no `ls-remote` was run. Both floors were above before and after ("/c above floor", "/d above floor"). I started from HEAD f716a6f0… with an empty porcelain, as ordered.

**What I did**
- I read Amendment 1 from `git show 5085789a…:governance/forms/frontends/N-1-FIX-A-RECOVER-REPLY-IS-APPLIED-ONLY-TO-THE-PROJECT-IT-WAS-ASKED-FOR-PREREGISTRATION.md`.
- The script w/w-34-comments.mjs added the three comments. Item 2's mutation sets are T2 with M2 and M3, T3 with M2, M4 and M6, and T4 with M2, M3 and M5.
- Each comment names the test commit b76c4a0edd94f9b8edfe19245f2b756e86055f63 and the run logs. I checked the sets against my earlier M-logs. The assertion each named test failed at under each mutation matches the logs, so the comment text is true to them.
- I committed it alone with `git commit -s -F`, using the standard trailer.

**The commit's diff**, `7c650fc7`, 6 insertions in `frontends/shell/src/App.recover.test.tsx`. The comments sit above the `it(` lines for T2 (at line 600 of the file), T3 (at 621) and T4 (at 643). Since the only changed lines are comments, nothing else changed (checked: no non-comment line in `git diff`).
```
+  // RECORDED MUTATION M2 (delete `if (openInFlight) return;` and the `openInFlight` term of Recover's `disabled` in `RecoveryOffer`) and M3 (delete `AdmissionPanel`'s report effect).
+  // OBSERVED AT b76c4a0edd94f9b8edfe19245f2b756e86055f63: this test FAILED at its first disabled assertion under each (w-23-m2.log and w-24-m3.log). Reverted after observing.
   [above T2]
+  // RECORDED MUTATION M2 (…), M4 (delete the start offer's report effect in `RecoveryOffer`) and M6 (`App` gives the project's offer the start offer's report).
+  // OBSERVED AT b76c4a0e…: this test FAILED at its disabled assertion under each (w-23-m2.log, w-25-m4.log and w-27-m6.log). Reverted after observing.
   [above T3]
+  // RECORDED MUTATION M2 (…), M3 (delete `AdmissionPanel`'s report effect) and M5 (`AdmissionPanel`'s report effect returns while `state.kind === "refused"`).
+  // OBSERVED AT b76c4a0e…: this test FAILED at its first disabled assertion under M2 and M3, and at "Recover can be clicked again after the other open is refused" under M5 (w-23-m2.log, w-24-m3.log and w-26-m5.log). Reverted after observing.
   [above T4]
```
The "(…)" in the T3 and T4 lines stands for the same M2 parenthesis as in T2's line.

**The check (w/w-36-verify-mutation.log)**
```
  ok   frontends/shell/src/App.recover.test.tsx:549 — js test "N-1: a Recover reply for a project's record that lands after a second open is admitted leaves that open's filter and style as they were and issues no query under the record's filter"
  ok   frontends/shell/src/App.recover.test.tsx:600 — js test "N-1's fix: while another open is in flight, a project's offer cannot start Recover, and the record is not asked for"
  ok   frontends/shell/src/App.recover.test.tsx:621 — js test "N-1's fix: while the start offer's Recover is opening, a project's offer cannot start Recover"
  MISS frontends/shell/src/App.recover.test.tsx:643 — js test "N-1's fix: when the other open is refused, the project's Recover can be clicked again"
verify:mutation FAIL — 1 of 4 new test(s) have no recorded mutation naming them.
exit=1
```
Verify-cites, verify-test-claims and the two-file vitest run were not run after this commit. The earlier runs at f716a6f0 (cites exit 0, test-claims exit 0, 29 of 29 tests passed in the two files) stand for what they covered, but they predate this commit.

**Cause, from reading the tool.** `scripts/plan/verify-mutation.mjs` has `MUTATION_WINDOW = 500`: the word "mutation" must appear within 500 characters of the test's name. T4's comment is two lines of 263 and 273 characters, so its first "mutation" is more than 500 characters before the name. T2 and T3 passed. This is a length fault of my comment text, not of the form. The fix would be a shorter T4 comment, with the 500-character window kept, for example by moving "RECORDED MUTATION" to the second line or abbreviating the M5 wording. I did not edit, because item 4 says a second exit other than 0 stops the build and goes to the advisor.

**Other lines**
- The earlier M1 to M6 runs, and item 89's byte check, are unchanged from the first report. Its path is the one the form's Amendment 1 names: state/consults/gates/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-build-worker-report.md.
- The log of this step is D:/wt-data/n1-build/w/w-36-verify-mutation.log. The comments script is w-34-comments.mjs and the commit message is w-35-msg-comments.txt, both in D:/wt-data/n1-build/w. No hold was taken this round; nothing was built, tested or launched.
- Departure from the brief: the brief says "Read first … narrow it to the section after '### Amendment 1'". I did so with `awk '/### Amendment 1/{f=1} f'`, which printed to the end of the file.

REPORT PATH: state/consults/gates/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-build-worker-report-2.md

No call was refused.

---

The custodian's note, not the worker's words: ADV-2026-12-21-21 takes this second stop and orders the form's Amendment 2, appended at the form's end in the commit that files this report. The custodian read the check's last line in the worker's log of this run and found it as quoted above. By the facts script, every call of the worker into the main checkout, over both of its rounds, was a Bash call whose working folder was the main checkout.
