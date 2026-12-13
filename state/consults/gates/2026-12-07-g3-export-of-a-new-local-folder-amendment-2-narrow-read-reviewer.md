# G3, the export of a new local folder: the reviewer's narrow read of Amendment 2 at main 048837b9 (HOLDS WITH NOTES; A2-1 to A2-3 notes, none blocking; the code may start)

*Filed by the custodian through a script from the final message of the reviewer (Opus), asked for the narrow read of Amendment 2 before the code, as ADV-2026-12-07-16 item 10 asks; by the facts script its first call was at 2026-12-07T07:58:40.464Z and its last at 2026-12-07T08:03:03.805Z, on claude-opus-5-5 alone, its calls Bash 34, Read 12, SubagentHandback 1; the 17 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-07T08:03:53Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (14030 bytes, sha256 37c958960e02d492ff1fafb0cd7d90ac7e1711e1924567b559fa28665271fe12). Nothing is changed. Gate-log row 1047.*

---

G3 AMENDMENT 2 NARROW READ (REVIEWER): HOLDS WITH NOTES — main @ 048837b98cfce042d278dfc6eed67c9dc857a840

I read at D:/wt/read-1207e, detached at that commit. Nothing was built, run, installed or written. Under AUTONOMY §22: Correctness has nothing open and Evidence has nothing open. Documentation has no defect in the form that needs words. Three notes follow (A2-1 to A2-3), and none of them blocks. My last verdict on the form is now HOLDS WITH NOTES, so it no longer stands at "does not hold". Under ADV-2026-12-07-16 item 10 (paraphrase), the code can start.

## Findings

**A2-1. Note. Does not block. Where: item 11 (§4, row R7, added).** The advisor's sentence is true of the design (point 5). One precondition is unstated: the sentence's "refused at the approval" holds when the test's fixture lets the mutated run reach H-b step 6, which needs:
- a catalogued dataset that pins and passes preflight;
- a default name that is not already taken under the crate folder.

If an earlier step refuses, the sentence's actual property still holds: no bundle is written. In either case the mutation fails the test by name. Under the mutation a grant is minted and an intent line and a refused line are written, so the result is not `PickerCancelled`. I ask for no form words. The worker's recorded-mutation comment names the outcome the mutated run gave, and the build gates read it there, as item 12 places such details.

**A2-2. Note for the advisor. Does not block the code. Where: item 4, a file it does not name.**
- `.github/workflows/product-ci-shell.yml` has a comment above the step "Type-check, build, and test the frontend". It lists the `verify` chain up to `test:export-elapsed` and calls that "`package.json`'s own definition".
- If the test file goes whole, that comment names a script that no longer exists.
- The comment is already inexact today: the real `verify` line goes on to `test:s5d-verdict` and `test:scratch-store`.
- Neither the form nor item 4 names this file. Editing it would add a file outside §4's list. On my count (A2-3) it would be the 49th file.
- My suggestion: leave the workflow alone in this piece. Let the build gates' one line on what `npm run verify` no longer runs (item 4's paraphrase of ruling item 3) also name the stale comment, or let the advisor rule otherwise. No form words are asked.

**A2-3. Note. Does not block. Where: §7 Budget, files touched (48), with item 4.**
- My count in the narrow read of Amendment 1: 40 files certain and 7 conditional, so 47. Item 4's `frontends/shell/package.json`, counted when the test file goes whole, brings the worst case to exactly 48. That leaves no margin.
- §7 still does not say whether the PR's record files count. I raised that in my Amendment 1 read, point 4, and it stays open.
- §7 also does not say whether `e2e/exportElapsed.mjs` counts under product lines or test lines. That matters for the "test lines removed" ceiling, which item 10 leaves standing as a doubted ceiling.
- None of this is a finding. If the count goes over, it is class 8 under item 10's sentence.

Item 13 omits a qualifier. It is a paraphrase and adds nothing. Ruling item 10 says the held branch is the one "whose turn to merge comes first among those that change one of its files" (byte-copied from the ruling, verbatim). Item 13 reaches that rule only by naming ADV-2026-12-06-39 item 7. The ruling governs, so no words are asked.

## Point 1. The pairs, items 1 to 3 and 5 to 9

Script: one `node - <<'EOF'` program that reads files and writes nothing, run in D:/wt/read-1207e (exit 0). It does the following:
- extracts every `- Old: «…»` / `- New: «…»` pair from the two narrow reads by regex;
- extracts each `~~~text` fence from Amendment 2's numbered items;
- compares them with `===`;
- counts each Old by `split` in the form text above the heading `### Amendment 2 —`.

Results:
- **Byte-equal to the narrow read named in each Source line:**
  - item 1 = R-1;
  - items 2 and 3 = R-2's two pairs;
  - item 5 = R-3;
  - item 6 = R-4;
  - item 7 = R-5;
  - item 8 = N-1;
  - item 9 = N-5.
  - Every Old and every New is `true`.
- **Each Old above Amendment 2: count 1, all eight.**
- Whole-form counts are 2 or 3. That is expected: the Old reappears in Amendment 2's own fence. Items 2, 3 and 6 count 3 because each New begins with its Old.
- **No New stands above Amendment 2** (count 0, all eight).

Also checked:
- The form at HEAD begins byte for byte with the form at 10ea1176. Between the two there is one `\n` (a separating blank line), and then the Amendment 2 heading.
- `git diff --stat 10ea1176 048837b9` on the form shows 115 insertions and no deletions.
- The form has no CR bytes.
- Amendment 2 ends with LF and has items 1 to 13.

## Point 2. The advisor's sentences, items 4, 10 and 11

The same script also extracted the ruling's three four-backtick `text` fences, in the order of items 3, 8 and 9 (429, 263 and 182 characters). It compared each with the single `~~~text` fence of items 4, 10 and 11: all three are `true`, byte-equal.

## Point 3. The paraphrases

- **Item 4's paraphrase line** is true to ruling item 3's three bullets: no dependency line and no lockfile changes; stop and go to the advisor if more of the file is needed; the build gates' one line; the ceiling stays 48. It adds nothing. It leaves out the clause that a scripts change is not a dependency change, and it says that the ruling is what counts.
- **Item 11's Source line** is true to ruling item 9 and adds nothing.
- **Item 12** is true to ruling items 3, 4, 5 and 9: N-2, N-3 and N-4 not taken; R1's folder, E-FILTERED′'s mutation and the cargo command not taken; the worker names them in the recorded-mutation comments, and the gates read them there. It adds nothing.
- **Item 13** is true to ruling items 10 and 11 and adds nothing. It drops the qualifier "whose turn to merge comes first" (see the closing paragraph of Findings).

## Point 4. My findings from the narrow read of Amendment 1

- R-1 is met by item 1.
- R-2 is met by items 2 and 3, with item 4 for what is left of the two files.
- R-3 is met by item 5.
- R-4 is met by item 6.
- R-5 is met by item 7.
- R-6 is met as ruled: item 8 carries the architect's N-1 Source words, and the 850 in Amendment 1 item 37's New stands unchanged. That New's own figures (the 600 declared before, plus about 190 to 250) agree with the Source's split of 800 plus 50.
- R-7 is met as ruled: item 10 carries the advisor's sentence, and §7 Budget's two ceilings are unchanged.
- My nits: R7 is taken (item 11). R1, E-FILTERED′ and the cargo command are not taken (item 12).

## Point 5. Row R7's sentence (item 11): true of the design

Checked against Amendment 1 item 24's New (`a_dismissed_picker_exports_nothing`, whose mutation is that the `None` arm continues with `PathBuf::from(&default_name)`), H-b steps 1 to 6 as amended, and the code:

- `kernel/src/permission/grant.rs` `resolve_destination`: a bare name has an empty parent. That parent becomes `"."`, is canonicalized, and the name is rejoined. So the mutated destination is `<crate working folder>/<stem>`, which confirms the reason behind the nit.
- `frontends/shell/src-tauri/src/publish.rs` `dataset_name_for`: the default name is the source file's sanitized stem.
- H-b step 6, "Digests differ": `ShellPickerApproval` withholds and returns an empty string.
- `kernel/src/permission/approval.rs` `check` compares `given.answer().trim()` with `prompt.confirmation_phrase`.
- `kernel/src/permission/boundary.rs` `confirmation_phrase` is the final component, never empty (its fallback is `"(unnamed)"`). So an empty answer is always `ApprovalRefused`.
- `boundary::execute` orders its steps as: facts, intent record, grant, approval (`approval::check`), grant again, then `publish::publish_prepared`.
- `kernel/src/publish/mod.rs` `publish_prepared` is where `Staging::create` runs and the bundle is written. It is reached only after the approval passes.

So with a digest that is not the summary's, a mutated run that reaches step 6 is refused at the approval, and nothing is created under the working folder. A run stopped earlier also writes no bundle. The sentence is true, with A2-1's precondition. I give no replacement sentence.

## Point 6. Item 4 against the form

- **`frontends/shell/e2e/exportElapsed.mjs`:**
  - `readTtlMs` and `initTtl` read the `PENDING_ATTEMPT_TTL` line.
  - `pairRead` throws "initTtl was not called" when `ttl` is null.
  - `verdict` returns null unless the status is `"unknown-attempt"`.
  - `publish.mjs` imports `initTtl` and `pairEvaluate`. `selection.mjs` imports these as well as `pairRead`.
  - Item 2's words are true. Item 4's "as the code needs" covers `pairRead`'s guard.
- **`exportElapsed.test.mjs`:**
  - T1 reads the real `publish.rs`.
  - T2 is a loop that makes two tests (E-EXPORT and E-ASK-TWO). Item 3's "T2" covers both.
  - T3 is the unknown-attempt bounds.
  - T4 is the null verdicts.
  - If `verdict` goes, T4 goes, the file is empty, and it goes whole. That triggers the `package.json` clause. This is consistent.
- **`package.json` `scripts`:** `"test:export-elapsed": "node e2e/exportElapsed.test.mjs"`, and `verify` contains `npm run test:export-elapsed &&`. These are exactly the two places item 4 names. CI runs `npm run verify` (the workflow step), so item 2's "(run by `npm run verify`, so by CI)" is true.
- **Files ceiling and budget lines:** see A2-3.
- **Contradictions:** none.
  - Before Amendment 2 the form names `package.json`, dependencies and `npm run verify` nowhere, so item 4 overrides nothing.
  - Items 2, 3 and 4 agree: T1 to T3 go, the rest as the code needs, and the PR body names each.
  - Items 1, 5, 6 and 7, composed into their places, contradict no other item or standing part.
  - Item 7's hook (current inputs) differs from item 16's product click (the shown summary's inputs). That difference is intended: the host's digest check is tested against a page that sends mismatched inputs.
- **One file item 4 does not name:** A2-2.

## Point 7. What stops the code from starting

Nothing. The custodian names the branch (item 13). The merge, not the code, waits for the human's answer to ADV-2026-12-07-12.

## Commands run (all in D:/wt/read-1207e, all read-only)

1. `git rev-parse HEAD`; `ls` of `state/directives` and `state/consults/gates` with `grep`; `grep -n` of the form's headings; `wc -l` (exit 0).
2. `git log --oneline -3` on the form; `git diff --stat 10ea1176 048837b9` on the form; `git status --porcelain` (each exit 0).
3. `node - <<'EOF' … EOF`: pairs, Old counts and fences. It read files and ran `git show 10ea1176:<form>` (exit 0).
4. `node -e`: the bytes between the base form's end and the Amendment 2 heading (exit 0).
5. `grep -n "R7"` on the form (exit 0).
6. `git grep` for `fn resolve_destination`, `fn dataset_name_for` and `default_name` (exit 0).
7. `sed -n` on `grant.rs`, `publish.rs` and `commands.rs` (each exit 0).
8. `git grep` on `boundary.rs` for `execute`, `approval::check`, `log_is_inside` and `confirmation_phrase` (exit 0).
9. `sed -n` on `boundary.rs`, `execute` (exit 0).
10. `cat` of `exportElapsed.mjs` and `exportElapsed.test.mjs`; `grep` of `package.json`; `git grep exportElapsed` in `frontends` and `.github` (each exit 0).
11. `grep -n` of the form for `package.json`, the e2e files and the files ceiling; `git grep export-elapsed` in `.github` and `scripts` (each exit 0).
12. `sed -n` of the workflow's verify step and of the form's §7 and Amendment 1 item 38 (each exit 0).
13. `awk` of Amendment 1 item 37; `grep` of item headings (each exit 0).
14. `git grep -A12 "pub fn check"` on `approval.rs` (exit 1: no match, because the function is `pub(crate)`); `sed -n` of `boundary.rs` `confirmation_phrase` (exit 0); `git grep` for `Staging::create` and `fn publish_prepared` (exit 0).
15. `git grep "fn check"` in `kernel/src/permission` (exit 0).
16. `sed -n` of `approval.rs` `check` and `kernel/src/publish/mod.rs` `publish_prepared` (each exit 0).
17. `grep -n -i` of the form for dependency, `npm run verify`, class 9 and §21a; `grep -c` (each exit 0).

## Files read (all under D:/wt/read-1207e)

- **Form:** `governance/forms/frontends/G3-EXPORT-OF-A-NEW-LOCAL-FOLDER-PREREGISTRATION.md`. Read in full by script. Read by eye:
  - Amendment 2 whole;
  - §2 H-b to H-f;
  - Amendment 1 from its heading to item 17's head;
  - §7;
  - Amendment 1 items 37 and 38;
  - grep hits.
  - The form at 10ea1176 was read by `git show`, by script only.
- **Ruling:** `state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-16-g3-amendment-2-before-code-the-reviewers-words-the-850-the-ceilings-left-and-pr-363s-and-pr-397s-folders.md`, whole.
- **Narrow reads:** `state/consults/gates/2026-12-07-g3-export-of-a-new-local-folder-amendment-1-narrow-read-reviewer.md` and `…-amendment-1-narrow-read-architect.md`, whole.
- **Kernel:**
  - `kernel/src/permission/grant.rs`: `DestinationScope::describe` to the head of `PublishGrant::new`, including `resolve_destination`.
  - `kernel/src/permission/boundary.rs`: `execute` and `confirmation_phrase`.
  - `kernel/src/permission/approval.rs`: `check`.
  - `kernel/src/publish/mod.rs`: the head of `publish_prepared`.
- **Host:**
  - `frontends/shell/src-tauri/src/publish.rs`: `dataset_name_for`.
  - `frontends/shell/src-tauri/src/commands.rs`: the doc and head of `binding_publish_prepare`, through the pin-progress closure.
- **e2e and CI:**
  - `frontends/shell/e2e/exportElapsed.mjs` and `frontends/shell/e2e/exportElapsed.test.mjs`, whole;
  - `frontends/shell/package.json` (grep: `scripts`, `verify`, `test:export-elapsed`);
  - `frontends/shell/e2e/publish.mjs` and `selection.mjs` (their `exportElapsed` import lines);
  - `frontends/shell/e2e/README.md` (two grep hits);
  - `.github/workflows/product-ci-shell.yml` (the comment and step around `npm run verify`).

REPORT PATH: state/consults/gates/2026-12-07-g3-export-of-a-new-local-folder-amendment-2-narrow-read-reviewer.md

No call was refused.
