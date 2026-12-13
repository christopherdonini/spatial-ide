# The identity route: the reviewer's addendum to the build gate at 2c8463b1: PASS WITH NOTES, one Documentation finding on test data

*Filed by the custodian. The addendum of the reviewer (Opus) to the build gate of the piece, ordered by `state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-23-identity-route-both-build-gates-give-a-verdict-at-the-head-before-the-merge-request.md`, item 2; by the facts script its first call was at 2026-12-10T12:25:46.350Z and its last at 2026-12-10T12:44:24.996Z, on claude-opus-5-5 alone, its calls Bash 107, SubagentHandback 1; the 53 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T12:45:29Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (16195 bytes, sha256 1347f3c86327c448d09f074aa7d7ff34f892d7c13f740f4c4ba9f47cbc5fd38b). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*The custodian's check: the reviewer's own logs hold the two passing runs of row S-5 and the three failing lines, one for each mutation. At 2c8463b1 the old literal stands three times in the test file the finding names. Whether it is fixed before the merge went to the advisor: the rule of 2026-10-05 (AUTONOMY section 22) asks for the fix in the same pull request, and the reviewer judges that it can wait.*

---

VERDICT: PASS WITH NOTES: the build gate's addendum, the reviewer, at 2c8463b125036cf73cdcfac3a11926c904f81a57; mutations as predicted: 3 of 3; posture: (a) changes nothing, (b) changes nothing, (c) changes nothing; findings: 1, of which before the merge: 0
cut/identity-declaration-route-for-session-tier @ 2c8463b125036cf73cdcfac3a11926c904f81a57

Correctness: closed. Evidence: closed. Architecture: no finding. Documentation: one note, on test data. H below is the commit above; main is 7214196d941ade8e09ee20a83d48757ef88f271c. Everything here is paraphrase unless marked verbatim.

## 1. The condition in the refused arm of `runAdmitPath`: HOLDS

Place: `frontends/shell/src/admission/AdmissionPanel.tsx`, `runAdmitPath`, `fromOffer` and `priorFamily`.

| Clause | Symbol | Answer |
|---|---|---|
| Amendment 22 items 2 to 4: the condition is an open in flight that holds an admission to return to, with a declaration in the request | `fromOffer`: `prev.kind === "opening"`, `prev.resume !== undefined`, `options.identity` neither undefined nor null | HOLDS, nothing more and nothing less |
| A code with its own family still wins; `engine.crs_assertion_conflict` still gives no form | `nextFormFamily`, untouched | HOLDS |
| A project reopen still gives no form | the `options.reopen` test on `formFamily`, untouched | HOLDS |
| Section 1: after a refused declaration the file stays open and the form is there | a refusal never calls `onAdmitted`, so App's `admitted` stays; `selectClosable` acts only after an admission | HOLDS |
| Section 2 item 4 (e): refused, identity family, merged options kept | `formFamily` and `options` in the refused state | HOLDS |

- **Exception to the literal words of section 1 and item 4 (e):** `engine.crs_assertion_conflict` gives no form, and a code of the CRS family gives the CRS form. ADV-2026-12-10-16 item 2 rules this.
- **Can it be true when it is not a declaration from the offer?** In ordinary use, no. `resume` is set only when the state was admitted, the path is the same and the offer is not null. Two ways remain:
  - the dev-only `openPath` hook, called with an identity on the same path;
  - two runs that overlap, because the refused arm has no `cancelKey` check. It had none before the piece.
  - Both are harmless: the form shown is for the refused run's own path and options.
- **Can a declaration from the offer miss it?** Only when a second open overtakes it.
  - By reading, `binding_pick_file` and `binding_pick_project_folder` set no parent window. A picker opened earlier could therefore return a file while the declaration runs.
  - `opening` is then replaced without `resume`, so the late refusal shows no form. The later run's result then replaces that state.
  - This needs timing inside one request, and the overlap is older than the piece. It does not block. I did not reproduce it.
- **Is the form that stays usable?** Yes.
  - Its submit merges `state.options` with the new identity, so the CRS assertion is kept.
  - The path is the same, so the state stays `refused` with `inFlight`. A second refusal of no family keeps the form.
  - After `engine.query` there is no candidate list, and the free-text field stays, as Amendment 22 item 3 says.

## 2. Row S-5: HOLDS

Place: `AdmissionPanel.test.ts`, "a declaration from the offer that is refused with a code of no family keeps the identity form".

- **(i)** A declaration from an admitted file with the offer: refused, identity family, options with both the CRS assertion and the declaration.
- **(ii)** The same file opened again with no declaration: `opening` with an admitted `resume` while in flight, then refused with a null family.
- **(iii)** The same declaration from idle: refused, null family.
- All three use `engine.query`. There is no sleep, retry, longer timeout or skip.
- **The mutations bear on the clauses:** M-S5a on the whole condition, M-S5b on the declaration clause, M-S5c on the `resume` clause. The `opening` clause has no mutation of its own; the type needs it, since `resume` exists only there.
- **S-4 is unchanged:** the test file has no removed line from 50a6b0f5 to H.

## 3. The words: every ruled clause HOLDS

**ADV-2026-12-10-16 items 4 and 5, four pairs**
- **`KNOWN-LIMITATIONS.md` item 3.**
  - The offer stands until the next open: HOLDS. A dismissed picker starts no open, and a cancelled open of the same file returns the offer; ADV-2026-12-10-19 item 3 covers this.
  - After another file or project is refused, cancelled, or ends at a question or not found, the file stays and the offer is gone: HOLDS. App's `admitted` does not change, and the panel is no longer `admitted`.
  - Opening the file again brings the offer back: HOLDS while the file still opens on the session tier. A CRS assertion must be made again first.
- **Its source comment:** HOLDS. Exactly two sentences are the ruling's.
- **The doc of `resume`:** HOLDS. It matches the guard on the same path and the offer.
- **The comment in the cancelled arm:** HOLDS. It matches the `cancelKey`-guarded return of `prev.resume`, and the file was never closed.

**ADV-2026-12-10-19 items 1 and 2, two pairs**
- **The comment on the condition:** HOLDS. The first line of `nextFormFamily` returns null for `engine.crs_assertion_conflict`. The comment names `engine.query` as the case S-5 tests. `engine.source` and the partitioned code behave the same way, and the text beside it does not deny that.
- **The comment in `formatRefusal.ts`:** HOLDS.
  - `partitioned_source_detail` is the first check in `open_inner`.
  - `formFamilyForCode` gives null for that code, so the earlier family stays.
  - `RefusalBlock` with `atOpen` still shows this guidance.

**50a6b0f5's words at H:** they still hold. I read walkthrough row AG4, the liveness comment, the D1/D2 comment, and `types.ts`'s cite of `SKP-V0.md` §8's skp/0.15 entry. In the liveness comment I read "scans nothing" as the whole-file uniqueness scan.

## 4. The merge: HOLDS

- **Merge-tree equality.** `git merge-tree --write-tree 05da6e57 7214196d` gives 9ddf6ad2914248690cbd1d0791f16e0fe27d28d1, which is abd8fd4d's tree. Its parents are 05da6e57 and 7214196d, so nothing was resolved by hand.
- **The six pairs, by my own scripts.** Each Old stands once and each New not at all in the parent; each New stands once at H. Files rebuilt whole from the parent plus the pairs equal the commits. The Old of ADV-19's first pair also stands inside its New.
- **abd8fd4d to H:** two files, +1/-1 and +6/-1, all nine lines `//` comments.

| File | The piece's part | Main's part | Both stand |
|---|---|---|---|
| `KNOWN-LIMITATIONS.md` | item 3 and its comments | item 85, item 67, the partitioned item | yes; H differs from main only in item 3's lines |
| `engine/src/error.rs` | the `candidate_columns` doc | the partitioned variant's doc and Display | yes |
| `MANUAL-WALKTHROUGH.md` | I4, I8, Part AG | AC12, AF2, AF3a | yes |
| `e2e/README.md` | the Declare-session entry | the scratch store section and others | yes |
| `App.tsx` | the `datasetOnMap` prop | `writeMark` and its end in `handleAdmitted` | yes; a declaration's admission goes through `handleAdmitted` |
| `AdmissionPanel.tsx` | the route | `atOpen` on `RefusalBlock` | yes; right for a refused declaration too |
| `RefusalBlock.test.tsx` | two literals to skp/0.15 | the at-open tests | yes; see finding 1 |
| `admitDataset.test.ts` | literals to skp/0.15, main's two new `close_dataset` expectations included | the describe-fails tests | yes; `describeOpened` closes only the new handle |
| `formatRefusal.ts` | one comment pair | the partitioned guidance | yes |

The piece still does what its form says. Its identity scan uses main's `read_parquet_file_only`.

## 5. Runs at H

Each run was `vitest run src/admission/AdmissionPanel.test.ts -t "<S-5's name>"`, in its own shared hold. Logs are in D:/wt-data/idr-gate-1210/rv.

| Run | Exit | Result | Predicted | Log |
|---|---|---|---|---|
| S-5 unmutated | 0 | 1 passed, 40 skipped | yes | g-04-s5-unmutated.log |
| M-S5a | 1 | fails at (i) | yes | g-07-ms5a.log |
| M-S5b | 1 | fails at (ii) | yes | g-08-ms5b.log |
| M-S5c | 1 | fails at (iii) | yes | g-09-ms5c.log |
| S-5 unmutated, end | 0 | 1 passed, 40 skipped | yes | g-10-s5-unmutated-end.log |

Failing lines, verbatim:
- M-S5a: `AssertionError: (i) family: expected null to be 'identity' // Object.is equality`
- M-S5b: `AssertionError: (ii) family: expected 'identity' to be null`
- M-S5c: `AssertionError: (iii) family: expected 'identity' to be null`

What an earlier failure hid:
- **M-S5a** hid (i)'s options and all of (ii) and (iii). By reading, they would pass.
- **M-S5b** passed (i) and hid (iii). By reading, (iii) would pass, because an open from idle has no `resume`.
- **M-S5c** passed (i) and (ii) and hid nothing; (iii) is the last assertion.

Filed runs I rest on, which I did not repeat:
- **Narrow read at abd8fd4d:** host tests 82 and 2 passed, `tsc --noEmit` exit 0, whole vitest 1707 of 1707. It counts at H because H differs only in nine comment lines.
- **Words worker at H:** `tsc --noEmit` exit 0; `vitest run src/admission`, 11 files and 111 tests passed.
- **Series of E-1 at H:** exit 0, 12 of 12 steps, `DECLARE-SESSION'` PASS.
- **S-5 worker at the merge:** engine, kernel and skp, 1127 passed, 0 failed, 68 ignored. It counts because no Rust file changed after the merge.
- **CI at H** (`gh pr checks 398`): all 14 checks pass.

## 6. The posture, the whole piece at H against main

- **(a) The docs/09 security model: changes nothing.** I read docs/09 whole, and its blob is the same on both sides. The piece changes nothing in network, grants, credentials, sockets, predicate admission or telemetry. `candidate_columns` is a subset of the column names `describe.schema` already gives.
- **(b) How the data plane admits a consumer: changes nothing.** The tree of `protocol/data-plane` and the blobs of ADR-019 and ADR-020 are the same on both sides. `kernel/src/skp.rs` changes only in `describe_dataset` and one comment in `error_of`, with no ticket, token or origin code. I read ADR-019 whole and ADR-020 in part.
- **(c) What the page may call: changes nothing.** The tree of `frontends/shell/src-tauri` is the same on both sides, `capabilities/default.json` and the `generate_handler!` list included. No added shell source line adds an `invoke`, a `fetch` or a Tauri import. The route uses the existing `open_dataset`. One reply does grow: `describe` carries one more member.

## Where my answers differ from `last/`

No verdict and no posture differs. I wrote my answers to items 1 to 4 and 6 (g-03) before I opened `last/`.
- The narrow read counts six files changed on both sides, from a merged base. The brief's list has nine, and I went through all nine from d6c2daf6.
- The narrow read names the same two overlap cases and the same leftover literals, and calls the literals harmless. I list the literals as a finding.
- Its F-1 and F-2 are closed at 2c8463b1. The confirming read's N-1 is closed by the condition. The gates' D-1 to D-3 at 7fa66a68 are closed by 50a6b0f5.

## Findings

**Correctness: none. Evidence: none. Architecture: none.**

**Documentation**
1. **Three stale version strings in test data.**
   - **Place:** `frontends/shell/src/admission/RefusalBlock.test.tsx`, test "the Console's open_dataset and open_project rows withhold the session-ended guidance, and keep another code's", its three `consoleRecorder.record` calls.
   - **What is wrong:** they still say `skp/0.14`; the protocol at H is skp/0.15. They came in with main's side of the merge.
   - **Effect:** none for any input. No assertion reads the value, and the test passes.
   - **Before the merge:** no, in my judgement. My definition says a Documentation finding is fixed in the same pull request. I class this one as Documentation only because no other class fits: it is test data, not a sentence anyone relies on. A fix would move the head that the E-1 series and CI ran on. The custodian may decide otherwise.
   - **Words only:** no, it changes test code.
   - **Pair, if it is taken:** old `skp: "skp/0.14"`, new `skp: "skp/0.15"`, three times in that test.

## Mutations and reverts

All were made in `AdmissionPanel.tsx` by D:/wt-data/idr-gate-1210/rv/g-06-mut.mjs, which refuses unless its Old stands exactly once. The base sha256 is c58de9795f100668c47bf25a7044a91144442e4fb885a040e5d4c8f372394f03.

| Mutation | Change | sha256 while applied | After the revert |
|---|---|---|---|
| M-S5a | drops the `fromOffer ? "identity" :` arm | 67b693c8922cf8ef9a824e60905658983a523b250dc7cdc89fdfd288a66e78c3 | base sha256, porcelain empty |
| M-S5b | drops the two `options.identity` tests | c750e4574ebe930ecbda4b0cb00d1341f04a286f8e15db219c44c88748cec4e4 | base sha256, porcelain empty |
| M-S5c | drops `prev.resume !== undefined` | a1dbf630f05f8f1c32bdebad01843ff2d11b9d320be98449b8daaedf6f6e5fa7 | base sha256, porcelain empty |

M-S5a leaves the `fromOffer` const in place, unused. It behaves the same as removing the whole condition.

## End state

- HEAD is 2c8463b125036cf73cdcfac3a11926c904f81a57, the porcelain is empty, and the file has the base sha256.
- Free space at the start: C: 46936 MB, D: 64062 MB. At the end: C: 46902 MB, D: 64035 MB.

## Other commands

- `node` on g-01-pairs.mjs and g-05-pair6.mjs: the six pairs hold. Their output went to the call, not to a log.
- Git reads: diff, show, rev-parse, merge-base, `merge-tree --write-tree`.
- `gh pr checks 398` and `gh pr view 398`, reading only. When I read it, the pull request was open, a draft, and at H.

## Files read

- **`ref/`:** adv-16, adv-19 and adv-23 whole; the three commit patches; the remerge patch; files-both-sides-changed; the numstat; form.md sections 1 and 2 and Amendments 22 to 24 whole, otherwise its headings.
- **`last/`:** all eight reports; of the worker's S-5 report, its head and from Step 1 on.
- **Checkout, whole:** `AdmissionPanel.tsx`, `IdentityDeclarationForm.tsx`, `candidateColumns.ts`, `admitDataset.ts`, `skp/dialog.ts`, docs/09, ADR-019, `capabilities/default.json`.
- **Checkout, in part:**
  - `formatRefusal.ts` (`refusalGuidance`, `fieldValue`); `AdmissionPanel.test.ts` (S-1 to S-5)
  - `App.tsx` (admission, reopen, export ask, close effect); `workspaceState.ts`
  - `dataset.rs` (part of `open_inner`, `partitioned_source_detail`, `admit_identity` up to the repeat check)
  - `kernel/src/skp.rs` (`open_dataset`, `begin_open`, part of `open_under`, its diff)
  - the shell's `commands.rs` (the pickers) and `lib.rs` (the handler list)
  - `SKP-V0.md` (§8's skp/0.15 entry); ADR-020 (its first 200 lines and its headings)
- **As diffs:** `RefusalBlock.tsx` and its test, `admitDataset.test.ts`, `formatRefusal.test.ts`, `error.rs`, `identity.rs`, `types.ts`, the protocol's `commands.rs` and `mod.rs`, ADR-016, `e2e/README.md`, `e2e/admission-remediation.mjs`, the start of `e2e/lib.mjs`'s diff, `MANUAL-WALKTHROUGH.md` and `KNOWN-LIMITATIONS.md`. Long lines were cut in the last two and in `App.tsx`'s diff.
- **Not read:** `main-side-of-those-files.patch` and `piece-against-main.patch` (I took those diffs by git); the rest of ADR-020's Amendment 1; fixtures and Rust test diffs beyond their version strings; most of main's other changes.

## Departures from the brief

- Many light git reads ran as `cd D:/wt/idr` and then `git`, not as `git -C`.
- `git merge-tree --write-tree` writes unreferenced objects into the object store.
- `last/` was opened after g-03 was written, while the first run was still queued.
- The sixth pair was checked after `last/` was opened, because its fence stands only in the narrow read.
- The small node scripts and git reads ran outside holds.
- Outputs that were too long were saved by the tool under <profile>. I did not open them; I read the sources again in smaller parts.
- My context was compacted once, after the M-S5a run ended and before I read its log. Items 1 to 4 and 6 rest on reading done before that. The M-S5a, M-S5b, M-S5c and last unmutated logs were read after it.

REPORT PATH: state/consults/gates/2026-12-10-identity-declaration-route-for-session-tier-build-gate-addendum-at-2c8463b1-reviewer.md

No call was refused.
