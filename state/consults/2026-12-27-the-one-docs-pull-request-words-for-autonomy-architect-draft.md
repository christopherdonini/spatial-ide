DRAFT: the one docs pull request: items of the directive 9, still standing 3, ended 5, unsettled 1; section 40 10 lines; the merge limits drafted; the sentence corrected 1; citations moved 0.

A draft: it binds nothing until the advisor rules it. Read at D:/wt/read-main-12c04fbf. ADV-2026-12-27-08 is not in that checkout, so I read §39 only as my earlier draft. Everything is paraphrase unless it stands in quotation marks or a fence that says it is copied.

**For the advisor to decide**
- **D1.** Whether the human is asked about row 2 (words under answer 1).
- **D2.** The merge limits: byte copy (my recommendation) or paraphrase (answer 3).
- **D3.** The correction stands beside the copied text, not in it (answer 4).
- **D4.** Whether §40 (i) reads the footing of the classes rightly (answer 2).
- **D5.** One gate or two (answer 6).

## 1. What is still in force

The human set the end: "It stays in force, its pauses included, until v0.2 is tagged. Ask me again then." (the filed four lines of 2026-11-23, its third message line). The tag was made on 2026-12-27. An item therefore stands only if another approval or ruling carries it.

| Item of the directive | Now | Ground |
|---|---|---|
| Lead: the target is v0.2 | Ended | The tag; ADV-2026-12-27-02 |
| 1. Record-keeping, the classes | **Stands, changed** | ADV-2026-12-18-42, approved: "The classes of 2026-11-16, which ran to the tag, go on after it with these changes." Its item 4 replaces the daily filing batch (§39) |
| 2. Repeated runs | **Unsettled, the human's** | It ended with the tag by their line. I found no later text that carries it whole. Their message of 2026-11-22, last paragraph, keeps one part: the smallest test while the code is written |
| 3. Smaller pieces; two pieces in one file | Ended, replaced | ADV-2026-11-23-17 item 11, "for every piece from now": no two builds change one file at the same time on separate branches. §33 Part B item 1 (disjoint paths) also stands. I found no standing text for "smaller" |
| 4a. The machine queue | **Stands by its own approval** | ADV-2026-11-16-08, approved; the human's messages on the machine of 2026-12-18. Not repeated in §40 |
| 4b. A CI build cache | Ended | ADV-2026-12-18-36 item 1: no draft, the workflow has one |
| 5. Models | **Stands by ruling** | ADV-2026-11-18-02 item 2 and ADV-2026-11-22-42, neither with an end date. The Haiku trial was for one week; I did not look for its result |
| 6. Focus and pauses | Ended | The human's line above; their message of 2026-11-23, item 4, "until the tag" |
| Close: one week, daily figures | Ended, replaced | ADV-2026-12-18-42 item 5, one page each Monday |

Three doubts, for the advisor alone:
- **Row 1.** I read "the classes" as all of ADV-2026-11-16-06 item 2, with (d), what is not filed, and (e), the line on holds. If it means (a) to (c) only, bullet (v) of §40 goes.
- **Row 3.** ADV-2026-11-23-17 was narrower than the directive while the directive still ran. That no longer matters, but its item 11 is in no section of AUTONOMY. I name it and do not add it: it is not of the directive.
- **Row 5.** Those rulings rest on the directive's item 5. If they fall with it, bullet (vi) goes.

**The question to the human.** They asked to be asked, and I found no filed asking. Draft:

```text
Your directive of 2026-11-16 ended with the tag, and you said to ask you again then. Its classes go on by your approval of ADV-2026-12-18-42. One item is carried by nothing: item 2, repeated runs. Does it go on as a standing rule: focused tests while building, the full suites once on the final candidate, reviewers reusing a run of the same commit and environment, and no two workers sharing a build or test data folder? I recommend yes.
```

## 2. Section 40

Appended after §39, with one empty line before it. 10 lines.

```markdown
## §40. The classes of pieces, what is not filed, and the models (the human's directive of 2026-11-16 and their approval of ADV-2026-12-18-42, 2026-12-18; appended after §39 so that no line a record cites above it moves)

A paraphrase in the advisor's wording, not a quotation. For (i) to (v) the human's approved ADV-2026-12-18-42 governs, with ADV-2026-11-16-06 item 2, whose classes it carries on; for (vi), ADV-2026-11-18-02 item 2 and ADV-2026-11-22-42.

- **(i) Which list governs.** A piece's class at its start comes from (ii) to (iv). Where they differ from §21a to §21c, they stand in their place. §21b's paragraph on a size overrun found mid-piece stays. The light lane is §39's.
- **(ii) The full form and both gates:** an S1; anything on the wire; an ADR; CRS or reprojection; concurrency, cancellation or undo classes; security (publish scans, redaction, permissions); persistence formats; what the user is told about the state of their data; a piece that crosses a seam between modules; a piece over 260 changed lines; a release; and any piece the reviewer or the advisor moves there. In doubt, a piece is full.
- **(iii) The five-line form and the reviewer alone:** routine product code in one module; tests; e2e harness fixes; KNOWN-LIMITATIONS and docs wording that does not travel in the light lane. Words the app shows, KNOWN-LIMITATIONS words and walkthrough words still go to the advisor. The reviewer asks for the architect on a question of the constitution or an ADR.
- **(iv) No form and no gate:** PLAN, ledger and state records; a change of comment lines or test names alone whose words come from a filed gate report or a ruling. Any other change of comments alone is read by the reviewer, with no form.
- **(v) What is not filed:** focused tester runs (one series report for each pull request, at the final candidate); long filing notes (one line: bytes, sha256, model, calls); an amendment for each step. An amendment is kept for a scope change, for what is declared before code, and for the closing, which records a stop or a failed prediction with its time and has one line on the piece's holds. Tests, reviews, gate reports filed whole, gate-log rows, merge-check verdicts, the human's and the advisor's words byte for byte, and the flush stay.
- **(vi) Models.** Each brief to an agent on the strongest model names the model and, in one line, its ground: worker-high for concurrency, cancellation, a lock, a path or permission check, or a persistence format; the architect for its gate and for reads that need design judgment; the reviewer; tester-high for runs that need judgment of concurrency, timing or a state machine. Other work goes to the Sonnet worker or tester.
```

**Held.** This bullet goes in only if the human says yes to D1. The lead's "For (i) to (v)" then gains their answer as the ground of (vii).

```markdown
- **(vii) Runs.** Focused tests while building; the full suites once, on the final candidate. CI is the full run for each commit; the laptop keeps the app-window and timing tests. A reviewer reuses a run tied to the exact commit and environment, reproduces only what is in doubt, and says in the report which runs were reused and which reproduced. No two workers share a build folder or a test data folder.
```

**D4, three points:**
- ADV-2026-11-23-01 item 3 let the list govern "alone" until the tag. I read "go on" in the approved text as the same footing. So 260 lines stand for §21c's 150, and user-visible behaviour in one module no longer closes the single gate by itself.
- §21a's "stated guarantee or invariant" is not in the 2026-11-16 list by that name. Most of it is there under concurrency, cancellation, undo and CRS. "Any property currently under test" is not. "In doubt, full" is what covers it.
- §25 wants a §7 overrun recorded as class 8. Bullet (v)'s list of kept amendments, true to its source, does not name an overrun. I read §25 as standing. If the advisor wants that said, it is the advisor's sentence to add.

## 3. The limits of the advisor's merges

**Not in AUTONOMY.** §9 speaks of the custodian's docs-only merge. §33 Part B item 3 and §36 speak of the human's click, which the grant's item 5 (d) reads as the advisor's merge. No section states the limits.

**A finding on the brief's wording.** The brief asks for a paraphrase in the advisor's wording. The approved text, ADV-2026-11-15-07 item 1, says of its item 2 and the sentence of its item 3: "Those are my words, and they go into the section as I approve them here." A paraphrase is what that excludes. It would also have the advisor word its own limits, which grant item 4 (f) guards against. **I recommend A.**

**A, recommended: the human's words, copied by script.** The worker fills the fence from the filed message, lines 120 to 128 whole, and writes the pin at a commit on main. The lines are not retyped here.

```markdown
## §41. The limits of the advisor's merges (the human's approval of ADV-2026-11-15-07, 2026-11-16; appended after §40 so that no line a record cites above it moves)

The grant of 2026-11-13, item 5, gives the advisor the merge. These are its limits, in the human's words, byte-copied by script from items 2 and 3 of the approved text. Pin: <the filed message's path, lines 120 to 128, the main commit, the sha256>.

<a text fence with those nine lines>
```

Source: state/directives/2026-11-16-the-humans-message-five-drafts-approved-v0-1-0-records-what-v0-2-waits-for-the-machine-queue-the-alarm-timer-the-limits-of-the-advisors-merges.md

**B, as the brief asks: a paraphrase.** The heading is A's.

```markdown
A paraphrase in the advisor's wording, not a quotation. The human's approved ADV-2026-11-15-07, items 2 and 3, governs.

- **(i)** A pull request that changes a matter of item 4 of the grant of 2026-11-13 merges only after the human's typed words on it are filed. History is never rewritten.
- **(ii)** A change to the Guardian or any mod merges only on the human's typed approval naming its live checks. What the human put on hold stays held.
- **(iii)** A pull request the custodian did not open is the human's click, a Dependabot one too. P-033 no longer lets the custodian merge one: it makes P-033's checks and reports them to the advisor, which tells the human.
- **(iv)** The advisor's merge is the merge of a pull request the custodian opened, into main. It reaches no other click of the human's.
- **(v)** A pull request that waits under (i) or (ii) is not sent for a merge check until the typed words are filed. One under (iii) is never sent.
- **(vi)** Once the advisor has been told by the human's rule that a merge request is unanswered after two hours, and the human has been told, that pull request is the human's click, unless the human says otherwise.
```

B (vi) shows the cost. The human's sentence turns on "Once you have told me", and my rendering is already looser than that.

**The waiting node.** `advisor-session-merges-under-the-humans-rule` has a committed form that appends the whole merges section, these limits included, as §39. That number is now taken, so the form needs an amendment whatever is chosen. I advise that this pull request carry the limits and that the node, when it is built, take the next free number and refer to §41 for them. The other way is to leave §41 out here and let that node carry it all.

## 4. The corrected sentence

**Place:** `governance/AUTONOMY.md`, §33, Part B, the line that introduces Item 2, above its fence.

**The settings of 8 stand inside a byte-copied, pinned fence**, and Part B says that nothing in an item is changed. An edit there would make that untrue and break the copy against its pin. So the correction goes on the introducing line (D3).

OLD, byte-copied; it occurs once:

```text
**Item 2, from (0): how heavy runs are held and briefed.** Pin:
```

NEW:

```text
**Item 2, from (0): how heavy runs are held and briefed.** The copy below gives the two build settings as 8; since ADV-2026-12-18-50 item 2 (2026-12-18) a heavy brief sets CARGO_BUILD_JOBS=16 and RUST_TEST_THREADS=16. Pin:
```

- **Clauses checked.** The copy gives both settings as 8: yes, in the fence. Item 2 of that ruling gives 16 and 16 from then on: yes. Its item 3 allows one more try of a step at eight, on want of memory or a test that fails only at sixteen. The NEW leaves that to the ruling.
- **By search,** the two settings stand nowhere else in `governance/` (its .md and .yaml files at the top level), `CLAUDE.md` or `.claude/`.
- **Seen and not changed.** The same fence still has the session pin to cores 0 to 7 (ADV-2026-12-18-50 item 4 left it unruled), the retry after a 96, the script's hash and the sole-session exception. Item 6 orders none of these.

## 5. What moves

**Nothing.** Item 4 changes one line in place, line 612, and adds none. §39 to §41 go at the end of the file.
- By search, no citation of AUTONOMY by a line range reaches or crosses line 612.
- Six files cite a range that starts at line 606. Each ends at 609 or 610, before the change.
- One consult draft, `state/consults/2026-11-03-platform-e1-rule-records-draft.md`, cites line 615, the fence. It neither moves nor changes.
- `governance/` names no §40 or §41 yet, so the numbers are free.

## 6. The form

Suggested path: `governance/forms/root/AUTONOMY-ONE-DOCS-PULL-REQUEST-PREREGISTRATION.md`. It is committed on main by the custodian before the branch is cut, together with the node's gate line in PLAN. Names in angle brackets are for the custodian to fill.

```markdown
# The one docs pull request on AUTONOMY's wording (autonomy-wording-of-the-directive-of-2026-11-16) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Everything below is paraphrase.*

## The five lines

Authority: the human's directive of 2026-11-16, which asks for the wording in one docs pull request; their approval of ADV-2026-12-18-42, item 6; ADV-2026-12-18-35 item 4; ADV-2026-12-18-50 item 6; ADV-2026-12-27-02 item 1; ADV-2026-12-27-08, the words of §39 and of the standing form; <the ruling on §40, §41 and the corrected line>.
Scope: 2 files: `governance/AUTONOMY.md` and the new `governance/forms/root/LIGHT-LANE-STANDING-FORM.md`; declared line budget 200 lines, added plus removed by numstat, of which 1 is removed. Over it, or a third file, the piece stops.
Change: in one commit, by the worker's script from the fences of the filed rulings and never typed: one line of AUTONOMY's §33 Part B is replaced in place; §39, §40 and §41 are appended at the end in that order; the standing form is added whole.
Tests+mutation: none; words only. The pull request's own CI is the run.
Out-of-scope: no code, test, ADR, security posture, wire, persistence, CRS or guarantee of the product; no other line of AUTONOMY, §9, §21 and the copied fences of §33 among them; no other governing document; no agent definition, setting, hook or Guardian file; PLAN and the ledger stay in the custodian's records commits. No piece of the shell is touched, so the three rules of the human's design direction are not.

## The checks, the gate and the claims

- **By script at the head, before the push:** numstat and the two paths; AUTONOMY's base file is a prefix of the head's, byte for byte, once the one replaced line is put back; each appended section and the standing form equal their ruled fences; the OLD occurs once at the base and the NEW once at the head; `node scripts/plan/verify-cites.mjs`, `node scripts/plan/verify-quotes.mjs`, `node scripts/plan/verify-test-claims.mjs` and `node scripts/plan/forms-layout.mjs`, each with its exit code.
- **The gate: the reviewer alone,** with these questions:
  1. Is every line above §39 the base's, but for the one?
  2. Do the bytes of each section and of the standing form equal the ruled fences?
  3. Is each clause of §39 and §40 true of the text it names as governing? Is any rule widened, or any condition or exception lost?
  4. Does §41 equal the human's filed lines, and does its pin resolve at a commit on main?
  5. Do §39, §40 and §21 leave a piece with two different classes anywhere?
  6. Is the corrected line true of the fence below it and of the ruling it names?
  7. Does any citation of AUTONOMY by line now point at other text?
  8. The three posture sentences: docs/09, how the data plane admits a consumer, what the page may call.
- **May not claim:** that anything here is a new rule, or that a paraphrase is the human's words.
- **The merge** is the advisor's, after the gate, the pull request's CI and the merge check.
```

- **D5, the gate.** By ADV-2026-11-16-06 item 2 (b) docs wording goes to the reviewer alone. The waiting merges form took both gates because it states where the delegation ends. With §41 as the byte copy (A) the text states nothing new, so I advise one gate. With the paraphrase (B) I advise both, on "in doubt, full".
- **The budget.** By my estimate about 150 lines: the standing form near 100, and three short sections. The ruled texts of ADV-2026-12-27-08 were not before me, so the custodian counts them before the form is committed.
- **The standing form's name.** forms-layout looks only at names that hold PREREGISTRATION, so that file passes it, by reading.
- **The human's word before the merge.** §41 touches grant item 4 (f), and its approval is filed. A yes to D1 is filed before (vii) enters.

## What I read

**Whole:** the human's directive of 2026-11-16; their four lines of 2026-11-23 and their message of that day on idle time; their messages of 2026-11-22 and of 2026-12-18 on the machine; ADV-2026-11-16-06, 11-18-02, 11-20-20, 11-23-01, 11-23-17, 12-01-13, 12-18-35, 12-18-42, 12-18-47, 12-18-50 and 12-27-02; `governance/AUTONOMY.md`; the waiting merges form; my draft of the standing form; two short forms as models (README-ON-MAIN-WHAT-COMES-NEXT, V0-2-MERGED-INTO-MAIN-ONCE); `scripts/plan/forms-layout.mjs`.

**In part or by search:** the human's message of 2026-11-16 with the five approvals; the grant of 2026-11-13 (items 4 and 5); ADV-2026-11-16-08, 11-16-20, 11-22-42, 11-23-07, 12-03-06, 12-05-47 and 12-18-36; two nodes of PLAN; `governance/AI_DEVELOPMENT.md`; `scripts/plan/verify-quotes.mjs`.

**Not read:** ADV-2026-12-27-08; ADV-2026-11-23-25, which by its title refines item 11 of ADV-2026-11-23-17; the consult on one shared build folder; the result of the Haiku trial.

**Not run:** no script, test or hash. "I found none" is by search of `state/directives` and `governance`, not by reading every ruling.

REPORT PATH: state/consults/2026-12-27-the-one-docs-pull-request-words-for-autonomy-architect-draft.md

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged. A draft: it binds nothing until the advisor rules its words.**
