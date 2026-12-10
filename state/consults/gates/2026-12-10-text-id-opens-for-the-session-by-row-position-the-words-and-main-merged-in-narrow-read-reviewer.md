# Text-id: the reviewer's narrow read of the words, of main merged in and of three literals, at 13ef1a77: holds, no finding

*Filed by the custodian. The narrow read by the reviewer (Opus) of the three commits after both build gates: the ruled words, main merged in, three literals (ADV-2026-12-10-26 item 8, ADV-2026-12-10-28); by the facts script its first call was at 2026-12-10T17:50:40.624Z and its last at 2026-12-10T18:52:54.694Z, on claude-opus-5-5 alone, its calls Bash 171, SubagentHandback 1; the 84 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T18:53:51Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (18250 bytes, sha256 1afa2c475fd99e0477a81b5a0b3eca66f1ebe94059045912b8f17765e9d6682d). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*The custodian's check: the logs give the figures of the report for the engine tests and for M-28, and the size is git's. A narrow read gets no gate-log row. Its observation 1 is a comment that is true as it stands; nothing is changed for it.*

---

NARROW READ OF 13ef1a778b8b496f4624cf1d09a6dbd6560ac9bb: HOLDS; M-28 as predicted; the verdicts at aac98c7a carry forward: yes; anything neither piece does alone: no; posture: changes nothing in (a), (b), (c); findings: 0, of which before the merge: 0
cut/text-id-opens-for-the-session-by-row-position @ 13ef1a778b8b496f4624cf1d09a6dbd6560ac9bb

Correctness: PASS. Evidence: PASS; the E-1 run at this head is still to come. Documentation: no finding; three observations are listed after item 12.

"The choice" is the offer to open a file, whose own `id` cannot serve, for this session by row position.

## 1. The eleven pairs

By my script (n-08-pairs.mjs, output n-09-pairs.txt):
- At aac98c7a each Old stands once and no New stands.
- At 6bc36d2f and at HEAD each New stands once. Nine Olds are gone. The Olds of 1e and 1g remain only as part of their own New.
- The seven files of words at 6bc36d2f equal aac98c7a with the pairs applied. The eighth file of the commit is the test.
- **D-1: I find no difference.** Main's insertion is in the second comment of item 3, the one under the "On `main`" paragraph. D-1's comment is the one above it.

| Pair | Clause | Borne out by | Result |
|---|---|---|---|
| 1a, 1c, 1d | Left out of the list: a name with a comma, a name nothing can address | `candidate_identity_columns` (engine/src/identity.rs): `not_addressable_for_field`, then the comma filter | HOLDS |
| 1a, 1c, 1d, 1f, 1g | On an open by the choice, the file's own `id` is left out too | `set_aside_outcome` (engine/src/dataset.rs) filters `ID_COLUMN`; `describe_dataset` (kernel/src/skp.rs) carries that list | HOLDS |
| 1a, 1c | Schema order, unranked, may be empty | `candidate_identity_columns` walks the schema's fields and sorts nothing | HOLDS |
| 1b | The same list as the refusal's, less `id` on such an open | Every `IdentityUnusable` in `admit_identity` uses the same function, with no filter on `id` | HOLDS |
| 1e | The refusal's list may hold `id` | An integer `id` refused for its values is of an admitted type, so it is in that list | HOLDS |
| F-2 | Tests of text_id_set_aside_session_tier.rs call the accessor | That file calls `candidate_columns()` at six places | HOLDS |
| D-1 | The two symbols and what they hold | `admit_column_type` (identity.rs); `IdentityUnusable`'s `Display` arm (error.rs) | HOLDS |
| N-2 | The suite tries to remove its folder, names it if it cannot, and leaves the app running | admission-remediation.mjs: `rmSync` on `SCRATCH_STORE` with a catch that names the folder; no call stops the app | HOLDS |
| N-2, F-1 | An attached run uses that app's own store, and (d) adds a project to it | An attach launches nothing, and (d) saves in the attached app | HOLDS |

With main's new lib.mjs, `storeForLaunch` keeps a folder whose name begins `spatial-`, so the suite's `spatial-textid-store-` folder is still the app's store. An attach now needs `SPATIAL_E2E_OWN_STORE=1` or the starting suite's word. The sentences stay true of the runs that do attach.

## 2. S-T10 and M-28

- **At HEAD:** green, in the whole vitest run.
- **Under M-28 alone:** 1 failed, 48 passed. The failing line, verbatim: `AssertionError: expected { setAsideFileId: true } to deeply equal {}`
- It fails at `expect(admit.mock.calls[0][2]).toEqual({});`, **which is the predicted assertion**.
- My mutation merges the prior options for an admitted and for a refused prior state. The worker's did so for an admitted one only. The result is the same.

## 3. The merge

**Files.** The diff from 3aefa460 to 515431e8 names the three expected files only. The sha256 and byte count of each match resolution.txt. RefusalBlock.test.tsx matches it at 13ef1a77.

**The three resolutions:**
- engine/src/dataset.rs: both tests are kept, the branch's first, with the closing line and an empty line between them (ADV-28 item 1).
- AdmissionPanel.test.ts: S-T1 to S-T10 come first, then S-5 (item 2).
- KNOWN-LIMITATIONS.md: the branch's two lines with main's two insertions (item 3).

**Code lines.** There is no code line that neither parent holds, and none a parent added that is gone. My script read 1290 files against three merge bases. It names only the two KNOWN-LIMITATIONS lines, which are words.

**Merge bases.** `merge-base --all` gives three: 50a6b0f5, 50c7c331 and 0922c90a. resolution.txt names only the first. This changes nothing found here.

**Regions git merged alone:**

| File | What I found |
|---|---|
| AdmissionPanel.tsx | Main's `fromOffer` condition beside the branch's option builders. Each does what its form says (item 4) |
| App.tsx | Equals main's; the piece has no diff there |
| kernel/src/project/mod.rs | Equals the branch's; the choice is passed to the open and not recorded |
| e2e/README.md | The piece's section is whole; main's store section says a `spatial-` folder is kept, which fits it |
| e2e/console.mjs | The piece changes the key set in `ECHO'`; main changes `MEASURE'`, `REGRESS'` and the import. They do not touch |
| MANUAL-WALKTHROUGH.md | Main changes U10, AF2 and AF3a; the piece changes I4 and adds Part AH |
| RefusalBlock.test.tsx | Main's tests for an open beside the piece's lines; green |

**Standing twice:** the row id P1 and the headings of Parts P and L repeat. Each does so on both parents as well. No KNOWN-LIMITATIONS item number repeats.

**Wire version:** every place that must name 0.16 does: `SKP_VERSION` in protocol/skp, types.ts and the fixtures. The skp/0.15 mentions left are history or "from" statements.

## 4. `runAdmitPath` as merged

**Can the form that stays after a refused declaration carry the choice? No.**
- `declarationOptions` and `refusedDeclarationOptions` both drop `setAsideFileId`.
- `rowPositionOptions` drops `identity`.
- `rowPositionOffer` is null when an identity is set.
- I followed the picker, the CRS form, the refused identity form, the offer, the choice, the project picker, the re-link, the question's two answers and the dev hooks. None sends both.

**A declaration from the offer, on a file opened by the choice, is refused.** In every case the file stays on the map.

| Refusal | What the user sees |
|---|---|
| `engine.identity_unusable` (starts its own form) | The refusal and the identity form with the refusal's list; no choice |
| `engine.crs_undeclared` (starts its own form) | The CRS form, with the declaration in its options |
| `engine.query` (starts none) | The identity form stays, with free text and no list; no choice |
| `engine.crs_assertion_conflict` | No form |

- This is what the route's form says: its section 1, and Amendment 22 with ADV-2026-12-10-16 item 2. The last row is the exception that the code names.
- The piece's form says such a file is offered the declaration in the same way, and that holds.

**Row S-5 and the piece's tests pass together.** At HEAD all 49 tests of AdmissionPanel.test.ts are green in the whole run.

## 5. The engine as merged

**`admit_identity` still does what the form says.** The choice refuses a declaration beside it and refuses a file with no `id`. Otherwise it runs the native path, whose scan now goes through `read_parquet_file_only`, and gives the answer to `set_aside_outcome`.

**These engine tests pass together:**
- text_id_set_aside_session_tier.rs:
  - `file_a_text_id_with_no_integer_column_opens_on_the_session_tier_when_set_aside`
  - `file_b_set_aside_opens_by_row_position_and_lists_parcel_key`
  - `a_repeating_integer_id_is_scanned_again_then_set_aside`
  - `a_negative_integer_id_is_set_aside_after_its_scan`
  - `the_set_aside_is_refused_by_name_for_a_file_with_no_id_column`
  - `the_set_aside_is_refused_by_name_when_the_id_serves`
  - `a_set_aside_with_a_declared_column_is_refused_before_any_scan`
  - `a_predicate_naming_id_on_a_set_aside_open_is_refused_as_ambiguous`
- The piece's others: `the_set_aside_scan_counts_are_exact`, `a_set_aside_passes_cancelled_and_query_through_unchanged`.
- Main's: `the_footer_and_the_schema_probe_must_agree_on_the_column_count`, `the_engine_source_reads_a_users_file_through_one_spelling`.

**The choice on a folder or a pattern.**
- The first refusal is `engine.identity_ordinal_partitioned_unsupported`. It comes from `partitioned_source_detail`, called in `open_inner` before `admit_identity`.
- The app does not offer the choice there, because `rowPositionOffer` needs `engine.identity_unusable`.
- The piece's form says both (section 2, and row S-T1). The file-only form changes neither the check nor its order.

## 6. "opening the file again brings the offer back"

- **A file with no `id`: holds at once.** A plain open admits it, and the offer is back.
- **A file opened by the choice: holds once the choice is made again.** The plain open is refused and asks. After the click the offer is back. The paragraph says so later: opening the file again "refuses the column and asks again" (verbatim words). This is ADV-28 item 4's reading, and the code bears it out.

**The rest of the paragraph:**

| Clause | Borne out by | Result |
|---|---|---|
| No `id` and no mapping: opens by row position, and the summary says so | `admit_identity`'s no-field arm; `session_statement` | HOLDS |
| Never saved or published | `mapped_column` (kernel/src/dataset_ref.rs) gives none for this tier; `SessionIdentityNotPublishable` | HOLDS |
| The only two cases | `new_session_ordinal` and `new_session_ordinal_set_aside` have one product caller each | HOLDS |
| Offered beside the Open buttons, until the next open | `identityDeclarationOffer`. A cancelled open of the same file returns to the offer, which the clause does not deny | HOLDS |
| Another file or a project that does not open: the file stays without the offer | `runAdmitPath` leaves `admitted` without `resume` | HOLDS |
| Declaring clears the filter and the selection and ends Colour by | `admitAndResetStaleUiState`; the workspace's `resource.admitted` | HOLDS |
| The next save asks for a folder | `createProjectSaver` keeps the folder by dataset handle, and a new open has a new handle | HOLDS |
| A project's reopen is not offered the declaration | `identityDeclarationOffer` returns null for `options.reopen` | HOLDS |
| `id` still refused, then the choice offered; the summary says you chose | `rowPositionOffer`; `setAsideChoiceLine` | HOLDS |
| `id` cannot be filtered on or projected | `identity_alias_ambiguity`; the `ID_COLUMN` arms in attributes.rs | HOLDS |
| Nothing of the choice is saved; asks again | S-T10; the piece's project file holds no member for it | HOLDS |
| A file opened by the choice is offered the declaration | The offer's rule does not look at the choice | HOLDS |

**The comment holds.** "the two sentences on how long the offer stands" is the right count; ADV-28 item 3 calls the insertion three sentences. Its "three sentences" on the choice is right too, and both symbols exist. I checked the attributions only against the rulings I was given.

## 7. The three literals

The commit changes the three and nothing else. No assertion reads them: the test finds its Console rows by command and refusal code, and asserts on the guidance element.

## 8. Section 22 of AUTONOMY.md

| Commit | Changes a claim of the form? | Changes the evidence a verdict rests on? | Reason |
|---|---|---|---|
| 6bc36d2f | No | No | Product files change in comments only. The words bring documents to what the code already did. S-T10 adds evidence and replaces none |
| 515431e8 | No | No | It brings in main's code whole. That touches code under the piece's tests, so file class alone does not settle it. I read the touched places and ran the engine and shell tests again, and they are green |
| 13ef1a77 | No | No | Test data that no assertion reads |

**The verdicts at aac98c7a carry forward to HEAD: yes.**

## 9. Does the merged code do anything that neither piece does alone?

**No.** The nearest cases:
- **The form that stays after a refused declaration, on a file opened by the choice.** This is the route's rule for every directly opened session-tier file. The piece says such a file is offered the declaration in the same way.
- **A file under a folder named `id=<value>`.** Main's reads no longer give it the folder's `id`. With no `id` of its own it opens plainly on the session tier, as on main. With its own `id`, the choice sets aside the file's column, as the form says.
- **A saved filter that names `id`, on a project reopened by the choice.** The piece refuses the filter, and main's mark says it is not applied to the map, as for any refused filter.

## 10. The posture, for the three commits

- (a) What docs/09_Security_and_Privacy.md covers: **changes nothing.**
- (b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing.** The piece has no diff in protocol/data-plane.
- (c) What the page is allowed to call: **changes nothing.** The piece has no diff against main under src-tauri, the capabilities file included. The wire member `set_aside_file_id` already stood at aac98c7a.

## 11. The suite that E-1 runs

- **admission-remediation.mjs:** one comment line changed since aac98c7a (pair F-1). No step and no assertion changed.
- **What it drives:**
  - lib.mjs: the store of a launch, and the refusal to attach;
  - AdmissionPanel.tsx (`fromOffer`), RefusalBlock and ConsolePanel (guidance at an open), App.tsx (the not-applied mark), the stream manager;
  - the engine's reads, cancel and stream.
- **Do the recorded mutation runs still stand? Yes.** The changed lines of M-d, M-a and M-25 each stand once at HEAD, found by hash. The assertions they fail at are unchanged, and nothing main brought is on their path to them.
- The coming E-1 run is the first of `TEXTID'` with the new lib.mjs.

## 12. The size

85 files changed, 2515 insertions, 231 deletions.

## Findings

None.

**Observations. No fix is asked for.**
1. **frontends/shell/src/admission/formatRefusal.ts, `refusalGuidance`, the comment at `engine.identity_ordinal_partitioned_unsupported`.**
   - It names two runs after which a form already offered stays. The click of the choice on a direct open is a third.
   - It needs the file to go, or a folder to take its place, between the refusal and the click. What the comment says is true, so I do not call it a finding.
   - If the comment is touched anyway:
```
Old:
      // gone, or a folder is at the file's path, by the time a declaration from the session-tier offer
      // or a form's submit runs, this text shows with the identity form, or with the form that was
      // submitted, and that form helps only once the file is back at its path.
New:
      // gone, or a folder is at the file's path, by the time a declaration from the session-tier offer,
      // the choice to open by row position on a direct open, or a form's submit runs, this text shows
      // with the identity form, or with the form that was submitted, and that form helps only once the
      // file is back at its path.
```
2. **RefusalBlock.test.tsx:** the three request records now say skp/0.16 but carry no `set_aside_file_id`, which a real 0.16 request always has. Nothing in the test reads the request's members.
3. **resolution.txt** names one merge base of three (item 3).

## Against the workers' reports

I wrote my answers to n-14 and n-18 before opening them. Nothing of substance differs.
- Their size at the merge tree, 2512 and 228, is mine less the three literals.
- Their vitest count at that tree, 1723, is mine at HEAD.
- Their M-28 was written differently and failed with the same line.
- I did not run the kernel, protocol or shell host tests. The worker reports `cargo test` at the merge tree: 1203 passed, 0 failed, 69 ignored. 13ef1a77 changes no Rust.

## Runs

Logs are in D:/wt-data/textid-nr-1210/rv. Each ran once, in its own hold, released after.

| Command | Exit | Result | Logs |
|---|---|---|---|
| `./node_modules/.bin/tsc --noEmit` | 0 | no output | n-01-tsc.log, m-01-hold.txt |
| `./node_modules/.bin/vitest run` | 0 | 135 files, 1723 tests passed | n-02-vitest.log, m-02-hold.txt |
| `cargo test --locked -p spatial-engine` | 0 | 536 passed, 0 failed, 20 ignored | n-07-cargo-engine.log, m-03-hold.txt |
| `./node_modules/.bin/vitest run src/admission/AdmissionPanel.test.ts` under M-28 | 1, as expected | 1 failed, 48 passed | n-17-m28.log, m-04-hold.txt |

**Mutation.** M-28 only, applied by n-15-m28.mjs, which refuses unless its anchor stands once. It was reverted with `git apply -R` of n-16-m28.patch (exit 0), and the porcelain was empty after.

**End state.** HEAD is 13ef1a778b8b496f4624cf1d09a6dbd6560ac9bb, which is also the branch's head on origin. The porcelain is empty, and nothing of mine is running.

**Disk, free MB.** Start: C 46777, D 71687. End: C 46742, D 63701.

## What I read

- **ref/:**
  - adv-28.md, resolution.txt and section 22 of autonomy.md, whole, but for the ends of two long lines of resolution.txt;
  - form.md: Amendment 37, section 2 and the rows named here;
  - route-form.md: sections 1 and 2, and Amendment 22 with its closing items;
  - file-only-form.md: sections 1 and 2, the rest by search;
  - adv-16.md, adv-26.md, read.md and words.patch, for the items they bear on;
  - both reports in last/. The ends of a few long lines were cut off in my view.
- **Checkout:**
  - docs/09 whole; ADR-019 whole; ADR-020 up to its Amendment 1, the rest by headings;
  - capabilities/default.json;
  - `runAdmitPath` and the option builders whole;
  - the named symbols of the engine, kernel and shell, the step `TEXTID'`, and the store part of lib.mjs.
- **Not read:** the rest of ADR-020, the unnamed parts of the forms, and main's own pieces beyond what the merge touches.

## Departures

- Several git reads ran as `cd D:/wt/textid` followed by plain `git`, without `-C`.
- Two scratch files, n-13-A.tmp and n-13-B.tmp, were overwritten inside one comparison loop.
- Small files in rv were written by heredoc. No hold line held one.
- M-28 ran against the whole test file, not the one test.
- One long output was saved by the harness outside my folder. I read only its preview and wrote the comparison again as n-12-piece-diff-compare.txt.

REPORT PATH: state/consults/gates/2026-12-10-text-id-opens-for-the-session-by-row-position-the-words-and-main-merged-in-narrow-read-reviewer.md

No call was refused.
