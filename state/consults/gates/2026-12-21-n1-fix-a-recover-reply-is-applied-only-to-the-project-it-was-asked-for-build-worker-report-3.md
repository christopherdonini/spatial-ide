N-1 BUILD: PUBLISHED d7872a710a723791f53d63f0b012f7ce35467396; comment commit d7872a710a723791f53d63f0b012f7ce35467396; verify-mutation exit 0; cites exit 0; test-claims exit 0; two files 29/29; floors held yes

I read Amendment 2 from f19218cf and started from HEAD 7c650fc7 with an empty porcelain.

**The commit**, `d7872a710a723791f53d63f0b012f7ce35467396`, `test: shell: T4's recorded-mutation comment laid out again so its second line also begins with the words, as the form's Amendment 2 item 2 orders (n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for)`. It has one insertion and one deletion in `frontends/shell/src/App.recover.test.tsx`; nothing else changed.

I kept the comment's first line as it was. Its second line now begins with the words RECORDED MUTATION and names M2, M3 and M5. The observation commit b76c4a0edd94f9b8edfe19245f2b756e86055f63 and the three logs stay as Amendment 1 item 2 gives them. This is the diff:
```
@@ -639,7 +639,7 @@
   // RECORDED MUTATION M2 (delete `if (openInFlight) return;` and the `openInFlight` term of Recover's `disabled` in `RecoveryOffer`), M3 (delete `AdmissionPanel`'s report effect) and M5 (`AdmissionPanel`'s report effect returns while `state.kind === "refused"`).
-  // OBSERVED AT b76c4a0edd94f9b8edfe19245f2b756e86055f63: this test FAILED at its first disabled assertion under M2 and M3, and at "Recover can be clicked again after the other open is refused" under M5 (w-23-m2.log, w-24-m3.log and w-26-m5.log). Reverted after observing.
+  // RECORDED MUTATION M2, M3 and M5, OBSERVED AT b76c4a0edd94f9b8edfe19245f2b756e86055f63: this test FAILED at its first disabled assertion under M2 and M3, and at "Recover can be clicked again after the other open is refused" under M5 (w-23-m2.log, w-24-m3.log and w-26-m5.log). Reverted after observing.
   it("N-1's fix: when the other open is refused, the project's Recover can be clicked again", async () => {
```

**Window measure,** printed by w-37-t4comment.mjs before the commit, from its comparison against `MUTATION_WINDOW` read from `scripts/plan/verify-mutation.mjs`:
```
window 500; the words RECORDED MUTATION on the second line begin 308 chars before T4's name; the nearest "mutation" starts 299 before it: WITHIN the window (299 <= 500)
check's own test, /mutation/i on the window slice: TRUE
```

**Checks** (each run at the worktree's root in the foreground, with its output in a log in D:/wt-data/n1-build/w):
```
w-39-verify-mutation.log:
  ok   frontends/shell/src/App.recover.test.tsx:549 — js test "N-1: a Recover reply for a project's record that lands after a second open is admitted leaves …"
  ok   frontends/shell/src/App.recover.test.tsx:600 — js test "N-1's fix: while another open is in flight, a project's offer cannot start Recover, and the record is not asked for"
  ok   frontends/shell/src/App.recover.test.tsx:621 — js test "N-1's fix: while the start offer's Recover is opening, a project's offer cannot start Recover"
  ok   frontends/shell/src/App.recover.test.tsx:643 — js test "N-1's fix: when the other open is refused, the project's Recover can be clicked again"
verify:mutation PASS — all 4 new test(s) have a recorded mutation naming them.
exit=0

w-40-verify-cites.log (under timeout 600):
verify:cites PASS — every rooted (in-tree) path:line reference across 6178 file(s) resolves. (325 loose reference(s) advised above.)
exit=0

w-41-verify-test-claims.log:
verify:test-claims PASS — all 1384 claimed test(s) across 397 file(s) exist or are planned, superseded or withdrawn (18 planned, 65 superseded, 17 withdrawn, advisory).
exit=0

w-42-two-files.log (in a hold, PREFIX written out, `npx vitest run src/App.recover.test.tsx src/project/RecoveryOffer.test.tsx`):
 Test Files  2 passed (2)
      Tests  29 passed (29)
rc=0
```
The hold file m-22-hold.txt shows one MACHINE_HOLD (affinity FFFF) and one MACHINE_RELEASED, with no waiting lines. No log is over 5 MB (the largest is 67078 bytes). No app was started, and no audit-log line appeared in any output.

**Push and state**
- The push ran in its own call with `-q -u origin`. Output was GitHub's "Create a pull request for 'cut/n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for'" remote lines.
- `git ls-remote origin refs/heads/cut/n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for` printed `d7872a710a723791f53d63f0b012f7ce35467396	refs/heads/cut/n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for`.
- This equals the local HEAD, and the porcelain is empty.
- Both floors were above before the work and after the push ("/c above floor", "/d above floor").
- The branch holds 5 commits on top of d9be1ca7: d5ecda40 (product), b76c4a0e (tests), f716a6f0 (item 89), 7c650fc7 (T2 to T4 comments) and d7872a71 (T4 comment re-laid).

**One reading to note.** I put the added words on line 2 as a prefix to the observation sentence ("RECORDED MUTATION M2, M3 and M5, OBSERVED AT …") instead of moving M5 onto the second line. The orders ("each line names the mutations it records") fit both layouts, so you may want to confirm this one.

REPORT PATH: state/consults/gates/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-build-worker-report-3.md

No call was refused.

---

The custodian's note, not the worker's words: the branch's head on the remote was read by git ls-remote at filing and equals the head this report gives. The worker's reading of the layout, in its last part, is for both build gates, which read Amendments 1 and 2. By the facts script, every call of the worker into the main checkout, over its three rounds, was a Bash call whose working folder was the main checkout.
