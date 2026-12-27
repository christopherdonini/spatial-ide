VERDICT: PASS WITH NOTES — AUTONOMY and the standing form at 5b685b204, narrow read, reviewer: changed places equal 9 of 9; findings closed 9 of 9; clauses wider than their source 0; contradictions 0; blocking findings 0

Reviewed: cut/autonomy-one-docs-pull-request @ 5b685b204346bb7775f1a9d4c359d788e4fc93af, against the gated head 7c2283435079ca5ed8e8febfe209ece61b6283f6.

Correctness: closed. Evidence: closed. Documentation: two notes on ruled words for the advisor. Neither has to be taken before the merge.

## 1. Bytes

By my own script, `prove.mjs`:
- HEAD's parent is GATED. Only `governance/AUTONOMY.md` and `governance/forms/root/LIGHT-LANE-STANDING-FORM.md` change.
- There are nine places, on eight lines: B1, B2, B3, A1, A2, A3 with A6, A4 (two) and A5.
- Each old text stood once at GATED, and each new text stands once at HEAD.
- Five new texts equal the fences of my gate report. Four equal the second line of the ruling's fences.
- GATED with the nine places replaced equals HEAD byte for byte, in both files. So nothing else changed.
- Two tampered controls failed with exit 1: one letter changed in a fence, and one space added outside the nine places.
- The ruling is 2858 bytes and its sha256 is the one you gave.
- Against main at 8f7129c954dbb85d9c0bba6895cfad89bec3e59d the piece is still 124 added and 1 removed, of 140.

## 2. The nine findings

| Finding | Closed | What closes it (paraphrase) |
|---|---|---|
| B1 | yes | Kind 4 is a text the human has already worded; the advisor rules it before it is entered. Kind 5 follows by "The same" |
| B2 | yes | Never 9 now opens with the human's whole condition, where the pointer acts included |
| B3 | yes | An item of Astra's is look-only. Its brief, its captures and the way out for anything more are named |
| A1 | yes | After the fourth page the advisor tells the human, for each change, whether it stays, changes or goes |
| A2 | yes | (i) reaches §21d and §25 (e), keeps both mid-piece rules of §21b, and keeps the two gates of §36 |
| A3 | yes | The two examples, a partial view and a refusal, are back |
| A4 | yes | The holds line says what it must say. Hold audits, and the declaration of tests with their mutations, are among what stays |
| A5 | yes | The four grounds are named, and the brief says which one |
| A6 | yes | A licence, a new dependency, a new exposure surface and a stated guarantee are named. The count of files is left out by the ruling's choice, as in ADV-2026-11-16-06 |

## 3. The clauses that are not mine

"06" is ADV-2026-11-16-06.

| Clause | Source | Reading |
|---|---|---|
| "a licence" | AUTONOMY §21a, security posture (ADR-009) | Equal for a licence. §21a also names visibility and the open-core boundary, which (ii) named neither before nor now |
| "a new dependency", "a new exposure surface" | §21c | Equal |
| "a stated guarantee or invariant" | §21a | Equal. See N1 |
| "(a partial view, a refusal)" | 06 item 2 (a) | Equal |
| The holds line | 06 item 2 (e) | Equal, all three parts |
| "hold audits" | 06 item 2 (e) | Equal |
| "their declaration with each mutation before code" | 06 item 2 (f); ADV-2026-12-18-42 item 1 | Equal |
| The four grounds, one of them named in each brief | ADV-2026-11-18-02 item 2 | Equal |

**The four matters.** They let nothing out of the full form. The change only adds to (ii), and every matter that stood there still stands. They send more pieces to both gates than 06 item 2 (a) did. The ruling chose that, and §21a and §21c are its source. Two bounds of §21c stay unnamed, the eight files and new user-visible behaviour. They were already outside the list of 06, so this commit changes nothing about them.

**The grounds against the list after the colon.** The agents and their work are those of ADV-2026-11-18-02 item 2 (a) to (d). A persistence format and a state machine are none of the four by name. The source has the same silence: it gives that work to the -high agents and still asks for one of the four. So this is neither wider nor narrower. See N2 for the colon.

## 4. Do the texts agree?

No contradiction found. The pairs I tried:
- **Kinds 4 and 5 of the lane against §40 (ii).** (ii) sends a refusal's text and the wire to both gates, while the lane takes such a text when the human has worded it. §40 (i) settles it: the lane is §39's. §39 (i) carves out the wire text by name.
- **Kind 4 against never 5.** Both now need the human's own words.
- **Astra's bullet against the form's line that a batch has no form of its own.** They agree: a look item's brief is the study's piece and this form, and anything more leaves the lane.
- **The holds line against the form's "no closing amendment".** The line belongs to a piece's closing, and a batch has none.
- **§39 (vii) against ADV-2026-12-18-47 item 5.** They agree. That item adds that the last word is the human's, and the approved text governs.
- **§40 (i) against §21b, §25 (e) and §36.** They agree.
- **§40 (v) against §25 and the amendment classes of `docs/PREREGISTRATION-TEMPLATE.md`.** They agree.

## 5. The closing

- **Only wording blocked: holds.** B1 to B3 were sentences of a document. My report said that only sentences block, and that Evidence was closed.
- **The ruled words applied exactly, nothing else changed after the gated head: holds.** Six of the nine places answer findings that did not block. They too are ruled, by the same ruling, and applied exactly. No gate had read the words of A3 with A6, A4 and A5. This read is that check, and it passes.
- **The form records the closing:** still to come. For that amendment:
  - The form says "in one commit" and names the filed rulings and the architect's drafts as the sources. There are now two commits, and two more sources: my gate report and ADV-2026-12-27-18.
  - The quote check on the two files again gives exit 1 at this head, with the same two quotes not found, at AUTONOMY's Appendices A2 and A.
  - §31 (d) asks the pull request's body to list the words applied. I did not read the body (no network).
  - ADV-2026-12-27-18 has to be filed before the merge, by §39 (v).

## Notes for the advisor, neither blocking

**N1. §40 (ii), "a stated guarantee or invariant".** A reader who looks up the term finds §21a, whose list ends with "or any property currently under test". Read that way, almost any routine change, or a ruled comment about a guarantee, would be full, against (iii) and (iv). §40 (i) already answers this, since (iii) and (iv) stand where they differ. If you want it plain, the human's third directive, quoted in §21, speaks of "guarantee changes":

OLD
```text
a stated guarantee or invariant; what
```
NEW
```text
a change to a stated guarantee or invariant; what
```

**N2. §40 (vi), the colon.** It led from "its ground" to the list. Now it follows the four grounds, and the list reads as if it explained them. The source opens that list with "In particular:".

OLD
```text
security or a hard review): worker-high
```
NEW
```text
security or a hard review). In particular: worker-high
```

Each old text stands once in AUTONOMY at this head. If you take either, it is ruled words again, with nothing else changed.

## Read and run

- **Whole:** the diff; the standing form; AUTONOMY §21, §22, §25, §31, §36, §39 and §40; the piece's form; my gate report; ADV-2026-12-27-18, 12-27-02, 12-27-08 and 12-27-10; ADV-2026-12-18-42, 12-18-43 and 12-18-47 with the human's approval; ADV-2026-11-16-06, 11-18-02, 11-22-42 and 11-23-01; the human's directive of 2026-11-16; the grant; the human's message of 2026-11-13 on wording-only FAILs; ADV-2026-11-13-06.
- **In part:** AUTONOMY §14; `docs/PREREGISTRATION-TEMPLATE.md` (its amendment classes and Round 25 additions).
- **Checks at this head:** `verify-test-claims` exit 0; `forms-layout` exit 0; `verify-quotes` on the two files exit 1, as above. `verify-cites` ended with its PASS line over 7160 files. A first run of it was cut by my own time limit of 110 seconds. One call of `verify-quotes` with a wrong argument failed and was made again.
- **Mine, in D:/wt-data/autonomy-1227/r2:** `prove.mjs` and the logs. The checkout is unchanged, with a clean status at the end. Nothing of mine still runs. `floor.sh` gave exit 0 first and last.

REPORT PATH: state/consults/gates/2026-12-27-the-one-docs-pull-request-on-autonomy-narrow-read-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged.**
