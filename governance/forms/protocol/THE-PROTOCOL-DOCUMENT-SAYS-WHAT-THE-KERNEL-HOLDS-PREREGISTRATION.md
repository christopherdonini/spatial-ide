# The protocol document says what the kernel holds in memory of a step: five-line preregistration (`AUTONOMY.md` §21d)

*Committed before the change. Ordered by ADV-2027-01-01-08 items 7 to 9. One gate, the reviewer's. Not the light lane: that document calls itself normative, and the tenth batch's reviewer took this item out for it.*

```
Authority: ADV-2027-01-01-08 item 7 (state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-08-four-lines-of-the-session-log-after-both-build-gates-and-one-protocol-sentence.md); the words are those of ADV-2026-12-31-74 item 7 (state/directives/2026-12-31-advisor-ruling-adv-2026-12-31-74-four-short-texts-after-the-reviewers-trial.md)
Scope: protocol/skp/SKP-V0.md, one sentence of the bullet "Record only." in section 10.3; <= 6 changed lines, this form excluded
Change: the sentence "It applies nothing and holds no workspace state." becomes "It applies nothing; it holds in memory what the steps last set and a reopen's saved filter."
Tests+mutation: none, since no program reads the sentence; the check is a comparison, the old sentence once at the base and nowhere at the head, the new one once at the head, every other byte equal; and a reading, each clause of the new sentence tried against the kernel's code at the base
Out-of-scope: every other line of the document, the copies of the sentence in kernel/README.md and kernel/src/lib.rs (the tenth light batch has them), ADR-036, the literal skp/0.23; no shape on the wire, no command, field, code or message changes; ADR, security, wire and guarantee: none changes with this piece, the guarantee changed in the pieces that built the behaviour; a new dependency: none
```

**If the document's own practice asks for a dated note beside a corrected sentence,** the reviewer says so and gives its words, and they go to the advisor before they are entered (ADV-2027-01-01-08 item 8). The six lines leave room for it.

Amendment: (class 1, post-result, closing) 2027-01-01. Pull request 549 at 33f5cb1eb8229de24ff253596dc85d72135060ce: 6 changed lines of at most 6, in the one file. The reviewer's gate read d0f52234b: PASS WITH NOTES (state/consults/gates/2027-01-01-the-protocol-document-says-what-the-kernel-holds-build-gate-reviewer.md). After it the dated note that the gate asks for, four lines in the reviewer's words as ADV-2027-01-01-09 rules them (state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-09-the-dated-note-beside-the-protocol-documents-corrected-sentence.md), compared with the report by a script, and nothing else. FAIL in all: none. CI at the head: 10 rows, all green.
