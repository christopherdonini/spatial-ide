VERDICT: FAIL — the file's own name at 4061fdb83, narrow read; the build gate's FAIL open (on one sentence of item 109, exact words given below; no code or test finding, no re-gate needed); files changed as ruled yes; clauses untrue 1; the sentence on item 53 true; W-2, W-3, W-4, D4 true; W10 green yes, red under its mutation yes; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/the-files-own-name-beside-the-shown-one @ 4061fdb835e9cad79b1d62516af04e4937f52626, the two commits after f764e991d5f0b57b1b9d76547162db90453a6bc6.

**How to read the verdict**
- The clause the first gate failed (C1) is cured.
- What blocks is one new sentence, on the file with `C2`. It says more than was run, and row 14 of the piece's own test speaks against it.
- **I did not see this fail in a run.** It follows from two rows that did run.
- The wording is the advisor's, not the human's. By `governance/AUTONOMY.md` §31 the worker applies my words, the PR body lists them, and nobody reads again.
- My words stay true even if my inference is wrong.

# 1. Nothing else changed

`node D:/wt-data/names3-words-1224/r/check1.mjs > .../r-04-check1.txt 2>&1`, run once, **exit code 1**. It printed 19 PASS lines and 2 FAIL lines. Both FAIL lines are wrong expectations of mine. I did not edit the script or run it again.

| Line of the output | Result |
|---|---|
| HEAD of the checkout | PASS |
| the files of OLD..HEAD are the five the ruling allows; no product file | PASS |
| the ruling's sha256; 8 fences in it | PASS, PASS |
| item 109's New once; its Old 0 times | PASS, PASS |
| the paragraph whole, after its four spaces, as one line, once | PASS |
| **the paragraph's hash with its last newline** | **FAIL**: got a1004e69..., want e69a1ac6... |
| the comment's New once, and at its line's end | PASS, PASS |
| W-2, W-3, W-4 once each | PASS, PASS, PASS |
| KNOWN-LIMITATIONS.md, README.md, MANUAL-WALKTHROUGH.md, SKP-V0.md, each undone, equal OLD byte for byte | PASS, 4 times |
| six D4 sentences compare `skp/0.20`; six lists end with it | PASS, PASS |
| **sentences that still compare another literal** | **FAIL**: got 2, want 0 |
| the test file without W10 and the helper's two parameters equals OLD | PASS |
| the two describe fixtures: same keys; only `schema` differs | PASS, PASS |

**The first FAIL.** The ruling hashes its fences without the last newline, and I had added one. A second script, `check2.mjs`, asks the right question. Exit code 0: all eight fences have the bytes and the sha256 the ruling states, the paragraph's 2576 bytes among them. With the line above, the paragraph in the file is the ruled one.

**The second FAIL.** These are the sentences of SKP-V0.md sections 7.1 and 9.1. Both are older than this piece and both are answered in the file itself. See check 4.

# 2. Item 109, every clause of the New

| Clause | True | Read from |
|---|---|---|
| in a file that opens, two equal names, two that differ in the case of A to Z, or an empty name: one or more columns under another name | yes | `each_column_not_shown_under_its_own_name_carries_the_files_name` in engine/tests/name_in_file.rs, rows 1 to 4, 6 and 14 |
| Not every such file opens | yes | row 7 of that test; `check_geometry_column` and `judge_covering` in engine/src/dataset.rs |
| Item 53 says when one is refused for a name in its `geo` metadata | **yes** | below |
| **A file whose third column has an empty name and whose fourth is called `C2` is refused too** | **not of every such file** | finding C2, below |
| The app then shows the database's own message | yes, by reading | below |
| which says that `C2` is a duplicate column name | yes | row 7 asserts it; the message whole, below |
| and does not say that a column's name in the file is empty | yes | the message whole, below. No test asserts it |

**The sentence on item 53.**
- Item 53 names both kinds of name: a `covering.bbox` path and `geo.primary_column`.
- It says when each refuses: more than one match with the case of A to Z ignored, or a match read under another name.
- The engine does that. In `check_geometry_column`, `case_matches` above one refuses, and so does a resident name that differs. `field_path_exists` gives `Ambiguous` and `Misbound`, which `judge_covering` refuses.
- An empty name in the metadata falls under the second kind. Item 53 also covers two equal names, by its example of two columns both named `geometry`.
- The sentence does not say that item 53 lists every refusal, and it need not.

**From the engine's error to the screen.**
1. `probe_schema` makes `EngineError::Source`, whose text gets `source: ` before it.
2. `error_of` in kernel/src/skp.rs takes that text whole, with the code `engine.source` and no fields.
3. `formatRefusal` does not change it.
4. `AdmissionPanel` gives it to `RefusalBlock`, which draws the code and then the message in one paragraph. No style cuts it.
5. `refusalGuidance` has nothing for this code.

**The message whole,** byte-copied from the first reviewer's report, check 4 (b), which copied it from the worker's log `w-14-row7.log`. I did not open that log; it is outside this read.

```
source: schema probe: Binder Error: table "read_parquet" has duplicate column name "C2"

LINE 1: SELECT * FROM read_parquet(?, hive_partitioning = 0) LIMIT 0
                      ^
```

Nothing in it speaks of an empty name.

**The rest of the paragraph.** The change made no clause untrue.
- "In a file with the columns `name`, `name` and `name_1`" is a file that opens (row 3).
- "Beside such a shown name" now follows the sentences on refused files. "Such" still finds its noun in the example just before it.
- The sentence on the identity list of a refused file, and the last sentence on `ID` and `id`, do not lean on the changed words.

# 3. The comment's end

| Clause | True |
|---|---|
| the sentences on a file that does not open were ruled in ADV-2026-12-24-08 | yes |
| the refusal was seen in a run of the engine, row 7 | yes. Row 7 writes `id`, `geometry`, an empty name, `C2`, calls `Dataset::open`, and asserts an error that holds `duplicate column name "C2"` |
| that the app shows the message whole was read in the code | yes, and I read the same |
| the app was not run on such a file | nothing in the repository's e2e folder or the reports I read shows such a run |
| another place than the third was not run | yes, for the refusal. Empty names stand at other places in row 14 and in the seam file, but with no column of the colliding name beside them |
| an own name that differs from the given one only in case was not run | yes. My search of the engine, kernel, protocol and shell tests finds no file with a column `c2` beside an empty name |

# 4. W-2, W-3, W-4 and D4

- **W-2: true.** I counted the conformance fixtures by wire type. They hold 12 rows of `describe.request` (9, 2 and 1) and none of a describe response.
- **W-3: true.** The two fixtures have the same 13 keys and only `schema` differs. The first gate read that `kernel/tests/name_in_file_skp.rs` holds the host to that schema.
- **W-4: true, by the styles; not seen in an app.**
  - The generator `generate_the_names_seam_and_long_names_fixtures` writes two columns of one long name joined by underscores.
  - `.file-name-note` has `overflow-wrap: anywhere`, so the text in brackets wraps.
  - `.feature-attribute-name` has no such rule and sits in a column of at most 8rem. The piece did not change that rule, so "as before" holds.
  - `.table-grid-cell` has `nowrap` and an ellipsis, and the note stands inside that cell, so the whole is cut.
- **D4: true, six of six.** `SKP_VERSION` is `skp/0.20`, and `check_version` in kernel/src/skp.rs compares it plainly. The section 8 entry for `skp/0.20` says that unknown fields stay refused in both directions.
- **Is another sentence of SKP-V0.md wrong in the same way? No.** Sections 7.1 and 9.1 still read "is now compared against" `skp/0.1` and `skp/0.6`. The dated notes under each, of 2026-10-11, say that the literal has been bumped since and that section 4 item 3 states the current one. That item says `skp/0.20`. Nothing is owed.

# 5. The test W10

**By reading**
- **It runs the real `App`.** The transport, the stream managers, the canvas and the export panel are stand-ins. The Feature tab, the table, the decoding and the lookup are real.
- **Its setup proves the first file's notes.** It asserts 4 notes in the Feature tab and all seven heads whole, with their notes.
- **The second file holds the same shown names.** It is the same wire schema with every `name_in_file` null, over the same columns. A stale lookup would therefore find its keys and draw notes.
- **It is a second open.** The path was opened twice, and the table reads from the second stream, `st_t2`.

**The runs,** in one shared hold, by `run-w10.sh` below; the script's exit code was 0.

| Run | Exit code | Result |
|---|---|---|
| the file at HEAD, `r-01-green.log` | 0 | 8 passed |
| the mutation, applied once and on `fileNames` only | | the anchored text stood once |
| the file under it, `r-02-mutated.log` | 1 | 1 failed, 7 passed |
| the restore | 0 | porcelain 0 lines |

The changed line, from my own diff:

```
-  const fileNames = useMemo(() => (admitted === null ? null : fileNamesOf(admitted.describe)), [admitted]);
+  const fileNames = useMemo(() => (admitted === null ? null : fileNamesOf(admitted.describe)), [admitted === null]);
```

The failure:

```
AssertionError: second file: the names shown are the names alone: expected [ 'name', …(5) ] to deeply equal [ 'name', 'name_1', 'name_1_1', …(3) ]
```

- **It is red for the right reason:** an assertion on the second file, after both setup assertions passed.
- **No other named test turns red.** W2 to W6, W8 and W9 stay green, so W10 is the only test in this file that holds the refresh.
- **One limit.** The run stops at the Feature tab's assertion, so the assertions on the second file's heads were not seen red. Both places take the one `fileNames`, so I ask for nothing.

# 6. The worker's runs, from their logs

| Run | Log | Exit code read there |
|---|---|---|
| the one file, at the test commit and at HEAD | w-01-one.log, w-09-one.log | 0, 0; 8 passed each |
| the whole shell suite | w-02-whole.log | 0; 149 files, 1836 passed, 1 expected fail |
| the typecheck | w-03-tsc.log | 0 |
| the mutation | w-04-mut.log | 1; the same assertion as mine |
| verify-mutation | w-08-vm.log | 0; 21 new tests, W10 among them |
| verify-cites | w-10-cites.log | 0, **but it read one file of four** |

- **verify-cites.** The script passed `--files` four times, and the tool keeps only the last. The log says "across 1 file(s)", which is the walkthrough. KNOWN-LIMITATIONS.md, SKP-V0.md and the conformance README were not read.
- I searched the added lines of the whole diff for a path with a line number and found none, so these two commits add nothing for that check to fail on. See D1.
- The whole suite and the typecheck ran at the test commit, before the words commit. That commit changed no code, only one comment line in the test file.

# 7. Posture

Posture (a): changes nothing. No product line changed. No new text from a file is drawn (docs/09).

Posture (b): changes nothing. No ticket, origin or stream is touched (ADR-019, ADR-020).

Posture (c): changes nothing. No call of the page, command or file under capabilities/ is touched.

# Findings

## Correctness

**C2. BLOCKS until the words land. KNOWN-LIMITATIONS item 109, the sentence on the file with `C2`.**

- **The claim** covers every file whose third column has an empty name and whose fourth is called `C2`. One such file was run, with the columns `id`, `geometry`, an empty name, `C2`.
- **What speaks against it.** Row 14 of the same test has two empty names, and the app reads the second as `_1`, not as `C` and its number. So where an earlier column's name is empty too, the third column would become `_1`. `C2` would then be free, and I expect the file to open.
- **Example:** an empty name, `geometry`, an empty name, `C2`.
- **How sure:** inferred from rows 7 and 14, not run.
- **Why it blocks:** it is a claim of a limit that the evidence does not carry, and opening a file is ordinary use. It needs no timing, no dev switch and no instrumented build. The file is very rare and nothing wrong is shown for it, so the harm is small. §31 has no exception for rarity.

OLD (91 bytes, sha256 aeed3ca88fd7110f2544ff8c166b2844f06cd06e60b518220d085d118a589c46; it stands once):
```
A file whose third column has an empty name and whose fourth is called `C2` is refused too.
```
NEW (108 bytes, sha256 a4f3ec1afe1fe02f18f69df1aec89e1cb9cc82459340a6a5c23410ab52d5fcf1):
```
A file whose third column is its only one with an empty name and whose fourth is called `C2` is refused too.
```

| Clause of NEW | Held by |
|---|---|
| the third column is the only one with an empty name | it is read as `C2`: row 6, and case c07 in engine/tests/b1_projection_hostile_names.rs |
| the fourth is called `C2`; refused | row 7 |
| too | item 53's refusals, in the sentence before it |

For the merge check, both hashed as the ruling hashes, without the last newline:
- the five sentences with it: 558 bytes, sha256 c7b3e13eabd01c6e23eb1f34dc3af97e895d35643c6f7b918314c9be2ce219c9;
- the paragraph with it: 2593 bytes, sha256 8becfa1125cbe9f761e9c0f8de01b87cbc3f950df6370413dcadbceb9a278a8f.

The item's comment needs no change.

## Evidence

None blocks.

## Architecture

None.

## Documentation, to be put right before the merge

- **D1.** The closing amendment should not cite `w-10-cites.log` for four files. Either run verify-cites with no `--files`, or cite the CI run that reads the whole tree.
- **D2.** The head comment of `App.nameInFile.test.tsx` says that the file holds W2 to W6, W8 and W9. It now holds W10 too. Words: "W2 to W6 and W8 to W10".

## Nit

- The label M20 now names two mutations of this piece: W10's, and the fixture generator's in `kernel/tests/manual_walkthrough_fixtures.rs`. The closing amendment should tell them apart by test name.

# What goes to the advisor

1. C2: the sentence is the advisor's. My words apply without a re-gate.
2. If a proof is wanted, one more row in the engine test would settle it: the existing helper with an empty first name and the columns of row 7. I do not ask for it, since the new words are true either way.
3. For the node of ruling item 5: by the same inference, whether such a file opens depends on another empty name before it. That belongs to that piece's first question.

Nothing goes to the human.

# My scripts

All in `D:/wt-data/names3-words-1224/r`.

**run-w10.sh**
```
#!/bin/bash
# Check 5: the file green, the recorded mutation, the file again, the restore, the porcelain.
R=D:/wt-data/names3-words-1224/r
T=D:/wt/names3-build-1224
A=$T/frontends/shell/src/App.tsx
cd $T/frontends/shell || exit 90
for f in r-01-green.log r-02-mutated.log; do [ -e $R/$f ] && { echo "exists $f"; exit 91; }; done
TMP=D:/wt-data/names3-words-1224/tmp TEMP=D:/wt-data/names3-words-1224/tmp CARGO_TARGET_DIR=D:/wt-targets/names3-build-1224 CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 timeout 900 npx vitest run src/App.nameInFile.test.tsx --reporter=verbose > $R/r-01-green.log 2>&1
G=$?
echo "exit $G" >> $R/r-01-green.log
echo "green run exit $G"
O='  const fileNames = useMemo(() => (admitted === null ? null : fileNamesOf(admitted.describe)), [admitted]);'
echo "anchored text stands: $(grep -c -F "$O" $A)"
[ "$(grep -c -F "$O" $A)" = 1 ] || exit 92
sed -i '/^  const fileNames = useMemo(/s/, \[admitted\]);/, [admitted === null]);/' $A
echo "mutation diff:"
git -C $T diff -U0 -- frontends/shell/src/App.tsx
TMP=D:/wt-data/names3-words-1224/tmp TEMP=D:/wt-data/names3-words-1224/tmp CARGO_TARGET_DIR=D:/wt-targets/names3-build-1224 CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 timeout 900 npx vitest run src/App.nameInFile.test.tsx --reporter=verbose > $R/r-02-mutated.log 2>&1
M=$?
echo "exit $M" >> $R/r-02-mutated.log
echo "mutated run exit $M"
git -C D:/wt/names3-build-1224 show HEAD:frontends/shell/src/App.tsx > D:/wt/names3-build-1224/frontends/shell/src/App.tsx
echo "restore exit $?"
echo "porcelain lines: $(git -C $T status --porcelain | wc -l)"
[ "$G" = 0 ] && [ "$M" != 0 ]
```

**check1.mjs**
```
// Check 1: what changed between OLD and HEAD, and that undoing the ruled words gives OLD back.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
const T = "D:/wt/names3-build-1224";
const OLD = "f764e991d5f0b57b1b9d76547162db90453a6bc6";
const HEAD = "4061fdb835e9cad79b1d62516af04e4937f52626";
const git = (...a) => execFileSync("git", ["-C", T, ...a], { maxBuffer: 1 << 28 });
const at = (rev, f) => git("show", `${rev}:${f}`).toString("utf8");
const sha = (s) => createHash("sha256").update(s).digest("hex");
const count = (s, x) => s.split(x).length - 1;
let bad = 0;
const check = (what, got, want) => {
  const ok = got === want;
  if (!ok) bad++;
  console.log(`${ok ? "PASS" : "FAIL"} ${what}: got ${got}, want ${want}`);
};
check("HEAD of the checkout", git("rev-parse", "HEAD").toString().trim(), HEAD);
const KL = "KNOWN-LIMITATIONS.md";
const MW = "frontends/shell/MANUAL-WALKTHROUGH.md";
const TEST = "frontends/shell/src/App.nameInFile.test.tsx";
const SKP = "protocol/skp/SKP-V0.md";
const RD = "protocol/skp/tests/conformance/README.md";
check("the files of OLD..HEAD", git("diff", "--name-only", OLD, HEAD).toString().trim().split("\n").sort().join(" "), [KL, MW, TEST, SKP, RD].sort().join(" "));

const ruling = readFileSync("D:/wt-data/names3-words-1224/a/ADV-2026-12-24-08.md");
check("the ruling's hash", sha(ruling), "e33c70a397fa667d9befdbb383a568877e8154fba1546abb6254e24140b74a62");
const fences = [...ruling.toString("utf8").matchAll(/^```\n([\s\S]*?)\n```$/gm)].map((m) => m[1]);
check("fences in the ruling", fences.length, 8);
const [cOld, cNew, para, mOld, mNew, w2, w3, w4] = fences;
const kl = at(HEAD, KL);
const skp = at(HEAD, SKP);
const rd = at(HEAD, RD);
const mw = at(HEAD, MW);
check("item 109 New stands once", count(kl, cNew), 1);
check("item 109 Old stands", count(kl, cOld), 0);
check("the paragraph after its four spaces, a whole line, once", count(kl, "\n    " + para + "\n"), 1);
check("the paragraph's hash with its last newline", sha(para + "\n"), "e69a1ac67d5a580bb4bd854fdb0525e452b809c485fba4c39af6633f13b242d3");
check("the comment's New stands once", count(kl, mNew), 1);
check("the comment's New ends its line", count(kl, mNew + "\n"), 1);
check("W-2 stands once", count(rd, w2), 1);
check("W-3 stands once", count(skp, w3), 1);
check("W-4 stands once", count(mw, w4), 1);

// Undo by the diff's own removed text for W-2, W-3 and W-4, which the ruling gives no Old for, taken from the architect's report.
const W2OLD = "and `describe` has no row here, so no row is added.";
const W3OLD = "is new and holds what the host answers for a file with renamed columns.";
const W4OLD = "In the second file the second long name is the long name with `_1` after it and says the long name; it wraps in the Feature tab and is cut in the Table's head.";
const same = (f, undone) => check(`${f} undone equals OLD byte for byte`, sha(undone), sha(at(OLD, f)));
same(KL, kl.replace(cNew, () => cOld).replace(mNew, () => mOld));
same(RD, rd.replace(w2, () => W2OLD));
same(MW, mw.replace(w4, () => W4OLD));

// D4: six sentences, each a whole line of the file.
const lines = skp.split("\n");
const six = lines.filter((l) => /^`skp` is (now )?compared against `"skp\/0\.20"`/.test(l));
check("D4 sentences that compare skp/0.20", six.length, 6);
check("D4 sentences that still compare another literal", lines.filter((l) => /^`skp` is (now )?compared against `"skp\/(?!0\.20")/.test(l)).length, 0);
check("D4 sentences whose list ends with skp/0.20", six.filter((l) => l.endsWith("`skp/0.19` and `skp/0.20` entries).")).length, 6);
let back = lines
  .map((l) => {
    if (!six.includes(l)) return l;
    const u = l.replace('`"skp/0.20"`', '`"skp/0.19"`');
    return u.includes("`skp/0.18`, `skp/0.19` and `skp/0.20` entries).") ? u.replace("`skp/0.18`, `skp/0.19` and `skp/0.20` entries).", "`skp/0.18` and `skp/0.19` entries).") : u;
  })
  .join("\n");
same(SKP, back.replace(w3, () => W3OLD));
// The test file: only W10, its comment and the helper's two parameters.
const t0 = at(OLD, TEST), t1 = at(HEAD, TEST);
const from = t1.indexOf('\n  // RECORDED MUTATION for "W10 ');
const end = t1.lastIndexOf("});\n");
let tb = t1.slice(0, from) + t1.slice(end);
tb = tb
  .replace('columns: AttributeColumn[], handle = "st_t1", toggleRegion = true): Promise<void>', "columns: AttributeColumn[]): Promise<void>")
  .replace("    if (toggleRegion) click(", "    click(")
  .replace("mocks.sinks.get(handle)!.onBatch", 'mocks.sinks.get("st_t1")!.onBatch')
  .replace("mocks.sinks.get(handle)!.onTerminal", 'mocks.sinks.get("st_t1")!.onTerminal');
check("the test file without W10 and the helper's parameters equals OLD", sha(tb), sha(t0));
// W-3's claim about the fixture, block by block.
const D = "protocol/skp/tests/data/";
const a = JSON.parse(at(HEAD, D + "v0-describe-response.json")), b = JSON.parse(at(HEAD, D + "v0-describe-response-renamed-columns.json"));
check("the two describe fixtures' keys", Object.keys(b).sort().join(" "), Object.keys(a).sort().join(" "));
check("the blocks that differ between them", Object.keys(a).filter((k) => JSON.stringify(a[k]) !== JSON.stringify(b[k])).join(" "), "schema");
console.log(`failed ${bad}`);
process.exit(bad ? 1 : 0);
```

**check2.mjs**
```
// A second question, not an edit of check 1: the bytes and the hash of each fence as the ruling states them, without the newline before the closing fence.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
const text = readFileSync("D:/wt-data/names3-words-1224/a/ADV-2026-12-24-08.md", "utf8");
let bad = 0;
for (const m of text.matchAll(/^```\n([\s\S]*?)\n```\n(\d+) bytes, sha256 ([0-9a-f]{64})\./gm)) {
  const bytes = Buffer.byteLength(m[1]);
  const sha = createHash("sha256").update(m[1]).digest("hex");
  const ok = bytes === Number(m[2]) && sha === m[3];
  if (!ok) bad++;
  console.log(`${ok ? "PASS" : "FAIL"} got ${bytes} ${sha}, stated ${m[2]} ${m[3]}`);
}
console.log(`failed ${bad}`);
process.exit(bad ? 1 : 0);
```

**check3.mjs** (exit code 0; it printed the bytes and hashes given under C2)
```
// The proposed sentence: its place, its bytes, and the hashes of the five sentences and of the paragraph with it in place.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
const kl = readFileSync("D:/wt/names3-build-1224/KNOWN-LIMITATIONS.md", "utf8");
const ruling = readFileSync("D:/wt-data/names3-words-1224/a/ADV-2026-12-24-08.md", "utf8");
const fences = [...ruling.matchAll(/^```\n([\s\S]*?)\n```$/gm)].map((m) => m[1]);
const OLD = "A file whose third column has an empty name and whose fourth is called `C2` is refused too.";
const NEW = "A file whose third column is its only one with an empty name and whose fourth is called `C2` is refused too.";
const say = (n, s) => console.log(`${n}: ${Buffer.byteLength(s)} bytes, sha256 ${createHash("sha256").update(s).digest("hex")}`);
console.log(`old sentence stands in the file: ${kl.split(OLD).length - 1}`);
say("old sentence", OLD);
say("new sentence", NEW);
say("the five sentences with it", fences[1].replace(OLD, () => NEW));
say("the paragraph with it", fences[2].replace(OLD, () => NEW));
```

I also ran one short inline command that counted the conformance rows by wire type.

# Files read

- **Whole:** the ruling; the diff of the two commits; the architect's build gate; `formatRefusal.ts`, `RefusalBlock.tsx`, `fileName.ts`; the worker's report and four of its scripts; the hold and status files in `w` except `s-02.sh`'s sibling outputs named next.
- **In part, main:** the first reviewer's build gate (verdict, checks 4 and 6 to 9, findings, departures); the form, sections 0 to 2.7; the probe report, the lead-data drafts and the form gates, by search.
- **In part, the checkout:** `App.nameInFile.test.tsx`; `engine/tests/name_in_file.rs`; `b1_projection_hostile_names.rs`; `engine/src/dataset.rs` and `error.rs`; `kernel/src/skp.rs`; `manual_walkthrough_fixtures.rs`; `App.tsx`, `AdmissionPanel.tsx`, `FeatureTab.tsx`, `TableGrid.tsx`, `styles.css`; SKP-V0.md; the conformance README and its four fixture files; the two describe fixtures; KNOWN-LIMITATIONS items 9, 53, 108 and 109; walkthrough row AM1; `verify-cites.mjs`.
- **In part, the worker's logs:** the ends of `w-01` to `w-10`; and `D:/wt-data/tools/floor.sh`, whole.

# Departures from the brief

- Several read-only commands began with `cd` into the checkout, not with `git -C`. They wrote nothing.
- One print of the first gate's report was longer than the tool shows. I did not open the saved copy; I read the parts again from the file on main.
- I asked once whether a Python `duckdb` module was present, to test C2 without a build. It was not, and I installed nothing.

# The end state

- **Hold:** taken and released once (`m-01-hold.txt`). Floor in the hold: `/c above floor`, `/d above floor`. Floor at the end: the same two lines, exit code 0.
- **Tree:** HEAD 4061fdb835e9cad79b1d62516af04e4937f52626; final porcelain 0 lines; `git diff --exit-code HEAD` 0.
- **Logs:** the largest is 17410 bytes. Nothing of mine still runs.

REPORT PATH: state/consults/gates/2026-12-24-the-files-own-name-beside-the-shown-one-narrow-read-reviewer.md

No call was refused.

---

**Filed by the custodian, whole, as it arrived (25582 bytes, sha256 aa16026101e0ddeeff5fdd525896b956bb4522963171b8ef4c1406e137218bc7). The four scripts were copied from the reviewer's own folder into their fences. Its sentence that the words apply with no further read is the reviewer's reading; the sentence it corrects is the advisor's, and the question went to the advisor.**
