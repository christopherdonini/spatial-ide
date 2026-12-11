# KNOWN-LIMITATIONS on `release/v0.2`: item 76, the first open of an online-only file can be refused (v0-2-known-limitations-item-76-online-only-first-open) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main 83c90bd06c1a8261fd75022838650d7fcfa8bdf6 and `release/v0.2` at 2e3cb4a09bee46c37d49ee7076c319d4ed9e994f. Everything below is paraphrase unless it is marked verbatim; the item's three lines are byte-copied by script from the ruling at main. Rulings are cited by id and item; each is the advisor's under the delegation of 2026-11-13, not the human's words.*

## The five lines

Authority: the human's approval of ADV-2026-12-06-37, typed on 2026-12-10 (`state/directives/2026-12-10-the-humans-message-adv-2026-12-07-12-adv-2026-12-06-37-and-adv-2026-12-10-11-approved.md`), whose item 3 asks that v0.2 says in KNOWN-LIMITATIONS, in the advisor's words, that the first open of an online-only file can be refused, and no more than is shown; ADV-2026-12-10-36 item 4, the sentence owed; ADV-2026-12-10-39 items 3 to 6, the item's words, its number and place, and the piece (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-39-the-three-approvals-read-as-filed-the-retrys-node-placed-and-the-v0-2-item-76.md`); the human's approved ADV-2026-11-26-21 items 1 and 4, a pull request against `release/v0.2` and the security posture.
Scope: `KNOWN-LIMITATIONS.md` on `release/v0.2`, 1 file; declared line budget 4 added and 0 removed: one empty line, then the item's three lines. Over it the worker stops.
Change: after the file's last line, which closes item 75's comment, one empty line, then the three lines of the item below, byte for byte; no other byte of the file changes. If 76 is taken on the branch when the piece is cut, the item takes the next free number and the lines change in that number alone (ADV-2026-12-10-39 item 4).
Tests+mutation: none; words only. No test, script or workflow on the branch reads the file's items: by search at the branch's head, the files that name it are comments, documents and plan scripts that list it as a file of the root, none reading an item. The checks are the worker's comparisons by script and the reviewer's read clause by clause, below.
Out-of-scope: no code, test, ADR, CRS, persistence, wire, MCP surface or seam; no item on main (the retry's piece carries main's item, ADV-2026-12-10-39 item 4); no other item of the file moves or changes; nothing from main is merged into the branch; the sitting folder is not touched (item 6).

## The item, verbatim, byte-copied by script from ADV-2026-12-10-39 item 4 at main

````text
76. **The first open of an online-only file can be refused, in words that are not true of an open.**
    Seen once, at the human's sitting of 2026-12-05, on one computer: Open project was refused for a project whose data file was online-only in a OneDrive folder. The refusal had the code `engine.source_changed`, no map was shown, and during that try the file went from online-only to being on the computer. The app starts to watch a file for changes before it reads it, and it refuses the open when a change is reported before the open is accepted. Whether the download was the change reported is not established. The refusal says that the source file changed while it was open, and that what the canvas had read from it has been cleared. Neither was so: the file had not been opened, and nothing read from it was on the canvas. Not on record from that sitting: what a second try gives once the file is on the computer, and whether Open GeoParquet on such a file is refused in the same way.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-10-39 (item 4) on the human's approval of ADV-2026-12-06-37 (item 3), typed on 2026-12-10. What was seen is row AD2 in the human's answers at the sitting of 2026-12-05. Both records are on main under state/directives. The number is the last, so that no other number moves. Where the code does each clause, by symbol: open_under in kernel/src/skp.rs (arms the watch before the engine's open, and refuses through engine_error_of_pre_admission_signal when a change was recorded before admission); the SourceChanged arm of the engine's error message in engine/src/error.rs; refusalGuidance in frontends/shell/src/admission/formatRefusal.ts for engine.source_changed. -->
````

Three lines, 1779 bytes with the final newline, sha256 `d54c78730765a9041e28eb49bc476fcff9b0a1ee66ad5a6e3359b30e7433dd17`.

The empty line before the item is the custodian's reading of "appended at the end": every item of the file is set off from the one before by one empty line, and the line before each of items 73, 74 and 75 is empty at the branch's head. The ruling counts the item's three lines; the merge request names the fourth.

## The facts at the branch's head

- `KNOWN-LIMITATIONS.md` at 2e3cb4a09bee46c37d49ee7076c319d4ed9e994f has 568 lines and ends with item 75's comment and one newline. It has 71 numbered items. The highest number is 85, at line 232: PR 396 carried it there, where it stands on main. No item is numbered from 76 to 84.
- PR 370, which adds an item 76 among others, is against main and not against this branch.

## The checks, the class and the claims

- **The worker's checks by script,** at the head, before the push:
  - `git diff --numstat origin/release/v0.2...HEAD` gives `KNOWN-LIMITATIONS.md` alone, 4 added and 0 removed;
  - the added bytes are one empty line and the item above, byte for byte, by the sha256 above;
  - the base's bytes are the head's first bytes, unchanged;
  - one commit, signed off.
  No build, test or run is made: the pull request's own CI is the run.
- **The class:** the five-line form and the reviewer alone (ADV-2026-12-10-39 item 5).
- **The reviewer** checks, per that item:
  - each clause against the human's answers of 2026-12-05 (row AD2) and against the code on `release/v0.2`, by symbol: the order of the arming and the engine's open in `open_under`; that the refusal seen can come from no other place; the two texts the refusal shows; that no word of the item rests on the lab's leads or on main's code;
  - the comment's symbols one by one on that branch. A symbol that is not there, or does not do what the comment says, goes to the advisor with its replacement.
  - A clause it cannot sign goes to the advisor before any commit changes.
- **Posture** (ADV-2026-11-26-21 item 4; ADV-2026-11-29-06 item 2). The custodian's reading of the path: no `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `capabilities/` path, no command, nothing on the data plane. The reviewer gives the three sentences in so many words. A "changes" or a "cannot say" brings the piece to the human.
- **Budget:** 30 minutes, the node's.
- **Gate range:** `origin/release/v0.2...HEAD`. The pull request holds no record: the form, the gate report and the ledger stay on main.
- **May claim:** that v0.2's KNOWN-LIMITATIONS says, in the advisor's words, that the first open of an online-only file can be refused, as seen once at the sitting of 2026-12-05.
- **May not claim:** a cause of the refusal; that a retry exists or helps; anything from the human's labs; any duration, rate or performance; anything of main.
- **The merge** is the advisor's (ADV-2026-11-26-21 item 1), after the gate, the pull request's CI and the advisor's merge check. The merge request carries: the pull request's CI by run id and conclusion; the commit of `release/v0.2` the branch was cut from; the added lines byte-copied from the head; the reviewer's gate by its path and gate-log row.

## Amendment 1 — 2026-12-11 — the custodian's: merged; the release branch's run; the closing records

*References only. Nothing above is edited.*

1. **Merged.** PR 401 is merged into `release/v0.2` at its head `74dfbda2c938d8c15276a018bcad5324d932c9d4` by the merge commit `68e6997b8624cb3645a283df4820e643539afbec`, by GitHub, at 2026-12-11T02:09:44Z, on the advisor's MERGE verdict, filed at `state/consults/merge-checks/PR-401-74dfbda2c938.md` (4211 bytes, sha256 6940694d700090d5870ccd5ae6db879e49dc5e96c09688e202026f97c2522718).
2. **Two commits.** The form declared one commit and the pull request has two; the second is the words correction of ADV-2026-12-11-03 (`state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-03-v0-2-item-76-the-reviewers-comment-addition-taken-one-words-only-commit-no-new-read.md`): `74dfbda2` on `20d4d1c2`, the reviewer's own pair from the gate's findings D1 and D2, applied once (`state/consults/2026-12-11-v0-2-known-limitations-item-76-online-only-first-open-comment-words-worker-report.md`).
3. **The gate.** The reviewer's gate at `20d4d1c2b03f04e0a6f1b7dc124da4d053185de2`, gate-log row 1066, PASS WITH NOTES (`state/consults/gates/2026-12-11-v0-2-known-limitations-item-76-online-only-first-open-gate-reviewer.md`). No new read of the second commit (ADV-2026-12-11-03 item 3).
4. **The size.** From the base `2e3cb4a09bee46c37d49ee7076c319d4ed9e994f` to the head: `KNOWN-LIMITATIONS.md` alone, 4 lines added and 0 removed, at the declared budget.
5. **The release branch's run at the merge commit,** by gh, the only one it lists there, completed success: Ported notices 48695943400 (push).
6. **The closing records,** by literal path, at 2026-12-11T02:12:16Z (date -u): the worktree D:/wt/v02kl76, removed, with its branch kept. It had no target. The data folder D:/wt-data/v02kl76-1211 is kept.
7. **The node is done** in PLAN.yaml, with evidence `{pr: 401}`.
