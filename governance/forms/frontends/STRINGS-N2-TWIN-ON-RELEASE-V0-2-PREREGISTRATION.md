# strings-n2-twin-on-release-v0-2: N2, the ask while an export runs, and its rare case as item 88, on release/v0.2 (five-line form)

*The custodian commits this form before any change, under the short-form discipline. It is append-only once committed. It is written from the architect's draft (`state/drafts/2026-12-18-strings-n2-twin-on-release-v0-2-architect-draft.md`, read at release/v0.2 270ab47f) with the answers of ADV-2026-12-18-13 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-13-the-n2-twins-form-may-be-written-branch-words-by-exact-replacements-in-mains-bytes-open-point-3-is-c.md`), as that ruling allows. The five lines are the custodian's. The item's words and the comment's branch words are the advisor's, under the human's approval of ADV-2026-12-15-09. None of this form is the human's words but the three rules, byte-copied below.*

## The five lines

Authority:
- Main's form `governance/forms/frontends/STRINGS-N2-THE-ASK-WHILE-AN-EXPORT-RUNS-PREREGISTRATION.md`, with its Amendment 1.
- ADV-2026-12-15-09 items 1 and 3, approved by the human (`state/directives/2026-12-15-the-humans-message-adv-2026-12-14-02-14-07-14-13-and-15-09-approved.md`); the approved draft is `state/consults/2026-12-15-advisor-draft-adv-2026-12-15-09-for-the-humans-approval-n2-goes-in-as-approved-the-rare-case-into-known-limitations.md`.
- ADV-2026-12-17-57 item 5 (`state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-57-n2s-d-1-item-88s-bold-first-sentence-takes-the-condition-in-the-gates-words-one-commit-on-the-branch.md`).
- ADV-2026-12-17-53 items 5 and 6 (`state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-53-the-docs-only-form-stands-the-five-twins-all-wait-the-three-unbuilt-main-pieces-go-first.md`).
- ADV-2026-12-18-11 items 1 and 11 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-11-the-wire-twin-option-a-its-own-net-diff-by-script-the-table-named-the-three-twins-may-be-in-work.md`).
- ADV-2026-12-18-13, items 1 to 8 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-13-the-n2-twins-form-may-be-written-branch-words-by-exact-replacements-in-mains-bytes-open-point-3-is-c.md`).
- ADV-2026-11-26-21 item 1, as the human approved it (`state/directives/2026-11-28-the-humans-message-adv-2026-11-26-21-adv-2026-11-27-39-and-adv-2026-11-27-45-approved-the-old-window-closed.md`).
- The PLAN node `strings-n2-twin-on-release-v0-2`.
- The architect's draft named above.

Scope: four files on release/v0.2.
- `frontends/shell/src/feature/OpenDuringExportAsk.tsx`, `frontends/shell/src/App.selection.test.tsx` and `frontends/shell/MANUAL-WALKTHROUGH.md`: pull request 443's net diff restricted to these three paths (ADV-2026-12-18-13 item 3). The ask's line and its header comment carry N2, RB12a gains its assertion, and row W11 becomes the diff's '+' row.
- `KNOWN-LIMITATIONS.md`: item 88 and its comment, in the branch words of ADV-2026-12-18-13 items 1 and 2, after item 77's comment line, set off by one empty line, at the end of the file. No other line changes.
- Declared ceiling: 40 changed lines by `git diff --numstat $(git merge-base origin/release/v0.2 HEAD) HEAD` (insertions plus deletions), with 0 deletions in `KNOWN-LIMITATIONS.md` (ADV-2026-12-18-13 item 8). An overrun is class 8, and this line is never edited to match.
- The piece stops if it goes over the ceiling, touches a fifth file, finds 88 taken at its cut, or finds an item numbered 88 or higher in "## On main since v0.1.0" at its cut.

Change: one commit by a worker, on a branch cut from origin/release/v0.2's tip of its moment (now 270ab47f). Nothing is merged into it, and no commit of main is picked or merged (ADV-2026-12-17-53 item 5).
- The patch is `git diff 883e2ce6c968d06f865e9ff0dc965272580e76be a781fc0607e059db731933b2853c2363da7669fc --` over the three paths: the first parent of pull request 443's merge to that merge. The worker exports it once to a file and prints the file's size and sha256 by script; nobody edits the file. It runs `git apply --check` and then `git apply` on it, with no 3-way, no fuzz and no whitespace option. Where the check fails, the worker stops and hands back with the output; it does not change the patch and does not rebuild by hand (ADV-2026-12-18-11 item 1, by ADV-2026-12-18-13 item 3).
- `KNOWN-LIMITATIONS.md` goes in by the worker's script. Before it writes, the script checks that the file's last numbered item is 77, that item 77's comment line is the file's last line, and that no line starts with "88.". It then:
  - takes main's three lines from `git show a781fc0607e059db731933b2853c2363da7669fc:KNOWN-LIMITATIONS.md`: the one line starting "88. ", the line after it, and the comment line after that;
  - checks the item's two lines, joined by one LF, at 1356 bytes and sha256 b1d9bd12222f171afe0c99a4d6ea7b4a7611c28ca9e0a8eb0968238cf2d49a80, and the comment line at 2619 bytes and sha256 eb50bc4fa8d9ee938a363132cae6f051ba5b6701800b29ade8bdf6356072cdf7;
  - reads fences A to H from the filed ruling by script, in order;
  - replaces fence A by fence B in the item, and fences C, E and G by D, F and H in the comment line, each anchor found once;
  - checks the item at 1316 bytes and sha256 fbc46a278124cde492d0f2c64e8c643c7f67170249adb799046f3f880081b3e4, and the comment line at 3057 bytes and sha256 2b99e5409c6b550c71bb4c845e348e3893e41f5efd50b284c6097eea930a24a9;
  - writes one empty line, the item's two lines and the comment line, each ended by LF, after the file's last line.
  Nothing is typed. A check that fails is a stop. The four figures are the ruling's (item 2); the custodian's filing script recomputed all four from the same sources before writing this form, and stops if any differs.

Tests+mutation: the worker runs each of these in the foreground and records its exit code.
- The preparation the shell's tests need: `npm ci` where `node_modules` is missing, in `frontends/shell` and in `renderer/bundle-viewer`, then the shell's `npm run build`.
- `npx vitest run src/App.selection.test.tsx` in `frontends/shell`, all green.
- M-N2 and the byte check, as the draft's section 6 below has them, with the readings under it.
- The numstat.
- `node scripts/plan/verify-cites.mjs`, with the 600000 ms limit.
- `node scripts/plan/verify-quotes.mjs`, which the branch has at 270ab47f (the custodian's `git cat-file -e`).

The gate is the reviewer alone (ADV-2026-12-18-13 item 5). It reads `origin/release/v0.2...HEAD`. It checks:
- by its own script, the bytes: the three files' '-' and '+' lines against the exported patch's, and the item and the comment line against the ruling's sizes and hashes;
- by symbol, every clause of the item and of the comment against the branch's code at the head, the new spans among them. A clause it finds untrue, or cannot say, goes to the advisor before the merge request (item 2);
- the ascent within "## On main since v0.1.0", which it states (item 4);
- the three posture sentences, docs/09, ADR-019 and ADR-020, and the page's calls, each as changes nothing, changes or cannot say, and whether the change reaches an integration binary. By the custodian's reading it reaches the shell app, through the ask's line;
- the three rules, as below.
The advisor checks and merges (ADV-2026-11-26-21 item 1).

Out-of-scope:
- The piece touches none of §21a's four categories: no ADR, no security posture, no data plane or wire, and no stated guarantee or invariant. (main's form's sentence, byte for byte, by ADV-2026-12-18-13 item 7.)
- Main, and any merge of main.
- The ask's `aria-label` and its mark; `styles.css`.
- Item 77 and every other item; the docs-only piece's items 91 to 98.
- The `state/` records that quote Olds; the sitting folder.
- How often the case happens, and any word on it.
- The e2e suites and their README; macOS and Linux; the packaged build.

Budget: 90 minutes for the worker's commit. The gate is timed apart.

## Tests and the gate (the draft's section 6, byte for byte)

## 6. Tests and the gate

- **Tests, by their names on the branch:**
  - `RB12a: Keep exporting opens nothing, leaves the handle unchanged, closes nothing and queues nothing, and the export reaches its outcome`. It gains the assertion "the ask's line is the sitting script's words" and the M-N2 comment.
  - RB12b, RB12c and RB12d, as the branch names them, stay green.
- **Mutation, one for the one changed product file.** M-N2 in `OpenDuringExportAsk.tsx`: put the Old back in the `<p className="open-during-export-text">`.
  - Expected: RB12a fails at the assertion with the message "the ask's line is the sitting script's words", a `toBe` mismatch whose received value starts "[P6 placeholder] An export of the open dataset is still running".
  - RB12b to RB12d stay green.
  - It is observed at the twin's commit and recorded with that commit's full id. No record calls a `verify-mutation` run an observation of a mutation. Test text on the unmerged branch is named with its commit id and never pinned by hash at a branch commit.
  - After restoring, the file's sha256 equals its pre-mutation value.
- **Byte check:** a script written to a file and run from it. Sizes and hashes are printed by it, never typed.
  1. `base = git merge-base origin/release/v0.2 HEAD`; print the base and head ids.
  2. Read N2's fence from ADV-2026-12-15-09 item 1 by `git show <named main commit>:<the approved draft's path>`: the one line between that item's fences. Print its size and sha256.
  3. At head, take the text between the `<p className="open-during-export-text">` line and `</p>`, trim each line and join them with one space. It must equal the fence. At base the same join must equal "[P6 placeholder] " plus main's Old, printed.
  4. In the test file at head, the `toBe` literal of the assertion named "the ask's line is the sitting script's words" equals the fence and stands once.
  5. For the three files, the '-' and '+' lines of `git diff base HEAD` equal pr443-net.diff's for those paths, in order; only positions may differ.
  6. In KNOWN-LIMITATIONS:
     - the item's two lines and the comment line equal the fences as ruled for the branch, each once;
     - they follow item 77's comment line after one empty line;
     - the rest of the file equals base;
     - 0 deletions;
     - 88 stands once;
     - the since-v0.1.0 section's numbers ascend (open point 4).
  7. The numstat equals the declaration: `OpenDuringExportAsk.tsx` 5/3, `App.selection.test.tsx` 2/0, the walkthrough 1/1, KNOWN-LIMITATIONS 4/0.
  8. Print each file's size and sha256 at base and at head. Exit non-zero on any mismatch. The commit is made only behind the script's OK line.
- **Posture.** This is my reading of the paths. I did not open docs/09, ADR-019 or ADR-020, and the reviewer gives the sentences.
  - (a) docs/09: changes nothing. The twin changes one display text, one comment, test literals, one walkthrough row and one KNOWN-LIMITATIONS item. It touches no command, capability, approval or audit path.
  - (b) ADR-019 and ADR-020: change nothing. No admission code, wire schema, kernel, engine or protocol file is touched.
  - (c) the page's calls: change nothing. `commands.rs` and `capabilities/` are not touched.
  - (d) integration binary: no Rust or Cargo file changes. The built page changes through the ask's line, and the app embeds it.

Readings of section 6, by ADV-2026-12-18-13 (the custodian's words):
- Step 2's named main commit is 15b9e1995d5008d3020c571bdda5e7e9dd5f5ad1, the last commit of the approved draft named under Authority; its item 1 holds one fence line.
- Step 5 compares with the exported patch of the Change line.
- Step 6's fences as ruled for the branch are the item and the comment line of the Change line, at the ruling's sizes and hashes; its ascent is within "## On main since v0.1.0" (item 4).
- The posture bullets are the architect's reading of the paths; the gate gives the sentences.

## The three rules (ADV-2026-12-17-39 item 4)

The human's three rules are byte-copied below from lines 20 to 22 of `state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md`, sha256 9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9:

```text
- An operation says which records it will use, and how many when that is known, beside its button.
- Scrolling never changes a control that is not open.
- Opening a tool never moves the map.
```

The custodian's reading, for the gate to check, is the draft's section 7, byte for byte:

## 7. The three rules (ADV-2026-12-17-39 item 4)

The rules are in lines 20 to 22 of the human's filed message of 2026-12-17. Main's form byte-copies them with their sha256; here they are paraphrased.

- **Rule 1** (an operation names the records it will use beside its button): not touched. Only the ask's line text changes, and no operation or button is added, removed or moved. The rule is kept as far as the branch keeps it.
- **Rule 2** (scrolling never changes a closed control): not touched. No handler, control or style changes.
- **Rule 3** (opening a tool never moves the map): not touched. No view, camera, fit or layout code changes. The ask stays in `region.layers` (the `asking &&` render in `App.tsx`).

## Paths (the draft's section 8, byte for byte)

## 8. Paths

The twin's four files are `frontends/shell/src/feature/OpenDuringExportAsk.tsx`, `frontends/shell/src/App.selection.test.tsx`, `frontends/shell/MANUAL-WALKTHROUGH.md` and `KNOWN-LIMITATIONS.md`.
- They share no path with the wire twin's 13 files (under `engine/`, `kernel/` and `protocol/`).
- They share no path with the strings 3 and 19 twin (`frontends/shell/src/project/reopenNotices.ts`).
- The docs-only piece, not in work, will meet item 88 (ADV-2026-12-17-53 item 6).

## Rule (00)

- At this form's commit no pull request is open; the custodian's filing script checked this.
- The wire twin and the strings 3 and 19 twin, both against release/v0.2, are not built. Their forms share no file with these four (ADV-2026-12-18-14 item 10, `state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-14-the-strings-3-and-19-twins-form-may-be-written-a-on-each-point-not-to-the-human-again.md`). The kernel approval module doc piece on main changes `kernel/src/approval.rs` alone.

## The answers of ADV-2026-12-18-13, in short (the custodian's words; the ruling governs)

1. Open point 1: the item is main's with the Jobs clause gone, fence A to fence B; the bold first line is main's byte for byte.
2. Open point 2: the comment is main's with three spans replaced, fences C, E and G by D, F and H. The reviewer reads every clause against the branch's code.
3. Open point 3: (c), granted. The three files by pull request 443's net diff restricted to them, under ADV-2026-12-18-11 item 1's conditions; KNOWN-LIMITATIONS by script.
4. Open point 4: the ascent is asserted within "## On main since v0.1.0". The four numbers out of order above it are the branch's and not this piece's.
5. Open point 5: five lines and the reviewer alone.
6. Open point 6: a note on the node `v0-2-merged-into-main-after-the-tag` (ledger 1218v).
7. Open point 7: the Out-of-scope line carries main's sentence, in place of the draft's words; one ledger line (ledger 1218v).
8. The ceiling of 40 lines over the four files stands, with no line removed in KNOWN-LIMITATIONS.

## Amendments

(Opens empty.)
