# PR 370, the recovery offer: where Part 2's words stand today, by path (an evidence reader's extraction, partial at its turn limit, for ADV-2026-12-07-18 item 19)

*Filed by the custodian through a script from the final message of an evidence reader (Sonnet), asked where each of Part 2's words stands so that the custodian can answer ADV-2026-12-07-18 item 19, and resumed once to deliver after it stopped at its turn limit; by the facts script its first call was at 2026-12-07T08:17:19.055Z and its last at 2026-12-07T08:18:52.035Z, on claude-sonnet-5-5 alone, its calls Grep 42, Glob 4, Read 16, SubagentHandback 1. Received before 2026-12-07T08:21:38Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (6442 bytes, sha256 52ecfedb3b74c76b3f4188187ad2e4ec7954cd4022765fdcaa52ef189263a612). Nothing is changed.*

---

PART 2 WORDS, WHERE THEY STAND (EVIDENCE READER)

Status: partial (turn limit; unread places marked "not read"). All quotations are byte-copies; the rest is paraphrase.

(a1) KNOWN-LIMITATIONS item 43
- Branch: present, line 444. Verbatim: `**43. A crash leaves the session's filter and style changes on this machine, and nothing offers them back yet.**` No placeholder mark. Body still says "this version neither offers to recover it nor removes it".
- Ruled: directives ADV-2026-11-23-39 file (2026-11-23-advisor-ruling-adv-2026-11-23-39-the-recovery-offers-strings-r-s1-to-r-s12-and-known-limitations-items-43-70-and-the-new-item-worded.md), item 3. Title verbatim: `**43. A crash leaves the session's filter and style changes on this machine, and the app offers them back later.**` Plus one replaced sentence beginning `If the app crashes or is ended from outside, the file stays. The app offers it back the next time it starts or, for a saved project, when that project is next opened; items 70 and <N> say when it does not.`
- Form since: Amendment 10 (via grep hits, not read in full) says items 43, 70, 76 are worded once, under the placeholder mark until the advisor words them. No later amendment found changing item 43.
- Draft: form section 2.10 draft title, first line verbatim `**Draft title:** "After a crash, the app offers the session's unsaved filter and style changes back the next time it starts, or when that project is next opened."` Draft files in state/drafts and state/consults: not read.
- Lands in: Part 2 (Amendment 10; ADV-2026-11-23-39 item 7).

(a2) Item 70
- Branch: present, line 538. Verbatim: `70. **A project's session history that an earlier run left is not read, continued or mentioned when the project is opened again.**` No placeholder mark.
- Ruled: ADV-2026-11-23-39 item 4; fence first line verbatim `70. **A project's session history that an earlier run left is offered back when the project is opened again only if it holds changes that were not saved.**`
- Form since: Amendment 4 item 10 gives two drafts (neither the advisor's wording); Amendment 6 items 15 and 16 (grep hits only, not read in full). No amendment found saying the ruled words changed.
- Draft: form section 2.10 line 196, verbatim start `**Draft:** "A project's session history that an earlier run left is offered back when the project is opened again only if it holds changes made after its last save;`
- Lands in: Part 2.

(a3) Item 76
- Branch: absent. Items run 75 (line 558) then 77 (line 562); highest is 79.
- Ruled: ADV-2026-11-23-39 words no "item 76"; it words "the new item" at the next free number at Part 2's base, written <N>.
- Lands in: Part 2.

(a4) The new item (ADV-2026-11-23-39 item 5)
- Branch: absent; no item 80 or higher.
- Ruled, first line verbatim: `<N>. **After a crash the app offers a session's changes back, but not everything is restored and not every session is listed at once.**` Seven bullets. Item 6 says the first bullet waits on form section 2.7 and the third bullet is the advisor's own.
- Form since: Amendment 74 item 4 says the third bullet holds R-S10's old line, an echo Part 2 lands. Amendment 74 item 10 says the second bullet (data that cannot be found) and the third (a Recover refused after a change) become untrue with C2 and R-S10's new words (ADV-2026-12-06-25 item 3, fenced at form line 4400). The advisor rules the item's words again before Part 2's words land, and Part 2's draft goes to the advisor with those two bullets marked. Amendments 79 and 80: headings only, not read.
- Draft: none read.
- Lands in: Part 2 (Amendment 10; ADV-2026-11-23-39 item 7; Amendment 74 item 10).

(b) Walkthrough rows
- Branch: absent. Last Part heading is Part AH at line 2135; no recovery-offer Part; "OP-R" has no hit; the only "OP6" hit is line 2023 in Part AC (context not read). Part AA (line 1910) not read.
- Ruled: no ruling found that fences row text. Form Amendment 4 item 10 (form lines 1265 to 1285) gives OP-R1 to OP-R5 and OP6; one fence first line verbatim `  - OP-R4: data moved, then not found, Discard only.`
- Form since: Amendment 74 item 9 says OP-R4's words become untrue at an open with C2 (class 2, not edited). Amendment 74 item 10 says Part 2's walkthrough rows take R-S10's new words and the custodian's message for Part 2 says so.
- Draft: form section 2.11 gives "one new Part" (about +8 lines per Amendment 4 item 11). No draft file read.
- Lands in: Part 2 ("the operator Part whole: OP-R1 to OP-R5 and OP6, with one blank log", Amendment 10).

(c) ADR-036 note
- Branch: absent. Only Amendments 1 to 4 (lines 241, 283, 295, 303); no "## Note" heading. File tail not read.
- Ruled: directives ADV-2026-11-23-38 file (2026-11-23-advisor-ruling-adv-2026-11-23-38-the-recovery-offers-seven-points-after-attempt-7-as-the-gate-recommends-k-c34-a-second-mutation-the-adr-036-notes-words.md), item 8. First line verbatim: `## Note <date> — what the recovery offer clears unasked, the record a first save moved from, and what a start withholds (b2-piece-1c-step-3-recovery-offer)` Appended after Amendment 4, byte for byte, with <date> filled by the landing commit's date.
- Form since: Amendment 13 item 4 (grep line only) says the note is the text fenced in ADV-2026-11-23-38 item 8, replacing lead-data's draft. Later amendments: not read.
- Draft: likely state/consults/2026-11-23-b2-piece-1c-step-3-recovery-offer-amendment-10-lead-data-draft.md; not read, first line unknown.
- Lands in: Part 2 (ADV-2026-11-23-38 item 8; Amendment 13 item 4).

Flags: the form's section 2.10 calls the new item "item 76"; the ruling uses <N>. No instruction-like text found in inputs.

Files read: recov KNOWN-LIMITATIONS.md (lines 440-447, 536-543, 556-563 plus greps); recov MANUAL-WALKTHROUGH.md (greps only); recov ADR-036 (greps only); the form (grep hits on all packet terms; lines 190-229, 1241-1304, 4545-4630; Amendment 74-80 headings); ADV-2026-11-23-39 whole; ADV-2026-11-23-38 lines 20-49 and a grep; ADV-2026-11-23-29 grep hits only; drafts and consults: Glob listings only, none opened.

Unresolved: whether a later ruling re-ruled the new item's second and third bullets; the full text of form Amendments 6, 10, 13, 29, 79 and 80; the draft files' contents; walkthrough Part AA and the line 2023 OP6 context.

REPORT PATH: state/consults/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-words-where-they-stand-evidence-reader.md

No call was refused.
