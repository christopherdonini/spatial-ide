# frontends/shell and KNOWN-LIMITATIONS on main: N2, the ask while an export runs, takes back the words the human said yes to, with its rare case as item 88 (strings-n2-the-ask-while-an-export-runs) — five-line

*The custodian commits this form before any change, under the short-form discipline. It is append-only once committed. The five lines are the custodian's, under ADV-2026-12-15-10 item 6 and ADV-2026-12-16-05 item 7. The item and its comment are the advisor's words, as ADV-2026-12-16-05 item 1 rules them; the worker's script takes them from the filed ruling and the filed draft, and this form does not copy them. N2's words are the human's, approved at the sitting of 2026-12-05 (ADV-2026-12-06-14 item 4). The other words here are the custodian's, not the human's.*

## The five lines

Authority:
- G-N2's form (`governance/forms/frontends/G-N2-N2-TO-N6-AND-THE-EXTENT-ROW-PREREGISTRATION.md`), with its amendments.
- G-N2's two build gates at 3dc446a6: `state/consults/gates/2026-12-15-strings-g-n2-n2-to-n6-and-the-extent-row-build-architect.md` and `state/consults/gates/2026-12-15-strings-g-n2-n2-to-n6-and-the-extent-row-build-reviewer.md`.
- ADV-2026-12-15-09, approved by the human (`state/directives/2026-12-15-the-humans-message-adv-2026-12-14-02-14-07-14-13-and-15-09-approved.md`).
- ADV-2026-12-15-10 item 6 (`state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-10-g-ac10-wording-5-held-out-the-shell-form-may-be-committed-the-four-approvals-placed.md`).
- ADV-2026-12-16-05 (`state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-05-n2-a-new-item-at-the-end-of-mains-list-in-lead-datas-words-five-line-form-the-reviewer-alone.md`), on lead-data's draft (`state/drafts/2026-12-16-known-limitations-n2-rare-case-on-main-lead-data-draft.md`).
- ADV-2026-12-17-53 items 4 and 6 (`state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-53-the-docs-only-form-stands-the-five-twins-all-wait-the-three-unbuilt-main-pieces-go-first.md`).
- ADV-2026-12-17-54 item 2 (`state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-54-c3s-d-1-words-in-the-pr-body-n2s-item-88-between-87-and-90-op-1-stands-the-wire-form-gate-goes-out.md`), which places the item.
- The PLAN node `strings-n2-the-ask-while-an-export-runs`.

Scope: four files on main.
- `frontends/shell/src/feature/OpenDuringExportAsk.tsx` and `frontends/shell/src/App.selection.test.tsx`: each goes back to its blob at 3dc446a6, the blobs both of G-N2's build gates read. The first file's ask line and its header comment carry N2 again. The second carries again N2's assertion and its recorded mutation M-N2.
- `frontends/shell/MANUAL-WALKTHROUGH.md`: row W11 goes back to its bytes at 3dc446a6. At this form's commit, main's row differs from that one in a single span after "are read again here. ", and nowhere else; the custodian's script shows this.
- `KNOWN-LIMITATIONS.md`: item 88 and its source comment go in after item 87's comment line and before item 90, set off by empty lines as the items around them are. No other line changes, and the numbers of the list on main since v0.1.0 ascend.
- Declared ceiling: 40 changed lines by `git diff --numstat origin/main...HEAD` (insertions plus deletions), with 0 deletions in `KNOWN-LIMITATIONS.md`.
- The piece stops if it goes over the ceiling, touches a fifth file, or finds 88 taken at its cut (ADV-2026-12-17-53 item 6).

Change: one commit by a worker, on a branch cut from main at or after this form's commit.
- Before it changes anything, the worker checks by script that:
  - the two files still have the blobs that this form's consult gives for main;
  - W11 still differs from 3dc446a6's row in that one span alone;
  - the list still ends 87, then 90.
  A check that fails is a stop.
- The two files are written from 3dc446a6's blobs by git.
- W11's row is replaced whole by 3dc446a6's row, by script.
- The item is the fence of ADV-2026-12-16-05 item 1. The comment is the last fence of lead-data's draft, with its placeholder filled as `ADV-2026-12-16-05 item 1`. The script takes each from the filed file, checks it against the size and sha256 that this form's consult gives, and inserts it. None of it is typed.
- The script then asserts:
  - each fenced text stands once in the file, byte for byte;
  - the rest of the file is equal to the base's;
  - the list's numbers ascend at the head (ADV-2026-12-17-54 item 2).

Tests+mutation: the worker runs each of these in the foreground and records its exit code.
- The preparation the shell's tests need: `npm ci` where `node_modules` is missing, in `frontends/shell` and in `renderer/bundle-viewer`, then the shell's `npm run build`.
- `npx vitest run src/App.selection.test.tsx` in `frontends/shell`, all green.
- The recorded mutation M-N2, as the restored file's comment gives it: the ask line's text put back to main's text at this form's commit. The expected failure is in that test, at the assertion the comment names. The file is then restored and checked equal to 3dc446a6's blob.
- The numstat.
- `node scripts/plan/verify-cites.mjs`, with the 600000 ms limit.
- `node scripts/plan/verify-quotes.mjs`.

The gate is the reviewer alone (ADV-2026-12-16-05 item 7). It checks:
- by script, the bytes of the three restored places against 3dc446a6, and the item's two fences against the ruling;
- by symbol, each clause of the item and of its comment against the code at the piece's head;
- the three posture sentences, and whether the change reaches an integration binary. By the custodian's reading it reaches the shell app, through the ask's line.

Out-of-scope:
- The piece touches none of §21a's four categories: no ADR, no security posture, no data plane or wire, and no stated guarantee or invariant.
- Any other string, row, item or comment.
- How often the case happens, and any word on it (ADV-2026-12-16-05 item 3).
- Item 10's sentence beside a dataset kept open by its export: a docs-lane lead (item 5).
- N2's twin on `release/v0.2`: a node of its own after the merge, whose draft says first whether the case exists there (item 8).
- The e2e suites; macOS and Linux; the packaged build.

Budget: 90 minutes for the worker's commit. The gate is timed apart.

## Open point 1, by the custodian's script (ADV-2026-12-16-05 item 2)

The custodian's script ran, read only, at main 4ac3b194 (`state/consults/2026-12-17-strings-n2-the-ask-while-an-export-runs-open-point-1-custodian-check.md`, which carries both scripts whole and their outputs). It found:

- N2's text, the fence of lead-data's draft, equal to the ask's line at 3dc446a6 (joined across its source lines), and standing once, as a whole string, in that commit's `App.selection.test.tsx`;
- W11's span as 3dc446a6 holds it standing once in that commit's walkthrough, and the span the N2-leaves piece wrote standing once at e690db92; main's row holds neither, for W11 was changed again after e690db92, and the second script shows that main's row differs from 3dc446a6's in one span alone;
- the two files at main equal to their blobs at e690db92, with the blob ids of main and of 3dc446a6;
- item 88 free on main, the list ending 87, then 90;
- the item and its comment, with the size and sha256 of each, equal to the ruling's.

Its last line, verbatim: `RESULT: N2 stands at 3dc446a6 as the draft relies on it`.

## Rule (00)

- At this form's commit no pull request is open; the custodian's filing script checked this. PR 441 (C-3's row), which appended Part AL to the walkthrough, was merged into main before this commit.
- The shell twin on `release/v0.2` is in work on another branch. None of its files is one of the four here; the custodian's filing script checked this.

## The three rules (ADV-2026-12-17-39 item 4, `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-39-the-design-message-item-3-noted-at-the-migration-plans-end-three-rules-on-shell-forms-the-finishing-pass.md`)

The human's three rules are byte-copied below from lines 20 to 22 of `state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md`, sha256 9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9:

```text
- An operation says which records it will use, and how many when that is known, beside its button.
- Scrolling never changes a control that is not open.
- Opening a tool never moves the map.
```

The custodian's reading, for the gate to check:

- **Rule 1** (an operation says which records it will use beside its button): not touched. The piece changes the text of the ask's line alone. It adds, removes and moves no operation or button. Whether the ask's buttons keep the rule is as on main, and the piece does not change it.
- **Rule 2** (scrolling never changes a control that is not open): not touched. No handler, control or style changes. Main's ask differs from 3dc446a6's only in its line's text and its header comment, and the piece puts those two back.
- **Rule 3** (opening a tool never moves the map): not touched. No view, camera or fit code changes, and the ask's placement is as on main.

## Amendment 1 — ADV-2026-12-17-57 (the custodian's words, not the human's; the ruling is filed at `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-57-n2s-d-1-item-88s-bold-first-sentence-takes-the-condition-in-the-gates-words-one-commit-on-the-branch.md`)

1. **Item 88's first line,** after finding D-1 of the reviewer's gate (`state/consults/gates/2026-12-17-strings-n2-the-ask-while-an-export-runs-build-reviewer.md`), is the first line of the fence in item 2 of ADV-2026-12-17-57. The item's second line, its comment, its number and its place are unchanged.
2. **The byte check** takes the item as that fence: 1356 bytes without a final newline, sha256 b1d9bd12222f171afe0c99a4d6ea7b4a7611c28ca9e0a8eb0968238cf2d49a80, in place of the 1302 bytes and sha256 b852ecf4e81a8e292f36e3835358a40f88a18028757b54f036199fdb4a30eec3 of the fence of ADV-2026-12-16-05 item 1.
3. **The change is one commit on the branch,** 70414feef3ca998a6b0dd746bd14def2b8c0c186 on dc0116f0ee7751a64903cac8e7d913253afe8828, made by script. It replaces the item's first line and nothing else. By the ruling the reviewer does not read it again. The pull request is 443; its body says the head differs from the gated commit by this one line.
