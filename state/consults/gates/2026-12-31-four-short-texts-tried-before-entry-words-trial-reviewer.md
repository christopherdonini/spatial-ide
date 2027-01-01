WORDS TRIAL: None of A, B, C and D holds word for word: A lacks one condition, B has one unclear reference, every clause of C is true but it leaves one thing out, and D's clause is untrue; replacement words are given for each.

REPORT PATH: state/consults/gates/2026-12-31-four-short-texts-tried-before-entry-words-trial-reviewer.md

Main was read at 4e7c3a5a3. The branches were read as laid: light9-1231 at 5a33cd33d, logwords-1231 at 5151567a2, mk-build-1231 at a183c431e.

## Text A: the note in section 33

**Clause by clause**
1. "from this date the step also belongs to the ledger's own round": true of the rule. It differs from the ruling by one word. ADV-2026-12-31-41 item 2 says the step belongs to the round and *not* to a session's start; the note says "also". Keep "also": the human's words copied above the bullet (AUTONOMY.md line 592) put the script at the start of a session, and a note cannot take that away. The ruling says itself that section 33 was not read for it, so the advisor should confirm this reading.
2. "Before the first records commit of each Monday": true of the ruling. **Gap:** in a week with no records commit on Monday, this clause brings no run. The script itself stays due all week until a rotation is made. "Before the first records commit of each week" would close the gap, but it goes beyond the ruling, so I leave it to the advisor.
3. "while the file is over 150 KB": true. To the script, 150 KB is 153,600 bytes, strictly over, measured on the ledger as committed at HEAD and not on the working copy.
4. "the script, which says itself whether a rotation is due": **false as it stands.** With filings already staged, the usual state just before a records commit, the script refuses with exit 2 and says nothing about being due. It refuses in the same way off main, or when HEAD differs from its upstream. It answers only on a clean tree. ADV-41 item 1 has that condition; item 2 and the note do not.
5. "The two conditions of the rule are unchanged": true. The script is due when the ledger is over the size, when no archive was ever added, or when the newest archive is older than this week's Monday, 00:00 UTC.
6. "no hook runs the script": true. `.claude/settings.json` does not name it, and a test (R9 in rotate-cut-state.test.mjs) holds that.

The note changes no quoted word. It stands in the part headed as the custodian's instantiation, outside the fenced copies.

**My words for line 598** (on the end of the line, one leading space):
```
 *(Note, 2026-12-31, ADV-2026-12-31-41 item 2: from this date the step also belongs to the ledger's own round. Before the first records commit of each Monday, and before any other records commit while the file is over 150 KB, the custodian runs the script while the tree is still clean; it then says itself whether a rotation is due. The two conditions of the rule are unchanged, and no hook runs the script.)*
```

**Sections 34 (iii) and 35 (iii): yes, both need a like note.** Both name the session's start, and ADV-2026-12-31-48 item 5 gives both steps to the ledger's round once the missed rotations are done. Both scripts also refuse on a tracked change, with `--dry-run` too. Each needs HEAD level with its upstream, so the first rotation must be committed and pushed before the second script runs.

Line 664:
```
 *(Note, 2026-12-31, ADV-2026-12-31-48 item 5: once the rotation missed until this date is done, the step also belongs to the ledger's own round. Before the first records commit of each month, while the tree is still clean, the custodian runs the script with `--dry-run`; it then says itself whether a rotation is due, and the rest of this step applies. The conditions of the rule are unchanged, the one on 150 KB included, and no hook runs the script.)*
```
Line 682:
```
 *(Note, 2026-12-31, ADV-2026-12-31-48 item 5: once the rotation missed until this date is done, the step also belongs to the ledger's own round. Before the first records commit of each month, after the two scripts named above and with their commits pushed, while the tree is still clean, the custodian runs the script with `--dry-run`; it then says itself whether a rotation is due, and (iv) applies. The condition is unchanged, and no hook runs the script.)*
```
**Open for the advisor:** section 34's rule also rotates sooner over 150 KB. ADV-48 names only the first of the month, so a file that passes the size mid-month is noticed only at a session's start. DECISIONS-PENDING.md is 117,942 bytes at this commit.

**What rests on the three lines**
- No line moves, so no line cite shifts.
- Pinned cites, all to older commits, so they still resolve there: `state/consults/2026-11-03-platform-e1-rule-records-draft.md` (all three lines) and `governance/forms/scripts/PLAN-SUMMARIES-ARCHIVE-PREREGISTRATION.md` (642-666), with its architect draft of 2026-10-20.
- Unpinned cites: that same draft of 2026-11-03, once, and four gate reports of 2026-10-17 and 2026-10-21. They name the right lines still.
- No test asserts the text of these lines, and no scripted copy of them was found.
- `scripts/plan/README.md` line 375 and the head comments of the three scripts say "at session start". With "also" they stay true but incomplete.

## Text B: the sentence for item 126

**Clause by clause**
1. "the filter panel can still name the earlier filter as applied while the map is empty": true. Code: a refused change never commits (`applyFilter`, App.tsx), so `FilterPanel` goes on showing its "Applied:" line. Pictures B1 to B5 all show an empty map, the field `id >= 1` and "Applied: id >= 0". B1, B2 and B3 are the same bytes. A0 and D0 are also one picture, with a drawn map, and say nothing about this sentence.
2. "the refusal's text stands below it": **unclear, and false on one reading.** If "it" is the panel, the refusal stands inside the panel (`.filter-refusal` is its last child). It is true only of the "Applied" line.
3. "where it can be out of sight until you scroll": true. All five B pictures end at the "Applied" line, and the Inspector's scroll bar shows more below. That the text is in the page comes from the tester's report; the pictures cannot show it.

**No filter before:** there is no "Applied" line. "Can" keeps clause 1 true, but clause 2 then points at nothing. The refusal stands under the buttons.

**"Such a refusal"** depends on the place, which ADV-63 does not name. At the item's end it would point at the two test runs, just after the sentence that says neither looked at the map. It belongs directly after `If it is refused too, the map stays empty.`, where it means the second refusal.

It fits the item: the filter before stays in force, the panel names it, and only the map does not follow. It also softens the item's earlier clause that the Filter section shows the code, which is true but may need a scroll.

**My words**, placed after that sentence, using the item's own name for the section:
```
The Filter section can then still name the earlier filter as applied, and the refusal stands below that line, where it can be out of sight until you scroll.
```
- Enter it after pull request 537, whose text of the item it was tried against.
- "Neither run looked at the map" stays true, since it speaks of the two runs named there. The source comment should say that a third run, with held connections, did look, and should name the tester's report.

## Text C: the bug-report form

**Clause by clause**
1. "This issue is public": true. CLAUDE.md records the repository as public since 2026-08-03.
2. A full path, with the account name in it: true. `engine/src/dataset.rs:391` puts the path in the message, and `AdmissionPanel.tsx` shows it through `RefusalBlock`. DuckDB's own text for a damaged file names it too (`engine/ADMISSION-RESULTS.md`, row M-2). The Layers row holds it as well.
3. Names of columns: true. `engine/src/error.rs:402`, the refusal of an identity column.
4. Text you typed: true. The unknown-column message in `engine/src/predicate.rs` repeats the typed name, and the panel's "Applied:" line repeats the filter.
5. "Replace anything you do not want to publish": sound advice.

**Missing: values from the file.** Three places reach the screen:
- the smallest negative id (`engine/src/dataset.rs:2449`);
- the four bounds of a file whose coordinates contradict the default CRS (`engine/src/dataset.rs:1476`);
- the id of a feature too large to load (`engine/src/error.rs:439`), shown in the attention strip and in Problems.

The log warning of pull request 539 and item 133 both name values. Without them, this field would promise less than the next one.

**YAML:** valid both ways. I parsed the file with the ruled text on the existing line, and with my text folded. Each time only this description changed. There is no colon followed by a space, and the apostrophe is harmless.

**The lines as they would stand** (they replace line 84, folded like the next field; the first sentence is unchanged):
```
      description: >
        Be as literal as you can about the app's own wording (error text, refusal message, status
        line). This issue is public. The app's wording can hold the full path of a file, with the
        name of your account in it, names of columns, values from your data, and text you typed.
        Replace anything you do not want to publish.
```

## Text D: "it holds no workspace state"

**Untrue.** After pull request 540 the session history holds:
- **On disk:** a header with the dataset reference, and one line for each step with its parameters (the filter's text or the style value), plus saved and restored marks.
- **In memory, for each record:** the last step's id, and `Reached`, the last value the steps set for the filter, fill colour, outline colour, fill opacity and outline width.
- **In memory, for each open:** its name, dataset identity and project, and `started_filter`, the filter the project file held at the reopen, which is new with 540.

`Reached` and `started_filter` are values of the workspace. `Reached` stood before 540, so the clause was already wrong on main.

**The neighbouring clauses**
- "applies nothing and replays nothing": true. A save only compares. A Recover hands back the last step for each key, and the client applies them.
- "a workspace mutation that this crate never applies": true. The client commits first, and a save writes the workspace it is given.

**Shortest correction, the same words in both places:** `it holds in memory what the steps last set and a reopen's saved filter`. They agree with the head comment ruled in ADV-62 item 5.

kernel/README.md line 287:
```
  client commits through `record_step`; it holds in memory what the steps last set and a reopen's saved filter, applies nothing and replays
```
kernel/src/lib.rs line 19:
```
//!   step a client commits through `record_step`; it holds in memory what the steps last set and a reopen's saved filter, applies nothing and replays
```
Each stays one long line, so no later line moves. Enter them only after pull request 540 is on main, because the part on a reopen's saved filter is untrue before it.

**Two more places, outside the order:**
- `protocol/skp/SKP-V0.md` line 1489 says the same of the kernel, and 540 leaves it. Words that would fit there: `It applies nothing; it holds in memory what the steps last set and a reopen's saved filter.`
- ADR-036 line 232 also says it. An accepted ADR changes only by an amendment, and that is not mine to word.

## Not established
- Whether the refusal in run B was really below the edge of the window: from the tester's report and the layout, not from a picture of it.
- Text B on a map that had drawn features before. Run B's had none; the code gives the same panel.
- The screen texts of C were read from the code and from one recorded result. I ran no app.
- Whether GitHub's own form parser accepts the file. I used a common YAML parser.
- The checks for cites and quotes were not run.

One command of mine failed because Python's isolated mode hid the YAML module. I ran the same script again without that mode, and it passed. That was not a refusal.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
