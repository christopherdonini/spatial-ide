# strings-3-and-19-twin-on-release-v0-2: strings 3 and 19 of the reopen notices on release/v0.2, by script from the approved drafts (preregistration, full form)

Drafted by the architect at release/v0.2 270ab47f (`state/drafts/2026-12-18-strings-3-and-19-twin-on-release-v0-2-architect-draft.md`) and committed as drafted under ADV-2026-12-18-14 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-14-the-strings-3-and-19-twins-form-may-be-written-a-on-each-point-not-to-the-human-again.md`), with the answers below. The draft's sections 1 to 9 follow byte for byte, from the paragraph after its opening line to the end of its open points; its opening line, its list of files read, its paths not given and its departures stay in the draft at that path. Where the draft and the answers below differ, the answers hold. The reviewer alone gates the form; the architect and the reviewer both gate the build. None of this is the human's words but the three rules, byte-copied below.

## The architect's draft, sections 1 to 9 (byte for byte)

Drafted at release/v0.2 270ab47fa7e4cfcdcb601b8c129267860263a945 (D:/wt/read-v02-1218), with main at a01862cbdb67ff89892576823afb68787ca00fc1 (D:/wt/read-main-1218r). None of this is the human's words. Text in a fence marked "verbatim" is copied exactly from the source named. Everything else is my words or a paraphrase.

# 1. The two strings

Both are in `frontends/shell/src/project/reopenNotices.ts` on the branch.

**String 3: S12, `RELINKED_FILE`** (built by `relinkedFileNotice`; shown by `reopenApply` in `project/openProject.ts`).

- Old on the branch, verbatim from the branch's file:
````text
const RELINKED_FILE = "The file you chose differs from what the project recorded when it was saved.{parts} On this machine the project now finds its data at the file you chose.";
````
- Main's Old before PR 446, verbatim from the '-' line of pr446-net.diff:
````text
const RELINKED_FILE = "The file you chose differs from what the project recorded when it was saved.{parts} The project was opened on the file you chose, and it records that file's place when you save it.";
````
- **They differ.** The first sentence and `{parts}` are the same; the second sentence is different. The branch also has no doc comment over the constant, while main had one before PR 446. My reading of how this happened: PR 363 (the re-link after a refusal) changed this string on main, as draft ADV-2026-12-14-02 item 3 says, and that piece's code was ruled to start after the tag. The branch's header still files S12 under "the rest from ADV-2026-11-20-05 item 2". This goes to the advisor as open point 1.
- New, verbatim from the '+' line of pr446-net.diff:
````text
const RELINKED_FILE = "The project opened with the file you chose, and it records that file's place when you save it. That file differs from what the project recorded when it was saved.{parts}";
````
  - The literal is 169 bytes, sha256 7d6514b23c990e920b92f216068538a395fa89b4768f58f5c1d856ba09eaedb5. These are the figures of main's form §4.4, from the advisor's script (ADV-2026-12-18-02 item 2), confirmed by the merge check of PR 446, item 4.
  - The '+' declaration line is the same bytes on the branch as on main, because the `const RELINKED_FILE = ` prefix is the same.

**String 19: W-TEXT, `WORKSPACE_TEXT`** (built by `workspaceTextNotice`; shown by `reopenApply`).

- Old on the branch, verbatim from the branch's file:
````text
const WORKSPACE_TEXT = "Saved text holds characters that do not show, or that change the direction of text, in: {members}. It was applied as saved, and what you see of it may not be all of it.";
````
- Main's Old before PR 446 is the '-' line of the diff. It is the same line, by my read.
- The doc comment over `workspaceTextNotice` on the branch is also the same as the diff's '-' line, by my read.
- New, verbatim from the '+' line of pr446-net.diff:
````text
const WORKSPACE_TEXT = "Saved text in {members} contains invisible characters or characters that change the direction of text. The text was not changed, so what you see may not show everything it contains.";
````
  - The literal is 181 bytes, sha256 fdad4682a7bc61420b3f37f3b7bab86e77fa266e6b387f94c980d5268892fdf6, from the same sources as string 3's figures.

**The header sentence on whose words these are.** It differs from main's.
- The branch has no "S-8's …" clause and no "S12's words are named in its own doc comment" clause.
- So PR 446's header hunk does not fit the branch (open points 2 and 3).

# 2. Each clause against the branch's code

- Route N is a re-link after the data file was not found where this machine recorded it, or after no place was recorded.
- Route R is the re-link after a refusal at the place the project file records. **Route R does not exist on the branch:**
  - `AdmissionPanel` offers `handleRelink` only from the `not_found` state's button;
  - `data_at` in `kernel/src/project/mod.rs` gives `Data::NotFound` only in its machine-location arm, and a project-relative locator goes to `check_inside` and a `TargetRefused`;
  - KNOWN-LIMITATIONS item 73 on the branch says that no re-link is offered there.
  - This agrees with draft ADV-2026-12-14-02 item 4, which says the case of its item 1 does not exist in v0.2.
- Everything below was read at 270ab47f.

| string | clause | on the branch | where |
|---|---|---|---|
| 3 | "The project opened with the file you chose" | **True (route N; the branch has no other route).** `reopenApply` gives S12 only for an `opened` reply with `relinked` set. `admitProject` sets `relinked` when the call carried a `relink`. The question's two buttons carry the relink into the next call. `Projects::open_project` step 5 opens `relink` before `data_at`; with a copy answer and a relink, `found` is `None` and the path is the relink. | `reopenApply`, `admitProject` (`openProject.ts`); `handleRelink`, the question's buttons (`AdmissionPanel.tsx`); `Projects::open_project` |
| 3 | "and it records that file's place when you save it" | **True.** `Projects::save` judges the place from `ds.path()`, the path that was opened (the relink), with `resolver::judge`. It writes the result into `project.spatial`, and writes `locations.json` on every save. The open after a re-link also writes `locations.json` (open_project step 6), which the clause does not deny. **D-1 is carried:** a save refused with `SaveFailure::LineageNotKept` (KNOWN-LIMITATIONS item 71 on the branch) records nothing; main's gate gave this case as not ordinary use. | `Projects::save`, `judge`, `Projects::open_project` |
| 3 | "That file differs from what the project recorded when it was saved" | **True.** S12 shows only when `check.observed` or `check.admission` is not empty. The check is `file.dataset.check(&ds)` on the dataset that was opened, which is the chosen file. | `reopenApply`; `Projects::open_project` |
| 3 | `{parts}` | Once, at the end. `partsOf` puts a space before each part. The sentence split of `the changed-file notice names each component` gives four sentences, with the file's part and the admission's part apart, so the test stays green, on my reading. | `partsOf`; `reopenNotices.test.ts` |
| 19 | "Saved text in {members} contains invisible characters or characters that change the direction of text" | **True.** A member is added only when `holdsHiddenText` (`HIDDEN.test`) finds a character. `HIDDEN` is Cc plus the twelve Bidi_Control characters. The members are `filter`, `filter clauses` and `style`. | `hiddenTextMembers`; `HIDDEN`, `holdsHiddenText` (`shownText.ts`) |
| 19 | "The text was not changed" | **True in every case.** The cases are listed under this table. | as listed below |
| 19 | "so what you see may not show everything it contains" | **True, and hedged by "may".** `FilterPanel` shows `appliedFilter.predicate` as it is. O-18's column is shown through `shownText`, and only that shown copy is changed. | `FilterPanel`; `reopenApply` |
| 19 | `{members}` | Once. Members are joined by a comma and a space. | `workspaceTextNotice` |

**String 19, "The text was not changed", case by case on the branch:**
- **(i) A filter that reaches the map.**
  - `handleReopened` sets `activeFilterRef` to `combineClauses(clauses)` when the file has clauses, and otherwise to `reopened.workspace.filter`.
  - The kernel's reader refuses a filter that is not what its enabled clauses combine to (`workspace` and `combine` in `kernel/src/project/file.rs`).
  - `text` returns the string as read, and `opened_of` passes the predicate and each clause's text through unchanged.
- **(ii) The first look is refused.**
  - The rejected arm of `reportViewportOutcome` sets `viewportRefusal`. For a session-ended code it also calls `endSession`, which sets the session-ended state and dispatches `resource.generationEnded`. Neither changes the filter.
  - `commitFilterChange` is the only filter commit, and it is not called.
  - **No test on the branch asserts this.** Main's T-R1 file, `App.reopenNotApplied.test.tsx`, is not on the branch. This is D-2.
- **(iii) The clauses.** `handleReopened` copies each `clause.text` as it is. T-13 asserts that they are written back unchanged at a save.
- **(iv) to (vi) The style.** `readStyleDocument`, the same code as on main, re-normalises no value. With O-18 the match is left out of the state; with W-STYLE it answers null. The kernel accepts only a style already in its canonical form and passes it on.
- T-9 in `openProject.test.ts` is case (v).

**Untrue clauses: none.** No words are proposed.

# 3. The other places

- **Tests that reach a string through its builder** (none asserts the words):
  - `reopenNotices.test.ts`, `the changed-file notice names each component` (S12);
  - `reopenNotices.test.ts`, `the slots are filled as given: a file name, a member list` (W-TEXT);
  - `openProject.test.ts`, `T-9: O-18's place names the column, bounded; S19's basis is bounded` (compares with `workspaceTextNotice`);
  - `App.reopen.test.tsx`, `T-13: workspace text with a control or format character applies whole and the owner names the member` (compares with `workspaceTextNotice`).
  - Nothing changes in any of them.
- **The walkthrough, KNOWN-LIMITATIONS and the e2e suites.** Nothing quotes either Old or either New.
  - I searched by Grep over the branch for the fragments of both Olds, the openings of both News, `W-TEXT`, `relink` and `invisible characters`.
  - In `e2e/reopen.mjs`, R9 reaches the re-link but reads no notice text, and E-CHANGED reads only S10's `File differences: mtime.`.
  - No walkthrough row is touched, so no result log is touched.
  - KNOWN-LIMITATIONS item 73 and the store item ("so does an open that follows a re-link") agree with New 3.
- **Records** that hold the Olds stay as they are:
  - `state/directives/2026-11-20-advisor-ruling-adv-2026-11-20-05-the-words-for-p4as-places-and-p-11-completed.md`;
  - `state/directives/2026-11-22-advisor-ruling-adv-2026-11-22-44-node-f-s12s-new-words-the-pieces-other-words-open-1-to-open-9-its-code-starts-after-the-tag.md`;
  - `state/consults/2026-11-21-b2-piece-1c-save-and-reopen-p6-strings-inventory-evidence-reader-report.md`;
  - `governance/forms/frontends/RELINK-AFTER-REFUSAL-AT-THE-RECORDED-PLACE-PREREGISTRATION.md`.

# 4. The form: full, sections that differ from main's

**Why the full form.**
- ADV-2026-12-18-02 item 8 keeps main's piece in the full form because "These two strings tell the user about the state of their data" (verbatim, ADV-2026-12-18-02 item 8). The same holds for the twin.
- Two of the twin's five changed places are not main's bytes, and its clause table is the branch's own.
- The gates are open point 5.

**Header.**
- **Authority:**
  - PLAN node `strings-3-and-19-twin-on-release-v0-2`;
  - the approval and the two approved drafts, items 2 and 4 of each (paths as main's form gives them);
  - ADV-2026-12-18-02 item 9;
  - ADV-2026-12-17-53 item 5 and ADV-2026-12-18-11 items 1 and 11;
  - ADV-2026-12-17-39 item 4;
  - main's form with Amendments 1 to 4, and the merge check of PR 446;
  - ADV-2026-11-26-21 item 1 and ADV-2026-12-06-40 items 3 to 5, cited by name as main's form gives them and not opened by me.
- **Grounds:** architecture (ADV-2026-11-18-02 item 2 (b)).
- **Order:**
  1. The draft goes to the advisor once.
  2. The form goes on main.
  3. The span check runs on release/v0.2 (§0.4).
  4. The form gate or gates run (open point 5).
  5. The build is cut from the tip of origin/release/v0.2 at that moment.
  6. Both build gates run.
  7. The advisor makes the merge check.
- **Base:** no merge of main, and no commit of main picked. The gates read `origin/release/v0.2...HEAD` from `git merge-base origin/release/v0.2 HEAD`. No record path.

**§0.1 The strings.** As in section 1 above. The conventions are main's, but each Old is the branch's line.

**§0.3 Reads.** The kernel halves were read on the branch: `Projects::open_project`, `Projects::save`, `data_at`, `judge`, `workspace`, `combine`, `text` and `opened_of`. So main's D-2 and D-3 are not owed here.

**§0.4 The span check.** As in main's form, with these changes:
- **Step 1, the fragments:**
  - for string 3: `The file you chose differs from what the project recorded` and `On this machine the project now finds its data`;
  - for string 19: main's four fragments;
  - the News' openings `The project opened with the file you chose` and `The text was not changed`.
- **Step 2:** `git grep -n -F` at the tip of origin/release/v0.2.
- **Step 3:** list open pull requests whose base is release/v0.2, and remote branches not merged into origin/release/v0.2, each with its paths from the merge base.
- **Step 4:** as main's.
- **Step 5:** the support files are the branch's `openProject.ts`, `shownText.ts`, `style/document.ts`, `AdmissionPanel.tsx`, `App.tsx`, `filter/FilterPanel.tsx`, `kernel/src/project/mod.rs`, `file.rs`, `resolver.rs`, `store.rs`, and the tests of §4.1.
- **Step 6:** name the wire twin and the N2 twin either way.
- **Step 7:** not used.
- My own Grep found only `reopenNotices.ts` and the records listed in section 3. That is my read, not the span check.

**§1 Claims.**
- May claim: as main's §1, read for the branch.
- May not claim:
  - anything about main;
  - that route R exists on the branch;
  - that case (ii) is tested on the branch (D-2);
  - that any e2e step or walkthrough row shows either string;
  - that either New is the human's typed words;
  - any performance number;
  - any ADR change.

**§2.2 The product file.** Five changes.

1. **`RELINKED_FILE`:** the branch's Old becomes New 3. The '+' line equals main's.
2. **`WORKSPACE_TEXT`:** Old becomes New 19. Both lines equal main's.
3. **A new doc comment over `RELINKED_FILE`.** The branch has none. My words, not a quotation:
````text
/**
 * S12, after a re-link. Its words are those of ADV-2026-12-14-02 item 2, which the human approved; they are copied by script from that filed draft, which the
 * form of the strings piece `strings-3-and-19-on-main` names. Its first sentence is true of the one route to a re-link in this version: the data file not
 * found where this machine recorded it, or no place for it recorded on this machine (`handleRelink` in `admission/AdmissionPanel.tsx`). A refusal at the place
 * the project file records offers no re-link (KNOWN-LIMITATIONS item 73). The open is on the file chosen, and its place is recorded when the project is saved.
 * The case a gate gave as not ordinary use: a save that is refused records nothing (`SaveFailure::LineageNotKept`, KNOWN-LIMITATIONS item 71).
 */
````
   Clause check:
   - "those of ADV-2026-12-14-02 item 2, which the human approved": the approval file.
   - "copied by script": §4.4.
   - "which the form … names": main's form header names the draft (open point 4).
   - "the one route": `handleRelink` is reached only from the `not_found` state, which arises from `Data::NotFound` (None: no place recorded; Some: the recorded path is missing).
   - "offers no re-link": KNOWN-LIMITATIONS item 73 on the branch, and `reopenRefusalPlace`.
   - "The open is on the file chosen": `open_project` step 5.
   - "recorded when … saved": `Projects::save`.
   - The last sentence is carried from main; item 71 on the branch is that case.
4. **W-TEXT's doc comment:** the diff's '-' line becomes its '+' line, byte for byte (open point 4).
   - "`hiddenTextMembers` … only tests it": true.
   - "`handleReopened` … gives the saved filter and the clauses' texts to the view as they are": true.
   - "a refused first look commits no filter change": true, by `reportViewportOutcome`.
   - "`readStyleDocument` re-normalises no value … whole, without its Colour by (O-18) or not at all (W-STYLE)": true.
5. **The header line.** Old, verbatim from the branch's header:
````text
 * of the strings piece G-AD names for it (`strings-g-ad-part-ad-seventeen-strings`). Every other text is the advisor's wording under the human's
````
   New, my words, reusing main's clause:
````text
 * of the strings piece G-AD names for it (`strings-g-ad-part-ad-seventeen-strings`). S12's words are named in its own doc comment, and W-TEXT's in its own. Every other text is the advisor's wording under the human's
````
   Clause check: without this change, "Every other text … the rest from ADV-2026-11-20-05 item 2" would cover both new texts and be untrue. With it, the clause is true.

**§2.3 Places that stay.** Section 3 above, plus `holdsHiddenText`'s doc ("The text itself is not changed."), which is true.

**§3 Fixtures.** None.

**§4.1 Tests**, by their names on the branch:
- the three tests of `reopenNotices.test.ts` (no `a_reopen_refused_after_the_choice_names_the_choice` on the branch);
- T-9 in `openProject.test.ts`;
- T-13 in `App.reopen.test.tsx`.
- There is no `App.reopenNotApplied.test.tsx` on the branch.
- No test is added or changed.

**§4.3 Mutations.** As main's table, with these differences:
- **M-S3:** in `relinkedFileNotice`, `RELINKED_FILE` becomes `CHANGED_FILE`. `the changed-file notice names each component` must fail at "the re-linked notice is not the first one". The other two tests of the file stay green.
- **M-S19:** `members.join(", ")` becomes `members.join(" and ")`. `the slots are filled as given: a file name, a member list` must fail at `expect(workspaceTextNotice(["filter", "style"])).toContain("filter, style")`. T-9 and T-13 stay green.
- **M-BC3 and M-BC19:** as main's. Each must fail the byte check, naming only its own constant.
- Each mutation is observed at the twin's build commit and recorded with that commit's full id. No record calls a `verify-mutation` run an observation.

**§4.4 The byte check.** A script, written to a file and run from it.

1. **Take each New from its draft.**
   - Read the draft by `git show origin/main:<draft path>`. Take the New as main's step 1 does, and print its size and sha256.
   - Read `git show f579d2462419c5809cfb867bb453b134ba190b09:frontends/shell/src/project/reopenNotices.ts`. Parse main's two literals, and assert that each equals its draft New byte for byte. No size or hash is typed.
2. **Assert each New's shape.** As main's step 2.
3. **Assert the approval.** As main's step 3, with the approval file read from origin/main.
4. **Compare the literals.** In the working tree's `reopenNotices.ts`, each literal, parsed as JSON, equals its New.
5. **Lines equal to main's.** The twin's `RELINKED_FILE` line, `WORKSPACE_TEXT` line and W-TEXT doc line each occur once, and each equals the line at f579d246.
6. **Lines from the form.** The header line and the 7 doc-comment lines equal the fences of the form's §2.2 items 3 and 5, read from the form as committed on main.
7. **Compare with the base.**
   - Base: `git merge-base origin/release/v0.2 HEAD`.
   - The changed lines are only those of §2.2.
   - The numstat is 11 in and 4 out.
   - Every other constant's line equals the base's.
8. **Result.** Print the base id, the head id, and each file's size and sha256. Print `BYTE CHECK OK` only when every step holds, and otherwise `BYTE CHECK FAIL` with names.

**§4.5 e2e.** None is owed.

**§5 Declared gaps.**
- **D-1:** a refused save records nothing. Carried.
- **D-2:** case (ii) is read but not tested on the branch.
- **D-3:** no e2e step or walkthrough row shows either string.
- **Invalidators:** as main's. Invalidator 5 reads "an Old at the build's base differs from the twin's §0.1".

**§7 Ceiling.**
- At most 30 changed lines over 1 file, `frontends/shell/src/project/reopenNotices.ts`.
- Counted by `git diff --numstat $(git merge-base origin/release/v0.2 HEAD) HEAD`.
- An overrun is class 8, and this line is never edited to match.

**§8 Block-on-sight.** As main's, with these differences:
- item 3 names the branch's symbols: `handleRelink` in place of `relinkOffer` and `reopenRetryOptions`; plus `reportViewportOutcome`;
- item 12 becomes: any change on main, any merge of main, or any commit of main picked.

**§9 Gates.** Each build gate:
- checks the six clauses case by case at the head;
- checks the clauses of the comments;
- says whether the e2e README, the walkthrough and KNOWN-LIMITATIONS are out of the piece.

The reviewer also checks the ceiling, runs its own byte check and reads the mutations' record.

# 5. Tests, the gate and posture

- **Tests and byte check:** as in §4 above.
- **Checks:**
  - `npm ci` in `renderer/bundle-viewer` and in `frontends/shell`;
  - `npm run verify` in `frontends/shell`;
  - the pull request's `Product CI — shell` run.
- **Gate classes:** open point 5.
- **Posture.** This is my reading of the paths only. I did not read docs/09, ADR-019 or ADR-020; the gates give the sentences.
  - (a) docs/09: changes nothing. No command, capability, approval or audit path changes.
  - (b) ADR-019 and ADR-020: change nothing. No admission code or wire schema changes, and no kernel, engine or protocol file.
  - (c) The page's calls: change nothing. `commands.rs` and `capabilities/` are not touched.
  - (d) Integration binary: reaches none. No Rust or Cargo file changes. The built page changes.

# 6. The three rules

The rules are from the human's message of 2026-12-17, its lines 20 to 22.
- **Rule 1** (an operation names its records beside its button): not touched. The notices are not beside any operation's button, and no operation or button changes.
- **Rule 2** (scrolling never changes a control that is not open): not touched. No control or scroll handling changes.
- **Rule 3** (opening a tool never moves the map): not touched. No tool or view code changes; only two notice texts change length.

The twin keeps all three by changing only two literals and their comments.

# 7. Paths

The twin's one file, `frontends/shell/src/project/reopenNotices.ts`, is shared with neither twin:
- the wire twin's `engine/`, `kernel/` and `protocol/` paths;
- the N2 twin's four files.

The kernel halves of string 3 rest on files in `kernel/src/project/` (open point 8).

# 8. Estimates

About 15 changed lines (11 in, 4 out) in 1 file:
- header 1/1;
- `RELINKED_FILE` 1/1;
- the new doc comment 7/0;
- `WORKSPACE_TEXT` 1/1;
- W-TEXT doc 1/1.

# 9. Open points

1. **String 3's Old differs from main's.**
   - The place: §0.1.
   - (a) Proceed: the approval names the New and not the Old, and draft ADV-2026-12-14-02 item 4 speaks of v0.2 directly (by my paraphrase: the typed sentence would be true there, and the human chooses one text all the same).
   - (b) Bring it to the human first.
   - **Recommend (a)**, with the form stating the branch's Old.
2. **How the change reaches the branch.**
   - (a) By script: the literals from the approved drafts, the comment lines from the form's fences, and the three lines that equal main's asserted equal at f579d246.
   - (b) PR 446's net diff by `git apply`. Its `--check` fails: the header hunk's context and main's `RELINKED_FILE` doc comment are not on the branch, and the '-' line of `RELINKED_FILE` differs. Under ADV-2026-12-18-11 item 1's conditions the worker would stop.
   - (c) The W-TEXT hunk alone by apply, the rest by script.
   - **Recommend (a).**
3. **S12's doc comment and the header line.**
   - (a) Add the comment and change the header, as in §2.2 items 3 and 5 (my words).
   - (b) No comment; the header names S12's words itself.
   - **Recommend (a).** It also carries D-1 into the code, as main's comment does.
4. **Naming main's form in the comments.**
   - (a) W-TEXT's doc is main's line byte for byte, and S12's names `strings-3-and-19-on-main`, as the block (v) twin's header names main's form.
   - (b) Both name the twin's node.
   - **Recommend (a).** Both clauses stay true, and the later merge of v0.2 into main has fewer differing lines.
5. **Gates.**
   - (a) The reviewer alone gates the form; the architect and the reviewer both gate the build (the wire twin's class, ADV-2026-12-18-11 item 7).
   - (b) Main's class whole.
   - **Recommend (a).** The design read is in this draft, and each build gate checks the clauses at the head.
6. **Case (ii) is untested on the branch.**
   - (a) Declare it as D-2 and add no test.
   - (b) Port main's T-R1. Not possible as it stands: the branch's panel has no line for a filter that was not applied.
   - **Recommend (a).**
7. **The Filter panel after a refused first look.** On the branch, `FilterPanel` shows "Applied:" with the saved predicate after a refused first look. This is a related claim outside the piece, and I have not judged it.
   - **Recommend:** one ledger line beside the S3 lead of ADV-2026-12-18-02 item 6, naming this place on the branch. Nothing in the twin.
8. **The wire twin and `kernel/src/project/`.** I could not see the wire twin's 13 paths.
   - **Recommend:** if any of them is `kernel/src/project/mod.rs`, `file.rs`, `resolver.rs` or `store.rs`, the build gates read the clauses' kernel symbols again at the twin's head, and the merge check reads that none of them changed since the cut.
9. **The span check on release/v0.2** (ADV-2026-12-06-40 item 3).
   - **Recommend:** the custodian runs §0.4 as adapted above before the form is committed. Main's span-check consult also recorded the hits on release/v0.2 (its step 7); I did not read it.

## The three rules (ADV-2026-12-17-39 item 4), byte-copied

The human's three rules are byte-copied below from lines 20 to 22 of `state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md`, sha256 9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9:

```text
- An operation says which records it will use, and how many when that is known, beside its button.
- Scrolling never changes a control that is not open.
- Opening a tool never moves the map.
```

The reading for the gates is the draft's section 6 above. Both build gates read it, and the form gate reads that it is here.

## As ruled by ADV-2026-12-18-14 (the custodian's words, not the human's)

1. **String 3's Old: (a), the twin goes on** (item 1). It does not go to the human again. The form states the branch's Old as the branch has it (section 1 and §0.1 above). A clause of either New that a gate finds untrue on the branch goes to the advisor before anything changes, and from the advisor to the human.
2. **How the change reaches the branch: (a), by script** (item 2). The two literals are taken from the approved drafts, at the sizes and hashes of ADV-2026-12-18-02 item 2 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-02-the-strings-3-and-19-form-committed-as-drafted-a-on-the-six-open-points-the-fence-is-item-2s-paragraph.md`). The header line and the seven doc-comment lines come from this form's fences, §2.2 items 3 and 5 above, read from the form as committed on main. The three lines that equal main's are asserted equal to main's at the merge of pull request 446, f579d2462419c5809cfb867bb453b134ba190b09. The net diff is not applied, because it does not fit the branch. Nothing is typed.
3. **The doc comment over `RELINKED_FILE` and the header line go in,** in the architect's words as the draft's fences have them (item 3). Both build gates read each of their clauses against the branch's code, the one route to a re-link and the reference to item 73 among them.
4. **Naming main's form: (a)** (item 4). W-TEXT's doc line is main's byte for byte, and the comment over string 3 names `strings-3-and-19-on-main`. At the merge of release/v0.2 into main after the tag, main keeps its own comment over string 3 and its own header line; the note is on the node `v0-2-merged-into-main-after-the-tag` (ledger 1218v).
5. **Gates: (a)** (item 5). The reviewer alone gates the form; the architect and the reviewer both gate the build. Each build gate reads the six clauses case by case at the head, as on main.
6. **Case (ii): (a), declared as D-2, no test added** (item 6). Both build gates read case (ii) in the branch's code and say so in so many words.
7. **The Filter panel after a refused first look: no new lead** (item 7). It is the fault the docs-only piece says for the branch's KNOWN-LIMITATIONS, under the human's approval of ADV-2026-12-17-05 item 2. One ledger line points there (ledger 1218v). Nothing in the twin.
8. **The wire twin and `kernel/src/project/`** (open point 8). None of the wire twin's 13 paths is under `kernel/src/project/`: the custodian's filing script read `git diff --numstat 013e36790825b61c89922756a2af1b6c7be674f3 7789dc3b78f3eb0a1db6f340e566b3f547821476`, 13 paths, none there and none `reopenNotices.ts`. The re-read the draft recommends for that case does not arise; ADV-2026-12-18-14 item 10 rests on this answer.
9. **The span check** (item 8, open point 9). The custodian runs §0.4 as adapted above after this form's commit and before its gate, on the tip of origin/release/v0.2, by a script that reads this form at its commit on main. Where the draft says before the form is committed, this answer holds.
10. **The ceiling: 30 changed lines over the one file** (item 9), as §7 above. A second file stops the piece.
11. **The three twins share no file** (item 10). They may be in work at once, each cut from the tip of its moment, with nothing merged into either (ADV-2026-12-18-11 item 11, `state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-11-the-wire-twin-option-a-its-own-net-diff-by-script-the-table-named-the-three-twins-may-be-in-work.md`; ADV-2026-12-17-53 item 5, `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-53-the-docs-only-form-stands-the-five-twins-all-wait-the-three-unbuilt-main-pieces-go-first.md`).
12. **Waiting.** When a command of the worker's moves to the background, the worker waits for its notice and sends no call whose only purpose is to pass the time or to draw a notice (ADV-2026-12-18-11 item 10, as for the wire twin).

## Amendments

(Opens empty.)

## Amendment 1 — 2026-12-18 — class 3, words only, before any code, on the reviewer's form gate of attempt 1 (D1): §4.4 step 1 compares the two figures

§4.4 step 1 also reads the two figures of ADV-2026-12-18-02 item 2 from that ruling's file at c4b8c0d23bc4fdee52d3e23e2cec80aa84f9bda4, by the script and untyped, and fails naming the string when the size or the sha256 it prints for a New differs from that string's figure; this is what answer 2 means by "at the sizes and hashes of ADV-2026-12-18-02 item 2". The reviewer's own byte check at the build does the same.
