*Filed by the custodian: the hand-back of the reviewer's build gate of A (cut/a-second-save-is-announced), its run part, at 478d2222b947a9d73a23de238bc3d785ec96ce89 (the form's Amendment 6 item 3; Amendment 13 item 5), read with main's records at 441482fd9fc361a8051c7103a6e0cfb9a6b910df in D:/wt/read-1130d. The reviewer was dispatched as logged at 2026-11-30T03:35:23Z and received at 2026-11-30T03:44:49Z (date -u). By the facts script, its records run from 2026-11-30T03:35:17Z to 2026-11-30T03:42:27Z, 81 on claude-opus-5-5; its calls: Bash 66, Read 26, SubagentHandback 1; 33 of its calls name the main checkout only as the shell's starting folder, and its hand-back names it 1 time, in its sentence that it did not touch it. The two run parts' words for §7 differed, and went to the advisor before filing (ADV-2026-11-27-10 item 2); ADV-2026-11-30-09 (`state/directives/2026-11-30-advisor-ruling-adv-2026-11-30-09-as-section-7-is-283-of-280-class-8-recorded-late-both-run-parts-filed-as-they-are.md`) files both as they are. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 14672 bytes, sha256 f8caf8a68cd7f512ae5da8e0577d7c1e26f2848ef0c73ab25912559c4e2ff1e8. Its words are the reviewer's.*

---

RUN PART: A at 478d2222 (reviewer): PASS WITH NOTES; no-app suites met; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 2 — cut/a-second-save-is-announced @ 478d2222b947a9d73a23de238bc3d785ec96ce89

I read the records with the Read tool in D:/wt/read-1130d at main 441482fd9fc361a8051c7103a6e0cfb9a6b910df (`rev-parse` printed that id; `status --porcelain` printed nothing). I read Amendment 13 first, then back to Amendment 6, then the body. The code is D:/wt/a2save at 478d2222b947a9d73a23de238bc3d785ec96ce89; `status --porcelain` was empty at the start and at the end. Command output marked verbatim is byte-copied. Everything else is paraphrase. My logs are in D:/wt/a2save-logs/rp-1130 (rp-01 to rp-05).

## 1. The correction, dab4e9d3 to 38e9209d
- **Command.** `git diff dab4e9d3 38e9209d`, then rp-1130/corr-check.mjs. The script counts each ruled Old at dab4e9d3, applies it, and compares the result with 38e9209d (rp-01).
- **Range.** 4 files, 5 lines added and 5 deleted, as Amendment 8 item 1 says. Nothing else changed.
- **Place by place.** Each place is what the ruling assigns, byte for byte. Each Old stood once at dab4e9d3. Each New stands once at 38e9209d, and no Old stands there. Applying the pairs gives 38e9209d's file exactly (printed `applied equals 38e9209d: true` for all four files).
  - ADV-2026-11-27-20 item 1 (Amendment 7 item 2, class 9): `e2e/conditions.mjs` line 188 at 38e9209d, step 3's "each .save-notice is once in the DOM" check.
  - Item 3: `e2e/conditions.mjs` header line 14, and `e2e/README.md` line 929, the C-E2 entry.
    - "a whole second past" now stands in conditions.mjs only at lines 142 and 147, inside E-A1's block, as Amendment 7 item 4 keeps them.
  - Item 4 (Amendment 7 item 5): the M-A3 OBSERVED lines, `saveProject.test.ts` line 172 and `App.conditions.test.tsx` line 524.
- **Code lines.** One changed line is code: conditions.mjs:188 @ 38e9209d, an e2e check.
  - It bears on none of my read part's observed mutations. All six were vitest runs on the four unit and App test files, and none of them runs conditions.mjs.
  - ADV-2026-11-27-20 item 1 owes no new mutation for it.
  - So I made no mutation run, and nothing heavy ran.
- **Everything else** in the correction is a comment, a README line, or a comment in a test file.
- **SP-T1's name** (Amendment 7 item 3) was recorded, not renamed. That is as ruled.

## 2. The merge, 478d2222 (first parent 38e9209d, second parent 84de1443)
**Full diff.**
- Over the first parent, the merge changes four files: MANUAL-WALKTHROUGH.md, e2e/README.md, e2e/conditions-baseline.mjs and e2e/conditions.mjs (91 lines added, 47 deleted).
- Every product file and every vitest file at 478d2222 has the same blob as at 38e9209d. ConditionView.tsx, saveProject.ts, App.tsx and App.save.test.tsx also equal dab4e9d3's blobs (rp-03).
- App.tsx is unchanged since f64fac32.
- `git show --remerge-diff` (rp-04): the hand-made lines are the six places of Amendment 9 item 4 and Amendment 10 only. The narrow read's account holds.
  - conditions.mjs at 478d2222, made by hand: line 5; the step-1 header line 13 (a join); lines 137 and 140 (step 1's wait and notices check); line 191 (step 3's each-.save-notice check).
  - README line 929 and walkthrough row AF3a (line 2086), also by hand.
- **PR A's lines, taken by git and gated in PR A's own form, not here:**
  - conditions-baseline.mjs, the whole change;
  - in conditions.mjs at 478d2222: header lines 12, 15-18 and 20; line 23 (the import); line 40 (`OUT_DIR`); lines 79-85 (`noticeText`, replacing A's `savedNoticeText`); lines 130 and 135-136 (step 1's comment, `saved` and `withheld`); line 141; line 181 (S-3 at 2); lines 188-189 (the rows check); lines 244-252 and 255 (the `finally` and its render trace);
  - README lines 931 and 933;
  - walkthrough row AF2 (line 2084).
- The three-dot diff `f64fac32...478d2222` now holds conditions-baseline.mjs. That file is PR A's, so §8 item 1 does not fire on A's own diff.
- My read part's answer stands: nothing of A's falls outside §2.

**Item 1's four lines.** saveProject.ts at 478d2222 is the blob that my read part's check 3 ran on. The four built lines are unchanged.
- I7 still holds at 478d2222. The driver now reads `SAVED_NOTICE` by name through PR A's `noticeText`, and A's `isSavedLine` matches the time by its form.
- The run at P printed no VOID.

**Item 3's seven New texts** (rp-03, counts at 478d2222).
- Spans 1 to 5 (AD1 ×4, AE2 ×1): each New stands once, and no Old stands.
- Spans 6 and 7 (AF3a): **each New stands 0 times.** The merge replaced them, as ruled, with ADV-2026-11-30-01 item 2's two sentences. I compared them with that ruling file's lines 18 and 22, and each stands once.
- The AF3a row's sha256 with LF is a8ae2e5e6b1547f6fafecb847810eb62b201788533ed5060310e1cd49c0d790e, equal to Amendment 10 item 2's.
- This changes the answer my read part gave under §9 for AF3a: see finding D-2.

**Observed mutations.** My read part's six observations stand at 478d2222, and none needs to be made again.
- The only vitest-path differences from dab4e9d3 are the two OBSERVED comment lines.
- Every product source is the same blob.
- The test line numbers are unchanged, because each edit was one line for one line.
- su-02's vitest count, 1673, equals dab4e9d3's.

**E-A1's block.** Recomputed by awk between the two anchors, which stand at lines 143 and 174 at 478d2222: bafadedc8a3576d73ba23f4c8a84a3c8ec753927f971a7e128390a3a19f821eb at both 38e9209d and 478d2222. This equals Amendment 8 item 3's value.

**§7 at 478d2222.** See finding D-1.

## 3. The suites that start no app, at 478d2222 (not run again; ADV-2026-11-30-05 item 2)
- **Shell typecheck and vitest, after `npm ci` in both packages: met.**
  - su-01: tsc ran with no diagnostics. It has no rc file; the report gives rc 0.
  - su-02: verbatim `Test Files  132 passed (132)` and `Tests  1673 passed (1673)`.
  - `npm ci` was not re-run. `git diff --stat f64fac32 478d2222` over both packages' package.json and package-lock.json, and Cargo.lock, printed nothing. The npm ci logs of 2026-11-27 end `npm ci rc=0`. So the installed tree is the locked one.
- **verify-cites, verify-quotes, verify-plan: met.** su-08's three last lines are PASS lines.
- **The `node --test` scripts suite: met.** su-09 reads 623 passed and 0 failed, rc=0.
- **Outside §9's list (Amendment 3 item 3):**
  - kernel 521 passed, skp 63 passed, fmt both rc 0, clippy rc 0.
  - The engine suite ran 490 passed and 1 failed (su-03 rc=101). The failure is `an_in_flight_query_is_interrupted_not_merely_flagged`, panicking at engine\src\cancel.rs:396:14.
  - That red is the ruled finding, held by the PLAN node `engine-cancel-test-interrupt-reaches-prepare`, which is on main (proposed, engine lane).
  - No path under engine/, kernel/, protocol/ or src-tauri/ changes in f64fac32..478d2222.

## 4. The branch's CI (ADV-2026-11-28-10; rp-05)
- `gh run list --branch cut/a-second-save-is-announced` lists two push runs at 478d2222, and both completed success:
  - 46330125799, Product CI — shell. Its jobs "typecheck · build · vitest · cargo test" and "tauri build (NSIS, build-only, no signing)" both succeeded. Its vitest read 132 files and 1673 tests passed.
  - 46330125762, Ported notices: success.
- No governance workflow ran, because the branch has no pull request.
- Earlier runs:
  - 38e9209d and dab4e9d3: both workflows success;
  - 6ccd00d0: Product CI failure, the predicted unit reds; Ported notices success;
  - f64fac32: both success.

## 5. The two runs
**The run at T (ea-13): red, as Amendment 9 reads it, and for that reason.**
- Verbatim `==== 8/15 PASS ====` and `suite rc=1`.
- The suite ran T's code. Its check names are T's (conditions.mjs:135 @ 6ccd00d0, "...N-4: exactly one notice"), and the saved line carries no time.
- Five FAILs are C-E2's own checks at T lines 135, 136, 176, 183 and 185 (I mapped them by `grep record(` at 6ccd00d0). They fail on the second notice alone, which each one's detail shows.
- E-A1's not-connected check FAILED, with verbatim `the held element connected: true`. Its differs check FAILED, with the same text both times. These are H0's reading.
- E-A1's third check PASSED (`0 stand`).
- The first dispatch ended at the attach wait, with no check line (ea-04). ADV-2026-11-29-27 item 7 records it as not run.

**The run at P at 478d2222 (ep-05): green, as §5 and Amendment 9 item 4 predict.**
- Verbatim `==== 15/15 PASS ====`, with no FAIL line; ep-05-rc.txt reads `rc=0`.
- ep-01 gives HEAD 478d2222 with an empty porcelain. The check names are the merged text.
- E-A1's three checks PASS:
  - connected: false, role "alert";
  - first `"The project was saved. (03:57:49)"`, second `"The project was saved. (03:57:50)"`;
  - 0 stand.
- Every C-E2 check PASSES, including step 1's "exactly two" with the timed first line, S-3 at 1 and at 2, the rows check, and step 3's joined line 191 with Amendment 7 item 2's `isSavedLine`.

**The testers' notes change nothing either run shows.**
- Warm-up and warm start:
  - The first dispatch's warm start ended WARM FAIL, from its own script's false positive, and no checks ran.
  - The second dispatch at T and the run at P each made one start with no warm-up.
  - The frontend under test is identified by the check names and the line texts.
- Temp folders:
  - T's are kept: It9LYC, BDVwT1, save-1795992015131.
  - P's were removed after GREEN, under ADV-2026-11-30-05 item 1.
  - I opened none. Amendment 9 item 2's refuter (1) stays unread, and the T/P pair does not rest on it.
- Fixture: the 27-file lists are equal before and after, by my `diff` of ea-09 against ea-16 and of ep-08 against ep-09. The 100k file's sha256 is fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49 in both runs.
- P's one session warn line (ep-06, line 56) is step 2's own mtime touch, 1.15 s after the first save's folder stamp.

## 6. The posture (ADV-2026-11-29-06)
- **(a) docs/09, read whole at 478d2222: changes nothing.**
  - A's product lines are the two keys at ConditionView.tsx:60 and :63 @ 478d2222, and the time text at saveProject.ts:47, :49, :108, :115, :123 and :131 @ 478d2222.
  - They add no network access, no grant, no logging change, no credential handling and no data-borne instruction path.
  - S4 shows the kernel's message, as at the base, with a time added after it.
- **(b) ADR-019 and ADR-020, how the data plane admits a consumer: changes nothing.** `git diff --name-only f64fac32 478d2222` lists ten paths, all under frontends/shell/src, frontends/shell/e2e, or the walkthrough. None is under protocol/, kernel/, engine/ or src-tauri/, and no admission, token or origin line is added.
- **(c) What the page may call: changes nothing.**
  - Nothing under src-tauri/ or capabilities/ changes.
  - The diff adds no `invoke` or command. The only `invoke` hits are `invokeMock` in saveProject.test.ts's SP-T2.
  - The e2e hook `e2eSaveProjectToFolder` stood at the base.
- **My read part's statement.** My read part of 2026-11-27 was written before ADV-2026-11-29-06 and carries no posture statement, so there is none to stand or fall. The reads in it that bear on the posture still hold at 478d2222: §8 items 2 and 4 (nothing under protocol/, kernel/, engine/ or src-tauri/, and App.tsx unchanged).

## 7. Verdict: PASS WITH NOTES

**Correctness:** none.

**Evidence:** none.

**Documentation** (each must be fixed before the merge; neither correction changes code; neither is the human's wording):

- **D-1. §7's overrun at 478d2222 is not recorded as class 8** (Round 25 item 2, a full-form §7 overrun). It is reported here under the proportional-gates paragraph.
  - Once a head is merged in, §7's counting rule is the first-parent sum. Amendment 9 item 4's §7 bullet confirms it.
  - Command: `git log --first-parent --no-merges --numstat f64fac32f3c75da5b4ea57e5b38eee89b92ec22a..478d2222b947a9d73a23de238bc3d785ec96ce89 --` over the seven paths (rp-02).
  - Result: 245 added and 38 deleted, **283 over 7 files, against the ceiling of 280.** Per commit:

    | Commit | Added / deleted |
    |---|---|
    | 6ccd00d0 | 129 / 0 |
    | 4184d085 | 96 / 34 |
    | dab4e9d3 | 16 / 0 |
    | 38e9209d | 4 / 4 |

  - The 16 lines above Amendment 8's three-dot 267 are A's own lines changed twice, the T-to-P rewrites and the correction. No merged-in PR A line is in the sum.
  - The merge's hand lines are outside the sum; Amendment 9 item 4 names them by remerge-diff.
  - Amendment 5 item 4's and Amendment 8 item 2's "no class 8" were true at their commits, where the three-dot command applied.
  - **Correction:** the closing amendment records class 8 with this command and the figure 283 of 280, and §7 is not edited. I propose no Old/New pair, because no existing sentence is untrue. Whether the overrun goes to the advisor is the custodian's call.
- **D-2. §9's byte check of item 3's seven New texts no longer holds for AF3a's two spans at 478d2222** (New 6 and New 7 each stand 0 times; rp-03).
  - ADV-2026-11-30-01 items 1 and 2 rule the joined row. Its two sentences stand once each, and the row hash equals Amendment 10 item 2's.
  - ADV-2026-11-26-25 item 12's merge check compares the seven New texts with the diff byte for byte. Read as it stands, that check would fail at AF3a.
  - **Correction:** the closing amendment states that at 478d2222 the byte check for AF3a is answered by ADV-2026-11-30-01 item 2's two sentences and Amendment 10 item 2's row hash, and that spans 1 to 5 stand once each. This is a clause in a ruled text, so I propose no words.

**What I did, and departures**
- Nothing heavy ran: no build, test or mutation, and no hold was taken. So I read no df.
- Nothing was started, stopped, committed, stashed or pushed. I made no git write, and I did not touch C:/dev/spatial-ide.
- I wrote two small node scripts beside my logs in D:/wt/a2save-logs/rp-1130: corr-check.mjs and spans-check.mjs. They are not logs.
- The brief places my read part's logs and mutation scripts (mut-*, mutations) in D:/wt/a2save-logs. My read part's own report says its logs were in its scratchpad and that it wrote nothing in D:/wt/a2save-logs. The mut-M-A* logs there are dated 2026-11-27 07:46-07:47, which fits the build worker's own observations recorded in Amendment 5 item 3, not my read part. No mutation run was owed, so this changed nothing.

Files: D:/wt/a2save-logs/rp-1130/rp-01-corr-check.log, rp-02-section7-first-parent.log, rp-03-spans-check.log, rp-04-remerge-diff.log, rp-05-gh-run-list.log; the form at D:/wt/read-1130d/governance/forms/frontends/A-SECOND-SAVE-IS-ANNOUNCED-PREREGISTRATION.md.
