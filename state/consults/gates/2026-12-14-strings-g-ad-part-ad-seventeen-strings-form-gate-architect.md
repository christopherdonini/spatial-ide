# G-AD, the Part AD strings: the architect's form gate, attempt 1, at 77bfc335

*Filed by the custodian. The report of the architect's form gate of G-AD, attempt 1, at the form's commit 77bfc335 (node:strings-g-ad-part-ad-seventeen-strings@form-gate-architect). By the facts script its first call was at 2026-12-14T13:26:04.716Z and its last at 2026-12-14T13:39:18.644Z, on claude-opus-5-5 alone, its calls Read 92, Grep 117, SubagentHandback 1; none into the main checkout. Received before 2026-12-14T13:40:26Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (19964 bytes, sha256 6695c69f1e81ddb696fec438b23ceb22d7c5673fb5ef7c70d5b69666982f383f). Nothing is changed.*

*Gate-log row 1114 (state/gate-log.json).*

---

VERDICT: PASS WITH NOTES. Detached @ 3f4a32551af9e29b02e3c7e54a714264f21d816c; the form is read at its commit 77bfc335. Every New of the human's matches its filed source byte for byte. One clause is untrue beyond the named one (finding F1, string 19 in the `filter` case), and the form's invalidator 1 is met by it: no code before the advisor answers. Seven Documentation findings are must-fix in one appended amendment before code.

The gate's frame (AUTONOMY §22, as the 2026-10-05 directive section 2 recasts it):
- Correctness: F1 is a claim of a limit ("Untrue clauses: one") that the code does not support. The form's own invalidator 1 holds the build on exactly this event, so the gate routes it and does not fail the form. This follows the G-N1 form gate's handling of a met invalidator (gate-log row 1113). The advisor may read F1 as a fail instead; that reading is the advisor's to make.
- Evidence: none.
- Documentation: findings F2 to F8, must-fix before code.

## Check 1. The human's words

- **The 17 New fences against their sources.** §0.1 holds 17 New fences: strings 1, 2, 4, 5, 6, 7, 9, 10, 12, 15, S-8, 18, 19, 20 and 21 in `reopenNotices.ts`, and 23 and 25 in `saveProject.ts`. I resolved each against its filed source:
  - source A, `state/directives/2026-12-05-the-humans-answers-at-the-sitting-of-2026-12-05-part-ad.md`;
  - the string 15 message of 2026-12-06;
  - the approved ADV-2026-12-11-01 draft, item 3, for S-8.

  All 17 are byte-identical. That includes U+2019 in 7 and 9 (confirmed by Grep), the placeholders, and the joining space of 4 and 5 (one space, then the New). No string line in source A carries trailing whitespace.
- **The Olds.** Every Old matches `reopenNotices.ts` and `saveProject.ts` at the checkout.
- **String 3.** No word of it changes. The form quotes nothing from the pending ADV-2026-12-14-02 draft: none of its distinctive phrases is in the form.
- **Counts.** §2.2 says 15 + 2, which is right. Two other counts are wrong:
  - §1, "May claim", first bullet, says "the sixteen literals of §0.1". There are seventeen. "Sixteen" is carried from the refreshed draft, which counted string 3 among `reopenNotices.ts`'s literals. → F2.
  - The header's Grounds says the piece "changes eighteen lines the user is shown". That holds only if string 3's amendment lands; the form as it stands changes seventeen. → F3.

## Check 2. §2.1, every row

All rows are true at the checkout, with three exceptions or notes:
- **Row 19, "The text was applied exactly as saved": untrue in a second case** (F1).
- **Row 12, "different coordinate space"**: this means the kernel's `Space`, which `view_state` compares whole: identifier, provenance and definition hash. The Old had the same reach. True.
- **Row 7**: a recorded path with no last name also gives `NotFound(None)` in `data_at`. That is outside ordinary use, as the 2026-12-05 draft said. True for ordinary use.

The form says (§0, "No test was run…") that the kernel, protocol and Tauri files were not opened for the form. I opened them at the checkout. The draft's readings hold for:
- `ProjectLock::try_lock` (taken after the reads and before any write; Held gives OpenElsewhere);
- `data_at`, `open_under`, `DatasetRef::check`, `read_lineage` and `view_state`/`space_of`;
- `Projects::save` (always `Lineage::NotKept`; a later save is refused with `LineageNotKept`; a first save is refused when anything is at `project.spatial`);
- `resolver::judge` (ThroughLink, including the not-inside case);
- `OpenProjectRequest` (no claim member; `set_aside_file_id` is never recorded);
- the Tauri `open_project`, which maps a JoinError to `open_project_panicked`.

## Check 3. The rulings, clause by clause

- **ADV-2026-12-14-03, items 1 to 12: met.**
  - Item 1: the build goes with the other seventeen, and string 3 is an open item (§0.2).
  - Items 2 and 4: S-8 is read where it is written, and the advisor's sentence is byte-identical (§2.4, AH7).
  - Item 8: invalidator 3.
  - Item 10: three walkthrough spans and nothing else; posture is answered at the build gates (§2.4, §9).
  - Each other item is met at the section it names.
- **ADV-2026-12-14-05, items 1 to 4.**
  - Item 1: the form carries the architect's sentence only as open point 1, option (a). The fourth span enters by an appended amendment (item 2), not yet appended. Block-on-sight item 8 already stops a fourth span landed without it.
  - Item 3: the comments are for the gates. Met.
  - Item 4: string 3 stays §0.2's open item. Met.
  - Note: Header Order step 4 and §8 item 1 require "open point 1 is answered", not "its amendment appended" (F8, optional).
- **ADV-2026-12-12-08, items 1 to 3 and 7: met.** Nothing of the human's is reworded (invalidator 1; §2.1's closing line).
- **ADV-2026-12-06-40, items 1, 3, 5 and 6: met.** The span check has run again at 77bfc335: no product file changed since 1b5a3565, and the AH lead Old is on main once.
- **ADV-2026-12-06-34, item 2: met.** String 15 stands as the human typed it.
- **ADV-2026-12-13-28.**
  - Items 1 and 3: the series runs inside the suites' own launch. The form names the audit log's place under the run's folder on D: and the log-folder lines.
  - Item 1, second bullet: no suite line names the audit log. `lib.mjs` `launchEnv` prints only the store line, and an inherited non-empty `SPATIAL_IDE_AUDIT_LOG` passes through. The form says this and routes it to the advisor. Met as routed.
  - Item 5: met by the span check's filing.

## Check 4. The fourth span and the whose-words comments

**The fourth span.** ADV-2026-12-14-05 item 1's sentence is not the human's wording; it is the architect's, ruled in by the advisor. Its clauses, against the walkthrough after the build:
- "The strings named below are the advisor's words (ADV-2026-11-23-36 item 3)": true. The strings named are S-1, S-2, S-3 (AH7, expected column) and S-5 (AH7, step column). `RowPositionChoice.tsx` holds ADV-2026-11-23-36 item 3's words.
- "except the line beside the refusal (R-ENG) and S-8, whose words the human typed or approved (rows AH7 and AH8)": true. R-ENG is typed (ADV-2026-12-06-34 item 2); S-8 is approved (ADV-2026-12-11-01 item 3); AH8 names R-ENG, and AH7 names both.
- AH2's Session-identity row quotes engine or protocol text, but does not name it as a string. The sentence is not made untrue by it.
- The sentence before it ("none is the human's wording"): read as the ruling reads it, narrowed by the next sentence's exception. No Old or New is needed.

**The whose-words comments.**
- R-ENG doc New: true (`reopenRefusalPlace`, `admitProject`).
- S-8 doc New: true. `SET_ASIDE_REFUSAL_NOTICE` is imported by `openProject.ts` and the test only, by Grep.
- W-TEXT doc New: true as written. It names the style case and does not say "only". F1 makes it incomplete; any words for it wait on the advisor's answer.
- `reopenNotices.ts` header New, the clause "Each of these is copied by script from the form of the strings piece G-AD": untrue of the build. §0.1's Filing rule copies each New "from its filed source", and §4.4 step 1 compares against "the New read from its filed source". → F4.
- `saveProject.ts` bullet New: the same clause. → F5.
- Header clause "the rest from ADV-2026-11-20-05 item 2…": carried from main. Cannot say; §2.2's clause check says the same.

## Check 5. §2.2 to §2.6 at the checkout

- **Olds found once.** Every §2.2 and §2.3 Old is found once in its file. That includes the `admission-remediation.mjs` copy of `ENGINE_REFUSAL_NOTICE`, the TEXTID-C1 (5) comparison, and `reopen.mjs` `stepChanged`'s two lines.
- **The AH7 expected-column Old** ("For each string, the log records either the wording you want in its place, or "keep". None of them is the human's wording.") stands four times in `MANUAL-WALKTHROUGH.md`: in AH7, and in three rows of other Parts. The form anchors it only by the heading "AH7, expected column", so a text-replacing script could hit an earlier row. → F6.
- **The AH7 step Old and the AH8 Old** are each found once.
- **The AH7 step New's clauses** are true:
  - `admitProject` puts S-8 in place when the place is ENGINE and `setAsideFileId === true`;
  - `reopenRefusalPlace` returns null for `engine.cancelled`;
  - only the choice's click in `RowPositionChoice.tsx` / `AdmissionPanel.tsx` sets `setAsideFileId`.
- **§2.5, the places that stay.**
  - The doc comment above string 23 describes O-9's condition (project-relative, through a link). It is not a quotation, so invalidator 3 is not met.
  - The C-A8 comments in `App.conditions.test.tsx` (`OBSERVED AT 12f326aa…` and `OBSERVED AT 05bca4e0…`) are records of the old text and stay (block-on-sight item 9).
  - `KNOWN-LIMITATIONS.md` item 71 paraphrases string 10 ("a line says that a save of it will be refused"). It stays true of New 10 ("You cannot save this project in this version").
- **§2.6.** The e2e README's Reopen, Row-position and Recorded-declaration specs and its scratch-store section stay true. The README is out of the piece, as the form says.

## Check 6. §0.3 and §4 to §8

- **§0.3.** Only the constants change. `timed`, `saveTimeText`, the FOLDER_HOLDS branch and `notSavedNotice` do not.
- **§4.3, mutations.**
  - M-AD1 turns `reopenNotices.test.ts` red at the assertion "an empty list is not named" (`.not.toContain("admission")`), because the new literal holds "how the data was opened".
  - M-AD2 leaves it green; the other three tests are unaffected.
  - The steps record "observed failure" with no `verify-mutation` wording (Round 25). Met.
- **§4.4, the byte check.** It catches a byte difference, the joining space and the placeholders (§8 items 4 and 5). Two gaps → F7:
  - (a) It reads by `noticeText`'s regex, `export const NAME =\s*("…");`. `\s*` admits a newline after `=`, so the check does not enforce §8 item 4's "one double-quoted line", and the regex misses a constant declared without `export`.
  - (b) It does not compare New 15 and New S-8 as quoted inside the AH7 and AH8 spans with their filed sources, although §2.4 says they are copied by script.
- **§4.5, the e2e series.** Consistent with `launchEnv` and both suites. Each suite sets `LOCALAPPDATA` to its own scratch store, and neither publishes.
- **§5.** Invalidators 1 to 6 and D-1 to D-6 are complete, except for F1's case.
- **§7.** The estimate is 73 lines (largest 87) against a ceiling of 110 over 6 files. It holds with string 3 and with the fourth span (+2).
- **§8.** Items 1 to 12 are each enforceable by diff, by the byte check or by reading.

## Check 7. Posture

Posture (a): changes nothing. The piece changes strings, doc comments, one test literal, suite literals and walkthrough spans. It adds no new surface and changes no data path (docs/09).

Posture (b): changes nothing. No capability grant, command or `capabilities` file is touched (docs/09; ADR-020).

Posture (c): changes nothing. No socket, threat-model surface or audit-log behaviour is touched. ADR-019 is Proposed and binds nothing.

## Findings

**F1. Correctness (to the advisor under invalidator 1; build held until answered; no words proposed).**
- **The clause.** §2.1 row 19, "The text was applied exactly as saved", is marked "Untrue in one named case" (the `style` member), and §2.1 closes "Untrue clauses: one, answered."
- **The facts:**
  - `openProject.ts` `reopenApply` pushes W-TEXT whenever `hiddenTextMembers` is non-empty. That function adds `"filter"` when the saved predicate holds a control or Bidi_Control character. The push is independent of whether the filter reaches the map.
  - `FilterPanel.tsx` (`notAppliedToMap`, `.filter-not-applied`) shows "Saved with the project, not applied to the map: {predicate}" from a reopen's admission until a map request carrying the filter is issued.
  - When the reopen's first look is refused, that line stands. `App.recover.test.tsx` asserts it: "the reopen's first look was refused: the saved filter is shown as not applied".
- **The case.** A saved predicate holding such a character, reopened against data on which its first look is refused (for example, a column it names is gone). W-TEXT then says the filter text "was applied exactly as saved" while the panel says it was not applied.
- **Not named anywhere.** Neither ADV-2026-12-06-14 item 3 ("only where the saved style…") nor D-1 names this case.
- **For the advisor.** String 19 is the human's wording (ADV-2026-12-06-14 item 3), so this gate proposes no words. Whether ordinary use reaches the case is the advisor's to rule. After the answer, §2.1 row 19, the "Untrue clauses" line, D-1 and the W-TEXT doc New take whatever the answer says.

**F2. Documentation (class 3; words only; must-fix before code; not the human's wording).** §1's count. See Amendment item 1.

**F3. Documentation (class 3; words only; must-fix before code; not the human's wording).** The Grounds count. See Amendment item 2.

**F4. Documentation (class 3; words only; must-fix before code; not the human's wording).** The `reopenNotices.ts` header New names the wrong copy source. See Amendment item 3.

**F5. Documentation (class 3; words only; must-fix before code; not the human's wording).** The `saveProject.ts` bullet New has the same fault. See Amendment item 4.

**F6. Documentation (class 3; words only; must-fix before code).** The AH7 expected-column Old needs its row anchor. See Amendment item 5.

**F7. Documentation (instrument wording; must-fix before code).** The byte check's read shape and the walkthrough quotes. See Amendment items 6 and 7.

**F8. Documentation (optional).** §8 item 1 should require the fourth span's amendment to be appended. See Amendment item 8.

Proposed amendment, to be appended at the form's end, numbered at filing, class 3. Each Old is found once in the form at 77bfc335.

> **Amendment N (class 3: count, text and instrument fixes from the architect's form gate, attempt 1).**
>
> 1. §1, May claim. Old: `the sixteen literals of §0.1 hold their New byte for byte` New: `the seventeen literals of §0.1 hold their New byte for byte`
> 2. Header, Grounds. Old: `The piece changes eighteen lines the user is shown at a reopen and a save` New: `The piece changes seventeen lines the user is shown at a reopen and a save (eighteen if string 3's amendment lands)`
> 3. §2.2, the `reopenNotices.ts` header New. Old: `Each of these is copied by script from the form of the strings piece G-AD` New: `Each of these is copied by script from its filed source, as the form of the strings piece G-AD names it`
> 4. §2.2, the `saveProject.ts` bullet New. Old: `approved with ADV-2026-12-06-14 item 4 and copied by script from the form of the strings piece G-AD` New: `approved with ADV-2026-12-06-14 item 4 and copied by script from their filed source, as the form of the strings piece G-AD names it`
> 5. §2.4. Old: `**AH7, expected column. Old span**, verbatim:` New: `**AH7, expected column. Old span**, verbatim; it is replaced in the line of row AH7 only, since the same words stand in three rows of other Parts, which stay:`
> 6. §4.4, step 1. Old: `It reads each changed constant's literal from its source line by the shape `noticeText` uses, parses it as JSON` New: `It reads each changed constant's literal from its source line by the shape ^(export )?const NAME = ("(?:[^"\\]|\\.)*");$, which matches one line only and a constant declared with or without export, parses it as JSON`
> 7. §4.4. Old: `3. It checks that `OPEN_ELSEWHERE_OWN_NOTICE` still matches `noticeText`'s regex.` New: `3. It checks that `OPEN_ELSEWHERE_OWN_NOTICE` still matches `noticeText`'s regex.` followed by a new line: `4. It compares New 15 and New S-8 as they stand inside the AH7 and AH8 spans of the walkthrough with their filed sources, byte for byte.`
> 8. (optional) §8 item 1. Old: `both form gates have closed and open point 1 is answered.` New: `both form gates have closed, open point 1 is answered and its amendment is appended.`

Clause check for the New words:
- Item 1: §0.1 holds 17 New fences (15 + 2, §2.2).
- Item 2: the 17 fences, plus string 3 under §0.2.
- Items 3 and 4: §0.1's Filing rule and §4.4 step 1 ("read from its filed source").
- Item 5: the walkthrough holds the Old in four rows, one of them `| AH7 |`.
- Item 6: the pattern is `noticeText`'s literal group, with `\s*` replaced by one space and the line anchored. That enforces §8 item 4.
- Item 7: §2.4 says the human's sentences in each New are copied by script.
- Item 8: ADV-2026-12-14-05 item 2.

None of these adds a file or a line to §7. Items 6 and 7 are tighter instrument wording. Whether the ledger classes them as 3 is the custodian's call. If not class 3, they go to the advisor.

## Files read

All paths are in D:/wt/read-gad-1214.

**Read whole:**
- `governance/forms/frontends/G-AD-PART-AD-STRINGS-PREREGISTRATION.md`
- `state/directives/2026-12-05-the-humans-answers-at-the-sitting-of-2026-12-05-part-ad.md`
- the string 15 message of 2026-12-06 (state/directives)
- the approved ADV-2026-12-06-14 draft
- `state/consults/2026-12-11-advisor-draft-adv-2026-12-11-01-for-the-humans-approval-string-15-and-text-id-pr-400-not-the-humans-words.md`
- the ADV-2026-12-14-02 draft
- the ADV-2026-12-14-05 and ADV-2026-12-14-03 directives (`state/directives/2026-12-14-advisor-ruling-adv-2026-12-14-05-…md`, `…-03-…md`)
- ADV-2026-12-12-08, ADV-2026-12-06-40, ADV-2026-12-06-34, ADV-2026-12-13-28 and ADV-2026-11-23-36
- `state/drafts/2026-12-14-the-part-ad-strings-g-ad-refreshed-architect-draft.md`
- `state/consults/2026-12-14-g-ad-the-part-ad-strings-the-span-check-at-the-forms-commit-77bfc335-by-the-custodians-script.md`
- `frontends/shell/src/project/reopenNotices.ts`, `saveProject.ts` and `reopenNotices.test.ts`

**Read in part:**
- `state/drafts/2026-12-05-part-ad-seventeen-strings-full-form-architect-draft.md` (§2a; strings 3 and 15)
- `frontends/shell/src/project/openProject.ts` (`admitProject`, `reopenRefusalPlace`, `hiddenTextMembers`, `reopenApply`)
- `frontends/shell/src/App.tsx` (`heldProject`, `handleSaveProject`)
- `frontends/shell/src/App.conditions.test.tsx` (C-A8)
- `kernel/src/project/mod.rs` (`save`, `open_project`, `data_at`, `view_state`, `space_of`)
- `kernel/src/project/store.rs` (`try_lock`)
- `kernel/src/project/resolver.rs` (`judge`)
- `kernel/src/session_history.rs` (`read_lineage`)
- `kernel/src/dataset_ref.rs` (`check`)
- `kernel/src/skp.rs` (`open_under`)
- `frontends/shell/src-tauri/src/commands.rs` (`open_project`)
- `protocol/skp/src/v0/commands.rs` (`OpenProjectRequest`)
- `frontends/shell/e2e/reopen.mjs` (`noticeText`, `stepChanged`, the store setup)
- `frontends/shell/e2e/lib.mjs` (`launchEnv`)
- `frontends/shell/e2e/README.md` (the Reopen, Row-position and Recorded-declaration specs; the scratch store)
- `frontends/shell/MANUAL-WALKTHROUGH.md` (Part AH)
- `KNOWN-LIMITATIONS.md` (item 71)
- `docs/09`, ADR-019 and ADR-020 (their heads)
- `governance/AUTONOMY.md` (§21 to §21c)
- `docs/PREREGISTRATION-TEMPLATE.md` (the full form; the Round 25 additions)

**By Grep only:**
- `frontends/shell/e2e/admission-remediation.mjs`
- `frontends/shell/src/admission/AdmissionPanel.tsx` and `RowPositionChoice.tsx`
- `frontends/shell/src/filter/FilterPanel.tsx`
- `frontends/shell/src/App.recover.test.tsx` and `App.reopenNotApplied.test.tsx`
- `frontends/shell/src/style/document.ts`
- `frontends/shell/src/project/saveProject.test.ts`
- `frontends/shell/src/conditions/conditions.test.ts`
- `frontends/shell/src/skp/types.ts`
- `frontends/shell/src/e2e-test-surface.ts`
- `protocol/skp/SKP-V0.md` and the `scripts/hooks` fixtures (both phrase hits only, unrelated)

**Named in the brief and not opened:** the human's approval message files for ADV-2026-12-06-14 and ADV-2026-12-11-01. The approved drafts they approve were read whole instead.

REPORT PATH: state/consults/gates/2026-12-14-strings-g-ad-part-ad-seventeen-strings-form-gate-architect.md

No call was refused.
