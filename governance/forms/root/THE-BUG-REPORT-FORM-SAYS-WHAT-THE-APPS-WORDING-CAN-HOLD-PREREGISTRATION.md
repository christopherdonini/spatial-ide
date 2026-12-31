# The bug-report form says what the app's wording can hold: five-line preregistration (`AUTONOMY.md` §21d)

*Committed before the change. The words are the reviewer's from the trial of 2026-12-31, taken by ADV-2026-12-31-74. One gate, the reviewer's (`AUTONOMY.md` §40 (iii)), by someone who wrote none of them.*

```
Authority: ADV-2026-12-31-74 item 6, in place of ADV-2026-12-31-61 item 7
Scope: .github/ISSUE_TEMPLATE/bug-report.yml, one file, one field's description; <= 8 changed lines, this form excluded
Change: the description of the field "What happened vs. what you expected" keeps its first sentence and gains three: the issue is public; what the app's own wording can hold; replace what is not to be published. It is folded like the description of the next field
Tests+mutation: none, since no program of this repository reads the file; the check is a comparison: the lines equal the report's word for word, a YAML parser reads the file before and after, and nothing but this one description differs
Out-of-scope: every other field; the session-log field, which pull request 539 changed; the app's own wording; ADR, security, wire and guarantee: none; a new dependency: none
```

Amendment: (class 1, post-result, closing) 2026-12-31. The gate, the reviewer's, read 486904552 and ended PASS WITH NOTES with no blocking finding (state/consults/gates/2026-12-31-three-notes-in-autonomy-and-one-field-of-the-bug-report-form-build-gates-reviewer.md). No FAIL in all. Its note N3: the app's wording can hold the path of a folder too. ADV-2026-12-31-77 item 2 takes it: "the full path of a file" becomes "the full path of a file or folder", in the reviewer's words, entered at 103a07fdb with nothing else changed, and no second read is owed. The check of the five lines, that the field equals the report's words, now reads against both rulings. The field is still five lines added and one removed.
