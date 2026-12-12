# PR 370 (b2-piece-1c-step-3-recovery-offer): the reviewer's narrow read of the main-in merge at d6e35f56, DOES NOT HOLD

*Filed by the custodian. The report of the reviewer (Opus), the narrow read of PR 370's main-in merge at d6e35f56 (ADV-2026-12-11-25 item 2; ADV-2026-12-11-26 items 3 and 4); by the facts script its first call was at 2026-12-11T17:10:34.393Z and its last at 2026-12-11T17:23:02.128Z, on claude-opus-5-5 alone, its calls Bash 116, SubagentHandback 1; the 58 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-11T17:24:11Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (22329 bytes, sha256 961ec779bb7ab1b278c1f5bc93761b373d381f2534e7d0da5de778d60184a70a). Nothing is changed.*

---

NARROW READ OF d6e35f569fc3c55dc1b07b9e003d3e6ba6407ab2: DOES NOT HOLD: the merge's mechanics are right (C1 is git's merge plus the ruled README: yes; README as ruled: yes; nothing of P's dropped lines lost: yes; scratch-store words hold: yes; page.rs literals once each: yes; posture: changes nothing in (a), (b), (c)), but the merge creates one behaviour that neither side has: after a reopen whose saved filter was refused, a Recover's filter is shown as "Saved with the project, not applied to the map" (F1, Correctness, App.tsx `handleRecovered` × `notAppliedMark`). The head also carries a conformance entry one SKP version behind (F2, Evidence, carried from P). Merged code beyond either side: 1. Verdicts carry forward: no, not by classification. Findings: 5, all to be fixed before the merge; F1 and F2 block. Reviewed: cut/b2-piece-1c-step-3-recovery-offer @ d6e35f569fc3c55dc1b07b9e003d3e6ba6407ab2

Preflight: HEAD = C1; ls-remote of the branch = C1; porcelain empty. SIZES.txt: resolve-readme.mjs 2143 B 15f1b79e…5362 and last/mainin-worker-report.md 3183 B 12f864c0…d405 both matched. After `git fetch origin`, origin/main is 8ccefb93, one docs commit past M (4 record files, none of them in the piece).

## 1. C1 is git's merge plus the ruled README
- Parents: P (e42bb55a) then M (2d67f8a9).
- `git merge-tree --write-tree --name-only P M` gives tree c805b9e7cc9fb3c2f15b25221e7f4c7585851439 with exactly one conflicted file, frontends/shell/e2e/README.md (rc 1).
- `git diff-tree -r c805b9e7 C1^{tree}` shows `M frontends/shell/e2e/README.md` and nothing else. C1's tree is 372ed259…, the same as the worker reports.
- Numstat of C1 against P: 826 files, +97951 −1321 (saved as rv/n-01). Against M: 50 files, +5953 −210 (rv/n-02).

## 2. The README, by my own scripts (rv/n-07, n-09, n-14, n-36)
- At C1 the README is 131560 bytes, 993 lines, LF only, with a final LF, sha256 1ed49c717a906683d26c52661c8880f5e855fc2d7deaa1ff24959f1cabe98379. It is byte-identical to M's README (983 lines, sha256 a7d9d84b…e539) followed by P's lines 976 to 985 (sha256 af8c1647…274f), and nothing more.
- In the merge-tree blob, lines 1 to 982 equal M's lines 1 to 982. The conflict is P's lines 975 to 993 against M's line 983.
- **P's line 975 against M's line 983.** The two lines match except for one sentence of P's, which main rewrote. Verbatim, byte-copied by my script: "The unrun step is not an observation: M-RD8, `rowPositionOffer` without its check of `identity_source`, is the step's own mutation and was not observed by the build." M's line 983 keeps the fact that the step's own mutation is M-RD8 and that the build did not run the step. It adds that the tester's run at f7770e1a did run it. P's line 975 is the line as it stands at merge base f7770e1a, so it is main's older text, not P's.
- **P's lines 986 to 993 against M's section from its line 918.**
  - P's lines 987, 989 and 993 are in M as whole lines (918, 920, 924).
  - P's line 991 is the merge base 79b76a11's line, which P never changed. Main rewrote it as its line 922 to match main's lib.mjs. Three of its sentences are absent from M word for word. Verbatim, byte-copied:
    - "The publish audit log stays where it is without this piece, under the `LOCALAPPDATA` the suite inherited (the user's own store, when the command does not set that variable): with a fresh store the launched app's environment gets `SPATIAL_IDE_AUDIT_LOG` set to `spatial-ide\audit\publish.jsonl` under that folder, unless the command set `SPATIAL_IDE_AUDIT_LOG` to a non-empty value (that value is kept; an empty one is replaced) or the inherited `LOCALAPPDATA` is not a non-empty absolute path (then it is not set, and the app, whose only `LOCALAPPDATA` is then the fresh store, writes the log there, where without this piece it would refuse the publish); a kept folder or the own store changes nothing here."
    - "`publish` and `selection` read it as before."
    - "The app's session log does not move: Tauri's `app_log_dir()` resolves the local application-data folder through `SHGetKnownFolderPath`, which does not read the variable, and the suites that read the session log (`regression`, `residency-harness`, `source-changed`, `source-watch-idle`) build its folder from the `LOCALAPPDATA` they inherited, so they find it, under `<the user's local application-data folder>\dev.spatialide.shell\logs`, only while that variable is the user's own folder, as it is when the command does not set it."
  - Each of the three is either restated in M's line 922 in newer words (the session log; `resolveAuditLogPath` for `publish` and `selection`) or made untrue by main's lib.mjs at C1. At C1, `launchEnv` replaces an empty value with `spatial-e2e-inherited-SPATIAL_IDE_AUDIT_LOG-empty` and gives `spatial-e2e-inherited-LOCALAPPDATA-not-usable` when the LOCALAPPDATA is not an absolute path; M's line 922 says exactly that.
  - None of these sentences is P's own fact, so I do not count them as findings (see the departures).
- Beyond the brief: 12 more lines that P added to the README since 79b76a11 are not in C1. Each is a whole line at another merge base (11 at f7770e1a, 1 at 5ce0525a; P and M have three merge bases). They are main's earlier text that main has since rewritten, and git took main's lines through its virtual base. No line of P's own is lost.

## 3. The scratch store
At C1, recover.mjs sets `process.env.LOCALAPPDATA` to `mkdtempSync(join(tmpdir(), "spatial-recover-"))` before it imports lib.mjs, and launches three times (RUN-1, RUN-2, RUN-3). It refuses an app that is already listening, since `!session.launched` throws. lib.mjs's `storeForLaunch` keeps a LOCALAPPDATA whose `basename` starts with `spatial-` (kind `kept`). With `SPATIAL_E2E_OWN_STORE=1`, it gives the app that same LOCALAPPDATA. So the section's words hold at C1: the prefix is `spatial-recover-`, and lib.mjs keeps a folder whose last name begins `spatial-`.

## 4. The two literals in page.rs
- page.rs is not at 79b76a11, so both sides added it. Git auto-merged it with no conflict.
- C1's page.rs is P's blob, byte for byte (the P..C1 diff is empty).
- M's `open_request` and `reopen_request` lines are identical to C1's: no M..C1 hunk touches them. Git took the change as one.
- `set_aside_file_id: false` occurs twice at C1, once in each function. The count is 2 at 97e2156d, at P and at M as well.
- C1 differs from M in 10 hunks (+201 −6), the branch's own; it does not differ from P.
- Amendment 10 item 4's condition ("git does not take them as one change") is not met.

## 5. What else main brought
- `git merge-base P M` gives 79b76a11, but `--all` gives three bases: 79b76a11, f7770e1a and 5ce0525a.
- Against 79b76a11, 137 files changed on both sides (rv/n-05). In 82 of them P and M have the same blob, in 26 C1 equals P, in 18 C1 equals M, and in 11 C1 differs from both (rv/n-06, n-21):
  - KNOWN-LIMITATIONS.md
  - frontends/shell/MANUAL-WALKTHROUGH.md
  - frontends/shell/e2e/README.md
  - frontends/shell/src-tauri/src/commands.rs
  - frontends/shell/src/App.tsx
  - frontends/shell/src/admission/RefusalBlock.test.tsx
  - frontends/shell/src/admission/formatRefusal.ts
  - frontends/shell/src/skp/types.ts
  - protocol/skp/SKP-V0.md
  - protocol/skp/src/v0/commands.rs
  - protocol/skp/tests/conformance/fixtures/refusals-any-layer.json
- **Correction to the brief's list:** page.rs was auto-merged, but its result equals P's. Git also merged src-tauri commands.rs, skp/types.ts, SKP-V0.md and refusals-any-layer.json, which the list leaves out.
- The code files among the 11:
  - **src-tauri commands.rs:** main's side is doc comments only (`open_dataset`, `open_project`), so the code is P's. See F5 for the doc.
  - **App.tsx:** **yes, merged code beyond either side.** Main's `notAppliedMark` (`writeMark`, `endMarkIssued`) does not know about the branch's `handleRecovered`, which writes `activeFilterRef` without touching the mark (F1).
  - **formatRefusal.ts:** main changed one comment in `engine.identity_ordinal_partitioned_unsupported`; the branch added four `skp.recoverable_*` cases. They are disjoint.
  - **RefusalBlock.test.tsx:** main added the "RefusalBlock at an open" describe; its `keptCodes` holds none of the branch's codes, so there is no interaction. Its literals are F3.
  - **skp/types.ts and protocol v0/commands.rs:** main's change is the doc of `candidate_columns`; the branch added new types. They are disjoint.
  - **refusals-any-layer.json:** F2.
- In every other file C1 equals one parent, so no line was composed there. I did not trace cross-file effects beyond App.tsx and lib.mjs. In particular I did not read main's engine changes under the kernel's recover open.

## 6. What carries forward (AUTONOMY.md §22)
- **Documentation verdicts.** Those of the gates at d30a1681 (rows 1052 and 1053) and of the words commit e42bb55a carry for text that C1 leaves byte-identical to P: KNOWN-LIMITATIONS item 76 and its comment, the README's Recovery offer section, and MANUAL-WALKTHROUGH Part AI. Main's hunks in those files fall elsewhere: items 3 and 85, and rows U10, AF2, AF3a and AG4.
- **Correctness and Evidence verdicts of P** do not carry by classification. P..C1 changes source, tests and fixtures that the piece's claims rest on: App.tsx, the conformance fixture, the lib.mjs that recover.mjs imports, and the engine under the kernel's open. My applicability check reopens the Recover-path display (F1). It found nothing else in the composed files, but it does not cover the engine.
- **The suites that start no app must all be green at C1:**
  - the shell's vitest, including App.recover, RecoveryOffer, App.reopenNotApplied, RefusalBlock, admitDataset and client;
  - node --test, including scratchStore.test.mjs;
  - cargo tests for protocol (fixtures.rs asserts `SKP_VERSION == "skp/0.18"`; the conformance fixtures), kernel (recovery, recovery_crash, session_history, project_*), engine and the host crate (page.rs's tests);
  - the verify scripts.

  Green does not catch F1 or F2: no test reopens with a saved filter and then recovers, and the SP entry passes at any version.
- **The port series.** Main's merge can change what the branch's port series showed: App.tsx's mark, lib.mjs's launch environment (for recover.mjs's kept store, LOCALAPPDATA is unchanged and only an inherited empty `SPATIAL_IDE_AUDIT_LOG` is treated differently), the engine sources, and other suites' scripts (C1 = M). The series at P is not evidence for C1.
- **Amendment 84 item 7** (paraphrase): at PR 370's turn, main is merged in, then the reviewer's narrow read of that merge, then one e2e series of every suite at that head as the final candidate, then the closing amendment, then the merge request. A red suite blocks, and a void run goes to the advisor.
- **ADV-2026-12-11-25 item 2** (paraphrase) now orders it so:
  1. PR 403 merges first.
  2. Then the branch takes main in once, with the advisor ruling each conflicted hunk's bytes before the merge commit.
  3. The worker merges with that resolution alone.
  4. Then come the suites that start no app and this read, with a verdict and a row.
  5. Then the retry's code is cut from the new head, with no main-in of its own at its start. ADV-2026-12-11-02 item 4 still has the piece take main in before its merge request.

  From what I read I cannot say whether C1 stays item 7's "final candidate". Fixing F1 and F2 moves the head in any case.

## 7. Posture, for what C1 brings to this branch
- (a) **changes nothing.** No file that docs/09 covers is composed; the resolution adds 10 README lines.
- (b) **changes nothing.** No data-plane file changed. C1 brings ADR-020's appended "Note 2026-11-26", which describes the page-load closure's second arm; that code is already P's (src-tauri lib.rs at C1 is P's blob).
- (c) **changes nothing.** commands.rs code is P's (main's side is docs only), lib.rs is P's, and no file under capabilities/ changed in P..C1 or M..C1.

## 8. Size
- `git diff --shortstat origin/main...C1`: 50 files changed, 5953 insertions(+), 210 deletions(-). The merge base is M.
- P..C1: 826 files changed, 97951 insertions(+), 1321 deletions(-).

## Findings

**F1. frontends/shell/src/App.tsx, `handleRecovered` against `notAppliedMark` / `writeMark` / `endMarkIssued`. Correctness.**
- What goes wrong: a reopen whose saved filter F1's first look is refused leaves the mark `{dataset, filter: F1}`, which is main's T-R1 case. The project's offer still shows (`setProjectOffer` in `handleReopened`). Recover of a project record that holds a `filter.apply` step F2 writes F2 to `activeFilterRef` and to the view, then issues `issue(null, null, F2)`. `endMarkIssued` compares by `===` against F1, so the mark stays. FilterPanel then shows "Saved with the project, not applied to the map: <F2's predicate>". That is false whether F2 was issued (it is applied) or refused (it was not saved with the project). It stays until a filter change commits or another open is admitted.
- Which side: neither does this alone. P has no mark, and M has no Recover. No test covers it: every reopen in App.recover.test.tsx has `filter: null`.
- Reach: ordinary use, given a project saved with a filter the engine refuses at reopen and a crash after a later change. I read nothing in the kernel on whether a refused viewport query counts as a "change" before Recover. Item 76 bullet 4 speaks only of changes.
- Disposition: fix before the merge. Not words only.
- Suggested fix, for the advisor to rule: end the mark in `handleRecovered`'s `commit` as `commitFilterChange` does (`writeMark(null)`, and add `writeMark` to its deps), plus one App test from the real shape (App.reopenNotApplied's harness: a refused first look, then Recover of a project record with a filter step, then no `.filter-not-applied`). Open question for the advisor: the branch's test `a_refused_recovered_filter_of_a_projects_record_is_shown_and_stays_the_views_filter` asserts "Applied: zone = 'a'" after a refused request. That is the display main's piece removed for a reopen, so the advisor should say whether a Recover gets a mark of its own.

**F2. protocol/skp/tests/conformance/fixtures/refusals-any-layer.json, entry `any-version-skp_0_6SP`. Evidence.**
- What goes wrong: at C1 it sends `"skp/0.17 "` while `SKP_VERSION` is `"skp/0.18"`. Across its history the entry carries the current literal plus a space: 0.14 at 0.14 at the base, and 0.17 at 0.17 on M after main's literal correction (8fc701bd). At C1 it sends a version that is refused anyway, so a version comparison that trimmed whitespace would still pass it. No other test sends the current literal with whitespace.
- Origin: carried from P, where it was `"skp/0.16 "`; the branch's 0.18 bump missed it. The merge did not cause it, but it is at the head. The skp/0.18 "Mechanics" sentence of SKP-V0.md (the conformance fixtures bumped) is untrue until it is fixed.
- Disposition: fix before the merge. A test-data value, not words only. Old `"skp": "skp/0.17 ",` → new `"skp": "skp/0.18 ",`.

**F3. frontends/shell/src/admission/RefusalBlock.test.tsx, describe "RefusalBlock at an open (finding D's shell half; S-1, S-1b, S-4)", the S-4 test's three `consoleRecorder.record` calls. Documentation.**
- What goes wrong: they carry `skp: "skp/0.17"` (main's text), while the branch bumped the file's other two to 0.18. SKP-V0.md's skp/0.18 Mechanics says "the shell tests that carry it" are bumped. The literal is inert, since `skp: string` and nothing compares it.
- Disposition: fix before the merge. Test text only; not the human's wording. Old `skp: "skp/0.17"` (×3) → new `skp: "skp/0.18"` (×3).

**F4. frontends/shell/src/App.tsx, three comments of main's on `activeFilterRef`'s writers, untrue at C1 because `handleRecovered` writes the ref. Documentation, words only, not the human's wording.** Each new clause is checked against `handleRecovered`'s `commit`, which writes `step.params.filter` before the first look (`next !== null`) or before `issue(...)` (`next === null`). If F1's fix changes `handleRecovered`, re-check these words against it.
- (i) The comment above `const activeFilterRef`.
  - old: "The ref's writers are three: `commitFilterChange`, `handleAdmitted` (null) and `handleReopened` (the saved filter, before any request carries it) --"
  - new: "The ref's writers are four: `commitFilterChange`, `handleAdmitted` (null), `handleReopened` (the saved filter, before any request carries it) and `handleRecovered` (a recovered filter, before any request carries it) --"
- (ii) `ApplyFilterDeps.getActiveFilter`'s doc.
  - old: "and `handleReopened` (the saved filter), so after a reopen it can hold a filter no request has issued."
  - new: "`handleReopened` (the saved filter) and `handleRecovered` (a recovered filter), so after a reopen or a Recover it can hold a filter no request has issued."
  - Check: after a refused recovered request the ref holds a filter that was never issued, which is the branch's own test case.
- (iii) `applyFilter`'s doc.
  - old: "except after a reopen: `handleReopened` writes the saved filter into the"
  - new: "except after a reopen or a Recover: `handleReopened` writes the saved filter, and `handleRecovered` a recovered filter, into the"
  - The continuation, "ref before any request carries it, so until a request carrying that filter is issued or a filter change commits, …", holds for both.

**F5. frontends/shell/src-tauri/src/commands.rs, `recover_session`'s doc. Documentation, words only, not the human's wording.**
- What goes wrong: it keeps the wording that main corrected in this merge for `open_dataset` and `open_project`.
- old: "and the pool poll starts only for a name of the\n/// current page."
- new: "and the pool poll starts only for a name noted on the current\n/// page. If that page's end has already run when the poll starts, the poll ends at its first tick,\n/// which finds no such dataset."
- Check: the code starts the poll only on `Some(Settled::Current)`, with the same `tasks.start` call as `open_dataset`. I did not read pool_poll.rs, so the first-tick clause rests on main's sentence for the same call.
- The poll exists only under `debug_assertions` or `measure-build`, so it cannot be seen in the shipped app. Name that in the comment's source note.

Notes, not findings: MANUAL-WALKTHROUGH's duplicated "## Part P" heading, and the conflict-marker lines in a state/consults worker report of 2026-12-07, are both already on M. The merge did not bring them.

## Where my answers differ from the worker's report
The worker's report covers the mechanics, and it agrees with mine on every point it states: merge-tree c805b9e7 with the README alone in conflict, the README sha256 1ed4…8379 and 993 lines, tree 372ed259, parents P then M, M..C1 README +10/−0. It makes no claim on items 2 to 7. It does not mention the three merge bases, the README lines git took from main through the virtual base, F1, F2, or the corrected list of merged files. It reports a compile check that exited 0 and three verify scripts that passed. I did not re-run them, and I did not check them against its logs. Its "SIZES.txt … 610 bytes" refers to its own ref folder, not mine.

## End state
- HEAD d6e35f569fc3c55dc1b07b9e003d3e6ba6407ab2; porcelain empty.
- **Files read:**
  - Through my own scripts, by git: the README at C1, P, M, 79b76a11, f7770e1a and 5ce0525a, and the merge-tree blob.
  - App.tsx at C1: the mark, `commitFilterChange`, `handleAdmitted`'s filter setter, `handleReopened`, `handleRecovered`, `reissue`, `issueViewportQuery`, the FilterPanel prop. Also its P..C1 and M..C1 diffs.
  - App.recover.test.tsx at C1: test names and the refused-filter test.
  - FilterPanel.tsx at C1: the props doc and the two lines.
  - RecoveryOffer.tsx at C1: the lines that call `onRecovered`.
  - src-tauri commands.rs at C1: `open_dataset`, `cancel`'s doc, `recover_session`, `recover_on_page`, `recover_admitted`, `discard_recoverable`. Also its diffs.
  - page.rs at C1: `open_request` and `reopen_request`, its hunks against M, and the literal counts.
  - recover.mjs at C1: the lines that name LOCALAPPDATA and launch.
  - lib.mjs at C1 (`storeForLaunch`, `launchEnv`) and its P..C1 diff.
  - The diffs of formatRefusal.ts, RefusalBlock.test.tsx, refusals-any-layer.json, types.ts, protocol v0/commands.rs, KNOWN-LIMITATIONS.md and MANUAL-WALKTHROUGH.md from each parent.
  - Grep lines only: SKP-V0.md (version lines, the 0.17 and 0.18 Mechanics), fixtures.rs (`SKP_VERSION`), types.ts (the `skp` field type), recorder.ts, renderTruth.test.ts, and protocol mod.rs `SKP_VERSION` at four revisions.
  - ADR-020's P..C1 diff.
  - The commit messages of C1 and 8fc701bd.
  - From origin/main: the two rulings, whole; the reload form's Amendment 10; the recovery form's Amendments 84 and 46; AUTONOMY.md §22.
  - From ref/: resolve-readme.mjs, whole; the worker's report, whole, opened only after rv/n-35 held my answers.
- **Not read:** the kernel's recovery check, pool_poll.rs, main's engine diffs, the contents of files where C1 equals one parent, the tester's results, and the worker's logs.
- **Paths needed and not given:** the tester's results at C1 for the suites that start no app. Without them, item 6 states what they must show, not what they show.
- **Departures:**
  1. `git show` wrote the whole forms and AUTONOMY.md into rv/ (n-32, n-33, n-34); I printed only the named sections.
  2. Item 2: four sentences of P's dropped lines are absent from M word for word. The brief calls that a finding. I quote them but do not count them, because each is main's own earlier text, present at a merge base, that main rewrote.
  3. I read the 12 further README lines and ran `git merge-base --all`, `git grep` and `git log` beyond the steps the brief names. All of these only read.
  4. Script files n-07, n-09, n-14 and n-36 were written and run in the same Bash command each. n-35 was written in the same command that then printed the worker's report, before the print.
  5. The first line carries the facts inside DOES NOT HOLD's reason, because F1 (Correctness) and F2 (Evidence) fail the verdict under §22, even though the merge itself is as ruled.

REPORT PATH: state/consults/gates/2026-12-11-b2-piece-1c-step-3-recovery-offer-merge-d6e35f56-reviewer-narrow-read.md

No call was refused.
