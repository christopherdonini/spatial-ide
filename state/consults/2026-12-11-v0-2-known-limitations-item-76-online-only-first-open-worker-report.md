# v0.2 item 76: the worker's report: one commit 20d4d1c2 on release/v0.2's branch, pushed; its four checks pass

*Filed by the custodian. The report of the worker (Sonnet) that appended item 76 on the branch cut/v0-2-known-limitations-item-76-online-only-first-open against release/v0.2 at 2e3cb4a0, under ADV-2026-12-10-39 items 4 and 5 and the five-line form `governance/forms/root/KNOWN-LIMITATIONS-V0-2-ITEM-76-ONLINE-ONLY-FIRST-OPEN-PREREGISTRATION.md`; its scripts and their outputs under its own data folder; no build and no test; by the facts script its first call was at 2026-12-11T01:19:49.334Z and its last at 2026-12-11T01:20:31.383Z, on claude-sonnet-5-5 alone, its calls Bash 16, Write 2, SubagentHandback 1; the 8 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-11T01:21:15Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (2274 bytes, sha256 464a5e51858287c8d8361a409510a2d1e8811ac5e0e3f8d5f51f0e24fffcd8a1). Nothing is changed. The custodian compared the pushed commit's file by its own script: the base's bytes, one newline and the item's bytes, and nothing more.*

---

PUSHED at 20d4d1c2b03f04e0a6f1b7dc124da4d053185de2; checks (a) to (d) all pass; numstat 4 0

Steps
- Preflight: all five checks passed. Disk was C: 46911 MB and D: 36308 MB, above both floors. item76.txt is 1779 bytes with sha256 d54c7873...33dd17, as expected.
- Step 1 (k-01-base.txt): the file at BASE is 262037 bytes, sha256 54f10aec2c3684850e544cbf28bc683b6bdda958387a075410bcf23aeb5fc76e, 568 lines, with no CR. It ends with `-->` and one newline. Items 70 to 75 are present, with 75 the last at line 566. Item 85 is at line 232. No item is numbered 76 to 84.
- Step 2 (k-02-apply.txt): old 262037 bytes (sha256 as above); new 263817 bytes, sha256 adb44ee8a00bb0dc57374cdd2ca1dc9af4473fac381d1b3f418d21c8b5aa16db.
- Step 3 (k-03-check.txt), verbatim:
  (a) true "4\t0\tKNOWN-LIMITATIONS.md"
  (b) true
  (c) true
  (d) control fails as expected: true
  ALL PASS
- Step 4: k-04-msg.txt written with the Write tool, then add and `commit -s -F` in separate calls. Commit 20d4d1c2.
- Step 5 (k-05-after.txt): `20d4d1c2b03f04e0a6f1b7dc124da4d053185de2 2e3cb4a09bee46c37d49ee7076c319d4ed9e994f`; numstat `4 0 KNOWN-LIMITATIONS.md`; porcelain empty.
- Step 6: push done once, not forced. ls-remote prints `20d4d1c2b03f04e0a6f1b7dc124da4d053185de2 refs/heads/cut/v0-2-known-limitations-item-76-online-only-first-open`, which is HEAD's hash.

Departures
- One wording difference. The brief said the file ends with the line `-->`. The last line is the long HTML comment of item 75, which ends in `-->`. The script's check was the bytes `-->` and one newline, and it passed.
- No other departures.

Files read
- KNOWN-LIMITATIONS.md in D:/wt/v02kl76, read by my scripts and by tail, grep and wc.
- item76.txt and my own k- files in D:/wt-data/v02kl76-1211.

Self-check on the four failure classes
- No cross-module code was written.
- Every completion claim points to k-03-check.txt, k-05-after.txt or the ls-remote output.
- No user-facing message was added by this commit.
- Check (d) reached its assertion: the control failed as expected.
- Model observed: Sonnet 5.5 (claude-sonnet-5-5). No override. No context handoff received or produced.

REPORT PATH: state/consults/2026-12-11-v0-2-known-limitations-item-76-online-only-first-open-worker-report.md

No call was refused.
