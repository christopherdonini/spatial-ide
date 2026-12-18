# The strings 3 and 19 twin's form: the span check at the branch tip, by the custodian's script

Run by the custodian, read only, in the main checkout, after the form's commit and before its gate (ADV-2026-12-18-14 item 8): `node span-s319twin-1218.mjs <out> c4b8c0d23bc4fdee52d3e23e2cec80aa84f9bda4`, which reads the form at that commit and takes its fragments from the form's §0.4. The script is the custodian's, in the session's scratch folder, not in the repository; as last run it is 6989 B, sha256 50da0e48e660ba71f0ffc2ad7d1ac8f391d6db8ac518a05fa5db557175f3fdf0. It ran twice. The first run, whose output was last written at 2026-12-18T06:03:14Z, listed 47 branches that change the notices file without saying whether each is merged into main; the custodian added that column and the count of those not merged, and ran it again. The two outputs are equal but for that column and the closing line (checked by the filing script). The second output, last written at 2026-12-18T06:03:51Z, whole:

# Span check of the strings 3 and 19 twin's form (its §0.4 as adapted), by the custodian's script

The form read at main c4b8c0d23bc4fdee52d3e23e2cec80aa84f9bda4 (origin/main is c4b8c0d23bc4fdee52d3e23e2cec80aa84f9bda4); release/v0.2 at 270ab47fa7e4cfcdcb601b8c129267860263a945. Each answer stands as whole fenced lines.

**Step 1: the fragments, the form's §0.4 (string 19's are main's four, as the form says)**

```text
string 3: The file you chose differs from what the project recorded
string 3: On this machine the project now finds its data
string 19: Saved text holds characters that do not show
string 19: It was applied as saved
string 19: what you see of it may not be all of it
string 19: saved text holds characters that do not show or that change the direction of text
string new: The project opened with the file you chose
string new: The text was not changed
```

**Step 2: the fragments at the tip of origin/release/v0.2 (records are state/, governance/, site/ and spikes/)**

```text
string 3 fragment [The file you chose differs from what the project recorded]: records 6; other 1
  named   frontends/shell/src/project/reopenNotices.ts line 38
string 3 fragment [On this machine the project now finds its data]: records 5; other 1
  named   frontends/shell/src/project/reopenNotices.ts line 38
string 19 fragment [Saved text holds characters that do not show]: records 2; other 1
  named   frontends/shell/src/project/reopenNotices.ts line 111
string 19 fragment [It was applied as saved]: records 2; other 1
  named   frontends/shell/src/project/reopenNotices.ts line 111
string 19 fragment [what you see of it may not be all of it]: records 2; other 1
  named   frontends/shell/src/project/reopenNotices.ts line 111
string 19 fragment [saved text holds characters that do not show or that change the direction of text]: records 0; other 1
  named   frontends/shell/src/project/reopenNotices.ts line 113
string new fragment [The project opened with the file you chose]: records 0; other 0
string new fragment [The text was not changed]: records 0; other 0
```

**Step 3: open pull requests**

```text
(none)
```

**Step 3: remote branches not merged into origin/release/v0.2 (most are main's own branches; their paths count from the merge base with release/v0.2)**

```text
110 branches
```

**Step 4: branches that change the notices file**

```text
origin/cut/a-second-save-is-announced: changes frontends/shell/src/project/reopenNotices.ts; 18 changed lines; 2 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/b2-piece-1c-step-3-recovery-offer: changes frontends/shell/src/project/reopenNotices.ts; 18 changed lines; 2 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/bundle-words-the-page-to-open-is-viewer-index-html: changes frontends/shell/src/project/reopenNotices.ts; 57 changed lines; 4 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/c3-budget-check-on-a-batch-before-its-duplicates-are-dropped: changes frontends/shell/src/project/reopenNotices.ts; 57 changed lines; 4 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/c3-fix-the-budget-check-counts-what-a-batch-would-add: changes frontends/shell/src/project/reopenNotices.ts; 57 changed lines; 4 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/c3-walkthrough-row-and-its-fixture: changes frontends/shell/src/project/reopenNotices.ts; 57 changed lines; 4 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/colour-by-refill-keeps-the-view: changes frontends/shell/src/project/reopenNotices.ts; 12 changed lines; 2 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/console-nested-admission-textid-c1-save-before-camera: changes frontends/shell/src/project/reopenNotices.ts; 18 changed lines; 2 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/docs-m8-f6-and-g-n1-leads: changes frontends/shell/src/project/reopenNotices.ts; 57 changed lines; 4 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/e1-a-pan-after-a-paused-view-leaves-the-new-views-tiles-waiting: changes frontends/shell/src/project/reopenNotices.ts; 57 changed lines; 4 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles: changes frontends/shell/src/project/reopenNotices.ts; 57 changed lines; 4 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/e1-walkthrough-row-a-pan-after-a-paused-view-draws-the-new-area: changes frontends/shell/src/project/reopenNotices.ts; 57 changed lines; 4 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/e2e-second-open-eperm-cause-line: changes frontends/shell/src/project/reopenNotices.ts; 57 changed lines; 4 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/finding-d-shell-half-refusal-guidance-true-at-an-open: changes frontends/shell/src/project/reopenNotices.ts; 12 changed lines; 2 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/g3-export-of-a-new-local-folder: changes frontends/shell/src/project/reopenNotices.ts; 18 changed lines; 2 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/identity-declaration-route-for-session-tier: changes frontends/shell/src/project/reopenNotices.ts; 12 changed lines; 2 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/identity-scan-execute-window-hook: changes frontends/shell/src/project/reopenNotices.ts; 57 changed lines; 4 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/identity-scan-null-engine-owners-index: changes frontends/shell/src/project/reopenNotices.ts; 57 changed lines; 4 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/identity-scan-refuses-a-null-by-name: changes frontends/shell/src/project/reopenNotices.ts; 18 changed lines; 2 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/kernel-approval-module-doc-trim-sentence: changes frontends/shell/src/project/reopenNotices.ts; 57 changed lines; 4 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/known-limitations-covering-value-fault-on-main: changes frontends/shell/src/project/reopenNotices.ts; 57 changed lines; 4 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/n1-recover-reply-lands-after-a-second-open-is-admitted: changes frontends/shell/src/project/reopenNotices.ts; 57 changed lines; 4 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/open-tried-once-more-after-a-notification-before-admission: changes frontends/shell/src/project/reopenNotices.ts; 18 changed lines; 2 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/p6-marks-studio-layout: changes frontends/shell/src/project/reopenNotices.ts; 12 changed lines; 2 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/partitioned-ordinal-refusal-opens-the-identity-form: changes frontends/shell/src/project/reopenNotices.ts; 12 changed lines; 2 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/project-suite-start-line-names-the-fourth-folder: changes frontends/shell/src/project/reopenNotices.ts; 18 changed lines; 2 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/readme-on-main-where-the-project-stands-today: changes frontends/shell/src/project/reopenNotices.ts; 57 changed lines; 4 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/relink-after-refusal: changes frontends/shell/src/project/reopenNotices.ts; 12 changed lines; 2 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/reload-asking-first-or-off-in-the-installed-build: changes frontends/shell/src/project/reopenNotices.ts; 18 changed lines; 2 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/reload-ends-the-old-pages-opens: changes frontends/shell/src/project/reopenNotices.ts; 18 changed lines; 2 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/shell-migration-milestone-5-pr-a: changes frontends/shell/src/project/reopenNotices.ts; 12 changed lines; 2 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/shell-migration-milestone-5-pr-b: changes frontends/shell/src/project/reopenNotices.ts; 18 changed lines; 2 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/shell-scale-display: changes frontends/shell/src/project/reopenNotices.ts; 18 changed lines; 2 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/slice-budgets-owners-index: changes frontends/shell/src/project/reopenNotices.ts; 57 changed lines; 4 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/strings-3-and-19-on-main: changes frontends/shell/src/project/reopenNotices.ts; 62 changed lines; 8 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/strings-ac10-wording-5-the-attributes-line-on-main: changes frontends/shell/src/project/reopenNotices.ts; 57 changed lines; 4 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/strings-g-ac10-shell-wordings-1-to-5-and-7-to-12: changes frontends/shell/src/project/reopenNotices.ts; 57 changed lines; 4 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/strings-g-ac10-wire-refusals-13-to-20: changes frontends/shell/src/project/reopenNotices.ts; 57 changed lines; 4 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/strings-g-ad-part-ad-seventeen-strings: changes frontends/shell/src/project/reopenNotices.ts; 57 changed lines; 4 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/strings-g-n1-filter-scope-sentence: changes frontends/shell/src/project/reopenNotices.ts; 18 changed lines; 2 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/strings-g-n2-n2-to-n6-and-the-extent-row: changes frontends/shell/src/project/reopenNotices.ts; 57 changed lines; 4 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/strings-g-st-status-line-words: changes frontends/shell/src/project/reopenNotices.ts; 18 changed lines; 2 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/strings-g-y4-current-view-reason: changes frontends/shell/src/project/reopenNotices.ts; 57 changed lines; 4 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/strings-n2-the-ask-while-an-export-runs: changes frontends/shell/src/project/reopenNotices.ts; 57 changed lines; 4 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/text-id-opens-for-the-session-by-row-position: changes frontends/shell/src/project/reopenNotices.ts; 18 changed lines; 2 touch a place of strings 3 or 19; merged into origin/main: yes
origin/cut/text-id-reopen-with-a-recorded-declaration: changes frontends/shell/src/project/reopenNotices.ts; 18 changed lines; 2 touch a place of strings 3 or 19; merged into origin/main: yes
origin/main: changes frontends/shell/src/project/reopenNotices.ts; 62 changed lines; 8 touch a place of strings 3 or 19; merged into origin/main: yes
```

**Step 5: support files missing at the tip**

```text
none; all 13 are blobs at 270ab47fa7e4cfcdcb601b8c129267860263a945
```

**Step 5: branches that change a support file (reported, not a stop; counts only)**

```text
74 branches
```

**Step 6: the wire twin and the N2 twin**

```text
strings-g-ac10-wire-refusals-twin-on-release-v0-2: no remote branch
strings-n2-twin-on-release-v0-2: no remote branch
```

Unnamed places on release/v0.2 outside the records: 0. Branches changing the notices file: 47, of which not merged into origin/main: 0.. Open pull requests: 0.

RESULT: clean. No place outside the records holds a fragment but the notices file; no open pull request; every branch that changes the notices file is merged into main and is main's own; the wire twin and the N2 twin have no remote branch yet; all thirteen support files are at the tip.
