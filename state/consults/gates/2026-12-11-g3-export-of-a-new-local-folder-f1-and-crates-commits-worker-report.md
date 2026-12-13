# G3: the worker's report: F1's words commit a7121c21 and the crates commit 95b5f2b3; the lockfile the removal alone; the shell builds and its host tests pass

*Filed by the custodian. The report of the worker (Sonnet) that made F1's words commit and the crates commit under ADV-2026-12-10-43 and ADV-2026-12-10-36 item 1, from the custodian's reference folder; its runs in shared holds; by the facts script its first call was at 2026-12-10T23:29:16.729Z and its last at 2026-12-10T23:57:11.466Z, on claude-sonnet-5-5 alone, its calls Bash 38, Write 6, SubagentHandback 5; the 19 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T23:57:37Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (5001 bytes, sha256 22a3e27301263c6faf3f993f3a59a3423ca7888c2ef62e782628ff858b2da2ff). Nothing is changed. Its first hand-back was an interim one sent by mistake; the harness refused the second, and the report was sent again as a message on the custodian's request; this is that message.*

---

G3 F1 AND CRATES: F a7121c21ad79baba44d9a8e9f1e29aaaa9ef8e77, crates 95b5f2b3a7523e45ffbc44fbbaabe6ec8df12620; lockfile: removal only; build and shell tests: exit 0, 0

Correction first: right after launching the fmt hold I called SubagentHandback by mistake with "STOP: waiting wrongly; ignore". Nothing was committed or pushed then. The work continued after the fmt notice. This is the full report.

Data folder: D:/wt-data/g3-crates-1211/wk.

Steps
1. Checks: HEAD and ls-remote printed 481703f8d441b9dc5909e77be68eb427cb8fff75, porcelain empty. All 8 ref files matched SIZES.txt (sha256 and size). df at start: C: 46990 MB free, D: 35880 MB free.
2. Apply F1: w-01-apply-f1.mjs, log w-02-apply-f1.log, exit 0. Output whole: "before old=1 new=0" / "after old=0 new=1".
3. Check F1: w-03-check-f1.mjs, log w-04-check-f1.log, exit 0. Output whole: PASS diff --name-only lists grant.rs alone; PASS pair old stands once in N; PASS N + pair equals worktree file; changed lines: 4; PASS every changed line is a comment; PASS no comment line names prepare.
4. Format check: cargo fmt --all -- --check --color never, in a hold, exit 0; w-05-fmt.log is empty.
5. F1 commit: staged kernel/src/permission/grant.rs alone (cached name-only and porcelain showed nothing else); commit -s -q -F msg-f1.txt. F = a7121c21ad79baba44d9a8e9f1e29aaaa9ef8e77.
6. Push F1 in its own call: accepted (481703f8..a7121c21). ls-remote then printed F, porcelain empty.
7. Before: lock taken from F into w-06-lock-before.lock. It holds getrandom 0.2.17, 0.3.4, 0.4.3 and hex 0.4.3. The four cargo tree --locked --offline -e features -i runs all exited 0 (w-07-tree-before-getrandom-0.2.17.txt, -0.3.4, -0.4.3, w-07-tree-before-hex-0.4.3.txt).
8. Removal: I reused w-01-apply-f1.mjs (it takes the pair file as an argument) instead of a new w-NN-apply-crates.mjs. Log w-09-apply-crates.log, exit 0: before old=1 new=0, after old=0 new=0. git diff --name-only listed frontends/shell/src-tauri/Cargo.toml alone.
9. cargo metadata --offline --format-version 1 --manifest-path frontends/shell/src-tauri/Cargo.toml: exit 0 (w-10-metadata.json, stderr w-10-metadata.err). Numstat then: Cargo.lock 0/2, Cargo.toml 0/5.
10. Lockfile check: w-11-lockcheck.mjs, log w-12-lockcheck.log, exit 0. Output whole:
packages before=603 after=603
PASS (a) no crate added
PASS (b) source and checksum equal
(c) removed: []
(d) shell entries removed: ["getrandom@0.3.4","hex@0.4.3"]
PASS (d) dependency sets
(e) numstat: 0 2 Cargo.lock; 0 5 Cargo.toml
11. After: same four tree runs, all exit 0 (w-13-tree-after-*). Diffs: getrandom 0.2.17 identical; getrandom 0.3.4 drops one line (176d175) "spatial-ide-shell v0.1.0 (D:\wt\g3\frontends\shell\src-tauri) (*)"; getrandom 0.4.3 identical; hex 0.4.3 drops the same shell line (12d11).
12. cargo build --locked --manifest-path frontends/shell/src-tauri/Cargo.toml in a hold: exit 0, dev finished in 3m14s (w-14-build.log). cargo test --locked in a second hold: exit 0 (w-15-test.log). Test result lines: lib.rs ok, 96 passed, 0 failed; main.rs ok, 0 passed; tests/sole_caller_scan.rs ok, 2 passed, 0 failed; doc-tests ok, 0 passed.
13. Crates commit: staged Cargo.toml and Cargo.lock of the shell alone (cached name-only and porcelain showed nothing else); commit -s -q -F msg-crates.txt. Head = 95b5f2b3a7523e45ffbc44fbbaabe6ec8df12620.
14. Push in its own call: accepted (a7121c21..95b5f2b3). ls-remote printed 95b5f2b3a7523e45ffbc44fbbaabe6ec8df12620; porcelain empty.
15. df at end: C: 46970 MB free, D: 34419 MB free.

git show --stat (no message bodies): a7121c21: kernel/src/permission/grant.rs, 2 insertions, 2 deletions. 95b5f2b3: frontends/shell/src-tauri/Cargo.lock 2 deletions; frontends/shell/src-tauri/Cargo.toml 5 deletions; 7 deletions total.

git diff F 95b5f2b3 -- frontends/shell/src-tauri/Cargo.lock, whole:
@@ -4216,8 +4216,6 @@ dependencies = [
 name = "spatial-ide-shell"
 version = "0.1.0"
 dependencies = [
- "getrandom 0.3.4",
- "hex",
  "serde",
  "serde_json",
  "spatial-data-plane",

End state: HEAD = ls-remote = 95b5f2b3a7523e45ffbc44fbbaabe6ec8df12620; porcelain empty.

Files read: in D:/wt-data/g3-crates-1211/ref, SIZES.txt, f1-pair.json, crates-pair.json, msg-f1.txt, msg-crates.txt and adv-10-43.md in full. I did not read adv-10-11-draft.md, adv-10-36.md or human-approvals-2026-12-10.md, so I checked the pairs against the brief and adv-10-43.md only. I read the shell's Cargo.lock and Cargo.toml through my scripts and git diff, plus the tail of w-14-build.log and a grep of w-15-test.log.

Departures: the early mistaken hand-back; w-01-apply-f1.mjs reused for the crates removal; no cargo tree spec failed to match.

Off-scope noticed: none.

Holds ran as specified (logs m-05-hold.txt, m-14-hold.txt, m-15-hold.txt).

REPORT PATH: state/consults/gates/2026-12-11-g3-export-of-a-new-local-folder-f1-and-crates-commits-worker-report.md
I wrote no file at that path, since I may write only in my data folder; the custodian files this report.

No call was refused.
