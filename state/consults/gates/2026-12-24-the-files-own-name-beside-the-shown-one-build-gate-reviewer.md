VERDICT: FAIL (on one wording block alone, C1; the code's Correctness and Evidence are closed, so the corrected words need no re-gate) — the file's own name at f764e991d; own bounds check FAIL (on sizes only, 3 lines); ceilings over 706; sights clear; the pairing right; clauses untrue: strings 0, note 0, limitation 1, others 0; runs at the head green 4 of 4 commands (5, 2, 34 and 41 tests); the shell on the base as predicted, W1 apart (its module stays by the brief's form); mutations 9 of 9 as named; E2's names equal; rules one, two, three kept; the sentence on fields not shown unchanged; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/the-files-own-name-beside-the-shown-one @ f764e991d5f0b57b1b9d76547162db90453a6bc6, against c404ae812b8042bcc3ae33245c4949116c408906. Gate range BASE...HEAD.

What blocks: C1. One clause of KNOWN-LIMITATIONS item 109 is untrue of a file that a user can open with ordinary use. The sentence is the advisor's wording, not the human's. Replacement words and their clause check are under Findings.

# 1. The form's bounds, by my own script

Command: `node D:/wt-data/names3-bgate-1224/r/r-02-bounds.mjs > .../r-02-bounds.txt 2>&1`. Run once, exit code 1.

| Group of section 7 | Files, ceiling | Lines, ceiling | Result |
|---|---|---|---|
| product | 17 of 17 | 229 of 216 | over by 13 |
| tests and fixtures | 13 of 13 | 1388 of 700 | over by 688 |
| literal | 21 of 21 | 222 of 272 | held |
| documents | 5 of 5 | 44 of 75 | held |
| outside the table | 1, `engine/src/fixture.rs` | 88 | taken by ADV-2026-12-24-03 item 1. Its lines count to the tests, whose sum is then 1476, over by 776 |
| whole | 57 of 56 | 1971 of 1265 | over by 706 |

The three FAIL lines are product lines, test lines and the whole. Every other comparison printed OK:
- **Strings:** S-1 to S-5 as the code composes them equal the ruled fence (257 bytes, sha256 6153f0f7a77f5892df4ab4a4e60ee6965411da89536c4abf781fc9ae325ff8c8). S-1 to S-4 each stand once in the shell's product code, in `attributes/fileName.ts`. S-5 is held by its composed form alone.
- **Note:** 858 bytes, sha256 3058aff1fd0f8170c361c21d510d5a48ca5dc6b52f452a6196f20c0bf8fc72f0. It stands once at the end of ADR-023, and that file only grew at its end.
- **Limitation:** 2302 bytes, sha256 6fbd9244b41a73767d469bf41137b972cd493a68108f92f5c5b229f77fd73322. It stands once as item 109. Main's highest item is 108, and the file only grew at its end.
- **Existing tests:** without the literal, one line was taken out, the key list in `skp/__tests__/fixtures.test.ts`, which section 4 names. The 19 literal files differ from the base by the literal alone.
- **No** `skip`, `todo`, `fails` or `only` added.
- **One `ignore` line added**, on `generate_the_names_seam_and_long_names_fixtures`. All 27 tests of that file on the base are ignored generators. It hides no check.
- **No** file under `capabilities/`, no lockfile, no Cargo.toml, no workflow file, nothing of `protocol/data-plane/`.
- **The literal:** main `skp/0.19`; `skp/0.20` in both Rust and TypeScript. No code or fixture line outside a comment holds the old one.
- **Older mentions in SKP-V0.md:** its sections 10.1 to 15.1 still say that `skp` is compared against `skp/0.19`. The history of that file shows an earlier literal round changing those sentences. See D4.
- **Reply fixtures:** the four existing replies differ from the base only by the key as null on their nine rows. The new fixture's other blocks are those of `v0-describe-response.json`.
- **Main:** no file of the piece has changed there since the base.

# 2. The pairing, by reading

- **How it pairs.** `names_in_file` in `engine/src/dataset.rs` zips the root's children, as `read_file_names` rebuilds them, with the resident schema's fields. `check_names_align` runs before it and refuses the open with `InternalInconsistency` when the counts differ. So `zip` cannot cut a list short.
- **Struct, list, map:** one child of the root on both sides. `num_children` consumes the members.
- **Partition column:** none. `probe_schema` reads with `hive_partitioning = 0`.
- **Virtual column:** none. `file_row_number` and its like are not in `*`.
- **Generated column:** a Parquet file has none to give.
- **Order:** both sides are the order of the footer.
- **Another writer:** by reading, the rule needs only the footer's tree and its order, which the format fixes. A footer that is not exactly one tree is refused. No run on another writer's file was made, and the form's section 1 does not claim one.
- **An ordinary column that gets a name:** I found none. The compare is byte for byte.
- **A renamed column that gets none:** I found none. A lookup by name would miss `name_1`; the code does not do one, and M2 holds that.

Ways it fails: 0.

# 3. The change against section 2; the sights; the fourteen places

**Section 2, member by member**

| Member | Result |
|---|---|
| 2.2 pairing | by position, at the open |
| 2.3 engine | `names_in_file` and the accessor `Dataset::name_in_file`. Its product caller is `describe_dataset` in `kernel/src/skp.rs` |
| 2.4 wire | `FieldInfo.name_in_file: Option<String>`, always present, `null` where equal; `deny_unknown_fields` and the plain compare kept |
| 2.5 shell | one file `attributes/fileName.ts`; the lookup is a `Map`; App builds one per admitted dataset; place 6 builds its own from `state.admitted.describe`; place 7 from the describe it is given; the refused open's form gets none |
| 2.7 | keys, option values, inserted text and submitted names stay the shown name |

**Section 8**

| Sight | Result |
|---|---|
| 1 the file's name as a key, value, inserted or submitted name | clear (W3 to W6) |
| 2 pairing by name | clear |
| 3 a falsy test | clear: `fileNameNote` tests null and undefined (M6 red) |
| 4 member skipped when null, or a protocol number in the form | clear (M4 red) |
| 5 an ordinary file's text or markup | clear (W8, and my base run) |
| 6 a new statement at the open, or another argument on `admit_identity` | clear: the diff has neither |
| 7 the name in Arrow field metadata | clear. The one metadata line added is the test writer's `geo` key |
| 8 the human's sentence or its entries | clear: `unprojectedLine` is not in the diff (M8 red) |
| 9 an engine message with advice, or a string not ruled | clear: no engine message is added |
| 10 a pub item with no product caller | clear, see check 4 (a) |
| 11 a name beside another file's column | clear: the refused form gets no lookup (M17 red) |

**The fourteen places of 2.6: each unchanged in what it draws**

| # | Place | Ground |
|---|---|---|
| 1 | Identity row | `DescribeSummary.tsx`: only the Schema row's `dd` changes |
| 2 | Coloured by line | `StylePanel.tsx`: only the option's text changes |
| 3 | Legend's accessible name | its file is not in the diff |
| 4 | Style document | its lines in `StylePanel.tsx` are not in the diff |
| 5 | Filter cards, typed conditions | their files are not in the diff |
| 6 | Refusal texts, `canvas/decodeBatch.ts` | not in the diff |
| 7 | Identity list of a refused open | the call in `AdmissionPanel.tsx` is unchanged (W9) |
| 8 | Carried declaration line | not in the diff |
| 9 | Colour by not restored | `reopenNotices.ts` is not in the diff |
| 10 | Columns published line | the `publish` files are not in the diff |
| 11 | Console rows | not in the diff |
| 12 | Names inside a struct, in the type text | the type text is `arrow_type`, unchanged |
| 13 | Session identity sentence | `engine/src/identity.rs` is not in the diff |
| 14 | Line on fields not shown | `unprojectedLine` is not in the diff |

# 4. Every clause against the built code

**Strings, `attributes/fileName.ts`**

| String | True | Symbol |
|---|---|---|
| S-1 | yes | `fileNameNote`: the footer's name, only where it differs |
| S-2 | yes | `fileNameNote("")` |
| S-3 | yes | `renamedColumnsLine`, one entry |
| S-4 | yes | `renamedColumnsLine`, the size of the map |
| S-5 | yes | the size less `RENAMED_LINE_MAX`, which is 20 |

**The note for ADR-023**

| Item | True | Symbol |
|---|---|---|
| 1 always present; null where equal byte for byte; empty text for an empty name | yes | `FieldInfo`, `names_in_file`, `describe_dataset` |
| 2 `name` stays the bound name and the only one a request takes | yes | `namespace_admit`, `Dataset::admit_projection`, `admit_identity` (E5, M16) |
| 3 by position at the open, top-level only | yes | `names_in_file` (E1, E4) |
| 4 admission, `projectable`, codes and data plane unchanged | yes | none is in the diff |

**The limitation, item 109**

| Clause | True | Symbol or proof |
|---|---|---|
| names all differ, letters A to Z ignored | yes | E1; `b1_projection_hostile_names.rs` |
| "So where two columns ... or where a name is empty, the app reads one or more columns under another name." | **no** | E1 row 7: the file is not read at all, its open is refused. It is also untrue of a refused twin of the geometry column, which item 53 states (`check_geometry_column`) |
| `name`, `name`, `name_1` | yes | E1, K1 |
| the own name, or that it is empty | yes | `fileNameNote` |
| Feature tab; heads, cut, tooltip; `@` list; Colour by; Declare an identity column; Schema row, 20 and how many more | yes | W2 to W7 |
| other places give the shown name, or the name as typed; the places it lists | yes | the table of check 3 |
| the export line writes the shown name as it is; the bundle carries it | yes | `compose_published_columns`, `style_attributes`, neither in the diff |
| fields inside a struct, no place says so | yes | E4 |
| a filter, style, declaration and project go by the shown name | yes | E5, W4 to W6 |
| a condition with the file's own name can be refused, or can read another column | yes | `namespace_admit`; E5 |
| a rewritten file and a saved project | yes | nothing pairs a saved name with the file's own |
| `ID` before `id` | yes | E3; `SESSION_IDENTITY_STATEMENT` |

Its source comment is true of E2's three files.

**Walkthrough row AM1:** each clause agrees with the wire fixture, `fileName.ts` and the generator. How a long name wraps and is cut was not seen in an app; the row asks for exactly that.

**SKP-V0.md:** the `schema` line and its paragraph are true against `FieldInfo`. The `skp/0.20` entry is true, its counts included: twelve request fixtures, three conformance files, four shell tests, four replies.

**The two questions of ADV-2026-12-24-03**

(a) **No. `write_names_seam_file` is not compiled into any shipped binary.** `engine/src/lib.rs` declares the module under `#[cfg(feature = "fixture")]`. The feature is no default. The engine, the kernel and the shell's Tauri crate enable it only under their test dependencies, and both workspaces use the resolver that keeps those features out of a product build. Its callers are `kernel/tests/name_in_file_skp.rs` and `kernel/tests/manual_walkthrough_fixtures.rs`. **Item 10 of section 8 is clear on that ground.** I read this from the Cargo files; I built no release binary.

(b) **The file with an empty name beside its own `C2`.** The open is refused. `RefusalBlock` shows the code `engine.source` and one paragraph. The text below is byte-copied from the worker's log `w-14-row7.log`; the browser draws its line breaks and spaces as single spaces, because the paragraph has no white-space rule:

```
source: schema probe: Binder Error: table "read_parquet" has duplicate column name "C2"

LINE 1: SELECT * FROM read_parquet(?, hive_partitioning = 0) LIMIT 0
                      ^
```

- No fields and no guidance follow it. I read this from `error_of`, `RefusalBlock` and `refusalGuidance`; I did not see it in an app.
- This is a database's raw text. It says that `C2` is a duplicate, which is not so in the file, and it does not say that a name is empty. By ruling item 4, the proposed node is therefore graded again.
- The words by which the clause becomes true are in C1.
- **Two empty names** are read as `C2` and `_1`, and the member of each is the empty text (E1 row 14). The limitation is true of that file: each shown name gets "its name in the file is empty".

# 5. My runs

Each run had its own hold, and `floor.sh` ran first in it.

| Log | Command (PREFIX as in the brief) | Result |
|---|---|---|
| r-03 | `timeout 5400 cargo test --locked -p spatial-engine --test name_in_file` | 5 passed, rc=0 |
| r-04 | `timeout 5400 cargo test --locked -p spatial-kernel --test name_in_file_skp` | 2 passed, rc=0 |
| r-05 | `timeout 5400 cargo test --locked -p spatial-skp --test fixtures` | 34 passed, rc=0 |
| r-06 | `timeout 1200 npx vitest run src/attributes/fileName.test.ts src/admission/DescribeSummary.test.tsx src/App.nameInFile.test.tsx src/skp/__tests__/fixtures.test.ts --reporter=verbose` | 4 files, 41 passed, rc=0 |
| r-07 | the same on the base's 12 shell product files | rc=1, as below |

**The shell on the base (r-08, rc=0)**
- Red: W2, W3, W4, W5, W6 and W7's first test.
- Green: W8, W9 and W7's test for a file with no renamed column.
- **W1 is green, not red.** `fileName.ts` does not exist on the base, so the brief's form leaves the piece's own file in place. The worker's red run `b-02-red.log` has it red with the import not resolved, as section 4 says.
- Four tests of `fixtures.test.ts` are also red, each because the base sends `skp/0.19`. That is expected.
- **W8's reference is truly the base's markup:** W8 is green on the base's own product files.
- After the restore: porcelain empty, `diff --exit-code HEAD` 0.

**Mutations (r-09, one hold, rc=0).** For each: the anchor counted once, and after its restore porcelain was empty and `diff --exit-code HEAD` was 0.

| # | Changed line, new text | Failed by name | As section 4 |
|---|---|---|---|
| M2 | `names_in_file`: `(!file.children.iter().any(\|c\| c.name == *shown.name())).then(...)` | E1, K1; E3 green | yes |
| M3 | `names_in_file`: `(own.name != *shown.name() && !own.name.is_empty()).then(...)` | E1, K1 | yes |
| M4 | `FieldInfo`: `#[serde(skip_serializing_if = "Option::is_none")]` on the member | P1, K1, K2 and six existing describe tests | yes |
| M6 | `fileNameNote`: `if (!nameInFile) return null;` | W1, W2, W3, W4, W5, W7 | yes |
| M8 | `unprojectedLine`: `S_1` gets S-1 | W2 | yes |
| M13 | `AdmissionPanel.tsx`: `fileNames={null}` | W6 | yes |
| M16 | `Dataset::admit_projection`: a requested name equal to a file's own name is first turned into its shown name | E5 and `hostile_names_colliding_after_case_folding_bind_one_column_each` | yes |
| M17 | the refused form gets `new Map([["name_1", "name"], ["CELL_1", "CELL"]])` | W9 | yes |
| M18, place 4 | `CommandBar.tsx`: `{true && (` | W8, and W4 | yes, W4 more |
| M18, place 6 | `IdentityDeclarationForm.tsx`: `{true && (` | W8, and W6 and W9 | yes, two more |

M4's six existing tests: `describe_fixtures_round_trip`, `describe_fixtures_carry_projectable_on_every_schema_row`, `describe_carries_coverage_checks_and_session_end_as_independent_members`, `describe_response_with_a_caller_asserted_crs_round_trips`, `describe_response_for_a_session_ordinal_dataset_round_trips_and_carries_no_generation`, `an_open_dataset_request_without_set_aside_file_id_is_refused_and_the_set_aside_fixtures_round_trip`.

# 6. The other mutations and the workers' runs, from their logs

| Mutation | Log | Red |
|---|---|---|
| M1 | w-11-mut.log, rc=0 | E1, E2, E3, E4, K1, K2 (E3 more than named) |
| M5 | w-11-mut.log | K1 |
| M7, M9, M10, M11, M12, M15, M19 | b-11-mut.log, rc=0 | W2, W3, W3, W4, W5, W7, W1 |
| M14 | b-11-mut.log | W8, and W7's second test |
| M18, places 1, 3, 5, 7 and the title | b-11-mut.log | W8 each; W2, W3, W5, none, W3 beside it |
| M20, the workers' own on the generator | b-19-mut.log | the generator test, exit code 101 |

- **Engine, kernel and protocol suites:** exit code 0 in `w-10a`, `w-10b` and `w-10c`. The kernel at stage B: `kernel-rc=0` in `b-10-suites.log`. No test failed in any of them, and the new tests are listed as passed.
- **Whole shell suite, `b-15-full.log`:** 149 files; 1835 passed and 1 expected fail; vitest and tsc exit code 0. The diff adds no `fails`.
- **At stage B's end:** fmt, cites, claims and mutation checks exit code 0. `verify-quotes` exit code 1: 20 quotes not found, all in `MANUAL-WALKTHROUGH.md` and all far above the new Part AM, which is appended at the end. None is the piece's.
- **clippy** ran at stage A only. The kernel's generator test was added after it (S2).
- **E2's names (`w-05-e2.log`):** `Ä`, `ä`; `straße`, `STRASSE`; `É`, `E\u{301}`. File names and shown names are equal and every member is `None`. They equal what item 109's comment records. One caution: the list printed as the file's own names is the one the test wrote. That the footer's names are equal follows from the members being `None`.

# 7. The tests' power

- **Not held by any test:** a second file opened after the first replaces the lookup of places 1 to 5. The code is right by reading: `useMemo` depends on `admitted`. A memo that never refreshed after the first open would leave every test green. See S1.
- **Not held, and named as such:** wrapping, the cut head, and how the platform draws the Colour by list. The walkthrough row has them.
- **Passing for the wrong reason:** I found none. W6 uses a joined reply (the seam schema with a session identity block), and the form and the test say so.
- **The seam:** K1 holds the host to the bytes of `v0-describe-response-renamed-columns.json`, and W2 to W6 drive the real App with those bytes. That is one proof from the real shape.

# 8. The human's three rules

- **Rule one** (an operation says its records beside its button; paraphrase): kept. No operation is added and no button's text changes.
- **Rule two** (scrolling never changes a control that is not open; paraphrase): kept. No scroll handler is added, and the text is fixed for the open.
- **Rule three** (opening a tool never moves the map; paraphrase): kept. No new code reaches the camera.
- **The human's sentence on fields not shown:** neither it nor an entry in it changes. `unprojectedLine` is not in the diff; W2, W8 and M8 hold it.

# 9. Posture

Posture (a): changes nothing. The name is untrusted text, drawn as React text and in one `title`, never as markup. A long name wraps, or is cut in a head, and the Schema row lists at most 20. A name with direction marks can still mislead the eye, which the form's 2.7 names as a limit.

Posture (b): changes nothing. No ticket, origin, stream or frame is touched.

Posture (c): changes nothing. No call, command or capability is added; one existing reply says more.

# Findings

## Correctness

**C1. BLOCKS until the words land. KNOWN-LIMITATIONS item 109, second sentence.** Untrue of a file with an empty column name beside its own `C2`. Evidence: E1 row 7 in `engine/tests/name_in_file.rs`, green in my r-03, asserts that the open is refused. Ordinary use reaches it. The wording is the advisor's (ADV-2026-12-23-11 item 1), not the human's, and ADV-2026-12-24-03 item 4 has the advisor fence the words.

OLD
```
So where two columns have the same name, where two names differ only in the case of those letters, or where a name is empty, the app reads one or more columns under another name.
```
NEW
```
So in a file that opens, where two columns have the same name, where two names differ only in the case of those letters, or where a name is empty, the app reads one or more columns under another name. Not every such file opens. Item 53 names one refusal. A file can also be refused when a column has an empty name and another column has the name the app would give the first, such as `C2`; the message then says that `C2` is a duplicate column name, and does not say that a name is empty.
```

| Clause of NEW | Held by |
|---|---|
| in a file that opens, the three causes give another name | E1 rows 1 to 4, 6 and 14 |
| not every such file opens; item 53 names one refusal | `check_geometry_column`, `judge_covering`; item 53's own text |
| can be refused: an empty name, and another column with the name it would get, such as `C2` | E1 row 7. "Can", because only the order empty name first, then `C2`, was run |
| the message says that `C2` is a duplicate column name | the text in check 4 (b) |
| it does not say that a name is empty | the same text; no guidance for `engine.source` |

The item's bytes and hash change with it. Its source comment should name E1 row 7 as the evidence.

## Evidence

None blocks. S1 is a suggestion.

## Architecture

None.

## Documentation, to be put right before the merge

- **D1.** Section 7 is overrun: product by 13 lines, tests by 688 (776 with `fixture.rs`), the whole by 706 lines and one file. The closing amendment records it as class 8, and section 7 is not edited.
- **D2.** `engine/src/fixture.rs` stands outside section 7. The closing amendment records it as class 2, with the file, the function, its lines, the reason and the ruling (ADV-2026-12-24-03 item 2).
- **D3.** The hypotheses of rows 7 and 14 go into the closing amendment with what was observed: the refused open, and `C2` with `_1`.
- **D4.** SKP-V0.md sections 10.1, 11.1, 12.1, 13.1, 14.1 and 15.1 say that `skp` is compared against `skp/0.19`. The host compares `skp/0.20`, as section 4 item 3 of the same file now says. The change: in those six sentences the compared literal becomes `skp/0.20`, and the list of section 8 entries that closes each one gains `skp/0.20`. These are the project's own words, not the human's, so they need no re-gate.

## Suggestions, none blocking

- **S1.** One test in `App.nameInFile.test.tsx`: open the seam file, then a file with nothing renamed, and see no note in the Feature tab and the Table's heads.
- **S2.** Run clippy once over the kernel's tests, since the generator test came after the last run. I found no clippy step in the workflow files.
- **S3.** Walkthrough row AM1 does not visit the list under Declare an identity column, and it reads only the Feature tab and the heads for the long names. W6 holds the first.

## Nit

- `attributesSection` in `FeatureTab.tsx`: the body of the new `map` callback is not indented one step further.

# What goes to the advisor

1. C1: the sentence of item 109, with the words above.
2. The answers to (a) and (b) of check 4. For (b), the user is shown a database's raw text that does not name the cause, so the proposed node `a-file-with-an-empty-column-name-beside-a-column-called-c2-does-not-open` is graded again.

Nothing goes to the human.

# Departures from the brief

- Before my first run, several read-only commands of mine began with `cd` into the checkout or the main copy, outside a hold line. They wrote nothing.
- The restore after the base run used the brief's form of command in a loop over the twelve paths, and not one written command each.
- The mutations were applied by a small script of mine that replaces one counted anchor, called from one script file.

# My scripts

All stand in `D:/wt-data/names3-bgate-1224/r`; the files on disk are the ones that ran.

**r-02-bounds.mjs**, sha256 34a0cac0dd1c317b6ccf36337c05440ff10ab1801704ec8c16e2a0159a151ea9
```js
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";

const TREE = "D:/wt/names3-build-1224";
const MAIN = "D:/wt/read-main-90392cdf";
const BASE = "c404ae812b8042bcc3ae33245c4949116c408906";
const HEAD = "f764e991d5f0b57b1b9d76547162db90453a6bc6";
const git = (...args) => execFileSync("git", ["-C", TREE, ...args], { maxBuffer: 1 << 28 });
const at = (rev, path) => git("show", `${rev}:${path}`);
const sha = (b) => createHash("sha256").update(b).digest("hex");
let bad = 0;
const check = (what, ok, detail = "") => {
  if (!ok) bad += 1;
  console.log(`${ok ? "OK  " : "FAIL"} ${what}${detail === "" ? "" : ` -- ${detail}`}`);
};
const countOf = (buffer, needle) => {
  let n = 0;
  for (let i = buffer.indexOf(needle); i !== -1; i = buffer.indexOf(needle, i + 1)) n += 1;
  return n;
};

// 1. Files and lines against section 7.
const S = "frontends/shell/src/";
const D = "protocol/skp/tests/data/";
const groups = {
  product: { files: 17, lines: 216, paths: ["engine/src/dataset.rs", "protocol/skp/src/v0/commands.rs", "protocol/skp/src/v0/mod.rs", "kernel/src/skp.rs", `${S}attributes/fileName.ts`, `${S}skp/types.ts`, `${S}feature/FeatureTab.tsx`, `${S}table/TableGrid.tsx`, `${S}table/TableTab.tsx`, `${S}command/CommandBar.tsx`, `${S}command/fieldCompletion.ts`, `${S}style/StylePanel.tsx`, `${S}admission/DescribeSummary.tsx`, `${S}admission/IdentityDeclarationForm.tsx`, `${S}admission/AdmissionPanel.tsx`, `${S}App.tsx`, `${S}styles.css`] },
  tests: { files: 13, lines: 700, paths: ["engine/tests/name_in_file.rs", "kernel/tests/name_in_file_skp.rs", "protocol/skp/tests/fixtures.rs", "kernel/tests/manual_walkthrough_fixtures.rs", `${D}v0-describe-response.json`, `${D}v0-describe-response-caller-asserted.json`, `${D}v0-describe-response-session-ordinal.json`, `${D}v0-describe-response-session-ordinal-set-aside.json`, `${D}v0-describe-response-renamed-columns.json`, `${S}attributes/fileName.test.ts`, `${S}App.nameInFile.test.tsx`, `${S}admission/DescribeSummary.test.tsx`, `${S}skp/__tests__/fixtures.test.ts`] },
  literal: { files: 21, lines: 272, paths: ["protocol/skp/SKP-V0.md", "protocol/skp/tests/conformance/README.md", "protocol/skp/tests/conformance/fixtures/refusals-any-layer.json", "protocol/skp/tests/conformance/fixtures/refusals-at-deserialize.json", "protocol/skp/tests/conformance/fixtures/requests-accept.json", ...["v0-cancel-request", "v0-close_dataset-request", "v0-describe-request", "v0-open_dataset-request-set-aside", "v0-open_dataset-request-with-crs_assertion-and-identity", "v0-open_dataset-request", "v0-record_step-request-filter-apply", "v0-record_step-request-style-set-fill-match", "v0-record_step-request-style-set", "v0-viewport_query-request-with-columns", "v0-viewport_query-request-with-filter", "v0-viewport_query-request"].map((n) => `${D}${n}.json`), `${S}admission/RefusalBlock.test.tsx`, `${S}admission/admitDataset.test.ts`, `${S}project/saveProject.test.ts`, `${S}skp/client.test.ts`] },
  documents: { files: 5, lines: 75, paths: ["KNOWN-LIMITATIONS.md", "engine/README.md", "kernel/README.md", "docs/adr/ADR-023-attribute-projection-on-viewport-query.md", "frontends/shell/MANUAL-WALKTHROUGH.md"] },
};
const stat = new Map(git("diff", "--numstat", `${BASE}...${HEAD}`).toString().trim().split("\n").map((l) => { const [a, d, p] = l.split("\t"); return [p, [Number(a), Number(d)]]; }));
const seen = new Set();
let whole = 0;
for (const [name, g] of Object.entries(groups)) {
  const present = g.paths.filter((p) => stat.has(p));
  const lines = present.reduce((n, p) => n + stat.get(p)[0] + stat.get(p)[1], 0);
  present.forEach((p) => seen.add(p));
  whole += lines;
  console.log(`     group ${name}: ${present.length} files of ${g.files}, ${lines} lines of ${g.lines}, table paths absent from the diff: ${g.paths.filter((p) => !stat.has(p)).join(" ") || "none"}`);
  check(`group ${name}: files within the ceiling`, present.length <= g.files);
  check(`group ${name}: lines within the ceiling`, lines <= g.lines, lines > g.lines ? `over by ${lines - g.lines}` : "");
}
const outside = [...stat.keys()].filter((p) => !seen.has(p));
const outsideLines = outside.reduce((n, p) => n + stat.get(p)[0] + stat.get(p)[1], 0);
whole += outsideLines;
console.log(`     outside the table: ${outside.join(" ") || "none"}, ${outsideLines} lines`);
check("the only file outside the table is engine/src/fixture.rs (ADV-2026-12-24-03 item 1)", outside.join() === "engine/src/fixture.rs");
check("the whole within 56 files and 1265 lines", stat.size <= 56 && whole <= 1265, `${stat.size} files, ${whole} lines`);

// 2. The ruled texts.
const directives = readdirSync(`${MAIN}/state/directives`);
const directive = (start) => readFileSync(`${MAIN}/state/directives/${directives.find((f) => f.startsWith(start))}`);
const FENCE = "`".repeat(3);
const fences = (buffer) => buffer.toString("utf8").split(`\n${FENCE}\n`).filter((_, i) => i % 2 === 1);
const seven = fences(directive("2026-12-23-advisor-ruling-adv-2026-12-23-07-"));
const eleven = fences(directive("2026-12-23-advisor-ruling-adv-2026-12-23-11-"));
const [strings, note] = seven;
const limitation = eleven[0];
check("the fence of the strings is the ruled one", Buffer.byteLength(strings) === 257 && sha(strings) === "6153f0f7a77f5892df4ab4a4e60ee6965411da89536c4abf781fc9ae325ff8c8");
check("the fence of the note is the ruled one", Buffer.byteLength(note) === 858 && sha(note) === "3058aff1fd0f8170c361c21d510d5a48ca5dc6b52f452a6196f20c0bf8fc72f0");
check("the fence of the limitation is the ruled one", Buffer.byteLength(limitation) === 2302 && sha(limitation) === "6fbd9244b41a73767d469bf41137b972cd493a68108f92f5c5b229f77fd73322");
const code = at(HEAD, `${S}attributes/fileName.ts`).toString("utf8");
const constant = (name) => {
  const found = [...code.matchAll(new RegExp(`^const ${name} = (.+?)( as const)?;$`, "gm"))];
  return found.length === 1 ? JSON.parse(found[0][1]) : null;
};
const [S1, S2, S3, S4, S5, ENTRY] = ["S1", "S2", "S3", "S4", "S5", "ENTRY"].map(constant);
const ruled = strings.split("\n");
const entry = `${ENTRY[0]}<shown>${ENTRY[1]}<S-1 or S-2>`;
const further = ruled[3].slice(ruled[3].indexOf("<S-1 or S-2>") + "<S-1 or S-2>".length, -1);
check("S-1 as the code composes it", `${S1[0]}<name>${S1[1]}` === ruled[0]);
check("S-2 as the code holds it", S2 === ruled[1]);
check("S-3 as the code composes it", `${S3[0]}${entry}${S3[1]}` === ruled[2]);
check("S-4 as the code composes it, with the fence's sign for further entries", `<n>${S4[0]}${entry}${further}${S4[1]}` === ruled[3], JSON.stringify(further));
check("S-5 as the code composes it", `${S5[0]}<m>${S5[1]}` === ruled[4]);
const productShell = git("ls-tree", "-r", "--name-only", HEAD, S).toString().trim().split("\n").filter((p) => /\.(ts|tsx)$/.test(p) && !/\.test\.tsx?$/.test(p));
for (const [name, text] of [["S-1", S1[0]], ["S-2", S2], ["S-3", S3[0]], ["S-4", S4[0]]]) {
  const holders = productShell.filter((p) => countOf(at(HEAD, p), Buffer.from(text)) > 0);
  check(`${name}: once in the shell's product code`, holders.length === 1 && countOf(at(HEAD, holders[0]), Buffer.from(text)) === 1, holders.join(" "));
}
const adr = at(HEAD, "docs/adr/ADR-023-attribute-projection-on-viewport-query.md");
const adrBase = at(BASE, "docs/adr/ADR-023-attribute-projection-on-viewport-query.md");
check("the note stands once, at the end of ADR-023", countOf(adr, Buffer.from(note)) === 1 && adr.subarray(adr.length - 859).equals(Buffer.from(`${note}\n`)));
check("ADR-023 only grew at its end", adr.subarray(0, adrBase.length).equals(adrBase));
const kl = at(HEAD, "KNOWN-LIMITATIONS.md");
const klBase = at(BASE, "KNOWN-LIMITATIONS.md");
const klMain = readFileSync(`${MAIN}/KNOWN-LIMITATIONS.md`);
check("the limitation stands once", countOf(kl, Buffer.from(limitation)) === 1);
const numbers = (b) => [...b.toString("utf8").matchAll(/^(\d+)\. /gm)].map((m) => Number(m[1]));
check("its number is the next free one on main", kl.toString("utf8").includes(`\n${Math.max(...numbers(klMain)) + 1}. ${limitation}\n`), `main's highest ${Math.max(...numbers(klMain))}`);
check("KNOWN-LIMITATIONS.md only grew at its end", kl.subarray(0, klBase.length).equals(klBase));

// 3. Existing tests.
const isTest = (p) => /\.test\.tsx?$/.test(p) || /(^|\/)tests\//.test(p);
const inBase = new Set(git("ls-tree", "-r", "--name-only", BASE).toString().trim().split("\n"));
for (const p of [...stat.keys()].filter((q) => isTest(q) && inBase.has(q) && /\.(rs|ts|tsx)$/.test(q) && stat.get(q)[1] > 0)) {
  const removed = git("diff", "-U0", `${BASE}...${HEAD}`, "--", p).toString().split("\n").filter((l) => l.startsWith("-") && !l.startsWith("---"));
  const other = removed.filter((l) => !/skp[/_]0[._](18|19|20)/.test(l));
  console.log(`     existing test ${p}: ${removed.length} lines taken out, without the literal: ${other.length === 0 ? "none" : other.join(" | ")}`);
}
const step = (text) => text.replaceAll("skp/0.20", "skp/0.21").replaceAll("skp_0_20", "skp_0_21").replaceAll("skp/0.19", "skp/0.20").replaceAll("skp_0_19", "skp_0_20");
const literalOnly = groups.literal.paths.slice(2);
const moved = literalOnly.filter((p) => step(at(BASE, p).toString("latin1")) !== at(HEAD, p).toString("latin1"));
check(`${literalOnly.length} literal files differ from the base by the literal alone`, moved.length === 0, moved.join(" "));
const added = git("diff", "-U0", `${BASE}...${HEAD}`).toString().split("\n").filter((l) => l.startsWith("+") && !l.startsWith("+++"));
const skips = added.filter((l) => /\b(it|test|describe)\.(skip|todo|fails|only)\b|\b(xit|xdescribe)\(/.test(l));
check("no skip, todo, fails or only added", skips.length === 0, skips.join(" | "));
const ignores = added.filter((l) => /#\[ignore|cfg_attr\(.*ignore/.test(l));
console.log(`     ignore lines added: ${ignores.length}: ${ignores.join(" | ")}`);
const generator = at(BASE, "kernel/tests/manual_walkthrough_fixtures.rs").toString("utf8");
const testsThere = (generator.match(/^#\[test\]/gm) ?? []).length;
const ignoredThere = (generator.match(/^#\[ignore/gm) ?? []).length;
check("the ignore lines added are the fixture generator's one, in a file whose tests are ignored generators", ignores.length === 1 && /generates real files for the manual walkthrough/.test(ignores[0]), `on the base ${ignoredThere} of ${testsThere} tests there are ignored`);
const barred = [...stat.keys()].filter((p) => /(^|\/)capabilities\/|package-lock\.json$|Cargo\.lock$|Cargo\.toml$|^\.github\/|^protocol\/data-plane\//.test(p));
check("no capabilities, lockfile, Cargo.toml, workflow or data-plane file", barred.length === 0, barred.join(" "));

// 4. The literal.
const literalOf = (b) => /SKP_VERSION(?:: &str)? = "(skp\/0\.\d+)"/.exec(b.toString("utf8"))?.[1];
const onMain = literalOf(readFileSync(`${MAIN}/protocol/skp/src/v0/mod.rs`));
const rust = literalOf(at(HEAD, "protocol/skp/src/v0/mod.rs"));
const typescript = literalOf(at(HEAD, `${S}skp/types.ts`));
const next = `skp/0.${Number(onMain.split(".")[1]) + 1}`;
check("the literal is the next after main's, the same in Rust and TypeScript", rust === next && typescript === next, `main ${onMain}, Rust ${rust}, TypeScript ${typescript}`);
let left = "";
try { left = git("grep", "-n", "-F", "skp/0.19", HEAD, "--", "protocol", "kernel", "engine", "renderer", "frontends", "scripts").toString(); } catch (e) { if (e.status !== 1) throw e; }
console.log("     lines that still name skp/0.19 in the code folders:");
for (const l of left.trim().split("\n").filter(Boolean)) console.log(`       ${l.replace(`${HEAD}:`, "").slice(0, 170)}`);
const live = left.split("\n").filter((l) => /\.(json|ts|tsx|rs|mjs)[:]/.test(l)).filter((l) => !/:\s*(\/\/|\*|\/\*)/.test(l.replace(/^[^:]*:[^:]*:\d+/, "")));
check("no code or fixture line outside a comment holds the old literal", live.length === 0, live.join(" | ").slice(0, 500));

// 5. The new fixture's other blocks, and the four replies.
const json = (rev, name) => JSON.parse(at(rev, `${D}${name}.json`).toString("utf8"));
const { schema: seam, ...rest } = json(HEAD, "v0-describe-response-renamed-columns");
const { schema: plain, ...restPlain } = json(HEAD, "v0-describe-response");
check("the new fixture's other blocks are those of v0-describe-response.json", JSON.stringify(rest) === JSON.stringify(restPlain));
let rows = 0;
for (const name of ["v0-describe-response", "v0-describe-response-caller-asserted", "v0-describe-response-session-ordinal", "v0-describe-response-session-ordinal-set-aside"]) {
  const now = json(HEAD, name);
  const before = json(BASE, name);
  rows += now.schema.length;
  const same = JSON.stringify({ ...now, schema: now.schema.map(({ name_in_file, ...r }) => r) }) === JSON.stringify(before) && now.schema.every((r) => r.name_in_file === null);
  check(`${name}: the key as null on each row and nothing else`, same);
}
check("the four replies have nine rows", rows === 9, String(rows));
console.log(`     seam fixture rows ${seam.length}, plain ${plain.length}`);
const mainMoved = execFileSync("git", ["-C", MAIN, "diff", "--name-only", BASE, "HEAD"], { maxBuffer: 1 << 28 }).toString().trim().split("\n").filter((p) => stat.has(p));
check("no file of the piece has changed on main since the base", mainMoved.length === 0, mainMoved.join(" "));
console.log(bad === 0 ? "BOUNDS OK" : `BOUNDS FAIL ${bad}`);
process.exit(bad === 0 ? 0 : 1);
```

**r-08-base-set.mjs**, sha256 1e57cdf77000821ac0e94b6583c8c2a674b5d670d6bdb43e9999444600c9e0a2
```js
import { readFileSync } from "node:fs";
const log = readFileSync("D:/wt-data/names3-bgate-1224/r/r-07-shell-base.log", "utf8");
const lines = [...new Set(log.split("\n").filter((l) => /^\s*[✓×] /.test(l)))];
const failed = lines.filter((l) => /^\s*×/.test(l));
const passed = lines.filter((l) => /^\s*✓/.test(l));
const idOf = (l) => (/> (W\d)/.exec(l)?.[1] ?? (/shared fixtures/.test(l) ? "fixtures" : "other"));
// Section 4's column: red for W1 to W7, green for W8 and W9. W7's file with no renamed column is the state of the base.
const expected = new Map([["W1", "red"], ["W2", "red"], ["W3", "red"], ["W4", "red"], ["W5", "red"], ["W6", "red"], ["W7", "red"], ["W8", "green"], ["W9", "green"]]);
for (const [id, want] of expected) {
  const red = failed.filter((l) => idOf(l) === id).length;
  const green = passed.filter((l) => idOf(l) === id).length;
  const got = red > 0 ? "red" : green > 0 ? "green" : "absent";
  console.log(`${got === want ? "AS NAMED" : "DIFFERS "} ${id}: want ${want}, got ${got} (${red} red, ${green} green)`);
}
for (const l of failed) console.log("RED ", l.trim().slice(0, 330));
for (const l of passed.filter((x) => idOf(x) !== "fixtures" && idOf(x) !== "other")) console.log("GREEN", l.trim().slice(0, 300));
console.log(`others red: ${failed.filter((l) => ["fixtures", "other"].includes(idOf(l))).length}`);
for (const l of new Set(log.split("\n").filter((x) => /AssertionError|TypeError|Error:/.test(x)))) console.log("MSG ", l.trim().slice(0, 260));
console.log(log.split("\n").slice(-6).join("\n"));
```

**r-09-sub.mjs**, sha256 56ed7e5de7e7fe67a706388a3ce20aa61b438276b741e1bae32aff350778ad62
```js
import { readFileSync, writeFileSync } from "node:fs";
const [file, before, after] = process.argv.slice(2);
const text = readFileSync(file, "utf8");
const n = text.split(before).length - 1;
if (n !== 1) { console.log(`ANCHOR ${n} times in ${file}`); process.exit(3); }
writeFileSync(file, text.replace(before, () => after));
```

**r-09-mutations.sh**, sha256 0110c191d12ef6420840177be2391440acb63c2bf862d888c0b5b2bc6c645f0b
```sh
T=D:/wt/names3-build-1224
R=D:/wt-data/names3-bgate-1224/r
S=frontends/shell/src
export TMP=D:/wt-data/names3-bgate-1224/tmp TEMP=D:/wt-data/names3-bgate-1224/tmp CARGO_TARGET_DIR=D:/wt-targets/names3-build-1224 CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16

change() {
  echo "################ $1"
  echo "anchor count: $(grep -c -F -- "$3" "$T/$2")"
  node "$R/r-09-sub.mjs" "$T/$2" "$3" "$4" || return 1
  git -C "$T" diff -U0 | cat
}
restore() {
  git -C "$T" show "HEAD:$1" > "$T/$1"
  echo "porcelain lines after the restore: $(git -C "$T" status --porcelain | wc -l)"
  git -C "$T" diff --exit-code HEAD > /dev/null
  local d=$?
  echo "diff --exit-code HEAD: $d"
  if [ "$d" -ne 0 ]; then echo "RESTORE FAILED"; exit 7; fi
}
rust() {
  echo "-- cargo test $*"
  (cd "$T" && timeout 5400 cargo test --locked "$@") > "$R/r-09-last-$N.log" 2>&1
  local rc=$?
  grep -E '^test .*FAILED|^test result|^error' "$R/r-09-last-$N.log"
  echo "rc=$rc"
  N=$((N + 1))
}
shell() {
  (cd "$T/frontends/shell" && timeout 1200 npx vitest run src/attributes/fileName.test.ts src/admission/DescribeSummary.test.tsx src/App.nameInFile.test.tsx src/skp/__tests__/fixtures.test.ts --reporter=verbose) > "$R/r-09-last-$N.log" 2>&1
  local rc=$?
  grep -E '^ +×|AssertionError|^ +Tests ' "$R/r-09-last-$N.log" | sort -u | cut -c1-330
  echo "rc=$rc"
  N=$((N + 1))
}
N=10

F=engine/src/dataset.rs
A='(own.name != *shown.name()).then(|| own.name.clone())'
change M2 $F "$A" '(!file.children.iter().any(|c| c.name == *shown.name())).then(|| own.name.clone())' && { rust -p spatial-engine --test name_in_file; rust -p spatial-kernel --test name_in_file_skp; }
restore $F
change M3 $F "$A" '(own.name != *shown.name() && !own.name.is_empty()).then(|| own.name.clone())' && { rust -p spatial-engine --test name_in_file; rust -p spatial-kernel --test name_in_file_skp; }
restore $F

F=protocol/skp/src/v0/commands.rs
change M4 $F '    pub name_in_file: Option<String>,' '    #[serde(skip_serializing_if = "Option::is_none")] pub name_in_file: Option<String>,' && { rust -p spatial-skp --test fixtures; rust -p spatial-kernel --test name_in_file_skp; }
restore $F

F=engine/src/stream.rs
change M16 $F '        crate::attributes::admit_projection(' '        let names: &[String] = &names.iter().map(|n| (0..self.file_schema().fields().len()).find(|&i| self.name_in_file(i) == Some(n.as_str())).map_or_else(|| n.clone(), |i| self.file_schema().field(i).name().clone())).collect::<Vec<_>>(); crate::attributes::admit_projection(' && { rust -p spatial-engine --test name_in_file; rust -p spatial-engine --test b1_projection_hostile_names; }
restore $F

F=$S/attributes/fileName.ts
change M6 $F 'if (nameInFile === null || nameInFile === undefined) return null;' 'if (!nameInFile) return null;' && shell
restore $F

F=$S/feature/FeatureTab.tsx
change M8 $F '${summary.notProjected.join(", ")}' '${summary.notProjected.map((n) => (n === "S_1" ? `${n} (in the file: \`S\`)` : n)).join(", ")}' && shell
restore $F

F=$S/admission/AdmissionPanel.tsx
change M13 $F 'fileNames={state.kind === "admitted" ? fileNamesOf(state.admitted.describe) : null}' 'fileNames={null}' && shell
restore $F
change M17 $F 'candidateColumns={splitCandidateColumns(' 'fileNames={new Map([["name_1", "name"], ["CELL_1", "CELL"]])} candidateColumns={splitCandidateColumns(' && shell
restore $F

F=$S/command/CommandBar.tsx
change M18-place-4 $F '{noteOf(fields?.fileNames, option.name) !== null && (' '{true && (' && shell
restore $F
F=$S/admission/IdentityDeclarationForm.tsx
change M18-place-6 $F '{noteOf(fileNames, column) !== null && (' '{true && (' && shell
restore $F
echo "ALL DONE"
```

# Files read

- **Main, whole:** the form with its Amendments 1 and 2; the rulings ADV-2026-12-23-02, -07, -11, -40, ADV-2026-12-22-15, -29, -32 and ADV-2026-12-24-03; the human's message of 2026-12-17; AUTONOMY section 31.
- **Main, in part:** the human's directive of 2026-10-23 (the covering-case paragraph); the joined list and the reviewer's narrow read (long lines cut); the two form gates' reports (verdicts, headings and finding lines).
- **The piece, whole:** its diff apart from the literal's mechanical JSON lines; `engine/tests/name_in_file.rs`; `App.nameInFile.test.tsx`; `RefusalBlock.tsx`.
- **The piece, in part:** `engine/src/dataset.rs`, `stream.rs`, `lib.rs`, the engine's, kernel's and Tauri crate's Cargo files, `kernel/src/skp.rs`, `protocol/skp/src/v0`, SKP-V0.md, `App.tsx`, the shell files of section 7, `styles.css`, KNOWN-LIMITATIONS items 46, 53, 59, 66 and 109, ADR-023, the walkthrough's Part AM, the workflow files (by search).
- **Leads:** both workers' reports; from `names3-build-1224/w`, the logs, diffs and scripts named in check 6.

# The end state

The floor script, start and end, exit code 0 each time:
```
/c above floor
/d above floor
```
Final porcelain of `D:/wt/names3-build-1224`: 0 lines. `diff --exit-code HEAD`: 0. HEAD f764e991d5f0b57b1b9d76547162db90453a6bc6. No log is over 20 MB, every hold was released, and nothing of mine still runs.

REPORT PATH: state/consults/gates/2026-12-24-the-files-own-name-beside-the-shown-one-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian, whole, as it arrived (43886 bytes, sha256 e9b8bb0237762369bb79e9dbfb0db10a2588cae486749c726b80db1127736b8c). The four scripts at its end were put in from the files of the folder it names, each equal to the hash the report states.*
