# The reload keys: the words commit cec23ae5 (F1 to F3 of the narrow read), the worker's report

*Filed by the custodian. The worker (Sonnet, by its agent definition; by the facts script its first call was at 2026-12-13T17:00:36.312Z and its last at 2026-12-13T17:04:37.597Z, on claude-sonnet-5-5 alone, its calls Bash 36, Read 4, Write 2, SubagentHandback 1; the 18 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it) made the one words commit of ADV-2026-12-13-22 item 3 (`state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-22-the-reload-keys-the-three-cannot-say-clauses-a-follow-up-read-then-one-words-commit-then-the-series.md`) by the custodian's script: F1 to F3 of the narrow read at 1726a584, the off-arm script's header comment and its README entry, no line that runs. Received before 2026-12-13T17:06:18Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (2862 bytes, sha256 8da394a77b5958f4a2ed65056a2e735505f347336b3503da9e68753a9d7a30a7). The custodian read by git the branch's head on origin, its parent 1726a584, the numstat (2 2 on the README, 4 3 on the script) and each file's bytes against the script's expected sizes and hashes. Nothing is changed. The draft PR is #410.*

---

KEYS WORDS AT cec23ae57b273419b2700da8782b880a4a651f6e: F1 F2 F3 applied; numstat README 2 2, script 4 3; node --check rc 0; verify-cites rc 0; published — cut/reload-asking-first-or-off-in-the-installed-build

Step outputs, as run:
1. sha256sum: apply.mjs b742831493c73181a09844678453d000749fa4d3ed4078a71fea3e66db78726c; WORDS.json 3151a99e5ce998ed9d0ea6e9c3ad5a35b1b7f5944b5bb362584362d4ad524e7d; EXPECTED.txt 46cc1d047226281a46db2c91120f05f961881e057c040ad091c5c83677840803; rc=0. stat sizes: 2562, 2082, 308; rc=0. All match.
2. Read both files in full (statements below).
3. rev-parse HEAD: 1726a5848e75558ebf62fa76d96bb3e5b538f33d rc=0. status --porcelain: empty, rc=0. ls-remote: 1726a5848e75558ebf62fa76d96bb3e5b538f33d refs/heads/cut/reload-asking-first-or-off-in-the-installed-build, rc=0.
4. dry: "F1: ...README.md: old 1 line(s) -> new 1 line(s)" / "F2 header: ...webview-chrome-off.mjs: old 2 -> new 3" / "F2 README: old 1 -> new 1" / "F3: old 1 -> new 1" / "after ...README.md: 137900 B, sha256 c3dbb12f...c9786: MATCH" / "after ...webview-chrome-off.mjs: 7642 B, sha256 40e410a2...1ccc: MATCH" / "DRY: nothing written" / rc=0.
5. real: the same lines, then "WRITTEN", rc=0.
6. diff --numstat: "2	2	frontends/shell/e2e/README.md" and "4	3	frontends/shell/e2e/webview-chrome-off.mjs"; rc=0.
7. node --check: rc=0.
8. verify-cites rc=0 (I ran it twice; the first output was truncated, so I re-ran it to a log in D:/wt-data/keys-words-1213/w/cites.txt). Last line: "verify:cites PASS — every rooted (in-tree) path:line reference across 5256 file(s) resolves. (310 loose reference(s) advised above.)"
9. mkdir rc=0; msg.txt written with the Write tool, three lines, the second empty.
10. add rc=0; commit rc=0. show --stat: "cec23ae57b273419b2700da8782b880a4a651f6e" / parent "1726a5848e75558ebf62fa76d96bb3e5b538f33d" / README.md 4 changes, webview-chrome-off.mjs 7 changes, "2 files changed, 6 insertions(+), 5 deletions(-)", rc=0. status --porcelain: empty, rc=0.
11. push -q: no output. ls-remote: "cec23ae57b273419b2700da8782b880a4a651f6e	refs/heads/cut/reload-asking-first-or-off-in-the-installed-build", rc=0.

Step 2 statements:
- Both entries for webview-chrome-off.mjs (F2 header, F3) have old and new text made only of lines that start with `// `, and apply.mjs line 22 also enforces this for any .mjs entry.
- The two README entries (F1, F2 README) are prose of the "Webview chrome line, the off arm" entry: F1 rewrites its "What it proves" paragraph, and F2 README rewrites its sentence on stopping the app and printing PASS or FAIL lines. I read this from the entry text in WORDS.json. I did not open the README to check the heading.

Departures: one. In step 8 I re-ran verify-cites with its output sent to a log file to get rc and the last line, because the first call's output was truncated. Otherwise none.

No call was refused.
