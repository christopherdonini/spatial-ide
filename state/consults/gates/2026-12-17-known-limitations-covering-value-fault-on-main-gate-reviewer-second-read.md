KL90 MAIN AT afb08ba6, REVIEWER SECOND READ: PASS; numstat 1/1 yes; Old once, New once, nothing else yes; item equals the -15 fence yes; comment 4556 bytes sha256 33de06a55b0b; verify-cites rc 0; from git alone yes; cut/known-limitations-covering-value-fault-on-main @ afb08ba6a6fd658c05fe3e609932f92e82b413af

This read rests on git objects and on runs I made myself. I took no fact from the worker's report of the second commit and did not open it. I read no transcript, no file under a temp folder and no background task's output file.

## Check 1: the head
- `git -C D:/wt/kl90-main rev-parse HEAD` gave afb08ba6a6fd658c05fe3e609932f92e82b413af (rc 0).
- `git -C D:/wt/kl90-main status --porcelain` printed nothing (rc 0).
- `git -C D:/wt/kl90-main ls-remote origin cut/known-limitations-covering-value-fault-on-main` gave afb08ba6a6fd658c05fe3e609932f92e82b413af on refs/heads/cut/known-limitations-covering-value-fault-on-main (rc 0).
- `git -C D:/wt/kl90-main log --format=%H%x20%P -3` (rc 0) showed:
  - afb08ba6, whose parent is 0a7857d17631f9d2469ba3a630564fde5708c8df;
  - 0a7857d1, whose parent is 0b1d7ee75bf80fec8041bffb2a9282926870c24c (the base);
  - 0b1d7ee7, whose parent is 26ae2595.
- Over the base, `git -C D:/wt/kl90-main diff --numstat 0b1d7ee75bf80fec8041bffb2a9282926870c24c afb08ba6a6fd658c05fe3e609932f92e82b413af` gave `5 0 KNOWN-LIMITATIONS.md` and nothing else (rc 0).

## Check 2: the second commit alone
- `git -C D:/wt/kl90-main diff --numstat 0a7857d17631f9d2469ba3a630564fde5708c8df afb08ba6a6fd658c05fe3e609932f92e82b413af` gave `1 1 KNOWN-LIMITATIONS.md` and nothing else (rc 0).
- I read the full diff of that commit (`git diff` over the same pair, rc 0). It has one hunk, which replaces the comment line, the file's last line.
- The only difference between the removed and the added line is that the tail `; whether it carries one is the human's (ADV-2026-12-16-02 item 4).` became `.`. My script in check 3 proves this byte for byte.

## Check 3: my script
The script is D:/wt-data/kl90-main-1217/r2/check90.mjs, 4809 bytes, sha256 1c6839939673b6cc87e6ad0ece0cb4860199b7dbe4931f2d6814ab7f37058e65.
- I wrote it with one command: a here-document with a quoted delimiter (`<<'EOF_SCRIPT'`), every character plain (rc 0).
- I took its size with `stat -c %s` and its hash with `sha256sum` (rc 0).
- It reads git objects only, through `git -C D:/wt/kl90-main show <rev>:<path>`.
- I ran it as `node D:/wt-data/kl90-main-1217/r2/check90.mjs > D:/wt-data/kl90-main-1217/r2/check90.out 2>&1`, rc 0. The last line of its output is `ALL-OK`.

What it established:
- **The Old and the New, parsed from the text of -18 item 1** at main b27b3eab:
  - Old, verbatim: `for main, with no fix either; whether it carries one is the human's (ADV-2026-12-16-02 item 4).` It is 95 bytes, sha256 e901af3a05330805a19aabd54ff6ce00f6fedcd761c72e2a451c7d0342fd2678.
  - New, verbatim: `for main, with no fix either.` It is 29 bytes, sha256 5e26b3403281aef200700d67a8a6212f8515cad8f599c347feecdbb283ab9fb2.
- **The file:**
  - At 0a7857d1 it is 336611 bytes, sha256 6de59e0f…ee3c2. At afb08ba6 it is 336545 bytes, sha256 e3076819…1431. The difference is 66 bytes, which is 95 minus 29.
  - The Old occurs once at 0a7857d1 and zero times at afb08ba6.
  - The file at afb08ba6 equals the file at 0a7857d1 with the Old replaced by the New once, byte for byte, and nothing else: OK.
  - The file at afb08ba6 holds no CR byte and ends with LF.
- **The comment (the file's last line):**
  - It starts with four spaces and `<!--` and ends with `-->`. It holds `<!--` once and `-->` once.
  - It holds the New once and the Old nowhere.
  - **It is 4556 bytes, sha256 33de06a55b0b5d8317ab2103efdde43c120b3750836fb62a5f51ea3a8d0f587d** (without its LF). With its LF it is 4557 bytes, sha256 8833ef87abd5ad4b2f843765bfdb55a0ee16d549e51d8f5a2b469d7b12dbe503.
  - This fits my attempt-1 figure of 4622 bytes minus 66. It also fits the 4556 bytes that -22 states.
- **The item:**
  - The three lines before the comment are 2758 bytes, sha256 ba46c171effeb56a61d786e314c37a0cde07016490f85942d929d7e9a100c4ca. The first of them starts with `90. `.
  - The -15 ruling has exactly one line that is exactly four backticks followed by `text`. The text between it and the next line of four backticks is 3 lines, 2758 bytes, with the same sha256.
  - The item equals that fence text byte for byte, and its hash equals the hash ruled in -15 item 3.
  - The item at 0a7857d1 equals the item at afb08ba6, so the three lines are untouched, as -18 item 3 orders.

## Check 4: the repository's text checks at afb08ba6
Both scripts resolve the repository root from their own location (`REPO_ROOT` from `import.meta.url` in each), so running them by full path checks the worktree. I confirmed this by `git grep` (rc 0).

- **verify-cites:**
  - Command: `node D:/wt/kl90-main/scripts/plan/verify-cites.mjs > D:/wt-data/kl90-main-1217/r2/verify-cites.out 2>&1`, run in the foreground with a 600000 ms limit.
  - **rc 0.** The log is 310 lines.
  - Last line, verbatim: `verify:cites PASS — every rooted (in-tree) path:line reference across 5627 file(s) resolves. (308 loose reference(s) advised above.)`
  - Two advisory lines name a KNOWN-LIMITATIONS path. Both sit in older files under state/consults/gates/ and cite paths that do not exist. Neither is in KNOWN-LIMITATIONS.md itself, so the piece does not touch them.
- **verify-quotes** (the file exists):
  - Command: `node D:/wt/kl90-main/scripts/plan/verify-quotes.mjs > D:/wt-data/kl90-main-1217/r2/verify-quotes.out 2>&1`, given the 600000 ms limit.
  - The tool moved the call to the background after 180 s. As ADV-2026-12-17-22 item 5 directs, I waited for the task's notice (status completed) and then read only my own log. The log is 39 lines.
  - Last line, verbatim: `verify:quotes PASS — 399 checked, 367 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 982 ruling cites resolved, 0 ruling-cite errors.`
  - `grep -c KNOWN-LIMITATIONS` on that log gives 0.
  - **I did not observe the node process's exit code.** My `echo rc` went to the task's output file, which I did not open. The notice's exit code 0 belongs to the call's last command, an echo.
  - Reading `main` in scripts/plan/verify-quotes.mjs at afb08ba6: the PASS branch returns without setting `process.exitCode`, and only the FAIL branch and the catch set it to 1. So a PASS last line implies rc 0. That is inferred from the code, not observed.

## Check 5: D1 against the item
- **The clause D1 found untrue of main is gone.** The comment now ends that sentence `…under ADV-2026-12-16-02 part B item 4 and ADV-2026-12-16-03 item 10, for main, with no fix either.`
- "for main, with no fix either" stays true of main. The code at afb08ba6 is the base's code, since the only file changed over the base is KNOWN-LIMITATIONS.md. At the base, the area arm of `Dataset::build_sql` in engine/src/stream.rs is the four bare comparisons, as I signed in attempt 1.
- **No clause still speaks of a choice that is the human's.** "human" occurs twice in the comment, by grep -o (rc 0): `human's delegation of` and `human's words, ruled`. Both are about authorship of the wording, and both are true.
- The only ADV-2026-12-16-02 cite left is "part B item 4", in the history clause I signed true in attempt 1 (sign 5).
- A scan for `whether`, `decid`, `choice` and `carries one` finds only the two not-covered clauses (pan or zoom; v0.1.0). Neither speaks of a choice.
- The item's three lines are unchanged, so my attempt-1 signs on the item (22 of 22) stand. The comment's other 38 clauses are byte-unchanged, so they stand.

## Check 6: posture
- docs/09: changes nothing.
- ADR-019/020: changes nothing.
- Page calls: changes nothing.
- Integration binary: the change reaches none. Over the base it is KNOWN-LIMITATIONS.md alone, 5 lines added and 0 removed.
- From ADV-2026-11-27-39 item 3, verbatim, the piece changes nothing else of the security posture: "no network access, no listening socket, no change to how the data plane admits a consumer, no file under `capabilities/`, no dependency." That holds. The diff over the base is one Markdown file.

## Findings
**Correctness:** none.
**Evidence:** none.
**Documentation (must fix before the merge):** none. D1 is discharged by afb08ba6. Check 3 is the proof: the Old is replaced by the New once, nothing else changed, and the comment holds the Old nowhere.

Observations, not findings, none of which blocks:
1. The exit code of verify-quotes was not observed by me (check 4). Its PASS line and `main` in scripts/plan/verify-quotes.mjs imply rc 0. If the custodian wants an observed exit code, it needs a run that stays in the foreground. Mine moved to the background at 180 s despite the 600000 ms limit.
2. The comment is 4556 bytes, sha256 33de06a55b0b5d8317ab2103efdde43c120b3750836fb62a5f51ea3a8d0f587d. Any record of the piece should carry these figures, which replace attempt 1's 4622 bytes, sha256 8bad75e868a5….

## Files read
- state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-18-item-90-on-main-d1-taken-in-the-reviewers-words-one-more-commit-by-script-the-reviewers-second-read.md, whole, at main b27b3eab.
- state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-22-item-90s-second-commit-stands-the-workers-conduct-one-finding-of-process-the-reviewers-second-read-from-git-alone.md, whole, at b27b3eab.
- state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-15-item-90-for-main-whole-the-dialog-clause-for-main-the-comment-changed-only-in-the-architects-clauses.md, whole, at b27b3eab (item 3 is the binding part).
- state/consults/gates/2026-12-17-known-limitations-covering-value-fault-on-main-gate-reviewer.md, at b27b3eab: the header, section "The signs" through "Check 5", and section "Findings".
- KNOWN-LIMITATIONS.md at 0a7857d1 and afb08ba6: the diff whole, plus the last line read by the script and by grep.
- scripts/plan/verify-cites.mjs and scripts/plan/verify-quotes.mjs: the root resolution by `git grep`, and the end of `main` plus the entry block in verify-quotes.mjs at afb08ba6.
- My own logs under D:/wt-data/kl90-main-1217/r2/: check90.out, verify-cites.out and verify-quotes.out.

REPORT PATH: state/consults/gates/2026-12-17-known-limitations-covering-value-fault-on-main-gate-reviewer-second-read.md

No call was refused.
