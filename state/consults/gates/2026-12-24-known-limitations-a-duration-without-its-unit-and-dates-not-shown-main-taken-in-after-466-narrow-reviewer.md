VERDICT: PASS — two limitation items with main taken in at f291e6442, the narrow read; tree equals git's yes; items unchanged yes; other lines main's yes; a clause made untrue by what came in 0; numbers and cross-references right yes; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 0, blocking 0

`cut/known-limitations-durations-and-dates @ f291e6442e216a30d9c1db276979a95899ce35f2`. Correctness: none. Evidence: none. Documentation: none.

**One thing in the brief to correct (no defect in the branch).** Item 111 does not equal its fence in ADV-2026-12-24-24, the text my folder a holds. Two comparisons of my first script failed on that. ADV-2026-12-24-26, on main at 764d3ff1, changed that fence in one clause of the source comment, and the form's Amendment 2 records it. Against the fence as ADV-2026-12-24-26 leaves it, item 111 is equal byte for byte. The brief and folder a do not name that ruling.

**1. The merge and the bytes**
- The parents are the two named. `git merge-tree --write-tree` of them gives 11077231766f2b3057cbb23804ac49f7fd2a16e2, the merge's own tree.
- First script (narrow466.mjs), the two failed lines, not edited:
```
NO  file = main + empty line + 111 + empty line + 112 | main 381338, tail 13177, branch 394673
NO  tail at the earlier head is the same bytes
failed: 2
```
- where.mjs placed the difference: 158 bytes, in item 111's comment only, and the same at bf23dea12 as at the merge.
- final.mjs (exit 0, every line "yes"):
  - Item 111 with the pair of ADV-2026-12-24-26 is 5763 bytes, sha256 668a0ccde1505892d4d99e19cb9855463df0ac26b256b3cead5059442ebc8333.
  - Item 112 equals its fence: 7568 bytes, sha256 52d5dc1486e4e2321ca090b9c36bf8202b3b948db30855a4f229ffa2fde8b557.
  - The two joined are 13333 bytes, at the ruling's hash.
  - The branch's file is main's file, an empty line, 111, an empty line, 112, a line feed.
  - The file at bf23dea12 ends in the same bytes. The control is told apart.
- narrow466.mjs also shows: KNOWN-LIMITATIONS.md is the only file that differs from main (13 added, 0 removed); no number stands twice; no conflict mark; no carriage return; the checkout is clean.

**2. What main brought: no clause of 111 or 112 becomes untrue or points elsewhere**
- **Item 89's text.** It concerns a project's offered changes when another file reaches the map during Recover's call. It names no column kind, field name, table, filter form or bundle, and neither item names 89.
- **Product code.** Between bf23dea12 and the merge only App.tsx, AdmissionPanel.tsx and RecoveryOffer.tsx, with two test files, differ, all under frontends/shell/src. Engine, kernel, protocol, renderer, frontends/shell/src-tauri and docs are the same.
- **The files the comments cite in the shell.** FeatureTab.tsx, values.ts, projection.ts, TableTab.tsx, TableGrid.tsx and fieldCompletion.ts are the same.
- **App.tsx, which the comment of 112 cites.** No added or removed line of the shell's diff names `applyFilter`, `changeClauses` or `colourColumns`. `applyFilter` still commits only on an issued request and returns the refusal otherwise, so "the filter applied before it stays" holds.
- **`handleRecovered`.** The change adds an early return when the reply is for a project no longer on the map. It adds no way for a refused filter to be applied.
- **The new clause of 111's comment on the tier builder.** Every call of `build_tiers` in the Rust files is still in engine/tests, kernel/tests or the test module of kernel/src/skp.rs. True.
- **The five evidence files** the two comments name are the same blobs at bf23dea12 and at the merge.

**3. The numbers**
- Main at 764d3ff1 has 92 items, the highest 110, with neither 111 nor 112. Item 89 fills a lower gap, so 111 and 112 are the next free ones.
- 111 names 58 (at most 32 columns in the Feature tab and the Table), 59 (the bundle's one column) and 112 (structures not shown). Right.
- 112 names 111 (plain whole numbers), 59, 3 (identity, and the row-position choice the app then offers), 104 (decimals) and 9 (`covering.bbox`). Right.
- "item 2" in the comments is an item of a ruling, not of this file.

**4. Posture**
- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call, or capabilities/: changes nothing.

Ground for all three: against main the branch differs in this one text file only.

**Script, whole.** final.mjs:
````js
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const P2 = "764d3ff1354ad0eca5e5a031d9ffe492ab3227ae", M = "f291e6442e216a30d9c1db276979a95899ce35f2", F = "KNOWN-LIMITATIONS.md";
const git = (...a) => execFileSync("git", ["-C", "D:/wt/kltwo-1224", ...a], { maxBuffer: 1 << 28 });
const sha = (t) => createHash("sha256").update(t).digest("hex");
const say = (n, ok) => console.log((ok ? "yes " : "NO  ") + n);
const fenced = (t) => t.split("\n```\n").filter((_, i) => i % 2 === 1);
const [f111, f112] = fenced(readFileSync("D:/wt-data/kltwo-gate-1224/a/ruling-24-24.md", "utf8"));
const path = git("ls-tree", "-r", "--name-only", P2, "state/directives").toString().split("\n").find((p) => p.includes("adv-2026-12-24-26-"));
const [Old, New] = fenced(git("show", P2 + ":" + path).toString());
say("Old 39 bytes, New 197 bytes", Buffer.byteLength(Old) === 39 && Buffer.byteLength(New) === 197);
say("Old once in fence 111, not in 112", f111.split(Old).length === 2 && !f112.includes(Old));
const n111 = f111.replace(Old, () => New);
say("111 with the pair: 5763 bytes and the ruling's hash", Buffer.byteLength(n111) === 5763 && sha(n111) === "668a0ccde1505892d4d99e19cb9855463df0ac26b256b3cead5059442ebc8333");
const both = n111 + "\n\n" + f112;
say("both: 13333 bytes and the ruling's hash", Buffer.byteLength(both) === 13333 && sha(both) === "bae04bec4bcb2962a6202bde988474ba18582c1817651e9c2722ef328ced14d6");
const main = git("show", P2 + ":" + F).toString(), br = git("show", M + ":" + F), old = git("show", "bf23dea12:" + F);
const tail = "\n" + both + "\n";
say("branch file = main's + empty line + 111 + empty line + 112", br.equals(Buffer.from(main + tail)));
say("the file at bf23dea12 ends in the same bytes", old.toString().endsWith(tail));
say("control: with the unpaired fence it is not equal", !br.equals(Buffer.from(main + "\n" + f111 + "\n\n" + f112 + "\n")));
````

**Files read.** From folder a: ruling-24-24.md and the short form. In the checkout: ADV-2026-12-24-26 and -29, the end of the form, the earlier gate report, item 89 with its comment, the opening parts of items 3, 9, 58, 59 and 104, the diff of the three product files and of RecoveryOffer.test.tsx, and `applyFilter` (to its issued branch) and `handleRecovered` in App.tsx. ruling-24-15.md was not opened, since it is replaced.

**Departures**
- narrow466.mjs (4291 bytes) and where.mjs (1921) are not printed, to stay under the length limit. They stand whole in D:/wt-data/kltwo-gate-1224/r.
- That folder already held four files of the earlier check. I used only items.awk, which prints the referenced items.
- One output was longer than the tool shows. I reran it in parts and did not open the saved copy.
- No build, test, app or hold. The checkout's status is empty at the end.

REPORT PATH: state/consults/gates/2026-12-24-known-limitations-a-duration-without-its-unit-and-dates-not-shown-main-taken-in-after-466-narrow-reviewer.md

No call was refused.

---

*Filed by the custodian as it arrived, (7481 bytes, sha256 3550f4584bd4c037b297f63e86e3bddb28d7b3ab8e50b9362cb5b927a4b91e86). The reviewer is right about the brief: the custodian gave it the ruling ADV-2026-12-24-24 without ADV-2026-12-24-26, which changed one clause of that fence. The reviewer found the second ruling on main by itself and compared again.*
