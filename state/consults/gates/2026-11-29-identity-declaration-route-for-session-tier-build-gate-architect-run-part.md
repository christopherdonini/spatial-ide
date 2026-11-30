Reviewed: the branch cut/identity-declaration-route-for-session-tier at 7fa66a68a811cc20e09bf3251d0cb34d422fc81e, in D:/wt/idr, with the form and the rulings at main 8fe5a0f2770d72fd261f13f4447204a857b86523 in the read checkout D:/wt/read-1129j, read only. This is the custodian's filing note, 2026-11-29: the architect's build gate, THE RUN PART (the form's Amendment 12 item 8 and Amendment 13 item 5), node:identity-declaration-route-for-session-tier@build-gate-architect-run-part; dispatched at 2026-11-29T18:59:47Z and received at 2026-11-29T19:09:12Z; its run from the facts script only (ADV-2026-11-26-02): 2026-11-29T18:59:38Z to 2026-11-29T19:08:15Z, 100 records on claude-opus-5-5; Grep 50, Read 62, Glob 8, SubagentHandback 1; no call in the main checkout. Its verdict, PASS WITH NOTES, takes a gate-log row (Amendment 15). Below the rule, the architect's report as handed back (saved by Write with the harness's indent removed; 13252 bytes, sha256 6079b7111b96d625ed74e88d453690430636eb93fa1b27604cb967d0ef7a0aa4), byte for byte.

---

RUN PART: identity route at 7fa66a68: PASS WITH NOTES; findings 5
cut/identity-declaration-route-for-session-tier @ 7fa66a68a811cc20e09bf3251d0cb34d422fc81e (code read in D:/wt/idr; records read at main 8fe5a0f2770d72fd261f13f4447204a857b86523 in D:/wt/read-1129j)

Everything below is paraphrase unless marked verbatim. Line cites point into the head 7fa66a68 unless they name another file.

Limits of this read. I had no shell. The worktree's gitdir lies under the main checkout, so I could not confirm HEAD by git. I rest on two things for it: the tester's e1-01-before.txt:2, which gives HEAD 7fa66a68 with an empty porcelain, and its step 7. The correction's file set rests on the worker's numstat, which the custodian checked by git (correction worker report, filing note and :69-78). I read every changed place at the head. The reviewer's run part may be using D:/wt/idr at the same time. Nothing I read showed a mutation.

## 1. The correction (Amendment 12 items 2 to 5; ADV-2026-11-27-15)

- **Item 2 (ADV item 1): done.**
  - The `DECLARE_IDENTITY_FIRST_LINE` constant (`AdmissionPanel.tsx:372`) equals item 1's text byte for byte, and so does row AG2's quote (`MANUAL-WALKTHROUGH.md:2114`).
  - The comment at :368-370 drops the whole-file entry and names the ruling. It also keeps one stale clause: see D-1.
  - Clause check: D2's three remaining clauses stand as my read part found them. `runAdmitPath` runs with the same path (:197-199, :295). The workspace's `admit` does the clearing. A refusal returns before `onAdmitted` (:303-345).
- **Item 3 (ADV item 2): done.** Row I8's note (:602) equals item 2's New. Each clause is true against the code:
  - CRS admission comes before identity (`engine/src/dataset.rs:418` before :565).
  - An integer column reaches the one scan (:2028, then :2045-2069), and a repeat or a negative value is refused after it (:2076-2098).
  - A missing name (:1998-2003) and a non-integer type (:2028) are refused before any scan.
- **Item 4 (ADV items 3 and 4): done.**
  - `KNOWN-LIMITATIONS.md:71` equals item 3's New.
  - In `IdentityDeclarationForm.tsx`, D-b's three spans are at :49, :59 and :62, and D-d (:58) equals item 4's New.
  - D-d's comma clause is true: `identity.rs:313` is the filter, its doc is at :291-299, and ADR-016 Amendment 2's Consequences say the same (ADR-016:264).
  - The comment now lists three cases, and that count is right.
- **Item 5 (the gates' own words): done.**
  - The reviewer's D-a (AG1 :2113), D-b (AG4 :2116; see D-3), D-c (`types.ts:147` and `SKP-V0.md:101`; see D-2), D-e (`AdmissionPanel.tsx:290`; true against the guard at :291), D-h (`SKP-V0.md:1183`, `mod.rs:141`) and D-j (`identity.rs:323`) are applied.
  - D-j's cite is right: ADR-016 §4 is at ADR-016:70, and the Note 2026-11-26's Decision 1 is at :284.
  - D-f's lines (`identity.rs:408`, :434) match the reviewer's observations at 09dfe6b1 (reviewer read part, check 3).
  - My own D-a is applied at :181.
- **Nothing else changed.** The numstat is 8 files, 20 lines added and 19 deleted, and every hunk maps to one of the items above.
  - The only product behaviour that changed is D2's shown text.
  - The Rust and protocol changes are comment-only (identity.rs :323, :408, :434; mod.rs :141), so the Rust observations made at 09dfe6b1 still hold.
  - By my search, no test holds D2's text.
- **My read part's findings are all closed.** D-a and D-b are closed as given. D-c is closed in the advisor's words (ADV item 3). The partitioned fixture's message was closed by the reviewer (read part, check 1). E-1 and M-E1 are closed by the series. The AG1 layout sight stays the operator's.
- **ADV item 6, verify-mutation, test by test:**
  - `candidateColumns.test.ts:17` is this piece's to record. It is a rename with its assertion unchanged, declared in Amendment 5 item 8, and its title at the head matches that item. No mutation is owed for it. The closing amendment says so (see D-4).
  - `App.lateResult.test.tsx:877` and `conditions.test.ts:285` are PR A's, not this piece's. The merge brought them, and Amendment 10 item 2 shows by patch-id that the merge carried PR A's change only. PR A's own record carries them.

## 2. The series

- **E-1 at the head meets §4 and §3's row E-1.** In `e1-12-admission-head.log:14`, DECLARE-SESSION' passes. The control opened, the list was exactly `parcel_key` with none checked, and after the declaration the Identity row reads mapped and verified-at-open-full-file, with no Session identity row. The other 12 steps pass, so §5's declared-unchanged MAP', BOTHNEEDED', DUPKEY' and CANCELOPEN' hold.
- **M-E1 meets its prediction.**
  - The diff (`e1-17-me1.diff`) drops `identity` from the offer's `onSubmit`, which is §4's M-E1.
  - It fails at the Identity-row poll after the 120 s bound (`e1-18-admission-me1.log:14`), with the session identity still showing. Every other step passes.
  - It was run at 7fa66a68 and reverted, with the same sha256 before and after (report, REVERT).
- **The warm-up and the warm start change nothing that the run proves.**
  - The warm-up ended at the attach wait with no step line.
  - The warm start ran no suite and left no process or listener (`e1-08-warm.log`).
  - The head's run launched the app itself (`e1-12:38`), and HEAD and porcelain were the same before and after.
  - Because the Rust changes are comment-only, the rebuilt binary does at 7fa66a68 what it did at 09dfe6b1.
  - The M-E1 failure shows that the vite-served frontend tracks the worktree, so the head's PASS was served from the unmutated file.
- **What the run proves:** the Windows dev build (`tauri dev`, the debug target). The first open goes through the instrumented `openPath` hook (`admission-remediation.mjs:421`); the declaration goes through the real DOM (:490-531). This is the suite's standing shape and is inside §1's platform limit.
- **Gap:** E-1 at P0 was never observed (see D-5).

## 3. The constitution

- **CRS is a type; no silent conversion (docs/01; ADR-010): holds.** `declarationOptions` carries the offer's options, CRS assertion included, unchanged (`AdmissionPanel.tsx:197-199`). The engine admits the CRS before identity (dataset.rs:418, :565). Nothing in the diff reprojects. BOTHNEEDED' passes at the head.
- **Identity semantics (ADR-016 §3 and §4, Amendment 2, Note 2026-11-26): holds.**
  - There is one list function (`identity.rs:300-315`) and one predicate (:325-331, with its callers at :304 and :349).
  - The list is unranked, with nothing preselected (E-1 asserts this at `admission-remediation.mjs:511`).
  - A declaration is verified over the whole file (dataset.rs:2045-2098). The shell cannot send a skip (`types.ts:39-41`).
- **The wire (SKP; docs/10): holds.** The literal is skp/0.15 (`mod.rs:144`). The member is an `Option` on a `deny_unknown_fields` struct (`commands.rs:231`), and the kernel sets it at `kernel/src/skp.rs:2055-2058`. The correction touched only doc text in `protocol/`.
- **No JSON on data hot paths (ADR-004): holds.** The member is on `describe`, which is a control-plane reply. The data plane is untouched (`SKP-V0.md:1188`; reviewer read part, check 1 file list).
- **docs/01, never block the canvas: unchanged since my read part.** CANCELOPEN' passes.

## 4. The posture (ADV-2026-11-29-06)

- **(a) docs/09, read whole: changes nothing.**
  - The piece adds no network access, grant, credential, log, telemetry or socket (docs/09:5, :7-21, :27, :30-43, :55-59).
  - Under docs/09:25, column names are data-borne metadata. `describe.schema` already carries them, and the member is a subset of them (`commands.rs:231`; `skp.rs:2055-2058`), so no new class of data reaches any client.
  - The SQL built for the identity scan (dataset.rs:2045-2050) is not in the diff.
- **(b) ADR-019 and ADR-020: changes nothing.** No ticket, token, origin or `protocol/data-plane/` file changes. This rests on the reviewer's check 1 file list at 09dfe6b1, Amendment 10 item 2 and the correction's numstat. The member is on a control-plane reply.
- **(c) what the page is allowed to call: changes nothing.** No file under `frontends/shell/src-tauri/` (the commands, or `capabilities/`) appears in §7's Scope, the class 9 additions, PR A's merge or the correction. The new route calls the existing `admitDataset` path (`AdmissionPanel.tsx:295`). The instrumented hooks (:160, :408-527) already existed.

## 5. Verdict: PASS WITH NOTES

There is no Architecture, Correctness or Evidence finding. All five findings are Documentation, must-fix before the merge, with no code change and no re-gate. D-1 to D-3 are not the human's wording, so the worker applies them and the PR body lists them. Each Old was byte-copied from a Read (verbatim) and occurs once in its file.

**D-1.** `frontends/shell/src/admission/AdmissionPanel.tsx:369` is worker's words, and its clause "each is shown as the words commit set it" is no longer true of D2.
- Old (verbatim): `each is shown as the words commit set it. D2's present words`
- New: `D1 is shown as the words commit set it. D2's present words`
- Clause check: D1 (:371) is untouched by 7fa66a68, and D2 (:372) equals ADV-2026-11-27-15 item 1.

**D-2.** `frontends/shell/src/skp/types.ts:147` is the reviewer's D-c words, and in this file "§8" names no document.
- Old (verbatim): `(§8's skp/0.15 entry), in schema order, unranked, with nothing preselected`
- New: `(\`SKP-V0.md\` §8's skp/0.15 entry), in schema order, unranked, with nothing preselected`
- Clause check: `SKP-V0.md:1186` names both exclusions.

**D-3.** Row AG4 (`MANUAL-WALKTHROUGH.md:2116`) is the reviewer's D-b words. It has a capital after "then", and it names the control without its label as AG3 gives it.
- Old (verbatim): `with Open GeoParquet; then Open the disclosure again`
- New: `with **Open GeoParquet…**; then open the disclosure again`
- Clause check: the control's label is "Open GeoParquet…" (`AdmissionPanel.tsx:555`).

**D-4 (record).** Amendment 13 item 3's verify-mutation claim names neither the tool's commit nor the base it used.
- The worker ran it with base 0bcf5434, not the recorded base e9bd2483. That gives 38 of 111, where the reviewer's run at e9bd2483 gave 5 of 13. Round 15 (c) and §6 apply.
- The closing amendment, by an appended row, runs or cites the tool at `--base e9bd2483` with the tool's commit named, then explains each test under §1 above: W-1 and W-2 ok; candidateColumns.test.ts:17 as Amendment 5 item 8's rename; the two PR A tests as PR A's.
- It also names the reviewer's read part at 09dfe6b1 as the observation of M-W1 and M-W2, because D-f's source lines carry no commit (§9 item 9).
- It does not call any verify-mutation run an observation.

**D-5 (record).** E-1's P0 failure, which §4 requires recorded by name with its commit, was never observed: the build worker report says E-1 was written and not run.
- This does not block. M-E1 at 7fa66a68 shows that the step's decisive assertion is live. A missing control fails by name at `admission-remediation.mjs:496`, which is the failure P0 would have shown and the reason I4 accepts.
- The closing amendment records the departure as not observed, with those two in its place. It does not state that P0 behaved as §4 says for every test.

**Handed on (not findings):**
- **The liveness line, to the advisor, unreworded** (ADV-2026-11-27-15 item 1, last bullet).
  - The line is the existing string at `AdmissionPanel.tsx:227`, with its comment at :217-219.
  - The case: a declaration of a name that is not in the file, or of a column that is not an integer. If the open's work before the identity step lasts past `OPEN_LIVENESS_DELAY_MS` (200 ms, :136), the line says the column is being checked across the whole file, but the engine refuses before any scan (dataset.rs:531-565, then :1998-2003 and :2028).
  - It needs timing inside one request round trip, so under the wording-blocks rule it blocks nothing. Name it in the line's source comment if the advisor so rules.
- **The suites I did not read:** cargo (kernel, spatial-skp, conformance), clippy, the shell's `npm run verify`, CI's `node --test` and the branch CI at 7fa66a68. They belong to the reviewer's run part (Amendment 12 item 8). This verdict does not certify them, and the merge needs them green under §10.
- **The class 8 record:** the correction's 39 changed lines go into the closing amendment's file-by-file record (Amendment 9 item 6).
- **Text-id's narrow read** (ADV item 7) and **the AG1 layout sight** are someone else's: text-id's gate and the operator.

**ADR skeleton:** none. No decision is missing.

Files:
- D:/wt/idr/frontends/shell/src/admission/AdmissionPanel.tsx
- D:/wt/idr/frontends/shell/src/admission/IdentityDeclarationForm.tsx
- D:/wt/idr/frontends/shell/src/skp/types.ts
- D:/wt/idr/frontends/shell/MANUAL-WALKTHROUGH.md
- D:/wt/idr/engine/src/identity.rs
- D:/wt/idr/engine/src/dataset.rs
- D:/wt/idr/protocol/skp/SKP-V0.md
- D:/wt/idr/protocol/skp/src/v0/mod.rs
- D:/wt/idr/KNOWN-LIMITATIONS.md
- D:/wt/idr/frontends/shell/e2e/admission-remediation.mjs
- D:/wt/idr-logs/e1-1129/e1-12-admission-head.log
- D:/wt/idr-logs/e1-1129/e1-18-admission-me1.log
- D:/wt/read-1129j/governance/forms/frontends/IDENTITY-DECLARATION-ROUTE-FOR-SESSION-TIER-PREREGISTRATION.md
