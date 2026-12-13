# The identity route: the architect's addendum to the build gate at 2c8463b1: PASS WITH NOTES, no finding

*Filed by the custodian. The addendum of the architect (Opus) to the build gate of the piece, ordered by `state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-23-identity-route-both-build-gates-give-a-verdict-at-the-head-before-the-merge-request.md`, item 2; by the facts script its first call was at 2026-12-10T12:25:46.342Z and its last at 2026-12-10T12:31:47.706Z, on claude-opus-5-5 alone, its calls Read 114, Grep 68, Glob 6, SubagentHandback 1. Received before 2026-12-10T12:32:41Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (17629 bytes, sha256 8c4afe93be7c0367a0790615ca3f7b0281cf442a9f8e01edbd6d3ad457224c72). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

---

VERDICT: PASS WITH NOTES: the build gate's addendum, the architect, at 2c8463b125036cf73cdcfac3a11926c904f81a57; posture: (a) changes nothing, (b) changes nothing, (c) changes nothing; findings: 0, of which before the merge: 0
cut/identity-declaration-route-for-session-tier @ 2c8463b125036cf73cdcfac3a11926c904f81a57

By AUTONOMY section 22's classes: Correctness 0, Evidence 0, Documentation 0. There are five notes; none asks for a change before the merge. I ran nothing. Everything below is by reading, and it is paraphrase unless marked verbatim. "The panel" is `frontends/shell/src/admission/AdmissionPanel.tsx`.

## 1. The condition: HOLDS

| Clause | Symbol | Answer |
|---|---|---|
| Section 1: a refused declaration leaves the session-tier dataset on the map | The refused arm of `runAdmitPath` returns before `onAdmitted`. App's `handleAdmitted` is the only place that dispatches `resource.admitted`. | HOLDS |
| Section 1: "with the form still there" | `fromOffer`, `priorFamily`, `nextFormFamily` | HOLDS for `engine.identity_unusable` and for every code with no family of its own, with the bound in note 1 |
| Section 2 item 4 (e): the existing refused path, the identity family, the merged options | the same arm; `options` is the run's own | HOLDS, same bound |
| Amendment 22 item 2: the clauses stand and the code changes | `fromOffer` | HOLDS |
| Amendment 22 item 3: exactly two clauses, `resume` held on an `opening`, and a declaration in the options | `fromOffer` | HOLDS |
| Item 3: `nextFormFamily` and the reopen line unchanged | `nextFormFamily`; the `options.reopen !== undefined ? null : …` expression | HOLDS |
| Item 3: the candidate list is not carried, free text stays | the refused identity form takes `splitCandidateColumns` of the new refusal's field, which `engine.query` does not have | HOLDS (note 2) |
| Item 3: the comment names the code and does not say anybody saw the case | the comment above `fromOffer` | HOLDS |
| Item 4: S-5 through `runAdmitPath`, S-4 unchanged | `AdmissionPanel.test.ts` | HOLDS (section 2 below) |

**Can it be true in a case that is not a declaration from the offer?** Not by ordinary use.
- `options.identity` is set only by the offer's submit or by a refused form's submit. A submit from `refused` stays `refused` and holds no `resume`. `handlePick` and `reopenPath` send no identity.
- The dev-only `openPath` hook can make it true for the same path while the offer stands. That is also a declaration of that file, and it does no harm.
- Overlapping opens: the refused arm does not compare `cancelKey`, and main's does not either. The form shown then belongs to the refused run's own path and options, so it does no harm.

**Can a declaration from the offer reach the refused arm with it false?** Only if a second open overtakes it.
- The rendered offer implies `runAdmitPath`'s own test on the same state and path, so `resume` is set. The form never submits an empty declaration.
- The overtaking case: `binding_pick_file` and `binding_pick_project_folder` set no parent window. A picker left open before Declare was clicked could return a path while the declaration runs. A late refusal then shows no form.
- This needs timing inside one request, so it does not block (AUTONOMY section 31 (c)). I name it here.

**Is the form that stays usable?** Yes.
- Its submit is `admitPath(state.path, { ...state.options, identity })`. The path is the same, the CRS assertion is kept, and the carried-option line shows it.
- A second declaration runs from `refused` with `inFlight`. If it is refused with a code of no family, the first branch of `priorFamily` carries the identity family. A Cancel returns to the same refused state.
- The form is mounted anew after the first refusal, so what was picked in the offer is gone and the user picks or types again.

## 2. Row S-5: HOLDS

- **(i)** asserts `refused`, the identity family, and options equal to the assertion plus the declaration.
- **(ii)** asserts an `opening` that holds an admitted `resume` while in flight, then `refused` with a null family.
- **(iii)** asserts `refused` with a null family from `idle`.
- All three use `engine.query` through stub deps, as Amendment 22 item 4 says. There is no sleep, retry, longer timeout or skip.
- **The mutations bear on the two clauses.** By reading:
  - M-S5a (whole condition) must fail at (i).
  - M-S5b (declaration clause) must fail at (ii), because `resume` is held there.
  - M-S5c (`resume` clause) must fail at (iii), because the state is `opening` with a declaration.
  - The three dated lines at the test record exactly those failures and name their commit.
- **S-4 is unchanged.** The commit only appends after it.

## 3. The words: every ruled clause HOLDS

**ADV-2026-12-10-16 item 4, `KNOWN-LIMITATIONS.md` item 3 (two pairs)**
- "The offer stands until the next open": HOLDS. Any run leaves `admitted`. A dismissed picker, or an open dropped at Keep exporting, starts no run (ADV-2026-12-10-19 item 3).
- The next open is of another file or of a project and ends without opening it:
  - The file stays on the map: HOLDS. App's admitted dataset changes only through `handleAdmitted`, and `selectClosable` closes the old one only after that.
  - The offer is gone: HOLDS. `resume` is held for the same path only, and `identityDeclarationOffer` needs `admitted`.
  - This is so for cancelled, refused, `question` and `not_found`.
- Opening the file again brings the offer back: HOLDS. It is a new session-tier admission. If the file was opened under a CRS assertion, the assertion has to be made again first.
- The comment under the item: HOLDS.

**ADV-2026-12-10-16 item 5, the panel (two pairs)**
- The doc of `resume`: HOLDS, against the second branch of the first `setState` and the cancelled arm.
- The cancelled arm's comment: HOLDS. The arm compares `cancelKey`, and the old file was never closed.

**ADV-2026-12-10-19 item 1, the condition's comment**
- HOLDS. The first line of `nextFormFamily` returns null for `engine.crs_assertion_conflict` before it looks at the prior family.

**ADV-2026-12-10-19 item 2, `refusalGuidance` in `formatRefusal.ts`**
- A form already offered stays: HOLDS (`fromOffer`, `nextFormFamily`; the code starts no family).
- A file with one of the four characters is gone, or a folder is at its path: HOLDS (`partitioned_source_detail` in `engine/src/dataset.rs`).
- The text shows with the form: HOLDS. `RefusalBlock`'s `atOpen` withholds guidance for two other codes only.
- The form helps only once the file is back: HOLDS, because the same path is sent.

**The words of 50a6b0f5 still hold at H**
- Row AG4: HOLDS.
- The liveness comment: HOLDS. `admit_identity` refuses a missing name, a name nothing can address and a non-integer type before its scan.
- The D1 clause: HOLDS.
- The cite in `types.ts`: HOLDS. `SKP-V0.md` section 8 has the skp/0.15 entry, and it names both omissions.

I compared the pairs by eye. The byte comparison is the custodian's and the advisor's, by script.

## 4. The merge: HOLDS. The piece still does what its form says

| File | Both sides | Answer |
|---|---|---|
| `KNOWN-LIMITATIONS.md` | Main: items 20, 51, 61, 67 and new 85. Piece: item 3. | Agree. Items 20 and 85 say nothing the route contradicts. |
| `engine/src/error.rs` | Main: doc and Display of `IdentityOrdinalPartitionedUnsupported`. Piece: doc of the list on `IdentityUnusable`. | Different variants. The piece's fixture for the partitioned code equals main's Display at H. |
| `frontends/shell/MANUAL-WALKTHROUGH.md` | Main: AC12, AF2, AF3a. Piece: I4, I8, Part AG. | One Part AG; no row changed by both. |
| `frontends/shell/e2e/README.md` | Main: the store and other sections. Piece: its own section. | No meeting. |
| `frontends/shell/src/App.tsx` | Main: the not-applied mark. Piece: the `datasetOnMap` prop. | A declaration's admission goes through `handleAdmitted`, which also ends the mark. |
| `AdmissionPanel.tsx` | Main: `atOpen` on `RefusalBlock`. Piece: the route. | Right for a refused declaration too. |
| `RefusalBlock.test.tsx` | Main: new tests. Piece: two literals. | Three of main's recorded requests keep skp/0.14 (note 4). |
| `admitDataset.test.ts` | Main: the describe-failure tests. Piece: the literal. | All moved. `describeOpened`'s close also serves a declared open. |
| `formatRefusal.ts` | Main: text and comment of the partitioned case. Piece: comment lines in it. | Read together, the comment is true. |

Every other skp/0.14 left in the tree's .rs, .ts and .tsx files is a history note, or the version test's mutation line.

## 5. The constitution, for this change alone

- **docs/01, never block the canvas:** HOLDS. The second declaration has the same Cancel and liveness line.
- **docs/01, CRS is a type, no silent conversion:** HOLDS. The assertion is carried as given and shown. Nothing reprojects.
- **docs/01, no black boxes; auditable:** HOLDS. The refusal is shown whole, and the carried option is visible.
- **ADR-006:** HOLDS. An open's class is unchanged, and no step is recorded for it (`handleAdmitted`).
- **ADR-015 section 4:** HOLDS. A CRS conflict still gives no form.
- **ADR-016 section 3, Amendment 2, Notes 2026-11-23 and 2026-11-26:** HOLDS.
  - The identity is declared, never inferred.
  - The client invents no list when the refusal carries none, and nothing is ranked or preselected.
  - A partitioned path is admitted by no route; the form that stays does not change that.
- **docs/02 and docs/10:** HOLDS. The change crosses no module seam. The engine gives the code and the client decides what stays reachable.
- **docs/08:** no performance claim is made.
- **Section 9 of the form, items 1 to 18 as amended:** nothing on the list is met by this change.
  - Item 1: the 45th file was declared in Amendment 23 before its commit.
  - Item 2: `App.tsx` changes by the one prop.
  - Items 4 and 14: `fromOffer` reads `resume`, which `identityDeclarationOffer` decided. It is not a second decision site.
  - Item 5: no new shown string.
  - Items 7 to 9: no sleep, no edited assertion, and each mutation line names its commit.
  - Item 10: note 5.
  - Item 13: the offer's submit still passes `declarationOptions`.
  - Items 15 to 18: not touched.

**Does the condition belong in the panel?** Yes. Which form stays reachable is view state. Only `runAdmitPath` sees both the state before and the run's options. `nextFormFamily` stays a pure function of family and code. No ADR is missing.

## 6. The posture, the whole piece at H against main at 7214196d941ade8e09ee20a83d48757ef88f271c

- **(a) The security model of docs/09: the piece changes nothing.** I read docs/09 whole, the piece's file list and its patch. It adds no grant, credential, network access, socket, log or telemetry. `candidate_columns` is a subset of the column names `describe.schema` already gives. A declared name is still checked against the file's schema in `admit_identity`.
- **(b) How the data plane admits a consumer: the piece changes nothing.** I read ADR-019 whole, ADR-020 up to its Amendment 1, the file list and the patch. No file under `protocol/data-plane` is in the piece. In `kernel/src/skp.rs` it changes only `describe_dataset`'s new member and a comment. No ticket, token or origin rule changes.
- **(c) What the page may call: the piece changes nothing.** I read `capabilities/default.json`, the command list in `generate_handler!` and the file list. No file under `frontends/shell/src-tauri` is in the piece. The route uses the existing `open_dataset` and `describe`. The reply to `describe` has one more member, and the version literal moves.

## 7. Against `last/`

**Where I differ from the narrow read of abd8fd4d:** in no conclusion. I reached the same answers on the condition, on S-5, on the words and on the posture. In detail:
- It names six files that both sides changed. The list I was given has nine (`error.rs`, `admitDataset.test.ts` and `formatRefusal.ts` besides). Its own explanation is the choice among four merge bases, and I did not recompute one. All nine are sound.
- Its F-1 and F-2 are closed at H.
- It leaves the Keep exporting case to the advisor, who ruled on it (ADV-2026-12-10-19 item 3). I read the sentence as true.

**Is the evidence enough?** Yes, for this verdict. I have not seen the runs themselves, only the filed reports:
- **The narrow read at abd8fd4d:** host tests, the typecheck and the whole vitest run (1707 of 1707) green, and three of three mutations failing as predicted. By the custodian's script and the patch I read, H differs from abd8fd4d only in comment lines.
- **The words worker at H:** the typecheck and the admission tests (111) green.
- **The series of E-1 at H:** 12 of 12 steps. It shows the successful declaration through the real app. It does not reach the new condition.
- **The worker's Rust suites at abd8fd4d:** 1127 passed, 0 failed. No Rust line changed after that.

The new condition therefore rests on S-5 and its mutations at the level of `runAdmitPath`, and on reading. The form says so (Amendment 22 item 6, Amendment 24 item 9), so no claim goes beyond it. The reviewer's own runs at H are not part of my evidence.

## 8. Findings

None.

**Notes. No change is asked for.**
1. **Bound on "the form still there" (panel, `nextFormFamily`).** A declaration from the offer refused with `engine.crs_assertion_conflict` gives no form. One refused with `engine.crs_undeclared` or `engine.format_default_contradicted` gives the CRS form with the declaration carried. Each needs the file to have changed since the session open. The first is ruled and named in the comment; the second still leads on to the declaration.
2. **The hint in `IdentityDeclarationForm.tsx`.** It speaks of a column "not listed above" when no list is drawn. It is true there, and any empty list already shows it. It is a ruled string.
3. **S-5 (`AdmissionPanel.test.ts`).** It does not run a second declaration from the kept form, and the `!== null` half of the declaration clause has no case of its own. The older `runAdmitPath` tests cover the resubmit for other codes, and only the dev-only hook sends a null identity.
4. **`RefusalBlock.test.tsx`.** Three recorded requests from main still write skp/0.14. They only feed the console recorder, which by the narrow read compares no version.
5. **Records.** The 45th file was declared "with no class" where section 9 item 10 speaks of class 9; ADV-2026-12-10-19 item 4 rules it. Amendment 24 items 3 and 12 were written before this step; ADV-2026-12-10-23 item 3 already orders the references-only amendment that says so.

## Files read

**In D:/wt-data/idr-gate-1210/ref**
- Whole: `adv-16.md`, `adv-19.md`, `adv-23.md`, the three commit patches, `merge-abd8fd4d-remerge.patch` (a header with no content), `files-both-sides-changed.txt`, `main-side-of-those-files.patch`, `piece-against-main.numstat`.
- `piece-against-main.patch`: lines 1 to 512, 671 to 1530 and 2144 to 2380.
- `form.md`: lines 1 to 320, 575 to 614, 692 to 703, 840 to 859, 930 to 959, 1078 to 1097, 1250 to 1269 and 1571 to the end; the rest by search.
- `last/`, whole: `narrow-read-abd8fd4d.md`, `worker-report-s5.md`, `worker-report-words.md`, `series-e1.md`, `confirming-read-50a6b0f5.md`, `narrow-read-50a6b0f5.md`, `gate-architect-7fa66a68.md`. `gate-reviewer-7fa66a68.md` by search only.

**In D:/wt-data/idr-gate-1210/tree**
- Whole, under `frontends/shell/src/admission`: `AdmissionPanel.tsx`, `AdmissionPanel.test.ts`, `IdentityDeclarationForm.tsx`, `formatRefusal.ts`, `admitDataset.ts`.
- Whole, elsewhere: `docs/01_Principles.md`, `docs/09_Security_and_Privacy.md`, ADR-006, ADR-019, `frontends/shell/src-tauri/capabilities/default.json`.
- In part:
  - ADR-016: its Decision, and from Amendment 1 to the end.
  - ADR-020: up to its Amendment 1.
  - `engine/src/dataset.rs`: `open_inner`'s start, `partitioned_source_detail`, `admit_identity`, `run_identity_scan`.
  - `engine/src/error.rs`: the partitioned variant and its Display.
  - `frontends/shell/src/App.tsx`: `handleAdmitted`, `confirmOpen`, the close effect.
  - `frontends/shell/src-tauri/src/commands.rs`: the pickers.
  - `frontends/shell/src-tauri/src/lib.rs`: the command list.
- By search only: `kernel/src/skp.rs`, `RefusalBlock.tsx`, `RefusalBlock.test.tsx`, `workspaceState.ts`, `KNOWN-LIMITATIONS.md` and `MANUAL-WALKTHROUGH.md` beyond their patches, and the version literal across the tree.

**Not read:** the rest of the piece's patch (lines 513 to 670, and 1531 to 2143, which by the file list are mostly the conformance fixtures' literals); main's other changes; ADR-020 from its Amendment 1 on; ADR-015 itself (I rest on the code and the rulings for its section 4); any run log; CI.

## Departures from the brief

- A listing of `ref/` showed me the file names in `last/` before my answers to items 1 to 4 were written. I opened nothing there until they were.
- I opened the first files of `last/` in the same batch of calls as one last re-read of the panel. My answers to items 1 to 4 were already written in my notes by then, and none changed.
- My context was compacted once during the work. Items 1 to 4 were carried over in notes, and I re-read the panel, S-5 and the `formatRefusal.ts` comment afterwards.
- The harness put the main checkout's CLAUDE.md and memory notes in my context. I did not open them or anything else in that checkout.
- The second line of this report, with the branch and the commit, is asked for by my agent definition.

REPORT PATH: state/consults/gates/2026-12-10-identity-declaration-route-for-session-tier-build-gate-addendum-at-2c8463b1-architect.md

No call was refused.
