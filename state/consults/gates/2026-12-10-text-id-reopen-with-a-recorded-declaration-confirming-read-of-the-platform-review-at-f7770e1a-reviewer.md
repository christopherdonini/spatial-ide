# PR 369 (C1): the confirming read at f7770e1a, against text-id's 13ef1a77: five leads of five true, no fault of the product, two faults of a test or of words

*Filed by the custodian. The confirming read by the reviewer (Opus) of the leads on PR 369 (ADV-2026-12-05-40 items 3 to 5), at its head and against the head of text-id; by the facts script its first call was at 2026-12-10T19:13:52.868Z and its last at 2026-12-10T19:24:27.888Z, on claude-opus-5-5 alone, its calls Bash 151, SubagentHandback 1; the 72 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T19:25:51Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (25428 bytes, sha256 513b110a81d8f4a0f5ca4c97e3473c6abc07b2161c1406c84e5151e1509276cd). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*A confirming read gets no gate-log row. Its proposed words and test lines go to the advisor, as Old and New, before any commit (ADV-2026-12-05-40 item 5).*

---

CONFIRMING READ f7770e1a: TRUE L-1, L-2, L-3, L-4, L-5; FALSE none; NOT ESTABLISHED none; FAULTS L-1, L-5
cut/text-id-reopen-with-a-recorded-declaration @ f7770e1aa225b7902ea56a77c0d0dbd8321fb942, read against T = 13ef1a778b8b496f4624cf1d09a6dbd6560ac9bb

No lead is a product fault. Two findings go beyond the leads:
- **F-1 (Evidence)** appears only once T is merged. `TEXTID'` then leaves the Console expanded, and `TEXTID-C1` reads refusal rows from the whole page, so step (5) can fail falsely. The correction commit should close it together with L-5.
- **F-2 (Evidence, small)** is one conformance row left at the old version.

Everything here is by reading; nothing was built or run. F-1 and L-5 have not been observed. "Verbatim" marks byte copies; all else is paraphrase.

## 1. L-1: the line cites in `KNOWN-LIMITATIONS.md`

- **At H it is so.** The source comment under item 3 gives line ranges for `admit_column_type` (`engine/src/identity.rs`) and the `IdentityUnusable` arm of `Display` (`engine/src/error.rs`).
  - The function ends two lines past its range.
  - The arm lies wholly past its range, so those lines are other arms.
- **Partly older.** At the merge base b7a3dae6 the `error.rs` range was already off: the arm began on its last line. The `identity.rs` range was right there. This piece moved both, and the file is not in its diff.
- **At T** the place names both by symbol, with no line numbers. H does not touch the file, so the merge takes T's text. Both symbols stand with this piece's code on T. Nothing there stays untrue, and the correction commit owes nothing.
- **Other line cites at T into files this piece shifts.** I listed them by script.
  - Nearly all are pinned to a commit with a hash, so a shift does not touch them.
  - The unpinned ones are in item 2's comments (`error.rs`, `dataset.rs`) and the `ViewportCrsMismatch` comment (`error.rs`). They already miss at T without this piece. The file's head speaks for the v0.1.0 artifact. They are older and not this piece's.

## 2. L-2: H does not hold text-id's final head

Merge base of H and T: b7a3dae6b9f5c29262bc7472b1b4f1bd8ca024d2.

**Text-id's own commits that H lacks** (T's first-parent line, oldest first):

| Commit | What it is |
|---|---|
| 00159bd8 | merge of the identity route's 50a6b0f5, itself on main |
| 8acd4015 | `TEXTID'` (a) and (d) read the refused panel; (b) waits for (d)'s close |
| 4fa563aa | (b) reads the known closes once the Console is expanded |
| aac98c7a | e2e README, the M-25 sentence |
| 6bc36d2f | the words on the candidate list and the suite's store, and one test |
| 515431e8 | merge of main dd201a86 |
| 13ef1a77 | three request literals at skp/0.16 |

The review names only 8acd4015, 4fa563aa, aac98c7a and 50a6b0f5. It was made before the others.

**Files both sides change:**

| File | H | T | Can they meet? |
|---|---|---|---|
| `engine/src/dataset.rs` | `identity_source` at the refusal sites of `admit_identity`, `&source` to `admit_column_type` | file-only parquet reads, the scan SQL in `admit_identity` included | Same function, separate hunks; no |
| `engine/src/identity.rs` | `admit_column_type`'s argument, its refusal, its unit tests | docs on `candidate_columns` | No |
| `frontends/shell/MANUAL-WALKTHROUGH.md` | row AH8 and its log line | four rows of other Parts | No |
| `frontends/shell/e2e/README.md` | a section added after the last line | rewrites that last line, among others | **Yes, a conflict is likely.** Keep T's paragraph, then this piece's section |
| `frontends/shell/e2e/admission-remediation.mjs` | `stepTextidC1`, header, import, constant, run list | the store comment, `stepTextid` | Text: probably clean. **Behaviour: yes, see below** |
| `frontends/shell/src/admission/AdmissionPanel.test.ts` | `ID_REFUSAL` gains the field; S-R1 | S-T10 and S-5, in other places | Text: no. S-T10 uses `ID_REFUSAL` and expects the offer, so it needs H's field and gets it |
| `frontends/shell/src/admission/AdmissionPanel.tsx` | `rowPositionOffer` and its doc | other functions, `atOpen` | No |
| `frontends/shell/src/admission/RefusalBlock.test.tsx` | two literals to 0.17 | an import, a new describe block with three literals at 0.16 | Text: no. The three literals stay at 0.16 (check 7) |
| `frontends/shell/src/skp/types.ts` | `SKP_VERSION` | doc of `candidate_columns` | No |
| `protocol/skp/SKP-V0.md` | the literal sentences and the skp/0.17 entry | §1 `candidate_columns`; one bullet of the skp/0.16 entry | No |

T adds no new construction of `EngineError::IdentityUnusable` and no new caller of `admit_column_type`.

**Where one side's change in `admission-remediation.mjs` bears on the other's step:**
1. **T, `stepTextid`'s `choose`, the first `readConsoleRows(page)` under `waitForClose`, reached by `await choose("(b)", true)`.** It expands the Console, and nothing collapses it afterwards.
2. **H, `openAnotherAndWaitForClose`, `wasExpanded` and its `finally`, as called from `TEXTID-C1` (3) and (4).** It restores the state it found, so after (1) the Console stays open for the rest of C1.
3. **H, `stepTextidC1`'s `readRefusal`, all three selectors, used at (3) and (5).** They read the whole page, so they also see the Console's blocks. This is F-1.
4. **T, the header comment on an attached app's store.** It says only `TEXTID'` (d) adds a project to it. C1 (1) saves one too, so the sentence is incomplete after the merge.
5. **The close-row predicate** stands once at H and twice at T, the second in `choose`. An Old for it must carry its neighbouring lines.

T's `underPanel` and its waits at (a) and (d) are local to `stepTextid` and do not bear on C1.

## 3. L-3: the fixture with candidates

- **It is so.** `v0-error-identity_unusable-with-candidates.json` pairs `file:id` with a detail saying that the file has no such column and no mapping was declared. No engine site writes that detail at H or T.
  - A file with no `id` and no declaration opens on the session tier.
  - The engine's "no such column" refusal is only for a declared column, has a shorter text, and would carry `mapped:`.
- **Readers:**

| Test | Members it reads |
|---|---|
| `identity_unusable_error_fixture_carries_candidate_columns` (`protocol/skp/tests/fixtures.rs`) | `code`, `candidate_columns`, the whole round trip |
| W-R1 `identity_unusable_fixtures_carry_identity_source_at_skp_0_17` (same file) | `code`, `column`, `identity_source`, the whole round trip |
| the `candidate_columns` case in `fixtures.test.ts` | the top-level keys, `code`, `candidate_columns` |
| S-R2 `the_real_identity_unusable_fixtures_drive_the_offer` | all through `formatRefusal`; the offer uses `code`, `column`, `identity_source` |

  No test compares the message or detail with the engine's.
- **Declared:** yes, in S-R2's own comment and the form's Amendment 9 item 5. The fixture's JSON says nothing of it.
- **Age:** the text dates from skp/0.2. This piece added only the `identity_source` line.
- **No correction is owed.** If one is wanted, the smallest is to take `message` and `detail` from `v0-error-identity_unusable-declared.json` (the engine's own type refusal) and change S-R2's comment with them.

## 4. L-4: T-11 in `App.reopen.test.tsx`

- **Does it gain the field?** No. The file is not in H's diff, and T-11 sends every refusal with `fields: {}`.
- **Does an amendment settle it?** Yes, before any code. Amendment 2 item 2 reads the architect's form-gate pair D3 in place of that line of §4. By D3, T-11 sends refusals with no fields, so it is offered nothing before and after this piece. The review had not read that amendment.
- **Would T-11 fail if the app made the offer there?** No. It asserts the code, no CRS form, no identity form and the owner line. It never looks for the choice's button, and the owner line does not depend on the offer.
- **Which test holds the behaviour?** S-R1, `a_reopen_refused_for_a_recorded_declaration_of_id_is_not_offered_row_position` (`AdmissionPanel.test.ts`, mutation M-RD5). It covers `file:id`, `mapped:id` and the field absent. Through the real app, `TEXTID-C1` (5) holds it, with M-RD8.

## 5. L-5: `TEXTID-C1` (3) and (5) read with no wait

- **Can the read come first?** Yes. `e2eOpenProjectFolder` resolves after the panel's `setState`, and nothing forces React to commit before the next page call. Each read is made once.
- **False red at (3):** `identity_source undefined, expected "file:id" (fields: {})`.
- **False red at (5):** `the refusal's column is undefined, expected "id"`.
- **False green at H:** none found.
  - Before each reopen the panel shows an admission, so there is no old block to read.
  - At (5) the "no choice" check follows positive reads of the block that renders in the same commit.
- It did not show in the one E-R1 run or under M-RD8.
- After the merge it combines with F-1.

## 6. What the correction commit must hold

I counted each Old by script at H and T. I also applied D1, D2, S1 to S5, R1 to R3 and W1 together to H's text in memory. The changed part parses; it was not run. The file is `frontends/shell/e2e/admission-remediation.mjs` unless named.

### D1 (the architect's words, verbatim). H 1, T 0. The merge only shifts it.
Old
```
(5) P2, the same folder with its identity recorded as {"column":"id"}
```
New
```
(5) P2, a copy of the saved folder with its identity recorded as {"column":"id"}
```

### D2 (the architect's words, verbatim). H 1, T 0. The merge only shifts it.
Old
```
The unrun step is the tester's at the port.
```
New
```
The step is run by the tester, at the port, not by the build.
```

### The timing case at step (4): S1 to S5, all mine
No gate gave words. The page already shows the handle, so no hook is needed. `describe` and `closeDataset` (`src/skp/client.ts`) send the same members, so one open's two Console rows have the same request text. The `open_project` row names the folder, which is unique to the run. No assertion of the step changes.

**S1.** H 1, T 1. T does not change it.
Old
```
async function openAnotherAndWaitForClose(page, stepId, path) {
```
New
```
async function openAnotherAndWaitForClose(page, stepId, path, replaced = null) {
```

**S2.** H 1, T 1. Its last line alone stands twice at T, so keep all three.
Old
```
    if (opened.kind !== "admitted") throw new Error(`${stepId}: openPath(${path}) returned ${JSON.stringify(opened)}, expected {kind:"admitted"}`);
    const closed = await waitForCondition(
      async () => (await readConsoleRows(page)).find((row) => row.header === "close_dataset" && row.outcome === "ok" && !known.includes(row.request)),
```
New
```
    if (opened.kind !== "admitted") throw new Error(`${stepId}: openPath(${path}) returned ${JSON.stringify(opened)}, expected {kind:"admitted"}`);
    const closed = await waitForCondition(
      async () => (await readConsoleRows(page)).find((row) => row.header === "close_dataset" && row.outcome === "ok" && (replaced === null ? !known.includes(row.request) : row.request === replaced)),
```

**S3.** H 1, T 1.
Old
```
throw new Error(`${stepId}: no new close_dataset row at ok appeared
```
New
```
throw new Error(`${stepId}: no new close_dataset row at ok${replaced === null ? "" : " that names the replaced open"} appeared
```

**S4.** H 1, T 0.
Old
```
    await openAnotherAndWaitForClose(page, "TEXTID-C1 (4)", FIXTURE_NO_ID_COLUMN);
```
New
```
    // The Console names the control's open: the first `describe` at ok after the `open_project` of the first folder at ok.
    const controlOpen = await waitForCondition(
      async () => {
        const rows = await readConsoleRows(page);
        const at = rows.findIndex((row) => row.header === "open_project" && row.outcome === "ok" && JSON.parse(row.request).folder === first);
        return at === -1 ? undefined : rows.slice(at).find((row) => row.header === "describe" && row.outcome === "ok")?.request;
      },
      (request) => request !== undefined,
      10_000
    );
    if (!controlOpen.ok) throw new Error("TEXTID-C1 (4): the Console showed no describe row at ok for the control's open within 10s");
    await openAnotherAndWaitForClose(page, "TEXTID-C1 (4)", FIXTURE_NO_ID_COLUMN, controlOpen.last);
```

**S5.** H 1, T 1.
Old
```
 * Callers: `TEXTID'` (d), and the C1 piece's `TEXTID-C1` (3) and (4) once that branch has this function.
```
New
```
 * With `replaced`, the request text of the replaced open's `describe` row, the wait is for that open's close alone: `describe` and `close_dataset` send the
 * same members, so the two rows of one open have the same request text.
 * Callers: `TEXTID'` (d) and `TEXTID-C1` (3), without `replaced`, and `TEXTID-C1` (4), with it.
```

S4 leaves the Console expanded, so **S1 to S5 must not go in without R1 to R3.**

Step (3) has the same shape: a late close of the open before (1) could be matched. A whole save lies between, and no gate or ruling names it. I propose nothing there.

### L-5 and F-1: R1 to R3, mine. Each H 1, T 0.
**R1.** In `stepTextidC1`'s `readRefusal`.
Old
```
      code: document.querySelector(".admission-refusal-code")?.textContent ?? null,
      owner: document.querySelector(".admission-refusal-owner")?.textContent ?? null,
      fields: Object.fromEntries(
        Array.from(document.querySelectorAll(".admission-refusal-fields dt")).map((dt) => [dt.textContent, dt.nextElementSibling?.textContent ?? null])
      ),
    }));
```
New
```
      code: document.querySelector(".admission-panel .admission-refusal-code")?.textContent ?? null,
      owner: document.querySelector(".admission-panel .admission-refusal-owner")?.textContent ?? null,
      fields: Object.fromEntries(
        Array.from(document.querySelectorAll(".admission-panel .admission-refusal-fields dt")).map((dt) => [dt.textContent, dt.nextElementSibling?.textContent ?? null])
      ),
    }));
  /** The panel's own refusal block, once it is on the page. The Console shows blocks of the same classes while it is expanded, so each read is under the panel. */
  async function shownRefusal(stepId) {
    const block = await waitForCondition(readRefusal, (v) => v.code !== null, 10_000);
    if (!block.ok) throw new Error(`TEXTID-C1 ${stepId}: the panel showed no refusal block within 10s`);
    return block.last;
  }
```
**R2.** Old
```
    const controlRefusal = await readRefusal();
```
New
```
    const controlRefusal = await shownRefusal("(3)");
```
**R3.** Old
```
    const shown = await readRefusal();
```
New
```
    const shown = await shownRefusal("(5)");
```

### Version literals the merge needs: V1 and V2, mine
**V1.** `protocol/skp/tests/conformance/fixtures/refusals-any-layer.json`, row `any-version-skp_0_6SP` (F-2). H 1, T 1.
Old
```
"skp": "skp/0.16 "
```
New
```
"skp": "skp/0.17 "
```
**V2.** `frontends/shell/src/admission/RefusalBlock.test.tsx`: T's three `consoleRecorder.record` literals, with cancel keys `s4a`, `s4b` and `s4c`. H 0, once each at T. In each, `skp: "skp/0.16"` becomes `skp: "skp/0.17"`.

### Words: W1 to W3
**W1.** `stepTextidC1`'s doc. H 1, T 0. The suite launches through `tauri dev`, so the Old is untrue. The New is T's own sentence from `stepTextid`'s doc, verbatim; using it here is my proposal.
Old
```
This step is written to be run on the packaged build; its bounds are harness bounds.
```
New
```
The suite launches the app through `tauri dev` unless it attaches to a running one, so the step runs on a dev build; the packaged build is the operator's Part. Its bounds are harness bounds, not durations.
```
**W2.** `frontends/shell/e2e/README.md`, this piece's section. H 1, T 0. The Old is stale since Amendment 11 and is the advisor's text (ADV-2026-11-27-31 item 6). The New is mine, on the pattern of T's M-25 sentence. R and S change the step, so the new run's head and report should take the place of these once it is filed.
Old
```
The unrun step is not an observation: M-RD8, `rowPositionOffer` without its check of `identity_source`, is the step's own mutation and was not observed by the build.
```
New
```
M-RD8, `rowPositionOffer` without its check of `identity_source`, is the step's own mutation. The build did not run the step; the tester's run at f7770e1a did, and under M-RD8 the step failed at (5), the choice offered (`state/consults/gates/2026-12-01-text-id-reopen-with-a-recorded-declaration-e-r1-at-f7770e1a-tester-report.md`).
```
**W3.** The store comment at the head of the suite. H 0, T 1, so it applies only after the merge. Mine.
Old
```
and TEXTID' (d) adds a project to it.
```
New
```
and TEXTID' (d) and TEXTID-C1 (1) each add a project to it.
```

**The run after it.** E-R1 and M-RD8 run again at the port on the merged, corrected head (Amendment 12 item 4; ADV-2026-12-05-40 item 6). R and S change code lines of the step, so the narrow read covers them.

## 7. The words after the merge

- **No sentence this piece adds or keeps is untrue beside T's words.**
  - T's words say that `describe`'s list leaves out the file's own `id` on an open made by `set_aside_file_id`. This piece's sentences are about `identity_source` on the refusal.
  - "every other member and field is as at `skp/0.16`" stays true: T changed the description, not the 0.16 wire.
  - "as `candidate_columns` does" speaks of the refusal's field and stays true.
  - H does not edit `protocol/skp/src/v0/commands.rs`.
- **The version search.**
  - Terms: `skp/0.15` to `skp/0.18`, `skp_0_15` to `skp_0_18`, and `skp:` or `"skp":` followed by any `skp/` literal.
  - Places: H and T, outside `docs/`, `state/`, `governance/` and `site/`. The literal-form search ran at T over `frontends`, `renderer`, `kernel` and `engine`.
- **What the merge leaves at 0.16 and should not:**
  - the three literals of V2. No assertion reads them, so they would not fail.
  - the row of V1, which H itself left.
- **Every other 0.16 at H** is history or a "from `skp/0.16`" note, and is right.
- `consoleViewModel.test.ts` and `recorder.test.ts` hold `skp/0.3` as made-up data. That is older and harmless.
- `SKP_VERSION` in `protocol/skp/src/v0/mod.rs` and in `types.ts`, and the literal sentences of `SKP-V0.md`, come out at 0.17. T does not touch those lines.

## 8. The leads

- **L-1: true.** A fault, of words, in a source comment. Nothing shows to the user. Partly older; this piece moved it further. The merge settles it.
- **L-2: true.** A gap already declared: form Amendment 12 item 4 and Amendment 14 items 4 and 5; ADV-2026-12-05-40 item 6.
- **L-3: true.** A gap already declared: S-R2's comment and form Amendment 9 item 5. The text is older; the pairing with `file:id` is this piece's.
- **L-4: true** of §4's line as first written. Nothing: Amendment 2 item 2 replaced that line before the code.
- **L-5: true.** A fault, of a test. It can only fail falsely and has no effect on the user. This piece's.

## 9. The posture

**Changes nothing**, for docs/09, for ADR-019 and ADR-020, and for what the page may call.
- The refusal field is one more control-plane string. The column name it can carry is already in `column`.
- L-1 to L-5, F-1, F-2 and every proposal above touch words, fixtures and test code only. No hook, command, grant or audit line is added.
- Basis: the diff and both gates' posture sections. I did not reread docs/09 or the two ADRs.

## 10. The commits after the gates

- **Architect's build gate:** last verdict PASS WITH NOTES at f7770e1a (Amendment 12).
- **Reviewer's build gate:** last verdict PASS WITH NOTES at f7770e1a (Amendment 14).
- **Later commits of the piece on the first-parent line:** none. H is that head.
- For information, two commits came after the read parts at 97019e91, and both run parts read them:
  - b018f914 is the merge of b7a3dae6: e2e test code and its README.
  - f7770e1a changes the e2e step, two READMEs and a test comment. No product line.

## Findings beyond the leads

**F-1 — Evidence. `stepTextidC1`'s `readRefusal`, once T is merged. A test fault, not a product fault.**
- **Cause:** `TEXTID'` (b) leaves the Console expanded (check 2). An expanded Console renders `RefusalBlock`, with the same classes, for each refused row. It comes after the panel in the page, and `Object.fromEntries` keeps the last value, so the Console's last refused row decides `fields`.
- **At (5), a false red:** the Console updates on an animation frame, so its last refused row can still be the control's. The step then fails with `the refusal's identity_source is "file:id", expected "mapped:id"`. By the code this looks likely; it is not measured.
- **At (3), a weaker check:** the row of (1)'s refusal already reads `file:id`, so the check can pass without the control's own block. `choose("(3)")` still needs the panel's button.
- **At (5), no false green on "no choice":** only the panel passes the owner line, and it renders with the choice.
- It would also make untrue the README's clause that the rows are read from the page's own refusal block.
- At H the Console is collapsed again after each wait, so E-R1 as run stands.
- R1 to R3 close it.
- Named only, text-id's: `CONFLICT'` and `OVERBOUND'` also read refusal classes from the whole page after `TEXTID'`. I did not judge them.

**F-2 — Evidence, small. Row `any-version-skp_0_6SP` of `refusals-any-layer.json`.**
- The row is the current version with a trailing space. Each bump from 0.10 to 0.16 moved it; this piece left it at `skp/0.16 `, so it is now just an old version with a space.
- Nothing fails. The conformance harness cannot see the host's version check, and the kernel compares with plain inequality.
- This piece's; no effect on the user. V1 corrects it.

**F-3 — Documentation. The doc of `identity_unusable_error_fixture_carries_candidate_columns`** (`protocol/skp/tests/fixtures.rs`) says the fixture's list names one column. It names two, at H and at T. It is not from this piece's diff.

## Files read

**In `D:/wt-data/c1-confirm-1210/ref/`:**
- `SIZES.txt`; both ADV files, whole; both run parts, whole; the form, whole.
- `platform-review-as-filed.md`: section 3 and "Across the three". Two of my prints also showed its other sections, which are not mine. Nothing from them is used.

**At H, in `D:/wt/c1rd`:**
- `frontends/shell/e2e/admission-remediation.mjs` (helpers, `stepAssert` in part, the end of `stepDeclareSession`, `stepTextid`, `stepTextidC1`, the start of `stepDupkey`, the run list), `reopen.mjs` (part), `e2e/README.md` (end).
- `frontends/shell/src/`: `console/ConsolePanel.tsx` whole; `recorder.ts`, `consoleViewModel.ts` and `skp/client.ts` by search; `AdmissionPanel.tsx` (the offer functions); `AdmissionPanel.test.ts` (S-R1 and nearby); `App.reopen.test.tsx` (T-9 to T-13); `openProject.ts` and `reopenNotices.ts` by search.
- `frontends/shell/package.json` (the React lines).
- `engine/src/`: `dataset.rs` (`admit_identity`, part), `identity.rs` (`admit_column_type`), `error.rs` (the identity variants, part of `Display`).
- `kernel/src/skp.rs` (`check_version` and its test, part of `error_of`).
- `protocol/skp/`: `SKP-V0.md` (§4 in part, the skp/0.17 entry), `tests/fixtures.rs` (parts), the conformance README (parts), `refusals-any-layer.json` (the version rows), both `identity_unusable` fixtures.

**At T, by git:**
- `RefusalBlock.tsx`, `consoleViewModel.ts`, `render.ts`, `admitDataset.ts`, `openProject.ts`; `recorder.ts`, `AdmissionPanel.tsx`, `client.ts`, `coalesceOncePerFrame.ts` and `contributions.ts` in part; `StudioLayout.tsx` and `App.tsx` by search.
- `admission-remediation.mjs` (`stepOverbound`, the run list, searches), the e2e README's end, `KNOWN-LIMITATIONS.md` (head, items 2 and 3, the cites by script).
- The two form-gate reports, the two read parts and the build worker's report, by search for T-11.

**Diffs** of the shared files from b7a3dae6 to H and to T. Dates and messages of the commits named.

## Commands run

About 63 Bash calls, all read-only on the repository. They used git `show`, `diff`, `log`, `grep`, `ls-tree`, `rev-parse` and `merge-base`, with `sed`, `awk`, `grep`, `cat`, `sort`, `comm`, `wc`, `sha256sum` and `ls`.

I cannot give an exit code for each call. My context was compacted part-way, and for the first 35 or so I kept only the note that none returned an error. Of the later 28:
- One exited 1: a batch whose last command, a `git grep -c`, matched nothing. All its other output came through.
- One exited 0 but held a failed part: a `git grep` with its options in the wrong order printed `fatal: unable to resolve revision: -A22`. I did not need that part.
- The rest exited 0.

Node commands, four:
- an inline script that listed the version rows: exit 0;
- `cc-05-cites.mjs`: no error shown (its output went through a pipe);
- `cc-06-pairs.mjs`: exit 0;
- `cc-07-apply.mjs`: exit 0. It applies the pairs in memory and parses the result; it runs none of it.

Files written, all in `D:/wt-data/c1-confirm-1210`: `cc-01-h-files.txt`, `cc-02-t-files.txt`, `cc-03-both.txt`, `cc-04-kl-t.md`, `cc-05-cites.mjs`, `cc-06-pairs.mjs`, `cc-07-apply.mjs`.

**Departures from the brief:**
- The inline node command ran without the TMP, TEMP and NO_COLOR settings. It wrote no file.
- I used `git status`, `git branch --contains` and `git diff-tree` early on. They only read, but they are not in the brief's list.
- I read both ADV files whole, and more of the review than my sections.

REPORT PATH: `state/consults/gates/2026-12-10-text-id-reopen-with-a-recorded-declaration-confirming-read-of-the-platform-review-at-f7770e1a-reviewer.md`

No call was refused.
