VERDICT: PASS WITH NOTES — the approval prompt names the columns at e8ce69bc7, reviewer: lines 337 of 452, files 10 of 10; built as ordered yes; characters replaced 79 of 79, others changed 0; the human's two sentences equal by bytes yes; tests hold their claims 8 of 8; mutations red as named 8 of 8, by my own run 2 of 2; clauses of items 66 and 109 true yes (one of them only as the tool reads its list, note N2); sights clear; blocking findings 0; more than the approved posture no; posture (a) changes (b) changes nothing (c) changes nothing

Reviewed: cut/publish-approval-names-the-columns @ e8ce69bc7dd019e1fe0aaa14cada72e767ec7df0, base 8546cd5ddd75f97d1bc5ac24ca650dc5490243af.

**Two notes need the advisor's eye:**
- **N1:** a third mutation of mine stayed green. No test holds the replacement for a second or later name. The code itself is right.
- **N2:** the last clause of item 66 rests on what "asked for" means.

**CI at this head was not laid at 13:01Z**, so I rest on none of it.

## 1. Bounds
By my own script over BASE...HEAD, added plus removed:

| file | lines | ceiling |
|---|---|---|
| approval.rs | 128 | 175 |
| boundary.rs | 1 | 6 |
| mod.rs | 5 | 6 |
| permission_boundary.rs | 111 | 135 |
| publish_cli.rs | 13 | 18 |
| the shell's publish.rs | 61 | 90 |
| the two e2e files together | 4 | 6 |
| KNOWN-LIMITATIONS.md | 8 | 8 |
| kernel/README.md | 6 | 8 |

No file under `engine/` or `protocol/`, no capability file, no lock file, no manifest.

## 2. Product lines against 2.1 to 2.3
- **Ordered and there:** all of it. The composer is `pub` in approval.rs and re-exported. The shell's copy is gone. The field is an owned `String`, filled in `boundary::execute`, and `render` prints it where 2.3 puts it.
- **Ordered and missing:** nothing.
- **There and not ordered:** the private helper `is_hidden` and doc comments only.
- **Product callers:** two, `boundary::execute` and `compose_summary`.
- **The sentences:** both literals stand in line 20 of the human's directive by bytes, the names' place apart. The shell had the same literals at BASE. The hash in the composer's comment recomputes at the commit it names.

## 3. The 79 characters
I took one set from `is_hidden` (Unicode Cc plus its listed ranges) and one from `REPLACED` in `shownText.ts`. Each has 79 and they are equal, with no difference to name. All 12 Bidi_Control characters are in; the other two past U+009F are U+2028 and U+2029. A comma, U+200B and U+FFFD are not changed. K2 shows the same through the compiled code, over every character.

## 4. The prompt as a person sees it
I ran the built `publish-bundle` at this head on the tests' files, with a wrong answer typed. The account name is masked.

No column:
```
── approval required ──────────────────────────────────────────────
operation      publish-static-bundle
class          3 (external side effect, ADR-006)
reversibility  irreversible
source         parcels  sha256:8f679d134fd7255072dd73c2ef97731bce0deea6216f27480ade1e361c1538a6
style          sha256:89b9da6732b473fd4dea823c5601bb5c9ee70f6ab003f237e3ad92dbb6b021d4
destination    \\?\D:\wt-data\pk-build-1227\gate\r\tmp\out-none
grantor        os-user <name>   grant expires in 299s

Columns published: id and the geometry only.

This cannot be undone. Nothing here can remove a published bundle.
Type the destination's name to approve, or anything else to refuse: out-none
> 
```
`zone`: the same, but for these rows:
```
destination    \\?\D:\wt-data\pk-build-1227\gate\r\tmp\out-zone
Columns published: id, the geometry, and zone.
Type the destination's name to approve, or anything else to refuse: out-zone
```
The hostile name (carriage return, line feed, ESC, `[2J`, an imitated `destination` row):
```
── approval required ──────────────────────────────────────────────
operation      publish-static-bundle
class          3 (external side effect, ADR-006)
reversibility  irreversible
source         parcels  sha256:214cd2b4ff5b4789ae6bb0d3bfd415a25b20e75e743861901185f7027b2d7eca
style          sha256:89b9da6732b473fd4dea823c5601bb5c9ee70f6ab003f237e3ad92dbb6b021d4
destination    \\?\D:\wt-data\pk-build-1227\gate\r\tmp\out-hostile
grantor        os-user <name>   grant expires in 299s

Columns published: id, the geometry, and zone���[2J  destination    D:/elsewhere.

This cannot be undone. Nothing here can remove a published bundle.
Type the destination's name to approve, or anything else to refuse: out-hostile
> 
```
Each prompt has the same number of lines and one columns line, on a line of its own above the warning. None holds a control character but the line feed. The last three lines are unchanged. For `b,zone` the line ends `and b, zone.`

This run goes past the form: the hostile name reached the prompt through the real binary's own arguments, not only through B2's library call. Output was captured through a pipe; no terminal window was looked at.

## 5. Where the list comes from
I found no path on which the prompt and the bundle differ.
- `preflight` admits every name exactly, in the declared order, before the prompt exists. It refuses `id`, the geometry, the identity's own column, a duplicate, an unknown name and more than 32.
- `publish_prepared` then runs on the same borrowed request with the admitted projection.
- B1 compares the line with the written manifest. My approved run with `zone` wrote the schema `id`, `geometry`, `zone`.
- Approving the hostile name ended in a refusal by the redaction scan, because the name holds a path. No bundle was made. That is the gate as it was.

## 6. Section 2.4, row by row
**All 14 rows are true of the code**, and K2 holds the replaced and the unchanged ones alike. For the rows on commas and on signs like a comma I read the `--attributes` arm: it splits only at U+002C, trims, and drops empty parts.

**The two missing rows** (a name that is a web address; a terminal that does not read UTF-8) are real. **They are not strictly the only ones.** One more, small, from general knowledge and not run: a letter drawn wider or taller than its place, such as U+FDFD, can cover what stands beside it with no combining mark. It is close to the row on combining marks and changes neither the phrase, the grant nor the columns. I looked for others and found none:
- log commands need the start of a line, which this line never gives;
- the deprecated format characters U+206A to U+206F fall under the row on characters that draw nothing.

## 7. The tests
At this head I ran the kernel's lib, `permission_boundary` and `publish_cli`: 218, 18 and 9 passed, 0 failed.

- **K1:** holds. The whole line, three cases, through the composer.
- **K2:** holds for one name. Every character, exactly the 79.
- **K3:** holds. The name is set by hand, as the form allows.
- **B1:** holds. A real file, through `boundary::execute`, against the literal and the manifest.
- **B2:** holds. A real file, no bundle and no staging folder.
- **C1:** holds. The real binary. Red before the change at its new assertion, case `bare-yes` (red.log).
- **C2:** holds. The real binary. Green before, as the form says, so MC2 is its proof.
- **S1:** holds. A real file. Red before the change, its left side holding the raw ESC. I did not run it at this head. The worker's green run was at e05a38c66, and since then the shell crate's own sources have not changed.

No existing test is changed beyond section 4: the helper `prompt` gains the field, and C1's and C2's tests gain one assertion each. The rest are imports and additions.

## 8. The mutations
**The worker's eight:** I read each diff and each log. Each was applied alone on 69bf58379, was red by its own name at the assertion its record tells, and left an empty diff after it. The eight records in the code match the logs.

**Mine, each alone at this head:**
- **MB1:** `approval::compose_published_columns(&req.attributes),` to `approval::compose_published_columns(&[]),`. Red: B1 at its first equality, B2, C1.
- **MC1:** the line `{}\n\`, its blank line and `self.published_columns,` removed. Red: C1 at its columns assertion, K3, B2.
- **MR1, my own choice:** `.map(|name| name.replace(is_hidden, "\u{fffd}"))` to `.enumerate().map(|(i, name)| if i == 0 { name.replace(is_hidden, "\u{fffd}") } else { name.clone() })`. **It stayed green: 245 passed, 0 failed.** See N1.

## 9. The words
**By bytes:** BASE plus ADV-2026-12-27-40 items 1, 2, 3 and 5, with the words of ADV-2026-12-31-05 item 2 and ADV-2026-12-31-28, gives HEAD exactly in every line but the comment's. The comment keeps its old text whole and adds the dated sentences, words 3 and 4 of -28 among them by bytes.

**Item 66, clause by clause, on the seventeen names and three of my own** (U+200B between letters; a web address; `zone. This cannot be undone`). These lines were computed from the set in the code, and the app's column from its style rule:
- **Title, "writes … as it is, except for 79 characters that it replaces":** true for all.
- **"writes each name with no quotes":** true.
- **"each written as the replacement character U+FFFD", with its three groups:** true, one for one. The groups are 65, 12 and 2 characters.
- **"does not tell which of those 79 characters it replaced":** true. The two U+0001 and U+0002 names, the tab and the line feed all give `a`, U+FFFD, `b`; so does the name with U+FFFD itself, where nothing was replaced.
- **"the app shows a run of plain spaces in the line as one space":** true. Two spaces inside equal one; a space at the start joins the line's own; the names of one and of two spaces look the same. U+00A0 is not collapsed and is not a plain space. I confirmed it from the CSS: no `white-space` rule is on the paragraph or on an element around it.
- **"so two different names can look the same in it":** true. It says "can", so `ab` beside `a`, U+0001, `b` does not break it.
- **"shows the same line … up to 32 columns":** true.
- **"can still mislead in other ways", with its list:** each way is true, and it does not claim to be the whole list.
- **"The tool's bundle carries the columns that were asked for, however the line reads.":** true of the list as the tool reads it. See N2.
- **The kept clauses, on a comma and a space and on the app's one column:** true. `a, b` as one name gives the same line as `a` and `b`.

**Two names in one line:** `a`, U+0001, `b` and `a`, U+0002, `b` give the same text twice. No clause says otherwise.

**Item 66's comment:** the dated sentences are true. **Item 109's sentence:** true.

**Other places that quote the title or a changed sentence of item 66:**
- None outside records.
- **The old words** stand in the form, in the rulings of 2026-12-23, -24 and -27, and in consults, gate reports and drafts under `state/`.
- **The replaced sentence on 79 characters** stands in ADV-2026-12-27-40, ADV-2026-12-31-05, the architect's page and gate report, and the worker's report.
- The walkthrough's row AC5 paraphrases the item and stays true.

**Cites by number:** the changes are three lines for three and one for one, so none moved.

## 10. README and the two comments
- **The pin** names a test that exists and holds that claim. Its "Last verified at" commit, 69bf58379, holds both the test and the form. It is a commit of the branch, so it needs a merge that keeps the branch's commits.
- **`publish.mjs` and `colour.mjs`:** both comments place the composer truly. No compared value changed.

## 11. `--approve`
No prompt. My runs with a wrong and with a right value printed neither the heading nor the line. `PreNamedApproval` is unchanged from BASE, so it was the same before. No text of the piece says or suggests otherwise. I did not read the pull request's own description.

## 12. Section 8's sights
1 to 12: clear. For 12, I opened the logs, and there is no overrun.

**What else became untrue:** nothing found. I searched the tracked tree at HEAD, outside `state/` and the forms, for:
- `ApprovalPrompt`, the composer's name, `published_columns`, "approval prompt", "approval required", "Columns published", "item 66";
- the old sentences;
- line cites, without a commit, of the changed Rust files.

I read ADR-024's notes, PERMISSION-BOUNDARY.md, the e2e README and the walkthrough at the places found. All stay true.

## 13. The merge, and what is owed
- **The merge:** its tree equals the one git makes by itself from the two parents, so nothing was edited by hand. In KNOWN-LIMITATIONS.md and kernel/README.md each side's added and removed lines are whole, compared by hash.
- **Owed before the merge:** `publish.mjs` and `colour.mjs`, once each at this head, by the tester; CI at this head, macOS among it, which also gives S1 here; the closing amendment, with the missing rows.

## 14. The human's three rules
- **An operation says which records it will use:** untouched. The piece adds no operation and no button. The line is about columns, and the sentence on rows stays beside it.
- **Scrolling never changes a control that is not open:** untouched. No page code changes.
- **Opening a tool never moves the map:** untouched. Nothing here opens a tool or knows of the map.

## 15. Posture
Posture (a): changes. A person who approves at the command line now reads text that comes from inside the file, its column names, with 79 characters made harmless first; what docs/09 requires, who may publish, what must be typed and what is logged stay as they were.

Posture (b): changes nothing. No line of the piece touches tickets, tokens, origins or the port.

Posture (c): changes nothing. No command and no capability is added; the page gets the same field as before.

**I do not find more than ADV-2026-12-27-35 item 4 says.** By my finding the piece does not go back to the human.

## Findings
None blocks.

**N1. Evidence. The replacement is not held by a test for a second or later name.**
- MR1 stayed green over the three kernel targets. By reading, the shell's tests would stay green too, since S1 has one name.
- The terminal is the one place with more than one name.
- The code is right (`map` over every name), and the form ordered single names, so no ordered test fails its claim.
- Described change, in K2 after its last loop, about 4 lines, inside the ceiling; it should be shown red by MR1:
```
        assert_eq!(
            compose_published_columns(&["a\u{1b}b".to_string(), "c\u{2028}d".to_string()]),
            "Columns published: id, the geometry, and a\u{fffd}b, c\u{fffd}d."
        );
```

**N2. Documentation. Item 66's last clause depends on "asked for".**
- The tool splits its list at commas, trims, and drops empty parts. So `--attributes " "` asks for nothing, and `"a, b"` asks for `a` and `b`, also where the file has a column of exactly that name. Read from the code, not run.
- A strict reader could call the clause untrue for the names `a, b`, one space and two spaces, and for a space at an edge.
- I call it true: the tool documents a comma-separated list, the bundle carries what that list says, and the prompt's line tells the same columns.
- The tool is not in the shipped app (ADR-017), so AUTONOMY section 31 would not block on it either.

OLD
```
The tool's bundle carries the columns that were asked for, however the line reads.
```
NEW
```
The tool's bundle carries the columns that the tool read from its `--attributes` list, however the line reads.
```
NEW against the code: the parsed list is `request.attributes`; every name of it is admitted or the publish is refused; the bundle is written from that projection. True for all the names. These are the advisor's words, not the human's.

**N3. Documentation.** Beside the two missing rows, the closing amendment could name the third of check 6, by a reference to this report.

**Correctness and Architecture:** no finding.

## For the advisor, in one place
1. **N1:** the added assertion now, with a narrow read of it, or in the next piece that touches the composer. I would not hold the merge for it.
2. **N2:** keep the clause, or take the NEW.
3. **N3:** name the third row, or not.

## Files read
- **Whole:** the form; ADV-2026-12-27-35 with its approval, -36, -37 and -40; ADV-2026-12-31-05, -06 (its draft text) and -28; the architect's gate report and page; the trial; the worker's report; the diff; docs/09; `shownText.ts`.
- **In part:** `approval.rs`, `boundary.rs`, `publish-bundle.rs`, `kernel/src/publish/mod.rs`, `engine/src/attributes.rs`, the shell's `publish.rs`, `PublishPanel.tsx`, `styles.css`, `publish_cli.rs`, `permission_boundary.rs`, PERMISSION-BOUNDARY.md, ADR-024, the walkthrough's rows G2 and AC5.
- **By search only:** ADR-006, ADR-017, `look.css`, the worker's logs.

My scripts and logs are in D:/wt-data/pk-build-1227/gate/r: `static.mjs`, `prompts.mjs`, `run.sh`, `hold.sh`, `logs`. One hold, taken by `hold.sh`, which ended 0. The machine's status no longer lists it.

**The checkout at the end:** D:/wt/twin3-1224 at e8ce69bc7dd019e1fe0aaa14cada72e767ec7df0, status empty.

REPORT PATH: state/consults/gates/2026-12-30-publish-approval-kernel-parity-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
