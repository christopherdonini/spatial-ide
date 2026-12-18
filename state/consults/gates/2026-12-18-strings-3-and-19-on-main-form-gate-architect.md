VERDICT: PASS WITH NOTES — the strings 3 and 19 form at 66fdad7c (main @ 66fdad7cbc59f4aac582b7764e14bda57cde5614); class fits; ruling carried departures 1; clauses hold 6 of 6; kernel halves hold, D-2 closed, D-3 closed; D-1 stands; comments true; span answers; constitution agrees; gaps declared; ceiling fits; rules named, untouched; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none

Read at D:/wt/read-main-1218g, detached at 66fdad7c. No Correctness or Evidence finding. Five Documentation findings, each must-fix: one amendment appended to §11 before any code. Its words are at the end of this report and go to the advisor first (ADV-2026-11-27-10 item 2). Nothing goes to the human.

## Check 1. The class: fits
- The piece changes two strings the user sees. That crosses §21c's "no new user-visible behaviour" bound (AUTONOMY §21c).
- Each string states a fact about the data's state, a property under test (§21a, fourth bullet). §21b's single gate is closed to it.
- ADV-2026-12-18-02 item 8 keeps the full form with both form gates and both build gates. The form carries that in §9 and in the ruled section's item 7.

## Check 2. The ruling carried: carried, with 1 departure (placement only)
- **Item 1:** carried in substance; one departure of placement (see the last bullet).
- **Item 2:** in §0.1's conventions and in the last paragraph of §4.4. I counted the sizes by hand: New 3 is 169 bytes and New 19 is 181, so the apostrophe in "file's" is one byte.
- **Item 3:** §4.5.
- **Item 4:** §2.2 item 5.
- **Item 5:** §9. This report does it (check 4).
- **Item 6:** §2.3, and the ruled section's item 5. The ledger lead is the custodian's work, outside the form.
- **Item 7:** §0.4 step 6, and the span check's step 6.
- **Item 8:** §9.
- **Item 9:** the last sentence of §4.4.
- **Departure (item 1's "written into it where the draft says open point"):**
  - The answers stand in one section after §10. The body still reads "(open point N)" at nine places: §0.1, §0.3, §2.1's kernel-half line, §2.2 item 5, §2.3, §4.5, D-2, D-3 and §9.
  - D-2 and D-3 still say "not re-read here" and "Not read here".
  - Every reference resolves, because the ruled section keeps the draft's numbers 1 to 6. So nothing of the ruling is lost.
  - It is still not the letter of item 1. The advisor should hear it in one line. Amendment item 1 below maps the references.

## Check 3. The §2.1 clauses: 6 of 6 hold (the two placeholder rows apart)
**String 3**
- **"The project opened with the file you chose": holds on N and R.**
  - Shell: `reopenApply` pushes `relinkedFileNotice` only when `reopened.relinked` is set and the check is not empty. `admitProject` sets `relinked: relink !== null`.
  - `relinkOffer` offers the choice in `not_found`, and in `refused` with owner `REOPEN_LOCATOR_REFUSAL_NOTICE`, a reopen, and nothing in flight.
  - `handleRelink` then calls `reopenPath(folder, reopenRetryOptions(options, { relink: file }))`. `reopenRetryOptions` keeps the relink across a later answer.
  - Kernel: see check 4.
  - N also covers S11-none (no location recorded, `Data::NotFound(None)`). The clause holds there too.
- **"and it records that file's place when you save it": holds on N and R.** Kernel: see check 4.
- **"That file differs from what the project recorded when it was saved": holds.** `reopenApply` gates S12 on a non-empty `check.observed` or `check.admission`. `open_project` computes `file.dataset.check(&ds)` over the dataset opened from the relink path.
- **`{parts}`: holds.** It stays at the end. `partsOf` puts a space before each part.
  - T-6 (`the changed-file notice names each component`) splits New 3 into four sentences: "...save it." / "...saved." / " File differences: ..." / " Differences in how the data was opened: ...".
  - "size" and "crs" each fall in exactly one sentence, so the test stays green.

**String 19**
- **First clause: holds.**
  - `hiddenTextMembers` adds `filter`, `filter clauses` and `style` only when `holdsHiddenText` is true. `holdsHiddenText` is `HIDDEN.test`.
  - `HIDDEN` (`shownText.ts`) is Cc plus U+061C, U+200E, U+200F, U+202A to U+202E and U+2066 to U+2069: the twelve Bidi_Control characters.
- **"The text was not changed": holds in every case (i) to (vi).**
  - (i) With no clauses, `handleReopened` sets `activeFilterRef.current = reopened.workspace.filter` and dispatches it as it is.
    - With clauses, it copies `clause.text` as it is and sets `combineClauses(clauses)`. `combineClauses` (`workspace/filterClauses.ts`) is the same rule as the kernel's `combine` (`kernel/src/project/file.rs`), and the reader's `workspace` refuses any saved filter that is not `combine(clauses)`. So the view gets the saved filter's text.
    - T-13 (`App.reopen.test.tsx`) asserts this with clauses: the first query and the save both carry the file's text.
    - The form's evidence covers only the no-clause branch (finding D-B).
  - (ii) F1's case (the reopen's first look is refused). App.tsx writes `activeFilterRef.current` in only five places: `commitFilterChange`, the reset in `handleAdmitted` (which runs before `handleReopened` sets the saved filter), the two branches of `handleReopened`, and `handleRecovered`.
    - `applyFilter` calls `commitActiveFilter` only when `outcome.kind === "issued"`.
    - `FilterPanel` shows "Saved with the project, not applied to the map: {appliedFilter.predicate}".
    - T-R1 exists in `App.reopenNotApplied.test.tsx`.
  - (iii) The clauses: `clause.text` is copied as it is. T-13 asserts it at a save.
  - (iv) to (vi) The style:
    - `readStyleDocument` returns values as they stand. For (v) it drops the match from the state and returns `match.column`. For (vi) it returns `null`.
    - No path writes the saved text at the open. The saved style is replaced only by a later save, which O-18 and W-STYLE state.
    - T-9 (`openProject.test.ts`) asserts W-TEXT with `["style"]` beside O-18.
- **The case of 2026-12-06** (ADV-2026-12-14-07 item 3; ADV-2026-12-06-14 item 3): the new sentence is true for it, (v) and (vi) above. By item 3 of the approved draft it needs no record.
- **"so what you see may not show everything it contains": holds, hedged by "may".**
  - `FilterPanel` renders `appliedFilter.predicate` as it is on all three lines.
  - The form's supporting sentence "which holds no workspace text" is not exact. O-18's column is a string of the saved style, and `reopenApply` passes it through `shownText`. That supports the clause, but the form's sentence is wrong (finding D-C).
- **`{members}`: holds.** It is held once and joined with `", "`.

## Check 4. The kernel halves (ADV-2026-12-18-02 item 5): hold. D-2 is closed and D-3 is closed.
**String 3, first clause on N and R.**
- In `Projects::open_project` (`kernel/src/project/mod.rs`), the data step takes the relink before `data_at`:
```text
        let path = match relink {
            Some(at) => at.to_path_buf(),
```
- The engine's `Dataset::path` (`engine/src/dataset.rs`) holds the path it was opened with. The relink is used whatever the answer, a copy included. It is also written to `locations.json` at step 6 (`relinked`).

**String 3, second clause on N and R.**
- `Projects::save` builds the reference from the open (`DatasetRef::linked(uri.clone(), ds)`). It judges it from the path the data was opened from:
```text
        let judged = judge(&reference, ds.path(), &folder);
```
- It writes `judged.reference` into `project.spatial` (`replace`, whole or not at all), and `absolute(ds.path())` into `locations.json`.
- `judge` (`kernel/src/project/resolver.rs`) always carries `machine-recorded`. It adds `project-relative` only when the data is inside the folder, reached without a link and spelled canonically. That matches item 73.

**String 19, second clause: the kernel alters no character of the workspace text.**
- `read_project` (`kernel/src/project/file.rs`) is the strict parse plus `check_spelling`. `filter` and `clauses` copy the decoded strings (`text(...).to_string()`).
- `style_document` refuses any style whose `to_canonical_json()` is not equal to the value read.
- `opened_of` (`mod.rs`) moves `w.filter` and each `c.text` into the reply unchanged. It writes the style again from the accepted canonical value; the reader proved that value equal to the file's.
- In one respect the file's bytes differ from the text: JSON escape spellings are decoded. That is how the text is represented in the file, and the text itself is not altered.

## Check 5. D-1 stands
- `SaveFailure::LineageNotKept` is returned in `Projects::save` before any write. Only a later version's project file or a hand-edited one reaches it (KNOWN-LIMITATIONS item 71), so it is outside ordinary use.
- Other refused saves also leave `project.spatial` as it was. `ProjectFileUnwritable`, after the `locations.json` write, re-writes the place the relinked open already wrote.
- In each case the user is shown the save refused, so the clause's condition "when you save it" is not met. No new gap.

## Check 6. The doc comments and the header sentence: all true. None is the human's wording, and no words are needed.
- **S12 doc New:**
  - the provenance sentences hold once the byte check passes;
  - "first sentence is true for both routes" holds (checks 3 and 4);
  - "The open is on the file chosen, and its place is recorded when the project is saved" holds (check 4);
  - the last sentence is main's, carried over, and true for `LineageNotKept` (check 5).
- **W-TEXT doc New:**
  - "only tests it" holds (`holdsHiddenText` is `HIDDEN.test`);
  - "gives the saved filter and the clauses' texts to the view as they are" holds (case (i), both branches);
  - "a refused first look commits no filter change" holds (case (ii));
  - the `readStyleDocument` clause holds (cases (iv) to (vi)).
- **Header:** the Old is main's line 10 of the file, the sixth text line of the header comment. After the change "Every other text" no longer covers W-TEXT, which is true.

## Check 7. The span check: it answers the seven steps, with notes
- Steps 1, 2, 6 and 7 are answered.
  - Step 2 finds no place on main outside the records except the four named lines of `reopenNotices.ts`.
  - Step 6 names both pieces, and the custodian's note covers the wire part.
  - Step 7 records the twin's hits.
- Step 3 gives the number of changed paths for each branch, not the paths.
- Step 4 gives a per-branch result line, not the printed `git diff -U0`. Its "0 touch" cannot be re-read from the filing.
- Step 5 lists the files.
- **Commit mismatch:** the check ran at 647f77db, before the commit, as ADV-2026-12-06-40 item 3 orders. The header's Order item 3, §0.4 step 2 and §9 say "at the form's commit".
  - The brief's diff statement covers only kernel/, engine/, frontends/, protocol/ and renderer/. It does not cover `KNOWN-LIMITATIONS.md` at the root.
- No finding calls for a class 9 amendment, and no branch changes either string. Finding D-D asks for a record line, not a change.

## Check 8. Design and constitution: agrees
- "records ... when you save it" claims no undo (docs/01, the derived rule "Auditable beyond revertible"). A save replaces `project.spatial` whole or not at all (`replace`), which is the transactional workspace mutation of ADR-006.
- "The text was not changed" claims no conversion; it states that none happened, which is true (docs/01, principle 8).
- "may not show" is a hedge, not a guarantee.
- The planned comments claim nothing beyond checks 3 to 6.
- §1 holds: the change is two literals, two doc comments and one header sentence in one file. Every may-not claim is consistent with §2 and §8.

## Check 9. Predictions, invalidators, gaps and block-on-sight: testable, and the gaps are declared
- **M-S3:** `relinkedFileNotice` would equal `changedFileNotice`, so the assertion "the re-linked notice is not the first one" fails.
- **M-S19:** "filter and style" fails `toContain("filter, style")`. T-9 and T-13 compare against the builder, so they stay green.
- **M-BC3 and M-BC19:** each full stop is present in its New.
- Invalidators 1 to 5 and §8 items 1 to 12 can each be checked at the build gate.
- **The e2e gap (OP2) is declared as D-4**, with §4.5's reason: no suite reads either string. S12 is reachable in the shipped app (a re-link plus a changed file), and the gap is declared, not hidden. D-5 declares the twin.

## Check 10. The ceiling: fits
§7 allows one file and at most 40 lines. The estimate, about 17, matches §2.2: header 2, `RELINKED_FILE` 2, its doc comment at most 9 (git may count its unchanged last line as unchanged), `WORKSPACE_TEXT` 2 and the W-TEXT doc 2.

## Check 11. The three rules: named, untouched
- §10 names each of lines 20 to 22. Its words are labelled paraphrases, not marked verbatim. Rule 1's label leaves out "and how many when that is known"; that is acceptable for an unquoted label.
- For each rule, §10 says the piece does not touch it and says how it keeps it (§8 item 3).
- As planned, the piece touches none: it changes text constants and comments only.

## Check 12. Posture
Posture (a) changes nothing: two display strings and comments; no grant, socket, log or network path (docs/09).
Posture (b) changes nothing: no data-plane admission code is touched (ADR-019, which is Proposed; ADR-020).
Posture (c) changes nothing: no Tauri command and no file under `capabilities/`.
Posture (d) reaches none: no Rust file changes. The only test binary of `src-tauri`, `tests/sole_caller_scan.rs`, reads `src/publish.rs`. The literals reach the page that `tauri::generate_context!` in `src-tauri/src/lib.rs` bundles into the app.

## Findings
All five are Documentation: none blocks, and each is fixed by one amendment before any code. No Correctness, Evidence or Architecture finding.
- **D-A:** the placement departure of check 2.
- **D-B:** §2.1 case (i) gives evidence only for the no-clause branch (`handleReopened`, `combineClauses`, file.rs `combine` and `workspace`).
- **D-C:** §2.1's last-clause row says the `shownText` list "holds no workspace text". O-18's column is saved-style text (`readStyleDocument`, `reopenApply`).
- **D-D:** the span check's commit is worded three ways (header Order item 3, §0.4 step 2, §9), and the filing has no evidence covering `KNOWN-LIMITATIONS.md` between 647f77db and 66fdad7c. Its steps 3 and 4 are filed as summaries.
- **D-E:** D-2, D-3 and §0.3 still read as unread. This gate closed them (check 4).

## Proposed amendment (append to §11; to the advisor first; none of it is the human's words)
````text
## Amendment 1 — 2026-12-18 — class 1, written after the architect's form gate of attempt 1 was seen, before any code: the gate's readings recorded; no string, clause, place or ceiling changes

1. **Open points.** Each "(open point N)" in the body is answered by item N of the section "Open points, as ruled by ADV-2026-12-18-02"; that section's item 7 answers no reference in the body.
2. **D-2 and D-3 closed** by the architect's form gate (`state/consults/gates/2026-12-18-strings-3-and-19-on-main-form-gate-architect.md`, check 4), read at 66fdad7cbc59f4aac582b7764e14bda57cde5614: `Projects::open_project` opens a `relink` before `data_at`, and `Projects::save` judges the place with `judge` from the path the dataset was opened from and writes it into `project.spatial` and `locations.json` (`kernel/src/project/mod.rs`, `kernel/src/project/resolver.rs`); `read_project` and `opened_of` pass the filter's predicate and each clause's text through as read, and the style only in the canonical form the reader proved equal to the file's (`kernel/src/project/file.rs`, `kernel/src/project/mod.rs`). §0.3's second and third bullets and §2.1's "The kernel half" are read with this item.
3. **§2.1, the row of "so what you see may not show everything it contains."** Its words "which holds no workspace text" are wrong: the list holds O-18's column, a string of the saved style (`readStyleDocument`'s `colourByNotRestored`, bounded by `reopenApply` for O-18's notice alone). The clause's reading stands.
4. **§2.1, case (i), with clauses.** `handleReopened` gives the view each `clause.text` as read and the filter `combineClauses` builds from them, the rule by which the reader refuses any other saved filter (`combine` and `workspace` in `kernel/src/project/file.rs`); T-13 in `App.reopen.test.tsx` asserts it.
5. **The span check's commit.** It ran at 647f77db1b1e5fb6a16495e970147e3ba7cd925b, before this form's commit, as ADV-2026-12-06-40 item 3 orders; "at the form's commit" in the header's Order item 3, §0.4 step 2 and §9 means that run. [The custodian's script output of `git diff --name-only 647f77db 66fdad7c`, byte-copied and marked, showing no path outside `state/`, `governance/` and `site/`; if any other path shows, this item goes to the advisor instead.] Its steps 3 and 4 are filed as counts and per-branch results; the build gates read §0.4 step 5's files again against what lands (§9).
````
The bracket in item 5 is not a placeholder to be committed. The custodian replaces it with the script's output before the commit, or sends item 5 to the advisor.

## Files read (whole or the part)
- governance/forms/frontends/STRINGS-3-AND-19-ON-MAIN-PREREGISTRATION.md, whole.
- state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-02-the-strings-3-and-19-form-committed-as-drafted-a-on-the-six-open-points-the-fence-is-item-2s-paragraph.md, whole.
- state/drafts/2026-12-18-strings-3-and-19-on-main-architect-draft.md: from its §9 tail to the end (open points 1 to 6, files read, departures), and an "open point" Grep.
- state/consults/2026-12-18-strings-3-and-19-on-main-span-check-before-the-form.md, whole.
- state/directives/2026-12-15-the-humans-message-adv-2026-12-14-02-14-07-14-13-and-15-09-approved.md, whole.
- state/consults/2026-12-14-advisor-draft-adv-2026-12-14-02-for-the-humans-approval-string-3-one-clause-untrue-and-new-words-not-the-humans-words.md, whole.
- state/consults/2026-12-14-advisor-draft-adv-2026-12-14-07-for-the-humans-approval-string-19-one-clause-untrue-in-a-second-case-and-new-words-not-the-humans-words.md, whole.
- state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-10-g-ac10-wording-5-held-out-the-shell-form-may-be-committed-the-four-approvals-placed.md: items 5 to 7, by Grep.
- state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-40-the-strings-pieces-the-seven-groups-and-their-order-span-checks-before-each-form-and-the-twins-after-each-merge.md: items 3 to 5, by Grep.
- state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-39-the-design-message-item-3-noted-at-the-migration-plans-end-three-rules-on-shell-forms-the-finishing-pass.md: item 4, by Grep.
- state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-for-the-humans-approval-on-all-the-strings-of-the-sitting-so-far-not-the-humans-words.md: items 3 to 6, by Grep.
- state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md: lines 18 to 23.
- governance/forms/frontends/G-AD-PART-AD-STRINGS-PREREGISTRATION.md: the Amendment headings and Amendment 4.
- state/consults/gates/2026-12-14-strings-g-ad-part-ad-seventeen-strings-form-gate-architect.md: the F1 lines, by Grep.
- ADV-2026-12-17-53, ADV-2026-12-14-08 and ADV-2026-12-14-03: not opened. The form's use of them needed no check beyond their names in the Authority.
- frontends/shell/src/project/reopenNotices.ts, whole.
- frontends/shell/src/project/openProject.ts, whole.
- frontends/shell/src/project/shownText.ts: `HIDDEN`, `holdsHiddenText`.
- frontends/shell/src/style/document.ts: `matchOf`, `readStyleDocument`.
- frontends/shell/src/App.tsx: `commitFilterChange` and the spans before it; `handleAdmitted`'s reset; `handleReopened`; the issued branch of `applyFilter`; a Grep of the `activeFilterRef` writers.
- frontends/shell/src/filter/FilterPanel.tsx: the not-applied and Applied lines, by Grep.
- frontends/shell/src/admission/AdmissionPanel.tsx: `relinkOffer` to `reopenRetryOptions`, and `handleRelink`.
- frontends/shell/src/workspace/filterClauses.ts: `combineClauses`.
- frontends/shell/src/project/reopenNotices.test.ts: lines 1 to 72.
- frontends/shell/src/App.reopen.test.tsx: T-13.
- Test names in frontends/shell/src/App.reopenNotApplied.test.tsx, and the builder Greps in openProject.test.ts.
- frontends/shell/src-tauri/src/lib.rs and tests/sole_caller_scan.rs, by Grep.
- kernel/src/project/mod.rs: `Projects::save` (head), `open_project`, `open_project_command`, `opened_of`, `data_at`.
- kernel/src/project/resolver.rs: the module doc and `judge`.
- kernel/src/project/file.rs: lines 1 to 180, `combine`, and `typed` to `style_document`.
- engine/src/dataset.rs: `path`, the constructor's field, and the open functions, by Grep.
- KNOWN-LIMITATIONS.md: items 71 to 74.
- docs/01_Principles.md: the principles' list and the derived rules.
- docs/09_Security_and_Privacy.md: the headings and lines 1 to 30.
- ADR-019 and ADR-020: Status, by Grep.
- ADR-006: the auditable sentence, by Grep.
- governance/AUTONOMY.md: §21 to §21d.
- docs/PREREGISTRATION-TEMPLATE.md: the full form and the classes.

REPORT PATH: state/consults/gates/2026-12-18-strings-3-and-19-on-main-form-gate-architect.md

No call was refused.
