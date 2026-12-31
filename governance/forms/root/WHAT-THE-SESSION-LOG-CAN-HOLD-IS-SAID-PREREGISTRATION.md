# What the app's session log can hold is said before a reader shares it: five-line preregistration (`AUTONOMY.md` §21d)

*Committed before the change. The words are the advisor's, ruled in ADV-2026-12-31-58. One gate, the reviewer's (`AUTONOMY.md` §40 (iii)).*

```
Authority: ADV-2026-12-31-58 items 2 to 4, on the reviewer's reading of the session log against docs/09 of 2026-12-31 (state/consults/2026-12-31-the-session-log-read-against-the-posture-document-reviewer.md)
Scope: .github/ISSUE_TEMPLATE/bug-report.yml and KNOWN-LIMITATIONS.md, two files; <= 12 changed lines, this form excluded
Change: the description of the field "Session-log excerpt" keeps its two sentences and gains the ruling's four after them; KNOWN-LIMITATIONS.md gains the ruling's item with the next free number at the file's end, its first sentence in bold as every item's is, and a source comment that names the ruling and the reading
Tests+mutation: none, since no program of this repository acts on either text; the check is a comparison by a script: the parsed description equals main's description, one space and the ruling's words; every other key and value of the parsed form equals main's; the item with its bold marks taken out equals the ruling's words; the list without the added lines equals main's byte for byte
Out-of-scope: the lines the log writes (ruled as a second piece), docs/09 and what the log may hold (the human's), every other field of the form and every other item of the list; no workflow file; ADR, wire and guarantee: none; a new dependency: none
```

**For the gate.** The reviewer tries each clause of both texts against the code, says whether the bug-report form still holds as a form that GitHub can read, and gives the three posture sentences. A clause that fails comes to the advisor with the reviewer's words before the merge request.
