VERDICT: PASS WITH NOTES — pull request 551 at 6c1a237d4, main taken in again, narrow read, reviewer: merge as git gives it yes; the piece's own lines unchanged yes; anything untrue by main no; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/an-export-of-the-current-view-is-refused-before-the-picker @ 6c1a237d42aad8593294660a70a41ec843ead0ab, parents 83cf8b893 and 7bac2b20b, merge base 6f69b18e6.

**1. The merge.**
- Git's own join of the two parents, made again and compared with HEAD (`git show --remerge-diff`), differs in nothing: no hand in it.
- Seven of the eight files are the same blobs as at 83cf8b893.
- In `KNOWN-LIMITATIONS.md` the piece's two changed lines, one out and one in, are byte-equal before and after.
- Against main the piece is still eight files and 274 lines.

**2. Does main make anything of the piece untrue? No.**
- **`protocol/skp/SKP-V0.md` (549):** the corrected sentence is about what the kernel holds in memory of the steps. The piece says nothing on that. An export goes through the shell's own commands, outside SKP, and this document still says so.
- **`KNOWN-LIMITATIONS.md` (547):** two visible paragraphs changed, one on the rows that no view can place and the one of item 133, and the source comment of 133.
  - Item 9 and its comment are untouched, and both stay true. A refused tile request still shows in the Console with its whole message: the Console takes it from `call` in `skp/client.ts`, not from the session log.
  - `logMintRefused`, which item 9's comment names, still exists. It now logs the code and only listed fields; the comment claims nothing about its text.
- **The session log beside the audit log:** these are two logs. 547 changes four lines that the page writes to the session log, and nothing in the host (no file under `src-tauri` or `kernel` changed). The piece speaks of the audit log of publishes alone. `PublishPanel.tsx` writes no session-log line and does not use `refusalForLog`, so the new refusal's text is not shortened.
- **`App.tsx`:** the changes are the recovery line after a refused filter, the line for a step not recorded, and two comments. The export panel's wiring, its view box and its scope check are untouched.
- **Tests:** T1 to T5 and the code they call are the same blobs. Nothing main changed is used by them.
- **`kernel/README.md`:** of the files main changed it names `SKP-V0.md` alone, by section; sections 7.5, 8 and 9.5 stand. Its one reference with a line number is to `tileGridConstants.ts`, which did not change. `verify-cites` on this file, `KNOWN-LIMITATIONS.md` and `SKP-V0.md`: PASS each.

**3. Posture at this head.**
- (a) docs/09: changes nothing. What needs an approval is the same, and every attempt that reaches the gate is still recorded. A current view that cannot be read by area is stopped before the gate, so it leaves no record.
- (b) How the data plane admits a consumer: changes nothing. The piece touches no ticket, origin or stream.
- (c) What the page may call: changes nothing. The piece adds no command, argument or capability.

**4. What I rest on, and what I do not know.**
- Nothing was built or run at this head on the laptop, apart from the three cite checks. All else is by reading and by git.
- `ci.txt` was not there; I read no CI row for this head. Its result is still to be seen before the merge.
- That main's change and the piece compile and pass together rests on that CI. By reading they share no code.
- From my build gate: E1 stays as it was, and the closing amendment now names the three shell tests for C8. What I did not establish there is unchanged.

**FINDINGS**

Blocking: none.

- **D1, Documentation, does not block; to fix before the merge.** The pull request's text, as I read it at the build gate, says that main was taken in once. At this head it is twice. I have not seen whether the text was changed since.

OLD
```
Taken in once, at 6f69b18e6, before any build gate;
```
NEW
```
Taken in twice: at 6f69b18e6, before any build gate, and at 7bac2b20b, after both, where `KNOWN-LIMITATIONS.md` alone was changed on both sides and git joined it with no conflict. At the first,
```

- **D2, Documentation, does not block.** The form's Amendment 2, on main, says that main is taken in once. It is dated to 83cf8b893 and true of it, so it stays. One appended line is owed, naming this merge, this read and the checks at the new head.

Floor check first: exit 0. I changed nothing in the checkout; its status is empty. My logs are in D:/wt-data/ex-build-0101/main-in2/r. Nothing of mine is running.

REPORT PATH: state/consults/gates/2027-01-01-an-export-of-the-current-view-is-refused-before-the-save-picker-main-taken-in-again-narrow-read-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
