# Finding D's shell half: the comment-words worker's report (commit 3e94e668 pushed: three comment lines in two files, each copied by script from its build-gate report; no gate read)

*Filed by the custodian through a script from the final message of a worker (Sonnet), asked under ADV-2026-12-07-15 items 3 to 5 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-15-g3-a-map-of-size-0-way-a-pr-397s-comment-words-and-pr-363-first.md`); by the facts script its first call was at 2026-12-07T05:46:36.921Z and its last at 2026-12-07T05:47:15.932Z, on claude-sonnet-5-5 alone, its calls Bash 14, Write 4, SubagentHandback 1; the 7 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-07T05:47:40Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (3548 bytes, sha256 b3d9705a172cf32a2b9d6e5b15db1ceec4af99efe5e8127ca444cf89c10b25a5). Nothing is changed.*

---

FD COMMENT WORDS: PUSHED 3e94e6686c4288d7a35c3a1e59ec5e7d5398e26c

Step 1: HEAD was 8e90e4cd6b34c4a24daff7cec76f063ac5fe0da8 and the porcelain was empty. Report sizes and sha256 both matched (15799 and 19112 bytes). D:/wt-data/fd-build/cw did not exist beforehand, and I made it.

Step 2: I wrote D:/wt-data/fd-build/cw/cw-01-apply.mjs, and `node --check` passed. I ran it from D:/wt/fdshell. It exited 0 and wrote cw-02-apply.txt. Its printed output, verbatim:
frontends/shell/src/admission/RefusalBlock.tsx: Old 1 -> 0, New 0 -> 1, bytes Old 74 New 122
frontends/shell/src/admission/RefusalBlock.tsx: Old 1 -> 0, New 0 -> 1, bytes Old 43 New 79
frontends/shell/src/admission/RefusalBlock.test.tsx: Old 1 -> 0, New 0 -> 1, bytes Old 166 New 220

Step 3: `git diff --numstat` listed only the two targets: RefusalBlock.test.tsx (1 added, 1 removed) and RefusalBlock.tsx (2 added, 2 removed). I wrote `git diff -U0` to cw-03-diff.txt. Every removed and added line is a comment line, and a grep for non-comment lines found none. I ran no test, build, typecheck or npm command. The diff, verbatim:
```
diff --git a/frontends/shell/src/admission/RefusalBlock.test.tsx b/frontends/shell/src/admission/RefusalBlock.test.tsx
@@ -137 +137 @@ describe("RefusalBlock at an open (finding D's shell half; S-1, S-1b, S-4)", ()
-  /** The `engine.source_coverage_lost` refusal the kernel builds before admission: the code and message from the kernel's pinned bytes, split at the first ": "; no fields. */
+  /** An `engine.source_coverage_lost` refusal: the code and message from the kernel's pinned bytes of the refusal a `viewport_query` gets after admission, split at the first ": "; no fields. The decision reads the code alone. */
diff --git a/frontends/shell/src/admission/RefusalBlock.tsx b/frontends/shell/src/admission/RefusalBlock.tsx
@@ -31 +31 @@
- * `SESSION_ENDED_GUIDANCE_CODES`: a refused open mints no session, so a line that speaks of an admitted session that has ended is untrue there.
+ * `SESSION_ENDED_GUIDANCE_CODES`: an open refused with one of these codes is refused before its session is minted, so a line that speaks of an admitted session that has ended is untrue there.
@@ -60 +60 @@
-/** The codes whose guidance speaks of an admitted session that has ended: withheld at an open, where none was minted. */
+/** The codes whose guidance speaks of an admitted session that has ended: withheld at an open, which refuses with these codes before a session is minted. */
```

Step 4: I wrote cw-04-msg.txt with the four lines as given. I staged the two files and ran `git commit -s -q -F`, which exited 0. The porcelain was empty afterwards. The commit is 3e94e6686c4288d7a35c3a1e59ec5e7d5398e26c, with subject "docs: shell: the refusal block's comment words as the two build gates give them (finding D; ADV-2026-12-07-15 items 3 to 5)". It names only RefusalBlock.tsx (4 lines changed) and RefusalBlock.test.tsx (2 lines changed).

Step 5: I pushed with a plain `git push` in its own call, which exited 0. The ls-remote line:
3e94e6686c4288d7a35c3a1e59ec5e7d5398e26c	refs/heads/cut/finding-d-shell-half-refusal-guidance-true-at-an-open

Files read: the two reports (their sizes and hashes, plus the six numbered lines, read by the script), the two target files in D:/wt/fdshell (read by the script), and cw-02-apply.txt and cw-03-diff.txt (my own output). I departed from the brief nowhere.

REPORT PATH: state/consults/2026-12-07-finding-d-shell-half-refusal-guidance-true-at-an-open-comment-words-worker-report.md

No call was refused.
