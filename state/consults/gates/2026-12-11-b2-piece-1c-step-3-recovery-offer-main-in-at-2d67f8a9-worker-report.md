# PR 370 (b2-piece-1c-step-3-recovery-offer): main taken in at 2d67f8a9 as d6e35f56, the README as ruled, pushed

*Filed by the custodian. The report of the worker (Sonnet), PR 370's one merge of main at 2d67f8a9 (ADV-2026-12-11-25 item 2), its README's one hunk written by the custodian's script as ADV-2026-12-11-26 rules; by the facts script its first call was at 2026-12-11T16:50:18.400Z and its last at 2026-12-11T17:07:37.831Z, on claude-sonnet-5-5 alone, its calls Bash 34, SubagentHandback 1; the 17 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-11T17:07:57Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (3183 bytes, sha256 12f864c00ea63de560224dcbc157f01e9223bc13f4ad8a19726e116f64d6d405). Nothing is changed.*

---

RECOVERY MAIN IN: PUSHED d6e35f569fc3c55dc1b07b9e003d3e6ba6407ab2; C1 d6e35f569fc3c55dc1b07b9e003d3e6ba6407ab2; tree 372ed2599484cab975f3c19b297b04ebbcadefa0; README sha256 1ed49c717a906683d26c52661c8880f5e855fc2d7deaa1ff24959f1cabe98379; compile exit 0

Preflight: HEAD and origin branch were e42bb55a (PIECE), porcelain empty, M is a commit, and SIZES.txt sizes and hashes for both ref files matched (2143 and 610 bytes).
1. merge-tree (w-01): first line c805b9e7cc9fb3c2f15b25221e7f4c7585851439, conflicted list frontends/shell/e2e/README.md alone. Matched.
2. Merge --no-ff --no-commit --signoff M (w-02) exited 1. The unmerged list (w-03) was frontends/shell/e2e/README.md alone.
3. resolve-readme.mjs (w-04), verbatim: `RESOLVED 131560 bytes, 993 lines, sha256 1ed49c717a906683d26c52661c8880f5e855fc2d7deaa1ff24959f1cabe98379`
4. sha256sum of the README after the merge (w-05) was 1ed49c71...98379. Matched.
5. After git add, the unmerged list was empty and write-tree printed 372ed2599484cab975f3c19b297b04ebbcadefa0 (w-06). Matched.
6. Commit (w-07). HEAD d6e35f56..., tree 372ed259..., HEAD^1 e42bb55a..., HEAD^2 2d67f8a9.... Message is the ref file's, with the Signed-off-by line (address masked). Porcelain empty.
7. Verify scripts at C1: verify-cites exit 0 (PASS, 307 loose advisories); verify-quotes exit 0 (PASS, 276 checked); verify-test-claims exit 0 (PASS, 1207 claims). Files w-08-cites.log, w-09-quotes.log, w-10-claims.log, each with a .rc file.
8. Compile check: `df -m` first gave C: 46046 MB and D: 177886 MB free. The diff of PIECE to C1 listed no Cargo.toml, Cargo.lock, package.json or package-lock.json. The hold queued behind another holder, then started at the MACHINE_HOLD line and was released; exit 0 (w-11-compile.log, m-11-hold.txt). Last 5 lines:
   Compiling spatial-kernel v0.0.0 (D:\wt\recov\kernel)
   Finished `test` profile [unoptimized + debuginfo] target(s) in 3m 43s
   Executable unittests src\lib.rs (D:/wt-targets/recov\debug\deps\spatial_ide_shell_lib-7afb89ef8a4844af.exe)
   Executable unittests src\main.rs (D:/wt-targets/recov\debug\deps\spatial_ide_shell-0f54ef8fb2c66eb8.exe)
   Executable tests\sole_caller_scan.rs (D:/wt-targets/recov\debug\deps\sole_caller_scan-53fadb62eb9f4c93.exe)
9. Push, once, no force: e42bb55a..d6e35f56.
10. End state:
   - HEAD d6e35f569fc3c55dc1b07b9e003d3e6ba6407ab2; ls-remote of the branch is the same; porcelain empty.
   - log -3: d6e35f56 (parents e42bb55a, 2d67f8a9), then 2d67f8a9, then 537228a0.
   - numstat M to C1 for the README: 10 added, 0 deleted.
   - df: C: 46031 MB free, D: 175004 MB free.

Files read: only the ref files, the worktree README (by hash) and my own logs. Paths needed and not given: none. Departures: none. Cargo ran under the shared hold, with the hold line's cd first. The three verify scripts and the push ran outside it, as the brief says. I took the brief's `HEAD^{tree}` and commit-message masking as written. The one wait step was a no-op background echo, because I had nothing else to run while the scripts finished.

REPORT PATH: state/consults/gates/2026-12-11-b2-piece-1c-step-3-recovery-offer-main-in-at-2d67f8a9-worker-report.md

No call was refused.
