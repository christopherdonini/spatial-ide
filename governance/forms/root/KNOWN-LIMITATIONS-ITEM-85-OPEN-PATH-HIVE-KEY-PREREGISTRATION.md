# KNOWN-LIMITATIONS item 85: a file in a folder named `<name>=<value>` reads the folder's value in its column of that name — five-line short form (`AUTONOMY.md` §21d)

Committed before any change, per the short-form discipline; append-only once committed. The docs lane's piece the advisor placed in its ruling ADV-2026-12-03-16 (`state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-16-item-85-goes-by-a-pull-request-part-3-path-filled.md`), items 2 to 5, under the human's delegation of 2026-11-13: item 85 as a piece of its own, by a pull request, beside lead-data's draft of the open path's full form, waiting for neither PR 363 nor the fix. The words are the advisor's, ruled in ADV-2026-12-03-15 (`state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-15-known-limitations-item-85-worded-lead-datas-draft-with-six-changes.md`). Drafted by the custodian.

- **Its class:** the five-line form and the reviewer alone (ADV-2026-11-16-06 item 2 (b), as ADV-2026-12-03-16 item 2 places it). Documents only: none of item 2 (a)'s grounds, and under 150 lines and 8 files (§21c).
- **The posture line (ADV-2026-11-29-06):** the reviewer's gate says, for each of (a) what docs/09 covers, read whole, (b) how the data plane admits a consumer (ADR-019, ADR-020) and (c) what the page may call (the app's commands and the files under capabilities/), "changes nothing", "changes" (with what and where) or "cannot say".
- **Rule (00) at this commit:** KNOWN-LIMITATIONS items count as paths (rule (00a)), and item 85 is a new one. The custodian checked by gh over every open pull request at this commit (363, 364, 365, 366, 367, 368, 369, 370, 371, 372, 373): 9 touch KNOWN-LIMITATIONS.md (363, 365, 366, 368, 369, 370, 371, 372, 373); none adds an item 85, and by each one's own diff against its base none has a hunk within ten lines of line 231, the heading before which the item goes at this commit's parent. No protocol/ path is touched.
- **Merge:** on main as its base, by the advisor's merge check. The node names its branch, cut/known-limitations-item-85-open-path-hive-key, and takes its pull request with `done` in the closing records (ADV-2026-12-03-16 item 5; ADV-2026-12-01-14).
- **The records:** the custodian keeps the PLAN node on main. The branch carries no PLAN file and no generated file.

```
Authority: PLAN node known-limitations-item-85-open-path-hive-key; the advisor's rulings under the human's delegation of 2026-11-13: ADV-2026-12-03-15 (state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-15-known-limitations-item-85-worded-lead-datas-draft-with-six-changes.md), items 1 to 6, the words, and ADV-2026-12-03-16 (state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-16-item-85-goes-by-a-pull-request-part-3-path-filled.md), items 1 to 5, the route; ADV-2026-12-03-13 item 8 and ADV-2026-12-03-14 item 12 (the item ahead of the fix); lead-data's draft (state/drafts/2026-12-03-open-path-hive-key-known-limitations-item-lead-data-draft.md); the probe's three reports (state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-tester-report.md; state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-2-tester-report.md; state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-3-tester-report.md); the architect's read (state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-architect-read.md); KNOWN-LIMITATIONS items as disjoint paths (rule (00a)).
Scope: KNOWN-LIMITATIONS.md alone on the branch: one insertion under the v0.1.0 heading, after the "Found 2026-11-16" paragraph, its comment and the blank line that follows them, and before "## On main since v0.1.0"; 1 file; declared budget exactly 9 lines inserted and 0 deleted by §21c's counting (the fence's 8 lines and one blank line after it), this form excluded; PLAN.yaml (this node's record) stays on main.
Change: the inserted text is the fence of ADV-2026-12-03-15 item 6, byte for byte as filed on main, but for one replacement (ADV-2026-12-03-16 item 3): its one marker PART-3-PATH becomes state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-3-tester-report.md; the custodian copies it by script from the filed ruling, never typed, in one commit on the branch cut/known-limitations-item-85-open-path-hive-key; no other line of the file changes.
Tests+mutation: none added or changed (documents only). The reviewer checks ADV-2026-12-03-16 item 4's list: the inserted text against the fence by script, with the one replacement; each of the six changes of ADV-2026-12-03-15 item 2 against the probe's filed reports, and the filter's sentence against build_sql at the tag and on main; that each path and test name in the item's two comments exists on main; the three posture sentences; and, by the diff, that no other line changes. A clause the reports or the code do not bear out goes to the advisor, who rules the words anew under a new id.
Out-of-scope: none of ADR / security / wire / guarantee is touched: no ADR file, nothing under protocol/, no code, no test, no string the app shows; the released records (the release notes, the walkthrough) are not changed; the fix's piece (PLAN node open-path-hive-key-and-footer-column-alignment) changes or removes this item later, its words going to the advisor again (ADV-2026-12-03-15 item 5).
```

### Amendments

*(Opens empty; append-only.)*

## Amendment 1 — 2026-12-03 — the custodian's: the gate's PASS WITH NOTES at 9d570ea9; the size; CI at the head; to the merge check

*References only. Nothing above is edited.*

1. **The gate.** The reviewer's gate, the reviewer alone, at 9d570ea9672c890d4ffe35678a6ddda28ac6508b gave PASS WITH NOTES, the gate log's row 974, attempt 1. Its report is filed at `state/consults/gates/2026-12-03-known-limitations-item-85-open-path-hive-key-gate-at-9d570ea9-reviewer.md` (sha256 of the file as filed 29899eaac97a83e16d1f9bc5859fb8b66c8de2900a7129f3822039156daea25c).
   - There is no Correctness, Evidence or Documentation finding, so there is no correction round, and no clause of the item goes to the advisor (ADV-2026-12-03-16 item 4).
   - The inserted text equals the fence of ADV-2026-12-03-15 item 6 with its one replacement, by the reviewer's script. Each of the six changes of its item 2 is borne out by the probe's filed reports; the filter's sentence holds against build_sql at the tag and on main; every path and test name in the two comments is on main.
   - The posture changes nothing for (a), (b) and (c) (ADV-2026-11-29-06).
   - Two notes, observations and not findings, for the advisor's sight: N1, on the first comment's closing words about build_sql; N2, on the scope of the "On main" sentence on a key that names no column.
2. **The size.** By the numstat from the merge base 6fd7886b to 9d570ea9: 9 lines inserted and 0 deleted in KNOWN-LIMITATIONS.md, the one file the Scope names, at its declared 9.
3. **CI at 9d570ea9.** Every run at the head ended in success: 47144553017 Ported notices (push), 47144603660 DCO sign-off (pull_request), 47144603801 Ported notices (pull_request), 47144603873 Exposure scan (pull_request). Every check on the pull request passes at the head: 4 checks over 4 runs, each read at this head. Governance CI does not run for this path, by its pull request path filter (the gate's item 6).
4. **Next:** the pull request out of draft and the merge request to the advisor, under ADV-2026-12-01-14's first way: the node names its branch and takes the pull request with `done` in the closing records.

## Amendment 2 — 2026-12-03 — the custodian's: merged; main's runs; the closing records

*References only. Nothing above is edited.*

1. **Merged.** PR 378 is merged at its head 9d570ea9672c890d4ffe35678a6ddda28ac6508b by the merge commit 281982def210240fd5bccda13f06fc90a2dc2b20, by GitHub, at 2026-12-03T16:22:33Z, on the advisor's MERGE verdict, filed at `state/consults/merge-checks/PR-378-9d570ea9672c.md`. By the verdict, the gate's N1 needs no words, and N2 is taken up when the fix's piece revises the item.
2. **Main's runs at the merge commit,** each completed with success: Exposure scan 47149820267, Ported notices 47149820407, Pages — plan, site, deploy 47149820466.
3. **The closing records,** by literal paths, as logged at 2026-12-03T16:23:56Z (date -u, the hold note): the worktree D:/wt/kl85, removed, with its branch kept. It had no target. The reviewer's scripts under D:/wt-data/kl85-gate are kept.
4. **The node is done** in PLAN.yaml, with evidence `{pr: 378}` (ADV-2026-12-01-14, the first way).
