# Text-id: the confirming read of the platform review at aac98c7a: all six leads are true, five are faults, none of them in what the piece does

*Filed by the custodian. The report of the reviewer (Opus) on the confirming read that ADV-2026-12-05-40 items 3 to 5 ask, made when text-id takes its place in the merge order; by the facts script its first call was at 2026-12-10T13:03:50.453Z and its last at 2026-12-10T13:12:03.268Z, on claude-opus-5-5 alone, its calls Bash 145, SubagentHandback 1; the 71 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T13:13:16Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (24840 bytes, sha256 9dd04841439e5c06707d095ed980121ba4c3ce5e35ae639c7b85ecfa40da8203). One change by script, and no other: each of its 2 cites of a path under a top-level folder followed by a colon and a line is written as the path, a comma and the line. That change touches the Old block of check 2, which is therefore exact only in the saved message and at the head. The facts script counts most calls twice (ledger 1210k).*

*A confirming read gives no verdict and takes no gate-log row. Nothing is committed from it before the advisor has ruled on its words.*

---

CONFIRMING READ aac98c7a: TRUE E-1, D-1, N-1, N-2, N-3, N-4; FALSE none; NOT ESTABLISHED none; FAULTS E-1, D-1, N-1, N-2, N-4
cut/text-id-opens-for-the-session-by-row-position @ aac98c7a7381588874d9500be9945b487f4674fb

None of the five faults is in this piece's behaviour. E-1 and D-1 are words, N-1 is a missing test, N-2 is the test rig, and N-4 is an engine message older than the piece. All was established by reading; nothing was built or run. Old blocks are verbatim. A script found each Old exactly once at this head. New blocks and all other text are mine.

## Check 1. E-1: the words on `candidate_columns`

**The code, both ways**
- **The refusal.** `admit_identity` (engine/src/dataset.rs) and `admit_column_type` (engine/src/identity.rs) fill every `IdentityUnusable` with `candidate_identity_columns(schema)` whole. That is every admitted integer column in schema order, less a name that holds a comma and a name nothing can address. An integer `id` is in it. `error_of` (kernel/src/skp.rs) joins it with commas.
- **`describe` after the choice.** `set_aside_outcome` (engine/src/dataset.rs) calls the same function, then filters out `ID_COLUMN`. `describe_dataset` (kernel/src/skp.rs) carries the result as the engine gives it.

**Values for a repeated integer `id` and an integer `parcel_key`, in that schema order**

| Place | Value |
|---|---|
| Refusal, field `candidate_columns` | `id,parcel_key` |
| `describe.identity.candidate_columns` after the choice | `["parcel_key"]` |
| `describe.identity.set_aside_column` | `"id"` |

For a text `id` the two lists are equal, because `id` never qualifies by its type.

Tests pin each half, on files without a `parcel_key`:
- `a_duplicate_id_column_is_refused_rather_than_admitted_as_identity` (engine/tests/identity.rs): `id` is in the refusal's list.
- `a_repeating_integer_id_is_scanned_again_then_set_aside` (engine/tests/text_id_set_aside_session_tier.rs): `id` is not in the list after the choice.

**Sentence by sentence**

| Place | Sentence (paraphrase) | At this head |
|---|---|---|
| SKP-V0.md section 1, `identity.candidate_columns` | 1: every admitted column, less two kinds left out | **Untrue** for a chosen open with an integer `id`: a third column is left out. The review does not name this sentence. |
| same | 2: null on native or mapped, key always present | True |
| same | 3: the same list the refusal carries | **Untrue** in the same case |
| same | 4: names what may be declared, recommends nothing | True |
| SKP-V0.md section 1, `identity.set_aside_column` | all four sentences | True. The last one contradicts sentences 1 and 3 above. |
| SKP-V0.md section 8, skp/0.16 entry | members, code, three facts, two messages | True. "The other members are as at skp/0.15" is true of shape, but the entry does not say that the list leaves `id` out on a chosen open. An omission. |
| SKP-V0.md section 8, skp/0.15 entry | same function, same order; two kinds stay out | True of its version; a dated entry, no edit needed |
| protocol/skp/src/v0/commands.rs, `IdentityInfo::candidate_columns` | the engine's list, same function and same order | True clause by clause; it does not say "the same list". Incomplete. The review reads too much into it. |
| frontends/shell/src/skp/types.ts, `IdentityInfo.candidate_columns` | the same enumeration as sentence 1 | **Untrue** in the same case |
| engine/src/identity.rs, doc of the accessor `DatasetIdentity::candidate_columns` | the refusal carries the same list | **Untrue** in the same case |
| engine/src/identity.rs, doc of the field `candidate_columns` | the file's integer columns of every width | **Untrue** in the same case. It already left out the comma and unaddressable exclusions. |
| docs/adr/ADR-016, Amendment 2 and the Note 2026-11-26 | the same list | Superseded by Amendment 3 (Decision 3 and its last consequence), which states it right. Append-only; no change needed. |

**Search terms** (case-insensitive)
- `candidate_columns`, `candidate columns`, `candidateColumns`, `candidate_key_columns`, outside state, governance and spikes.
- Then `same list`, `the list the refusal`, `same engine function`, `list a file with no`, `the refusal carries the`, `candidate list`.

**Whose words**
- Sentence 3 and the base of sentence 1 are the identity route's build worker's (commit 8db7a6ed).
- The "less the columns" span of sentence 1 is one of that route's build gates' own words (commit 7fa66a68, under ADV-2026-11-27-15). Which gate's is not established from the tree.
- The types.ts words are the architect's D-2 pair, by the message of commit 50a6b0f5.
- The two identity.rs docs are workers' (767033a2 the field, 8db7a6ed the accessor).
- None is the human's, and the text-id form gives no words for any of them. The rulings of 2026-11-26 and 27 are not in this checkout, so I did not read them.

**Proposals for the untrue sentences**

1a. protocol/skp/SKP-V0.md, section 1, sentence 1. Old:
```
a name that holds a comma and a name nothing can address (§8's skp/0.15 entry), in schema order
```
New:
```
a name that holds a comma, a name nothing can address (§8's skp/0.15 entry) and, on an open made by `set_aside_file_id`, the file's own `id` column, in schema order
```

1b. The same paragraph, sentence 3. Old:
```
It is the same list, from the same engine function, that `engine.identity_unusable` carries in its `candidate_columns` field.
```
New:
```
It is the same list, from the same engine function, that `engine.identity_unusable` carries in its `candidate_columns` field, less the file's own `id` column on an open made by `set_aside_file_id`.
```

1c. frontends/shell/src/skp/types.ts. Old:
```
a name that holds a comma and a name nothing can address (`SKP-V0.md` §8's skp/0.15 entry), in schema order
```
New:
```
a name that holds a comma, a name nothing can address (`SKP-V0.md` §8's skp/0.15 entry) and, on an open made by `set_aside_file_id`, the file's own `id` column, in schema order
```

1d. engine/src/identity.rs, the accessor's doc. Old:
```
    /// here. The refusal carries the same list on the native and mapped paths.
```
New:
```
    /// here. The refusal carries the same list on the native and mapped paths; on an open made by
    /// the caller's choice (ADR-016, Amendment 3) this list leaves out the file's own `id` column,
    /// which the refusal's list may hold.
```

1e. engine/src/identity.rs, the field's doc. Old:
```
    /// the native and mapped paths, where the list is carried by the refusal instead. Unranked and
    /// unpreselected, as it is there.
```
New:
```
    /// the native and mapped paths, where the list is carried by the refusal instead. Unranked and
    /// unpreselected, as it is there. Left out: a name that holds a comma, a name nothing can
    /// address and, on an open made by the caller's choice (ADR-016, Amendment 3), the file's own
    /// `id` column.
```

**Optional additions: these sentences are incomplete, not untrue**

1f. protocol/skp/src/v0/commands.rs. Old:
```
    /// unpreselected. It names what may be declared and is never a declaration or a
    /// recommendation.
```
New:
```
    /// unpreselected. On an open made by `set_aside_file_id` the file's own `id` column is left
    /// out of it. It names what may be declared and is never a declaration or a recommendation.
```

1g. protocol/skp/SKP-V0.md, section 8, skp/0.16, the `set_aside_column` bullet. Old:
```
`"id"` exactly on an open made by that choice and `null` on every other, and the key is always present.
```
New:
```
`"id"` exactly on an open made by that choice and `null` on every other, and the key is always present. On such an open `candidate_columns` leaves out the file's own `id` column (§1).
```

**The clauses of the New words against the code**

| Clause | Code |
|---|---|
| Same engine function | `set_aside_outcome` calls `candidate_identity_columns` |
| Schema order | the function follows the schema, and the filter keeps order |
| `id` left out | the filter on `ID_COLUMN`; for a text `id` nothing is there to leave out, so "less" still holds |
| Comma names and unaddressable names | both are skipped inside `candidate_identity_columns` |
| "On an open made by `set_aside_file_id`" | `set_aside_outcome` is the only caller of `new_session_ordinal_set_aside`; `open_dataset` and `open_project` both carry the member |
| "May hold" | an integer `id` is in the refusal's list, a text one is not |

## Check 2. D-1: the cites of KNOWN-LIMITATIONS.md

The piece changes item 3 only.

| Cite in item 3 | At this head |
|---|---|
| engine/src/identity.rs, `admit_column_type` | Right: from the first line of its doc to the end of the function |
| engine/src/error.rs, the `IdentityUnusable` arm of `Display` | **Off by four lines.** It covers the end of the `CeilingExceeded` arm, the whole `LodRefused` arm and the first line of the right arm. |
| MANUAL-WALKTHROUGH.md A3 and M4 | Right |
| Second comment: `identityDeclarationOffer`, `describe_dataset` | Right; by symbol already |
| ADR-016, ADR-010 rule 2 | No line cited |

- **How it came about.** The cite was right when 5e3cd027 wrote it. 01206b20 then moved the arm four lines down.
- **What it undoes.** At the piece's base (83812fd5) and at the identity route's head (50a6b0f5) this comment cites by name. The piece turned the names back into lines, as the form's section 2 orders. The New below is the route's text, byte for byte.

Old:
```
engine/src/identity.rs, lines 365-392 (`admit_column_type`, the admitted integer types and the refusal detail); engine/src/error.rs, lines 376-380 (`EngineError::IdentityUnusable`'s `Display` arm);
```
New:
```
engine/src/identity.rs `admit_column_type` (the admitted integer types and the refusal detail); engine/src/error.rs `EngineError::IdentityUnusable`'s `Display` arm;
```

## Check 3. N-1: the choice and a later open

**Can it reach a later open? No, by the code.**
- `runAdmitPath` (frontends/shell/src/admission/AdmissionPanel.tsx) sends only its own `options` argument, never the prior state's.
- `handlePick` passes empty options, and `handleProjectPick` passes a fresh `reopen`.
- `rowPositionOptions`, behind the click, is the only place that sets the choice.
- `declarationOptions`, `refusedDeclarationOptions` and `reopenRetryOptions` drop it.
- One carry is by design: the CRS form's resubmit within the same attempt, which the app shows with S-5.
- The kernel takes it from the request alone.

**Would an existing test fail if it did? Partly.**
- `TEXTID'` and `DUPKEY'` (frontends/shell/e2e/admission-remediation.mjs) would fail for a choice carried to another file. They would also fail for one remembered by path: `DUPKEY'` opens `dupkey-refused.parquet` plainly after `TEXTID'` (b) chose it, and must be refused. Another file is opened in between, and the request member is not asserted.
- No test would fail for a carry limited to the same path, straight from the chosen open.
- The kernel test `a_project_saved_after_a_set_aside_open_refuses_on_reopen_and_opens_only_when_asked_again` sets the member itself, so it does not test the shell.

**What one test must assert** (frontends/shell/src/admission/AdmissionPanel.test.ts):
- Start from `admittedState(sessionDescribe({ set_aside_column: "id" }), { setAsideFileId: true })`.
- Call `runAdmitPath` on the same path with `{}`, where `admit` refuses `engine.identity_unusable` with column `id`.
- Assert that the options `admit` received equal `{}`, and that `rowPositionOffer` of the resulting state is not null.
- Its mutation: `runAdmitPath` merges the prior state's options when the path is the same.

`admitDataset.test.ts` already pins that an absent option is sent as `false`.

## Check 4. N-2: the admission suite's scratch store

**What happens**
- The suite sets `LOCALAPPDATA` to a new scratch folder. `attachOrLaunch` (frontends/shell/e2e/lib.mjs) hands that environment to the app it launches, detached.
- At the end the suite disconnects, calls `rmSync` on the scratch folder, and prints that the app stays running for further use. It never calls `session.stop()`.
- A failed removal is printed. Whether Windows lets the removal finish while the app holds its record files is not established by reading.
- The app keeps the scratch path. A later save or recorded step makes the folder again with `create_dir_all`, and nothing then removes it.

**Can another suite attach? Yes.** `attachOrLaunch` takes whatever answers on the port and checks no store.
- **Suites with no refusal of a running app:** attributes, command-bar, console, debug-session, export-view, filter, filter-panel, layout, refusal-contract-baseline, regression, selection, style, table, and this suite itself.
- **Suites that refuse one:** colour, colour-refill, conditions, conditions-baseline, project, publish, recording, reopen, residency-harness, second-open, source-changed, source-watch-idle.
- I found no assertion in an attaching suite that reads the store. `auditRecords` in selection.mjs would look for the audit log in another place, but its result is recorded and not asserted.

**Is it said?** Only in halves. The suite prints that the app stays running, and the README says the folder is removed. Neither says that the app left running has lost its store. The phrase "as `project.mjs` does" holds only for setting the variable: `project.mjs` refuses a running app and stops its own before it removes the folder.

**A words-only correction.** frontends/shell/e2e/README.md, "Row-position spec". It also corrects finding F-1 below. Old:
```
The suite sets `LOCALAPPDATA` to a scratch folder before it launches the app, as `project.mjs` does, and removes the folder at the end; a run that attaches to a running app leaves that app's store as it is.
```
New:
```
The suite sets `LOCALAPPDATA` to a scratch folder before it launches the app. At the end it tries to remove that folder, names it if it cannot, and leaves the app running, so stop that app before you run another suite: its store may be gone. A run that attaches to a running app uses that app's own store, and the save in (d) adds a project to it.
```

| Clause | Code |
|---|---|
| Sets the folder before the launch | the assignment stands before the import of `lib.mjs` |
| Tries, and names it if it cannot | the `rmSync` in the `finally`, and its `catch` |
| Leaves the app running | no `stop()` call |
| Store may be gone | the app's data folder is that scratch folder (`user_data_dir`, engine/src/app_dirs.rs) |
| Attached run uses that app's store | the running app's own environment decides its store; a first save writes there (`projects_root`, kernel/src/project/store.rs) |

## Check 5. N-3: a project saved under `file:id`, reopened by the choice

**By the code.** `DatasetRef::linked` (kernel/src/dataset_ref.rs) records an identity only for a declared column, so a `file:id` open records none. `check` compares that with `mapped_column` of the new open, which is also none on the session tier. So `admission` has no `identity` entry.

**What the user is shown, in order**
1. The reopen is refused as `engine.identity_unusable`, naming `id`, with the R-ENG line and the choice. No declaration form shows.
2. After the click, the summary shows the session identity, its statement, and the line saying the user chose row position (S-3).
3. S10 shows, or S12 after a re-link. It says the data differs from what the project recorded and names the file components that changed. It has no "In its admission" part for the identity. A file whose `id` served at the save and does not serve now has been changed or replaced, so in ordinary use a component differs and this line shows.
4. The saved style is applied, and the saved view too when its coordinate space matches. The saved filter is applied; by the kernel test `a_filter_naming_id_on_a_set_aside_open_is_refused_as_ambiguous_through_skp`, one that names `id` is refused as `skp.filter_identity_alias_ambiguous`.

**Is it declared?**
- The missing entry itself is declared nowhere: not in the form, KNOWN-LIMITATIONS.md or SKP-V0.md.
- The next piece does not cover it. By the form's Amendments 15 and 16 that piece closes the reopen with a recorded declaration. Its node is not in this checkout's PLAN.yaml, so I read it only through the form.
- The rule behind it is stated. ADR-036 says `admission` records the claims the open was admitted under. A file's own `id` is not a claim.
- KNOWN-LIMITATIONS.md item 3 says that opening the project again refuses the column and asks again.

So the list works as designed, and the user learns of the change by three other means.

## Check 6. N-4: an integer `id` that holds a null

- **By the code: yes.** `admit_identity` compares `count(*)` with `count(DISTINCT id)`, and the second skips nulls. One null among otherwise unique values is refused with a detail saying at least two features share an identity. That is untrue of such a file: one feature has no identity. The refusal itself is right.
- **Age.** Commit 58638228 of 2026-08-05, an ancestor of this piece's base. The piece does not change the check or the detail. It adds the choice after it, and the choice works.
- **Declared?** Not in KNOWN-LIMITATIONS.md, SKP-V0.md, ADR-016 or the walkthrough. A comment in IdentityDeclarationForm.tsx and the identity route's form say that such a column is refused by the repeat check. Neither says that the message is then wrong.
- **Where to fix it.** The detail is a string the app shows, and the e2e suite holds a copy of it. I would give it a piece of its own and not this one.

## Check 7. The six verdicts

**E-1**
true
a fault
Of words. The app's user sees nothing wrong; an author of another client is told the wrong list for one case. This piece's: the sentences were true at skp/0.15 and the choice made them untrue.

**D-1**
true
a fault
Of words, in a comment. No effect on the user. This piece's.

**N-1**
true
a fault
Of a test, small. The behaviour is right and the choice cannot carry over. This piece's.

**N-2**
true
a fault
Of a test (the rig's teardown and its README). No effect on the user; an operator can attach a later suite to an app whose store is gone. This piece's: at the base the suite set no store.

**N-3**
true
nothing
The rule of `check` is older (f727dd6d, 2026-10-08). The piece adds the case of a file that has an `id`.

**N-4**
true
a fault
Of words, in an engine message. Minor: the refusal is right, but a user with an empty `id` is sent to look for duplicates. Older than this piece.

## Check 8. The posture

I read docs/09 whole, the Context to "What this ADR does not decide" of ADR-019, and the Decision and Consequences of ADR-020.
- **E-1: changes nothing.** It concerns column names in a reply the page already receives. No grant, audit record, command, ticket or origin rule is touched.
- **N-3: changes nothing.** It concerns which names a reply of `open_project` lists. The audit record is the publish log, and publish refuses a session-tier open, by the kernel test `publish_refuses_a_set_aside_open_as_session_tier`.

## Check 9. The commits after the gates

- **The architect's last verdict:** PASS WITH NOTES at 4fa563aa4d3131813de5146d8e8a784a05f151c1, attempt 5 (the form's Amendment 32).
- **The reviewer's last verdict:** PASS WITH NOTES at aac98c7a7381588874d9500be9945b487f4674fb, attempt 2 (the form's Amendment 34).

| Later commit, first-parent line | After | Kind |
|---|---|---|
| aac98c7a | the architect's verdict | Words only: one paragraph of frontends/shell/e2e/README.md (D-R2) |
| none | the reviewer's verdict | |

No commit after either verdict changes what the code does, or a test.

## Findings beyond the leads

**F-1. Documentation.** "Row-position spec" in frontends/shell/e2e/README.md, and the comment above `SCRATCH_STORE` in frontends/shell/e2e/admission-remediation.mjs. Both say that a run which attaches to a running app leaves that app's store as it is. `TEXTID'` (d) makes a first save in that app, which adds a project folder to its store. The README is corrected by the New in check 4. The comment, Old:
```
// A run that attaches to a running app leaves that app's own store as it is.
```
New:
```
// A run that attaches to a running app uses that app's own store, and TEXTID' (d) adds a project to it.
```

**F-2. Documentation, minor.** The doc of `DatasetIdentity::candidate_columns` (engine/src/identity.rs) lists its other callers "so the caller-grep can verify them". It does not name this piece's engine/tests/text_id_set_aside_session_tier.rs, which calls it in four tests. The accessor has a product caller, so no rule is broken.

## Files read, and the part

In D:/wt-data/textid-confirm-1210/ref:
- ADV-2026-12-05-40.md and SIZES.txt: whole.
- platform-review-as-filed.md: printed whole; used are its head, section 2 and "Across the three".
- text-id-form-at-main.md: the last amendment first, then the header, sections 0 to 11 and Amendments 1 to 36 (long lines of Amendment 1 cut).

In D:/wt/textid:
- engine/src/dataset.rs: `admit_identity`, `set_aside_outcome`, `run_identity_scan`, `check_geometry_column`.
- engine/src/identity.rs: `IdSource` to `admit_column_type`, and the start of its tests.
- engine/src/error.rs: `IdentityUnusable`, `IdentitySetAsideRefused`, part of `Display`.
- engine/src/descriptor.rs: `components_differing_from`, `observation`. engine/src/app_dirs.rs: `user_data_dir`.
- engine/tests/identity.rs: the duplicate-id test. engine/tests/text_id_set_aside_session_tier.rs: N-1 to N-4.
- kernel/src/skp.rs: the identity part of `describe_dataset`, part of `error_of`.
- kernel/src/dataset_ref.rs: `Admission`, `RefCheck`, `linked`, `check`, `mapped_column`.
- kernel/src/session_history.rs: part of the step recording, `end_session`, `create`.
- kernel/src/project/mod.rs, kernel/src/project/store.rs, kernel/src/permission/audit/log.rs: search hits only.
- kernel/tests/skp_admission_remediation.rs: K-1 and search hits. kernel/tests/text_id_set_aside_not_saved_or_published.rs: K-7 and its test names.
- protocol/skp/src/v0/commands.rs: `IdentityInfo`. protocol/skp/src/v0/mod.rs: the version docs.
- protocol/skp/SKP-V0.md: the two section 1 paragraphs; section 8, skp/0.2, 0.15 and 0.16; sections 12.2 to 12.4.
- docs/09_Security_and_Privacy.md: whole. ADR-019 and ADR-020: as in check 8. ADR-016: Amendment 1 item 4 to the end. ADR-036: search hits on `admission`.
- KNOWN-LIMITATIONS.md: the end of item 2, items 3 and 4, search hits elsewhere.
- governance/PLAN.yaml: one search, no hit. The identity route's form under governance/forms/frontends: search hits. state/directives and state/consults: listings.
- frontends/shell/src/admission: AdmissionPanel.tsx, IdentityDeclarationForm.tsx, RowPositionChoice.tsx, describeSummaryText.ts, DescribeSummary.tsx, admitDataset.ts; parts of AdmissionPanel.test.ts; search hits in admitDataset.test.ts.
- frontends/shell/src/project: openProject.ts, reopenNotices.ts; search hits in reopenNotices.test.ts.
- frontends/shell/src/skp/types.ts: `IdentityInfo`. frontends/shell/src/App.tsx: `handleReopened`.
- frontends/shell/MANUAL-WALKTHROUGH.md: Part AH, rows A3 and M4.
- frontends/shell/e2e: admission-remediation.mjs (head, helpers, `TEXTID'`, `DUPKEY'`, `BOTHNEEDED'`, `NOPERSIST'`, main, teardown); lib.mjs (`killTree` to `attachConsole`); parts of project.mjs, publish.mjs, selection.mjs; the other suites by search; README.md (head, "Row-position spec", search hits).

## Commands run

All through Bash, all reads except my two files named below.

| Commands | Exit |
|---|---|
| git rev-parse, status, branch; ls, cat, stat and sha256sum of the ref copies | no error shown; codes not echoed |
| git log (`--first-parent`, `-S`, `-1`), blame, diff, show, grep, ls-files, merge-base | 0 where echoed, except the next row |
| git grep for the next piece's node name | 0 echoed behind a pipe; no hit |
| git merge-base --is-ancestor 58638228 83812fd5 | 0 (is an ancestor) |
| sed, grep, awk, cat, ls over the files above | 0 where echoed; the early ones not echoed |
| grep of MANUAL-WALKTHROUGH.md at the repository root | error: no such file; read at its right path after |
| node tc-02-olds.mjs, with TMP, TEMP and NO_COLOR set | 0 (each Old found once; one string that is not in the tree gave 0) |
| git status --porcelain at the end | 0 lines; HEAD unchanged |

Files I made: tc-01-grep.txt and tc-02-olds.mjs, in D:/wt-data/textid-confirm-1210.

**Departures from the brief**
- Early on, some git reads (blame, one log, two diffs) ran with `--no-optional-locks` from D:/wt/textid but without `-C D:/wt/textid`.
- Exit codes were not echoed for every command, and many echoed codes are those of the last command in a pipe.

REPORT PATH: state/consults/gates/2026-12-10-text-id-opens-for-the-session-by-row-position-confirming-read-of-the-platform-review-at-aac98c7a-reviewer.md

No call was refused.
