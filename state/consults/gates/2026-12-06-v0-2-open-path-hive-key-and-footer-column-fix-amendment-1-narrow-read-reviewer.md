*The reviewer's narrow read of Amendment 1 of the form for the PLAN node `v0-2-open-path-hive-key-and-footer-column-fix`, attempt 2, at main `d9a27615a6ce1173441246a945f118d654ec8bdb` (node:v0-2-open-path-hive-key-and-footer-column-fix@form-gate-reviewer; ADV-2026-12-06-21 item 6), read only in the same three read checkouts, with light scripts in its own folder D:/wt-data/v02fix-nr-rev, no build or run, and no git command that writes. Its dispatch noted at 2026-12-06T04:59:29Z (the hold note). Filed by the custodian from the agent's final message, received at or before 2026-12-06T05:07:19Z (date -u, the hold note), with the harness's two-space indent removed; the agent wrote no file. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-06T04:59:22.778Z to 2026-12-06T05:06:27.524Z, 44 on claude-opus-5-5; Bash 46, Read 2 only; 23 Bash calls that the facts script marks as naming the custodian's live checkout by their working folder only (via cwd, the harness's start folder), none by a path. Nothing in this report is applied: its words for a second amendment go to the advisor beside the other read's (ADV-2026-11-27-10 item 2), with its points for a ruling; nothing is appended to the form before the advisor's ruling.*

---

NARROW READ: HOLDS WITH NOTES — main @ d9a27615a6ce1173441246a945f118d654ec8bdb (Amendment 1 of the v0.2 fix form; branch release/v0.2 @ 7402b64564ca9476664f7871716588335261aaa5, fix @ 3debf439823a5f67b63363105972bc899bd99e92). Every copy is exact, item 10's line is byte-exact, and every clause of item 85's new sentence holds. Three Documentation findings need words, given below as one further amendment. None of them is needed before code, but D-1 is needed before R6.

**Summary**
- Items 1 to 9 match their sources. Item 10's line equals the §2.4 eighth line with only the one sentence swapped. Every clause of the new sentence holds against the branch at 7402b645 and against main.
- Items 11 and 12 carry the ruling's items 3 and 4 and add nothing.
- Amendment 1 withdraws §6.2's condition 1, but several sentences above it still refer to that condition (D-1).
- §2.4 does not name two of the comment's clauses (D-2).
- Item 12's first sentence reads two ways (D-3).

**Check 1: copies**
- Script: D:/wt-data/v02fix-nr-rev/c1-copies.mjs, exit 0. Output is in c1-out.txt. None of the four files contains a CR.
- Items 1, 3, 4, 5 and 6 are byte-equal to items 1, 3, 4, 5 and 6 in my filed form-gate report's amendment fence.
- Item 2:
  - Its first 9 lines are byte-equal to my item 2.
  - Two lines follow. Their text, verbatim:
    - `   ADV-2026-12-06-21 item 1 adds this sentence after it:`
    - `   If R4 shows T-D failing at another arm, the comment follows R4's record by an amendment before the commit that carries it.`
  - The second line, without its 3-space indent, is byte-equal to the ruling's first fence line.
  - The first line is a framing line that the lead does not name. It attributes the sentence and changes no meaning. I report it here as a difference, not as a finding.
- Item 7 is byte-equal to the architect's item 1, renumbered.
- Item 9 is byte-equal to the architect's item 6, renumbered.
- Item 8:
  - It is the architect's item 5, renumbered. Every line after the first is indented 3 spaces (the `New:` line included).
  - With that indent removed, every line but the last is byte-equal to the source.
  - The last line starts with the architect's third bullet, whole. One sentence is appended. Verbatim: ` If the scratch folder holds no `unsaved-` record after the suite's filter step, the run is void, nothing is started again, and it comes to the advisor at once (ADV-2026-12-06-21 item 3).`
  - The ruling's own clause, verbatim: `if the scratch folder holds no `unsaved-` record after the suite's filter step, the run is void, nothing is started again, and it comes to me at once.`
  - The only differences are a capital I, "me" changed to "the advisor", and the cite added. This is the shift of speaker that the form requires, not a finding.
- The architect's items had blank lines between them; the amendment's items 7 to 9 have none. This is whitespace only.
- Each Old stands exactly once in the form above the amendment:
  - item 1, both Olds;
  - item 2's Old, which is the T-D line of §2.3 (the amendment shows it with Markdown backslash escapes);
  - the Olds of items 7, 8 and 9;
  - the text that item 3 quotes from §5.
- c1-copies.mjs also has a row labelled "as written, escaped". Its result is void: the shell collapsed the backslash, so that row tested the same string as the unescaped row (c1b-debug.mjs, exit 0, shows the string).

**Check 2: item 10's line**
- Script: c2-item10.mjs, exit 0. It writes the line to c2-item10-line.txt.
- §2.4's fence has 9 lines, and the ninth is blank.
- ADV-2026-12-05-42 has one fence of one line: 334 bytes, starting with one space. ADV-2026-12-06-21 has two fences; its second is one line of 538 bytes, starting with exactly one space.
- The old sentence occurs once in the eighth line, immediately before ` -->`.
- Item 10's line is exactly the eighth line with the old sentence replaced by the new one: true (6522 bytes against 6318).
- The eighth line without the old sentence equals a line of FIX's KNOWN-LIMITATIONS.md.

**Check 3: the new sentence, clause by clause**
- Script: c3-clauses.sh, exit 0. Output is in c3-out.txt; the two comments are printed by c3a-print.mjs, exit 0.
- `git cat-file -e` exits 0 when the path is present and 128 when it is absent. `merge-base --is-ancestor` exits 0 when the commit is an ancestor and 1 when it is not.
- (a) **Holds.** The two comments name ten records. Each is absent on the branch at 7402b645 (128) and present on main at both d9a27615 and 3debf439 (0):
  - the form: governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md;
  - the two drafts: state/drafts/2026-12-03-open-path-hive-key-known-limitations-item-lead-data-draft.md and state/drafts/2026-12-03-open-path-hive-key-and-footer-column-alignment-known-limitations-item-85-revision-lead-data-draft.md;
  - the six consults, under state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-…: probe-tester-report.md, probe-part-2-tester-report.md, architect-read.md, probe-part-3-tester-report.md (named in both comments) and probe-part-4-tester-report.md; and state/consults/2026-12-03-shell-filter-panel-says-applied-after-a-refused-reopen-read-worker.md;
  - the directive: state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-13-the-open-paths-fault-is-s1-full-form-placed-first-the-shape-is-the-advisors-after-the-route-read.md.
  - That is 1 form, 2 drafts, 6 consults and 1 directive, as the ruling counts them.
  - Under a wider reading of "name", the comments also cite ADV-2026-12-03-15, -13, -27, -18 and -24 by id only. Each has one filed file on main and none on the branch (`ls-tree` with grep), so the clause holds under that reading as well.
  - This piece's own form is on main at d9a27615 (0) and absent on the branch (128).
- (b) **Holds.**

  | Commit | Ancestor of main d9a27615 | Ancestor of main 3debf439 | Ancestor of branch 7402b645 |
  |---|---|---|---|
  | 9770826330b7ed72539641bb4b0f69a70e7996c5 | yes (0) | yes (0) | no (1) |
  | a0bbab206ca288fd29d1f419e07797295cf479d9 | yes (0) | yes (0) | no (1) |

  - The short id a0bbab20 resolves to the full id.
  - Nothing can bring these commits into the branch, because the header ("Nothing is merged from main into it") and §8 item 11 both forbid a merge of main.
- (c) **Holds once the piece lands.** 24 code and test files are named. 23 are in the branch's tree (0). The one that is not (128) is engine/tests/read_parquet_file_only_scan.rs.
  - It is one of the piece's 13 files: it appears in `git diff --name-only 3debf439^1 3debf439` (13 files, rc 0) and in the form's §0.1 row 10 ("new on both sides", as-is).
  - It lands in the same pull request as the comment, so the clause is true wherever the line can be read.
- (d) **Holds.** The reading stands in §2.4's bullet "Clauses checked against the branch's code; none is changed.", backed by §0.2 and §0.4. The form is on main and not on the branch (see (a)).
  - Two of the second comment's clauses are not named in that list (D-2):
    - The describe payload's schema in kernel/src/skp.rs is `Dataset::file_schema`'s fields.
    - The baseline arm is reached only by the dev-gated `setResidencyArm`.
  - I read both on the branch, and both hold:
    - In kernel/src/skp.rs the describe payload's `schema` is `ds.file_schema().fields()`.
    - `setResidencyArm`'s only product call is the e2e hook in frontends/shell/src/App.tsx. It is registered inside a `useEffect` that opens with `if (!isInstrumentedBuild()) return;`.
    - `git diff --stat 7402b645 3debf439` over kernel/src/skp.rs and residencyArm.ts is empty, rc 0.
- Other claims:
  - The PLAN node `v0-2-open-path-hive-key-and-footer-column-fix` exists in main's PLAN.yaml (grep).
  - The v0.1.0 tag, b391e43622056324c56d35cc33065305140a8415, is in the branch's history (`--is-ancestor` exit 0), as the ruling says. The sentence makes no claim about the tag.

**Check 4: items 11 and 12**
- Script: c4-items11-12.mjs, exit 0. Output is in c4-out.txt.
- Item 11 adds nothing:
  - Its "§6.2 condition 1" is correct: ADV-2026-12-05-42 item 4's second bullet is the warm-up check.
  - It leaves out some of the ruling's item 3, but none of it is a step for the worker or the tester:
    - The words "so it shows nothing".
    - The bullet accepting the exposure. Its one duty, verbatim "Nobody of this project lists or reads that store to find out.", already stands in §6.2 condition 2 and §8 item 13. The rest of that bullet is the advisor's own act.
    - The bullet giving the reason.
  - Item 8 carries the void rule and the npm sentence.
- Item 12 adds no clause and drops none:
  - "comes to me" becomes "goes to the advisor".
  - "a run was red" becomes "the workspace run on the pull request was red", the same substance.
  - "the workflow" becomes "that workflow".
  - The first sentence can be read two ways (D-3).

**Check 5: coherence**
- §5:
  - The Governance CI bullet is replaced by item 8.
  - M6 and M8 are scoped by item 3.
  - The invalidator "§6.2's conditions fail" still has the warm-up case that item 11 withdraws (D-1).
- §6.1:
  - Item 9 is consistent with the "Free before dispatch" bullet: 40,960 + 6,058 + 7,378 = 54,396.
  - R6's row still reads "taken as §6.2's check" (D-1).
  - Item 9 names R2 and R4 as having no filed drop but not R3e. That is true as far as it goes, and §6.1's "df before and after each run" covers R3e. Not a finding.
- §6.2:
  - Condition 1 is withdrawn by name in item 11's heading. The lead-in still says "five conditions" (D-1).
  - The WebView2 line "not read, and so not shown either way" is consistent with item 11.
- §8:
  - Item 16 is new and consistent with §0.1.
  - Item 8 is read with item 10, as item 10 says.
  - Item 13's clause "with the suite started after a warm-up that did not leave in the scratch folder what the architect's form gate names" now rests on the withdrawn check. Under the architect's read it is vacuous. It could misfire if npm-cache at the warm-up were read as a failure (D-1).
- §9:
  - Item 12's two points agree with "Suites" and with §0.3 and O2.
  - "§6.2's five conditions" is stale (D-1).
- The same stale count of five appears in §0.3 and O3.
- None of this contradicts the code. It governs R6 and the block-on-sight list, so it needs words before R6, not before code.
- Script c5-olds.mjs, exit 0: each Old proposed below occurs once in the form; "five conditions" occurs 6 times, in §0.3, §6.1's R6 row, §6.2, §8 item 13, §9 and O3.

**Findings**

*Correctness:* none.

*Evidence:* none.

*Documentation (each must be fixed before the merge; all are words only; none is the human's wording):*
- **D-1.** The sentences that rest on the withdrawn condition 1 are still in place: §5's invalidator, §6.1's R6 row, §8 item 13, and the "five conditions" counts. Fix before R6. The words follow from ADV-2026-12-06-21 item 3, which withdraws ADV-2026-12-05-42 item 4's second bullet together with its stop rule. They therefore need no new ruling. If the custodian reads item 2 or item 4 below as going beyond that ruling, those items go to the advisor.
- **D-2.** §2.4's list does not name two of the second comment's clauses. The sentence's clause (d) holds only with this read added. Fix before the merge.
- **D-3.** Amendment 1 item 12's first sentence can be read as stating that the run was red. Fix before the merge.

The words, as one further amendment, given whole:

````text
## Amendment 2 — 2026-12-06 — the sentences above Amendment 1 that its item 11 touches, two clauses added to §2.4's list, and item 12's first sentence; made before any code, build or run

Made before any code, build or run, on the reviewer's narrow read of Amendment 1 at main d9a27615a6ce1173441246a945f118d654ec8bdb; no outcome has been seen.

1. **§6.2 condition 1 is withdrawn (Amendment 1 item 11).** §6.2's conditions 2 to 5 stand. Where §0.3, §6.1's R6 row, §6.2, §8 item 13, §9 and O3 say five conditions, they are read as those four.
2. §6.1, R6's row. Old: `with one warm-up launch allowed on a fresh target and taken as §6.2's check,` New: `with one warm-up launch allowed on a fresh target, which is not a check,`
3. §5's invalidator "§6.2's conditions fail": its first case, the scratch folder after the warm-up launch, is withdrawn. The void rule in Amendment 1 item 8's third bullet takes its place.
4. §8 item 13. Old: `, or with the suite started after a warm-up that did not leave in the scratch folder what the architect's form gate names` New: nothing; the clause is removed.
5. §2.4's "Clauses checked against the branch's code" also covers two clauses of item 85's second comment, read on the branch at 7402b645 by the reviewer's narrow read of Amendment 1: the describe payload's schema in kernel/src/skp.rs is built from `Dataset::file_schema`'s fields; and `setResidencyArm` is reached only through the e2e hook that frontends/shell/src/App.tsx registers in an effect that returns at once unless `isInstrumentedBuild()`.
6. Amendment 1 item 12, first bullet. Old: `The kernel's suite is not run on this machine because the workspace run on the pull request was red.` New: `A red workspace run on the pull request does not bring the kernel's suite back to this machine.`
````

Clause check of these words:
- Item 1: item 11's heading withdraws condition 1. The count of five is at the six places c5-olds.mjs lists.
- Item 2: ADV-2026-12-05-42 item 4's second bullet made the warm-up "the check". With that bullet withdrawn, the warm-up stays allowed by R6's row, as a build warm-up only.
- Item 3: the invalidator's first case restates that withdrawn bullet's stop rule. Amendment 1 item 8 carries the void rule.
- Item 4: the clause depends only on what the withdrawn check named.
- Item 5: kernel/src/skp.rs (describe payload `schema: ds.file_schema().fields()…`) and frontends/shell/src/App.tsx (the `useEffect` guarded by `if (!isInstrumentedBuild()) return;` that holds `registerE2eHook("setResidencyArm", …)`), both at 7402b645. There is no other product call of `setResidencyArm` (grep).
- Item 6: same substance as ADV-2026-12-06-21 item 4's first bullet, and consistent with §0.3 and O2.

Each Old occurs once (c5-olds.mjs, exit 0).

**Files read**
- MAIN (D:/wt/read-1206e @ d9a27615):
  - the form, read in parts: its header, §2.3's end, §2.4, §3 to §9, Open points and Amendment 1, whole;
  - ADV-2026-12-06-21, whole;
  - ADV-2026-12-05-42, items 4 to 8;
  - both filed form-gate reports, whole;
  - governance/PLAN.yaml, by grep for the node;
  - the state/directives listing.
- BRANCH (D:/wt/read-1205r @ 7402b645):
  - kernel/src/skp.rs, the describe payload span and a grep;
  - frontends/shell/src/App.tsx, by grep and two spans;
  - frontends/shell/src (residency/residencyArm.ts and other files), by grep for `setResidencyArm`;
  - `cat-file -e` and `ls-tree` of the paths above.
- FIX (D:/wt/read-1205s @ 3debf439):
  - KNOWN-LIMITATIONS.md, by script;
  - kernel/src/skp.rs and residencyArm.ts, by grep;
  - `diff --name-only` and `diff --stat`.

**Scripts** (all in D:/wt-data/v02fix-nr-rev; TMP and TEMP set to its tmp folder; each run under timeout 120):

| Script | Exit | Output |
|---|---|---|
| c1-copies.mjs | 0 | c1-out.txt |
| c1b-debug.mjs | 0 | |
| c2-item10.mjs | 0 | c2-item10-line.txt |
| c3a-print.mjs | 0 | c3-comment5.txt, c3-line1.txt |
| c3-clauses.sh | 0 | c3-out.txt |
| c4-items11-12.mjs | 0 | c4-out.txt |
| c5-olds.mjs | 0 | |

No git command that writes was run, and no cargo, npm, npx or gh command.

**df -m at the start**
- /c: 486679 total, 436242 used, 50438 MB available (90%).
- /d: 476923 total, 424880 used, 52044 MB available (90%).

REPORT PATH: state/consults/gates/2026-12-06-v0-2-open-path-hive-key-and-footer-column-fix-amendment-1-narrow-read-reviewer.md

No call was refused.
