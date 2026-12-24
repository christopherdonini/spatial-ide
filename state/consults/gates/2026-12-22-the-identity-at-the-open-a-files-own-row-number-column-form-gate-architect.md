VERDICT: PASS WITH NOTES — piece 1, a file's own row-number column, form gate, architect: blocking 11; corrections 21; a new protocol literal needed; strings true 6 of 6 (S-4 only as an item of its own); the note true no; rows of the table that hold 17 of 18; KNOWN-LIMITATIONS item 3's touched words are the human's; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-p1.md (sha256 5323e4fc064ab5b10cd813f23c59876163f32b59b930d6f4d8be21dd71731d35, as I was given it; I have no shell and did not recompute it) at main @ 21cc26f3.

Every outcome of a test or a mutation named here is a PREDICTION. I ran nothing. Quotation marks are used only for words copied from a file; the rest is paraphrase.

REPORT PATH: state/consults/gates/2026-12-22-the-identity-at-the-open-a-files-own-row-number-column-form-gate-architect.md

## What blocks

The design holds. No second full gate is needed. "Blocking" means the pair goes in before the form is committed.

1. **The literal is needed.** The form leaves it open, counts for both cases and ties the number to piece P-A (A1, A2, A15, A16, A20).
2. **The literal case would edit history.** The form lists code comments that say which version *introduced* a command. They are not the current literal, and moving them on makes them untrue (A3, A4).
3. **C6 and one table row claim more than the code does.** The form's own L4 is the exception (A5, A6).
4. **S-4 goes into an item of its own.** The sentences it touches are the human's (A8, A9).

Apart from the pairs, one clause of the ADR-016 note is untrue. Replacement words are below, for the advisor.

## 1. The literal: needed

- `protocol/skp/SKP-V0.md` §1: "schema evolution is impossible without a new version string."
- §8, the Entry-30 addendum, gives the only licence to add a value with no new literal. It "holds only while no external reader of `skp/0.2` exists"; "the moment such a reader exists, a value-set change of this class is a compatibility event that a version bump must carry". The repository has been public since 2026-08-03 and v0.1.0 is tagged (CLAUDE.md), so the licence cannot be relied on.
- The nearest precedents each added only values to an existing member and took a literal: skp/0.10 (`geoarrow.point`) and skp/0.11 (the two line encodings).
- The §8 notes that took no literal rest on the opposite fact. The one of 2026-10-09 says "no key is added, no code is added, and no value domain widens". Here a value domain widens, so the form's own precedent (the note on a `relink`) does not fit.
- §4 item 13 (iv): "the version freezes at merge". The two values listed by the skp/0.17 entry are frozen.
- That entry does tell a client what to do with another value: "a refusal with another value, or with no such field, is not offered it." So an old client behaves safely. This softens the change but does not remove it.
- ADR-004 and docs/10 set no rule of their own on this. ADR-004 sends version negotiation and schema evolution to docs/10. docs/10 lists both as things the specification must cover, and calls the conformance suite "the compatibility contract". Nothing in either speaks against the reading above.

The form then names no number (ADV-2026-12-22-29 item 2).

**What the literal really touches in product code.** In the shell only `SKP_VERSION` in `src/skp/types.ts` is the current literal. The three mentions in `client.ts`, the other three in `types.ts`, the one in `surfaceRegistry.ts`, the one in `src-tauri/src/commands.rs` and the three in `protocol/skp/src/v0/commands.rs` say when a command came in. Earlier marks such as `skp/0.3` and `skp/0.15` in `types.ts` were left standing by later bumps. That takes four files out: 21 added files, not 25.

## 2. The rulings, item by item

| Ruling | The form |
|---|---|
| ADV-15 item 1, piece 1 includes the refusal that is untrue of the file | met: S-2, S-3 |
| ADV-15 item 2, refuse on the session tier alone, keep the declaration | met |
| ADV-15 item 3 point 7, literal after P-A's | replaced by ADV-29 item 2; line 123 still carries it (A2) |
| ADV-15 item 3 point 8, every such file | met: C1, C2 |
| ADV-15 item 3 point 12, an item if not merged within the week | not in the form; if that item exists by then, S-4 replaces it (A8) |
| ADV-15 item 3 point 13, strings ruled after the gates | met |
| ADV-18 item 2, DuckDB's option closed, compare without case | met: §2.1, §8 item 3, O2 |
| ADV-18 item 3, text, negative and null covered | met in so many words: C2, O3 |
| ADV-29 item 2, no number, next free at the last main-in | not met (A1, A2) |
| ADV-29 item 3, waits for nothing | contradicted as line 351 is worded (A20) |
| ADV-29 item 4, the offer left and declared, one node | met by L1; the sentence and the node are not named (A12) |
| ADV-29 item 5, own item if the words are the human's | not met (A8, A9) |
| ADV-29 item 6, no end-to-end case | met |
| ADV-29 item 7, posture | met; topic 9 |

It does more than ruled in one place only, the second `Display` form. That is sound: today's prefix says the named column cannot serve as identity, which is untrue of a unique one.

## 3. ADR-016 and ADR-010 rule 2

- **A consequence, not a change of a decision.** Amendment 1 item 1 defines the session tier by the physical row ordinal. For such a file that ordinal cannot be read, so it is today's open that departs from the ADR. Refusal is the ADR's default.
- **A note is enough.** Amendment 3's Decisions 2 and 6 are necessary conditions and stay true. Decision 3 makes the set-aside open "Amendment 1's session tier", so the same limit follows. Its Context and its Consequence on the candidate list gain an exception, which the note states.
- **The proposed note is not true as drafted.** "The candidate list is as each amendment gives it." does not hold: Amendment 1 gives no list, Amendment 2 gives `describe`'s, Amendment 3 gives that of an open. None gives this refusal's. Also, "The open is refused" must be bound to an open with neither an identity nor a declaration.
- **ADR-010 rule 2.** Picking resolves "GPU ordinal → stable feature ID → authoritative host-side f64 coordinate". Repeated ids break that lookup silently. The refusal restores it.

## 4. The table of §2.5 against `engine/src/dataset.rs`

17 of 18 rows hold by reading. The one that does not: "A declared name the file holds but reads under another name". `admit_identity` looks in the resident schema first. If another column is read under the declared name, the open succeeds on that other column (L4), and S-2 is never reached (A6).

| Edge case | Result |
|---|---|
| Several row groups | the same; the names are the file's, and the tester's two-group files behaved alike |
| Partitioned source | refused by name before the new check, unchanged |
| Non-ASCII name | never equal: `case_matches` is `eq_ignore_ascii_case` |
| Inside a struct | not a match: top-level children only |
| A top-level struct, or the geometry column, so named | refused; S-1 is true of it |
| DuckDB renames for another reason | a rename adds a suffix; the check reads the names before renaming |
| `FILE_ROW_NUMBER`, then `file_row_number` declared | S-2 with `file_row_number_1`; true |

The set-aside order (native scan first, new check last) is right. A serving `id` keeps today's refusal, and the scan can be cancelled.

The seam: K1 holds the fixture to the host's real answer, and W1 runs the shell's functions on that fixture. Every new function has a product caller. No `pub` item is added.

The changed tier test is sound. `identity_file_index` says "the dataset's identity is the session ordinal; no column of the file holds it". With that refusal deleted, the last arm also answers `Source`, so asserting the words is what turns the test red.

## 5. The strings

| | True? | Reason |
|---|---|---|
| S-1 | yes | True also of the set-aside open, since it does not say there is no `id`. With values equal to the positions, "that column's values and not the row position" is true of what is read but reads as false; tightened below |
| S-2 | yes | Reached only when no resident field has the declared name. Rendering unstated (A7) |
| S-3 | yes | The same. By the code's own comment the shipped shell cannot reach it unless the file changes on disk |
| S-4 | yes, but not where it is placed | Inserted in item 3 it leaves two sentences there untrue. It also omits the unusable-`id` case |
| S-5 | yes | Incomplete as a version entry: the message changes and S-3's new fact are missing |
| S-6 | yes | Keep |

## 6. What the user meets

**The offer (ADV-29 item 4).** `ROW_POSITION_EXPLANATION` in `frontends/shell/src/admission/RowPositionChoice.tsx`. By its own comment the words are the **advisor's** (ADV-2026-11-23-36 item 3), not the human's. The sentence untrue of such a file:

"You can open it as a file with no id column opens: features are identified by their position in the file, for this session only."

**Item 3 of KNOWN-LIMITATIONS (ADV-29 item 5), its "On `main`" paragraph:**

| Sentence | Whose | After this piece |
|---|---|---|
| "A single file that has no `id` column and no declared mapping opens instead of being refused." | the human's | untrue of such a file |
| The next two, on this session only and not surviving a reopen | the human's | true |
| "This and the choice below are the only cases in which a row position stands in for identity." | approved by the human 2026-11-26 | true |
| From "A file whose `id` column cannot serve is still refused" to "refuses the column and asks again." | approved by the human 2026-11-26 (the words "the app" are the advisor's) | "Chosen, it opens as a file without an `id` column does" becomes untrue of such a file |
| From "For a file that opened this way with Open GeoParquet" to "is not offered the declaration."; and the last sentence | the advisor's | true |

The draft says that the "Chosen, it opens…" sentence stays true. It does not, because such a file does not open. So S-4 is an item of its own that names itself an exception to item 3, and the human's words stay as they are.

**The refused reopen.** The form's list omits a project over a file whose own `id` cannot serve: the choice is offered first, then refused (A10). Item 76 on Recover stays true.

**One limit the form does not declare.** If the user picks `id` in the form's list and then takes the row-position choice, the form keeps `id` as its picked value although it is no longer listed. "Declare this column" would send `id` and be refused again (A13).

**Other documents.** In `MANUAL-WALKTHROUGH.md`, `README.md` and `QUICKSTART.md` I found no sentence that becomes untrue. No walkthrough fixture I found holds such a column. QUICKSTART describes v0.1.0. README's "files with no `id` column" describes the release branch, which this piece does not touch.

## 7. The constitution

- **docs/01 principle 8 (no black boxes):** today's silent substitution breaks it; the refusal repairs it. **Principle 7:** no read is added. **Principle 5:** a typed refusal with candidates serves an agent as it serves the shell.
- **docs/02 module map:** engine decides, kernel passes on, shell reads. Right.
- **docs/05:** I found no rule on feature identity (by search). **docs/11:** stable per-feature identity is required for editing and lineage; consistent.
- **docs/10, ADR-004:** control plane only; nothing bulk moves.
- **ADR-006:** an open keeps its class.
- **docs/13, docs/14:** not opened; I judged that they do not apply.
- **docs/08:** no speed claim is made. Right.
- **The three rules of 2026-12-17 (item 5 of the human's message):** no operation's record count, no scrolling and no map movement is touched. Kept.

## 8. Scope, order, size

- S-2 and S-3 belong here, by ADV-15 item 1.
- With the literal I count 36 files and a ceiling of 1,258 lines, not 40 and 1,260. The conformance row alone needs about 144 lines by count, above its 140.
- Full gating applies whatever the size (`governance/AUTONOMY.md` §21a, the wire).
- Part 5's neighbours are right. Both this piece and P-A change `protocol/`, so they are not in build together, but neither waits for the other by rule (A20).

## 9. Posture, with the third value in view

- (a) docs/09: **changes nothing.** No grant, permission or network path; no caller text newly reaches SQL.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing.** No ticket, frame, origin or endpoint.
- (c) What the page may call, its commands or `capabilities/`: **changes nothing.** `default.json` is untouched, no command is added, and `open_dataset` keeps its members. The third value is text in a refusal, and it withholds an offer rather than making one.

## The pairs

Several OLD blocks span more than one line. Each block as a whole stands once in the form.

**A1** — §2.6 head — BLOCKING
OLD
```
### §2.6 The wire, both answers ready

Whether a third value of `identity_source` is a new literal is the architect's to say in the form gate.

**In both cases:**
```
NEW
```
### §2.6 The wire

The third value of `identity_source` needs a new protocol literal: the architect's form gate says so. This form names no number. The piece takes the next literal free on main when it last takes main in before its merge (ADV-2026-12-22-29 item 2). Below, "the literal" is that one.

**The new case:**
```

**A2** — §2.6, the two branches — BLOCKING
OLD
```
**If it is not a literal:**
- `protocol/skp/SKP-V0.md`: S-5 as a dated note after the last entry of §8. Its precedent is the §8 note on a `relink` after a refused locator.
- `protocol/skp/src/v0/mod.rs`: one doc sentence.
- `SKP_VERSION` stays.

**If it is a literal,** it is the next one free after the one piece P-A takes. In addition to the above:
- `SKP-V0.md`: S-5 as a version entry in place of the note, and the literal wherever the document gives the current one.
```
NEW
```
**The literal, on both sides:**
- `protocol/skp/SKP-V0.md`: S-5 as the version's entry in §8; the literal wherever the document gives the current one; and §1's paragraph on `set_aside_file_id` brought current in place: over a file with a column of its own of that name, the choice is refused as `engine.identity_unusable`.
```

**A3** — §2.6, `mod.rs` and `commands.rs` — BLOCKING
OLD
```
- `protocol/skp/src/v0/mod.rs`: `SKP_VERSION` and its doc. `protocol/skp/src/v0/commands.rs`: its three mentions, where they mean the current version.
```
NEW
```
- `protocol/skp/src/v0/mod.rs`: `SKP_VERSION` and its doc. `protocol/skp/src/v0/commands.rs` is not edited: its three mentions say which version brought a command.
```

**A4** — §2.6, the shell's literal — BLOCKING
OLD
```
- The shell's literal and its mentions: `src/skp/client.ts`, `src/skp/types.ts`, `src/console/surfaceRegistry.ts`, `src-tauri/src/commands.rs`.
```
NEW
```
- The shell's literal: `SKP_VERSION` in `src/skp/types.ts`, that line alone. The mentions in `src/skp/client.ts`, in `src/console/surfaceRegistry.ts`, in `src-tauri/src/commands.rs` and elsewhere in `types.ts` say which version brought a command, and stay as they are.
```

**A5** — §1, C6 — BLOCKING
OLD
```
- **C6.** A declared name that the file holds but that is read under another name is refused with that other name. So is a set-aside of such an `id`.
```
NEW
```
- **C6.** A declared name that the file holds, and that no column is read under, is refused with the name or names its columns are read under. So is a set-aside of such an `id`. L4 is the case this leaves out.
```

**A6** — §2.5, the last row but one — BLOCKING
OLD
```
| A declared name the file holds but reads under another name | refused, untrue detail | **refused, S-2** |
```
NEW
```
| A declared name the file holds, and no column is read under it | refused, untrue detail | **refused, S-2** |
| A declared name the file holds, and another of its columns is read under it | judged on that other column (L4) | the same |
```

**A7** — §2.1, the `Mapped` refusal — NOT BLOCKING
OLD
```
- **The `Mapped` refusal in that arm:** when one or more of the file's own top-level names equal the declared name byte for byte, the detail is S-2, with the names those columns are read under. The names come from the resident schema at the same positions, which `check_names_align` has already matched in number. Otherwise the detail stays as it is.
```
NEW
```
- **The `Mapped` refusal in that arm:** when one or more of the file's own top-level names equal the declared name byte for byte, the detail is S-2, with the names those columns are read under. The names come from the resident schema at the same positions, which `check_names_align` has already matched in number. Otherwise the detail stays as it is. In S-1, S-2 and S-3 a name from the file or the caller is written through `render_visible_escape`, in backticks, as `check_geometry_column` writes one.
```

**A8** — §2.3, KNOWN-LIMITATIONS — BLOCKING
OLD
```
- `KNOWN-LIMITATIONS.md` item 3, its paragraph "On `main`": S-4, in the advisor's words.
```
NEW
```
- `KNOWN-LIMITATIONS.md`: S-4 as an item of its own, in the advisor's words, at the end of the list "On main since v0.1.0", with the next number free at the last main-in. Item 3 is not edited: its touched sentences are the human's (ADV-2026-12-22-29 item 5). If an item for the fault as it stands is on main by then (ADV-2026-12-22-15 item 3, point 12), S-4 replaces it.
```

**A9** — §10, KNOWN-LIMITATIONS — BLOCKING
OLD
```
- `KNOWN-LIMITATIONS.md`: item 3's paragraph only. No other item is promised.
```
NEW
```
- `KNOWN-LIMITATIONS.md`: the one item of §2.3 only. No other item is promised.
```

**A10** — §2.7, the reopen — NOT BLOCKING
OLD
```
2. No form and no choice is shown. The user opens the file itself, declares a column and saves again.
```
NEW
```
2. No form and no choice is shown. The user opens the file itself, declares a column and saves a project again.
3. When the file has an `id` that cannot serve, the first refusal is that one, and the row-position choice stands beside it. If it is taken, the refusal with S-1 follows, with the shell's line for a reopen that carried the choice, and nothing is offered after it.
```

**A11** — §2.7, last line — NOT BLOCKING
OLD
```
**No shell product code changes.** In the literal case the literal constant and its comments change, nothing else.
```
NEW
```
**No shell product code changes** but the one line of the protocol literal.
```

**A12** — §5, L1 and L2 — NOT BLOCKING
OLD
```
- L1. For an unusable `id` beside the column, the shell still offers row position, and the choice is then refused. The offer's words are not true of that file.
- L2. A project saved over such a file on the session tier is refused at its reopen, with no control beside the refusal.
```
NEW
```
- L1. For an unusable `id` beside the column, the shell still offers row position, and the choice is then refused. One sentence of the offer is untrue of that file: "You can open it as a file with no id column opens: features are identified by their position in the file, for this session only." The words are the advisor's (ADV-2026-11-23-36 item 3). They stay as they are here and have the node `row-position-offered-where-the-file-has-its-own-column-of-that-name` (ADV-2026-12-22-29 item 4).
- L2. A project saved over such a file on the session tier is refused at its reopen, with no control beside the refusal. Where the file's own `id` cannot serve, L1's choice comes first and is refused in turn.
```

**A13** — §5, after L7 — NOT BLOCKING
OLD
```
- L7. The two metadata reads and the schema read that no cancel reaches stay with the node `engine-open-neighbour-reads-unbound-to-cancel`.
```
NEW
```
- L7. The two metadata reads and the schema read that no cancel reaches stay with the node `engine-open-neighbour-reads-unbound-to-cancel`.
- L8. Recover over such a file with no declared column is refused too, because it opens the file as `open_dataset` does (SKP-V0 §14.3). The record stays.
- L9. If the user picks `id` in the form's list and then takes the row-position choice, the form keeps `id` as its picked value although the new list leaves it out. Declaring it is refused again. By reading.
```

**A14** — §5, P-2 — NOT BLOCKING
OLD
```
- P-2. Every other existing test of the engine, the kernel, the protocol crate and the shell passes with no edit. The literal case edits only the literals.
```
NEW
```
- P-2. Every other existing test of the engine, the kernel, the protocol crate and the shell passes with no edit, but that a test or a fixture that carries the current literal has the literal changed, and the next-version check moves on by one.
```

**A15** — §7, the first total — BLOCKING
OLD
```
| **Total, not a literal** | **980 over 15 files** |
```
NEW
```
| **Total before the literal's own edits** | **980 over 15 files** |
```

**A16** — §7, the literal's table — BLOCKING
OLD
```
**If it is a literal, added:**

| Files | Lines |
|---|---|
| Three conformance fixtures and their README (4 files) | 140 |
| Twelve request fixtures | 24 |
| `protocol/skp/src/v0/commands.rs` | 6 |
| The eight shell files of §2.6 | 52 |
| More in `mod.rs`, `fixtures.rs` and `SKP-V0.md` | 58 |
| **Added** | **280 over 25 files** |
| **Total, a literal** | **1,260 over 40 files** |
```
NEW
```
**The literal, added:**

| Files | Lines |
|---|---|
| Three conformance fixtures and their README (4 files) | 150 |
| Twelve request fixtures | 24 |
| The shell's `types.ts` and its four tests of §2.6 (5 files) | 36 |
| More in `mod.rs`, `fixtures.rs` and `SKP-V0.md` | 68 |
| **Added** | **278 over 21 files** |
| **Total** | **1,258 over 36 files** |
```

**A17** — §8 item 11 — NOT BLOCKING
OLD
```
11. A change to shell product code, other than the literal in the literal case.
```
NEW
```
11. A change to shell product code, other than the one line of the protocol literal; or an edit of a comment that says which version brought a command.
```

**A18** — §9, the form gates — NOT BLOCKING
OLD
```
- **Form gates:** the architect and the reviewer. The architect's says whether the third value is a literal. The advisor then rules the strings and the note.
```
NEW
```
- **Form gates:** the architect and the reviewer. The architect's says that the third value needs a new literal. The advisor then rules the strings and the note.
```

**A19** — §9, the three rules — NOT BLOCKING
OLD
```
**The human's three rules** (the design direction of 2026-12-17, item 5; ADV-2026-12-17-39 item 4). No shell product code changes, so none of the three is touched. What the window shows changes only in that such a file shows a refusal and the form that already exists.
```
NEW
```
**The human's three rules** (the design direction of 2026-12-17, item 5; ADV-2026-12-17-39 item 4). No shell product code changes but the protocol literal, so none of the three is touched. What the window shows changes only in that such a file shows a refusal and the form that already exists.
```

**A20** — §10, the order — BLOCKING
OLD
```
- Not built beside `engine-open-neighbour-reads-unbound-to-cancel`, nor beside pieces 2 and 3 of the same consult (ADV-2026-12-22-15).
- Not built beside piece P-A of the covering fix: both change `protocol/`.
```
NEW
```
- This piece waits for no other piece and for no word of the human's (ADV-2026-12-22-29 item 3).
- `engine-open-neighbour-reads-unbound-to-cancel` and pieces 2 and 3 of the same consult do not run beside it (ADV-2026-12-22-15).
- Piece P-A of the covering fix also changes `protocol/`, so the two are not in build at the same time. Neither has a rule to go first, and each takes its literal at its own last main-in.
```

**A21** — the head — NOT BLOCKING
OLD
```
- **Title and authority.** The PLAN node for piece 1 of the names consult, placed by ADV-2026-12-22-15 and graded S1 by ADV-2026-12-22-18.
```
NEW
```
- **Title and authority.** The PLAN node `file-column-named-as-the-engines-row-number-column`, piece 1 of the names consult, placed by ADV-2026-12-22-15, graded S1 by ADV-2026-12-22-18, sent to its gates by ADV-2026-12-22-29.
```

## The strings and the note: the advisor's words

None of these is the human's wording. Each fence is a proposal for the advisor to rule.

**S-1** — the advisor's words
```
the file holds a column of its own named `{own}`, and a read of `file_row_number` returns that column in place of the row position, so the file cannot be identified by row position
```
- "holds a column of its own named": `own_row_number_column`, in the file's own spelling.
- "returns that column in place of the row position": the tester's streams, both spellings. Still true when the values equal the positions.
- "cannot be identified by row position": `IdSource::source_column` is the tier's only source, and DuckDB's option refuses such a file.

**S-2** — the advisor's words; the draft's, with its plural written out
```
the file holds `{declared}`, but that column is read under the name `{read}`, so the declared name does not read it
the file holds `{declared}` more than once, but those columns are read under the names `{read 1}`, `{read 2}`, so the declared name does not read them
```

**S-3** — the advisor's words; the plural as in S-2
```
the file holds `id`, but that column is read under the name `{read}`, so there is no column read as `id` to set aside
```

**S-4** — the advisor's words, an item of its own
```
**A file with a column of its own named `file_row_number` cannot be opened by row position.**
This is an exception to item 3. It holds for a file that has no `id` column and for one whose own `id` column cannot serve. The app reads the row position under that name, and a column with that name, in capitals or not, takes its place. So the open is refused, whatever the column holds. When you open the file itself, the app asks you to declare an identity column. It may be that column, if it holds whole numbers with none negative, none missing and none repeated. For a file whose own `id` column cannot serve, the app still offers to open it by row position first, and that choice is then refused. A project saved earlier over such a file, with no declared column, is refused when you open it, and no form is shown there: open the file itself and declare a column.
```
- "no `id` column" / "cannot serve": the no-field arm of `admit_identity`; `set_aside_outcome`; O1, O8.
- "in capitals or not": `case_matches`; O2. "whatever the column holds": O3.
- "asks you to declare": `formFamilyForCode`; W1. "may be that column, if…": O6 and today's native checks.
- "still offers… then refused": `rowPositionOffer` on `file:id`; K2.
- "no form is shown there": a reopen sets no form family.

**S-5** — the advisor's words, the version's entry. `<literal>` is filled at the last main-in
```
### <literal> — a file's own `file_row_number` column (ADR-016, its note on such a file)

**The version's full field set: one new value and three message changes. No command, no request member, no reply member, no error code and no field.**

- **`engine.identity_unusable`'s field `identity_source` gains a third value, `session-ordinal:file_row_number`,** beside `file:id` and `mapped:<column>`. The engine had no identity from the file's own `id` and no declaration, so it would have used the row position, and it refused because the file has a column of its own named `file_row_number`, in any letter case (A to Z). `column` gives that column's name as the file spells it. `candidate_columns` is the list this refusal always carries; on an open with `set_aside_file_id` it leaves out `id`. The value is one `describe.identity.source` already has (§1).
- **With that value the message has a second form:** `refused: ` and the detail. With either other value the form is unchanged.
- **A declared name that the file holds, and that no column is read under,** has a detail of its own, which gives the name the column is read under.
- **`engine.identity_set_aside_refused` can state a fourth fact:** the file holds `id`, but the column is read under another name.
- **For a client.** As from `skp/0.17`: the row-position choice is offered beside `file:id` only, so it is not offered beside the new value.

`protocol/data-plane/` has an empty diff.
```
After it comes the sentence on fixtures and the unsupported future version, in the form earlier entries use.

**S-6** — the advisor's words, kept as drafted
```
Such a source with a column of its own named `file_row_number`, in any letter case, is refused by name instead, because that column takes the place of the row number.
```

**The note for ADR-016** — the advisor's words
```
## Note <date>: a file with a `file_row_number` column of its own

*The advisor's words under the human's delegation of 2026-11-13, not the human's. Nothing above this heading is changed.*

Amendment 1, item 1 identifies a feature of a single file with no admissible identity and no declaration by its physical row position, read under the name `file_row_number`. When such a file has a column of its own with that name, in any letter case (A to Z), a read of the name returns that column and not the position. The position that item 1 rests on then cannot be read, so the session tier does not serve the file, and the open is refused, whatever the column's type or values. The user can declare a column of the file as its identity, that column included, and it is checked as any declared column is.

The same holds for an open that sets aside the file's own `id` (Amendment 3): once the checks of its Decision 2 have refused the `id`, the open is refused for this reason too. The refusal carries the candidate list of the Note 2026-11-26, less the column set aside when that choice was made. A file whose own `id` serves, or whose declared column passes, opens as before.
```
- "physical row position": Amendment 1 item 1.
- "returns that column": the tester's runs. "whatever the column's type or values": O3.
- "checked as any declared column is": the `Mapped` path of `admit_identity`; O6.
- "once the checks… have refused": `set_aside_outcome` after the native check; O8, O9.
- "less the column set aside": the filter on `id`; O8, M10.
- "opens as before": O5, O6.

## To the advisor, in one place

1. The literal is needed. The number is taken at the last main-in.
2. Rule S-1 to S-6 and the note. S-4 as its own item; the highest number on main at 21cc26f3 is 105.
3. The offer's untrue sentence is your own wording. Its node stands in the custodian's working copy of the plan; I did not find it at 21cc26f3.
4. L9, the held `id`: whether it joins that same node.
5. This piece and P-A both change `protocol/`: which is built first is an order for you or the custodian, not a wait written into the form.

## To the human

Nothing from this gate, if S-4 is an item of its own. Whether v0.2 takes the repair is already with them (ADV-2026-12-22-18 item 5).

## Files read

**Inputs, whole** (D:/wt-data/p1-fgate-1222/a/): form-p1.md, draft-p1.md, adv-15.md, adv-18.md, adv-29.md.

**Under D:/wt/read-main-21cc26f3/, whole:**
- docs/01_Principles.md, docs/10_SKP_Protocol.md, docs/adr/ADR-004-skp-control-data-plane-mcp-adapter.md, docs/adr/ADR-016-stable-feature-identity-admission.md
- engine/src/identity.rs; QUICKSTART.md; frontends/shell/src-tauri/capabilities/default.json
- frontends/shell/src/admission/: AdmissionPanel.tsx, IdentityDeclarationForm.tsx, identityDeclarationState.ts, RefusalBlock.tsx, RowPositionChoice.tsx, formatRefusal.ts
- frontends/shell/src/project/reopenNotices.ts
- the names consult by lead-data and the tester report that the form's "Prior art" line names
- the human's design message of 2026-12-17; ADV-2026-12-17-39

**In part, or by search:** protocol/skp/SKP-V0.md, protocol/skp/src/v0/mod.rs and commands.rs, protocol/skp/tests/fixtures.rs, the conformance README; engine/src/dataset.rs, error.rs, lod.rs; engine/tests/lod_tier_builder.rs; engine/README.md; kernel/src/skp.rs; the shell's openProject.ts, client.ts, types.ts, surfaceRegistry.ts, src-tauri/src/commands.rs and their tests; KNOWN-LIMITATIONS.md (its first items, item 3 and its comment, item headings, items 76, 87, 88, 90 and 105); MANUAL-WALKTHROUGH.md; README.md; docs/02, 05, 09, 11; ADR-010 (rules 1 to 6), ADR-019, ADR-020; governance/AUTONOMY.md §21a to §21d; governance/PLAN.yaml, there and in C:/dev/spatial-ide.

## Not read

docs/13 and docs/14; docs/03, 04, 08 and 12; engine/src/stream.rs; engine/src/fixture.rs; the conformance fixtures' bodies; the omitted long lines of the walkthrough (614, 615, 968, 2200, 2202, 2203); the release branch; the reviewer's report, which I did not look for.

## Departures from this brief

- One search failed on its own file pattern (a ripgrep glob error). I narrowed it and searched again.
- Two searches returned more than the tool shows. I did not open the saved copies. I re-read the needed part of one by a direct read, and took the other's walkthrough part by narrower searches.
- One read of KNOWN-LIMITATIONS.md was over the size limit; I read a line range instead.
- My context was compacted once during the work. The reading of the engine, the shell and ADR-016 before that point is carried by my own notes. Afterwards I re-read, or found again by search, all five inputs but parts of draft-p1.md, and the main quotations used here.

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's form gate for the first piece of the names group, ordered by ADV-2026-12-22-29 item 1, as it arrived, its lines without the two-space indent the message frame adds (33407 bytes, sha256 97115bdc262163c25fce4d0a6cdc12eeda2a8c4e3b8c5a226c87356529b0ed2e). The text it read is the form inside lead-data's filed draft (26967 bytes, sha256 5323e4fc064ab5b10cd813f23c59876163f32b59b930d6f4d8be21dd71731d35). The custodian checked by script that each of the twenty-one old blocks stands once and that no two pairs name one line. The node its third point to the advisor did not find on main came with ledger 1222i.*
