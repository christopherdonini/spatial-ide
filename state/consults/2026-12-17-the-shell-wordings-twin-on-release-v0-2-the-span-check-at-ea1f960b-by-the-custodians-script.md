# The shell wordings twin on release/v0.2: the span check at ea1f960b by the custodian's script

*The custodian's span check of the twin's form, its Order step 2 and its Amendment 1 item 10 (`governance/forms/frontends/G-AC10-SHELL-WORDINGS-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md`), read only, run at the form's commit on main against release/v0.2's tip, with the open pull requests into release/v0.2. Two scripts written fresh for this check (5778 bytes, sha256 871110652fa5e7f1569969e454c763c7da3cc6db4993f594c6d59cfbed2656c8; and 3616 bytes, sha256 eca0345d669e086695825da1fedb35c664259ee35139f02a8988eeaaa24c167d), their outputs below byte for byte, one after the other. The first checks PR 422's net change against the tip as it stands, and searches the product files that differ for the lines that change removed. The second reads the files where that change does not apply as it stands. Every place the draft names is found as the draft names it. The change applies to the tip as it stands in eleven of the thirteen files. In the other two, the Feature tab and its test, it does not: neither file changed since the draft read the branch at fb6e881f, and each line that differs from main before PR 422 is the mark the branch still carries, or the Feature tab's header sentence, which the form's Amendment 1 items 2 and 3 (the draft's open points 1 and 2) already take. No file holds more of the removed lines on the branch than on main before PR 422, and no pull request into release/v0.2 is open. The build may go (the Order step 3). A consult: no gate-log row.*

---

# Span check, the shell wordings twin (Order step 2): main ea1f960b1a932080adab1a029b939be7927ad705; release/v0.2 1f83f81147233820faea920d8aec206c0e62b279; generated 2026-12-17T18:03:40Z

PR 422 net change on main: the diff from its merge commit 8084bce7db5ab236f0353d9234f6a5c8d19781c7's first parent e6f0d36110f50acb81f06ec2f70f9d0aa155db44 to the merge, 13 files, 26882 bytes, sha256 17a4f14fa1b8d302372b5f2fd796583c0c7d4ac55655c6273ae49d5b7fdefd97. Read only: a scratch index holds the branch tip; nothing in any checkout changes.

## Each file: its blob at the first parent against the branch tip
- frontends/shell/e2e/attributes.mjs (+1/-1 on main): same blob
- frontends/shell/src/App.attributes.test.tsx (+1/-1 on main): differs on the branch
- frontends/shell/src/App.lateResult.test.tsx (+1/-1 on main): differs on the branch
- frontends/shell/src/attributes/values.test.ts (+14/-0 on main): same blob
- frontends/shell/src/attributes/values.ts (+4/-3 on main): same blob
- frontends/shell/src/canvas/HoverReadoutView.test.tsx (+5/-3 on main): same blob
- frontends/shell/src/canvas/HoverReadoutView.tsx (+7/-5 on main): same blob
- frontends/shell/src/canvas/decodeBatch.test.ts (+19/-1 on main): same blob
- frontends/shell/src/canvas/decodeBatch.ts (+6/-5 on main): same blob
- frontends/shell/src/feature/FeatureTab.test.tsx (+8/-5 on main): differs on the branch
- frontends/shell/src/feature/FeatureTab.tsx (+9/-7 on main): differs on the branch
- frontends/shell/src/table/TableTab.test.tsx (+1/-1 on main): same blob
- frontends/shell/src/testUtils/attributeBatchIpc.ts (+3/-2 on main): same blob
Same blob: 9 of 13.

## PR 422 net change applied to the branch tip, checked only (git apply --cached --check against a scratch index of the tip)
exit 1
```text
Checking patch frontends/shell/e2e/attributes.mjs...
Checking patch frontends/shell/src/App.attributes.test.tsx...
Checking patch frontends/shell/src/App.lateResult.test.tsx...
Hunk #1 succeeded at 615 (offset -7 lines).
Checking patch frontends/shell/src/attributes/values.test.ts...
Checking patch frontends/shell/src/attributes/values.ts...
Checking patch frontends/shell/src/canvas/HoverReadoutView.test.tsx...
Checking patch frontends/shell/src/canvas/HoverReadoutView.tsx...
Checking patch frontends/shell/src/canvas/decodeBatch.test.ts...
Checking patch frontends/shell/src/canvas/decodeBatch.ts...
Checking patch frontends/shell/src/feature/FeatureTab.test.tsx...
error: while searching for:
  it("the notice and the last-click line name each end reason in their own words", () => {
    mount({ notice: { kind: "ended", reason: "coverage-lost", dropped: 2 }, lastClick: { kind: "session-ended", reason: "coverage-lost" } });
    expect(text(".feature-notice"), "the coverage-lost notice").toBe(
      "The selection ended: 2 selected features were dropped, because the source watch lost coverage of the file."
    );
    expect(text(".feature-last-click-session-ended"), "the coverage-lost last-click line against sessionEndedText").toBe(sessionEndedText("coverage-lost"));
    expect(text(".feature-last-click-session-ended"), "the coverage-lost last-click line names the lost watch").toContain("lost coverage");
    mount({ lastClick: { kind: "session-ended", reason: "source-changed" } });
    expect(text(".feature-last-click-session-ended"), "the source-changed last-click line").toContain("The source file changed");
  });
error: patch failed: frontends/shell/src/feature/FeatureTab.test.tsx:221
error: frontends/shell/src/feature/FeatureTab.test.tsx: patch does not apply
Checking patch frontends/shell/src/feature/FeatureTab.tsx...
error: while searching for:
 * Labels: Feature, Pin, Zoom to selection and Clear selection are the human's (Amendment 1 A11), as are the words
 * `Selected, ignoring filter` (the plan's section 3 label; only that count is shown, A9). The two refusals' texts are
 * HoverReadoutView's own constants. Every string here still marked `[P6 placeholder]` is a P6 placeholder; the twelve unmarked under ADV-2026-12-06-10 item 1 are read as the human's yes to each as it stands (ADV-2026-12-06-06 item 3).
 */
/** Whether the inspected feature is drawn. Decided by App from a current view box only (Amendment 2 item 2 (c)): with
error: patch failed: frontends/shell/src/feature/FeatureTab.tsx:31
error: frontends/shell/src/feature/FeatureTab.tsx: patch does not apply
Checking patch frontends/shell/src/table/TableTab.test.tsx...
Checking patch frontends/shell/src/testUtils/attributeBatchIpc.ts...
```

## Other places: the 35 distinct lines PR 422 removed (trimmed, 20 characters or more), searched in the 262 product files outside the 13 that differ between the first parent and the tip (state/, governance/, site/, spikes/ left out)
Files holding more of those lines on the branch than at the first parent: 0.

## Open pull requests into release/v0.2
None open; no path is shared.

## The second part (2026-12-17T18:05:00Z): the files where the change does not apply as it stands
The twin's draft read release/v0.2 at fb6e881fc569f60b1c003ea44154e457545531e6. For each such file: whether it changed between that commit and the tip, and each line that differs between main before PR 422 (e6f0d36110f50acb81f06ec2f70f9d0aa155db44) and the tip, classed by script: a line that differs only by the mark `[P6 placeholder]` and its space; or the header sentence of the Feature tab; or other.

### frontends/shell/src/feature/FeatureTab.test.tsx
Changed since fb6e881f: no.
Lines that differ only by the mark: 8; the header sentence: 0; other: 0.

### frontends/shell/src/feature/FeatureTab.tsx
Changed since fb6e881f: no.
- the header sentence: main before PR 422 has it with the words about the twelve unmarked strings; the tip has `Everything else is a P6 placeholder.`
Lines that differ only by the mark: 12; the header sentence: 1; other: 0.

Other differences in the two files: 0.
