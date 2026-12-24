VERDICT: PASS WITH NOTES — two limitation items at 287eca82f, the narrow check; items equal the fences yes; other lines main's yes; numbers and cross-references right yes; the UTC clause signed; cites right 32 of 33 (all 33 paths stand; F1); posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 1, blocking 0

`cut/known-limitations-durations-and-dates @ 287eca82f90361302eb778d407c3eab4db670476`, against main 096831fba1e7ea32e46438341dee129bf655de01. Correctness: none. Evidence: none. Documentation: F1.

**1. The bytes (check1.mjs, exit 0, every line "yes").** The file is main's file, an empty line, 111, an empty line, 112, a line feed. Fence 111 is 5605 bytes, 112 is 7568, the two joined 13175; all three hashes are the ruling's. Main's bytes stand unchanged in front, and a control with one changed byte is told apart. 13 lines added, 0 removed. No number stands twice, and no other file differs from main.

**2. The numbers.** Main's highest is 110 and has neither 111 nor 112. References, each read against the item it names:
- 111 names 58 (Feature tab and Table), 59 (the bundle's one column) and 112 (structures not shown).
- 112 names 111 (bare whole numbers), 59, 3 (identity), 104 (decimals) and 9 (`covering.bbox`).

All are right.

**3. The UTC clause: signed.** Source: the doc comment of `DataType::Timestamp` in arrow-schema 58.4.0, src/datatype.rs, in the cargo registry (sha256 057f2157e07d675f985dc465565a9c86ae97f2f826841d67361f6fc3f39ebf5d); the lock file names this version. Byte-copied, the `///` marks and line breaks taken out: "If a Timestamp column has a non-empty timezone value, its epoch is 1970-01-01 00:00:00 (January 1st 1970, midnight) in the *UTC* timezone (the Unix epoch), regardless of the Timestamp's own timezone." With no zone it gives the same hour in an *unknown* timezone, so "if it has a time zone" is needed and right. Limit: this is the Rust library's statement of the format; the format's own Schema.fbs is not on hand and was not fetched.

**4. The cites (cites.mjs, exit 0).** 13 of 13 paths in 111 and 20 of 20 in 112 stand and are tracked; both run commits are on main; every named symbol is found. I read the cited code and both tester reports against what the comments say. All hold but F1. calc.mjs confirms the three example numbers and the two sorting examples (by bytes; DuckDB was not asked).

**F1, Documentation, not blocking; to be settled before the merge.** Item 111's comment says "no product code reads ARROW:schema". That is not exact. `write_tier` in engine/src/lod.rs opens the source file with `ParquetRecordBatchReaderBuilder::try_new`. With default options, that reader takes the Arrow schema from this key (parquet 58.4.0, src/arrow/arrow_reader/mod.rs, `skip_arrow_metadata` false). A search for the key's name does not find this. The visible text stays true: only tests call `build_tiers`, and kernel/src/skp.rs says no SKP command builds a tier. The words are the advisor's, not the human's, and are fenced by hash, so the pair goes to the advisor. Old, once in the file:
```
and no product code reads ARROW:schema;
```
New:
```
and nothing the app reaches reads ARROW:schema (write_tier in engine/src/lod.rs opens the source with arrow-rs's own reader, which takes that key, but only tests call build_tiers, its entry point);
```
Clauses checked: the reader and its default, read in both sources; "only tests call", by a search for `build_tiers(` over all Rust files (engine/tests, kernel/tests, and one call inside the test module of kernel/src/skp.rs); "nothing the app reaches", by a search of the engine, kernel, shell, renderer and protocol sources for the key and for arrow-rs's Parquet readers, whose only hit is lod.rs.

**5. Posture.**
- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call, or capabilities/: changes nothing.

The files are the same blobs as main's, and no path under docs, engine, kernel, protocol, renderer or frontends differs.

**Scripts, whole.** check1.mjs:
````js
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const REPO = "D:/wt/kltwo-1224";
const MAIN = "096831fba1e7ea32e46438341dee129bf655de01";
const HEAD = "287eca82f90361302eb778d407c3eab4db670476";
const F = "KNOWN-LIMITATIONS.md";
const git = (...a) => execFileSync("git", ["-C", REPO, ...a], { maxBuffer: 1 << 26 });
const sha = (b) => createHash("sha256").update(b).digest("hex");
const say = (name, ok, extra = "") => console.log((ok ? "yes" : "NO ") + " | " + name + (extra ? " | " + extra : ""));
const ruling = readFileSync("D:/wt-data/kltwo-gate-1224/a/ruling-24-24.md", "utf8");
const parts = ruling.split("\n```\n");
const fences = [parts[1], parts[2 + 1]];
say("ruling has two fences", parts.length === 5, "pieces " + parts.length);
const want = [
  [5605, "0de7e2e9f4e8d027054686c2b817933be0639471e5960d45d27db69384009f41"],
  [7568, "52d5dc1486e4e2321ca090b9c36bf8202b3b948db30855a4f229ffa2fde8b557"],
];
fences.forEach((t, i) => {
  const b = Buffer.from(t, "utf8");
  say("fence " + (i + 1) + " size and hash", b.length === want[i][0] && sha(b) === want[i][1], b.length + " " + sha(b));
});
const joined = Buffer.from(fences.join("\n\n"), "utf8");
say("joined size and hash", joined.length === 13175 && sha(joined) === "9d87f48d364d98a1302bdc732270af2092e16c3de4d7138b7d3c6aa87e884d8d", joined.length + " " + sha(joined));
const main = git("show", MAIN + ":" + F);
const head = git("show", HEAD + ":" + F);
say("main's file ends with one line feed", main[main.length - 1] === 10 && main[main.length - 2] !== 10);
const expected = Buffer.concat([main, Buffer.from("\n"), joined, Buffer.from("\n")]);
say("head file = main + empty line + 111 + empty line + 112 + line feed", expected.equals(head), "main " + main.length + " head " + head.length);
say("undone: head's first bytes are main's file", head.subarray(0, main.length).equals(main));
const bad = Buffer.from(expected); bad[bad.length - 20] ^= 1;
say("control: one changed byte is told apart", !bad.equals(head));
say("no carriage return in head's file", !head.includes(13));
say("working file equals the committed one", readFileSync(REPO + "/" + F).equals(head));
const names = git("diff", "--name-only", MAIN, HEAD).toString().trim().split("\n");
say("only one file differs from main", names.length === 1 && names[0] === F, names.join(","));
console.log("numstat " + git("diff", "--numstat", MAIN, HEAD).toString().trim());
const items = (b) => [...b.toString("utf8").matchAll(/^(\d+)\. /gm)].map((m) => Number(m[1]));
const dup = (a) => [...new Set(a.filter((n, i) => a.indexOf(n) !== i))];
const im = items(main), ih = items(head);
console.log("main: items " + im.length + " max " + Math.max(...im) + " twice [" + dup(im) + "] last " + im.slice(-4));
console.log("head: items " + ih.length + " max " + Math.max(...ih) + " twice [" + dup(ih) + "] last " + ih.slice(-4));
const miss = []; for (let n = 1; n <= Math.max(...ih); n++) if (!ih.includes(n)) miss.push(n);
console.log("head: numbers absent below max [" + miss + "]");
say("no number stands twice in head", dup(ih).length === 0);
say("111 and 112 absent on main, next free", !im.includes(111) && !im.includes(112) && Math.max(...im) === 110);
console.log("--- titles");
for (const l of head.toString("utf8").split("\n")) if (/^(3|9|39|46|58|59|104|110|111|112)\. /.test(l)) console.log(l.slice(0, 330));
console.log("--- item references in the two");
fences.forEach((t, i) => { for (const m of t.matchAll(/.{60}\bitems? \d+(?: and \d+)?/g)) console.log((111 + i) + ": " + m[0]); });
````
The other three are not printed here, to stay under the length limit. They stand whole in D:/wt-data/kltwo-gate-1224/r: cites.mjs (2750 bytes; paths, commits, symbols), calc.mjs (605; example numbers and orders), items.awk (123; prints the referenced items).

**Files read.** The three in folder a; the diff; items 3, 9, 58, 59 and 104 (long comments cut); the cited parts of the engine, kernel, shell and style code, and engine/src/lod.rs; the tester's report on runs 1 to 5 and the reviewer's read of the changed words, whole; the first tester report without the rest of its probe's source. The architect's draft and the reviewer's first read were checked only for being there.

**Departures.**
- Three scripts are named and not printed (above).
- Three outputs were longer than the tool shows. I reran them in parts and did not open the saved copies.
- No build, test, app or hold. The checkout's status is empty at the end.

REPORT PATH: state/consults/gates/2026-12-24-known-limitations-a-duration-without-its-unit-and-dates-not-shown-items-111-and-112-reviewer.md

No call was refused.

---

*Filed by the custodian as it arrived, (8788 bytes, sha256 15388367da28605250acf7129a588f71280a88b4edb10d3ab77a0f2ee127d41b); the script of check 1 is taken from the reviewer's own file. The custodian looked at the ground of F1 on main: `write_tier` opens the source with that reader, and the calls of `build_tiers` it listed stand in tests.*
