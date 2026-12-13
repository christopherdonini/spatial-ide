# The strings pieces: one table and a proposed order, for the advisor's ruling ADV-2026-12-06-34 item 3 (the custodian's)

*The custodian's, 2026-12-06. The facts are the two evidence-reader parts (`state/consults/2026-12-06-the-strings-pieces-inventory-for-adv-2026-12-06-34-item-3-evidence-reader-part-1.md` and `state/consults/2026-12-06-the-strings-pieces-inventory-for-adv-2026-12-06-34-item-3-evidence-reader-part-2.md`) and the three drafted forms they cite; the held branches are by git, from the open pull requests' branches as fetched at this commit. Nothing here is a ruling: the advisor rules the order and the groups.*

## The table

| Group | Strings | Product files (shell paths under frontends/shell/src unless named) | Form | Twin on release/v0.2 | Open PRs changing a product file | Open PRs changing a searched string |
|---|---|---|---|---|---|---|
| G-AD | Part AD's seventeen, with 15 in the human's new words | project/reopenNotices.ts, project/saveProject.ts | drafted (state/drafts/2026-12-05-part-ad-seventeen-strings-full-form-architect-draft.md) | string 2 found once in V02; the rest not searched | #373, #372, #371, #370, #369, #368, #366, #365, #363 | none |
| G-N1 | N1, with KNOWN-LIMITATIONS item 8 | src-tauri/src/publish.rs, publish/types.ts | drafted (state/drafts/2026-12-05-n1-filter-scope-sentence-with-known-limitations-item-8-full-form-architect-draft.md) | not searched | none | none |
| G-ST | C-1, C-2, W1 and W2; the advisor's two status sentences; the project's sentence (not found by part 1) | residency/residencyStatus.ts | drafted (state/drafts/2026-12-06-the-status-line-words-c-1-c-2-w1-and-w2-full-form-architect-draft.md) | same files and hits as main for the old words searched | none | none |
| G-N2 | N2 to N6, and the Extent row at A3 | feature/OpenDuringExportAsk.tsx, feature/ToolSwitch.tsx, command/CommandBar.tsx, workspace/stepRecorder.ts, engine/src/wkb.rs, admission/DescribeSummary.tsx | none | same files and hits as main | #371, #370, #369 | none |
| G-Y4 | Y4 (the reason Current view cannot be chosen yet); the Row scope sentence is N1 | publish/PublishPanel.tsx | none | same files and hits as main | none | none |
| G-AC10 | AC10's wordings 1 to 20, less 7; 13 to 20 are the kernel's refusal messages | feature/FeatureTab.tsx, App.tsx, canvas/decodeBatch.ts, attributes/values.ts, canvas/HoverReadoutView.tsx, kernel/src/skp.rs and kernel/src/dataset_ref.rs (not confirmed by reading), the eight projection error fixtures under protocol/skp/tests/data | none | same files and hits as main | #373, #372, #371, #370, #369, #368, #366, #365 | none |
| G-V | block (v)'s twenty | feature/FeatureTab.tsx, feature/ToolSwitch.tsx, layout/StudioLayout.tsx | none (ADV-2026-12-06-06 item 4 calls for the five-line form) | the files exist; marks counted per file only | #373, #372, #371, #370, #369, #368 | #373, #372, #371, #370, #369, #368 |

The file-level columns are computed by script from the lists in block A; a branch counts when it changes a product file of the group. The last column checks, in each listed branch's diff of the named file, the changed lines for the old-words spans the readers searched (block B): G-AD's string 2 only, G-N2's Extent span, G-AC10's status-bar span and the kernel's eight refusal spans in kernel/src/skp.rs, and G-V's placeholder mark. A branch can change a file without changing a string; only the last column speaks to the strings, and only for the spans named.

## Proposed order

1. The three drafted forms go on, as item 3 says: G-ST, G-N1, G-AD.
2. G-Y4: one product file, no open branch changes it.
3. G-N2: six product files; no open branch changes its searched spans.
4. G-AC10: the kernel's refusal messages and their eight wire fixtures change with the shell's words; the most holders of any group, and no open branch changes its searched spans.
5. G-V last: each branch in the table's last column changes the layout file's placeholder lines, and part 1 found the feature-tab and tool-switch rows without marks on main, untraced by git.

## Open for the readers or the advisor

- AC10-4 and AC10-6 have no old words found; the Row scope sentence of Y4 is N1's; A3's full old words were not read.
- Part 1's Unclear items 1 to 8 stand (`state/consults/2026-12-06-the-strings-pieces-inventory-for-adv-2026-12-06-34-item-3-evidence-reader-part-1.md`), among them N1's text with or without its first adjective, and the project's sentence of G-ST.

## Block A: the intersection, verbatim as the script printed it

```
G-AD
  #373 cut/a-second-save-is-announced | product: project/reopenNotices.ts, project/saveProject.ts | others: e2e/reopen.mjs
  #372 cut/shell-migration-milestone-5-pr-a | product: project/reopenNotices.ts | others: e2e/reopen.mjs
  #371 cut/identity-scan-refuses-a-null-by-name | product: project/reopenNotices.ts | others: project/reopenNotices.test.ts, e2e/reopen.mjs
  #370 cut/b2-piece-1c-step-3-recovery-offer | product: project/reopenNotices.ts | others: project/reopenNotices.test.ts, e2e/reopen.mjs
  #369 cut/text-id-reopen-with-a-recorded-declaration | product: project/reopenNotices.ts | others: project/reopenNotices.test.ts, e2e/reopen.mjs
  #368 cut/shell-scale-display | product: project/reopenNotices.ts | others: e2e/reopen.mjs
  #366 cut/partitioned-ordinal-refusal-opens-the-identity-form | product: project/reopenNotices.ts | others: e2e/reopen.mjs
  #365 cut/colour-by-refill-keeps-the-view | product: project/reopenNotices.ts | others: e2e/reopen.mjs
  #363 cut/relink-after-refusal | product: project/reopenNotices.ts | others: e2e/reopen.mjs
G-N1
  #373 cut/a-second-save-is-announced | product: - | others: KNOWN-LIMITATIONS.md, MANUAL-WALKTHROUGH.md
  #372 cut/shell-migration-milestone-5-pr-a | product: - | others: KNOWN-LIMITATIONS.md, MANUAL-WALKTHROUGH.md
  #371 cut/identity-scan-refuses-a-null-by-name | product: - | others: KNOWN-LIMITATIONS.md, MANUAL-WALKTHROUGH.md
  #370 cut/b2-piece-1c-step-3-recovery-offer | product: - | others: KNOWN-LIMITATIONS.md, MANUAL-WALKTHROUGH.md
  #369 cut/text-id-reopen-with-a-recorded-declaration | product: - | others: KNOWN-LIMITATIONS.md, MANUAL-WALKTHROUGH.md
  #368 cut/shell-scale-display | product: - | others: KNOWN-LIMITATIONS.md, MANUAL-WALKTHROUGH.md
  #366 cut/partitioned-ordinal-refusal-opens-the-identity-form | product: - | others: KNOWN-LIMITATIONS.md, MANUAL-WALKTHROUGH.md
  #365 cut/colour-by-refill-keeps-the-view | product: - | others: KNOWN-LIMITATIONS.md, MANUAL-WALKTHROUGH.md
  #363 cut/relink-after-refusal | product: - | others: KNOWN-LIMITATIONS.md, MANUAL-WALKTHROUGH.md
G-ST
  #373 cut/a-second-save-is-announced | product: - | others: MANUAL-WALKTHROUGH.md, KNOWN-LIMITATIONS.md
  #372 cut/shell-migration-milestone-5-pr-a | product: - | others: MANUAL-WALKTHROUGH.md, KNOWN-LIMITATIONS.md
  #371 cut/identity-scan-refuses-a-null-by-name | product: - | others: e2e/regression.mjs, MANUAL-WALKTHROUGH.md, KNOWN-LIMITATIONS.md
  #370 cut/b2-piece-1c-step-3-recovery-offer | product: - | others: e2e/regression.mjs, MANUAL-WALKTHROUGH.md, KNOWN-LIMITATIONS.md
  #369 cut/text-id-reopen-with-a-recorded-declaration | product: - | others: e2e/regression.mjs, MANUAL-WALKTHROUGH.md, KNOWN-LIMITATIONS.md
  #368 cut/shell-scale-display | product: - | others: e2e/layout.mjs, MANUAL-WALKTHROUGH.md, KNOWN-LIMITATIONS.md
  #366 cut/partitioned-ordinal-refusal-opens-the-identity-form | product: - | others: MANUAL-WALKTHROUGH.md, KNOWN-LIMITATIONS.md
  #365 cut/colour-by-refill-keeps-the-view | product: - | others: MANUAL-WALKTHROUGH.md, KNOWN-LIMITATIONS.md
  #363 cut/relink-after-refusal | product: - | others: MANUAL-WALKTHROUGH.md, KNOWN-LIMITATIONS.md
G-N2
  #373 cut/a-second-save-is-announced | product: - | others: MANUAL-WALKTHROUGH.md
  #372 cut/shell-migration-milestone-5-pr-a | product: - | others: MANUAL-WALKTHROUGH.md
  #371 cut/identity-scan-refuses-a-null-by-name | product: admission/DescribeSummary.tsx | others: skp/__tests__/fixtures.test.ts, MANUAL-WALKTHROUGH.md
  #370 cut/b2-piece-1c-step-3-recovery-offer | product: admission/DescribeSummary.tsx | others: skp/__tests__/fixtures.test.ts, MANUAL-WALKTHROUGH.md
  #369 cut/text-id-reopen-with-a-recorded-declaration | product: admission/DescribeSummary.tsx | others: skp/__tests__/fixtures.test.ts, MANUAL-WALKTHROUGH.md
  #368 cut/shell-scale-display | product: - | others: skp/__tests__/fixtures.test.ts, MANUAL-WALKTHROUGH.md
  #366 cut/partitioned-ordinal-refusal-opens-the-identity-form | product: - | others: MANUAL-WALKTHROUGH.md
  #365 cut/colour-by-refill-keeps-the-view | product: - | others: MANUAL-WALKTHROUGH.md
  #363 cut/relink-after-refusal | product: - | others: MANUAL-WALKTHROUGH.md
G-Y4
  #373 cut/a-second-save-is-announced | product: - | others: MANUAL-WALKTHROUGH.md
  #372 cut/shell-migration-milestone-5-pr-a | product: - | others: MANUAL-WALKTHROUGH.md
  #371 cut/identity-scan-refuses-a-null-by-name | product: - | others: MANUAL-WALKTHROUGH.md
  #370 cut/b2-piece-1c-step-3-recovery-offer | product: - | others: MANUAL-WALKTHROUGH.md
  #369 cut/text-id-reopen-with-a-recorded-declaration | product: - | others: MANUAL-WALKTHROUGH.md
  #368 cut/shell-scale-display | product: - | others: MANUAL-WALKTHROUGH.md
  #366 cut/partitioned-ordinal-refusal-opens-the-identity-form | product: - | others: MANUAL-WALKTHROUGH.md
  #365 cut/colour-by-refill-keeps-the-view | product: - | others: MANUAL-WALKTHROUGH.md
  #363 cut/relink-after-refusal | product: - | others: MANUAL-WALKTHROUGH.md
G-AC10
  #373 cut/a-second-save-is-announced | product: App.tsx | others: App.test.ts, MANUAL-WALKTHROUGH.md, KNOWN-LIMITATIONS.md
  #372 cut/shell-migration-milestone-5-pr-a | product: App.tsx | others: App.test.ts, MANUAL-WALKTHROUGH.md, KNOWN-LIMITATIONS.md
  #371 cut/identity-scan-refuses-a-null-by-name | product: App.tsx, kernel/src/skp.rs | others: App.test.ts, MANUAL-WALKTHROUGH.md, KNOWN-LIMITATIONS.md
  #370 cut/b2-piece-1c-step-3-recovery-offer | product: App.tsx, kernel/src/skp.rs | others: App.test.ts, MANUAL-WALKTHROUGH.md, KNOWN-LIMITATIONS.md
  #369 cut/text-id-reopen-with-a-recorded-declaration | product: App.tsx, kernel/src/skp.rs | others: App.test.ts, MANUAL-WALKTHROUGH.md, KNOWN-LIMITATIONS.md
  #368 cut/shell-scale-display | product: App.tsx, kernel/src/skp.rs | others: App.test.ts, MANUAL-WALKTHROUGH.md, KNOWN-LIMITATIONS.md
  #366 cut/partitioned-ordinal-refusal-opens-the-identity-form | product: App.tsx | others: MANUAL-WALKTHROUGH.md, KNOWN-LIMITATIONS.md
  #365 cut/colour-by-refill-keeps-the-view | product: App.tsx | others: MANUAL-WALKTHROUGH.md, KNOWN-LIMITATIONS.md
  #363 cut/relink-after-refusal | product: - | others: MANUAL-WALKTHROUGH.md, KNOWN-LIMITATIONS.md
G-V
  #373 cut/a-second-save-is-announced | product: layout/StudioLayout.tsx | others: -
  #372 cut/shell-migration-milestone-5-pr-a | product: layout/StudioLayout.tsx | others: -
  #371 cut/identity-scan-refuses-a-null-by-name | product: layout/StudioLayout.tsx | others: -
  #370 cut/b2-piece-1c-step-3-recovery-offer | product: layout/StudioLayout.tsx | others: -
  #369 cut/text-id-reopen-with-a-recorded-declaration | product: layout/StudioLayout.tsx | others: -
  #368 cut/shell-scale-display | product: layout/StudioLayout.tsx | others: -
counts #373:61 #372:58 #371:161 #370:148 #369:158 #368:107 #366:43 #365:19 #364:7 #363:10
```

## Block B: the span check, verbatim as the script printed it

```
#373 frontends/shell/src/layout/StudioLayout.tsx "[P6 placeholder]" changed-lines=2
#372 frontends/shell/src/layout/StudioLayout.tsx "[P6 placeholder]" changed-lines=2
#371 frontends/shell/src/layout/StudioLayout.tsx "[P6 placeholder]" changed-lines=2
#370 frontends/shell/src/layout/StudioLayout.tsx "[P6 placeholder]" changed-lines=2
#369 frontends/shell/src/layout/StudioLayout.tsx "[P6 placeholder]" changed-lines=2
#368 frontends/shell/src/layout/StudioLayout.tsx "[P6 placeholder]" changed-lines=2
```
