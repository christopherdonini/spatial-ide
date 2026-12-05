*The reviewer's form gate for the PLAN node `slice-budgets-verdict-section`, attempt 1, at main `aeede09551c24f18ad39c2eb0e0ed027d30d703d` (node:slice-budgets-verdict-section@form-gate-reviewer), read only in the detached read checkout D:/wt/read-1205o, on the form as committed with its Revision 1 by ADV-2026-12-05-24 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-24-the-verdict-section-form-committed-with-five-changes-and-one-addition-op1-op2-as-drafted-op5-one-derived-figure.md`), the advisor's ruling under the delegation of 2026-11-13. Its dispatch noted at 2026-12-05T13:01:41Z (the hold note). Filed by the custodian from the agent's final message, received at or before 2026-12-05T13:09:44Z (date -u, the hold note), with the harness's two-space indent removed; the agent wrote no file. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-05T13:01:37.324Z to 2026-12-05T13:07:58.259Z, 41 on claude-opus-5-5; Bash 34, Read 10 only; 17 Bash calls that the facts script marks as naming the custodian's live checkout by their working folder only (via cwd, the harness's start folder), none by a path; the report names its reads in D:/wt/read-1205o and its scripts in D:/wt-data/sbv-fg. This fact goes to the advisor with the report. The amendment text in this report is not applied: the two form gates give differing words for the same places of the form, and by ADV-2026-11-27-10 item 2 both go to the advisor before any amendment is committed.*

---

VERDICT: PASS WITH NOTES (main @ aeede09551c24f18ad39c2eb0e0ed027d30d703d). The form `governance/forms/kernel/SLICE-BUDGETS-VERDICT-SECTION-PREREGISTRATION.md` at aeede09551c24f18ad39c2eb0e0ed027d30d703d. Revision 1 applies ADV-2026-12-05-24 exactly. The custodian's facts hold, and every placeholder source is single. There are no Correctness or Evidence findings. There are seven Documentation findings. The form is append-only and the piece's pull request may touch only `kernel/RESULTS.md` (§8 item 4), so all seven must be fixed by one §10 amendment on main before the fill. The text is given below.

## Check 1: the revision is the ruling's
Script `D:/wt-data/sbv-fg/c1-revision.mjs`, exit 0 (output in `c1.out`).
- I took ten fenced texts from ADV-2026-12-05-24 item 2, (a) to (e), each an Old and then a New. Each is one line.
- **(a) to (e):** each Old was found once in the draft and 0 times in the form. Each New was found 0 times in the draft and exactly once in the form.
- **Item 2 (e):** found.
  - The `{{MS_DROPPED}}` entry in §2 item 3 says "largest entry", "derived by the script, not copied" and "the reviewer recomputes it".
  - `{{BF_DROPPED}}` "is derived as `{{MS_DROPPED}}` is".
- **Item 3:** found. §6 names the three checks, the shared hold, a 900-second bound for verify-quotes and 600 seconds for the others, and the logging of bound and exit code. It also has the bullet "The runs the pull request triggers". Both bullets cite item 3. (The paths it gives for the three checks are wrong: see D1.)
- **Item 6:** found. §0 D6 is present, cites item 6, and states the one-LF tail, the ordinal-heading fact and the branch count.
- **Item 1:** found. The header carries the Revision 1 paragraph.

## Check 2: nothing else changed
- Script `D:/wt-data/sbv-fg/c2-diff.mjs`, exit 0: an LCS line diff of the draft's form region against the committed form.
- Script `D:/wt-data/sbv-fg/c2b-subst.mjs`, exit 0: applies the five Old-to-New changes to the draft, then lists what is left over.
- After the substitution, the leftover lines are:
  - Header Revision 1 paragraph: named (item 1).
  - **Authority, fourth bullet (ADV-2026-12-05-24): not named by Revision 1.** See D2.
  - §0 D6: named (item 6).
  - §2 item 3, the `{{MS_DROPPED}}` entry: named (item 2 (e)). The draft's span "`$...trace_dropped_records`, the whole array" was replaced by the derived wording.
  - §2 item 3, the before-the-first-batch line: named (item 2 (e)). The only change is the added clause ", and `{{BF_DROPPED}}` is derived as `{{MS_DROPPED}}` is".
  - §6, two added bullets: named (item 3).
  - Block lines (a) to (e): each line equals the draft line with exactly its Old replaced by its New. No other byte changed.
- The committed form ends in one LF and has no CR.

## Check 3: the custodian's facts at aeede095
- **`kernel/RESULTS.md`.** Script `D:/wt-data/sbv-fg/c3a-results.mjs`, exit 0. Every condition holds:
  - it ends in one LF, not two, and has no CR;
  - its last line is neither empty nor `---`;
  - the headings of the form "# <Ordinal> section — " run Second to Ninth, so the last is the Ninth.
  - Inline `grep -c '^```'` found 24 fence lines, an even number, so the tail is not inside an open fence.
  - Script `c5b-git.sh` found no change to the file from 81e75924 or from 906ff4b5 to aeede095.
- **The branch map.** Script `D:/wt-data/sbv-fg/c3b-branches.sh`, exit 0.
  - `git branch -r --no-merged` at aeede095 lists 47 branches, and none is origin/HEAD. This equals D6's 47.
  - Own commits touching the file (`git log C..<branch>`): 0 branches.
  - Three-dot name-only diff: 0 branches. This equals D6's "none".
  - Git warned that 12 branches have several merge bases. The three-dot diff used one of them. The two-dot log check does not depend on the merge base, and it also found none.
  - Caveat: the refs are this checkout's remote-tracking refs as last fetched by the shared repository. I ran no fetch.
- **The triggers.** I printed each workflow's `on:` block with an inline awk command, exit 0, and searched the scripts and jobs with inline grep commands.
  - **Sentence 1 holds.** `kernel/**` is in the pull_request paths of product-ci-rust.yml and product-ci-shell.yml. In product-ci-shell.yml the `tauri-build` job has `uses: ./.github/workflows/tauri-build.yml` and no `if:`.
  - **Sentence 2 holds.** dco.yml and exposure-scan.yml run on pull_request types opened, reopened and synchronize. ported-notices.yml runs on every pull_request. None has a job-level `if:`.
  - **Sentence 3 holds.** RESULTS.md matches no pull_request path of governance-ci.yml, rust-fmt.yml, product-ci-viewer.yml or either adr-003 workflow.
  - **Sentence 4 holds only in part.** release-artifacts.yml runs on a `v*` tag or by hand, as stated. pages.yml runs on a push to main and also has `workflow_dispatch`, so "runs only on a push to main" is not exact. See D3.
  - **Sentence 5 holds as to the workflows, but not as to the paths.** governance-ci.yml is the only workflow that names the checks, so a pull request runs none of them in CI. But it names them as `scripts/plan/verify-*.mjs`, not the paths §6 gives. See D1.
  - All 13 workflow files are accounted for.
  - Script `c5b-git.sh` found no change to `.github/workflows` between 906ff4b5 and aeede095.

## Check 4: every placeholder's source is one place
Script `D:/wt-data/sbv-fg/c4-sources.mjs`, exit 1. The exit is 1 because of three NOT HOLD lines: two are the `max ` locator (see D4) and one was a line-end probe (see D5). No source is missing. Script `D:/wt-data/sbv-fg/c4b-lineends.mjs`, exit 0, gave the line ends. Script `D:/wt-data/sbv-fg/c5c-misc.mjs`, exit 0, gave the extra checks noted below.
- **The evidence copies:** r-01-run.log and slice-budgets.json are each equal to Amendment 4 item 2 in both size and sha256.
- **Amendment 4:**
  - "Commit A:" occurs once, with a 40-hex code span after it.
  - "The log:" occurs once, and its sentence yields both sizes and both hashes.
  - "with a clean tree, from" occurs once and yields two timestamps.
- **JSON paths:** every path in the map exists with its type:
  - hardware_profile, cancellation.budget and percentile_method are strings;
  - in each case, pair_p50_ms, pair_p95_ms, pair_max_ms, pair_underivable_trials and batches_generated_after_cancel_max are numbers;
  - trace_dropped_records, batches_after_cancel and pair_samples_ms are arrays.
  - Each key occurs once in its case object's text, and each case object occurs once.
- **Log lines:** `cancel mid-stream   pair`, `cancel before first pair` and `hardware:` each start exactly one line.
  - On each pair line, `(n=` and `pair p50 ` occur once.
  - `p95 ` occurs once, which as a substring includes the `pair p95 ` occurrence.
  - `max batches after cancel ` occurs once.
  - **`max ` occurs twice (NOT HOLD as single).** See D4.
  - Every cross-check token equals its JSON source token, with the max cross-check taken after the first `max `.
  - The hardware cross-check is equal.
- **Hold lines:**
  - MACHINE_QUIET and MACHINE_HOLD each start exactly one line.
  - The masked MACHINE_HOLD line equals Amendment 4 item 5's line, and so does MACHINE_QUIET.
  - The quiet line contains `others=none` once.
  - The hold file's line ends are CR LF (see D5).
- **Env:** the CARGO_PROFILE_RELEASE_DEBUG= line occurs once and equals Amendment 4 item 2's line.
- **Affinity:** the file has one line (CR LF end), with no surrounding whitespace, and it matches Amendment 4 item 5.
- **P4:** in the slice-budgets form's §5, exactly one two-space item begins `**P4.**`. Three items begin `**P4` (see D7).
- **§2 item 4, steps 1 to 4: every value is present.**
  - Step 1 holds.
  - Step 2 holds (check 3).
  - Step 3: all 29 placeholders have sources.
  - Step 4: each holds for both cases:
    - the not-derivable count is 0;
    - every dropped entry is 0, and each dropped array's length equals n;
    - batches_after_cancel's largest entry equals the filled max;
    - the budget figure can be read from cancellation.budget, and p50, p95 and max are each below it;
    - max equals the largest sample.
  - Information only, not a gate: nearest-rank by ceil(p·n)−1 reproduces both p50s and both p95s. §4 binds the rule as read at commit A at the head gate.

## Check 5: mechanics
Script `D:/wt-data/sbv-fg/c5-mechanics.mjs`, exit 0. Script `D:/wt-data/sbv-fg/c5b-git.sh`, exit 0.
- **Line count:** the block is 50 lines, plus the leading empty line makes 51. This equals §2 item 2's and §7's 51. The block has no nested fence.
- **Placeholders:** 29 distinct, each used once. There are 29 map entries. None is missing a map entry, and no map entry is unused.
- **§7's counting command is well formed.** Run as written on the range 906ff4b5...aeede095, it exits 0 and prints nothing: the exclusions remove all 8 changed paths, and without them git lists those 8.
- **Verbatim spans outside the block:** the leading words of §2 item 3 ("byte-copied, verbatim") were all found equal in their named sources. That covers the log, hold and env prefixes, "Commit A:", "The log:", "with a clean tree, from", `pair p50 `, `p95 `, `max batches after cancel `, `(n=`, "hardware: " and `bash.exe:`. Revision 1's claim that "Each Old of item 2 was found once and replaced by its New by script" is resolved by check 1 and check 2.
- **Directive paths:** the four directive paths are tracked at aeede095, and so is the draft.
- **No rooted path is followed by a colon and a digit:** 0 hits, and 0 hits for any path followed by a colon and a digit.
- **Backticked paths that do not exist at the commit:** `scripts/verify-cites.mjs`, `scripts/verify-quotes.mjs` and `scripts/verify-test-claims.mjs` (see D1). The others not found are not file paths: `docs/08`, the branch name and `origin/main...HEAD`.

## Findings
There are no Correctness, Evidence or Architecture findings. All seven are Documentation, to fix before the fill.

- **D1. §6 names three script files that do not exist at aeede095.**
  - The form gives `scripts/verify-cites.mjs`, `scripts/verify-quotes.mjs` and `scripts/verify-test-claims.mjs`. The tracked files are `scripts/plan/verify-cites.mjs`, `scripts/plan/verify-quotes.mjs` and `scripts/plan/verify-test-claims.mjs` (`git ls-tree`), and those are the paths governance-ci.yml runs.
  - Run as written, each command exits non-zero, which §6 itself makes a stop.
  - The evidence the bullet requires is still unambiguous from ADV-2026-12-05-24 item 3's names, so I class this as Documentation, not Evidence.
  - Words only.
- **D2. Revision 1 does not list one of its own changes.** The fourth Authority bullet (ADV-2026-12-05-24) was added by the revision, but Revision 1's list of changes does not name it. Words only.
- **D3. §6's triggers bullet says "`pages.yml` runs only on a push to main".** Its `on:` block also has `workflow_dispatch`. The point the bullet makes still holds, since a pull request triggers neither. Words only.
- **D4. The max cross-check locator is ambiguous.**
  - §2 item 3 cross-checks `{{MS_MAX}}` against "the token after `max `", and BF the same way. `max ` occurs twice on each pair line; the second is `max batches after cancel`.
  - Taking the first occurrence gives the right token. Taking another occurrence stops the fill, because this is only a cross-check; it can never fill a wrong value.
  - Words only.
- **D5. Line ends are not fully specified, so a CR could reach `kernel/RESULTS.md`.**
  - r-01-hold.txt and r-01-affinity.txt end their lines in CR LF. The log, env and artifact files use LF.
  - The map's "without its line end" covers the log and hold lines. It does not cover the affinity's "its one line" or the env line.
  - No step of §2 item 4 stops on a CR inside a filled value, so a CR could be appended to the file.
  - The fix is words, plus one stop condition for the custodian's fill script. No product code is affected.
- **D6. "nil" is ambiguous, and one typed claim in the block is not checked by the fill.**
  - §2 item 4 step 4 and §4 say the dropped counts are "nil". The artifact holds the number 0, and a script could read "nil" as null.
  - ADV-2026-12-05-24 item 2 (c)'s New text types `others=none`, a fragment of the quiet-check line, into the block. Step 4 does not check it. It holds in the evidence: found.
  - The words are words only. Adding the check is a stop condition in the fill script.
  - **For the advisor:** whether §8 item 1 ("quiet-check line ... typed rather than filled") reaches a fragment that the ruling itself dictated. I do not choose between the readings.
- **D7. The P4 label is not given byte for byte.** The map's "the bold label for P4" gives one match only when it is read as `**P4.**`. Three items in §5 begin `**P4`. Words only.

**Amendment text (whole).** Number it after any amendment the architect's gate adds:

```
### Amendment 1 — the reviewer's form gate, attempt 1, at aeede095; before the fill; the run's figures had been seen before this form was drafted (§0 D1); no figure, verdict, prediction, invalidator or bound changes

1. §6: the three script checks are `scripts/plan/verify-cites.mjs`, `scripts/plan/verify-quotes.mjs` and `scripts/plan/verify-test-claims.mjs`; the paths without `plan/` do not exist at this form's commit. The holds, bounds, logging and stop are unchanged. In the next bullet, "the three script checks above" means these paths, and `pages.yml` also runs by hand (`workflow_dispatch`); a pull request triggers neither it nor `release-artifacts.yml`.
2. Revision 1 also added the Authority list's fourth bullet, ADV-2026-12-05-24.
3. §2 item 3: on each pair line of the log, `max ` occurs twice; the cross-check token for `{{MS_MAX}}` and `{{BF_MAX}}` is the one after the first. The bold label for `{{P4_TEXT}}` is `**P4.**`.
4. §2 item 3: a line end is LF or CR LF (`r-01-hold.txt` and `r-01-affinity.txt` use CR LF), and every log, hold, env and affinity value is taken without it. §2 item 4 step 3 also stops if a filled value holds a CR.
5. §2 item 4 step 4 and §4: "nil" means the number 0. Step 4 also stops unless `{{QUIET_LINE}}` holds `others=none`, the words the block's last part states.

Superseded index: §6's three script paths (item 1); §6's words "`pages.yml` runs only on a push to main" (item 1); §2 item 3's locator "the token after `max `" for the two max cells (item 3); "nil" in §2 item 4 step 4 and §4 (item 5).
```

None of these sentences is the human's wording. They are the custodian's, lead-data's or the advisor's under the delegation.

## Files read
All in D:/wt/read-1205o at aeede095:
- `governance/forms/kernel/SLICE-BUDGETS-VERDICT-SECTION-PREREGISTRATION.md` (whole);
- the ADV-2026-12-05-24 ruling (whole);
- `state/drafts/2026-12-05-slice-budgets-verdict-section-form-lead-data-draft.md` (whole);
- `governance/forms/kernel/SLICE-BUDGETS-CANCEL-CELLS-ON-TRACE-PAIR-PREREGISTRATION.md`: headings, §5 and Amendment 4 whole;
- `kernel/RESULTS.md`: its headings, its last 5 lines, and whole by script;
- `.github/workflows/*.yml`: the `on:` blocks, plus grep of the script names, the job `if:` lines and the tauri-build job;
- `governance/AUTONOMY.md` §22;
- the ADV-2026-12-05-12 and -20 rulings, searched by script for two strings only.

Evidence, in D:/spatial-ide-local-evidence/2026-12-05-sbc-run-of-record: slice-budgets.json, r-01-run.log, r-01-hold.txt, r-01-env.txt and r-01-affinity.txt, by script only. I opened no subfolder.

## Scripts written
All in D:/wt-data/sbv-fg, each with its output file beside it:
- `c1-revision.mjs`
- `c2-diff.mjs`
- `c2b-subst.mjs`
- `c3a-results.mjs`
- `c3b-branches.sh` (it also writes `c3b-branches.txt`)
- `c4-sources.mjs`
- `c4b-lineends.mjs`
- `c5-mechanics.mjs`
- `c5b-git.sh`
- `c5c-misc.mjs`

Inline read commands, each exit 0: the awk print of the `on:` blocks, the grep and `git ls-tree` for the verify scripts, `grep -c` of the fences, and the AUTONOMY §22 awk. One grep exited 2 only because it named a missing `package.json`.

REPORT PATH: state/consults/gates/2026-12-05-slice-budgets-verdict-section-form-gate-reviewer.md

No call was refused.
