VERDICT: PASS WITH NOTES - the approval prompt's rows, form gate, reviewer: case P approved and landed in the other folder seen; refused with a grant for the folder meant yes; table 0.1 whole yes; the two new lines true for every path no: "holds one" when the name holds more, and "the last part of the path you gave" when that path ends in a separator and a full stop; blocking findings 0, of them wording alone 0; posture (a) changes (b) changes nothing (c) changes nothing

Reviewed: detached checkout @ f76b5aad14514a4d47107ae1fb25ef935d09b1a5 (head of draft pull request 556). Form, 19333 bytes, hash equal. "Seen" = run on Windows in my folder.

## The eighteen answers

1. **Table 0.1: whole.** No row, source or way in is missing (by reading `render`, `boundary::execute`, `resolve_destination`, `normalize_with`). Token case seen: a folder `x\u{9b}y` is refused before the prompt; with TEMP set to that folder, or USER equal to its name, the prompt prints U+009B raw and the publish succeeds. A control character in USERNAME is refused before the prompt; U+202E there reaches the row.

2. **Table 0.2: the three ways are right.** Two gaps (F4). `publish_unguarded` is public and asks nothing; only tests call it. White space at an edge is more than the two characters named.

3. **Case P: seen, approved.** Through a junction to `public\u{200e}`, `parcels-2026` typed: exit 0, the bundle is in `public\u{200e}`, nothing in the plain `public`. The same for `\u{202e}cilbup\u{202c}`. With `--approve` the same, and no prompt. The closing stdout row names the junction's path, not the real folder; the audit record names the real folder.

4. **The limit holds (seen).** `--grant-destination` with the plain `public`: refused before the prompt, for both folders, as `GrantScopeMismatch`. The words name the folder granted and the folder resolved, the latter shown as `public�`. With the junction itself as the grant: approved, and it lands in `public\u{200e}`.

5. **Case N (seen).** As read, and as the changed prompt shows it: refused. The exact name: approved, typed and by `--approve`.

6. **The two lines, clause by clause** (trial change, seen unless said):
   - The number is true. It is not always the number of marks seen: a path with its own U+FFFD and one hidden character shows two marks and "1". An unpaired surrogate in a name is also shown as U+FFFD and not counted (by reading). Tokens: equal. The system's prefix adds none.
   - "holds one": the line said so for a name that holds two. F1.
   - "typed as shown, it is refused": true always; trimming cannot make the two equal.
   - "the last part of the path you gave": true with a slash at the end and with a link as last part. Given `q\u{200e}2\.` the last part as written is the full stop, and the exact name is the part before it. Two dots are refused before the prompt. F1.

7. **"Expected exactly": untrue after the change, and already at this head** for a name with a hidden character (seen). Until now the prompt held the exact name; afterwards nothing on the screen does. "the exact phrase" at end of input has the same fault. The words came with commit 55c7683e8; I found no record that makes them the human's. No test holds them, and the app shows its own words for this refusal. Pair in F5.

8. **One for one: yes, by characters, not bytes.** A letter outside the first plane beside a mark counted 1 (seen).

9. **Tests.** Made once by hand and undone.
   - On the old code P1, P2, P3, C1, C2 red, P4 green; with the change all six green, as foretold. `publish_cli`, the lib tests under `permission::` and `permission_boundary` are green with no edit to an existing test.
   - Each mutation alone: destination raw: P1 (and P2); second line always: P1; name raw: P2; grantor raw: P3; line at zero: P4; `execute` cleaned: C1; `check` cleaned: C2.
   - **Held by no test:** 4.3. A count of U+FFFD in the cleaned row leaves P1 to P4 green. A path with its own U+FFFD and nothing hidden then gains a line, which section 6 calls "wrong". F3.
   - P: `destination    \\?\…\maps\public�\parcels-2026`, under it the count line with 1, no second line.
   - N: `destination    \\?\…\maps\parcels�2026`, both lines, and `parcels�2026` as the name to type.
   - Hanging: C1 and C2 wait for a child with no time limit, as their neighbours do. The helper closes stdin after writing and the program reads once, so neither can hang at the prompt.
   - C2 needs two folders for its two approvals; the second would otherwise meet `DestinationExists`.

10. **4.7:** each place named stands at this head, and I found no other comment or document that says how these rows are printed. Owed beside it: the limitation of answer 16 (F6).

11. **Section 3:** one line is now untrue (terminal seen), and two limits are missing (F2, F4).

12. **Section 1:** untrue or more than is known: "You do not see them" (the classic console drew a box or a stroke); "we did not try it" (tried); "as a terminal can draw it" over the turned name (seen in neither terminal); "The prompt shows where the bundle goes" (not if a link changes, answer 17). The rest is true.

13. **Sizes: believable.** My trial was 82 lines without formatting, mutation notes or documents. With the limitation and F5 it is six files, over the ceiling of five.

14. **Sections 6 and 8:** section 8 item 7 cannot be met as worded, since P1 to P4 compare with what `render` gives (F7). Missing: a block on `[P6 placeholder]` left in the build (F7).

15. **The three rules:** answered rightly; no operation, control or map is touched.

16. **A limitation is owed.** The case is seen, graded S2, and is so on main now. The list already speaks of this tool's prompt (item 66). After item 134, as 135, with the usual line at column 0 before it. If the earlier form's proposed limitation is ruled too, these are one item. Words:

   `**The approval prompt of the command-line tool `publish-bundle` prints the destination's path as it is, so a folder whose name holds characters that you may not see can look like another folder.** In one version of Windows Terminal, a folder named `public` with the mark U+200E after it was drawn exactly as the folder `public`. When such a folder stands before the last name in the path, the prompt accepts the last name as you read it, and the bundle goes to that folder. The tool cannot undo this. With `--approve` no prompt is shown. You can also give the folder you mean with `--grant-destination`, by its own name and not by a link: if the path leads to another folder when the tool checks it, the publish is refused before the prompt. The app's own export does not use this prompt.`

   Clauses: raw print, landing, `--approve`, the grant with the folder and with the link: seen by me. Drawing: the tester's pictures. No undo: no way in the tool. The app: `ShellPickerApproval` ignores the prompt. "when the tool checks it" is needed because of answer 17.

17. **A link changed while the prompt waits (seen):** the prompt showed `first`, the junction was pointed at `second`, the name was typed: exit 0, the bundle is in `second`, and the audit record names `first` with outcome success. With `--grant-destination first`: the same. Cause: `execute` checks and records the resolved path, but `publish_prepared` uses the path as given, again. By the same cause a last part ending in a full stop, `q6.`, is shown and recorded so, and lands in `q6` (seen). For another piece; I would grade it no lower than this one, because there the record is wrong too.

18. **Posture**
   (a) docs/09: changes. What a person reads before approving an irreversible act differs for a path with hidden characters; who may publish, what is accepted and what is logged do not.
   (b) How the data plane admits a consumer: changes nothing.
   (c) What the page may call: changes nothing.

## Findings (none blocks; each is fixed in the form before its commit)

**F1. Correctness, wording alone.** In both places of the second line (sections 1 and 2(b)); the words are for the human's approval.
OLD `the name to type holds one: typed as shown, it is refused; the exact name is the last part of the path you gave`
NEW `the name to type holds at least one: typed as shown, it is refused; the exact name is the last name in the path you gave`

**F2. Evidence: the form rests on what was not seen, and says "not run" of what now is.**
- OLD `(kernel-protocol, S3)` NEW `(kernel-protocol, S2 by ADV-2027-01-01-42)`
- OLD `Nothing was run.` NEW `The drafter ran nothing; the tester's pictures and the reviewer's form gate ran the prompt and the publish.`
- OLD `` `public`, and `\u{202e}cilbup\u{202c}` `` NEW `` `public`, and `public\u{200e}` ``
- OLD `\\?\D:\maps\\u{202e}cilbup\u{202c}\parcels-2026` NEW `\\?\D:\maps\public\u{200e}\parcels-2026`
- OLD `A terminal that obeys the marks draws it as:` NEW `One version of Windows Terminal drew it as:`
- OLD ``With a folder `public\u{200e}` no reordering is needed. A terminal that draws U+200E as nothing is enough.`` NEW ``A folder `\u{202e}cilbup\u{202c}` is approved the same way (run); it read as `public` in neither terminal tried.``
- OLD `The third is not shown. Typing one such prompt in each system's terminal would show it.` NEW `The third was seen for U+200E in one version of Windows Terminal on one machine, and nowhere else. The publish was run: the bundle landed in the folder that was not read.`
- OLD `item 7, not run:` NEW `item 7, run by the reviewer's form gate:`
- OLD `By reading, that should refuse case P when the folder given is the one the person means. The reviewer of the form tries it.` NEW `It refuses case P before the prompt when the folder given is the one the person means. When the link itself is given, it does not.`
- OLD `You do not see them.` NEW `You may not see them.`
- OLD `We read this in the code; we did not try it in a terminal.` NEW `We saw such a path drawn like the plain folder in one version of Windows Terminal, and the bundle went to the other folder.`
- OLD `Before, as a terminal can draw it, and after:` NEW `Before, as one version of Windows Terminal drew it, and after:`
- Described: in section 1's second block and in the P rows of 2(a) and 2(b), `�cilbup�` becomes `public�` and the count 2 becomes 1. P1 keeps the turned name: it is the test with two marks.
- OLD `Not that a terminal was seen to draw any of this.` NEW `Seen in one version of Windows Terminal on one machine, for U+200E alone; nothing is claimed for another terminal, font or system.`
- OLD `Typing one prompt in a real terminal would show what 0.3 leaves open; the advisor says whether that is wanted.` NEW `The tester has drawn the prompt in two terminals (ADV-2027-01-01-42).`

**F3. Evidence: 4.3 is held by no test** (mutation seen green on P1 to P4).
- OLD `a path with Hebrew letters, an accent and a space` NEW `a path with Hebrew letters, an accent, a space and a U+FFFD of its own`
- OLD `the count line printed at zero` NEW `the count line printed at zero. Second: the number taken from the U+FFFD in the cleaned row`
With such a path the second mutation is red (seen).

**F4. Correctness: limits and two sentences.**
- Security, a missing limit. OLD `No figure of speed.` NEW `Not that the bundle lands at the path shown: the publish uses the path as given, again, after the answer. A link changed while the prompt waits, or a last part that ends in a full stop on Windows, lands elsewhere, and the audit record names the path shown. Nor that the number equals the marks seen: a U+FFFD of the path's own is not counted. No figure of speed.`
- OLD ``On every way, a last part that begins or ends with U+2028 or U+2029 is refused always. `str::trim` takes these two off the answer and not off the name.`` NEW ``On every way, a last part that begins or ends with white space is refused always. `str::trim` takes it off the answer and not off the name. Of the hidden characters these are U+2028, U+2029 and, where a token lets one through, a control character that is white space. `publish_unguarded` is public and asks nothing; only tests call it.`` (U+0085, U+2028 and a space: seen.)
- OLD `one that begins or ends with U+2028 or U+2029 is refused (0.2)` NEW `one that begins or ends with white space is refused (0.2)`

**F5. Correctness, wording alone: the refusal calls a cleaned name exact.** The fault is older than this piece; the advisor says whether it is cured here. If here:
- Code, `Display` of `ApprovalRefused` in `kernel/src/permission/error.rs`: ``Expected exactly `{expected}` `` becomes ``Expected the last name in the destination's path, `{expected}` ``; ``the exact phrase `{expected}` `` becomes ``the last name in the destination's path, `{expected}` ``. Both are true of the raw and of the cleaned form, and of a name with white space at an edge.
- Form: OLD `The refusal of a wrong name still shows a cleaned name and calls it exact.` NEW `The refusal of a wrong name shows a cleaned name and no longer calls it exact.`
- OLD `every refusal's words` NEW `every other refusal's words`

**F6. Documentation.**
- OLD `If it is on main by then, that sentence changes in the advisor's words.` NEW `If it, or the item ruled for this prompt, is on main by then, this piece changes it in the advisor's words.`
- OLD `**Ceiling:** 350 lines and 5 files` NEW `**Ceiling:** 350 lines and 6 files`
- OLD ``the exact name approved, typed and by `--approve` `` NEW ``the exact name approved, typed and by `--approve`, each in its own folder``

**F7. Documentation: section 8.**
- OLD ``A test that compares with the output of `shown_text` or `render`.`` NEW ``A test whose expected text is made by `shown_text` or `render`.``
- OLD `A new word on the prompt that the human has not approved.` NEW `A new word on the prompt that the human has not approved, or the mark [P6 placeholder] left in the build.`

Each OLD stands once in the form (checked by script), except F1's, which stands twice and changes in both.

## Not established
- The unpaired-surrogate case was not run: my driver could not follow that junction. By reading only.
- Any terminal: I drew none. macOS and Linux: nothing run.
- Whether F5's words have a human source outside the places I may read. To settle it I would need main's history of rulings of August 2026.
- The grant's words when the granted folder itself holds a mark.

## The runs
Two holds, not one: the first did every build and mutation, but my driver stopped before the changed program's cases; the second ran those cases with no build. The floor held at every reading. In the first hold one existing test, the boundary's refusal of a path in the data, was red only because I ran it under USERNAME=someone, a name its own data holds; under another name the whole file is green. Nothing of mine runs. The checkout is at f76b5aad with an empty status.

REPORT PATH: state/consults/gates/2027-01-01-the-prompt-of-an-approval-and-hidden-characters-form-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
