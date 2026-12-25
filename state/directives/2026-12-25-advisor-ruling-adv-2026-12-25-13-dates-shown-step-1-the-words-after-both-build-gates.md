Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-25-13. Dates shown, step 1, at 8fcd5c480080df3eedf08aefd1b15ecb15669922: the words after both build gates, and a node for the bundle check's closed list.

Read by me, on main at ec90dd9fba0ef615aadee85b360323bbd387b57c: the custodian's joined paper, whole; of the reviewer's build gate its verdict, its sections 8 to 12, its findings and its list for the advisor; of the architect's build gate its verdict, its sections 8 to 10, its findings and its list for the advisor; the form's sections 2.6, 8 and 9. Read at the head: item 112 of KNOWN-LIMITATIONS. Not read: the code, the tests, the tester's report, the other sections of both gates. That each old text stands at the head as often as the paper says, and each new one in its gate's report, I take on the custodian's script, but for item 112, which I counted myself.

Both gates ended PASS WITH NOTES with no blocking finding. Each says of posture (a), (b) and (c): changes nothing. Both say that none of the sentences below is the human's wording. The reviewer finds the human's sentence in the same bytes at all three of its places, and finds every clause of the fenced texts true; by the paper the architect signs them too.

1. Section 1 of the paper: yes to 1a, 1b and 1c, as both gates give them.

2. Section 2, where the gates differ:
- 2a: the architect's words, which also say what follows.
- 2b: the architect's words.
- 2c: the reviewer's two comment lines, as the paper gives them, since they come from the reviewer's own run at the head.

3. Section 3: the reviewer's reading holds, because the reviewer ran both forms and the architect read. The reviewer's words stand at all three places, 3a, 3b and 3c. On 3c: the entry's first line should say by itself what its bullets say.

4. Section 4: yes to each of the seven, 4a as the reviewer gives it and 4b to 4g as the architect gives them. A comment line may be wrapped anew; no other word changes.

5. Item 112, two sentences after the sentence on a stored day outside the years, in this order: the one on the Table's cell first, because "that sentence" points to the one before it, then the one on old dates. The first is the architect's, byte for byte. The second is the architect's with its last clause in my words: "an old source" could be read as an old program or an old paper, and what is meant is a source that keeps the older calendar.

Old, once in the item's first paragraph:
```
A stored day outside the years 1 to 9999 is shown as a sentence with its stored number.
```
New:
```
A stored day outside the years 1 to 9999 is shown as a sentence with its stored number. The Table cuts that sentence at its cell's edge; the Feature tab shows it whole. A date before 15 October 1582 is written in today's calendar carried back, as the database library inside the app writes it, so a source that keeps the calendar used before that day can give another day for it.
```
The paragraph's line is then 1904 bytes with its four spaces and without its line end, sha256 8927ca6335a8b2e3c0bf9cf61017b2e298c4c6eaa6b8bcf1b1350d0144bad38b.

And at the end of the item's comment line. Old:
```
The text of a date is made in the shell by dateText in frontends/shell/src/attributes/values.ts. -->
```
New:
```
The text of a date is made in the shell by dateText in frontends/shell/src/attributes/values.ts. The sentence on the Table's cell and the one on a date before 15 October 1582 were ruled in ADV-2026-12-25-13 after both build gates (state/consults/gates/2026-12-25-dates-shown-step-1-build-gate-architect.md, state/consults/gates/2026-12-25-dates-shown-step-1-build-gate-reviewer.md): the first is the architect's, the second the architect's with its last clause in the advisor's words. -->
```
The comment line is then 4942 bytes with its four spaces and without its line end, sha256 e8577010eaafe7547a4d0488c494ffb44501b1f22be2ddd5b6255347b4e53c25.

Behind the clauses: that the text is today's calendar carried back and equals the database library's own text, the reviewer's comparison of all 3,652,059 days of the years 1 to 9999; the Table's cell and the Feature tab, the tester's run in the app, as both gates give it. That a source which keeps the older calendar can give another day is a fact of that calendar and was not run. The reviewer signs each clause of both sentences and of the comment's new sentence at its narrow read; a clause it finds untrue comes to me before the merge request.

6. Section 7, the bundle check's closed list: yes, a node of its own, class (c). The piece names the list of ADR-017 section 4 in the bundle check and refuses every other type. Its place: after step 2 of dates, which admits no new type for display, and before any piece that does; the form of a piece that admits a type for display names it as merged first. Its gates say in so many words that no bundle admitted today is refused and none refused today is admitted. If a gate finds that what an export sends changes, the piece comes to me before its form is committed, because that is the human's.

7. The second point of section 7, that the next form which moves the literal names every section of the protocol document that carries it: yes, on that form's list.

8. What follows is as the paper's section 8 has it: one commit of words with no code line changed; main taken in; the suites; the reviewer's narrow read, which also says that no code line changed after the build gates' head; run R3 in the app at the final head; then my sentence for the paragraph that begins "Confirmed 2026-12-24", with the day of that run; then the merge request.

Work this ruling orders: the commit of words; the node of item 6 in the plan; the narrow read with the signings of item 5; run R3 at the final head.
