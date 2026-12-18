VERDICT: PASS WITH NOTES — strings 3 and 19 twin at 5ce33eaf; clauses hold 6 of 6; the case of 2026-12-06 holds; case (ii) read; comments true; landed as planned yes; literals the approved words yes; the new pre-check checks less than the form asks no; places that stay out, true; gaps stand; constitution agrees; rules untouched, kept; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none — reviewed cut/strings-3-and-19-twin-on-release-v0-2 @ 5ce33eaf56ef5c3fe9c4d5dcd9d062ad21075730 (base 270ab47fa7e4cfcdcb601b8c129267860263a945); records read at main e462bb0e9f8fa67a82e915132a006c4d75c1b648

Mapped onto governance/AUTONOMY.md §22: I found no Correctness finding and no Evidence finding. There are two Documentation findings (F-1 and F-2 below). Neither blocks.

## Check 1: the six clauses, case by case at the head (code read in D:/wt/s319twin)

The re-link has one route on the branch. In `AdmissionPanel.tsx`, `handleRelink` is reached only from the `not_found` state's button and from the dev-only `e2eRelinkFile` hook, which also requires `not_found`. The question's two buttons only carry forward a relink the run already has. Grep found no relink offer anywhere else in the shell's src: `RefusalBlock` has none, and `admitDataset.ts` only has the type. In the kernel, `data_at` (kernel/src/project/mod.rs) returns `Data::NotFound` only in its machine-location arm. A project-relative locator goes to `check_inside`, which gives `Data::At` or `OpenFailure::TargetRefused`. So route R does not exist on the branch.

String 3 (New 3):
1. "The project opened with the file you chose" holds. Evidence: `admitProject` (openProject.ts) sets `relinked: relink !== null`, and `reopenApply` shows `relinkedFileNotice` only when `reopened.relinked` is set. In `Projects::open_project` step 5, `path` is the `relink` whenever one is given, ahead of `data_at`; with a copy answer and a relink, `found` is `None`. `open_under` admits that path.
2. "and it records that file's place when you save it" holds. Evidence: `Projects::save` calls `judge(&reference, ds.path(), &folder)` on the opened dataset (the relink path) and writes the result into `project.spatial`. On every save it also writes `locations.json` from `absolute(ds.path())`. `open_project` step 6 already writes `locations.json` after a relink, and the clause does not deny that. D-1 is carried: `SaveFailure::LineageNotKept` returns before `write_project` and before any machine-store write.
3. "That file differs from what the project recorded when it was saved{parts}" holds. Evidence: the check is `file.dataset.check(&ds)` on the dataset that was opened (dataset_ref.rs `check`), and S12 shows only when `observed` or `admission` is not empty (`reopenApply`). `{parts}` appears once, at the end, and `partsOf` puts a space before each part.

String 19 (New 19):
4. "Saved text in {members} contains invisible characters or characters that change the direction of text" holds. Evidence: `hiddenTextMembers` adds `filter`, `filter clauses` or `style` only when `holdsHiddenText` (`HIDDEN`: Cc plus the Bidi_Control set, in shownText.ts) finds such a character. `{members}` is filled once, joined by a comma and a space.
5. "The text was not changed" holds in every case:
   - **(i) A filter that reaches the map.** The kernel's `workspace` (file.rs) refuses a filter that is not `combine(&clauses)`. `filter` and `clauses` take the text through `text`, which returns the string as read. `opened_of` passes the predicate and each clause's text through unchanged. `handleReopened` sets `activeFilterRef` to `combineClauses(clauses)` (the same rule) or to `reopened.workspace.filter`.
   - **(ii) The first look is refused. Case (ii) was read in the branch's code, at the head.** The rejected arm of `reportViewportOutcome` calls `setViewportRefusal(formatRefusal(...))`, and for a session-ended code also `endSession`. `endSession` → `endSessionForDataset` → `handleSessionEnded` sets session-ended state and hover and dispatches `resource.generationEnded`. In workspaceState.ts that is `endGeneration` → `endViewGeneration`, which applies only `selection.end` and `inspect.set`. Nothing calls `commitFilterChange`, the only filter commit, so `activeFilterRef` and the view's filter are left as they were. No test on the branch asserts this (there is no `App.reopenNotApplied.test.tsx`), which is D-2.
   - **(iii) The clauses.** `handleReopened` copies `clause.text` as it is.
   - **(iv) to (vi) The style.** `readStyleDocument` (style/document.ts) passes every value through as it stands. With O-18 it leaves the match out of the state; with W-STYLE it returns `null`. The kernel's `style_document` accepts only a style already in canonical form, and `opened_of` writes it out again unchanged.
6. "so what you see may not show everything it contains" holds, and is hedged by "may". `FilterPanel` renders `Applied: {appliedFilter.predicate}` as it is.

**The case of 2026-12-06** (ADV-2026-12-14-07 item 3: the saved style or its Colour by not applied) holds. Under O-18 and under W-STYLE, `readStyleDocument` changes no value, and the file's text is unchanged at the open. A later save replacing the saved style is a separate user action, and the O-18 and W-STYLE notices say so.

**Untrue clauses: none.** Nothing goes to the advisor under ADV-2026-12-18-14 item 1.

## Check 2: the comments (§2.2), as landed

**The doc comment over `RELINKED_FILE`** (seven lines). Each clause is true at the head:
- "words are those of ADV-2026-12-14-02 item 2, which the human approved": the approval file of 2026-12-15 names ADV-2026-12-14-02.
- "copied by script from that filed draft": the second worker report (lead) gives the byte-check figures. The proof of the bytes is the reviewer's byte check.
- "which the form of the strings piece `strings-3-and-19-on-main` names": main's STRINGS-3-AND-19-ON-MAIN-PREREGISTRATION.md names both draft paths (Grep count 2).
- "the one route to a re-link in this version: the data file not found where this machine recorded it, or no place for it recorded on this machine (`handleRelink` ...)": as in check 1. `Data::NotFound(None)` covers no `locations.json` and no entry; `Data::NotFound(Some)` covers a recorded path that is missing.
- "A refusal at the place the project file records offers no re-link (KNOWN-LIMITATIONS item 73)": item 73 at the head says exactly this, and the code agrees (`data_at`, `reopenRefusalPlace` → `REOPEN_LOCATOR_REFUSAL_NOTICE`).
- "The open is on the file chosen, and its place is recorded when the project is saved": `open_project` step 5 and `Projects::save`.
- "a save that is refused records nothing (`SaveFailure::LineageNotKept`, KNOWN-LIMITATIONS item 71)": true of the case the parenthesis names, because `LineageNotKept` returns before any write. Item 71 at the head is that case. Read alone, "a save that is refused" is wider than that. A later save that fails at `replace` (`ProjectFileUnwritable`) leaves the `locations.json` it wrote, and KNOWN-LIMITATIONS item 62 says so. But after a re-link the open's step 6 has already written that same place, so the refused save changes nothing in this comment's context. No finding.

**W-TEXT's doc line.** It is the same as main's line (see check 3). Each clause is true at the head:
- the members list;
- `hiddenTextMembers` only tests;
- `handleReopened` passes the texts as they are;
- "a refused first look commits no filter change", by `reportViewportOutcome` as read in case (ii);
- `readStyleDocument` re-normalises no value under whole, O-18 and W-STYLE.

**The header line.** "S12's words are named in its own doc comment, and W-TEXT's in its own" is true: both doc comments name their source. With it, "Every other text ... the rest from ADV-2026-11-20-05 item 2" no longer covers either new text. The text of `REOPEN_LOCATOR_REFUSAL_NOTICE` was already under that clause before the piece, and it is in ADV-2026-11-20-05 (Grep).

No amendment is proposed.

## Check 3: what landed against what was planned (twin.diff and twin.numstat)

There are four hunks, and every changed line maps to one of §2.2's five changes:
- **Item 5 (header line):** one line out, one line in. The '-' line reads the same as the form's Old fence, and the '+' line the same as its New fence.
- **Items 1 and 3 (`RELINKED_FILE` and its new doc comment):** one line out (the branch's Old, the same as §0.1) and eight in. Seven are the doc comment, each line reading the same as the §2.2 item 3 fence. The eighth is the New 3 declaration.
- **Item 2 (`WORKSPACE_TEXT`):** one line out, one line in.
- **Item 4 (W-TEXT doc):** one line out, one line in.

That is 11 in and 4 out, which agrees with twin.numstat and with §8. No other line of the file changed, and there is no other file. §7 holds: 15 changed lines over the one file, against a ceiling of 30.

**The literals.** The New 3 literal's content is the same words as item 2 of ADV-2026-12-14-02 (its one paragraph, without the indent). The New 19 literal's content is the same words as item 2 of ADV-2026-12-14-07. This is by reading; the bytes are the reviewer's check.

**The three lines named equal to main's** (`RELINKED_FILE`, `WORKSPACE_TEXT` and the W-TEXT doc line) read the same as main's lines in the records checkout at e462bb0e9. The form names f579d246; I did not read that commit.

## Check 4: the two pre-check scripts (precheck.diff; w-02-precheck.mjs and w-03-precheck.mjs read whole)

The new script makes ADV-2026-12-18-19 item 1's two changes:
- It drops the seven-lines-absent loop and checks instead that none of the five text lines stands in the file and that the seven lines do not stand as one consecutive run.
- Its summary line now prints only inside the branch where that holds. Before, it printed whatever the result.

It makes one other change: a guard on the line above `RELINKED_FILE`. The new lines, byte-copied from precheck.diff (`>` lines with the marker kept):
```
> const above = ri > 0 ? lines[ri - 1] : "";
> console.log("line above RELINKED_FILE begins: " + above.slice(0, 30));
> if (!above.startsWith("const CHANGED_FILE = ")) L.fail("line above RELINKED_FILE");
```
The old script crashed on a missing or first-line `RELINKED_FILE`; the new one fails with a name. It is no weaker. The second report discloses it (see F-1).

**It does not check less than the form asks.** §2.2 item 3 says the branch has no doc comment over `RELINKED_FILE`. Both scripts prove that the same way: the line above it must begin `const CHANGED_FILE = `. The new script adds the five-line and seven-line-run absence. The only thing dropped is that `/**` and ` */` be absent from the file, which the form never asks and which no file with doc comments could meet. The shape check (seven lines, `/**` first, ` */` last) is the same in both.

## Check 5: the places that stay

The e2e README, MANUAL-WALKTHROUGH.md and KNOWN-LIMITATIONS.md at the head are out of the piece. Grep on fragments of both Olds and both News found nothing in them that quotes either string; the one hit, "invisible characters" in KNOWN-LIMITATIONS item 66's comment, is unrelated. The e2e folder has no reference to either constant or builder. The re-link statements there still hold with the new words:
- KNOWN-LIMITATIONS item 73 says no re-link is offered at a refusal at the recorded place.
- Item 62 says "so does an open that follows a re-link", meaning `locations.json` is written at that open.
- The e2e README's R9 line says the re-link slot's file opens the project.

None of them is made untrue.

## Check 6: the declared gaps (§5)

- **D-1 stands:** `LineageNotKept` refuses before any write.
- **D-2 stands:** case (ii) is read, and no branch test asserts it.
- **D-3 stands:** no e2e step or walkthrough row shows either string.

## Check 7: the design and the constitution

- Neither New claims an undo (docs/01 derived rule "Auditable beyond revertible"; ADR-006). New 3's "records ... when you save it" states what `Projects::save` writes. It says nothing about reversibility.
- No silent conversion is claimed (docs/01 derived rule "CRS is a type"; principle 8).
- No guarantee goes beyond the code: the "may" in New 19 is hedged, and D-1 bounds New 3.
- §1's may-not claims hold of what landed:
  - Nothing claims route R; the comment says there is no re-link there.
  - Nothing claims a test of case (ii); the W-TEXT doc states a code fact, not a test.
  - Nothing claims e2e or walkthrough display.
  - Neither New is called the human's typed words; both comments say "which the human approved".
  - There is no performance figure and no ADR change.
  - The only mention of main is the name of main's form, as ruled in ADV-2026-12-18-14 item 4.

## Check 8: the three rules (lines 20 to 22 of the 2026-12-17 directive, byte-copied in the form)

All three are untouched and kept:
- **Rule 1 (records beside a button):** untouched. The diff changes two notice literals and three comments; no operation or button.
- **Rule 2 (scrolling):** untouched. No control, scroll handler or event code is in the diff.
- **Rule 3 (opening a tool never moves the map):** untouched. No tool, view or camera code is in the diff; only the notice texts' content and length change.

## Check 9: posture

Posture (a) changes nothing: the diff touches no command, capability, approval, audit path or predicate admission (docs/09 headings: Posture, Capability grants, Threats, Local listening sockets, Predicate admission, Telemetry).
Posture (b) changes nothing: no admission code, ticket or origin path, wire schema, or kernel, engine or protocol file changes (ADR-019, which is Proposed and binds nothing; ADR-020, Accepted 2026-08-13).
Posture (c) changes nothing: `commands.rs` and the files under `capabilities/` are not in the diff, and the page calls nothing new.
Posture (d) reaches none: no Rust or Cargo file changes. The built page the shell bundles changes, and no integration test binary does.

## Findings

**F-1. Documentation, non-blocking.** The new pre-check makes a third change, beyond the "two changes and no other" of ADV-2026-12-18-19 item 1: the `above` guard (check 4).
- **Evidence:** precheck.diff, second hunk; the second worker report's "Departure" line discloses it.
- **Effect:** it makes the check no weaker, so item 4's route to the advisor (a check asking less) does not arise.
- **Must-fix before the merge:** the pull request body names this departure beside the two named changes.

**F-2. Documentation, non-blocking; a record on main, outside the pull request.** The filed second worker report, state/consults/gates/2026-12-18-strings-3-and-19-twin-on-release-v0-2-build-worker-report-2.md, ends with a REPORT PATH line that names the first report's path, without the `-2`. Byte-copied:
```
REPORT PATH: state/consults/gates/2026-12-18-strings-3-and-19-twin-on-release-v0-2-build-worker-report.md
```
- **Must-fix before the merge:** an appended note in the filing record or the gate-log row says that this line names the first report and that the file is `-2`. The filed report is not edited.

**No Correctness or Evidence finding.**
- Not a finding, outside the piece: `reopenApply`'s doc on the branch still says the filter and the clauses apply whole and as saved (O-16). This is the fault ADV-2026-12-18-14 item 7 already places with the docs-only piece.
- No ADR skeleton is owed; no decision is missing.

## Files read (whole unless a part is named)

Records checkout D:/wt/read-main-1218zd:
- governance/forms/frontends/STRINGS-3-AND-19-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md.
- state/directives/ ADV-2026-12-18-14, ADV-2026-12-18-19 and ADV-2026-12-18-02 rulings (each whole). Also a Glob listing of `adv-2026-12-18-*`.
- state/directives/2026-12-15-the-humans-message-adv-2026-12-14-02-14-07-14-13-and-15-09-approved.md.
- state/consults/2026-12-14-advisor-draft-adv-2026-12-14-02-... and ...-adv-2026-12-14-07-..., both whole.
- state/consults/gates/2026-12-18-strings-3-and-19-twin-on-release-v0-2-build-worker-report.md and ...-report-2.md.
- frontends/shell/src/project/reopenNotices.ts: lines 1 to 50 and line 124, plus a Grep.
- governance/forms/frontends/STRINGS-3-AND-19-ON-MAIN-PREREGISTRATION.md: a Grep count only.
- state/directives/: a Grep for one fragment of `REOPEN_LOCATOR_REFUSAL_NOTICE`.
- Not read, though listed in the brief: the form gate report; and lines 20 to 22 of the 2026-12-17 directive, which I took as byte-copied in the form.

Custodian's folder D:/wt-data/s319twin-gate-1218/ref: twin.diff, twin.numstat and precheck.diff.

Worker's folder D:/wt-data/s319twin-build-1218/w: w-02-precheck.mjs and w-03-precheck.mjs.

Head D:/wt/s319twin:
- frontends/shell/src/project/reopenNotices.ts (whole) and reopenNotices.test.ts (whole).
- openProject.ts, `admitProject` through `reopenApply`.
- shownText.ts, `HIDDEN` and `holdsHiddenText` (Grep).
- admission/AdmissionPanel.tsx: `reopenPath`, `handleRelink`, the e2e hooks and the question and not_found JSX. Also Greps over admission/ and src/ for relink.
- App.tsx: `endSessionForDataset`, `dispatchSessionEndedToOwner`, `commitFilterChange`, `handleAdmitted`'s reset tail, `handleReopened`, `endSession`, `reportViewportOutcome`, and the first-look call.
- workspace/workspaceState.ts `endGeneration`; workspace/viewTransitions.ts `endViewGeneration`.
- style/document.ts `readStyleDocument`; filter/FilterPanel.tsx (Grep).
- Test names T-9 and T-13 (Grep); a Glob for App.reopenNotApplied.
- kernel/src/project/mod.rs: `Projects::save` with its doc, `Data`, `open_project` with its doc, `opened_of` (part) and `data_at`.
- kernel/src/project/resolver.rs, the module doc through `reached_through_link`.
- kernel/src/project/file.rs: `combine`, `text`, `workspace`, `filter`, `clauses` and `style_document`.
- kernel/src/dataset_ref.rs `check` (part).
- KNOWN-LIMITATIONS.md: items 62, 66 (comment line), 71 and 73.
- frontends/shell/e2e/README.md (the R9 line by Grep); MANUAL-WALKTHROUGH.md (Grep, no hit); the frontends/shell/e2e folder (Grep, no hit).
- docs/01_Principles.md: the principles and derived rules.
- docs/09_Security_and_Privacy.md: headings.
- ADR-019 and ADR-020: Status and headings.
- ADR-006: a Grep on save and side effects.

REPORT PATH: state/consults/gates/2026-12-18-strings-3-and-19-twin-on-release-v0-2-build-architect.md

No call was refused.
