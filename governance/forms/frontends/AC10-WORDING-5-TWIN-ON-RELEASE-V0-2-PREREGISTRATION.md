# frontends/shell and KNOWN-LIMITATIONS on release/v0.2: wording 5's twin, the attributes line (strings-ac10-wording-5-twin-on-release-v0-2) — five-line

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. The five lines are the architect's draft (`state/drafts/2026-12-17-the-attributes-line-ac10-wording-5-twin-on-release-v0-2-architect-draft.md`, its section 2), byte-copied by script, sha256 9e39bd26cfd9b471d6176f21905129a0757d2ad88ae61633380c3dc7e3720fb3 as the draft has them, with two changes ADV-2026-12-17-32 item 9 orders or allows: the filed paths of the rulings the draft cites from its brief, on the Authority line, and the ruling's own path beside the draft's. The words are the architect's and the custodian's, not the human's.*

## The five lines

- **Authority:** as wording 5's form, plus:
  - wording 5's form at 74f4b2ac with its Amendments 1 to 3;
  - ADV-2026-12-16-02 part A, item 1, last bullet;
  - ADV-2026-12-16-13 item 6 and ADV-2026-12-16-20 item 4 (the twin takes ADV-2026-12-16-20's texts);
  - ADV-2026-12-06-40 item 5 (the twins: the same strings as they apply on that branch, their own form of the same class, the range from release/v0.2, no merge of main, no record path, the advisor checks and merges);
  - ADV-2026-12-15-07 item 25 (the twin's draft searches release/v0.2 for its Olds first);
  - ADV-2026-12-06-14 item 7 (the advisor's draft, `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-for-the-humans-approval-on-all-the-strings-of-the-sitting-so-far-not-the-humans-words.md`; the human's approval, `state/directives/2026-12-06-the-humans-message-adv-2026-12-06-32-14-and-11-approved-the-toolchain-stays-the-results-of-labs-10-and-11-as-leads-for-the-advisor.md`), ADV-2026-11-26-21 item 1 (the advisor's draft, `state/consults/2026-11-26-advisor-draft-adv-2026-11-26-21-for-the-humans-approval-release-v0-2-pull-requests-the-final-merge-a-note-on-adr-020-not-the-humans-words.md`; the human's approvals, `state/directives/2026-11-28-the-humans-message-adv-2026-11-26-21-adv-2026-11-27-39-and-adv-2026-11-27-45-approved-the-old-window-closed.md` and `state/directives/2026-11-29-the-humans-message-adv-2026-11-26-21-adv-2026-11-27-39-and-adv-2026-11-27-45-approved-again.md`) and ADV-2026-12-17-30 item 3 (`state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-30-the-approval-filed-as-17-10-has-it-n1-taken-the-order-on-release-v0-2-the-version-last.md`), as the draft cites them (ADV-2026-12-17-32 item 9; the paths added by the custodian);
  - ADV-2026-12-17-32 items 9 and 10 (`state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-32-the-two-twin-drafts-ruled-wording-5-first-the-shell-wordings-second-one-twin-for-the-block-v-marks.md`), which rule this draft's open points and dispatch the piece;
  - this draft (`state/drafts/2026-12-17-the-attributes-line-ac10-wording-5-twin-on-release-v0-2-architect-draft.md`).
- **Scope:** the same three files as wording 5's form, on the branch. The line numbers differ.
  - `frontends/shell/src/App.tsx` at fb6e881f: the constant is on line 834, and the doc comment's first sentence is on line 828. On main they were on lines 859 and 853.
  - `frontends/shell/src/App.attributes.test.tsx`: the test's assertion is on line 216, as on main.
  - `KNOWN-LIMITATIONS.md`: item 51's second line is line 477 and its comment line is line 478. On main they were 478 and 479.
  - Ceiling: 30 changed lines, counted by `git diff --numstat $(git merge-base origin/release/v0.2 HEAD) HEAD`. A fourth file, or a count over 30, stops the piece.
- **Change:** as wording 5's form, with its amendments' texts in place. One branch cut from origin/release/v0.2, and the two-commit route of Amendment 1. The differences:
  - (2) The doc comment's first sentence becomes main's merged sentence, byte for byte from `pr427-net.diff` (open point 4). D1 is already inside it.
  - (3) The New line is built by script from the branch's own Old line: one space and the three sentences of ADV-2026-12-16-20 item 1, after the anchor sentence. The size and hash are computed by the script. They do not equal the form's 2379 bytes and `56c5d0de…` (open point 1).
  - (4) The New end is ADV-2026-12-16-20 item 2's text.
- **Tests+mutation:**
  - The test keeps its name. Its assertion on line 216 becomes the exact match, as on main.
  - M-1 is observed at the twin's own first commit. The RECORDED MUTATION comment names that commit in full, in the second commit (open point 3).
  - Checks, each with its exit code, at the twin's head:
    - the shell's vitest run, whole;
    - `npx tsc --noEmit`;
    - the shell's build;
    - `node scripts/plan/verify-cites.mjs`, in the foreground (ADV-2026-12-12-27 item 6). The script exists on the branch.
- **Out-of-scope:**
  - main;
  - every other line of KNOWN-LIMITATIONS, including item 51's own Colour-by refill sentence as the branch has it;
  - the Feature tab's `NOT_HELD_TEXT` and the Table's not-held text;
  - the canvas, residency and limits files;
  - the e2e suites and their README;
  - `MANUAL-WALKTHROUGH.md`, unless the AC12 check finds a sentence untrue;
  - the G-AC10 shell twin's strings;
  - any merge of main;
  - the sitting folder (ADV-2026-12-06-40 item 5).
  - The line names no §21a category, as Round 25 requires.

Budget: 60 minutes (the draft's open point 7, as ruled).

## The open points as ruled (ADV-2026-12-17-32 item 9; paraphrase)

1. (a): item 51's New line is built by script from the branch's own Old line, with the draft's reverse check (its section 6); its size and sha256 are recorded in the worker's report and checked by the reviewer.
2. (a): the New end is ADV-2026-12-16-20 item 2's text (`state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-20-wording-5-n1-is-right-the-third-sentences-end-and-the-comments-end-change-the-changed-spans-read-again.md`), byte for byte. **The gap, named:** three of the files it names are not in release/v0.2's tree and are on main (the draft's open point 2: lead-data's draft, the approved draft ADV-2026-12-15-11 and the approval message). They resolve once the branch reaches main after the tag.
3. (a): M-1 is observed on the twin's own first commit, and the RECORDED MUTATION comment names that commit in full, in the second commit.
4. (a): the doc comment's first sentence is main's merged sentence, byte for byte from PR 427's merged diff.
5. The custodian's Rule (00) check before the cut: at this form's commit no pull request into release/v0.2 is open, so no path is shared.
6. The rulings are as the draft cites them; their filed paths are on the Authority line.
7. The five-line form, the reviewer alone.

Every text the piece writes is taken by script from its source, not from the draft's fences: wording 5's form (`governance/forms/frontends/AC10-WORDING-5-THE-ATTRIBUTES-LINE-ON-MAIN-PREREGISTRATION.md`) with its Amendments 1 to 3, PR 427's merged diff (merge commit 5dac7de9 against its first parent 9c12278b) and ADV-2026-12-16-20. The draft's sections 3 to 6 are the worker's and the reviewer's guide. The branch's tip at this form's commit is 8a3f6cf1487fb15b2f986e407f90f062eea76091; between the draft's fb6e881f and it only `frontends/shell/MANUAL-WALKTHROUGH.md` changed, so the Scope's line numbers hold.

## The three rules (ADV-2026-12-17-39 item 4)

The human's three rules, lines 20 to 22 of `state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md`, byte-copied, sha256 9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9:

```text
- An operation says which records it will use, and how many when that is known, beside its button.
- Scrolling never changes a control that is not open.
- Opening a tool never moves the map.
```

- **Rule 1** (an operation says which records it will use, beside its button): not touched. The piece changes one status-line sentence, a doc comment, a test's assertion and two lines of KNOWN-LIMITATIONS item 51; no operation and no button changes.
- **Rule 2** (scrolling never changes a control that is not open): not touched. No control and no scroll handling changes.
- **Rule 3** (opening a tool never moves the map): not touched. No tool, camera or fit code changes; the status line's text is all that the user sees change.
