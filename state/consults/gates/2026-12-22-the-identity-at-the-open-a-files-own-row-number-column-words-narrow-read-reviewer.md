VERDICT: PASS WITH NOTES — names piece 1, the words commit at da0951651; code lines changed 0; ruled texts equal 9 of 9; sentences true 8 of 8; paths shared with main 0; the closing amendment's lines true 3 of 6
Reviewed: cut/a-files-own-row-number-column @ da095165136815d9cfa1f881c9f87d74c26f58e7
REPORT PATH: state/consults/gates/2026-12-22-the-identity-at-the-open-a-files-own-row-number-column-words-narrow-read-reviewer.md
OPUS GROUNDS: a narrow read after a gate goes to the reviewer that gave it.

**The commit is right as it stands.** No Correctness or Evidence finding, so nothing blocks. Lines 2, 3 and 5 of the draft amendment need the words in point 6.

**One comparison of my bounds script came out DIFFERS at this head.** It is explained in point 4, and the script was neither edited nor run again.

**A correction to my own build-gate report at 020dacee3.** Its check 8 ends by saying that I found no case the form leaves out. That is wrong. A user can project, colour by or filter on a file's own `file_row_number` column beside another identity; no test holds that, and L8 does not list it. My report did not say that I had read that path, either. I have read it now (point 6, line 3).

Start: HEAD da095165136815d9cfa1f881c9f87d74c26f58e7, porcelain empty.

## 1. Comments and documents only

Three files, 11 insertions and 10 deletions. Every changed line:

`engine/src/dataset.rs`, the doc comment of `admit_identity`:
```
-/// value. A usable or unusable `id` and a declared column never reach it.
+/// value. A declared column never reaches it, nor does a column read as `id`, usable or not, on
+/// an open without the choice.
```
`kernel/src/skp.rs`, the comment in `error_of`:
```
-                // engine built it; a third value, `session-ordinal:file_row_number`, for a file whose
-                // own column takes the place of the row number. Passed through as `column` is; the
-                // kernel composes nothing.
+                // engine built it; from `skp/0.19`, a third value,
+                // `session-ordinal:file_row_number`, for a file whose own column takes the place of
+                // the row number. Passed through as `column` is; the kernel composes nothing.
```
`protocol/skp/SKP-V0.md`, six sentences. Only the list in brackets at the end of each changed:
```
-(§8's `skp/0.12`, `skp/0.13`, `skp/0.14`, `skp/0.15`, `skp/0.16`, `skp/0.17` and `skp/0.18` entries).
+(§8's `skp/0.12`, `skp/0.13`, `skp/0.14`, `skp/0.15`, `skp/0.16`, `skp/0.17`, `skp/0.18` and `skp/0.19` entries).
-(§8's `skp/0.13`, `skp/0.14`, `skp/0.15`, `skp/0.16`, `skp/0.17` and `skp/0.18` entries).
+(§8's `skp/0.13`, `skp/0.14`, `skp/0.15`, `skp/0.16`, `skp/0.17`, `skp/0.18` and `skp/0.19` entries).
-(§8's `skp/0.14`, `skp/0.15`, `skp/0.16`, `skp/0.17` and `skp/0.18` entries).
+(§8's `skp/0.14`, `skp/0.15`, `skp/0.16`, `skp/0.17`, `skp/0.18` and `skp/0.19` entries).
-(§8's `skp/0.18` entry).
+(§8's `skp/0.18` and `skp/0.19` entries).
```
The last pair stands three times.

Both Rust files are the same at the two commits once their comment lines are taken out (r-21). So no code, no test, and no string a user or a client sees has changed.

## 2. The sentences: 8 of 8 true

- **The doc comment (1).** It is the ruled sentence but for its line break. It stands once, and the old one is gone (r-21).
  - A declared column returns, or leaves the no-field arm, before the check; with the choice, arm (a) refuses it first.
  - A column read as `id` leaves that arm. Its refusals reach the check only through `set_aside_outcome`, which only an open with the choice calls.
- **The comment in `error_of` (1).** True. The third value came with `skp/0.19` (§8's entry), and the field is a plain clone of the engine's.
- **The six protocol sentences (6).** True.
  - Each list runs without a gap from its first version to `skp/0.19`, and each version has an entry in §8 (r-21).
  - `check_version` compares by plain equality, and all 52 structs of the protocol crate that derive `Deserialize` carry `deny_unknown_fields` (r-22).
- **No seventh sentence.** Exactly six sentences compare against `skp/0.19`, and no list still ends at `skp/0.18`. The other mentions of `skp/0.18` are the history of that version.

## 3. The ruled texts of ADV-2026-12-22-38

Equal, 9 of 9 places (8 texts, one in two places). All eight fences still have the size and hash the ruling gives. See point 4 for the script.

## 4. My bounds script at the head

`r-20-bounds-da0951651.mjs` is `r-01-bounds.mjs` with one line changed, the constant `HEAD`. Exit 1. Its output against the gate's, whole difference:
```
4c4
< WITHIN | engine/src/dataset.rs | 176 of 220
---
> WITHIN | engine/src/dataset.rs | 177 of 220
44c44
< WITHIN | total | 1290 of 1322
---
> WITHIN | total | 1291 of 1322
97c97
< EQUAL | sight 15: commits that change a carried literal | got ["6e663433583d07819bb9010f911bc6f61d881b52"] | want ["6e663433583d07819bb9010f911bc6f61d881b52"]
---
> DIFFERS | sight 15: commits that change a carried literal | got ["6e663433583d07819bb9010f911bc6f61d881b52","da095165136815d9cfa1f881c9f87d74c26f58e7"] | want ["6e663433583d07819bb9010f911bc6f61d881b52"]
131c131
< COMPARISONS THAT DIFFER 0; CEILINGS OVER 1
---
> COMPARISONS THAT DIFFER 1; CEILINGS OVER 1
```

- **Total:** 1291 of 1322. The worker's count is right.
- **Files:** 37 of 37.
- **Over its ceiling:** one row, `engine/tests/own_row_number_column.rs`, 551 of 420, over by 131. Every other row is within.
- **The DIFFERS line is my script's fault, not the commit's.** Its pattern for a carried literal also matches a document line that holds `"skp/0.19"`, and the six sentences are such lines. The commit touches no constant and no fixture (point 1), so sight 15 still holds.

## 5. Paths shared with main

None. The object 4ee050fd1 is there, and the merge base is c10de447. The branch has 37 paths, main has 53, and 0 are in both (r-21, main's list below).

## 6. The draft of the closing amendment

**Line 1, the size: true.** 551 against 420, 1,291 of 1,322, 37 of 37.

**Line 2, the mutations: its first sentence is not true as written.** M8 did fail where §4 says, at O9; O8 is red as well. Under M9, O2, O3 and O4 are also red, and §4 does not name them. The rest is true, and the comments beside the tests do record it. Words:

> **Three mutations differ from §4's words.** Under M9, O1 fails at the message and not at the member, and O2, O3 and O4 are red too. Under M13, O10 fails at `Key` and not at `KEY`, and O11 is red too. Under M8, O9 fails as §4 says, and O8 is red too. Every test §4 names is red. The comments beside the tests record this.

**Line 3, not covered: true but for what it says of the gates.**
- *No test streams or filters such a column as an attribute, and L8 does not list it:* true. O5 streams the ids of such a file and asks for no attribute. The one other test that filters by the name is a template in `engine/tests/admission_property_campaign.rs`, and I did not check its file's columns.
- *Both build gates read that path and found it right:* not true of my build gate, as said above. I read it now, and it is right by reading:
  - `admit_projection` in `engine/src/attributes.rs` reserves only `id`, the identity's own source column and the geometry.
  - `build_sql` in `engine/src/stream.rs` quotes the attribute's name and reads without DuckDB's row-number option, so the name reads the file's column.
  - `namespace_admit` in `engine/src/predicate.rs` admits a filter name by the resident schema and gives this name no special case.
- *No code on that path changes:* true. None of those three files is in the diff.
- *The forms for several columns were compared by both gates:* true of mine. The architect's build report is not on main at 4ee050fd1, so I cannot sign either statement for that gate.

Words, with the architect's part for the custodian to fill from that report:

> **Not covered by a test.** No test streams or filters a file's own `file_row_number` column as an ordinary attribute beside another identity, and L8 does not list it. The reviewer read that path at the narrow read of da0951651 and found it right<; the architect read it at the build gate>. No code on it changes. The one-column forms of S-2 and S-3 are asserted by O10 and O11. The forms for several columns were compared with the ruling by the reviewer<and the architect>, and no test asserts them (L8).

**Line 4, the words after the gates: true.** Points 1 and 2 show each sentence. That the doc comment's sentence is by the advisor's word I take from your message; I did not read that ruling.

**Line 5, the runs: one sentence leaves something out.** R1 and R3 are true. After the full runs came also this words commit, which the draft does not count. By the file times, the engine, kernel and shell runs ended after 968a198b8 was committed. The protocol run ended 14 seconds before 6e6634335 was. Between 968a198b8 and 020dacee3, the only code line that changed is the one setter call in the new engine test file. Words:

> R2 and R4 ended with exit 0 at the build's last full run. After it came comments in the tests, one call in a test, whose file then passed again, and the words of da0951651, which are comments and one document. CI ran the head: <the runs>.

The last sentence is only for the custodian to add if CI has reported.

**Line 6, the numbers: true.** Main at 4ee050fd1 has `skp/0.18` and 105 as its highest item. No path is shared, and the merge base is c10de447.

## Findings

- **Documentation, must be fixed before the merge, does not block:** lines 2, 3 and 5 of the draft amendment, with the words above. They are the custodian's wording, not the human's.
- **Documentation, for the filing of my build-gate report:** the correction at the head of this report stands against its check 8.

## My scripts' output

r-21-words.mjs, exit 0, whole. Its line "lists that still end at skp/0.18" is badly named: YES there means that there is none.
```
YES | three files changed | engine/src/dataset.rs, kernel/src/skp.rs, protocol/skp/SKP-V0.md
YES | engine/src/dataset.rs: the same without its comment lines
YES | kernel/src/skp.rs: the same without its comment lines
YES | changed Rust lines that are no comment: none | 0
YES | the ruled sentence stands once
YES | the old sentence is gone
YES | sentences that compare against skp/0.19 | 6
YES | sentence 1: every version from its first to 19, each with an entry in section 8 | skp/0.12 skp/0.13 skp/0.14 skp/0.15 skp/0.16 skp/0.17 skp/0.18 skp/0.19
YES | sentence 2: every version from its first to 19, each with an entry in section 8 | skp/0.13 skp/0.14 skp/0.15 skp/0.16 skp/0.17 skp/0.18 skp/0.19
YES | sentence 3: every version from its first to 19, each with an entry in section 8 | skp/0.14 skp/0.15 skp/0.16 skp/0.17 skp/0.18 skp/0.19
YES | sentence 4: every version from its first to 19, each with an entry in section 8 | skp/0.18 skp/0.19
YES | sentence 5: every version from its first to 19, each with an entry in section 8 | skp/0.18 skp/0.19
YES | sentence 6: every version from its first to 19, each with an entry in section 8 | skp/0.18 skp/0.19
YES | lists that still end at skp/0.18
YES | SKP-V0.md lines changed | 6
YES | the merge base is c10de447
YES | paths shared with main: none | 0 of the branch's 37 and main's 53: 
main's list:
  docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md
  frontends/shell/src/canvas/WorkingCanvas.tsx
  frontends/shell/src/canvas/tileResidentSet.test.ts
  frontends/shell/src/canvas/tileResidentSet.ts
  frontends/shell/src/residency/candidateArmSession.lostRows.test.tsx
  frontends/shell/src/residency/candidateArmSession.ts
  governance/CUSTODIAN-QUEUE.json
  governance/CUSTODIAN-QUEUE.md
  governance/PLAN.yaml
  governance/forms/engine/COVERING-UNPLACED-ROWS-STATEMENT-AND-COUNT-FULL-PREREGISTRATION.md
  governance/forms/frontends/A-STREAMING-TILE-THAT-LOSES-ROWS-STILL-READS-COMPLETE-PREREGISTRATION.md
  governance/forms/frontends/COVERING-UNPLACED-ROWS-HELD-AND-THE-COUNT-SHOWN-FULL-PREREGISTRATION.md
  governance/forms/frontends/LINE-WIDTH-CONTROL-IN-THE-STYLE-TAB-PREREGISTRATION.md
  governance/forms/frontends/SEVERAL-FEATURES-UNDER-THE-POINTER-PREREGISTRATION.md
  site/data/plan.json
  site/index.html
  state/CUT-STATE.md
  state/consults/2026-12-22-a-file-duckdb-writes-with-the-users-own-geo-key-one-engine-run-run-lines.txt
  state/consults/2026-12-22-a-file-duckdb-writes-with-the-users-own-geo-key-one-engine-run-test-file-as-run.rs.txt
  state/consults/2026-12-22-a-file-duckdb-writes-with-the-users-own-geo-key-one-engine-run-tester-report.md
  state/consults/2026-12-22-covering-piece-p-b-the-statement-at-its-share-and-the-count-shown-architect-paper.md
  state/consults/gates/2026-12-22-covering-piece-p-b-the-one-joined-list-architect.md
  state/consults/gates/2026-12-22-covering-piece-p-b-the-one-joined-list-narrow-read-reviewer.md
  state/consults/gates/2026-12-22-leads-b-and-c-build-gate-architect.md
  state/consults/gates/2026-12-22-leads-b-and-c-build-gate-reviewer.md
  state/consults/gates/2026-12-22-leads-b-and-c-the-words-after-the-build-gates-worker-report.md
  state/consults/gates/2026-12-22-leads-b-and-c-the-words-narrow-read-architect.md
  state/consults/gates/2026-12-22-leads-b-and-c-the-words-narrow-read-reviewer.md
  state/consults/gates/2026-12-22-several-features-build-stage-b-worker-report.md
  state/consults/gates/2026-12-22-the-identity-at-the-open-a-files-own-row-number-column-build-worker-report.md
  state/consults/gates/2026-12-22-the-line-width-control-form-gate-architect.md
  state/consults/gates/2026-12-22-the-line-width-control-form-gate-reviewer.md
  state/consults/gates/2026-12-22-the-line-width-control-the-one-joined-list-architect.md
  state/consults/gates/2026-12-22-the-line-width-control-the-one-joined-list-narrow-read-reviewer.md
  state/consults/gates/2026-12-22-what-the-geo-metadata-declares-names-piece-2-form-gate-architect.md
  state/consults/gates/2026-12-22-what-the-geo-metadata-declares-names-piece-2-form-gate-reviewer.md
  state/consults/merge-checks/PR-467-3eb59a7d19ba-2.md
  state/consults/merge-checks/PR-467-3eb59a7d19ba.md
  state/directives/2026-12-22-advisor-ruling-adv-2026-12-22-23-covering-piece-p-b-the-strings-s1-s2a-s2b-and-s3-as-fences.md
  state/directives/2026-12-22-advisor-ruling-adv-2026-12-22-40-covering-piece-p-b-both-form-gates-taken-the-eleven-points-the-string-s3-again.md
  state/directives/2026-12-22-advisor-ruling-adv-2026-12-22-41-the-line-width-both-form-gates-taken-three-amendments-the-strings.md
  state/directives/2026-12-22-advisor-ruling-adv-2026-12-22-42-covering-piece-p-b-the-four-points-of-the-joined-list-the-exception-is-the-humans.md
  state/directives/2026-12-22-advisor-ruling-adv-2026-12-22-43-several-features-stage-b-the-wheel-step-at-three-sizes.md
  state/directives/2026-12-22-advisor-ruling-adv-2026-12-22-44-leads-b-and-c-the-note-for-adr-028-with-one-sentence-changed-the-way-to-the-merge-request.md
  state/directives/2026-12-22-advisor-ruling-adv-2026-12-22-45-covering-piece-p-b-the-note-for-adr-028-as-a-fence.md
  state/directives/2026-12-22-advisor-ruling-adv-2026-12-22-46-pull-request-467-the-architect-gives-a-verdict-at-the-head-before-the-merge.md
  state/directives/2026-12-22-advisor-ruling-adv-2026-12-22-47-names-piece-2-to-its-two-form-gates-the-ten-points-at-lead-datas-defaults.md
  state/directives/2026-12-22-advisor-ruling-adv-2026-12-22-48-p-b-at-its-share-the-statement-is-read-to-its-end-so-that-the-count-is-shown.md
  state/directives/2026-12-22-advisor-ruling-adv-2026-12-22-49-the-line-width-the-three-amendments-again-s9-again-and-the-other-strings-as-fences.md
  state/directives/2026-12-22-advisor-ruling-adv-2026-12-22-50-names-piece-2-after-the-run-the-way-is-open-again-one-short-paper-before-the-ruling.md
  state/directives/2026-12-22-the-humans-message-adv-2026-12-22-13-approved.md
  state/drafts/2026-12-22-what-the-geo-metadata-declares-names-piece-2-full-form-lead-data-draft.md
  state/gate-log.json
YES | main's literal is skp/0.18, so skp/0.19 is next | skp/0.18
YES | main's highest limitation is 105, so 106 is next | 105
YES | 1291 lines over 37 files | 1291 over 37
YES | the new engine test file is 551
code lines between 968a198b8 and 020dacee3:
  -        .set_max_row_group_size(rows_per_group)
  +        .set_max_row_group_row_count(Some(rows_per_group))
NOT TRUE 0
```
r-22-deny.mjs, exit 0, whole:
```
structs that derive Deserialize 52; without deny_unknown_fields 0
comparisons with SKP_VERSION:
  if skp != SKP_VERSION {
```

Files in D:/wt-data/p1-gate-1222/r, sha256:
- r-20-bounds-da0951651.mjs 15f46a31c1ca8f4993d45579813042e3ef0fe708e47dbe296e6ffce2e4ea9fca
- r-20-bounds-da0951651.txt 1996952140b313593e14d510eff36c83d123bb8076ebe1df8abb769b68c0abec
- r-21-words.mjs d894823f114ba126522082bfac0f1bfa1d7d53f76d1df918adc44530d57bc407
- r-21-words.txt 3cb31030fac8e38c8a89e6c172da5428762644e0029a95bdf472597f4f87a29a
- r-22-deny.mjs 7d879de4e5cc2d81a6ac60acf789cfc15a598ee1ac0b9da599df0d14a60a965b
- r-22-deny.txt 4f0cf41e173c42b4c37b6e12484bef8afd2b31e6c6fb84c657d8ad2b128f48c4

## Not read, and departures

- **Not read:** the advisor's ruling on this commit; the architect's build-gate report; CI; the rest of the branch again.
- **Departure, r-20's output is not given whole.** Its whole difference from the gate's output is in point 4, and its file and hash are named.
- **Departure, the main folder.** r-20 reads ruling 38, the form and main's limitations from D:/wt/read-main-46ec6f02, as at the gate. Main's numbers at 4ee050fd1 come from r-21 by git objects.
- **Beyond the one commit:** the attribute and filter path in `attributes.rs`, `stream.rs` and `predicate.rs`, and the times of the worker's logs, both for the draft's lines 3 and 5.
- **Time and state:** first command 00:17:57Z, last 00:21:09Z, inside the 45 minutes. No build, test, app or hold. The worktree is unchanged: porcelain empty, `diff --exit-code HEAD` exit 0. Nothing of mine still runs.

No call was refused.

---

*Custodian's filing note (2026-12-23): the reviewer's narrow read of the commit of words, as it arrived (18065 bytes, sha256 8bd17288d3fa0003551e87afdd8c86a859e3f5b16634917329cdef9cd08217a9). The closing amendment, which follows once every check at that head has ended, takes its words for lines 2, 3 and 5; the parts it leaves to the custodian are filled from the architect's build gate.*
