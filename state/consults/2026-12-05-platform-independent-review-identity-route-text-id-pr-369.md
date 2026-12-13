**A lead, not gate evidence:** the human's message of 2026-12-05, item 5, says of these reports that they are leads, not gate evidence.
*Custodian's filing note (2026-12-06): a Claude Platform session's report, filed as a consult under the human's message to the custodian and the advisor of 2026-12-05 (`state/directives/2026-12-05-the-humans-message-to-the-custodian-and-the-advisor-six-platform-runs-items-1-and-2-run-now-for-their-reports-only.md`, item 5) and the advisor's ruling ADV-2026-12-05-31, item 1 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-31-the-platform-reports-filed-now-the-two-nodes-close-on-their-reports-the-code-review-trial-runs-before-the-gates.md`); a reading and not Authority. Until the advisor has read it, no brief of a gate, a worker or a tester names it or carries a line of it (ADV-2026-12-05-31 item 2). Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-05/INDEPENDENT-REVIEW-IDENTITY-ROUTE-TEXT-ID-PR-369-2026-12-05.md` (11899 bytes, sha256 2afd1f4e8ed1ef2cf67eb4dcab3ba6a31723c541766b6401021529d82fdef779; modified 2026-12-05T19:01:07Z), named in that folder's INDEX.md (2872 bytes, sha256 3eef9e62783b0251b8e5929bb23dea1eeaa9b46cc6130cdd4aa920270b70adf7) as run 2: session sesn_01MkxoKd2iWZtFp3SB2HhFae, agent spatial-ide-indipendent-reviewer-agent (claude-fable-5-2, effort high), US$ 6.98, 743 s active, ended on end_turn. Main was at 710cfbc4 and release/v0.2 at 7402b645 when the runs started (INDEX.md); the commits it read are those its own first lines name. The file's own provenance paragraph comes first under its title; below the rule the file is unchanged, byte for byte, but for one span: in its line 7 the repository owner's account name is written `<owner>`, as this repository's records mask it, and the advisor is told; the size and sha256 above are of the file as received. It is a review of an open piece: by the human's item 6 and ADV-2026-12-05-31 item 2, the advisor reads it before that piece's merge check and rules what becomes a correction or a node. Its 13 rooted path:line cites all hold on main by my script's count, by line bounds; what they point to on main may differ from the commits it read.*

---

# Independent review of the identity route, text-id and open #369, 2026-12-05 (Cowork chat)

Provenance. An independent agent on the Claude Platform (claude-fable-5-2, effort high; agent `spatial-ide-indipendent-reviewer-agent` version 3, the agent's own system prompt) cloned the public repository in a fresh cloud sandbox and worked at the commits its first lines name (main was 710cfbc4 when the run started). It changed nothing outside its sandbox, pushed nothing, opened nothing. The Cowork chat started the session (sesn_01MkxoKd2iWZtFp3SB2HhFae) through the platform API at 2026-12-05T18:23Z at the human's request and fetched the agent's one final message verbatim; nothing below the rule is edited. The session ended on `end_turn`: cost US$6.98 of a US$28.00 limit, 743 active seconds. The request is in `REQUESTS.md` (run 2). The report below the rule: 10887 bytes, sha256 84ff3bac735a313118ac735d7d189bbbd57b7d7e18f7561f19e959c2353e5b9d. It is a reading and a lead, not a gate and not a ruling.

---

**<owner>/spatial-ide — (1) identity route, no PR, `50a6b0f5` over base `e9bd2483`; (2) text-id, no PR, `aac98c7a` over base `83812fd5`; (3) PR #369, `f7770e1a` over base `2df8b4ae`.**

Nothing blocks on Correctness in any of the three. One Evidence finding on text-id (a wire-document sentence the code contradicts, words only) and one stale cite carried through text-id and #369 need fixing before merge. Nothing was built or run; every finding is by reading unless marked suspected.

## 1. Identity route — `50a6b0f5`, base `e9bd2483`

**Correctness:** none found.

**Evidence:** none found.

**Documentation:** none found in what I read (see Gaps).

**Notes**
- `frontends/shell/src/admission/AdmissionPanel.tsx:53-56`, `:185-193` and the refused arm of `runAdmitPath`. A declared open refused with a code outside the identity and CRS families leaves the panel `refused` with no form and no offer, while the session-tier dataset stays on the map. This is because the prior state is `opening`, so `nextFormFamily(null, code)` gives null, and the offer needs `admitted`. Case: the file is moved after the session open, then a column is declared. The form's "with the form still there" holds only for `engine.identity_unusable`. Logic confirmed by reading; which code a missing file gives was not traced.
- `AdmissionPanel.tsx:191`. S-1 has no case for `candidate_columns` null or absent on a session-ordinal identity. Removing that line passes S-1, S-4 and T-1 at runtime; only the typecheck catches it, and the form declares vitest at P0 as run without the typecheck.
- `AdmissionPanel.tsx:296`. Opening the same session-tier file again and cancelling now returns to the admitted state with no "Open cancelled" note (before: idle with the note). The form's §2 item 4 (d) allows it.

**Changed tests (f)**

| Test | Before | After | Allowed by |
|---|---|---|---|
| `engine/src/identity.rs` W-1 (renamed) | list is `[big_signed, big_unsigned]`, "no Int32" | list is `[big_signed, small_signed, big_unsigned]` | Amendment 5 item 9, by name |
| `AdmissionPanel.test.ts`, two `admitted` literals | — | gain `path`, `options` (setup) | §5, by name |
| `candidateColumns.test.ts` | — | test name only | Amendment 5 item 8 |
| `fixtures.test.ts`, exact keys of `describe.identity` | 7 keys | 8, with `candidate_columns` | follows §2 item 1; not named in §5 |
| `skp_version_is_skp_0_14` | literal 0.14 | renamed, literal 0.15 | §2 item 1 |
| partitioned-refusal fixture message | old text | equals the engine Display at `engine/src/error.rs:391-397` (checked) | Amendment 5 item 11 |
| literal bumps in four shell tests and `protocol/skp/tests/fixtures.rs` | 0.14 | 0.15 | value only |

No existing e2e step or kernel test assertion is edited.

## 2. Text-id — `aac98c7a`, base `83812fd5`

**Correctness:** none found.

**Evidence**
- `protocol/skp/SKP-V0.md:103` and `protocol/skp/src/v0/commands.rs:236-239` say `describe.identity.candidate_columns` is the same list, from the same function and in the same order, as the refusal's field. `engine/src/dataset.rs:2203-2206` removes `id` from it on a set-aside open.
  - Case: a file with a repeated integer `id` and an integer `parcel_key`. The refusal carries `id,parcel_key`; describe after the choice carries `["parcel_key"]`.
  - The next paragraph of `SKP-V0.md` (`set_aside_column`) says the right thing, so the two contradict. The `skp/0.16` entry in §8 does not record the difference.
  - Words only, no code change. Replacement for the sentence at `:103`: "It comes from the same engine function, in the same order, as the list `engine.identity_unusable` carries in its `candidate_columns` field; on an open made by `set_aside_file_id` the column `id` is left out of it."
  - Clause check: same function and order, `dataset.rs:2203`; `id` left out, `:2205`. The same clause is needed in the `commands.rs` doc and the `skp/0.16` entry. I did not establish whose words the §1 paragraph is.

**Documentation**
- `KNOWN-LIMITATIONS.md:68` cites `engine/src/error.rs:376-380` as the `IdentityUnusable` Display arm. At this commit the arm is 380-384; 376-379 are the `LodRefused` arm. The identity route had moved these cites to names; this piece puts line numbers back.

**Notes**
- (b) By reading, the choice reaches no later open:
  - `handlePick` and `openPath` start with fresh options, and `runAdmitPath` sends its own `options`, never the prior state's.
  - `declarationOptions` (`:200`), `refusedDeclarationOptions` (`:207`) and `reopenRetryOptions` (`:247`) drop it.
  - The kernel reads it from the request only (`kernel/src/project/mod.rs`, `kernel/src/skp.rs` `open_under`).
  - A page reload loses it; no `localStorage` use touches admission.
  - The one deliberate carry is the CRS resubmit at `AdmissionPanel.tsx:708`, shown by S-5.
  - No test opens the same refused file again after a chosen open and asserts the second request carries `set_aside_file_id: false`. I would add that at `runAdmitPath`.
- `frontends/shell/e2e/admission-remediation.mjs:55`. The whole suite, every existing step included, now runs on a scratch `LOCALAPPDATA`. That store is removed at `:1178` while a launched app is reported as left running (`:1184`). Suspected: a later suite that attaches runs against a deleted store.
- `kernel/src/dataset_ref.rs:338`. `check` compares only a recorded declaration, so a project saved under `file:id` and reopened by the choice shows no `identity` entry in `check.admission`. Only the observed-change components differ. This predates the piece for keyless files; the piece extends it to files with an `id`.
- An integer `id` holding a null is refused with the detail "at least two features share an identity" (`count(DISTINCT)` skips nulls). The choice is then offered and works. This predates the piece.

**Changed tests (f)**

| Test | Before | After | Allowed by |
|---|---|---|---|
| `engine/tests/identity.rs:242` | detail contains `synthesized` | contains `no stable identity` | Amendment 4 item 1, by name |
| e2e `STRING_ID_MESSAGE` (two suites), `DUPKEY_MESSAGE` | old engine text | shortened engine text | Amendments 2 item 3 and 3 item 5 |
| e2e `console.mjs` ECHO', `renderTruth.test.ts`, `fixtures.test.ts` key sets | 5 request keys; 8 identity keys | plus `set_aside_file_id`; plus `set_aside_column` | the wire change (C1) |
| `the_open_project_closed_sets_refuse_any_other_value` | four keys must be present | five | the wire change |
| about 20 kernel test files, kernel and engine unit tests | — | `set_aside_file_id: false`, a fifth `open_project` argument (setup) | §7 |
| `client.test.ts`, `admitDataset.test.ts` request shapes; version test | 0.15 | member added; 0.16 | the wire change |

`kernel/tests/project_reopen.rs` was read hunk by hunk: arguments only.

## 3. Reopen — PR #369, `f7770e1a`, base `2df8b4ae`

**Correctness:** none found.
- The gate at `AdmissionPanel.tsx:229` fails closed on an absent field.
- `shownText` leaves `file:id` intact at a reopen.
- Every engine site takes the value from `source.as_envelope_value()`.
- The kernel passes it through unchanged.

**Evidence:** none found.

**Documentation**
- `KNOWN-LIMITATIONS.md:68` is made further stale by this piece's own edits and is not in its diff. The Display arm is now at `engine/src/error.rs:388`, so the cited 376-380 are other arms. `admit_column_type` starts at `engine/src/identity.rs:372` and, by diff arithmetic, ends two lines past the cited 392.

**Notes**
- `f7770e1a` does not contain text-id's final head. `8acd4015`, `4fa563aa`, `aac98c7a` and the route's `50a6b0f5` are missing. Its `TEXTID'` is the earlier version (`admission-remediation.mjs:654`, `choose(stepId)` with no wait for the close). Both sides edit that file and `e2e/README.md`. Any E-R1 run at this head ran behind that earlier step; run the suite again after the merge.
- `protocol/skp/tests/data/v0-error-identity_unusable-with-candidates.json` now pairs `identity_source: "file:id"` with the detail "the file has no such column, and no identity mapping was declared". No engine site produces that text at this commit. S-R2 uses only its code, `column` and `identity_source`; the real-shape proof is K-R1 and K-R2.
- §4 says T-11 in `App.reopen.test.tsx` gains the field. The file is not in the diff; its only `identity_unusable` use is a code list at `:415`. Not read further.
- `TEXTID-C1` (3) and (5) read the refusal block with no wait for render. Suspected false red only: the "no choice" check at (5) follows positive reads of the same block.

**Changed tests (f):** all setup or literal.
- `ID_REFUSAL` gains the field (§4 by name).
- One engine destructure gains `..`.
- In-module tests pass `&IdSource::File`.
- The version test moves to 0.17.

## Across the three

- **(a) Identity.**
  - Publish refuses on one predicate (`kernel/src/publish/mod.rs:518`); a set-aside open is `SessionOrdinal`.
  - A save records `identity: null`.
  - The file's own `id` cannot be projected (`engine/src/attributes.rs:468`) or filtered (the new alias arm).
  - Stream SQL names the source column.
  - I found no selection-export path by file name and did not trace shell selection.
- **(c) Candidates.**
  - Offer and admission read one private predicate with eight widths.
  - Nulls and duplicates are judged only by the scan at declaration.
  - The partitioned refusal precedes identity.
- **(d) Wire.**
  - The Rust host always serializes both new reply keys.
  - Nothing refuses a reply that omits them on read (plain `Option`, the repo's own recorded gap).
  - The shell mirrors are optional, as ruled.
- **(e) Files that opened with their own identity.** With `set_aside_file_id` false, `admit_identity` is unchanged in logic. What changes is two refusal messages and wider candidate lists.

## What I would run

- `cargo test -p spatial-engine --lib identity`, plus the four engine test files the three pieces touch.
- Kernel: `skp_admission_remediation`, `text_id_set_aside_not_saved_or_published`, `publish_identity_tier`, `text_id_reopen_recorded_declaration`, `project_reopen`.
- `spatial-skp` with conformance.
- The shell's `npm run verify`, with the typecheck.
- `e2e:admission`, once launched and once attached, at each head and at #369 merged with `aac98c7a`.
- Two mutations of mine: drop the `id` filter at `dataset.rs:2205`; have `runAdmitPath` send the prior state's options.

## Gaps

Not read or checked:
- the rulings under `state/directives/` (only the forms' accounts of them);
- ADR-016 Amendments 2 and 3 and the byte comparisons;
- the walkthrough Parts and e2e README sections;
- conformance fixtures row by row;
- the bodies of the engine N- tests;
- `App.tsx` admission handlers;
- text-id form Amendments 8-35 and the reopen form's Amendments 2-14.

The form amendments I did read name gate verdicts in their headings. I opened no gate file and no PR comment.
