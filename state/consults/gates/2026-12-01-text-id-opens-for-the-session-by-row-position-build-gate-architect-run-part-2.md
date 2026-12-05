*Filed by the custodian: the hand-back of the architect's build gate of the node `text-id-opens-for-the-session-by-row-position`, its second run part (the form `governance/forms/frontends/TEXT-ID-OPENS-FOR-THE-SESSION-BY-ROW-POSITION-PREREGISTRATION.md`; ADV-2026-12-01-02 item 6; ADV-2026-12-01-04 item 5), at 4fa563aa4d3131813de5146d8e8a784a05f151c1, read in D:/wt/textid with main's records at 6e7ebc3b in D:/wt/read-1201m. Its first run part is `state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-build-gate-architect-run-part.md`. The architect (claude-opus-5-5) was dispatched as logged at 2026-12-01T07:18:29Z, and its report was received before 2026-12-01T07:31:01Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T07:18:22Z to 2026-12-01T07:21:36Z, 55 on claude-opus-5-5; its calls: Grep 24, Read 38, Glob 8, SubagentHandback 1; none of its calls names the main checkout. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 10456 bytes, sha256 1c9624cf26b7f48713789d2b280b7ffabac5aa3643bd0d22be0e1c399e9c4472. Its words are the architect's.*

---

RUN PART 2: text-id at 4fa563aa (architect): PASS WITH NOTES; E-R1 settled; runs bear out; D-R2 words given; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 3 — cut/text-id-opens-for-the-session-by-row-position @ 4fa563aa4d3131813de5146d8e8a784a05f151c1

**Where I read.** The code was in D:/wt/textid at 4fa563aa. Main's records were in D:/wt/read-1201m at 6e7ebc3b. The run logs were in D:/wt-data/textid/ts2-1201 and D:/wt-data/textid/e1n-1201. I have no shell and ran nothing. The claim that 00159bd8..4fa563aa touches one file rests on three sources: the custodian's git, the 8acd4015 narrow read's §6 diff over the product trees, and the 4fa563aa narrow read's item 1 numstat. Line numbers are at 4fa563aa. Everything here is paraphrase unless it is marked verbatim. Rulings are cited by id and item.

## 1. The correction (8acd4015) and the E-N1 commit (4fa563aa)

**E-R1 is settled.** Both checks now read the refused panel, and each one can fail. All lines below are in `frontends/shell/e2e/admission-remediation.mjs`.
- **The helper.** `underPanel` (:690) counts nodes under `.admission-panel`. That is the panel's root (`AdmissionPanel.tsx:611`).
- **(a), :697-699, meets ADV-2026-12-01-02 item 3 (a).**
  - :697 waits, with a 10 s harness bound, for `.identity-declaration-form` under the panel. :698 fails the step by name.
  - Only then does :699 require 0 `.identity-declaration-candidate` under the panel.
  - The form found is the refusal's own form (`AdmissionPanel.tsx:712-726`; `IdentityDeclarationForm.tsx:41`, :65). The admitted offer's form (`AdmissionPanel.tsx:648-658`) cannot be what is counted: `identityDeclarationOffer` is null in any non-admitted state (:188), and it is null after DECLARE-SESSION''s mapped identity (:191).
  - It can fail. The form-present half is red under M-a (ts2-28 line 15). The no-candidate half counts the same class that MAP' finds live, `parcel_key`, in a refused state (:539-543 per the narrow read §4; ts2-15 line 13).
- **(d), :720-722, meets item 3 (d).**
  - :720-721 wait, with a bound and a named failure, for `.admission-row-position-choose`. That button renders only in a refused state that names `id` (`AdmissionPanel.tsx:224-231`, :729-734; `RowPositionChoice.tsx:34`).
  - Then :722 requires 0 `.identity-declaration-form` under the panel.
  - The order excludes the admitted offer of `no-id-column.parquet`.
  - It can fail: it is red under M-d (ts2-24 line 15).
- **(b), :651, :658-680, :733, meets item 3 (b) and ADV-2026-12-01-03 item 4.**
  - :660-666 expand the Console, wait for `aria-expanded` to read true (10 s, named failure), and only then read `known` at :668.
  - :670-679 wait for a new `close_dataset` row at `ok` before the summary is read at :681. Only (b) passes `true` (:733).
- **Untouched.** `readConsoleRows` (:205-218) and `openAnotherAndWaitForClose` (:229-260) are unchanged. For (a) (:700) and (d) (:723), the guard at :658 evaluates a default parameter to false, with no page call. I agree with the 4fa563aa narrow read's item 1 and Amendment 30 item 1 that this keeps within ADV-2026-12-01-03 item 4.
- **The words.** The doc comment (:629, :633-634) and the pass note (:742) claim only what these lines check. Nothing in the step is removed or loosened.

**D-R1 is in, in my words.** :635 holds my New sentence once, and the Old sentence is gone. I read the line myself; this agrees with Amendment 26 item 3 and the 8acd4015 narrow read §2. Each clause still holds at 4fa563aa:
- `e2e/lib.mjs:193` spawns `npx tauri dev`.
- Every bound in the step is a harness bound that fails by name: :199, :652, :661-666, :671-679, :681, :697, :718, :720, :738.

## 2. The narrow reads

Neither read changes what I say of the head.
- **8acd4015.** Its proofs of the order (§1) and its mutation lines (§3, §5) check out against the code. Its E-N1 is closed by 4fa563aa (:658-667).
- **4fa563aa.** It shows that this commit adds only :658-667 (blame plus two byte-diffs) and changes no product source. Its residual, that `aria-expanded` is not proof that the live rows are on the page, needs timing inside one CDP round trip. It is accepted by ADV-2026-12-01-03 item 2 and does not block under AUTONOMY §31.

## 3. The five runs

| Run | Head | Log | Result |
|---|---|---|---|
| E-1 | 8acd4015 | ts2-15 | all steps PASS, `TEXTID'` at line 15 |
| M-25 | 8acd4015 | ts2-20 | line 15: fails at (a), the choice not offered |
| M-d | 8acd4015 | ts2-24 | line 15: red at (d)'s no-form check (now :722) |
| M-a | 8acd4015 | ts2-28 | line 15: red at (a)'s form wait (now :698) |
| E-1 | 4fa563aa | e1n-07 | all steps PASS, `TEXTID'` at line 15; the app was launched by the run (line 40); the tester report shows HEAD 4fa563aa with an empty porcelain |

- **§4 and §5 at 4fa563aa.** E-1 bears out §4's rows (a) to (d), form lines 206-209, through the checks :694-703, :733, :736-741 and :709-723. §5's prediction holds for M-25.
- **The mutation runs.** Each is red at the check it was made to turn red, with no earlier step failing (ts2 lines 9-14). M-25 failed at (a) with the choice not offered, so ADV-2026-12-01-02 item 7's condition is met.
- **They stand for 4fa563aa.** `AdmissionPanel.tsx` is byte-equal at both heads. M-25 fails at :653 and M-a at :698, both before :658. M-d passes :658 only as a false guard. This is the 4fa563aa narrow read's item 2, and I concur.

## 4. My findings of the first part

- **E-R1:** settled (§1).
- **D-R1:** settled (§1).
- **D-R2:** still open, with the words given, ruled by ADV-2026-12-01-02 item 7 and ADV-2026-12-01-03 item 5. The sentence is the worker's wording (README :957), not the human's.
  - File: `frontends/shell/e2e/README.md:963`.
  - Old (verbatim, byte-copied; it occurs once): `The unrun step is not an observation: M-25, the choice not rendered, is the step's own mutation and was not observed by the build.`
  - New: `M-25, the choice not rendered, is the step's own mutation. The build did not run the step; the tester's series at 8acd4015 ran it, and under M-25 the step failed at (a), the choice not offered (` + "`" + `state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-series-2-at-8acd4015-tester-report.md` + "`" + `).`
  - The New text, written plainly: M-25, the choice not rendered, is the step's own mutation. The build did not run the step; the tester's series at 8acd4015 ran it, and under M-25 the step failed at (a), the choice not offered, followed by that report's path in backticks inside parentheses.
  - Clause check: ts2-20 line 15; the series-2 report's first line and table. The New text is absent at 4fa563aa, because "series-2" occurs nowhere in the file.
- **D-R3:** carried by the closing amendment, with D-1, under ADV-2026-12-01-02 item 7. It is not yet written, so it is still owed. The closing amendment owes:
  - the class-8 record of the files (85 against 84) and of the lines by item 7's two ranges, with §7 not edited and Amendment 9's figure superseded;
  - the route's merge 00159bd8 not counted;
  - the piece's own commits after 00159bd8 counted at the final head: 8acd4015, 4fa563aa and the D-R2 commit. It should state that 4fa563aa, made under ADV-2026-12-01-03, is counted by the same rule;
  - CI at the final head by its push runs. Only Product CI — shell at 4fa563aa is on record, and only as in progress (the E-N1 worker report's header).

## 5. The posture (ADV-2026-11-29-06)

- **(a) docs/09: changes nothing.**
  - Since my first part, the only change is the e2e harness. It adds DOM reads and a click on the Console's own disclosure through `page.evaluate` (:658-667, :690, :697-699, :720-722).
  - It touches no network access, grant, credential or data-borne action (docs/09:5, :21, :25, :27).
- **(b) ADR-019 and ADR-020: changes nothing.**
  - No control-plane ticket or data-plane origin path is touched.
  - The product source diff over protocol, src-tauri and src is empty (8acd4015 narrow read §6; 4fa563aa narrow read item 1).
- **(c) What the page may call: changes nothing.**
  - `src-tauri/capabilities/default.json` and src-tauri are unchanged, and no command is added.
  - The harness uses only existing hooks, which are registered in an instrumented build alone (8acd4015 narrow read §6 (c)).

## 6. Verdict: PASS WITH NOTES

Nothing is open under Correctness or Evidence. The three Documentation findings below must be fixed before the merge. None of them changes code.

- **D-R2.** Documentation, unruled words (the worker's README sentence). Must fix; no code. Old and New are in §4, for a words-only commit as ruled.
- **D-R3.** Documentation, record. Must fix in the closing amendment. It is ruled by ADV-2026-12-01-02 item 7, so I propose no words; what is owed is listed in §4.
- **D-N1.** Documentation, record. Must fix by an appended row in the closing amendment; no code. Amendment 31 item 1 says the run was 12 of 12 green.
  - **What the logs show.** e1n-07 has 13 step lines, lines 9-21, each PASS, and 13 summary rows, lines 26-38. Each ts2 run also has 13 steps, with 6 after `TEXTID'` (lines 16-21).
  - **Where the wrong counts are.** The tester reports say "12" for the steps and "7" for those after `TEXTID'`, and the 4fa563aa narrow read repeats "7".
  - **Why it is not Evidence.** The logs show every step PASS, and the miscount weakens no claim of the piece. I propose no row words. The row is the custodian's: one sentence naming the count and the log lines, under round 12 item (d).

Observation, not a finding: the series-2 tester noted that session logs and the webview's user-data folder land in the real <profile>, even though the suite sets LOCALAPPDATA. This predates this part, is not in this diff, and README :959 makes no claim about it.

No ADR is missing.

Files:
- D:/wt/textid/frontends/shell/e2e/admission-remediation.mjs
- D:/wt/textid/frontends/shell/e2e/README.md
- D:/wt/textid/frontends/shell/e2e/lib.mjs
- D:/wt/textid/frontends/shell/src/admission/AdmissionPanel.tsx
- D:/wt/textid/frontends/shell/src/admission/IdentityDeclarationForm.tsx
- D:/wt/textid/frontends/shell/src/admission/RowPositionChoice.tsx
- D:/wt-data/textid/ts2-1201/ts2-15-admission-E1.log, ts2-20-admission-M25.log, ts2-24-admission-Md.log, ts2-28-admission-Ma.log
- D:/wt-data/textid/e1n-1201/e1n-07-admission-E1.log
- D:/wt/read-1201m/governance/forms/frontends/TEXT-ID-OPENS-FOR-THE-SESSION-BY-ROW-POSITION-PREREGISTRATION.md (Amendments 23-31)
