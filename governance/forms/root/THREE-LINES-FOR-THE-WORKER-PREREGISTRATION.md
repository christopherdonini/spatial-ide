# Three lines for the worker, the smallest complete change: five-line preregistration (`AUTONOMY.md` §21d)

*Committed before the change. The words are the human's, approved in ADV-2026-12-31-39. One gate, the reviewer's (`AUTONOMY.md` §40 (iii)).*

```
Authority: ADV-2026-12-31-39 item 2 (the human's approval of 2026-12-31) and part 4 of the human's message to the advisor of the same day; ADV-2026-12-31-40 item 3
Scope: .claude/agents/worker.md, one file; <= 6 changed lines, this form excluded
Change: the human's three lines stand word for word, each as one line, after the paragraph that starts "Rules:", with one empty line before and one after; worker-high reads the same body, so its own file stays
Tests+mutation: none, since no program reads the text; the check is a comparison: the three added lines equal the three lines of part 4 of the message byte for byte, and with them and one empty line taken out the file equals the one on main
Out-of-scope: every other line of the file, every other agent, the briefs' standing lines, any rule on gates, tests or size; ADR, security, wire and guarantee: none; a new dependency: none
```

**After the merge.** For one week the custodian counts, for each report of a worker: whether it says what was there already, whether something was used that would have been written anew, and whether it says that less than the form foresaw would do. The count goes to the advisor for the human with the tally of the two skills.

**Correction, 2026-12-31,** in the words of the gate of this piece, finding D1. Correction to the Tests+mutation line: no test is owed, since no program acts on what the three lines say. The checks on references and quotations read the file, and the three lines hold neither.
