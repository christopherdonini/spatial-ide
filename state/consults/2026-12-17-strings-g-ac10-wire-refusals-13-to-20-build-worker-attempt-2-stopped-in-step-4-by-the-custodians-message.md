G-AC10 WIRE BUILD: STOPPED: no final report existed to resend. I was mid-build at step 4 when your message arrived, and I have run nothing since.

I have not written a final report yet. Nothing is committed, nothing is pushed, and no branch exists on origin.

Where it stands:
- M = 44e286809e54445c1332b9f9f1f4d86382922c9a. The Amendment 2 grep -c printed 1. The seven-file diff check against c943ade863a73eb2f14e8adc8f27a17c46036cde exited 0. clang-cl is on PATH.
- The worktree is D:/wt/gac10wire on branch cut/strings-g-ac10-wire-refusals-13-to-20. The base is c943ade863a73eb2f14e8adc8f27a17c46036cde.
- The base build (step 1) finished with rc=0 in 19m 22s. Its log is D:/wt-data/gac10wire-build-1217/w/w-01-base-build.log.
- The base clippy with `-D warnings` (step 1) exited 101. It stopped in the dependency crate spatial-renderer, on two findings in renderer/src/canonical.rs and renderer/src/style.rs, so it never linted the engine or kernel. Its log is w-02-base-clippy.log.
- I added one base clippy run without `-D warnings`. It exited 0. Its log is w-03-base-clippy-nodeny.log. This is a departure from the brief. I added it so step 8 has a baseline for the engine and kernel.
- Disk after step 1: D: 148,542 MB free, C: 100,030 MB free.
- Step 2 is done. The texts are cut by script into D:/wt-data/gac10wire-build-1217/w/t. Sizes and sha256s are in w-02-texts.out.
- Step 3's apply script is w-03-apply.mjs. A dry run found all 29 Olds exactly once.
- The final command I issued ran the apply script, then `cargo +1.100.0 fmt --all`, then the porcelain and fmt check. It was moved to the background as task bgegoqg63 before I saw its result. It may have changed the worktree. The worktree may be dirty and the apply may or may not have completed.
- The step 5 check script (w-05-check.mjs), the mutation script (w-09-mut.mjs) and the byte-check script (w-10-bytecheck.mjs) are written but not run.
- Steps 6 to 12 are not started.

Departures and decisions so far:
- The variant has four members: `column`, `detail`, `exported` and `nul_offset`. The N-1a pattern gains `exported: _,` and `nul_offset: _,`. Amendment 2 item 1 forces this against §2.3.
- The doc sentence for `exported` is appended as the form gives it. I added no sentence for `nul_offset`, because the form does not give one.

REPORT PATH: state/consults/gates/2026-12-17-strings-g-ac10-wire-refusals-13-to-20-build-worker-report.md

No call was refused.
