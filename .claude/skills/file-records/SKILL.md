---
name: file-records
description: File one batch of records in this repository in one step - gate reports, rulings and drafts, their gate-log rows, plan summaries, the ledger line, the continuity block, the queue and the site. Use whenever a report, a ruling or a gate verdict has to be filed or a plan node closed.
allowed-tools: Bash(node scripts/plan/records.mjs *)
---

# File a batch of records

You write the sentences. The script does the rest: it copies, numbers, counts, appends, flushes and regenerates, and tries all of it, the queue and the site too, before it writes anything. If a later step fails, it puts every file back.

## Steps

1. **Read each document you file.** The verdict is the gate's own word. The script reads it where the report opens. A report that gives none gets none from you: ask the gate. Look for a person's name while you read. The script refuses a profile path and a mail address, and cannot know a name.
2. **Write the batch** as one JSON file outside the repository. Its format is below.
3. **Try it:** `node scripts/plan/records.mjs apply <batch.json> --dry-run`. It prints the paths it would write, each row with its attempt number, and the findings that the batch would end with. Read the attempt numbers: the script counts the rows with the same node and the same `gate`. Where the count for the stop rule is another, give `attempt`.
4. **Write it:** the same command without `--dry-run`. A batch that would end with a finding is not written: correct it and try again. A finding that you hold to be wrong is no reason to work around the script: file that batch by hand and say so. A `LOOK` line is for you to settle: a filed document that your text does not name, or a report whose verdict the script cannot read.
5. **Run the records gate as it stands.** This skill replaces none of its checks and none of its tests.
6. **Commit** with the subject the script printed, then **publish**, in separate calls. The script does neither.

Documents that arrive together are filed together (AUTONOMY section 39). Do not make one commit for each.

## The batch

```json
{
  "ledger": "1231l",
  "heading": "pull request 536, its build gate; ADV-2026-12-31-40",
  "entry": "What happened, in your words, on one line, with the path of each document.",
  "files": [
    { "from": "D:/scratch/report.md", "to": "state/consults/gates/2026-12-31-the-piece-build-gate-reviewer.md" }
  ],
  "gates": [
    { "node": "the-plan-node", "gate": "build-gate-reviewer",
      "report": "state/consults/gates/2026-12-31-the-piece-build-gate-reviewer.md",
      "note": "Pull request 536 at 0123abcde: what the gate found, in one line." }
  ],
  "nodes": [
    { "id": "the-plan-node", "prepend": "GATED, 2026-12-31, ledger 1231l (the report's path)." }
  ],
  "new_nodes": [
    { "id": "a-new-node", "after": "the-plan-node", "title": "T", "lane": "shell", "opened": "2026-12-31", "summary": "S" }
  ],
  "flush": { "intended sequencing (next session)": "the whole new text of this field" }
}
```

- `ledger`, `heading` and `entry` are always given. The rest only where there is something.
- A key that the script does not know is refused, at every level. Nothing is dropped in silence.
- **files**: copied byte for byte. A filed document is never written over.
- **gates**: the verdict comes from the report. Give `verdict` where a row has no report of its own, or where the script says that the report does not open with one. It then takes only a word that stands in the report's first twelve lines. `taken_out` is for a light batch, and `record` is `true` or left out. `date` is today in UTC unless given. The report's path is added to the note when the note lacks it.
- **nodes**: `prepend` goes before the summary. `status`, `evidence`, `done` (a date), `gate` and `depends_on` replace the value. `evidence` is one of the eight pointers of AUTONOMY section 1, such as `{"pr": 536}`, or `null`. Nothing else of a node can be changed here. A node with `felt_verdict: true` is closed by the human alone, and the human alone places a `proposed` one.
- **new_nodes**: always `proposed`, with `order: null`. `budget_minutes`, `felt_verdict`, `kind`, `phase`, `gate` and `depends_on` may be given.
- **flush**: whole new texts of the block's fields. The block may hold 6,144 bytes. When the script refuses a batch for that, shorten a field here and try again. The time, the tip, the ledger id and the gate-log count are kept by the script.
- The end of the ledger line, "Gate log N. ledger ID.", is added by the script. Do not write it. An id that stands in the ledger or in an archive of it is refused.

## Reading a past batch

`node scripts/plan/records.mjs check` reads the working tree against HEAD. With `--rev <commit>` it reads a past commit. The names R1 to R7 are explained at the top of the script.

## What it cannot say

Whether a sentence is true, whether a note reports its gate well, whether a count suits the stop rule, whether a text names a person. Those stay yours.
