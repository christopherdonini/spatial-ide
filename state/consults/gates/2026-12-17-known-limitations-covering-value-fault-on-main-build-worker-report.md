KL90 MAIN BUILD: pushed; base 0b1d7ee7; head 0a7857d1; numstat 5/0 yes; item 2758 bytes yes; comment 4622 bytes sha256 8bad75e868a5; symbols found 35 of 35 (plus 4 state/ paths present, Cargo.lock duckdb 1.10505.0); verify-cites rc 0

Steps (all foreground, rc 0 unless noted; logs under D:/wt-data/kl90-main-1217/w/):
1. w-01-start.log: HEAD = base, porcelain empty, df: C: 98708M free, D: 189553M free.
2. w-02-item.mjs: item 2758 bytes, sha ba46c171...c4ca, 3 lines, starts `90. **`; base ends with newline; last item 87; no 88-99. Item text saved to w-02-item.txt.
3. w-03-comment.mjs: -12's second fence is 4472 bytes, sha fc6a0420...7ee7e, one line. Eight pairs applied, each Old found exactly once. New comment is 4622 bytes, sha256 8bad75e868a5b20ca32445084d1cf5320a2fbc2f6b914619e3dc96002631ea67. It has no "branch" word left and no email, profile path or placeholder. The probe commit e6f0d361 is an ancestor of the base. Pairs are in w-03-comment.log; new comment in w-03-comment.txt.
   w-04-symbols.sh -> w-04-symbols.log: every symbol was counted with `git grep -c -F`, each count >0 and rc 0 (a few words checked loosely: "fn open", "Rows", "evict", "fn all", "fn viewport").
4. w-05-append.mjs: base + "\n" + item + "\n" + comment + "\n"; 336611 bytes.
5. w-06-checks.log: `git diff --numstat` gives `5 0 KNOWN-LIMITATIONS.md` (rc 0). w-07-verify.mjs: file equals expected byte for byte, item once, comment once; item 2758 ba46c171...; comment 4622 8bad75e8...; file 336611 sha 6de59e0fefc742f9f8ad05841f90c7b10fe1b06e7a0fd0c49c4704d8dc8ee3c2 (rc 0). verify-cites last line: "verify:cites PASS — every rooted (in-tree) path:line reference across 5627 file(s) resolves. (308 loose reference(s) advised above.)", rc 0.
6. Commit 0a7857d17631f9d2469ba3a630564fde5708c8df, `-s`, message from w-08-message.txt; 1 file, 5 insertions.
7. Push in its own call, rc 0. w-09-end.log: HEAD = ls-remote = 0a7857d17631f9d2469ba3a630564fde5708c8df; porcelain empty; df C: 98699M, D: 189552M.

Comment pairs (verbatim, byte-copied by script into w-03-comment.log):
1. Old: for this branch with no fix; whether it carries one is the human's (ADV-2026-12-16-02 item 4).
   New: for main, with no fix either; whether it carries one is the human's (ADV-2026-12-16-02 item 4).
2. Old: The number is the last, so that no other number moves.
   New: The number is 90, after item 87, the last item on main at 0b1d7ee75bf80fec8041bffb2a9282926870c24c; numbers 88 and 89 are placed for other pieces, and this item enters neither.
3. Old: Where this branch's code does each clause, at 25ab5a28f87d6a529e30da18e5347ed38aad0066, by symbol:
   New: Where main's code does each clause, at 0b1d7ee75bf80fec8041bffb2a9282926870c24c, by symbol:
4. Old: The same clause, the same three plans and the same open checks are on main at 069d5944b975b22b2886967f54758f184296d7fa, and Cargo.lock pins duckdb 1.10505.0 on both.
   New: The same clause, the same three plans and the same open checks are in that code, and Cargo.lock pins duckdb 1.10505.0 at that commit.
5. Old: The sentence on item 8 is the advisor's reading of that item as it stands on this branch.
   New: The sentence on item 8 is the advisor's reading of that item as it stands on main.
6. Old: the probe ran on main, not on this branch;
   New: the probe ran on main at e6f0d36110f50acb81f06ec2f70f9d0aa155db44, an earlier commit, not at 0b1d7ee75bf80fec8041bffb2a9282926870c24c;
7. Old: (a leading space, then) The drafts, consults and directives this comment names are on main and not in this branch's tree or history.
   New: (empty, the span removed)
8. Old: corrected in ADV-2026-12-17-12 (item 2) on the reviewer's finding F1,
   New: corrected in ADV-2026-12-17-12 (item 2) on the reviewer's finding F1, and made for main in ADV-2026-12-17-15 (items 3 and 4) beside ADV-2026-12-17-09 (item 8),

Judgment for the reviewer: pair 6 adds "an earlier commit", which says the probe's commit is older than the base (true, ancestor check rc 0). In pair 8 I put ADV-2026-12-17-15 and ADV-2026-12-17-09 in a "made for main" clause beside the two rulings the comment already names. The new comment is whole in w-03-comment.txt (same folder); I did not paste it a second time here.

Self-check: (1) interface: no cross-module code; words only. (2) completion claims: each rests on a log above. (3) user-facing text: none touched. (4) tests: none; the form says words only. Caller grep: none, no code or pub item added. Model: Sonnet 5.5 by my definition; no override; no handoff received or made.

Off-scope noticed, not done: verify-cites advises 308 loose references, all in files this piece does not touch.

Read: the form; the -15, -12, -09 ruling files; the architect's reading (Task 2, lines 51-155) under D:/wt/kl90-main; KNOWN-LIMITATIONS.md at the base; Cargo.lock (grep only). Wrote: the run-folder files w-01 to w-09 (w-01-start.log, w-02-item.mjs/.log/.txt, w-03-comment.mjs/.log/.txt, w-04-symbols.sh/.log, w-05-append.mjs, w-06-checks.log, w-07-verify.mjs, w-08-message.txt, w-09-end.log) in D:/wt-data/kl90-main-1217/w/; and D:/wt/kl90-main/KNOWN-LIMITATIONS.md (committed).

REPORT PATH: state/consults/gates/2026-12-17-known-limitations-covering-value-fault-on-main-build-worker-report.md

No call was refused.
