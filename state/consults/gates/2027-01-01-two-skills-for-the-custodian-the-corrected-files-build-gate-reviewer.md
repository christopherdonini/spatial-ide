VERDICT: PASS WITH NOTES — pull request 550 at 995b042ad, reviewer: files as approved yes (five as first approved, `records.mjs` with its one approved change); the emptying call refused yes; of the nine changes red 7 as first made, 8 with the eighth reversed; dependency added no; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

REPORT PATH: state/consults/gates/2027-01-01-two-skills-for-the-custodian-the-corrected-files-build-gate-reviewer.md

Correctness: no finding. Evidence: no finding. Documentation: four, D1 to D4. None asks for a change to an approved file, so none needs the human's word.

## The eleven answers

**1. The files.** Both pages, `light-batch.mjs`, `light-batch.test.mjs` and `records.test.mjs` are byte-equal to the approved copies. `records.mjs` differs only inside `checkTree`: 4 lines out, 8 in. It is 29,073 bytes, and its sha256 begins fa6bdb2e and ends b71f, as Amendment 1 names. The seventh file, `two-skills.test.mjs`, is the piece's own.

**2. The change.**
- With the earlier `records.mjs`, `check --rev --output=<my file>` still emptied my file and left a second, empty one beside it. With the file at this head it is refused.
- I tried 39 values against a folder with one file of mine. **No file was written or emptied by any of them.**
- Refused before git is called: every value that begins with a dash.
- Refused after git's one question: the empty value, a blank, a blank, tab or line break before `--output`, a commit followed by a blank and `--output`, a tree, a blob, ranges, a `HEAD:file` name, `^2` of a one-parent commit, an unknown name or id.
- Accepted, as they should be: a tag on a commit, a short id, `@`, `HEAD@{0}`, `<id>^`.
- **A caret in front (`^<id>`) is the one odd case.** git answers it with `^<id>`, so the later calls do not get a plain id. `git ls-tree` then fails, the exit code is 2 and nothing is written. It is harmless (D2).
- A first commit, with no parent, also ends in exit 2.
- **What git still gets unread:** in `records.mjs`, only that one question, behind the dash refusal and git's end-of-options mark. In `light-batch.mjs`, `--base`, `--head` and `--reviewed`. I made 76 calls there: every one-letter option for `--reviewed`, eight letters each for the other two, two-dash values, a blank before `--output`, and a caret. All ended in exit 2 and no file changed. That is a trial of these values, not a proof for every one.

**3. The changes, each alone, in my copy: 23, of which 13 are declared ones.**
- Red in `two-skills.test.mjs`, each in the test of its name: a new node as ready with an order; R5 never added; the tip not written; done as null; the gated head's line taken out.
- Red in "each breach of the form is named": the bound on lines; the bound on files.
- The eighth, counting only late reverts, is now the code. Its reverse is red in "taken_out counts the reverts after the review…". The ninth, the limit of 21 days, no longer exists.
- Five more declared ones are red: both dash refusals out (the file is emptied), the question to git out, a finding that does not stop the write, a leading star as a comment, a second parent off main.
- Ten of my own. Five are red: the empty value let through, no commit asked for, a made folder left behind, the site not tried first, a misread file taken as comment.
- Five on the new lines stay green: the dash refusal alone; the end-of-options mark alone; both of these together; one later call given the value; the diff given the value. In the first three git's question still refuses the value, and in the last two it has already passed. Amendment 1 tells the first. I ask for no test.

**4. The gaps.**
- **Gap 12 is real on product lines.** I changed `&&` to `||` in `TableGrid.tsx` (which row is drawn), `shownText.ts` (where a text is cut) and `bundle/redaction.rs` (**which bytes count as redacted**). Each was called a text of the app. So were two Rust lines that change places. A plain `if a && b` is rightly of no kind.
- By script I made 6,659 one-sign changes on lines of 227 source files: 50 were called a text, some of them in tests inside Rust files.
- The gap's text names the mechanism and these cases rightly. Its order to read each such diff whole is the right cure.
- **Gap 2:** a first line that names an earlier FAIL before its PASS is read as FAIL, and "PASS with notes" as PASS. As told.
- **Gap 15:** `kernel/README.md`, `engine/compat-corpus/LICENCES.md` and a filed message pass unbarred. As told.
- **One part is missing:** work for a release branch (D3).

**5. `check` and `apply`.**
- 18c3125f0 and 0fa28e09a give one LOOK each and no finding.
- The five records commits after my form gate (1231w, 1231y, 0101a, 0101b, 0101c) are clean. Of 40 older ones, 38 are clean and two give only a LOOK. No R finding appeared, so there was no untrue one.
- **A real `apply` in a full copy of mine:** the dry run changed nothing. The good run ended clean, wrote the document byte for byte, and `queue.mjs --check` and `site.mjs --check` both agreed. The same batch again was refused with nothing written.
- **The last step made to fail, twice** (a folder, then a read-only file, in the place of `site/data/plan.json`): exit 2. Every file was as before the call, and the copied document was gone. The script named `site/data/plan.json` under NOT PUT BACK, rightly for the folder and needlessly for the read-only file, which had never changed (D4).
- By reading: the block goes through `flush.mjs`'s own field writer, and the plan's rules are tried through the queue and the site before any write. A stopped process stays gap 1.

**6. `light-batch.mjs` against the standing form.** The bounds are equal: 8 items, 300 lines, 12 files; 150 lines and 8 files for one item. The ten exclusions:
1. Other product lines: a finding, except gap 12.
2. ADRs, docs/01, docs/08, standing rules, agents, forms, the skill pages: barred. A module's README is not (gap 15).
3. docs/09, SECURITY.md, `LICENSE`, the capability files: barred, except gap 15's spelling.
4. The wire: only the LOOK when it stands in quotes (gap 12).
5. Release text: barred. A filed message is not (gap 15).
6. Truth of words: not judged, and the page says so.
7. Manifests, lockfiles, settings, workflows, hooks, checking scripts, `fixtures`: barred. `tests/data` is not (gap 15).
8. Old tests: a finding, except gap 13.
9. The published page: barred. The map's code is of no kind. A `.css` file gets no LOOK (gap 16).
10. Merges are read. A release branch is not (D3).

Its bytes have not changed since my form gate, where nine merged batches gave no finding. I did not run those again.

**7. A dependency: no, none comes in.** No manifest, lockfile or setting is in the diff. The scripts import only Node's own modules and files of this repository.

**8. The permission lines.** With a page loaded, a session can run that one script with any arguments and no question.
- `file-records` can copy any readable file into a filing folder as `.md`, and change the plan, the gate log, the ledger, the queue and the site. **After the change it can no longer empty another file by any way I found.** Target paths with `..`, a drive letter, backslashes, another ending, or outside the filing folders are refused.
- `light-batch` only reads, apart from the loose objects that git leaves in its store.
- Neither script commits, publishes or fetches.
- The path is relative, so the script of the checkout in which the shell stands is the one that runs. Section 2.7 says that.
- On Windows the line names the Bash tool only. What a call through PowerShell asks was not observed.

**9. The tests.** At this head: records 13 of 13, light-batch 13 of 13, two-skills 6 of 6. No further test is owed. None passes for a wrong reason. The sixth cannot tell which of the two refusals spoke, and Amendment 1 says so.

**10. Section 8.**
1. Bytes: met, with Amendment 1 standing over section 2.1 for `records.mjs`.
2. Seven paths, all new, none beside them.
3. None.
4. None: both pages say that they replace no check.
5. None by reading and by the trials above.
6. None seen: the custodian's trial was a dry run. I know only what its log shows.
7. Kept: the approval of ADV-2026-12-31-64 was filed before the first commit. The change was committed after the approval of ADV-2026-12-31-85 had been received.

**The three posture sentences.**
- (a) docs/09: the pull request changes nothing in what the app exposes, grants or trusts.
- (b) ADR-019 and ADR-020: it changes nothing in how the data plane admits a consumer.
- (c) It changes nothing in what the page may call.

The permission lines of answer 8 concern the custodian's session and not the app.

**11. Sizes and messages.** 62 + 32 + 426 + 248 + 324 + 217 + 116 = 1,425 lines in seven files: exactly the stop. Three commits, each with one sign-off line and one model in its trailer. No address is typed in the text. In the pull request's text I found no untrue sentence. Its 34 changes and 660 tests agree with the custodian's logs, and CI showed eight checks passing.

## Findings

None blocks. The form is append-only, so the words go into the closing amendment and there is no OLD text to replace.

- **D1. Prediction 3 is missed by one.** It foretells 31 more tests, and the sixth test makes it 32. NEW: "Prediction 3 is missed by one: 32 tests more than at the base, 26 and 6, since Amendment 1 added the sixth."
- **D2. "Every later call gets the full id" has one exception.** It stands in Amendment 1, item 2, and in the comment in `checkTree`. NEW: "Item 2 of Amendment 1 has one exception: a name with a caret in front comes back from git with the caret. The next calls fail on it, the exit code is 2 and nothing is written." The comment in the approved file may stay as it is.
- **D3. A missing part of a gap.** Neither the script nor section 2.5 speaks of the standing form's bar on work for a release branch. NEW: "Gap 18 also: `light-batch.mjs` does not see that a batch is for a release branch. The custodian keeps that."
- **D4. NOT PUT BACK can name a file that never changed.** NEW: "Gap 1 also: a file named under NOT PUT BACK may be unchanged, for example when it is read-only. `git status` tells."

For the record only: the changed code stood on the branch before Amendment 1 stood on main. The amendment says so itself, and no words are owed.

## What I did not establish

- What a real session asks with a page loaded, in Bash or in PowerShell; what a joined or redirected command asks; what the Guardian does with a real `apply`.
- A process killed between two writes.
- 21 of the 34 declared changes: I read the custodian's log for them and did not run them.
- The whole set of script tests: read in the custodian's log, not run.

**State.** The checkout is clean at 995b042ad and nothing of mine runs. My scripts, logs and two copies of the repository (`clone`, incomplete, and `c2`) stay under D:/wt-data/skills2-build-1231/gate/r and can be removed. The first copy failed because its paths were too long for Windows, and a trial run on it wrote a log of 4.8 MB. My logs are therefore 5.5 MB in all, over the bound of 5 MB. One output was too long and a tool saved it; I did not open that copy.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
