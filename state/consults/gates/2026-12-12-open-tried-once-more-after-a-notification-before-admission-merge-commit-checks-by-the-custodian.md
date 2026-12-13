# The retry's merge commit 96da54360a431f72e24d2b8de357504e39cd5af1: the custodian's check (ADV-2026-12-12-26 item 4, as ADV-2026-12-12-28 items 3 and 4 read it) and the cite check

*Filed by the custodian under ADV-2026-12-12-29 item 3. The custodian's check is a script written fresh on 2026-12-12, read only over git objects (10727 bytes, sha256 4a8febd9b3bbba9b72f59650b3bc794967cdacdebc7835b6296f94663ddfd6fb). It ran at the merge commit in the custodian's own call, with exit code 0. Its output (26562 bytes, sha256 3958ceba717abfbfb810ac2129abfd28abe7a77c0e897a015bfa69d379c162c2) follows as it came, and is byte-equal to the second worker's run of the same script at the same commit. Its 129 lines that begin with fatal are git's own messages for a path absent at one of the commits the script reads; the script takes each such path as absent there. Its checks 1a and 1b list each slide they count as equal (-28 item 3). Check 5 is -28 item 4, the multisets. Check 6 is the custodian's own: the order at the two files' ends, which the diffs of -26 item 4 do not see; -29 item 3 puts it in the script. A tampered control with item 87 before item 86 failed check 6 alone, and one with the empty line before item 87 dropped failed checks 1a, 1b, 5 and 6. The two resolved files came from the custodian's resolution script (4876 bytes, sha256 1f08f16ad57e704638018328163fa60fbd3c2e82287b842d340fa17b2f67b17a), run by the second worker. The cite check (`scripts/plan/verify-cites.mjs`, at the same commit in a worktree of the branch) ran as one background call whose own command wrote its exit code into its log (-29 item 5); its last two lines follow.*

---

## The custodian's check

```
fatal: path 'frontends/shell/e2e/exportElapsed.mjs' does not exist in 'e72edf1cb3271fd6e4e3c4a043e4686107f35d5b'
fatal: path 'frontends/shell/e2e/exportElapsed.mjs' does not exist in '96da54360a431f72e24d2b8de357504e39cd5af1'
fatal: path 'frontends/shell/e2e/exportElapsed.test.mjs' does not exist in 'e72edf1cb3271fd6e4e3c4a043e4686107f35d5b'
fatal: path 'frontends/shell/e2e/exportElapsed.test.mjs' does not exist in '96da54360a431f72e24d2b8de357504e39cd5af1'
fatal: path 'frontends/shell/src/publish/PublishDialog.test.ts' does not exist in 'e72edf1cb3271fd6e4e3c4a043e4686107f35d5b'
fatal: path 'frontends/shell/src/publish/PublishDialog.test.ts' does not exist in '96da54360a431f72e24d2b8de357504e39cd5af1'
fatal: path 'frontends/shell/src/publish/PublishDialog.tsx' does not exist in 'e72edf1cb3271fd6e4e3c4a043e4686107f35d5b'
fatal: path 'frontends/shell/src/publish/PublishDialog.tsx' does not exist in '96da54360a431f72e24d2b8de357504e39cd5af1'
fatal: path 'kernel/tests/open_project_retry.rs' exists on disk, but not in 'e72edf1cb3271fd6e4e3c4a043e4686107f35d5b'
fatal: path 'kernel/tests/open_retry_trace.rs' exists on disk, but not in 'e72edf1cb3271fd6e4e3c4a043e4686107f35d5b'
fatal: path 'kernel/tests/pre_admission_retry_windows.rs' exists on disk, but not in 'e72edf1cb3271fd6e4e3c4a043e4686107f35d5b'
fatal: path 'frontends/shell/e2e/exportElapsed.mjs' does not exist in '96da54360a431f72e24d2b8de357504e39cd5af1'
fatal: path 'frontends/shell/e2e/exportElapsed.mjs' does not exist in 'e72edf1cb3271fd6e4e3c4a043e4686107f35d5b'
fatal: path 'frontends/shell/e2e/exportElapsed.test.mjs' does not exist in '96da54360a431f72e24d2b8de357504e39cd5af1'
fatal: path 'frontends/shell/e2e/exportElapsed.test.mjs' does not exist in 'e72edf1cb3271fd6e4e3c4a043e4686107f35d5b'
fatal: path 'frontends/shell/src/publish/PublishDialog.test.ts' does not exist in '96da54360a431f72e24d2b8de357504e39cd5af1'
fatal: path 'frontends/shell/src/publish/PublishDialog.test.ts' does not exist in 'e72edf1cb3271fd6e4e3c4a043e4686107f35d5b'
fatal: path 'frontends/shell/src/publish/PublishDialog.tsx' does not exist in '96da54360a431f72e24d2b8de357504e39cd5af1'
fatal: path 'frontends/shell/src/publish/PublishDialog.tsx' does not exist in 'e72edf1cb3271fd6e4e3c4a043e4686107f35d5b'
fatal: path 'governance/forms/frontends/CONSOLE-NESTED-ADMISSION-TEXTID-C1-SAVE-BEFORE-CAMERA-PREREGISTRATION.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'governance/forms/frontends/G-ST-STATUS-LINE-WORDS-PREREGISTRATION.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/2026-12-12-g-st-the-span-check-at-the-forms-commit-by-the-custodians-script.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-11-b2-piece-1c-step-3-recovery-offer-amendment-85-round-architect.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-11-b2-piece-1c-step-3-recovery-offer-amendment-85-round-reviewer.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-11-b2-piece-1c-step-3-recovery-offer-amendment-85-round-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-11-b2-piece-1c-step-3-recovery-offer-main-in-at-2d67f8a9-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-11-b2-piece-1c-step-3-recovery-offer-merge-d6e35f56-reviewer-narrow-read.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-11-b2-piece-1c-step-3-recovery-offer-suites-that-start-no-app-at-0f55de41-tester-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-11-b2-piece-1c-step-3-recovery-offer-suites-that-start-no-app-at-d6e35f56-tester-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-11-b2-piece-1c-step-3-recovery-offer-words-round-adv-28-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-build-gate-architect.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-build-gate-reviewer.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-code-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-item-86-words-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-11-project-suite-start-line-names-the-fourth-folder-reviewer.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-86-round-architect.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-86-round-reviewer.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-86-round-worker-first-dispatch-stopped.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-86-round-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-87-round-reviewer.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-87-round-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-closing-amendment-draft-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-console-comparison-run-at-6046716c-tester-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-console-textid-c1-not-asked-reviewer-diagnosis.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-e2e-series-at-b6681e74-fifth-part-table-tester-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-e2e-series-at-b6681e74-fourth-part-tester-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-e2e-series-at-b6681e74-second-part-tester-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-e2e-series-at-b6681e74-tester-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-e2e-series-at-b6681e74-third-part-tester-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-five-things-of-adv-2026-11-27-39-item-3-reviewer-addendum.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-main-in-addendum-at-16e91a5f-architect.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-main-in-adv-2026-12-12-09-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-main-in-narrow-read-at-16e91a5f-reviewer-first-dispatch-stopped.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-main-in-narrow-read-at-16e91a5f-reviewer.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-strings-table-for-pr-370-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-suites-that-start-no-app-at-b6681e74-tester-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-console-nested-admission-textid-c1-save-before-camera-reviewer.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-console-nested-admission-textid-c1-save-before-camera-two-runs-tester-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-console-nested-admission-textid-c1-save-before-camera-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-cites-commit-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-e2e-series-at-4f1eb71a-tester-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-main-in-addendum-at-e42549bd-architect.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-main-in-adv-30-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-main-in-completed-adv-33-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-main-in-continued-adv-31-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-main-in-narrow-read-at-e42549bd-reviewer.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-narrow-read-of-the-two-additions-at-4f1eb71a-architect.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-narrow-read-of-the-two-additions-at-4f1eb71a-reviewer.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-nine-removed-tests-table-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-page-check-addendum-at-8312a597-architect.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-page-check-read-at-8312a597-reviewer.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-page-check-round-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-second-words-commit-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-strings-table-for-pr-402-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-suites-that-start-no-app-at-4f1eb71a-tester-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-words-and-claims-commits-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-open-tried-once-more-after-a-notification-before-admission-gate-words-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-strings-g-st-status-line-words-build-architect.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-strings-g-st-status-line-words-build-reviewer.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-strings-g-st-status-line-words-build-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-strings-g-st-status-line-words-e2e-series-at-6046716c-tester-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-strings-g-st-status-line-words-line-448-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-strings-g-st-status-line-words-m16-references-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-strings-g-st-status-line-words-main-in-narrow-read-reviewer.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-strings-g-st-status-line-words-main-in-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-strings-g-st-status-line-words-merged-head-checks-by-the-custodians-script.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/gates/2026-12-12-strings-g-st-status-line-words-strings-table-for-pr-406-worker-report.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/merge-checks/PR-370-b6681e744ce3.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/merge-checks/PR-402-4f1eb71ae3e0.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/merge-checks/PR-404-a7befd0cd921.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/consults/merge-checks/PR-407-d44ae680fc6b.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-26-pr-370s-main-in-the-readme-hunk-resolved-as-proposed-the-resolved-file-fixed-by-its-hash.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-27-pr-370s-main-in-the-five-findings-taken-in-one-round-a-recover-gets-a-mark-of-its-own.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-28-pr-370-row-ai9s-words-from-both-gates-nine-pairs-in-one-words-round-the-retry-cut-from-the-words-head.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-29-the-retry-item-86s-words-by-four-pairs-amendment-4-class-8-the-recorded-mutations-built-a-draft-pr-against-main.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-30-g3-takes-main-in-the-two-arms-the-cites-commit-both-gates-again-at-the-new-head-the-e2e-series-once-then-the-merge-request.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-31-g3-main-in-the-third-line-in-the-same-merge-continued-by-a-new-worker-the-page-end-in-both-reads.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-32-the-retry-item-86s-comment-two-replacements-the-architects-words-where-the-gates-differ-one-words-commit.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-33-g3-third-line-in-rustfmts-layout-a-ruled-rust-line-takes-rustfmts-layout.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-11-the-humans-message-adv-2026-12-11-22-approved.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-01-g3-the-17-test-claims-a-table-of-what-took-each-place-and-the-order-to-the-merge-request.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-02-g3-an-export-that-outlives-its-page-route-b-the-architects-shape-after-the-registration.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-03-g3-the-two-texts-at-fb0be2f8-the-adr-037-note-and-known-limitations-item-87.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-04-g3-the-second-export-case-adr-037-note-item-7-and-known-limitations-item-87s-comment.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-05-g3-the-architects-f1-in-the-closing-amendment-nothing-carried-clippy-not-a-check-of-this-piece.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-06-g3-changes-none-of-the-strings-of-the-humans-sitting-nothing-goes-to-the-human.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-07-g3-amendment-15-and-the-node-done-the-shells-clippy-node-six-strings-nodes-the-reload-forms-cite.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-08-the-strings-pieces-the-architect-refreshes-each-draft-what-is-answered-what-g-st-carries-the-sitting-wording-node.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-09-pr-370-its-turn-the-two-resolutions-as-proposed-what-the-reads-of-the-merge-cover.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-10-pr-370s-refusals-the-workers-treated-rightly-the-reviewers-read-again-a-third-refusal-to-the-advisor.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-11-pr-370s-f1-fixed-now-the-marks-end-rule-at-the-tile-requests-f2-rides-the-gates-and-the-series.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-12-pr-370s-e1-by-amendment-87-the-reviewers-comment-words-f4-after-the-merge-f3-in-the-round-the-reviewer-reads-alone.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-13-g-st-the-refreshed-draft-taken-its-nine-open-points-answered-the-four-strings-stand-the-form-may-be-committed.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-14-g-st-the-form-committed-as-written-with-amendment-1-the-open-point-a-three-readings-taken-the-date-ruled-anew.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-15-g-st-the-forms-l6-line-one-change-of-lead-by-script-in-the-forms-commit.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-16-pr-370s-e2e-series-the-void-is-the-briefs-suites-1-to-3-stand-a-second-start-from-suite-4.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-17-g-st-the-comment-line-448-the-reviewers-line-one-worker-commit-no-narrow-read-for-it.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-18-pr-370s-series-the-void-at-suite-14-the-briefs-a-third-start-consoles-red-a-finding.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-19-pr-370-consoles-row-red-it-does-not-hold-back-the-merge-request-the-fix-a-five-line-form-on-main.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-20-pr-370-a-fourth-start-from-suite-16-a-series-holds-the-tree-fixed-not-the-debug-exes-hash.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-21-pr-370-table-once-more-alone-and-whole-at-b6681e74-with-the-filed-zone-counts-no-build.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-22-pr-370s-merge-check-next-the-move-of-the-humans-approved-adv-2026-12-01-07-now-once.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-23-pr-370s-merge-check-the-reviewers-words-on-the-five-things-of-adv-2026-11-27-39-item-3-one-addendum.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-24-the-move-of-adv-2026-12-01-07-made-once-the-first-scripts-stop-at-its-own-check-not-item-3-or-6.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-25-g-st-takes-main-in-first-the-scripts-four-checks-the-narrow-read-the-suite-not-again-the-shared-paths-check-before-every-merge-request.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-26-the-retry-takes-main-in-after-pr-406-items-86-then-87-at-the-files-end-lib-rs-main-then-tests-the-narrow-read-the-one-series.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-27-g-st-row-m16s-two-references-by-one-worker-a-departure-from-section-8-item-9-recorded-the-cite-check-before-build-gates.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/drafts/2026-12-12-g-st-the-status-line-words-form-architect-draft.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
fatal: path 'state/drafts/2026-12-12-the-status-line-words-g-st-refreshed-architect-draft.md' exists on disk, but not in '55a0bb768dea84d060f5ca41d81a006c271b9a1a'
HOLDS 1a KNOWN-LIMITATIONS.md: H against M equals R against B, line for line (1 hunks; hunk 1 of 4 lines, a slide up by 1, the lines moved [""] each byte-equal to the line it passed [""])
HOLDS 1b KNOWN-LIMITATIONS.md: H against R equals M against B, line for line (8 hunks; each hunk equal)
HOLDS 4 KNOWN-LIMITATIONS.md: lines of H in neither side: 0
HOLDS 5 KNOWN-LIMITATIONS.md: as multisets of lines, H is M plus R less B (603 lines; 599 + 598 - 594)
HOLDS 1a frontends/shell/src-tauri/src/lib.rs: H against M equals R against B, line for line (3 hunks; each hunk equal)
HOLDS 1b frontends/shell/src-tauri/src/lib.rs: H against R equals M against B, line for line (5 hunks; hunk 5 of 9 lines, a slide up by 1, the lines moved [""] each byte-equal to the line it passed [""])
HOLDS 4 frontends/shell/src-tauri/src/lib.rs: lines of H in neither side: 0
HOLDS 5 frontends/shell/src-tauri/src/lib.rs: as multisets of lines, H is M plus R less B (862 lines; 696 + 855 - 689)
HOLDS 6 KNOWN-LIMITATIONS.md: it ends with item 79's comment line, the branch's item 86 block (4 lines, its empty line first), then main's item 87 block (4 lines, its empty line first)
HOLDS 6 frontends/shell/src-tauri/src/lib.rs: it ends with main's added log_fixed_line (9 lines), then the branch's added test module (150 lines), last
HOLDS 2 the branch's other 9 paths equal R's byte for byte at H
HOLDS 3a main's 193 paths that the branch did not change equal M's at H
HOLDS 3b H differs from M only in the branch's paths, and from R only in main's (11 and 195 paths)
HOLDS 4 the other paths: lines of H in neither side: 0
B b4d174974c1c4641a182c85e053d4ae7c4538046
R 55a0bb768dea84d060f5ca41d81a006c271b9a1a
M e72edf1cb3271fd6e4e3c4a043e4686107f35d5b
H 96da54360a431f72e24d2b8de357504e39cd5af1
RESULT: ALL HOLD
```

## The cite check, its last two lines

```
verify:cites PASS — every rooted (in-tree) path:line reference across 5173 file(s) resolves. (345 loose reference(s) advised above.)
rc=0
```
