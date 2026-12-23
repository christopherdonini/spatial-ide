VERDICT: PASS WITH NOTES — repeated geo member at 43d732556; own bounds check FAIL; lines 952 of 950; sights clear; ruled texts 3 of 3 equal; clauses 32 of 32 signed; the walk against the plain rule 40000 distinct texts, 0 disagreements; a file the refusal misses none; a good file it refuses none; head green; mutations 8 of 8 as named; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: cut/a-repeated-geo-member-is-refused @ 43d732556377e47a00b054cc32c4fad7d6b7d67f

REPORT PATH: state/consults/gates/2026-12-23-what-the-geo-metadata-declares-names-piece-2-build-gate-reviewer.md

**In short.** The code does what the form says. Nothing blocks on Correctness. Four things are open before the merge:
1. **The total is 952 lines, not the 948 the worker reports.** It passes the form's own stop of 950, so §7 sends it to the advisor. My words for D1 and D2 bring it to 949.
2. A corrected doc comment in `engine/src/error.rs` is still untrue (D1).
3. Five recorded-mutation lines name a mutation that was not the one applied (D3).
4. The new item's comment should name one state the item does not cover (D4).

# 1. The form's bounds

`node D:/wt-data/names2-gate-1223/r/r-07-bounds.mjs`, exit code 1. Two rows are other than wanted, both about §7. Every other row is as wanted.

Output (r-07-bounds.txt, 5491 bytes, sha256 be499830a93253b0dc57dbf95b13e78891f5a1bbfa8c595d5e5951f48b026e9e). The one change here is the variants row: it printed the same 31 names twice, and I shortened it.
```
OK    HEAD: got "43d732556377e47a00b054cc32c4fad7d6b7d67f", want "43d732556377e47a00b054cc32c4fad7d6b7d67f"
OK    porcelain: got "", want ""
OK    merge base: got "7fd44e88416a28574b0168f242f120042dd310a4", want "7fd44e88416a28574b0168f242f120042dd310a4"
OK    commits: got 4, want 4
OK    files: got [the six files of section 7], want [the same six]
      KNOWN-LIMITATIONS.md: +6 -0 = 6 of 12
      engine/README.md: +2 -2 = 4 of 8
      engine/src/error.rs: +5 -2 = 7 of 10
      engine/src/geoparquet.rs: +352 -0 = 352 of 310 OVER BY 42
      engine/tests/geo_metadata_declared_twice.rs: +500 -0 = 500 of 520
      kernel/tests/geo_metadata_declared_twice_skp.rs: +83 -0 = 83 of 90
      total 952 of 950
OTHER total within 950: got false, want true
OTHER rows over their own line of section 7: got ["engine/src/geoparquet.rs"], want []
OK    sight 1, Cargo.toml, lockfile, workflow: got [], want []
OK    sight 6, protocol: got [], want []
OK    sight 12, shell or renderer: got [], want []
OK    sight 12, kernel product: got [], want []
OK    sight 6, the product literals of the protocol tree: got "2d78ecea7ebdaedca0175f7edf8a57741bdc93da\n", want "2d78ecea7ebdaedca0175f7edf8a57741bdc93da\n"
OK    sight 5, EngineError variants: got [31 names], want [the same 31]
OK    sight 5, public items added in engine/src: got [], want []
OK    sight 5, engine.* or SkpError in added product lines: got [], want []
OK    sights 7 and 13, lines taken out of engine/src/geoparquet.rs: got [], want []
OK    sight 7, lines taken out of error.rs that are not doc comments: got [], want []
OK    sight 7, lines put into error.rs that are not doc comments: got [], want []
OK    sight 13, test files changed that stood at BASE: got [], want []
OK    sight 13, the in-file tests at HEAD begin with those at BASE: got true, want true
OK    sight 10, SourceLicense::from_kv in added or removed lines: got [], want []
OK    sight 14, words of speed in added lines: got [], want []
OK    dataset.rs byte for byte: got "b9395006aa264a483e1049089b34c2b6ba4ea44a6451cc9ddd2adecdf546eba0", want the same
OK    dataset.rs in the tree byte for byte: got "b9395006aa264a483e1049089b34c2b6ba4ea44a6451cc9ddd2adecdf546eba0", want the same
OK    one line begins 108.: got 1, want 1
OK    KNOWN-LIMITATIONS.md with the item 108 cut out: got "7b0e35dbd3c19fcbe4d04f35a4cde55b7dd83d3e65445b40e43e9f259e94eee1", want the same
OK    the ruling's file: got 1, want 1
OK    fences: got [[316,"a2194c7e3c9b6ef467a5745d0a1b7cb1b4bb41d7f50b972e1a8677a743179ace"],[109,"bbbe14c35e534c4da83906548eba7c3a87e1a41db2c05a9e37468a1ac10fa2d5"],[2130,"a63b464e04d47b15c9a67b0c89da3bc32e2735a3189a569e2ad39283a2bae9ea"]], want the same
OK    S-3 as one format! literal in engine/src/geoparquet.rs: got 1, want 1
OK    S-3 as one format! literal in engine/tests/geo_metadata_declared_twice.rs: got 1, want 1
OK    S-3 as one format! literal in kernel/tests/geo_metadata_declared_twice_skp.rs: got 1, want 1
OK    S-4 as one format! literal in engine/src/geoparquet.rs: got 1, want 1
OK    the item's lines after the first are indented by four: got true, want true
OK    the item, its number and the file's own indent taken off: got [2130,"a63b464e04d47b15c9a67b0c89da3bc32e2735a3189a569e2ad39283a2bae9ea"], want the same
OK    after the item one comment line and the end: got ["comment",""], want ["comment",""]
OK    trailing white space or CR in added lines: got 0, want 0
other than wanted: 2
```

- **The count was 952 before the merge too.** `git diff --numstat b47de7625...0262e2205` gives the same six figures.
- **The merge commit:** KNOWN-LIMITATIONS.md with item 108 cut out is main's file. The combined diff shows hand changes in that file and in `engine/README.md` only (107 became 108 in two places).
- **The indent:** the item's later lines carry four spaces, as the file does it. With them taken off, the text equals the fence.
- `given/diff.txt` equals my own diff byte for byte (`cmp`, exit code 0).

The script whole (r-07-bounds.mjs, 7150 bytes, sha256 f85e88e2a26680c7e9ec92a4b7a26dba627e5a1d8bc7dd99bf56fd39c9ed5f25; the file is the authority):
```js
// The form's bounds over BASE...HEAD: section 7, the sights of section 8 a script can read, the ruled texts.
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
const W = "D:/wt/names2-build-1223", M = "D:/wt/read-main-7fd44e88";
const BASE = "7fd44e88416a28574b0168f242f120042dd310a4", HEAD = "43d732556377e47a00b054cc32c4fad7d6b7d67f";
const git = (...a) => execFileSync("git", ["-C", W, ...a], { maxBuffer: 1 << 28 });
const at = (rev, path) => git("show", `${rev}:${path}`);
const sha = (b) => createHash("sha256").update(b).digest("hex");
let bad = 0;
const row = (what, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) bad++;
  console.log(`${ok ? "OK   " : "OTHER"} ${what}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
};
const count = (hay, needle) => hay.split(needle).length - 1;

row("HEAD", git("rev-parse", "HEAD").toString().trim(), HEAD);
row("porcelain", git("status", "--porcelain").toString(), "");
row("merge base", git("merge-base", BASE, HEAD).toString().trim(), BASE);
row("commits", Number(git("rev-list", "--count", `${BASE}..${HEAD}`).toString()), 4);

const ceilings = { "KNOWN-LIMITATIONS.md": 12, "engine/README.md": 8, "engine/src/error.rs": 10, "engine/src/geoparquet.rs": 310, "engine/tests/geo_metadata_declared_twice.rs": 520, "kernel/tests/geo_metadata_declared_twice_skp.rs": 90 };
const stat = git("diff", "--numstat", `${BASE}...${HEAD}`).toString().trim().split("\n").map((l) => l.split("\t"));
row("files", stat.map((s) => s[2]).sort(), Object.keys(ceilings).sort());
let total = 0; const over = [];
for (const [a, d, f] of stat) {
  const n = Number(a) + Number(d); total += n;
  console.log(`      ${f}: +${a} -${d} = ${n} of ${ceilings[f]}${n > ceilings[f] ? " OVER BY " + (n - ceilings[f]) : ""}`);
  if (n > ceilings[f]) over.push(f);
}
console.log(`      total ${total} of 950`);
row("total within 950", total <= 950, true);
row("rows over their own line of section 7", over, []);

const files = stat.map((s) => s[2]);
const forbid = { "sight 1, Cargo.toml, lockfile, workflow": /(^|\/)Cargo\.(toml|lock)$|package(-lock)?\.json$|^\.github\//, "sight 6, protocol": /^protocol\//, "sight 12, shell or renderer": /^(frontends|renderer)\//, "sight 12, kernel product": /^kernel\/src\// };
for (const [k, re] of Object.entries(forbid)) row(k, files.filter((f) => re.test(f)), []);
row("sight 6, the product literals of the protocol tree", git("rev-parse", `${BASE}:protocol`).toString(), git("rev-parse", `${HEAD}:protocol`).toString());

const lines = (sign, ...paths) => git("diff", "-U0", `${BASE}...${HEAD}`, "--", ...paths).toString().split("\n").filter((l) => l.startsWith(sign) && !l.startsWith(sign.repeat(3))).map((l) => l.slice(1));
const variants = (rev) => { const s = at(rev, "engine/src/error.rs").toString(); const b = s.slice(s.indexOf("pub enum EngineError {")); return [...b.slice(0, b.indexOf("\n}")).matchAll(/^    ([A-Z]\w+)/gm)].map((m) => m[1]); };
row("sight 5, EngineError variants", variants(HEAD), variants(BASE));
row("sight 5, public items added in engine/src", lines("+", "engine/src").filter((l) => /^\s*(pub |pub\(|#\[macro_export)/.test(l)), []);
row("sight 5, engine.* or SkpError in added product lines", lines("+", "engine/src").filter((l) => /engine\.|SkpError/.test(l.replace("engine/WHAT", ""))), []);
row("sights 7 and 13, lines taken out of engine/src/geoparquet.rs", lines("-", "engine/src/geoparquet.rs"), []);
row("sight 7, lines taken out of error.rs that are not doc comments", lines("-", "engine/src/error.rs").filter((l) => !/^\s*\/\/\//.test(l)), []);
row("sight 7, lines put into error.rs that are not doc comments", lines("+", "engine/src/error.rs").filter((l) => !/^\s*\/\/\//.test(l)), []);
row("sight 13, test files changed that stood at BASE", stat.filter((s) => /\/tests\//.test(s[2]) && git("ls-tree", BASE, "--", s[2]).toString() !== "").map((s) => s[2]), []);
const tests = (rev) => { const s = at(rev, "engine/src/geoparquet.rs").toString(); return s.slice(s.indexOf("#[cfg(test)]\nmod tests {")); };
row("sight 13, the in-file tests at HEAD begin with those at BASE", tests(HEAD).startsWith(tests(BASE).trimEnd().replace(/\}$/, "").trimEnd()), true);
row("sight 10, SourceLicense::from_kv in added or removed lines", [...lines("+", "engine", "kernel"), ...lines("-", "engine", "kernel")].filter((l) => /from_kv|SourceLicense|redistribution|attribution/.test(l)), []);
row("sight 14, words of speed in added lines", [...lines("+", "engine/src", "engine/tests", "kernel/tests", "KNOWN-LIMITATIONS.md")].filter((l) => /\b(fast|faster|slow|slower|cheap|quick|speed|latency|millisecond|\d+ ?ms)\b/i.test(l)), []);
row("dataset.rs byte for byte", sha(at(HEAD, "engine/src/dataset.rs")), sha(at(BASE, "engine/src/dataset.rs")));
row("dataset.rs in the tree byte for byte", sha(readFileSync(`${W}/engine/src/dataset.rs`)), sha(at(BASE, "engine/src/dataset.rs")));

// KNOWN-LIMITATIONS.md with the item cut out
const kl = at(HEAD, "KNOWN-LIMITATIONS.md").toString(), klBase = at(BASE, "KNOWN-LIMITATIONS.md").toString();
const start = kl.indexOf("\n108. ");
row("one line begins 108.", count(kl, "\n108. "), 1);
row("KNOWN-LIMITATIONS.md with the item 108 cut out", sha(kl.slice(0, start)), sha(klBase));
const item = kl.slice(start + 1);

// the ruled texts
const dir = `${M}/state/directives`;
const adv = readdirSync(dir).filter((f) => f.startsWith("2026-12-23-advisor-ruling-adv-2026-12-23-04-"));
row("the ruling's file", adv.length, 1);
const fences = readFileSync(`${dir}/${adv[0]}`, "utf8").split("\n```\n").filter((_, i) => i % 2 === 1);
const said = [[316, "a2194c7e3c9b6ef467a5745d0a1b7cb1b4bb41d7f50b972e1a8677a743179ace"], [109, "bbbe14c35e534c4da83906548eba7c3a87e1a41db2c05a9e37468a1ac10fa2d5"], [2130, "a63b464e04d47b15c9a67b0c89da3bc32e2735a3189a569e2ad39283a2bae9ea"]];
row("fences", fences.map((f) => [Buffer.byteLength(f), sha(f)]), said);
const src = (p) => at(HEAD, p).toString();
for (const p of ["engine/src/geoparquet.rs", "engine/tests/geo_metadata_declared_twice.rs", "kernel/tests/geo_metadata_declared_twice_skp.rs"])
  row(`S-3 as one format! literal in ${p}`, count(src(p), `format!("${fences[0]}")`), 1);
row("S-4 as one format! literal in engine/src/geoparquet.rs", count(src("engine/src/geoparquet.rs"), `format!("${fences[1]}")`), 1);
const itemLines = item.replace(/^108\. /, "").split("\n");
row("the item's lines after the first are indented by four", itemLines.slice(1, -1).every((l) => l.startsWith("    ") && l[4] !== " "), true);
const bare = itemLines.slice(0, 4).map((l, i) => (i ? l.slice(4) : l)).join("\n");
row("the item, its number and the file's own indent taken off", [Buffer.byteLength(bare), sha(bare)], said[2]);
row("after the item one comment line and the end", itemLines.slice(4).map((l) => (l.startsWith("    <!-- ") && l.endsWith(" -->") ? "comment" : l)), ["comment", ""]);
row("trailing white space or CR in added lines", lines("+").filter((l) => /[ \t\r]$/.test(l)).length, 0);
console.log(`other than wanted: ${bad}`);
process.exit(bad ? 1 : 0);
```

# 2. The change against the form, by reading

| Part | Found |
|---|---|
| §2.1 | Rows 1, 11 to 27, 29, 31, 34 and 35 come out as said, in the port and in the plain reading (33 texts by hand). Rows 28, 32 and 33 follow from the order in `GeoMeta::parse` |
| §2.3 | `member_of` lists exactly those members. A `crs` that is no object is skipped. The path named is the repeat whose second value ends first |
| §2.4 | As said. Without a primary name only the root's members count |
| §2.5 | The call stands after the parse as JSON and before `version` is judged. The signature is unchanged. `error.rs` changes in two doc comments only (see D1) |
| §2.6 | The strings are the fences. The path goes through `render_visible_escape` |
| §2.7 | S-3 comes before today's other refusals of `geo`, and before the first step a cancel reaches |
| §2.8 | `error_of` is untouched. A reopen and a Recover open through `open_under`, so they get the same refusal |

- **Sight 2:** clear. No statement, read or connection is added.
- **Sight 3:** clear. The only order dependence is the exception §2.1 names. Which key is taken is unchanged.
- **Sight 4:** clear. R2, R3 and 40000 texts.
- **Sight 8:** clear. S-3 does not say which value is right.
- **Sight 9:** clear. Every slice goes through `get`, and the one index in `last` follows a successful `get`.
- **Sight 11:** clear. Two `crs` values are compared as values only.
- **A file that opens after an unexpected byte: none.** `check_repeated_members` returns `Ok` early only where the first byte is not `{`. Such a value has no `version`, so `GeoMeta::parse` refuses it.
- **Callers:** `check_repeated_members` has one product caller, `GeoMeta::parse`, called by `open_inner`. No new item is `pub`.
- **Seam engine to kernel:** `error_of` receives `EngineError::GeoMetadata`. K1 proves it end to end through `SkpHost::open_dataset`.

# 3. The walk as built, against texts of my own

`timeout 600 node D:/wt-data/names2-gate-1223/r/r-06-port.mjs`, exit code 0.
```
made 40359, distinct by sha256 40000, not accepted as JSON 0
with a repeat that counts 6272, of them or beside them several repeats 2142, without 33728, S-4 on accepted text 0
disagreements 0 (outcome and named path compared)
longest 4733 bytes, deepest walked 8, most parsed again per byte 2.11, numbers read by their source text 400578
covered by the generator: {"escapedName":180833,"surrogateName":16079,"listInCrs":60861,"crsNoObject":9240,"containerTwice":49781,"nul":16033}
cut texts 9968: S-4 9260, a repeat first 708, read as whole 0
texts with one structural byte taken out or changed, no longer JSON 9465: S-4 6177, a repeat first 766, no fault found 2522 (such text never reaches the walk: serde_json refuses it first); still JSON 503
rows 33, other than expected 0
```
- **Disagreements:** none, so none is listed. The 33 rows by hand include the deepest lists and objects (127 levels), the exception in both orders, a name in two spellings, a `crs` list with a repeat inside, and three occurrences with the middle one other.
- **The 2522 texts with no fault found** are the kind §2.4 names. The walk does not judge what it skips, and `serde_json` refuses such text before it.

**Where the port could differ from the Rust**
1. `serde_json::from_str` for a second parse is `JSON.parse`, with each number read from its source text. Integers of 64 bits and floats are kept apart, as §2.3 says.
2. `serde_json` may read a very long decimal one last place differently from JavaScript. Two spellings of one such number could then compare unequal in the engine. The rule is defined on the parsed values, so this is no fault of the walk.
3. A name with an escape is decoded by `JSON.parse`, with lone surrogates refused by hand.
4. Bytes are a `Buffer`. The character-boundary check of `str::get` is written out by hand.
5. Stack depth and integer overflow are not modelled.

# 4. Cost and bounds, by reading

- **Recursion:** one frame of `object` or `array` for each open container, so at most 127. `serde_json` has already recursed as deep on the same thread. I found no `stack_size` setting and no smaller stack in the engine, the kernel or the shell's Rust. U2 passes 127 levels of lists in a debug build. No test walks 127 levels of objects; the port does.
- **Second parses (L11):** `same` parses only the two slices of one repeat, once per level, so the bound of §2.4 holds.
- **Very many members:** names stand in a hash map with a random seed. A member is compared only with the one before it. The path is pushed and cut back, never copied.
- **Speed:** none is claimed in the diff, and none is claimed here.

# 5. The ruled texts, clause by clause: 32 of 32 hold

**S-3 (6)**

| Clause | Holds by |
|---|---|
| The file's `geo` metadata, which describes its geometry | `open_inner` hands that value to `GeoMeta::parse` |
| Gives the path more than once, with values that differ | `Walk::same`; R1, R4, R5, K1 |
| The engine does not choose between them | the call stands before any member is judged; R6, last file; M17 |
| It cannot tell which one is right | no rule ranks them; no test |
| Written again with it given once, the refusal for this entry ends | one occurrence never reaches `same`; R2's single file opens |
| The file can still be refused for another entry | the first repeat found is returned (L7) |

**S-4 (2)**

| Clause | Holds by |
|---|---|
| The JSON reader accepted the metadata | the walk runs only after `from_str` |
| The check could not read it at that byte | `unreadable`; U3 asserts the place for seven faults |

**The item (24)**

| Clause | Holds by |
|---|---|
| Heading, first sentence | R1 |
| Heading, second sentence | `geo_from_kv`; no reply carries a second key |
| Stored under the key `geo` | `geo_from_kv` |
| The entries that count | `member_of`; R1. For a `crs` that is an object, see D4 |
| Refused with that code | K1 |
| The message names the entry | R1, K1 |
| Cannot tell which value is right | by reading |
| That refusal ends when written again | R2's single file |
| One entry at a time | L7, by reading |
| Equal values are no ground | R2, M9 |
| Unread entries: nothing is said | R3, M11 |
| A project over such a file is refused | by reading: `Projects::open_project`, `open_under`, `open_error_of`; no test (L10) |
| `main` said nothing of the repeat | the probe's report, group M |
| It took the last value wherever shown | the same; the worker's base run |
| The v0.2 branch opened both files it was given | the release-branch report, N2-a and N2-b |
| A file can hold two `geo` keys | the DuckDB run, D1 to D4 |
| In two runs the first was taken at every read | probe K1, K2; DuckDB run D1, D3, D4 |
| Nothing is shown of the second | probe K2; by reading |
| This change leaves that as it was | `dataset.rs` byte for byte as at BASE |
| DuckDB 1.5.5 wrote such a file | D1 to D4 |
| The user's key first, DuckDB's after it | D1, D3, D4 |
| With `NONE` one key, and the engine opened it | D5 |
| Found by runs on `main` and the v0.2 branch | the three reports |
| The app was not run on such a file | the reports |

None of these sentences is the human's wording.

# 6. My runs

Every run had its own hold (m-01 to m-05; each shows its hold and its release). Each ran once, with the brief's PREFIX in full.

| Log | Run | Exit | Result |
|---|---|---|---|
| r-01 | engine, `--test geo_metadata_declared_twice` | 0 | 7 passed: R1 to R7 |
| r-02 | engine, `--lib geoparquet` | 0 | 16 passed, U1 to U3 among them |
| r-03 | kernel, `--test geo_metadata_declared_twice_skp` | 0 | 1 passed: K1 |
| r-04 | engine, whole | 0 | 611 passed, 0 failed, 22 ignored |
| r-05 | eight mutations | 0 | below |

For each mutation I ran both engine commands, and the kernel test for M8. After every restore the porcelain was empty and `diff --exit-code HEAD` gave 0.

| Id | Predicted red | Red | As predicted |
|---|---|---|---|
| M8 | R1, R4, R5, R6, R7, K1 | R1, R4, R5, R6, R7, K1 | yes |
| M9 | R2 | R2 (all 19 files), and U2 | yes; U2 also, whose wide text holds an equal repeat |
| M11 | R3 | R3 (6 of its 7 files) | yes |
| M12 | R4 | R4, and U1 | yes; U1 also, by its escaped name |
| M13 | R5 | R5 alone | yes |
| M17 | R6 at the last file | R6 at `no-cs` | yes |
| M19 | U3 | U3 | yes |
| M21 | U2 | U2 at the deepest list | yes |

M11 leaves `other-encoding` open, because it makes the other column count whole and does not enter it. R3 still asserts that file.

Changed lines:
```
M8  -        check_repeated_members(json, root.get("primary_column").and_then(Value::as_str))?;
M9  -        let equal = a == b || parse(a)? == parse(b)?;
    +        let equal = false && (a == b || parse(a)? == parse(b)?);
M11 -        _ => return None,
    +        _ => Part::Leaf,
M12 -        if !raw.contains('\\') {
    +        if !raw.is_empty() || raw.is_empty() {
M13 @@ -652,0 +653 @@
    +        let mut lasts: HashMap<String, (Part, usize)> = HashMap::new();
    @@ -672,3 +673,12 @@
    -                        (_, Some(b'{')) => self.object(inner)?,
    -                        (_, Some(b'[')) if part == Part::Crs => self.array()?,
    -                        _ => self.skip()?,
    +                        (_, Some(b'{')) => {
    +                            lasts.insert(name.to_string(), (inner, self.pos));
    +                            self.skip()?
    +                        }
    +                        (_, Some(b'[')) if part == Part::Crs => {
    +                            lasts.insert(name.to_string(), (Part::Leaf, self.pos));
    +                            self.skip()?
    +                        }
    +                        _ => {
    +                            lasts.remove(&*name);
    +                            self.skip()?
    +                        }
    @@ -683,0 +694,16 @@
    +                let end = self.pos;
    +                for (name, (inner, at)) in lasts {
    +                    let kept = self.path.len();
    +                    if !self.path.is_empty() {
    +                        self.path.push('.');
    +                    }
    +                    self.path.push_str(&render_visible_escape(&name));
    +                    self.pos = at;
    +                    if inner == Part::Leaf {
    +                        self.array()?
    +                    } else {
    +                        self.object(inner)?
    +                    }
    +                    self.path.truncate(kept);
    +                }
    +                self.pos = end;
M17 the line of M8 taken out there, and put in before the last `Ok(Self {` of GeoMeta::parse
M19 -        Some(b'{') => walk.object(Part::Root),
    +        Some(b'{') => match walk.object(Part::Root) { Err(EngineError::InternalInconsistency { .. }) => Ok(()), done => done },
M21 +        depth: 0,
    +    depth: usize,
    and at the head of `object` and of `array` (here `object`; `array` the same with `array_in`):
    +        self.depth += 1;
    +        if self.depth > 64 {
    +            return Err(self.unexpected());
    +        }
    +        let done = self.object_in(part);
    +        self.depth -= 1;
    +        done
    +    }
    +    fn object_in(&mut self, part: Part) -> Result<()> {
```

# 7. The worker's runs, from their logs

- **Base (Q1):** red R1, R4, R5, R6, R7 and K1; green R2 and R3. That is P-1. All 18 files of R1 failed there: 17 opened, and `encoding` ending as not WKB was refused in other words. H1 is confirmed.
- **Q2:** engine 611 passed, 0 failed; kernel 635 passed, 0 failed; both exit 0. My own whole engine run at HEAD agrees. Nobody ran the whole kernel suite after the merge; CI must show it.
- **The other six mutations:** M10, M14, M15, M16, M18 and M20 are red as named. M14 is red at `crs.id.code` and the axis, M15 at the axis only, M16 at `ymin`, `xmax` and `ymax`. M18 reddens U1 and also U3.
- **Corpus tests:** all three ran. `point_corpus` and `line_corpus` give 0, `multipolygon_corpus` gives 101.
- **The red corpus test: this piece has no part in it.**
  - The test's own doc comment, there since MP-1 (1b978ee58), says it fails at its first `expect` with `IdentityUnusable` on `id`.
  - That error comes after `GeoMeta::parse` has returned `Ok`.
  - `dataset.rs` is unchanged. So I-3 is not met.
- **The verify scripts:** each of the six logs ends in PASS. I did not see exit codes for the three runs after the merge.
- **Departures that bear on the evidence, two:**
  - The worker's M13 walked a container only from its second occurrence, which is not the M13 of the form. It reddened R1, R4, R5, R6 and R7.
  - The worker's M21 used the path's length instead of the depth.
  - My M13 and M21 are as §4 gives them, so the evidence now exists at 43d732556. The records are D3.
- **The others** (a `sleep`, an `echo`, one floor check not seen) do not bear on it.

# 8. The tests' power

| Claim | Goes red if untrue |
|---|---|
| C2 | R1, R4, R5 |
| C3 | R1 (`encoding` in both orders), R6 (values reversed; `primary_column` after `columns`) |
| C4 | R2, R3, and the engine's whole suite |
| C5 | K1 |

- **R1's eighteen files hold every member §2.3 lists:** three at the root, the column's name, the five of the column (`encoding` twice), three places inside `crs`, `covering.bbox` and four edges.
- **Each file holds the repeat it says.** `write` puts the text unchanged into the one `geo` key. For R1 the refusal names the path. For R2, M9 reddens all 19. For R3, M11 reddens six; `other-encoding` is by reading.

**Cases no test holds**

| Case | Said by |
|---|---|
| `1` and `1.0` given for one entry | §2.3; no limit |
| A `crs` that is a list with a repeat inside, opened with an assertion | §2.3; no limit |
| A repeat inside a column while `primary_column` is missing | row 29; no limit |
| `crs` twice, both text or both lists | row 34; no limit |
| Three occurrences | no limit |
| Two `geo` keys, a project, a Recover, the app | L10, L12 |

All but the last row need a file made by hand or broken in another way. The port covers those five.

# 9. The documents

- **`engine/README.md`:** both changed lines are true. The pointers name symbols and tests that exist, and the number is 108.
- **`GeoMetadata`'s doc comment:** true.
- **`InternalInconsistency`'s doc comment:** untrue (D1).
- **My search** for the words on repeated, duplicate and last-wins members, over engine, kernel, protocol, the shell's source, docs and the root documents, found no sentence this piece makes untrue. `kernel/src/dataset_ref.rs` and `strict_json.rs` speak of the app's own files.

# 10. Posture and the three rules

- Posture (a), docs/09: changes nothing. No text newly reaches SQL, the network or a file.
- Posture (b), the data plane's admission of a consumer (ADR-019, ADR-020): changes nothing.
- Posture (c), the page's calls, its commands and capabilities/: changes nothing.
- Posture (d): yes. It adds two integration test binaries, `geo_metadata_declared_twice` and `geo_metadata_declared_twice_skp`. The check also reaches every binary that opens a file through the engine: the app, `publish-bundle`, and the examples such as `time-open`.
- Three rules: not touched. No shell file changes.

# Findings

**Correctness: none.**

**E1, Evidence. It blocks no line of code, but must be closed before the merge request.** The worker reports 948 of 950 lines. The figures it lists add up to 952, and my count is 952.
- §7 says that a build past 950 stops and goes to the advisor. The worker did not stop, because its sum was wrong.
- For the custodian: tell the advisor the true figure.
- With D1 and D2 applied the total is 949. `engine/src/geoparquet.rs` stays 42 over its own row.
- The closing amendment records that as class 8, with the final figures. The §7 line is not edited.

**D1, Documentation, must be fixed before the merge.** The doc comment of `InternalInconsistency` in `engine/src/error.rs` now says it has two construction sites. It has eight: two arms in `open_inner`; one each in `probe_schema`, `read_file_names`, `check_names_align` and `judge_covering`; one in `lod.rs` (`identity_file_index`); and the new one. The architect's form gate had said it already had several. It is not the human's wording.

Take out the three changed or added lines ("It has two construction sites. ..." and the two that begin "The other is"). The passage then reads:
```
    /// One construction site is `dataset::open_inner`'s provenance arm, which a
    /// `debug_assert` already calls unreachable: a provenance class is a recorded fact and is never
    /// substituted for a missing one, so the alternative to this variant is filling one in.
    /// Another is `geoparquet::check_repeated_members`, at a byte it does not expect.
```
Clauses: "One construction site" holds, `open_inner` has two such arms, each with a `debug_assert`; "Another is" holds, by `unreadable`.

**D2, Documentation, optional; it brings the total under 950.** The `GeoMetadata` comment in the same file:
```
    /// The `geo` metadata is present but not usable.
    /// One cause is a member the open reads, given more than once with values that differ.
```
Clauses: the first line is main's, the second is R1.

**D3, Documentation, must be fixed before the merge.** Five recorded lines name M13, and one names M21, for changes that were not the ones the file describes. With the M13 the file describes, R1, R4, R6 and R7 stay green. Not the human's wording. The words, one line for one line:
```
R1  /// Recorded at 7e042390b: M8, M14, M15 and M16 each applied, this test failed.
R4  /// Recorded at 7e042390b: M8 and M12 each applied, this test failed.
R5  /// Recorded at 43d732556: M8 and M13 each applied, this test failed.
R6  /// Recorded at 7e042390b: M8 and M17 each applied, this test failed.
R7  /// Recorded at 7e042390b: M8 applied, this test failed.
U2      /// Recorded at 43d732556: M21 applied, this test failed.
```
Each is checked against the worker's logs (7e042390b) or mine (43d732556).

**D4, Documentation, must be fixed before the merge.** The item says that every entry inside `crs` counts. Inside a `crs` that is not an object none does. The narrow read asked for this in the item's comment, and it is not there. Only an invalid file can show it, so the item's own words can stand. Add to the end of the comment, on the same line:
```
Inside a `crs` that is not an object no entry counts, since the engine reads none there. The numbers `1` and `1.0` count as values that differ.
```
Clauses: `Walk::object` skips such a `crs`, and `GeoMeta::parse` reads members only from an object; §2.3, and the port's row "1 and 1.0".

D1 to D4 change comments only, so no run and no gate follows from them.

# Files read

- **Main:** the form, whole; ADV-2026-12-23-04, ADV-2026-12-22-47 and -51, whole; the narrow read, whole; the reviewer's and the architect's form gates and the joined list, in part; the main probe's report and the DuckDB run's report, whole; the release-branch report and the lead-data consult, by search; `governance/AUTONOMY.md` §22 and `docs/PREREGISTRATION-TEMPLATE.md` in part; `governance/PLAN.yaml` by search.
- **The checkout:** `engine/src/geoparquet.rs`, `dataset.rs`, `error.rs`, `lod.rs` and `addressability.rs` in part; both new test files, whole; `engine/tests/multipolygon_corpus.rs`; `kernel/src/skp.rs` and `kernel/src/project/mod.rs` in part; `formatRefusal.ts` in part; KNOWN-LIMITATIONS.md, `engine/README.md` and the `Cargo.toml` files in part; `scripts/plan/verify-mutation.mjs` by search.
- **Given and leads:** both worker reports, whole; the diff; the worker's logs and scripts as named above.

# My other scripts

In D:/wt-data/names2-gate-1223/r. They are given by size and hash, not reproduced (see the departures).

| File | Bytes | sha256 |
|---|---|---|
| r-05-mutations.sh | 3138 | 8b394ace4ae6e860e143e0c2b62b0e79ca42d2f504fdef1a4250872353a7fe77 |
| r-05-mut-m13.pl | 2350 | c7e4d38e87ddb2994d9c083a95b2632d7095f3eded98f322a51e0770206c5dfd |
| r-05-mut-m17.pl | 346 | cca04e37d4915577c60a0ff7bf0e75c8655f33944ac3c6e23025057ebd5b37b9 |
| r-05-mut-m21.pl | 1035 | 6a75e0f57a1b932c41a47228dc37947f61f7e40570dc681a07df89bbc190b037 |
| r-06-port.mjs | 23963 | be8c8382f44f86d7efdf412cdc9c68af3a192bc4afb3be88ee57a30fe8a5c1b9 |
| r-06-port.txt (output) | 3699 | 56ea16faf32b949c382da6dbc46f735865a8797dcae929ae9b3af20fdb97748a |

# Departures

- The brief asks for my scripts whole. Only the bounds script is. The others stand by path, size and hash, to be copied from the folder if they are to be filed.
- I ran the bounds script a second time by mistake at the end, its output thrown away. The output above is the first run's.
- One read command began with `cd` into the worker's log folder, outside a hold line.
- M13, M17 and M21 change several lines, so each was one Perl command from a file of my folder.
- The first print of the diff was cut by the tool. I ran it again narrowed and did not open the saved copy.

# At the end

- Floor check: `/c above floor`, `/d above floor`.
- Porcelain empty, `diff --exit-code HEAD` 0, HEAD 43d732556377e47a00b054cc32c4fad7d6b7d67f. The largest log is 73535 bytes. Nothing of mine still runs.

No call was refused.

---

*Custodian's filing note (2026-12-23): the reviewer's build gate of piece 2 of the names group at 43d732556, as it arrived (34005 bytes, sha256 3075316678dee6f7a55b8fc2024f8c660475f61ec3def5d8c53be7087e6225f6). Its count of the changed lines was made again by the custodian with git and agrees; the worker's own figures add up to the same sum, which its report gave lower.*
