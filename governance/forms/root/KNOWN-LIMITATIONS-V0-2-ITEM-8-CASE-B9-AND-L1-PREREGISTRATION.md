# KNOWN-LIMITATIONS on `release/v0.2`: item 8 takes case B9 and the reviewer's lead L1 (known-limitations-n1-accepted-case-on-release-v0-2) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main eb970eabf04f6e331582b850ca550cf8186d7326 and `release/v0.2` at 768930568a9418002d0bcd0ffae04ab1e39e4e1b. Everything below is paraphrase unless it is marked verbatim; the line and the comment sentence are byte-copied by script from the ruling at main. Rulings are cited by id and item; each is the advisor's under the delegation of 2026-11-13, not the human's words.*

## The five lines

Authority: the human's approval of ADV-2026-12-14-13, typed on 2026-12-15 (`state/directives/2026-12-15-the-humans-message-adv-2026-12-14-02-14-07-14-13-and-15-09-approved.md`), which ADV-2026-12-15-17 item 1 reads as having case B9 written into KNOWN-LIMITATIONS in the advisor's words; ADV-2026-12-15-17 items 1 to 6, the line, the comment sentence, no branch marker and the piece (`state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-17-kl-case-b9-on-release-v0-2-the-advisors-line-with-l1-a-five-line-form-the-reviewer-alone.md`); ADV-2026-12-15-10 item 4, the node and lead-data's draft (`state/drafts/2026-12-15-known-limitations-case-b9-on-release-v0-2-lead-data-draft.md`); the human's approved ADV-2026-11-26-21 items 1 and 4, a pull request against `release/v0.2` and the security posture.
Scope: `KNOWN-LIMITATIONS.md` on `release/v0.2`, 1 file; declared line budget 2 added and 1 removed by numstat: one line inserted after item 8's first line (line 115 at 76893056) and before its italic Corrected line (line 116 there), and item 8's comment line (line 117 there), which takes the comment sentence before its closing ` -->`. Over it the piece stops.
Change: in one commit on the branch cut/known-limitations-n1-accepted-case-on-release-v0-2, cut from `release/v0.2` at 768930568a9418002d0bcd0ffae04ab1e39e4e1b, the custodian's script, never typed text, inserts the line below as a line of its own after item 8's first line, byte for byte with its three leading spaces; and inserts one space and the comment sentence below before the comment's closing ` -->`, with `<date>` filled by the commit's UTC date (date -u +%F) and `<piece>` by the node's id `known-limitations-n1-accepted-case-on-release-v0-2`, as the comment's earlier sentence "Revised 2026-12-14 by strings-g-n1-twin-on-release-v0-2:" stands. Item 8's first line and every other byte of the file stay as they are. No branch marker (ADV-2026-12-15-17 item 4).
Tests+mutation: none; words only. No test, script or workflow on the branch reads item 8's words: by search at the branch's head, the files outside the documents that name KNOWN-LIMITATIONS are comments naming other items, the plan scripts and verify-cites' tests, none reading item 8. The checks are the custodian's script and the reviewer's read, below.
Out-of-scope: no code, test, ADR, CRS, persistence, wire, MCP surface or seam; no string the app shows; nothing on main, whose own item 8 this piece does not change; no other item of the file moves in number or changes; the file's header is not changed (item 4); nothing from main is merged into the branch (item 5); the sitting folder is not touched; the case is not run in the app (item 2).

## The line, verbatim, byte-copied by script from ADV-2026-12-15-17 item 2 at main

````text
   The **Row scope** options can still be changed while the approval dialog is open, and a filter can still be applied or cleared. The sentence in the Export section then follows the options and the filter as they are; the dialog does not change. The export follows the dialog: its row-scope line names the scope chosen when **Export interactive map…** was clicked. So if you click **Export interactive map…** with **Whole dataset** chosen and a filter applied, and then choose **Current view** while the dialog is open, the Export section shows the sentence above a dialog that exports the whole file, unfiltered. If the filter applied when you click the dialog's **Publish** is not the one that was applied when you clicked **Export interactive map…**, nothing is exported: the dialog closes, and the Export section says that the export was not run. This was found by reading the code; it has not been run in the app.
````

One line, 926 bytes with its final newline, sha256 `cb98863da3c9c3516187de77c9ef3c562620e41fde521107e2298151cd032fab`. Its three leading spaces are part of it.

## The comment sentence, verbatim, byte-copied by script from ADV-2026-12-15-17 item 3 at main (its two placeholders filled at the commit)

````text
Revised <date> by <piece>: the line after the item's first line, on the options and the filter changed while the approval dialog is open, is the advisor's wording (ADV-2026-12-15-17), not the human's; it records case B9 (ADV-2026-12-14-13 items 1 and 3, approved by the human) and the reviewer's lead L1 at G-N1's twin's build gate. Where the code does each clause at 768930568a9418002d0bcd0ffae04ab1e39e4e1b, by symbol: PublishControls in frontends/shell/src/publish/PublishPanel.tsx (the radios disabled only by currentViewOptionDisabled; the sentence shown on filterActive and scope "current"; the dialog rendered from the prompt fixed at prepare); PublishScope::to_query, row_scope_sentence and filter_scope_sentence, prepare_with_progress and execute_with_progress in frontends/shell/src-tauri/src/publish.rs (the query and both sentences fixed at prepare, the execute streaming the pending query); executeInStagedScope and scopeChangedOutcome in PublishPanel.tsx, checkStagedExportScope in frontends/shell/src/App.tsx and checkScope in frontends/shell/src/workspace/scope.ts (the filter compared by value; the Row scope choice is not part of ResolvedScope); LAYER_SECTIONS in frontends/shell/src/layout/contributions.ts and StudioLayout in frontends/shell/src/layout/StudioLayout.tsx (the Filter and Export sections side by side, nothing made inert). Not run in the app.
````

One line, 1376 bytes without a newline, sha256 `62c0b404237cf47fe95f869f6057055757d68e582de9ec39bb7af434c03f96a3`, as the ruling holds it, before `<date>` and `<piece>` are filled.

## The facts at the branch's head

- `KNOWN-LIMITATIONS.md` at 768930568a9418002d0bcd0ffae04ab1e39e4e1b has 573 lines. Item 8's first line is line 115, and line 116 is its italic Corrected note. Line 117 is item 8's HTML comment, one line, ending with ` -->`, the only `-->` on it; its last sentence begins "Revised 2026-12-14 by strings-g-n1-twin-on-release-v0-2:". Line 118 is empty, and item 9 begins at line 119.
- No pull request into `release/v0.2` is open at this commit (gh, the open pull requests with that base: none).
- G-N2's twin, in work against the same branch, declares KNOWN-LIMITATIONS unchanged (`governance/forms/frontends/G-N2-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md`, its declared unchanged and its block-on-sight list).
- The inserted line moves every later line of the file down by one. Forms on the branch cite lines of the file past 115 without a pin; they cite the text of their own time and are not changed. The cite check below says whether any check reads them.

## The checks, the class and the claims

- **The custodian's checks by script,** at the head, before the push:
  - `git diff --numstat origin/release/v0.2...HEAD` gives `KNOWN-LIMITATIONS.md` alone, 2 added and 1 removed;
  - the line occurs once in the file, as the line right after item 8's first line, which is byte for byte the base's line 115;
  - the filled comment sentence occurs once, inside item 8's comment, right before its ` -->`;
  - the head's file, with the inserted line and the inserted space and sentence taken out, equals the base's file byte for byte;
  - `node scripts/plan/verify-cites.mjs` in the branch's worktree at the head, its exit code (ADV-2026-12-12-27 item 6);
  - one commit, signed off.
  No build, test or app run is made: the pull request's own CI is the run.
- **The class:** the five-line form and the reviewer alone (ADV-2026-12-15-17 item 5).
- **The reviewer,** per that item:
  - reads each clause of the line and of the comment sentence against the branch's code at the head, the comment's symbols one by one;
  - says whether the approval dialog's button is labelled **Publish**, as the line has it;
  - gives the three posture sentences below.
  - A clause found untrue goes to the advisor with its words before any correction (item 5).
- **Posture** (ADV-2026-11-26-21 item 4; ADV-2026-11-29-06). The custodian's reading of the path: no `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `capabilities/` path, no command, nothing on the data plane. The reviewer gives, for (a) what docs/09 covers, (b) how the data plane admits a consumer (ADR-019, ADR-020) and (c) what the page may call (the app's commands and the files under `capabilities/`), "changes nothing", "changes" or "cannot say", in so many words.
- **Budget:** 30 minutes.
- **Gate range:** `origin/release/v0.2...HEAD`. The pull request holds no record: the form, the gate report and the ledger stay on main.
- **May claim:** that v0.2's KNOWN-LIMITATIONS item 8 says, in the advisor's words, that the Row scope options and the filter can still be changed while the approval dialog is open, what the Export section and the dialog then show, what is exported, and when nothing is, as found by reading the code.
- **May not claim:** that the case was run in the app; that the refusal's words are final (item 6: a later change of them sends the line's last sentence but one back to that piece's gates); anything of main; any duration, rate or performance.
- **The merge** is the advisor's, after the gate, the pull request's CI and the advisor's merge check; no merge of main into the branch (ADV-2026-12-15-17 item 5). The merge request carries the pull request's CI by run id and conclusion, the commit of `release/v0.2` the branch was cut from, the added lines byte-copied from the head, and the reviewer's gate by its path and gate-log row.

### Amendments

*(Opens empty; append-only.)*
