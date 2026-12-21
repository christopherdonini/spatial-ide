N-1 BUILD: PUBLISHED 7c82ff311968fc378c43483cd55acc523d7a416d; byte check heading EQUAL text EQUAL; verify-mutation exit 0; cites exit 0; test-claims exit 0; floors held yes

I did the work in D:/wt/n1-build and made one commit, `7c82ff311968fc378c43483cd55acc523d7a416d`. Its subject is `docs: item 89's text follows fence X2 of ADV-2026-12-21-24, its comment takes the architect's paragraph, the doubled parentheses take the reviewer's D-1 words (n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for)`. It has the standard trailer, and the `-s` sign-off is the harness's.

**Starting state.** After `git fetch origin`, HEAD was d7872a71 with an empty porcelain, and both floors were above. Commit 07ee2209 exists locally.

**Push and end state**
- The push ran in its own call, with no output, and exited 0.
- `ls-remote` printed `7c82ff311968fc378c43483cd55acc523d7a416d	refs/heads/cut/n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for`.
- The local HEAD is the same hash and the porcelain is empty.
- Both floors were above before and after.
- I did not touch the pull request.

## The commit's diff

`git diff --stat`: `KNOWN-LIMITATIONS.md | 4 ++--` and `frontends/shell/src/App.tsx | 2 +-`, 3 insertions and 3 deletions in total. `--numstat`: KNOWN-LIMITATIONS.md 2/2, App.tsx 1/1. Item 89's heading line is untouched. The `-U0` diff, in the order printed:

````
@@ -639,2 +639,2 @@ (KNOWN-LIMITATIONS.md: item 89's text line and comment line)
- text line: the old fence X text. It ends "… The other file has to finish opening during the one call that Recover makes, so this is rare. The dropped reply, in the order where …" and says "the app drops the reply: the offered changes are applied to neither file, and nothing says so … but its offered changes count as recovered: …"
+ text line: fence X2 of ADV-2026-12-21-24, byte for byte (1443 bytes plus its line feed): "Opening a project can offer its unsaved changes back, with Recover. The offer does not enable Recover while another file is opening. The loss is still possible where the offer cannot show the other open in time: it was started an instant before Recover's click, it was still waiting for an answer to the question an open asks about an export, or it was started after the click. If that file is on the map before Recover's reply arrives, the offered changes are applied to neither file. Where the kernel had by then counted them as recovered, the app drops the reply and nothing says so: they are not offered again when the project is opened again in that run, and they are removed when the app is closed normally. Where the app had closed the project before the kernel took the record, Recover is refused instead: the refusal goes to an offer that is no longer shown, one line is written to the session log, and the changes are offered again when the project is next opened. The project's own file is not touched in either case. If the other open is refused or cancelled, or the file reaches the map only after the reply, nothing is lost. The other file has to finish opening during the one call that Recover makes; how often that happens is not measured. The dropped reply, in the order where the other file is opened after the click, and what then becomes of the offered changes are observed by test; the other orders are read from the code."
- comment line: the line before this commit (the one in commit f716a6f0).
+ comment line: the same line with two insertions:
    (1) directly after "ruled in ADV-2026-12-21-15 item 4 (state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-15-the-fix-for-n-1-the-architects-second-read-finding-taken-the-forms-commit-and-the-words-of-item-89.md)":
        ", with its text corrected by fence X2 of ADV-2026-12-21-24 (state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-24-n-1-both-build-gates-taken-fence-x2-replaces-fence-x-and-the-reviewers-words-for-the-parentheses.md)"
    (2) directly before the closing " -->": one space, then the architect's paragraph (its `> ` removed):
        "Not covered, AUTONOMY section 31: in the same window the reply can be a refusal. When the page's close of the project's open (the close effect over selectClosable in frontends/shell/src/App.tsx, once another open is admitted) reaches the kernel before recover_session binds the record, StepRecorder::adopt_bound in kernel/src/recovery.rs refuses (its catalog check or bindable fails, or StepRecorder::push returns false); handleRecovered is not called, RecoveryOffer's recover passes the refusal to an offer no longer shown, admitRecovered in frontends/shell/src/project/RecoveryOffer.tsx writes one recover-refused session-log line, and the record is not bound, so it is offered again at the project's next reopen in the run. The item's clause that the offered changes count as recovered holds for every reply the kernel gave after binding the record."
@@ -1323 +1323 @@ (App.tsx, the handleRecovered doc comment, one line)
-   * … and the offer does not enable Recover while an open is in flight (`openInFlight`) (the filter becomes the view's active filter as in the other arm, …
+   * … and the offer does not enable Recover while an open is in flight (`openInFlight`); where they apply (the filter becomes the view's active filter as in the other arm, …
````

I abbreviated the old text line, the unchanged middle of the comment and the unchanged remainder of the App.tsx doc comment line, because they are very long. The `+` text line and both inserted strings are complete. The unabbreviated `git show HEAD -U0` output was seen in full when I made this report.

## The step-2 script (whole) and its output

The script is `D:/wt-data/n1-build/w/w-43-gates-changes.mjs`. I edited it once, before its single run: a `sed` changed the paragraph check so it fails only on a closing `-->` and merely prints whether a double hyphen occurs. The first draft would have failed on any `--` in the paragraph, which the brief did not require. The script file is whole in the folder. In outline it:
- takes fence X2 from `git show 07ee2209:<ruling -24>` by its markers (the line after `Fence X2:`, between the "````text" line and the "````" line) and checks its bytes and sha256 against the stated figures;
- takes fence X from the -15 ruling;
- takes the one `> Not covered, AUTONOMY section 31: ` line of the architect's report;
- checks OLD and NEW as whole lines inside finding D-1 of the reviewer's report (between "**D-1." and "**Notes, none blocking");
- checks each old text occurs exactly once;
- writes the three replacements only if every check passed.

Its output, with each line printed from its comparison:
```
PASS fence X2 figures found: Fence X2: one line, 1444 bytes with its line feed, sha256 2a1b210495e8c508d743ce
PASS fence X2 markers: one line between them: open true, close true, lines between 1
PASS fence X2 bytes: 1444 against stated 1444
PASS fence X2 sha256: 2a1b210495e8c508d743ce8db7eca50571cee3bcd4fb380f0f3f99f58219d142 against stated 2a1b210495e8c508d743ce8db7eca50571cee3bcd4fb380f0f3f99f58219d142
PASS ruling -15 has two fences: 2
PASS architect's paragraph: exactly one line begins as ordered: 1 line(s)
PASS paragraph holds no closing-comment marker: contains the two-hyphen string: false
PASS D-1 holds OLD text once: 1 as a whole line
PASS D-1 holds NEW text once: 1 as a whole line
PASS KNOWN-LIMITATIONS.md holds no CR:
PASS item 89's text line (fence X) occurs once in KNOWN-LIMITATIONS.md: 1
PASS comment anchor occurs once in KNOWN-LIMITATIONS.md: 1
PASS the comment line begins '    <!-- ' and ends ' -->': line index 639
PASS the comment line is the one after the text line:
PASS App.tsx holds OLD text once: 1
PASS App.tsx holds no CR:
written: KNOWN-LIMITATIONS.md (text line and comment line), frontends/shell/src/App.tsx (one replacement)
exit=0
```

## Byte check and the three checks

The byte check copy is `w-46-bytecheck-x2.mjs`, made by `w-45-mkcopy.mjs` from `w-29-bytecheck.mjs`. It adds 6 lines that read fence X2 from `git show 07ee2209:<ruling -24>`, and `diff` shows nothing else changed. Fence H comes from the -15 ruling. I ran it once.
```
item 89 spans 2 lines before its comment; text lines: 1
heading: EQUAL (138 bytes against 138)
text: EQUAL (1443 bytes against 1443)
exit=0
```
The checks ran from the worktree's root, each in the foreground with its log in D:/wt-data/n1-build/w (w-47 to w-49):
```
verify:mutation PASS — all 4 new test(s) have a recorded mutation naming them.
exit=0
verify:cites PASS — every rooted (in-tree) path:line reference across 6178 file(s) resolves. (325 loose reference(s) advised above.)
exit=0
verify:test-claims PASS — all 1384 claimed test(s) across 397 file(s) exist or are planned, superseded or withdrawn (18 planned, 65 superseded, 17 withdrawn, advisory).
exit=0
```
Verify-cites ran under `timeout 600`.

## Points to know
- I took the architect's paragraph by its first-two-characters rule, and it appears in the comment after the item's last sentence. The comment now ends with that paragraph; "as the item says." is followed by one space and the paragraph.
- The text line is 1443 bytes without its line feed, matching the stated 1444 with it.
- No test was run this round, because the commit changes only a KNOWN-LIMITATIONS.md item and one comment line in App.tsx; the brief orders none. The last test run, the two files at d7872a71, was 29 of 29 passed.
- The PR body, by the ruling, should list the two comment changes (the architect's paragraph and the -24 reference) as the advisor's and the architect's, and D-1's words as the reviewer's. I left the pull request alone, as ordered.
- The report paths named in the briefs for the earlier rounds are the ones the custodian files; I wrote none of them.

REPORT PATH: state/consults/gates/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-build-worker-report-4.md

No call was refused.

---

The custodian's note, not the worker's words: the branch's head on the remote was read by git ls-remote at filing and equals the head this report gives. At that head, by the custodian's own comparison, item 89's heading is unchanged, its text line is four spaces and fence X2 of ADV-2026-12-21-24, and the only other line of KNOWN-LIMITATIONS.md that differs from d7872a71 is item 89's comment line. The worker's last point names the authors of the words naming ADV-2026-12-21-24 wrongly: they are the custodian's, as the resume message said, and the pull request's body says so. By the facts script, every call of the worker into the main checkout, over its four rounds, was a Bash call whose working folder was the main checkout.
