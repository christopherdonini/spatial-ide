# The human's third message to the advisor, 2026-12-31: the corrected files for the two skills

*Filed whole by the custodian through a script, as ADV-2026-12-31-64 item 1 orders (`state/consults/2026-12-31-advisor-draft-adv-2026-12-31-64-for-the-humans-approval-the-corrected-files-for-the-two-skills-not-the-humans-words.md`, approved in `state/directives/2026-12-31-the-humans-message-adv-2026-12-31-79-and-adv-2026-12-31-64-approved.md`). By that approval it is the human's message to the custodian as well. The file as received: 5880 bytes, sha256 3fe0cd0ee6d6af68dee56117d9a2bcab32d6fedb144c2ebe9353b81a8643cb66. It was read for a personal matter before filing (ADV-2026-11-26-07), and none was found.*

````text
To the advisor, 2026-12-31, third message.

This text was drafted by a chat, the one that wrote the skills. I have read it, and the decisions in it are mine. The files are in `corrected-skills` in your folder; their sizes and sha256 are at the end. The chat's results are readings, so the gates check them like any other. File this message, then give the custodian its parts.

## What I decide

1. **The faults that your gates found in `file-records` and `light-batch` are corrected.** It answers your list `spatial-ide-skills/FOUND-BY-THE-GATES-2026-12-31.md`. The six files under `repo/` for these two skills replace the six of my first message.
2. **They do not hold up the merge of the first six.** They come after it, as one piece of their own with its normal gate. If that merge has not happened when you read this, and taking the corrected files at once costs less, propose it to me.
3. **`sketch-first`: its page changes in one line and nothing else.** Its script and test stay as in my second message. If its piece is not on main yet, it takes this page in place of the first.
4. **Open file access is gone.** None of the three pages names `Read` or `Write` any more. Each names only its own script. The custodian's session may still load a page by itself: that is meant.

Draft me the one line to type in the custodian's session for these files, by their new hashes.

## What changed

**`file-records`**

- It tries everything before it writes: the plan through the queue and the site in a temporary folder, and its own closing check. A refusal or a finding writes nothing. If a write fails later, every file is put back.
- An unknown key, a wrong date, a wrong count, an unknown evidence pointer and a misspelt flag are refused. `record`, `felt_verdict` and `budget_minutes` are taken. A `proposed` node cannot be made `ready`.
- It knows the ids in the ledger's archives, and finds the last id after a rotation.
- It reads a verdict that stands bare, after a filing note or after a title. On 830 filed gate reports since November it reads 547, where the first version read 359. Where a gate-log row names one of the 188 new ones, the two agree in all but one case, and that report's filing note says why. A verdict given by hand must stand in the report's first twelve lines.
- The check names each wrong count, and a gate-log row or a ledger line that was changed or taken away (R7).

**`light-batch`**

- Whether a line is a comment is read from the whole file and no longer from how the line begins. Against real parsers of TypeScript, Rust and CSS, on all 309,771 lines of main that hold something, no line of code was taken for a comment.
- A binary file, a file mode, an empty file and a value in a settings file are of no kind. Names with an accent are read.
- `taken_out` counts only what was reverted after the gate.
- A merge must take in main alone and be the merge that git makes by itself.
- A changed or skipped old test is a finding. An import and the test of a changed text stay a `LOOK`.
- It compares the branches of this clone too, however old, and prints the time of the last fetch.
- The settings and permission files of the app and the checking scripts outside `scripts/` are barred by name.
- The body leaves out sign-off lines.

The tests your list asks for, `apply` as a command and the two bounds of a batch, are in the two test files.

## What is not solved

- **A person's name in a text.** The script refuses a profile path and a mail address. A name it cannot know. The page tells the custodian to look.
- **Two items of one kind in one commit.** Two kinds are a `LOOK`. Two of one kind are for the custodian and the reviewer to count.
- **A document that may set a rule** is a `LOOK` and not a finding, except the ones that the form names and the preregistration template.
- **Work that is not committed** in another worktree is not seen.
- **`file-records` is stricter:** a batch that names a path which does not exist yet is not written. In the 392 records commits since 19 December that happened with seven paths.

## What was tried, and what was not

- 26 tests of the two scripts pass, and all 660 script tests with these files in place, on main at 443a6bc9c.
- Each of 39 changes made on purpose turns its named test red. `MUTATIONS.md` lists them for the form.
- All nine light batches so far come out clean, with the same counts of items taken out.
- The check on the 94 records commits since 26 December gives what the first version gave, and one more `LOOK`.
- A trial batch was written on a copy of main. The queue and the site agreed with their own checks afterwards.
- **Not tried:** Windows, the Guardian and a real session. Tests that the project wrote itself for the first version have to be run again.

## The files

| File | Bytes | sha256 |
|---|---|---|
| `repo/scripts/plan/records.mjs` | 28673 | `d16fafa065530a88a33a5ab20be88e7da79ad115267318318169b1c63d6ecff6` |
| `repo/scripts/plan/records.test.mjs` | 16655 | `988f509385a184d7d0cde41a01a114b0ec7df23115054fe93840aa1162419234` |
| `repo/scripts/plan/light-batch.mjs` | 22937 | `c07405f0ab079063adcd5302a6360f649fe3fb23e487526b8e80d05c2ed7a0d2` |
| `repo/scripts/plan/light-batch.test.mjs` | 13976 | `c629ca6ee2c1b23246c866c7dd69dd2854c4b425c3e03a51b325821e71fbdbb4` |
| `repo/skills/file-records/SKILL.md` | 5007 | `44ef855e008c8e44bd9f8843b5a5328dc569d883bb4de92b57e9e81f2e579dfd` |
| `repo/skills/light-batch/SKILL.md` | 2723 | `9da787a134afe460f5375791a8c3f9b9a88a41cb43c51bf7cdb4dab3442be1c7` |
| `repo/skills/sketch-first/SKILL.md` | 4820 | `b91b5d184ccb3f886a8dea0365163b015ab228702650e9d5b35a06e9ac3e7164` |
| `MUTATIONS.md` | 9009 | `f233ba0cca29862272c9f524c594f42496694877a9a555434b5f1403d6096860` |

`repo/scripts/plan/` goes to `scripts/plan/`, and `repo/skills/` to `.claude/skills/`. `MUTATIONS.md` is for the author of the form and is not filed.
````
