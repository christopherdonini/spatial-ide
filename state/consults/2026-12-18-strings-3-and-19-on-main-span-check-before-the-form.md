# Span check of the strings 3 and 19 form (section 0.4), by the custodian's script

main at 647f77db1b1e5fb6a16495e970147e3ba7cd925b; release/v0.2 at bb02c0390837c99e6bdeff5b9cbea300456832f0. Each answer stands as whole fenced lines.

**Step 2: the fragments on main**

```text
string 3 fragment [The file you chose differs from what the project recorded]: records 22; other 1
  named   frontends/shell/src/project/reopenNotices.ts line 46
string 3 fragment [The project was opened on the file you chose]: records 15; other 1
  named   frontends/shell/src/project/reopenNotices.ts line 46
string 3 fragment [records that file's place when you save it]: records 20; other 1
  named   frontends/shell/src/project/reopenNotices.ts line 46
string 3 fragment [The last sentence is true for both]: records 3; other 1
  named   frontends/shell/src/project/reopenNotices.ts line 41
string 19 fragment [Saved text holds characters that do not show]: records 14; other 1
  named   frontends/shell/src/project/reopenNotices.ts line 121
string 19 fragment [It was applied as saved]: records 9; other 1
  named   frontends/shell/src/project/reopenNotices.ts line 121
string 19 fragment [what you see of it may not be all of it]: records 8; other 1
  named   frontends/shell/src/project/reopenNotices.ts line 121
string 19 fragment [saved text holds characters that do not show or that change the direction of text]: records 7; other 1
  named   frontends/shell/src/project/reopenNotices.ts line 123
string new fragment [The project opened with the file you chose]: records 5; other 0
string new fragment [The text was not changed]: records 5; other 0
```

**Step 7: the fragments on release/v0.2**

```text
string 3 fragment [The file you chose differs from what the project recorded]: records 6; other 1
  named   frontends/shell/src/project/reopenNotices.ts line 38
string 3 fragment [The project was opened on the file you chose]: records 3; other 0
string 3 fragment [records that file's place when you save it]: records 5; other 0
string 3 fragment [The last sentence is true for both]: records 0; other 0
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

**Step 3: remote branches not merged into origin/main**

```text
origin/cloud/adr-docs-audit: 1 paths changed since the merge base
origin/cloud/e1-rules: 73 paths changed since the merge base
origin/cloud/fixtures-linux: 4 paths changed since the merge base
origin/cloud/gate-analytics: 14 paths changed since the merge base
origin/cloud/kl-audit: 1 paths changed since the merge base
origin/cloud/linux-measurements: 17 paths changed since the merge base
origin/cloud/suite-linux: 28 paths changed since the merge base
origin/cloud/v0-2-drafts: 2 paths changed since the merge base
origin/cloud/wave1-A1: 1 paths changed since the merge base
origin/cloud/wave1-A2: 1 paths changed since the merge base
origin/cloud/wave1-A3: 2 paths changed since the merge base
origin/cloud/wave1-A4: 1 paths changed since the merge base
origin/cloud/wave1-A5: 1 paths changed since the merge base
origin/cloud/wave2-A1: 2 paths changed since the merge base
origin/cloud/wave2-A2: 1 paths changed since the merge base
origin/cloud/wave2-C: 1 paths changed since the merge base
origin/cloud/wave3-A: 1 paths changed since the merge base
origin/cloud/wave3-C: 25 paths changed since the merge base
origin/cut/b1-close-nul-names: 36 paths changed since the merge base
origin/cut/ci-windows-duckdb-probe: 3 paths changed since the merge base
origin/cut/e2e-launched-app-webview-data-folder: 3 paths changed since the merge base
origin/cut/kernel-ticket-drop-followups-p1-base: 1 paths changed since the merge base
origin/cut/known-limitations-covering-value-fault-on-release-v0-2: 40 paths changed since the merge base
origin/cut/known-limitations-n1-accepted-case-on-release-v0-2: 31 paths changed since the merge base
origin/cut/publish-approval-ttl-ten-minutes: 1 paths changed since the merge base
origin/cut/sitting-result-logs-on-release-v0-2: 40 paths changed since the merge base
origin/cut/sitting-result-logs-second-piece-on-release-v0-2: 40 paths changed since the merge base
origin/cut/strings-ac10-wording-5-twin-on-release-v0-2: 42 paths changed since the merge base
origin/cut/strings-g-ac10-shell-wordings-twin-on-release-v0-2: 54 paths changed since the merge base
origin/cut/strings-g-ad-twin-on-release-v0-2: 26 paths changed since the merge base
origin/cut/strings-g-n1-twin-on-release-v0-2: 31 paths changed since the merge base
origin/cut/strings-g-n2-twin-on-release-v0-2: 40 paths changed since the merge base
origin/cut/strings-g-st-twin-on-release-v0-2: 22 paths changed since the merge base
origin/cut/strings-g-y4-twin-on-release-v0-2: 29 paths changed since the merge base
origin/cut/v0-2-known-limitations-item-76-online-only-first-open: 12 paths changed since the merge base
origin/cut/v0-2-open-path-hive-key-and-footer-column-fix: 12 paths changed since the merge base
origin/cut/workspace-rustfmt: 1 paths changed since the merge base
origin/fix/adr-index-drift-adr029: 1 paths changed since the merge base
origin/governance/adr-index-guard: 1 paths changed since the merge base
origin/governance/verify-mutation-header-token: 3 paths changed since the merge base
origin/pr-413: 25 paths changed since the merge base
origin/probe/port-2-case-policy-red: 1 paths changed since the merge base
origin/probe/port-2-macos-no-fail-fast: 1 paths changed since the merge base
origin/record/residency-125-note-2: 1 paths changed since the merge base
origin/release/v0.2: 54 paths changed since the merge base
origin/wip/governance-f-scripts: 16 paths changed since the merge base
```

**Step 4: branches that change the notices file**

```text
origin/cut/known-limitations-covering-value-fault-on-release-v0-2: changes frontends/shell/src/project/reopenNotices.ts; 39 changed lines; 0 touch a place of strings 3 or 19
origin/cut/known-limitations-n1-accepted-case-on-release-v0-2: changes frontends/shell/src/project/reopenNotices.ts; 39 changed lines; 0 touch a place of strings 3 or 19
origin/cut/sitting-result-logs-on-release-v0-2: changes frontends/shell/src/project/reopenNotices.ts; 39 changed lines; 0 touch a place of strings 3 or 19
origin/cut/sitting-result-logs-second-piece-on-release-v0-2: changes frontends/shell/src/project/reopenNotices.ts; 39 changed lines; 0 touch a place of strings 3 or 19
origin/cut/strings-ac10-wording-5-twin-on-release-v0-2: changes frontends/shell/src/project/reopenNotices.ts; 39 changed lines; 0 touch a place of strings 3 or 19
origin/cut/strings-g-ac10-shell-wordings-twin-on-release-v0-2: changes frontends/shell/src/project/reopenNotices.ts; 39 changed lines; 0 touch a place of strings 3 or 19
origin/cut/strings-g-ad-twin-on-release-v0-2: changes frontends/shell/src/project/reopenNotices.ts; 39 changed lines; 0 touch a place of strings 3 or 19
origin/cut/strings-g-n1-twin-on-release-v0-2: changes frontends/shell/src/project/reopenNotices.ts; 39 changed lines; 0 touch a place of strings 3 or 19
origin/cut/strings-g-n2-twin-on-release-v0-2: changes frontends/shell/src/project/reopenNotices.ts; 39 changed lines; 0 touch a place of strings 3 or 19
origin/cut/strings-g-y4-twin-on-release-v0-2: changes frontends/shell/src/project/reopenNotices.ts; 39 changed lines; 0 touch a place of strings 3 or 19
origin/release/v0.2: changes frontends/shell/src/project/reopenNotices.ts; 39 changed lines; 0 touch a place of strings 3 or 19
```

**Step 5: branches that change a support file (reported, not a stop)**

```text
origin/cut/known-limitations-covering-value-fault-on-release-v0-2: frontends/shell/src/project/reopenNotices.test.ts
origin/cut/known-limitations-n1-accepted-case-on-release-v0-2: frontends/shell/src/project/reopenNotices.test.ts
origin/cut/sitting-result-logs-on-release-v0-2: frontends/shell/src/project/reopenNotices.test.ts
origin/cut/sitting-result-logs-second-piece-on-release-v0-2: frontends/shell/src/project/reopenNotices.test.ts
origin/cut/strings-ac10-wording-5-twin-on-release-v0-2: frontends/shell/src/App.tsx, frontends/shell/src/project/reopenNotices.test.ts
origin/cut/strings-g-ac10-shell-wordings-twin-on-release-v0-2: frontends/shell/src/App.tsx, frontends/shell/src/project/reopenNotices.test.ts
origin/cut/strings-g-ad-twin-on-release-v0-2: frontends/shell/src/project/reopenNotices.test.ts
origin/cut/strings-g-n1-twin-on-release-v0-2: frontends/shell/src/project/reopenNotices.test.ts
origin/cut/strings-g-n2-twin-on-release-v0-2: frontends/shell/src/project/reopenNotices.test.ts
origin/cut/strings-g-y4-twin-on-release-v0-2: frontends/shell/src/project/reopenNotices.test.ts
origin/release/v0.2: frontends/shell/src/App.tsx, frontends/shell/src/project/reopenNotices.test.ts
```

**Step 6: the pieces in work**

```text
strings-g-ac10-wire-refusals-13-to-20: no remote branch
strings-n2-the-ask-while-an-export-runs: remote 70414feef3ca; changes the notices file: no; support files: none
```

Unnamed places on main outside the records: 0.

The custodian's note: the wire part's build commit 1e9180f1, not yet published, changes no file under `frontends/shell` (its changed paths from its base c943ade8, by git). N2 merged as PR 443.
