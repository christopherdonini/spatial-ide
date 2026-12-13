# The reload keys: the round at 7d0ce1df (Amendment 22's script, KE-2, the words, four mutation patches), the worker's report

*Filed by the custodian. The worker (by the facts script, claude-sonnet-5-5 (61); its records 2026-12-13T16:00:30Z to 2026-12-13T16:21:17Z; its 34 calls matched to the main checkout are by the tool's working directory alone, none names a path there) made the round under Amendment 22 of the form and ADV-2026-12-13-15 items 1 and 3 to 5. Its one hand-back was saved by the Write tool with the harness indent removed (4323 bytes, sha256 6dee2a274ea8748c4d519f5280126b5714fe303120f6491e0795c315485da7df), below the rule, unchanged. The custodian read the two run logs' last lines (rc=0 each) and the branch's head on origin (1726a5848e75558ebf62fa76d96bb3e5b538f33d) and its three commits by git.*

---

KEYS ROUND AT 7d0ce1df: PUBLISHED 1726a5848e75558ebf62fa76d96bb3e5b538f33d; script 5a68d2d3b726b3d260750045766ccd918178975d; ke2 3ae0352608d0e40bfb91ea73326e61deec948bd7; words 1726a5848e75558ebf62fa76d96bb3e5b538f33d; four patches apply; verify exit 0; cargo test exit 0; cite check exit 0

Not written: the report file named by REPORT PATH. The brief says to write no report file, so this message is the report. All files below are under D:/wt-data/keys-round-1213/w/.

- **Step 1:** HEAD was L, the porcelain was empty, the branch was right, and ls-remote printed L. Disk: C: 43839 MB free, D: 232350 MB free. The ref file measured 408 bytes with the matching sha256.
- **node --check:** exit 0 on the new script (r-03) and exit 0 on the suite (r-06).
- **KE-2 script (r-05):** the counts were comment 1, fn 1, doc 1, call 1, launch 1 and readme 1.
- **Words script (r-08):**
  - Every count was 1: the ten L-lines, the italic Old, the anchor, the last-bullet Old, `<date>`, `<path>`, KL comment Old and WC DOC-1 Old.
  - The date was 2026-12-13.
  - ADR a10a0ade2640c19d72bd61b9bcbf75af17b65b5478e000a3f10c9a3ee88a21c4, 45580 bytes: MATCH.
  - KL 214d3f7fa3ea720762043ab80814204f585037bf241cc54648ca107afbf0cdb8, 323942 bytes: MATCH.
  - WC d50775b0765f5e45d73a8d7ffc0097390008a68e713cd96532499b60542428af, 16110 bytes: MATCH.
  - The read-back of the files on disk (r-08b) gave the same hashes and sizes.
  - Numstat: KL 3 3, ADR 31 0, WC 1 1, matching WORDS-EXPECTED.txt.
- **Commits:** script 5a68d2d3, ke2 3ae03526, words 1726a584.
- **Patches (all outside the repo, each reverted, porcelain empty after each; `apply --check` rc=0 for all four, r-09b-check.txt):**

| Patch | Size (bytes) |
|---|---|
| M-OFF | 776 |
| M-STAMP | 774 |
| M-CHORD | 592 |
| M-KE2 | 724 |

- **Count against B (r-10):** 754 insertions and 4 deletions, 758 in all, across 11 files. That includes the branch's earlier commits: Cargo.toml, Cargo.lock, lib.rs, webview_chrome.rs, cfg-boundary.test.mjs and verify-cites-shortened-target.json. I made no change to those, and nothing stops on the count.
- **Cite check:** rc=0. Last line: "verify:cites PASS — every rooted (in-tree) path:line reference across 5256 file(s) resolves. (310 loose reference(s) advised above.)"
- **verify:** rc=0 (r-12-verify.log).
  - Vitest: "Test Files 141 passed (141)", "Tests 1758 passed (1758)".
  - Other suites: "== 76 passed, 0 failed ==", "== 30 passed, 0 failed ==", and node tests "tests 23 pass 23 fail 0".
- **cargo test:** rc=0 (r-13-cargo.log). The result lines were:
  - ok. 129 passed; 0 failed
  - ok. 0 passed; 0 failed
  - ok. 2 passed; 0 failed
  - ok. 0 passed; 0 failed
- **Porcelain:** empty after verify and after cargo test.
- **ls-remote:** `1726a5848e75558ebf62fa76d96bb3e5b538f33d	refs/heads/cut/reload-asking-first-or-off-in-the-installed-build`

**Files I wrote:**
- In the repo: frontends/shell/e2e/webview-chrome-off.mjs, plus edits to frontends/shell/e2e/README.md, frontends/shell/e2e/source-watch-idle.mjs, docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md, KNOWN-LIMITATIONS.md and frontends/shell/src-tauri/src/webview_chrome.rs.
- In my folder: r-01 to r-13 logs and scripts, r-02-readme-add.txt, r-09-mut.mjs, r-msg-1 to r-msg-3, r-m1-hold.txt, r-m2-hold.txt and the four .patch files.

**Departures:**
- The README entry's "what it proves" sentence is my own wording, since no ruling gives one.
- In webview-chrome-off.mjs, an app already on the CDP port prints VOID and exits 2 rather than counting as a FAIL.
- In KE-2, `webviewChromeLines(launchSecond)` lists the log folder itself instead of calling `newestSessionLog`. That function opens the file, and the brief says it stays byte for byte. I added a sentence to the function's doc comment.
- My first words-script run hit two defects of mine and wrote nothing. `execSync("date")` ran the Windows `date` command, so I used `execFileSync`. The DOC-1 Old and New carried the Markdown padding spaces of the double backticks, so I strip one space each side. The third run matched the expected hashes.
- The script file was reported as changed on disk before the third words-script run. That was my own edit of the date call.
- The hold wait for verify showed MACHINE_WAITING lines for another holder before my hold started.

No call was refused.
