# b2-piece-1c-step-3-recovery-offer: the worker-high's report of the second pass's continuation: SKP-V0's two sentences, the push, and the shell's part, pushed at ffef215f (Amendments 61 and 62)

*Filed by the custodian from the worker-high's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The worker-high (claude-sonnet-5-5) is the one whose first report is filed at `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-second-pass-way-1-at-ea908c70-worker-high-report.md`; it was continued by a message logged at 2026-12-01T14:30:27Z, and this report was received before 2026-12-01T14:41:22Z (date -u, the hold note). By the facts script, its records over both runs run from 2026-12-01T13:36:43Z to 2026-12-01T14:40:38Z, 185 on claude-sonnet-5-5; its calls over both runs: Bash 118, Edit 30, Grep 16, Read 42, SubagentHandback 3, Write 16; 59 of its calls name the main checkout only as the shell's starting folder. 9989 bytes, sha256 e222379b1ee8b1c9bc010b9605be5a7a455821515ce3fa0710fd0332d5d13f76. Its words are the worker-high's.*

*The custodian's check, by git in the worker's checkout after a fetch: its head and origin's branch are both ffef215faf2a6291701f5d2d16055fc099cb9d9c; its parents back to ea908c70 are 170bb0f9d60d1b860112281245bf477ef85c10e0 and cc33d79346a5673f02d1745ccd108ab0e67e6ce4; the porcelain is empty; the numstat from ea908c70 gives RecoveryOffer.test.tsx 14 and 1, RecoveryOffer.tsx 6 and 3, SKP-V0.md 2 and 2.*

---

PUSHED: ffef215faf2a6291701f5d2d16055fc099cb9d9c

The branch cut/b2-piece-1c-step-3-recovery-offer is pushed twice: A and B at cc33d793, then C at ffef215f. No stop condition was hit. `git status --porcelain` prints nothing.

**Read at origin/main `eeb24147df962daf49e00ce0a00e8b8fd3c6961e`.** After `git fetch -q origin` all three files were present: ADV-2026-12-01-18, ADV-2026-12-01-17, and the recovery form with Amendments 61 and 62.

**Commits**
| Step | Full hash | Subject |
|---|---|---|
| A | cc33d79346a5673f02d1745ccd108ab0e67e6ce4 | `docs: SKP-V0: a project's record this run holds is no candidate at a start and no twin at Recover (ADV-2026-12-01-18 item 4)` |
| C red | 170bb0f9d60d1b860112281245bf477ef85c10e0 | `test: the recovery offer: S-12b, an offer unmounted before its list is refused writes one line, red at cc33d793 (ADV-2026-12-01-17 item 6; Amendment 61)` |
| C code | ffef215faf2a6291701f5d2d16055fc099cb9d9c | `fix: the recovery offer: a refused list is logged once whether or not its offer is still mounted (ADV-2026-12-01-17 item 6; Amendment 61)` |

All three were committed with `-s` and the Co-Authored-By line. I typed no Signed-off-by line and no email.

**Step A counts**
- Script p-21-skp-two.mjs (2151 bytes, sha256 524118adead0f41116929c79677450fe742a856d48a7ae0222ab966b3e47f9c7). It reads both fences from the filed ruling by `git show origin/main:…`. Log: p-22-skp-two.log.
- Fence 1, the added sentence: the anchor "it is offered at the project's open." counted 1 before. The added sentence (134 bytes, sha256 4b3827b2d22f43955ea635ddc56c4dde12cabbf0c9ebda0dc82576476dfc7445) counted 0 before. After, anchor plus one space plus sentence counted 1.
- Fence 2: the Old ``a twin a live run holds, `…_locked`)`` counted 1 before and 0 after. The New counted 0 before and 1 after.
- The two edits changed lines that this branch already added, so the protocol sum did not move. The protocol group is 325 against its figure of 335. This is `git diff --numstat 97e2156d...HEAD` over SKP-V0.md, commands.rs, error.rs and mod.rs, insertions plus deletions.
- `node scripts/plan/verify-cites.mjs` exited 0 (p-24). It exited 0 again before the second push (p-38).

**Counts before each commit and push, against the figures**

| Group | Figure | At cc33d793 (before push B) | Before the red commit | Before the code commit and at HEAD |
|---|---|---|---|---|
| Kernel product | 1,620 | 1,605 | not recounted | not recounted (no kernel file touched) |
| Kernel tests | 1,510 | 1,454 | not recounted | not recounted (no kernel file touched) |
| Protocol | 335 | 325 | not recounted | 325 |
| Shell product | 528 | not counted | 396 | 399 |
| Shell tests, §2.11 list | no separate figure given | not counted | 503 | 503 |
| Shell tests, larger count | 550 | not counted | 521 | 521 |

- The shell counts at ea908c70 reproduce your 396, 490 and 508.
- The shell tests grew by 13 lines (503 against 490, 521 against 508), against a ceiling of 42 more. The two shell groups together grew by 16 (399 against 396, plus 13), against a ceiling of 60 more.
- I measured the red and code commits by `git diff --numstat 97e2156d` on the working tree before each commit. The base is an ancestor of HEAD, so this equals the three-dot form. The script is p-25-count.sh.

**S-12b red at cc33d793**
- Log: p-27-s12b-red.log. Command: `npx vitest run src/project/RecoveryOffer.test.tsx` in a hold. Exit 1. Result: `Tests  1 failed | 9 passed (10)`.
- Failing assertion: `AssertionError: one refused list writes one line, though its offer is gone: expected [] to deeply equal [ { …(2) } ]`. The expected value was the one `recover-list-refused` line with `skp.session_history_unwritable: m`; none was written. That is a failure by assertion, and I ran it once.
- S-12a, which is S-12 unchanged, passed in that run.

**Green runs**
- `npx vitest run src/project/RecoveryOffer.test.tsx`: exit 0, `Test Files  1 passed (1)`, `Tests  10 passed (10)`, so S-12a and S-12b both pass. Log: p-29-s12-green.log.
- `npm run verify` from frontends/shell: exit 0. It ran 134 test files and 1,713 tests, all passed, plus the build and the other checks. Log: p-30-verify.log.

**Mutations**
- Script: p-31-smut.mjs (2190 bytes, sha256 c2cb7d9ecdce3d8c55e42b424025f8b35834b9933abbcd35efd90ef1341baca5), with apply and restore modes. I printed both before the first run. It checks the file's sha256 against the committed blob, requires an Old count of 1, refuses to overwrite a saved copy, and checks the restore by sha256.
- The committed RecoveryOffer.tsx sha256 is a38ffe75740eb145806de3f0f2d9e96fb13f676f93f166e109324912793422ad.
- **M-S12a**: removes `|| logged.current === projectDataset` from the refused branch's early return.
  - Mutant sha256: 320039223cebb1542550c0d4a2722a39bc402be860ff29b629081502baee77da.
  - Log: p-33-ms12a.log. Exit 1. `Tests  1 failed | 9 passed (10)`.
  - S-12a failed with `AssertionError: one refused list writes one line: expected [ { …(2) }, { …(2) } ] to deeply equal [ { …(2) } ]`.
  - Restore (p-34): saved, restored and committed sha256 are all equal, RESTORE-OK. Porcelain was empty.
- **M-S12b**: adds `!current ||` before the `instanceof` test, which is the d59ac680 behaviour.
  - Mutant sha256: 540b69cbc3fa2bcfa7639c57d1374bc1015401e0f7a8229fb60856034cb90710.
  - Log: p-36-ms12b.log. Exit 1. `Tests  1 failed | 9 passed (10)`.
  - S-12b failed with `AssertionError: one refused list writes one line, though its offer is gone: expected [] to deeply equal [ { …(2) } ]`.
  - Restore (p-37): the same sha256 check, RESTORE-OK. Porcelain was empty.
- Neither mutation turned the other test red. I used two mutations, because one cannot turn both red. Each ran once.

**Diff of RecoveryOffer.tsx** (`git diff 170bb0f9 ffef215f`, no licence header in it; the file's first lines are the header and are outside the hunks)
```
@@ -18,7 +18,7 @@
-import { useEffect, useState } from "react";
+import { useEffect, useRef, useState } from "react";
@@ -140,16 +140,19 @@ export default function RecoveryOffer(...)
   const [live, setLive] = useState(false);
+  // The dataset whose refused list this offer has logged: strict mode runs the effect below twice for one offer, and the two calls write one line between them.
+  const logged = useRef<string | null | undefined>(undefined);
 
   useEffect(() => {
     let current = true;
-    // A refused or failed list shows no offer: the records stay where they are. A typed refusal writes one `recover-list-refused` line, and any other failure writes none.
+    // A refused or failed list shows no offer: the records stay where they are. A typed refusal writes one `recover-list-refused` line, whether or not the offer is still mounted when it arrives, and any other failure writes none.
     Promise.resolve()
...
         (e: unknown) => {
-          if (!current || !(e instanceof SkpCallError)) return;
+          if (!(e instanceof SkpCallError) || logged.current === projectDataset) return;
+          logged.current = projectDataset;
           const refusal = shownRefusal(formatRefusal(e.skpError));
```
- The design: whether a refusal is logged no longer depends on `current`. A ref remembers the dataset whose refused list this offer instance has logged, so strict mode's two calls (same instance, same dataset) write one line between them. An offer unmounted before the refusal writes its one line.
- I read the refused branch at d59ac680 and 2b18cdad by git before choosing. At 2b18cdad it wrote the line whether or not the offer was current. At d59ac680 it returned first when the offer was not current.
- The fulfilled branch keeps `current &&`.

**Test diff, summarised** (RecoveryOffer.test.tsx)
- The red commit (170bb0f9) adds 13 lines: the S-12b test `an_offer_unmounted_before_its_list_is_refused_logs_one_line`, with its RECORDED MUTATION comment for M-S12b.
- S-12b makes the list a pending promise and mounts the offer through the existing `mount()`. It asserts the list was asked once, unmounts with `root.render(null)`, asserts nothing is logged while pending, then rejects with the typed refusal. After `settle()` it asserts exactly one `recover-list-refused` line.
- The code commit changes two comment lines. S-12's recorded-mutation comment is restated as S-12a and M-S12a, and the M-S12b comment is reworded. The test bodies are unchanged, and S-12a is S-12 as it stood.

**Disk (`df -m`, available MB, C: / D:)**

| When | C: | D: |
|---|---|---|
| Before the push A commit | 40993 | 68136 |
| Before the S-12b red hold (after its commit) | 41433 | 68136 |
| After the red hold | 41433 | 68132 |
| After the S-12 green hold | 41433 | 68131 |
| After `npm run verify` | 41435 | 68102 |
| Before and after the M-S12a hold | 41436 | 68101 |
| After the M-S12b hold | 41435 | 68101 |

C: never fell under 40960 and D: never fell under 30720.

**ls-remote**
- After push B: `cc33d79346a5673f02d1745ccd108ab0e67e6ce4	refs/heads/cut/b2-piece-1c-step-3-recovery-offer`
- After the second push: `ffef215faf2a6291701f5d2d16055fc099cb9d9c	refs/heads/cut/b2-piece-1c-step-3-recovery-offer`

**Departures from your message**
1. `node_modules` already existed under frontends/shell and renderer/bundle-viewer, so I ran no `npm ci`.
2. The shell commits were made before their vitest runs, in the order your message gave. The red commit was made before its run, and the code commit before the green runs.
3. The S-12 test's recorded-mutation comment was reworded in the code commit. This is a comment only, with no change to the S-12a test body.
4. I did not recount the kernel groups after the shell commits, because no kernel file was touched after the check before push B.
5. I ran no foreground sleep or ping and started no watcher.

**Files:** D:/wt/recov/protocol/skp/SKP-V0.md, D:/wt/recov/frontends/shell/src/project/RecoveryOffer.tsx, D:/wt/recov/frontends/shell/src/project/RecoveryOffer.test.tsx. Logs and scripts are in D:/wt-data/recov/pass2-1201 (p-21 to p-38).
