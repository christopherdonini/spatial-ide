VERDICT: PASS WITH NOTES — v0.2 twin 3, the words at 3d84a1731, narrow read; texts equal the fences 5 of 5; other bytes unchanged yes; comment lines as ruled 4 of 4, code lines changed 0; the comment's clauses true 7 of 10, untrue 3, cannot be said 0; the heading true yes; item 3 and QUICKSTART true in place yes; stops met by R5 and R6 0; verify-mutation exit 0; size within every row yes; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 4, blocking 0
Reviewed: cut/v0-2-a-files-own-row-number-column-is-refused @ 3d84a1731d81c88f4a7cabd3f2a0f8be8f73eb17

**Before the merge request:** three clauses of the source comment under item 106 are untrue as worded (check 3, W-1 to W-3). They say where the words come from. No reader of the app or of the rendered page sees them. Item 7 of the ruling sends them to the advisor, and exact pairs are below.

## Check 1. The texts and the bytes: holds
My script `check.mjs` ended `ALL PASS`, exit 0. It builds each expected file from the parent's bytes and the ruling's fences, then compares whole files.
- **First commit:** exactly the six files named. Its parent is 79730ba29.
- **Item 106:** 1824 bytes, sha256 as ruled; the paragraph is 962 bytes without its four spaces. It stands before the column-0 line of item 107.
- **Item 3:** the sentence is at the end of its line, which is 817 bytes, sha256 as ruled.
- **QUICKSTART:** the old text stood once; the new one is 187 bytes, sha256 as ruled.
- **SKP-V0:** 698 bytes, its text 568 bytes, both sha256 as ruled, placed before section 9.
- KNOWN-LIMITATIONS, QUICKSTART and SKP-V0 each equal the parent plus the ruled text. No other byte differs.
- **Second commit:** the ADR's file alone. It equals the file before, one empty line, the fence of 1021 bytes (sha256 51a1e7cfebbfebd59eda7d344807d9ddee5db21780bfad2c1703fc821a867666) and a line end: 1023 bytes added, none changed before them.

## Check 2. The four comment lines: as ruled
All 10 changed lines (5 removed, 5 added) of the three code files are comments. With comment lines taken out, each file equals its parent.
- The engine's error file: "ADR-016's causes." and "They are".
- The engine test: "Mutation N2: fails at the", with the line rewrapped and no other word changed.
- The shell test: "Mutation N1: fails at".

**The two paragraphs still read right.**
- `IdentityUnusable`: "They" takes up the five causes listed just before it. "the fifth" is the fifth of that list.
- `LodRefused`: "ADR-016's causes" now holds whatever their number. See N-1 for an older word there.

## Check 3. The comment under item 106

| # | Clause (paraphrase) | Result | Shown by |
|---|---|---|---|
| 1 | the advisor's wording under the delegation, not the human's | true | both rulings |
| 2 | the bold line is item 106's of main | true | equal bytes at main 4d671585 |
| 3 | the paragraph came with the third twin on this branch | true | the parent has no item 106 |
| 4 | ruled in ADV-2026-12-24-44, item 3 | true | that item rules on item 106 |
| 5 | and in ADV-2026-12-25-08, item 1 | true | that item fences it |
| 6 | both "from both of its build gates" | **untrue for the first** | -44 is by its title the ruling "after both form gates"; its item 3 says "I fence the item after the build gates." |
| 7 | the two gate files, by those names, both on main | true | both exist at 4d671585, which is on origin/main |
| 8 | its sentence on a saved project "is the gates' own" | **untrue** | without " and no `id` column" the same sentence stands, byte for byte, in -44 item 3, there called "one sentence of mine". Both gates added only that condition |
| 9 | main's sentences on opening by choice and on unsaved changes of an earlier version are left out | true | main's item 106 has them; the branch's has not |
| 10 | "because this branch has neither" | **untrue as worded** | see below |

On clause 10:
- **Opening by choice:** the branch has none. A search for it in the engine's dataset file, the kernel, the protocol crate and the shell found nothing.
- **Unsaved changes:** the branch does have them. Item 43 of the same file says that a crash leaves the filter and style changes on the machine and that "this version neither offers to recover it nor removes it". The kernel names such records `unsaved-`.
- **What is missing** is a way in the app to recover them. The kernel's `recover` is called by tests only.

**Exact pairs, for the advisor.** Each old text occurs once in the file (`pairs.mjs`, exit 0). No line is added, so the size does not change. By the wording rule they need no re-gate.

W-1, clause 6. Checked: -44 followed the form gates, -08 the build gates.
```
OLD: ruled in ADV-2026-12-24-44 (item 3) and ADV-2026-12-25-08 (item 1) from both of its build gates (
NEW: ruled in ADV-2026-12-24-44 (item 3) after both of its form gates and in ADV-2026-12-25-08 (item 1) from both of its build gates (
```
W-2, clause 8. Checked by the byte comparison above, and by both gates' texts.
```
OLD: its sentence on a saved project is the gates' own.
NEW: its sentence on a saved project is the advisor's in the first of these rulings, with the condition that the file has no `id` column, which both build gates added.
```
W-3, clause 10. Checked by the searches above and item 43.
```
OLD: are left out, because this branch has neither. -->
NEW: are left out, because this branch has neither that choice nor a way in the app to recover such changes. -->
```

## Check 4. The heading of the note in SKP-V0: true

| Clause | Result |
|---|---|
| `engine.identity_unusable` has one more cause | true; the new check in `admit_identity` returns that variant |
| a file's own `file_row_number` column | true; the text under it adds the conditions: no `id`, no declared column, any A-to-Z case |
| 2026-12-25 | true; the date ruled |
| no literal change | true; no product file of protocol, kernel or shell is in the range |

**It cannot be read as a part of the entry on `skp/0.14`.** It has its own heading at the same level as that entry's, in the form of the section's other notes. It is the last thing before section 9, so the append-only rule holds.

## Check 5. In place: both read true
- **Item 3's sentence.** Refused with no `id`, in capitals or not: `own_row_number_column` and the no-field arm. "until you declare a column that can serve": a declared column never reaches the check.
- **No old sentence of item 3 contradicts it.** "A single file that has no `id` column ... opens" is the general rule, and the new sentence closes the paragraph as its exception. The sentence that the declaration form appears only at a refusal agrees with it. "This is the one case in which a row position stands in for identity" still holds.
- **QUICKSTART.** The exception stands inside the sentence it limits. What follows ("the app offers no way to declare an identity column for it") speaks of a file that opened, so it stays true. "item 106" is clear, since the bullet before it names `KNOWN-LIMITATIONS.md`.
- **Item 106's list starts as 106.** A comment at column 0 stands directly above "106.", after an empty line. This is the form of the branch's items 42, 44, 85, 104 and 107. I read this and did not render it.

## Check 6. R5 and R6: no stop met

| Stop of section 5 | What the tester's report shows |
|---|---|
| 6, first half: all squares of A2 drawn on the ground | not met: 537 of 3008 drawn |
| 6, second half: A2 opens on the head | not met: refused with `engine.identity_unusable` and the form's message. `file_row_number` alone is listed. Declared, it is refused again: 4096 rows, 1 distinct value. A1 drew 3008 of 3008 |
| 7: a suite of R6 fails at the head | not met: admission, regression and selection each exit 0, each run once |

The runs were at 79730ba29. Only words and comments have changed since, so they stand for this head.

## Check 7. `verify-mutation`
The branch has the file. Exit 0. Last line:
`verify:mutation PASS — all 12 new test(s) have a recorded mutation naming them.`
This is a check of records, not an observation of a mutation.

## Check 8. The size: every file within its row

| File | Lines / at most |
|---|---|
| engine/src/dataset.rs | 99 / 125 |
| engine/src/error.rs | 16 / 24 |
| engine/src/identity.rs | 9 / 22 |
| **Product** | **124 / 171** |
| engine/tests/own_row_number_column.rs | 449 / 460 |
| kernel/tests/own_row_number_column_skp.rs | 108 / 120 |
| the fixture | 9 / 10 |
| protocol/skp/tests/fixtures.rs | 34 / 34 |
| the shell's fixtures.test.ts | 16 / 24 |
| **Tests** | **616 / 648** |
| ADR-016 | 8 / 10 |
| KNOWN-LIMITATIONS.md | 7 / 12 |
| engine/README.md | 8 / 12 |
| QUICKSTART.md | 3 / 4 |
| SKP-V0.md | 4 / 4 |
| **Words** | **30 / 42** |
| **All, 13 files** | **770 / 861** |

No class 8.

## Check 9. Posture
- **(a) docs/09.** The two commits: changes nothing. The whole range: changes nothing; names already in memory are compared, and no statement, setting or extension is added.
- **(b) How the data plane admits a consumer.** The two commits: changes nothing. The whole range: changes nothing; no file under `protocol/data-plane/` or `kernel/src` is in it.
- **(c) What the page may call, capabilities/.** The two commits: changes nothing. The whole range: changes nothing; no file under the shell's `src-tauri` is in it.

## Findings
**Correctness:** none. **Evidence:** none.

**Documentation, fixed before the merge (none blocks):**
- **W-1, W-2, W-3:** the three pairs of check 3. The words are the advisor's, not the human's.

**Note only:**
- **N-1.** The `LodRefused` comment says "`IdentityUnusable` above", but that variant stands below it. It was so at the base, and this twin did not bring it. Nothing is owed here.

## My scripts
In D:/wt-data/twin3-words-1225/r:
- `check.mjs`, 9242 bytes, sha256 ec05888b63f6d8cca602b600770e5c189b51f8c1e82839f64deaf00d102499c5. It covers checks 1, 2 and 8, and clauses 2, 7 and 8 of check 3. It was run once and not changed.
- `pairs.mjs`, 960 bytes, sha256 31ab0f90a48082633c902412b8be96dcb6f6919dca8d5b12142f59d4d1700a8d. It holds the three pairs and counts each old text.

## Files read
- **Whole:** the ruling; ADV-2026-12-24-44; both build gates; the tester's report; the diff of the two commits; the engine's product diff from the base; the worker's `apply.mjs`.
- **In part:** the form (2.1, 2.3 to 2.5, 5 to 10); main's item 106; on the branch, items 3, 43, 106 and 107 with their neighbours, QUICKSTART section 2, SKP-V0 section 8 and section 4 item 13, ADR-016 from its Open section on, the engine's error file.
- **By search:** the kernel, the shell and the protocol crate, for recovery and for opening by choice.

## Departures
- **`check.mjs` is not printed whole.** Its 9242 bytes do not fit under the 12,000 characters with this report. It is given by path, size and sha256.
- **Three checks beyond the brief,** read only, at the head: `verify-cites` ended PASS with exit 0; `verify-quotes` and `verify-test-claims` each ended with a PASS line in my own logs. The call moved to the background after 180 s. I waited for its notice and did not open its output file, so I have no separate exit codes for the last two.
- I changed one proposed wording in `pairs.mjs` after its first run and ran it again.
- One search had a misplaced option, and one listing named a log not yet written. Neither bears on a result.
- **At the end:** the checkout is at 3d84a1731 with an empty porcelain, and nothing of mine runs.

REPORT PATH: state/consults/gates/2026-12-25-v0-2-twin-3-a-files-own-row-number-column-is-refused-words-narrow-read-reviewer.md

No call was refused.

---

*Filed by the custodian as it arrived, (11594 bytes, sha256 77a87f237b82adb1e9ac468ec82369a088e4e03b66794d563a4b0e7918f0e81c). The report says it has no separate exit code for the quote check: the custodian's own run at the same head ended with exit code 0.*
