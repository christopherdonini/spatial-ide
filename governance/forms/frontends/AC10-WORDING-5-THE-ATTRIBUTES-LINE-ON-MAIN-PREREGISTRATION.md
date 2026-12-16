# frontends/shell and KNOWN-LIMITATIONS on main: AC10's wording 5, the status line for attributes not held, goes in as the human typed it, with the case it does not cover written into item 51 (strings-ac10-wording-5-the-attributes-line-on-main) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main 0b252d1a3fe28d1dbb8968f69c62951c196d2f9c. Everything below is paraphrase unless it is marked verbatim; each fenced text is byte-copied by script from the file it names at that commit, and its size and sha256 are computed by the same script. Rulings are cited by id and item; each is the advisor's under the delegation of 2026-11-13, not the human's words, except the wording itself, which is the human's.*

## The five lines

Authority: the human's approval of ADV-2026-12-15-11, typed on 2026-12-16 (`state/directives/2026-12-16-the-humans-message-adv-2026-12-15-11-approved.md`), of the draft `state/consults/2026-12-15-advisor-draft-adv-2026-12-15-11-for-the-humans-approval-ac10-wording-5-goes-in-as-typed-the-one-case-into-known-limitations.md` (its item 1, wording 5 as typed; its item 2, the case accepted; its item 3, where it is written); ADV-2026-12-16-02 part A item 1, the piece (`state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-02-wording-5-a-piece-of-its-own-after-pr-422-the-covering-value-fault-opens-now-its-probe-first.md`); ADV-2026-12-16-04 items 1 to 8, the two sentences, the comment's end, the clause and the piece (`state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-04-wording-5-two-sentences-into-item-51-the-trimmed-batch-not-a-second-case-the-five-line-form-now.md`); ADV-2026-12-15-07 item 20 (`state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-07-g-ac10-two-pieces-shell-and-wire-wording-6-held-out-for-the-human-full-forms.md`); G-AC10's shell form (`governance/forms/frontends/G-AC10-SHELL-WORDINGS-1-TO-4-AND-7-TO-12-PREREGISTRATION.md`), which held wording 5 out; the form writer's stop report (`state/drafts/2026-12-15-g-ac10-shell-form-architect-stop-wording-5-untrue-11-and-12-true.md`); lead-data's draft (`state/drafts/2026-12-16-known-limitations-ac10-wording-5-accepted-case-on-main-lead-data-draft.md`).
Scope: three files: `frontends/shell/src/App.tsx` (the line of `ATTRIBUTES_NOT_HELD_TEXT` and the first sentence of the doc comment over it, the sentence now at line 853), `frontends/shell/src/App.attributes.test.tsx` (the test named below, its assertion at line 216, and a RECORDED MUTATION comment above it), and `KNOWN-LIMITATIONS.md` (item 51's second line, line 478, and its comment line, line 479). Declared ceiling: 30 changed lines by numstat (insertions plus deletions, comments and tests counted). Over it, or a fourth file, the piece stops.
Change: one commit on a branch cut from main at or after this form's commit, by a worker. (1) `ATTRIBUTES_NOT_HELD_TEXT`'s value becomes wording 5, below, byte for byte, with no mark. (2) The doc comment's first sentence drops "a P6 placeholder" and takes the clause below, byte for byte, as the words on whose wording the line holds; its words "it states the canvas's fact only" do not stay as they are: the worker proposes their replacement and the reviewer reads each clause (ADV-2026-12-16-04 item 4). The comment's other sentences stay, and the worker checks each against the code with wording 5 in place. (3) Item 51's second line becomes the New line below, which is the Old line with one space and the two sentences inserted after the sentence ending "the status bar says that some features' attributes were not held." (ADV-2026-12-16-04 item 1). (4) Item 51's comment line ends with the New end below in place of the Old end. The changes (3) and (4) are made by the worker's script, never by typed text.
Tests+mutation: the test `shows a status item when the canvas keeps a batch without attributes, and not for the next open` keeps its name and its other steps; its assertion `toContain("not held")` becomes an exact match of the rendered `.attributes-not-held` text against wording 5, written out in the test, so that the test pins the words. Mutation M-1: one character of `ATTRIBUTES_NOT_HELD_TEXT` changed; predicted, the test fails at that assertion. The worker observes it at the head, restores the file (its sha256 the same before and after), and records it in the RECORDED MUTATION comment with the commit observed, the assertion and the error, the shape the file's other tests use. The checks: the shell's vitest run whole, `npx tsc --noEmit`, the shell's build, and `node scripts/plan/verify-cites.mjs` (ADV-2026-12-12-27 item 6), each with its exit code.
Out-of-scope: `release/v0.2` (its twin is a node of its own after the merge, whose draft says first whether the case exists there, ADV-2026-12-16-02 part A item 1); every other line of KNOWN-LIMITATIONS (no item moves in number); the Feature tab's own not-held words; when the canvas reports the case (no change to `WorkingCanvas`, `limits.ts`, `tileIngest.ts` or any residency file); the e2e suites, which read whether `.attributes-not-held` stands, not its text; `MANUAL-WALKTHROUGH.md`, unless the check of row AC12 below finds a sentence untrue, and then its words go to the advisor before the commit (ADV-2026-12-16-04 item 8); the open point on the bytes counted for rows the map does not hold, a residency-lane lead (item 5).

## Wording 5, verbatim, byte-copied by script from the approved draft's item 1 at main

````text
Since this dataset was opened, the app reached its memory limit for attributes and could not keep attribute values for some features.
````

133 bytes without a newline, sha256 `181898034bcc20a20913d5f09ae7437799b3897d8578e33f9d84d434b9d12c9f`. Today's line at main, verbatim (App.tsx line 859):

````text
const ATTRIBUTES_NOT_HELD_TEXT = "[P6 placeholder] Some features' attributes were not held since this dataset was opened: the resident attribute limit was reached.";
````

## The clause on whose words the line holds, verbatim, byte-copied by script from ADV-2026-12-16-04 item 4

````text
the human's own wording at their sitting (AC10; approved with ADV-2026-12-06-14 item 4 and, for the case KNOWN-LIMITATIONS item 51 tells, with ADV-2026-12-15-11)
````

161 bytes, sha256 `110d85339229eb001d6b6e1e62d4bd543fb8f1812412b523bb249d37605c0f33`. Today's first sentence of the doc comment, verbatim (App.tsx line 853):

````text
 * The status item for batches kept without attributes (a P6 placeholder; milestone 4 PR A, section 2.2 (d)): it states the canvas's fact only.
````

## Item 51's second line: the two sentences, the Old line and the New line

The two sentences, verbatim, byte-copied by script from ADV-2026-12-16-04 item 1 (420 bytes, sha256 `00ced8e868011946226dee5d6b443ab0238273512f2f6a156c897a77cc36de8e`):

````text
The status bar can say this when no feature has lost its attribute values. A batch is measured against the limit with every feature it carries, including features the map already has from an earlier batch, and the map does not take those again; so when the first batch to go past the limit holds only features the map already has, the status bar says this all the same, and every feature on the map still has its values.
````

Old, verbatim, `KNOWN-LIMITATIONS.md` line 478 at main (1638 bytes without its newline, sha256 `2cdd9ef3a769ab3e4e3d63e9eeeb0146e0bf633b30d898de4ac9119e0e5d635b`):

````text
    The Feature tab shows the attribute values read at the click for the feature you inspect with the Navigate tool. The map holds at most 268,435,456 bytes (256 MiB) of attribute data in all, over every batch of features it keeps. A batch that would take it past that keeps its shapes without its attribute values, except that, while the map is coloured by a column (item 65), the batch keeps that one column's values so that it can be drawn by them; this limit drops nothing from the map and refuses nothing. The column a batch keeps this way is counted in the 268,435,456 bytes, and it has no limit of its own, so the attribute data the map holds can pass that figure. Inspecting a feature of such a batch shows that its attributes are not held, and the column it kept is not shown there. From the first such batch until the next dataset is opened, the status bar says that some features' attributes were not held. A feature in a batch the map keeps without the column the map is coloured by draws as Other until that batch is replaced. If you apply Colour by on a column the map is not already coloured by while the status bar says that attributes were not held, the map is cleared and, once its first data load completes, filled again for the view it shows; the view does not move, unless the map was still waiting to move the view to the first features after an open, an Apply, a Clear or any other change of the filter, and then it moves to the first features that arrive, as it would have. The status bar still says that attributes were not held. A batch the map loads again after letting it go is read again under the same limit.
````

New, built by the script as Old with one space and the two sentences after the anchor (2059 bytes without its newline, sha256 `d1c64b353511513803c39f8c4a5e65e76dc809d58f22deec88a3cd478244f700`, the values ADV-2026-12-16-04 item 1 gives):

````text
    The Feature tab shows the attribute values read at the click for the feature you inspect with the Navigate tool. The map holds at most 268,435,456 bytes (256 MiB) of attribute data in all, over every batch of features it keeps. A batch that would take it past that keeps its shapes without its attribute values, except that, while the map is coloured by a column (item 65), the batch keeps that one column's values so that it can be drawn by them; this limit drops nothing from the map and refuses nothing. The column a batch keeps this way is counted in the 268,435,456 bytes, and it has no limit of its own, so the attribute data the map holds can pass that figure. Inspecting a feature of such a batch shows that its attributes are not held, and the column it kept is not shown there. From the first such batch until the next dataset is opened, the status bar says that some features' attributes were not held. The status bar can say this when no feature has lost its attribute values. A batch is measured against the limit with every feature it carries, including features the map already has from an earlier batch, and the map does not take those again; so when the first batch to go past the limit holds only features the map already has, the status bar says this all the same, and every feature on the map still has its values. A feature in a batch the map keeps without the column the map is coloured by draws as Other until that batch is replaced. If you apply Colour by on a column the map is not already coloured by while the status bar says that attributes were not held, the map is cleared and, once its first data load completes, filled again for the view it shows; the view does not move, unless the map was still waiting to move the view to the first features after an open, an Apply, a Clear or any other change of the filter, and then it moves to the first features that arrive, as it would have. The status bar still says that attributes were not held. A batch the map loads again after letting it go is read again under the same limit.
````

## Item 51's comment line: the Old end and the New end

Old end, verbatim, the end of `KNOWN-LIMITATIONS.md` line 479 at main, as lead-data's draft section 3 byte-copied it (459 bytes, sha256 `79f41542250863cd43d8fdc25237dc0ef740a1942576f4d80698831944683caf`; it occurs once on that line, at its end):

````text
Not covered (Amendment 4 rows 4 and 13): the dev-only baseline arm reports a batch before the resident set's ceiling checks, and the candidate arm reports it before it evicts, trims or deduplicates, judged against the bytes held before that push's evictions; so a batch that is then refused, trimmed to nothing or found with every feature already resident from another tile can still set the status item (App.tsx, the comment on ATTRIBUTES_NOT_HELD_TEXT). -->
````

New end, verbatim, the draft's last fence with its placeholder filled as `ADV-2026-12-16-04 item 1` (2735 bytes, sha256 `a6a68504b4a0d25261ec0d6f7d58e5b5f11db2164028d788f721798c25990b73`, the values ADV-2026-12-16-04 item 1 gives):

````text
Not covered (Amendment 4 rows 4 and 13): the dev-only baseline arm reports a batch before the resident set's ceiling checks, and the candidate arm reports it before it evicts, trims or deduplicates, judged against the bytes held before that push's evictions; so a batch that is then refused or trimmed to nothing can still set the status item (App.tsx, the comment on ATTRIBUTES_NOT_HELD_TEXT). The two sentences that begin "The status bar can say this when no feature has lost" are the advisor's wording under the human's delegation of 2026-11-13 (state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md, items 2 and 3), not the human's words, ruled in ADV-2026-12-16-04 item 1 on lead-data's draft (state/drafts/2026-12-16-known-limitations-ac10-wording-5-accepted-case-on-main-lead-data-draft.md), for the case the human accepted in approving ADV-2026-12-15-11 (state/consults/2026-12-15-advisor-draft-adv-2026-12-15-11-for-the-humans-approval-ac10-wording-5-goes-in-as-typed-the-one-case-into-known-limitations.md, item 2; the approval, state/directives/2026-12-16-the-humans-message-adv-2026-12-15-11-approved.md), placed by ADV-2026-12-16-02 item 1 beside the status line's words as the human typed them. Where the code does each clause, in the candidate arm (DEFAULT_RESIDENCY_ARM in frontends/shell/src/residency/residencyArm.ts), by symbol: pushTileBatch in frontends/shell/src/canvas/WorkingCanvas.tsx calls withinAttributes on the decoded batch before ingestTileBatch, for every tile batch, the untiled first look's under INITIAL_TILE_KEY included (the pushTileBatch call in frontends/shell/src/residency/candidateArmSession.ts); withinAttributes judges it by withinAttributeCeiling in frontends/shell/src/canvas/limits.ts, which adds the decoded block's bytes, every row's, to residentAttributeBytes of the batches the tile set holds and compares the sum with RESIDENT_ATTRIBUTE_MAX_BYTES; a changed batch calls onAttributesNotHeld, which sets attributesNotHeld in frontends/shell/src/App.tsx, and the status bar shows ATTRIBUTES_NOT_HELD_TEXT; ingestTileBatch in frontends/shell/src/canvas/tileIngest.ts hands the batch to TileResidentSet.addBatch in frontends/shell/src/canvas/tileResidentSet.ts, which drops every row whose id is in knownIds, the same tile's earlier delivery included, and answers accepted null when every row is dropped; before the first batch that passes, withinAttributeCeiling has returned every batch unchanged and keepMatchColumn in frontends/shell/src/attributes/values.ts, its only caller, has made no match block, so every feature the map holds has its block. The case is read from the code; it has not been observed. -->
````

## The checks, the class and the claims

- **The worker's checks by script,** at the head, before the push: `git diff --numstat origin/main...HEAD` gives the three files alone, within the ceiling; wording 5 occurs once in `App.tsx` and once in the test; the clause occurs once in `App.tsx`; the New line occurs once in `KNOWN-LIMITATIONS.md`, as line 478, and the New end once, at the end of line 479; the head's `KNOWN-LIMITATIONS.md` with line 478 put back to Old and the New end put back to the Old end equals main's file byte for byte; no other line of the file changed (ADV-2026-12-16-04 item 7). The script's output is in the report.
- **Row AC12** of `frontends/shell/MANUAL-WALKTHROUGH.md` names the line. The worker gives each sentence of that row and of the "Before AC1" text on AC12 that names the status bar's words, true or untrue with wording 5 in place; an untrue one stops the commit and goes to the advisor with its words (item 8).
- **The class:** the five-line form and the reviewer alone (ADV-2026-12-16-04 item 7).
- **The reviewer:** the bytes of the line against wording 5 as the human approved it; each clause of the doc comment and of the two sentences and the New end against the code at the head, by symbol; the RECORDED MUTATION against the worker's logs; and the three posture sentences. A clause found untrue goes to the advisor with its words before any correction.
- **Posture** (ADV-2026-11-29-06): the custodian's reading of the paths: no `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `capabilities/` path, no command, nothing on the data plane. The reviewer gives, for (a) what docs/09 covers, (b) how the data plane admits a consumer (ADR-019, ADR-020) and (c) what the page may call, "changes nothing", "changes" or "cannot say", in so many words.
- **Budget:** 60 minutes.
- **Gate range:** `origin/main...HEAD`.
- **May claim:** that the status line for attributes not held reads, on main, as the human typed it at their sitting; that KNOWN-LIMITATIONS item 51 says, in the advisor's words, when the line can show while every feature on the map keeps its values; that a test pins the words.
- **May not claim:** that the case was run in the app; anything of `release/v0.2`; any duration, rate or memory figure beyond those the words carry.
- **The merge** is the advisor's, after the gate, the pull request's CI and the advisor's merge check (ADV-2026-11-26-21).

Rule (00): checked at main 0b252d1a by `git diff --name-only origin/main...<branch>` for every branch on origin that neither main nor `release/v0.2` contains (32 branches with a diff from main, the open pull request 425 among them; 279 others are contained and were not read): none touches `frontends/shell/src/App.tsx`, `frontends/shell/src/App.attributes.test.tsx` or `KNOWN-LIMITATIONS.md`. `release/v0.2` is not counted: nothing goes from main into it (the human, 2026-11-26). The open pull request 425 touches three files under `engine/src/` alone. Of the pieces placed and not started, the N2 piece on main (ADV-2026-12-16-05) adds a new item at the end of KNOWN-LIMITATIONS, item 88, and does not touch item 51 (Rule (00a): KNOWN-LIMITATIONS items count as paths); it is a strings piece, and with this one makes two in work at most (ADV-2026-12-06-40).

### Amendments

*(Opens empty; append-only.)*

#### Amendment 1 — 2026-12-16 — the custodian's, before any code; words only

The Change line asks for one commit, and the Tests+mutation line asks that M-1 be observed at the head and recorded in the RECORDED MUTATION comment with the commit observed. Both are kept this way:

- **The first commit** makes the whole change. Its RECORDED MUTATION comment, in the shape the file's other tests use, names M-1 and its predicted failure, with no commit id.
- **M-1 is observed** at that commit, as the Tests+mutation line says.
- **A second commit** on the same branch changes the words of that comment only: it gives the first commit's id in full, the assertion and the error as observed, each byte-copied from the run's log.
- The ceiling and the checks read `origin/main...HEAD`, both commits together. Nothing else of the form changes.
