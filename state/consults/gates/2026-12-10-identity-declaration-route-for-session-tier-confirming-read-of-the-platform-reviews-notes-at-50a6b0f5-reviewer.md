# The identity route at 50a6b0f5: the confirming read of the independent review's three notes by the reviewer, one fault (N-1), no gate verdict

*Filed by the custodian. The confirming read by the reviewer (Opus), asked for by ADV-2026-12-05-40 items 3 to 5; it is no gate verdict; by the facts script its first call was at 2026-12-10T08:35:19.072Z and its last at 2026-12-10T08:39:13.593Z, on claude-opus-5-5 alone, its calls Bash 88, Read 2, SubagentHandback 1; the 44 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T08:40:03Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (16325 bytes, sha256 834e305c87e6650e278c749fe1b6837053917b682417dcc7f6079d63a6448f43). Nothing is changed. The facts script counts most calls twice (ledger 1210k), so its counts are too high.*

*The custodian's check: the refused and the cancelled arm of `runAdmitPath` and `nextFormFamily` at 50a6b0f5 were read, and N-1 and F-2 are as the report says. The advisor ruled on N-1, F-1 and F-2 (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-16-identity-route-the-form-stays-after-a-refused-declaration-one-commit-then-main-in.md`).*

---

CONFIRMING READ 50a6b0f5: TRUE N-1, N-2, N-3; FALSE none; NOT ESTABLISHED none; FAULTS N-1

Read at: cut/identity-declaration-route-for-session-tier @ 50a6b0f50830ad44d533fed6d8acec914b11f45e. HEAD was that commit, the porcelain was empty, and the three ref/ copies matched SIZES.txt by size and sha256. Everything below is by reading; nothing was built or run. "Verbatim" marks byte-copied text; all else is paraphrase.

## Check 1. N-1: a declared open refused with a code outside the identity and CRS families

**From the click to the next state** (`frontends/shell/src/admission/AdmissionPanel.tsx`)
1. The offer's `onSubmit` calls `admitPath(offer.path, declarationOptions(offer, identity))`, which is `runAdmitPath`.
2. Its first `setState` finds `prev` admitted, for the same path, with an offer. It sets `opening` and holds the admission in `resume`.
3. `admitDataset` turns any typed `SkpCallError` into a `refused` outcome.
4. The cancelled arm reads `resume`. The refused arm does not. There `prev.kind` is `opening`, so `priorFamily` is null and `nextFormFamily(null, code)` gives only what the code itself starts.
   - `engine.identity_unusable` gives the identity form.
   - `engine.crs_undeclared` and `engine.format_default_contradicted` give the CRS form.
   - Every other code gives null.
5. The end state is `refused` with `formFamily` null. `identityDeclarationOffer` returns null for any state but `admitted`, so `resume` is dropped and the offer is gone.

**What the user sees.** The refusal block: the code, the engine's message and any fields. There is no form, no offer and no re-link choice (`relinkOffer` needs a reopen). `refusalGuidance` has no text for `engine.source` or `engine.query`.

**What they can still do.** Both Open buttons work. The only way back to the declaration is to open the file again.
- If that open is admitted on the session tier, the offer is back.
- That open clears the filter and the selection and ends Colour by. A successful declaration would have done the same.
- If the session open was admitted under a CRS assertion, `handlePick` sends no options. The file is then refused for its CRS first, and the user asserts it again before the offer returns.

**The dataset on the map.** The refused arm never calls `onAdmitted`, so App's `admitted` is unchanged and the old handle is not closed. `SkpHost::open_under` drops the new open's watch and returns the error; no catalog entry exists for it.

**The moved or missing file, traced**
- `Dataset::open_inner` first calls `partitioned_source_detail`, which returns `None` for an ordinary missing path. Then `path.is_file()` is false, which gives `EngineError::Source` with the text that the path is not a readable file.
- `Catalog::open_cancellable` passes it on, and `error_of` maps it to `engine.source` with no fields.
- `call` in `skp/client.ts` throws `SkpCallError`, and `admitDataset` returns `refused`. **The review's case does reach this state.**
- If the missing file's path holds `[`, `]`, `{` or `}`, the code is `engine.identity_ordinal_partitioned_unsupported`. It reaches the same state.

**One correction to the review's picture.** It says the session-tier dataset stays on the map.
- App's `admitted` and the summary do stay.
- On Windows with the watch armed, moving the file also makes the watcher signal a change (`map_completion`, `action_label` in `engine/src/watch.rs`). The kernel ends the session, and the shell clears the resident geometry (`endCandidateSession` on the candidate arm) and says to reopen the dataset.
- So in the review's own case the user is already told to open the file again, and N-1 costs almost nothing.

**Another refusal that reaches it, with the old dataset alive: `engine.query`.**
- `run_identity_scan` maps every DuckDB failure of the whole-column scan to `EngineError::Query`, for example a damaged data page in the declared column, or the scan running out of memory.
- The session open issues no such scan, so it can succeed on the same unchanged file.
- This is the case that matters: the file is fine on the map, the user would pick another column, and there is nothing to pick it with.
- That the mapping is so is read. That such a file or failure occurs in practice was not observed.

**Against the form, clause by clause**

| Clause (verbatim) | At the head |
|---|---|
| §1, May claim: "a refused declaration leaves the session-tier dataset on the map with the form still there;" | First half holds for every code, as App's `admitted`. Second half holds only for `engine.identity_unusable`. |
| §2 item 4 (e): "a refusal takes the existing refused path (:267-284) with the identity family and the merged options;" | The path and the merged options hold for every code. "the identity family" holds only for `engine.identity_unusable`. |
| D2 as shipped: "If the column is refused, the file stays open as it is now." | Holds. It speaks of a refused column and promises no form. |
| §10, Operator: "declare a column that does not exist, and the refusal shows with the form while the map keeps the file;" | Holds. `admit_identity` gives `engine.identity_unusable`. |
| §5, Falsification: "a cancelled declaration leaves no route." | Not touched. A cancel returns to the offer. |

No part of the form that I read declares the gap. §0's intake row sets aside `engine.identity_ordinal_partitioned_unsupported` as opening no form, but it is about that one code and not this route. S-4 tests `engine.identity_unusable` alone.

**Main before this piece: no such dead end for a declaration made from a refused open.**
- There the panel stays `refused` with `inFlight` set, so the prior family is `identity`, and `nextFormFamily` carries it forward for any other code. The one exception is `engine.crs_assertion_conflict`, which is always null by design.
- The form stays mounted with what the user chose. Its candidate list is empty after such a refusal, because the new refusal has no `candidate_columns` field; free text remains.
- I read this in the base's code and on origin/main. Their `AdmissionPanel.tsx` differ by one unrelated prop.
- A file opened on the session tier had no declaration route on main at all, so N-1 leaves nobody worse off than main does.

## Check 2. N-2: no case for `candidate_columns` null or absent on a session-ordinal identity

**It cannot reach the line from today's kernel.**
- `describe_dataset` is the only place that builds `IdentityInfo`. It sets `class` and `candidate_columns` from the same `identity.source()`.
- `SessionOrdinal` always gives `Some(list)`, and the list may be empty.
- The wire type is `Option<Vec<String>>` with no skip attribute, so the key is always present.
- A host of another version is refused by the `==` version check. K-1 asserts the real shape for all three classes.

**If the line went**
- **No runtime test fails.** S-1's cases all carry a list, or are refused by an earlier test. S-3 and S-4 carry a list, and T-1 uses the fixture's list. No mounted App test uses a session-ordinal describe.
- **The typecheck fails.** `candidateColumns` is declared `string[]`, the member is `string[] | null | undefined`, and `tsconfig.json` has `strict` on. This is by reading; `tsc` was not run.
- The typecheck runs in `npm run typecheck`, in `npm run build`, before `npm test` (`pretest` builds) and in CI's `npm run verify`. Only a bare `vitest run` would miss it.

The review's line cite is one line late: it lands on the handle test, whose removal S-3 does catch. Its meaning is clear and right. Its remark on vitest without the typecheck is also right, but the form says that of P0 only.

## Check 3. N-3: the same file opened again and cancelled returns to the admitted state with no note

**The form allows it.** §2 item 4 (d), as Amendment 4 item 4 replaces its middle sentence. Verbatim, the replacement:

```text
sets it when `prev` is `admitted` for the same path and `identityDeclarationOffer(prev, prev.admitted.dataset)` is non-null; `runAdmitPath` does not see the dataset on the map, and the render decides the offer, with `datasetOnMap`, from whatever state it shows.
```

Verbatim, the sentence after it in §2:

```text
The cancelled arm (:251-263) returns `prev.resume` when it is present, so the offer stays; otherwise it behaves as now.
```

- The rule asks for the same path and an offer. It does not ask that the run carries a declaration, so a plain open of the same file qualifies.
- Item (d)'s first sentence calls `resume` the state "the declaration started from" (verbatim), which is narrower. The rule sentence decides, and the code's comment in `runAdmitPath` names the same file opened again as a case.

**The tests do not assert it.** S-2 cancels a run that carries a declaration. The older cancelled-plain-open test starts from idle. If `resume` were limited to declarations, every test would still pass.

**For the user:** Cancel and the liveness line go, the offer is back, and the dataset was never touched. Only the "Open cancelled" line is missing.

## Check 4. The three answers

**N-1**
- **true**, with the correction on the moved file in check 1.
- **a fault.**
- Of behaviour, and minor. §1's claim and item 4 (e) are also wider than the code.
- How bad: low. Nothing is lost or wrongly shown, the refusal is shown whole, and the way back is one more open, or that plus a repeated CRS assertion. It matters most for a failed scan of an unchanged file.
- A correction would have to keep a way to declare, with the list and any CRS assertion, after a first declaration from the offer is refused with any other code. It needs a test that drives such a code through `runAdmitPath` from an offer. If the behaviour is kept instead, the form's two clauses have to be narrowed on the record and the limit declared.

**N-2**
- **true**.
- **nothing.** The value cannot arrive, and the typecheck holds the line in CI.

**N-3**
- **true**.
- **nothing.** The form's rule gives this behaviour. It is untested, and two comments lag it (F-2 below).

## Check 5. The posture, for N-1 alone

**Changes nothing.**
- **Grants (docs/09):** none is given, widened or kept. A refused open returns no dataset handle and no session reference.
- **The audit record:** this refusal is recorded like any other. `call` records the request and its refusal in the Console, and `admitDataset` logs `admission-refused`, whatever the code.
- **ADR-019:** no ticket is minted, and the handle rules are untouched.
- **ADR-020:** origin and token are untouched. The piece's diff has no file under `frontends/shell/src-tauri`, `protocol/data-plane` or `kernel/src/permission`.
- **What the page may call:** the same commands as before. The state only offers fewer controls.

## Findings beyond the notes

**F-1 (Documentation). The offer also goes when a run for another file ends without an admission, while the session-tier file stays on the map.**
- Path: file A is open on the session tier; the user picks file B; B is refused or cancelled. `resume` is held only for the same path, so the panel ends `refused` or `idle`, and A's offer is gone until A is opened again. Cancelling or refusing an Open project run does the same.
- Ordinary use reaches this, more easily than N-1.
- The form's rule gives it: §2 item 4 (b) requires `admitted` and calls itself the whole rule, and S-1 (v) asserts null for idle and refused. So it is by design.
- `KNOWN-LIMITATIONS.md` item 3 says the app offers the declaration for such a file and does not say that the offer can go while the file is still open. I read that sentence as incomplete, not untrue. Whether it needs the limit is the advisor's.
- If N-1 is corrected by behaviour, the same change could cover this case, and the advisor may want to rule on both at once.

**F-2 (Documentation). Two comments in `AdmissionPanel.tsx` are narrower than the code (N-3's case).**
- The doc of `resume` in `State`, and the comment above the `prev.resume` return in the cancelled arm, both speak only of a declaration.
- The comment in `runAdmitPath`'s first `setState` has it right.

## Files read, with the part read

**ref/**
- `SIZES.txt`, whole.
- `ADV-2026-12-05-40.md`, whole.
- `platform-review-as-filed.md`: its head and section 1; of sections 2 and 3, only the headings.
- `route-form-at-main.md`:
  - §1 to §10 and the OPEN questions, some long lines cut;
  - Amendment 2: its opening, items 1 and 2 up to the ADR draft, and items 4 to 10;
  - Amendment 4, whole; Amendment 8, its items 1 to 5;
  - Amendments 9 to 21, some long lines cut;
  - single lines found by search elsewhere, §0's intake row among them.
  - Rows S-1, S-4 and T-1 were read in §4 and in Amendment 2 item 5.

**D:/wt/idr, the shell** (under `frontends/shell/`)
- `src/admission/AdmissionPanel.tsx`, `admitDataset.ts`, `RefusalBlock.tsx`, `IdentityDeclarationForm.tsx` and `candidateColumns.ts`, whole.
- `src/admission/formatRefusal.ts`: its first part and its list of codes. `identityDeclarationState.ts`: its first 80 lines.
- `src/admission/AdmissionPanel.test.ts`: the family tests, the harness, the cancellation tests and the piece's additions. `src/skp/__tests__/fixtures.test.ts`: the piece's diff.
- `src/App.tsx`: the session-end handlers, `handleAdmitted`, the listener and the close effect. `src/skp/client.ts`: `call`, `SkpCallError`, `openDataset`. `src/skp/types.ts`: the piece's diff.
- `src/residency/candidateArmSession.ts`: `endCandidateSession`. `src/streaming/tileViewportStreamManager.ts`: `notifySessionEnded`.
- `src-tauri/src/commands.rs`: `open_dataset`, `describe`.
- `e2e/admission-remediation.mjs`: its head, most of `DECLARE-SESSION'`, and matching lines of `CANCELOPEN'`.
- `package.json` (scripts), `tsconfig.json`, and `MANUAL-WALKTHROUGH.md` (the piece's diff).

**D:/wt/idr, the rest**
- `engine/src/dataset.rs`: `open_inner`, `partitioned_source_detail`, `admit_identity`, `run_identity_scan`, `check_geometry_column` and the start of `sanity_check`.
- `engine/src/identity.rs`: `DatasetIdentity`. `engine/src/watch.rs`: the arm, the mapping and the drop. `engine/src/descriptor.rs`: the start of `SourceDescriptor::of`. `engine/src/cancel.rs`: `into_result`. `engine/src/error.rs` and `engine/src/pool.rs`: matching lines.
- `kernel/src/skp.rs`: `open_dataset`, `begin_open`, `open_under`, `describe_dataset`'s identity block, `error_of`, `end_generation`. `kernel/src/lib.rs`: `open_cancellable`. `kernel/tests/skp_admission_remediation.rs`: K-1.
- `protocol/skp/src/v0/commands.rs`, `protocol/skp/src/v0/mod.rs`, `protocol/skp/SKP-V0.md` and `KNOWN-LIMITATIONS.md`: the piece's diff.
- `.github/workflows/`: matching lines.
- `docs/09_Security_and_Privacy.md`, whole. ADR-019: Decision and Consequences. ADR-020: Decision.

**By git from D:/wt/idr, at origin/main 646e4231:** the differences from the base e9bd2483 in `engine/src/dataset.rs`, `AdmissionPanel.tsx` and `formatRefusal.ts`, and the family lines of `AdmissionPanel.tsx`.

## Commands run

44 Bash calls and one Read call. Every Bash call began with a cd to D:/wt/idr or to a folder under D:/wt-data/idr-confirm-1210, and each returned without an error, which is how the tool shows exit code 0. I did not print a separate code for each command inside a call, except as noted.
- **Checks, 1 call:** `git rev-parse HEAD`, `git status --porcelain`, `ls`, `cat`, `sha256sum`, `stat`.
- **ref/ reads, 10 calls:** `cat`, `sed -n`, `grep -n`, `cut`.
- **Git reads, 7 calls,** some with a `grep` or `ls` in the same call: `git diff` and `git diff --stat` at `e9bd2483...HEAD` and `e9bd2483 origin/main`, `git log -1`, `git rev-parse`, `git show origin/main:…`, and `git merge-base --is-ancestor` four times. Those four printed rc=1: neither the base nor the head is in main.
- **Checkout reads, 26 calls:** `cat`, `sed -n`, `grep`, `head`, `tail`, `cut`, `ls`; one of them also ran a `git diff --stat`.

Four outputs were too long for the tool, which saved them to its own folder. I did not open those copies and read the parts I needed again in shorter pieces. No node command was run, and no script or log was written, so there is no ic-01. Nothing was changed, and no git write was made.

REPORT PATH: state/consults/gates/2026-12-10-identity-declaration-route-for-session-tier-confirming-read-of-the-platform-reviews-notes-at-50a6b0f5-reviewer.md

No call was refused.
